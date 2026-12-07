'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react'
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from '@/data/projects'
import { SPRITES } from '@/data/sprites'
import PixelButton, { pixelButtonClass } from './PixelButton'
import PixelCard from './PixelCard'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

type Filter = 'SEMUA' | ProjectCategory

const FILTERS: Filter[] = ['SEMUA', ...PROJECT_CATEGORIES]
const AUTOPLAY_MS = 4500
const SWIPE_THRESHOLD = 50

// Jumlah kartu per layar, harus sama dengan [--per] di CSS (md: 768px, lg: 1024px)
function subscribeMedia(callback: () => void) {
  const queries = ['(min-width: 768px)', '(min-width: 1024px)', '(prefers-reduced-motion: reduce)'].map((q) =>
    window.matchMedia(q),
  )
  queries.forEach((q) => q.addEventListener('change', callback))
  return () => queries.forEach((q) => q.removeEventListener('change', callback))
}
const getPerView = () =>
  window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 768px)').matches ? 2 : 1
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Guncangan glitch pada viewport carousel (hanya transform & clip-path)
const GLITCH_FRAMES: Keyframe[] = [
  { transform: 'translateX(0)', clipPath: 'inset(0)' },
  { transform: 'translateX(-8px)', clipPath: 'inset(12% 0 58% 0)' },
  { transform: 'translateX(6px)', clipPath: 'inset(0)' },
  { transform: 'translateX(-4px)', clipPath: 'inset(64% 0 8% 0)' },
  { transform: 'translateX(3px)', clipPath: 'inset(0)' },
  { transform: 'translateX(0)', clipPath: 'inset(0)' },
]

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('SEMUA')
  const [index, setIndex] = useState(0)
  const [glitchKey, setGlitchKey] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [announce, setAnnounce] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const pointerStart = useRef<number | null>(null)

  const perView = useSyncExternalStore(subscribeMedia, getPerView, () => 1)
  const reducedMotion = useSyncExternalStore(subscribeMedia, getReducedMotion, () => false)

  const visible = filter === 'SEMUA' ? projects : projects.filter((p) => p.categories.includes(filter))
  const maxIndex = Math.max(0, visible.length - perView)
  const current = Math.min(index, maxIndex)
  const positions = maxIndex + 1
  const autoplayActive = !userPaused && !reducedMotion && positions > 1 && !hovered && !focused && inView

  // Auto-swipe hanya berjalan saat carousel terlihat, supaya tidak bergerak di luar pandangan
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [visible.length])

  function goTo(target: number, manual: boolean) {
    const next = target > maxIndex ? 0 : target < 0 ? maxIndex : target
    if (next === current) return
    setIndex(next)
    setAnnounce(manual)
    if (!reducedMotion) {
      setGlitchKey((k) => k + 1)
      viewportRef.current?.animate(GLITCH_FRAMES, { duration: 360, easing: 'steps(6, end)' })
    }
  }

  // Auto-swipe: maju satu posisi setiap AUTOPLAY_MS, kembali ke awal setelah posisi terakhir
  useEffect(() => {
    if (!autoplayActive) return
    const timer = window.setTimeout(() => goTo(current + 1, false), AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  })

  function selectFilter(f: Filter) {
    setFilter(f)
    setIndex(0)
  }

  function onPointerDown(e: PointerEvent) {
    pointerStart.current = e.clientX
  }
  function onPointerUp(e: PointerEvent) {
    if (pointerStart.current === null) return
    const delta = e.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(delta) >= SWIPE_THRESHOLD) goTo(current + (delta < 0 ? 1 : -1), true)
  }

  return (
    <Reveal id="proyek" aria-labelledby="proyek-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="proyek-title" stage="STAGE 03" title="PROYEK PILIHAN" sprite={SPRITES.chest} />

        {/* Mobile: satu baris yang bisa digeser; desktop: tombol membungkus ke bawah */}
        <div
          role="group"
          aria-label="Filter kategori proyek"
          className="-mx-4 flex gap-4 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-5 sm:overflow-visible sm:p-1"
        >
          {FILTERS.map((f) => (
            <PixelButton
              key={f}
              variant={filter === f ? 'primary' : 'secondary'}
              aria-pressed={filter === f}
              onClick={() => selectFilter(f)}
              className="shrink-0 max-sm:min-h-10 max-sm:px-3 max-sm:text-label"
            >
              {f}
            </PixelButton>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-body-lg">Belum ada proyek di kategori ini.</p>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Daftar proyek"
            className="mt-10"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
            }}
          >
            {/* Kontrol */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-1">
              <p className="font-pixel text-label" aria-hidden>
                {String(current + 1).padStart(2, '0')}–{String(Math.min(current + perView, visible.length)).padStart(2, '0')} /{' '}
                {String(visible.length).padStart(2, '0')}
              </p>
              <div className="flex gap-4">
                {positions > 1 && !reducedMotion && (
                  <PixelButton
                    variant="secondary"
                    className="min-w-12 px-3"
                    onClick={() => setUserPaused((v) => !v)}
                    aria-label={userPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
                  >
                    <span aria-hidden>{userPaused ? '▶' : 'II'}</span>
                  </PixelButton>
                )}
                <PixelButton
                  variant="secondary"
                  className="min-w-12 px-3"
                  onClick={() => goTo(current - 1, true)}
                  disabled={positions <= 1}
                  aria-label="Proyek sebelumnya"
                >
                  <span aria-hidden>◀</span>
                </PixelButton>
                <PixelButton
                  className="min-w-12 px-3"
                  onClick={() => goTo(current + 1, true)}
                  disabled={positions <= 1}
                  aria-label="Proyek berikutnya"
                >
                  <span aria-hidden>▶</span>
                </PixelButton>
              </div>
            </div>

            {/* Slide */}
            <div
              ref={viewportRef}
              className="relative mt-6 touch-pan-y overflow-hidden pb-3 pr-3 [--per:1] md:[--per:2] lg:[--per:3]"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (pointerStart.current = null)}
            >
              <ul
                aria-live={announce && !autoplayActive ? 'polite' : 'off'}
                className="flex gap-8 transition-transform duration-[420ms] ease-[steps(6,end)] motion-reduce:transition-none"
                style={{
                  transform: `translateX(calc(${-current} * ((100% - (var(--per) - 1) * 2rem) / var(--per) + 2rem)))`,
                }}
              >
                {visible.map((project, i) => {
                  const number = String(projects.indexOf(project) + 1).padStart(2, '0')
                  const inView = i >= current && i < current + perView
                  return (
                    <li
                      key={project.slug}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${i + 1} dari ${visible.length}: ${project.title}`}
                      inert={!inView}
                      className="flex shrink-0 basis-[calc((100%-(var(--per)-1)*2rem)/var(--per))]"
                    >
                      <PixelCard className="flex w-full flex-col">
                        <div className="relative aspect-video border-b-4 border-ink">
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={`Tampilan ${project.title}`}
                              fill
                              sizes="(min-width: 1200px) 370px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 100vw"
                              className="object-cover"
                              draggable={false}
                            />
                          ) : (
                            <div aria-hidden className="checker size-full" />
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-4">
                            <p className="font-pixel text-label">{project.categories.join(' / ').toUpperCase()}</p>
                            <p aria-hidden className="font-pixel text-label">
                              #{number}
                            </p>
                          </div>
                          <h3 className="mt-4 text-body-lg font-bold leading-snug">{project.title}</h3>
                          <p className="mt-2 text-body">{project.summary}</p>
                          {project.stack.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Teknologi">
                              {project.stack.slice(0, 4).map((tech) => (
                                <li key={tech} className="border-2 border-ink px-2 py-0.5 text-[13px] font-semibold leading-snug">
                                  {tech}
                                </li>
                              ))}
                              {project.stack.length > 4 && (
                                <li className="bg-ink px-2 py-0.5 text-[13px] font-semibold leading-snug text-paper">
                                  +{project.stack.length - 4}
                                  <span className="sr-only"> teknologi lain</span>
                                </li>
                              )}
                            </ul>
                          )}
                          <div className="mt-auto p-1 pt-6">
                            <Link href={`/proyek/${project.slug}`} className={pixelButtonClass('secondary')} draggable={false}>
                              LIHAT DETAIL <span aria-hidden>▶</span>
                              <span className="sr-only"> proyek {project.title}</span>
                            </Link>
                          </div>
                        </div>
                      </PixelCard>
                    </li>
                  )
                })}
              </ul>

              {/* Garis glitch warna-warni, diputar ulang setiap pindah slide */}
              {glitchKey > 0 && <div key={glitchKey} aria-hidden className="glitch-bars pointer-events-none absolute inset-0" />}
            </div>

            {/* Titik posisi */}
            {positions > 1 && (
              <div className="mt-6 hidden flex-wrap justify-center gap-1 sm:flex">
                {Array.from({ length: positions }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i, true)}
                    aria-label={`Ke proyek ${i + 1}`}
                    aria-current={i === current ? 'true' : undefined}
                    className="group grid size-6 cursor-pointer place-items-center"
                  >
                    <span
                      aria-hidden
                      className={`block size-3 border-2 border-ink group-hover:bg-ink ${i === current ? 'bg-ink' : 'bg-paper'}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Reveal>
  )
}
