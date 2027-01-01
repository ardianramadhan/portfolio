'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import ThemeToggle from './ThemeToggle'
import { buttonClass } from './ui'

const NAV_ITEMS = [
  { id: 'karya', label: 'Karya' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null)

  // Tandai section yang sedang berada di tengah layar
  useEffect(() => {
    const targets = ['top', ...NAV_ITEMS.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg">
        <nav aria-label="Navigasi utama" className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-6 px-5 md:px-8">
          <Link href="/#top" className="font-serif text-xl font-medium tracking-[-0.01em]">
            {profile.name}
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`rounded-md px-3 py-2 text-[15px] transition-colors hover:text-ink ${
                    active === id ? 'text-ink underline decoration-accent decoration-2 underline-offset-8' : 'text-ink-2'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a
              href={profile.cvPath}
              download
              className={buttonClass('secondary', 'ml-2 min-h-10 px-4 py-2 text-sm')}
              data-track="file_download"
              data-track-label="CV (header)"
            >
              Unduh CV
            </a>
          </div>
        </nav>
      </header>

      {/* Bottom navbar ala aplikasi di mobile */}
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="mx-auto grid max-w-[560px] grid-cols-4">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id
            return (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex min-h-16 items-center justify-center text-[13px] font-semibold ${
                    isActive ? 'text-ink' : 'text-ink-2'
                  }`}
                >
                  {/* Penanda tab aktif: garis aksen di atas */}
                  <span aria-hidden className={`absolute inset-x-5 top-0 h-0.5 rounded-full ${isActive ? 'bg-accent' : 'bg-transparent'}`} />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
