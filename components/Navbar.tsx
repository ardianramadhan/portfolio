'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import { AVATAR, AVATAR_PALETTE, SPRITES } from '@/data/sprites'
import PixelButton, { pixelButtonClass } from './PixelButton'
import PixelSprite from './PixelSprite'

const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang', icon: SPRITES.heart },
  { id: 'skill', label: 'Skill', icon: SPRITES.joystick },
  { id: 'proyek', label: 'Proyek', icon: SPRITES.chest },
  { id: 'pengalaman', label: 'Pengalaman', icon: SPRITES.flag },
  { id: 'kontak', label: 'Kontak', icon: SPRITES.mail },
]

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null)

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

  const linkClass = (id: string) =>
    `flex min-h-11 items-center px-3 font-pixel text-label hover:bg-ink hover:text-paper ${
      active === id ? 'bg-ink text-paper' : ''
    }`

  return (
    <>
      <header className="sticky top-0 z-50 border-b-4 border-ink bg-paper">
        <nav aria-label="Navigasi utama" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
          <Link href="/#top" className="group flex items-center gap-3 font-pixel text-h3">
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

          {/* Mobile: tombol CV ringkas, navigasi pindah ke bawah */}
          <a
            href={profile.cvPath}
            download
            className={pixelButtonClass('primary', 'min-h-10 px-3 py-2 lg:hidden')}
            data-track="file_download"
            data-track-label="CV (header mobile)"
          >
            CV <span aria-hidden>↓</span>
            <span className="sr-only">(unduh PDF)</span>
          </a>
        </nav>
      </header>

      {/* Bottom navbar ala aplikasi mobile */}
      <nav
        aria-label="Navigasi bawah"
        className="on-dark fixed inset-x-0 bottom-0 z-50 border-t-4 border-ink bg-ink pb-[env(safe-area-inset-bottom)] text-paper lg:hidden"
      >
        <ul className="mx-auto grid max-w-[600px] grid-cols-5">
          {NAV_ITEMS.map(({ id, label, icon }) => {
            const isActive = active === id
            return (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="relative flex min-h-16 flex-col items-center justify-center gap-1.5 px-1 pb-2 pt-3 text-[11px] font-semibold leading-none"
                >
                  {/* Penanda tab aktif */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 top-0 h-1 ${isActive ? 'bg-paper' : 'bg-transparent'}`}
                  />
                  <PixelSprite map={icon} size={2} className={isActive ? 'bob' : 'opacity-80'} />
                  <span className={isActive ? 'underline decoration-2 underline-offset-4' : 'opacity-80'}>{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
