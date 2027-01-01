'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'
import ThemeToggle from './ThemeToggle'
import { buttonClass } from './ui'

const NAV_ITEMS = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'skill', label: 'Skill' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'kontak', label: 'Kontak' },
]

export function Logo() {
  const [first, ...rest] = profile.name.split(' ')
  return (
    <Link href="/#top" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
      <span aria-hidden className="font-mono text-accent-2">
        &lt;/&gt;
      </span>
      <span>
        {first} <span className="text-accent-2">{rest.join(' ')}</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null)

  // Tandai section yang sedang berada di tengah layar
  useEffect(() => {
    const targets = ['top', ...NAV_ITEMS.map((n) => n.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return
    // Tentang & Skill berdampingan di desktop: pilih item pertama (urutan menu) yang sedang terlihat
    const visible = new Set<string>()
    const order = ['top', ...NAV_ITEMS.map((n) => n.id)]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const first = order.find((id) => visible.has(id))
        if (first) setActive(first === 'top' ? null : first)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
        <nav aria-label="Navigasi utama" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative flex min-h-11 items-center px-3 text-[15px] font-medium transition-colors hover:text-ink ${
                      isActive ? 'text-accent-2' : 'text-ink-2'
                    }`}
                  >
                    {label}
                    {/* Titik penanda menu aktif, seperti referensi */}
                    <span
                      aria-hidden
                      className={`absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${isActive ? 'bg-accent-2' : 'bg-transparent'}`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.cvPath}
              download
              className={buttonClass('secondary', 'min-h-11 px-4 text-sm')}
              data-track="file_download"
              data-track-label="CV (header)"
            >
              <span className="hidden sm:inline">Unduh CV</span>
              <span className="sm:hidden">CV</span>
              <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </nav>
      </header>

      {/* Bottom navbar ala aplikasi di mobile */}
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto grid max-w-[600px] grid-cols-5">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id
            return (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative flex min-h-16 items-center justify-center text-[12px] font-semibold ${
                    isActive ? 'text-accent-2' : 'text-ink-2'
                  }`}
                >
                  <span aria-hidden className={`absolute inset-x-4 top-0 h-0.5 rounded-full ${isActive ? 'bg-accent-2' : 'bg-transparent'}`} />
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
