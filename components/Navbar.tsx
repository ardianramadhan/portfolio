'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { profile } from '@/data/profile'
import { AVATAR, AVATAR_PALETTE } from '@/data/sprites'
import PixelButton from './PixelButton'
import PixelSprite from './PixelSprite'

const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'skill', label: 'Skill' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Tandai section yang sedang berada di tengah layar
  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((el) => observer.observe(el))

    // Kembali ke "tidak ada" saat berada di hero
    const top = document.getElementById('top')
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    if (top) topObserver.observe(top)

    return () => {
      observer.disconnect()
      topObserver.disconnect()
    }
  }, [])

  // Esc menutup menu dan mengembalikan fokus ke tombol
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkClass = (id: string) =>
    `flex min-h-11 items-center px-3 font-pixel text-label hover:bg-ink hover:text-paper ${
      active === id ? 'bg-ink text-paper' : ''
    }`

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper">
      <nav aria-label="Navigasi utama" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/#top" className="group flex items-center gap-3 font-pixel text-h3" onClick={() => setOpen(false)}>
          <span className="block border-[3px] border-ink shadow-[3px_3px_0_#000]">
            <PixelSprite map={AVATAR} palette={AVATAR_PALETTE} size={2.5} className="hover-bob" />
          </span>
          {profile.shortName}.EXE
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <Link href={`/#${id}`} className={linkClass(id)} aria-current={active === id ? 'location' : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <PixelButton href={profile.cvPath} download data-track="file_download" data-track-label="CV (navbar)">
            UNDUH CV
          </PixelButton>
        </div>

        {/* Mobile */}
        <button
          ref={toggleRef}
          type="button"
          className="flex size-11 flex-col items-center justify-center gap-[5px] border-4 border-ink bg-paper hover:bg-ink hover:text-paper hover:[&>span.block]:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <span aria-hidden className="font-pixel text-label-lg leading-none">X</span>
          ) : (
            <>
              <span aria-hidden className="block h-1 w-5 bg-ink" />
              <span aria-hidden className="block h-1 w-5 bg-ink" />
              <span aria-hidden className="block h-1 w-5 bg-ink" />
            </>
          )}
        </button>
      </nav>

      <div id="menu-mobile" hidden={!open} className="border-t-4 border-ink bg-paper lg:hidden">
        <ul className="mx-auto flex max-w-[1200px] flex-col px-4 py-4 md:px-6">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                className={`${linkClass(id)} min-h-12 text-label-lg`}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="mt-4 px-1 pb-2">
            <PixelButton href={profile.cvPath} download className="w-full" data-track="file_download" data-track-label="CV (menu mobile)">
              UNDUH CV
            </PixelButton>
          </li>
        </ul>
      </div>
    </header>
  )
}
