'use client'

import { useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

// Tema disimpan sebagai data-theme di <html> (dipasang sebelum render oleh skrip di layout)
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}
// Default gelap: apa pun selain 'light' dianggap gelap
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark' as Theme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Penyimpanan diblokir (mode privat): tema tetap berganti untuk sesi ini
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === 'dark' ? 'Ganti ke mode gelap' : 'Ganti ke mode terang'}
      title={next === 'dark' ? 'Mode gelap' : 'Mode terang'}
      className={`grid size-11 place-items-center rounded-lg border border-line text-ink-2 transition-colors hover:border-accent-2 hover:text-ink ${className}`}
    >
      {theme === 'dark' ? (
        // Matahari: beralih ke terang
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="10" cy="10" r="3.5" />
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M4 16l1.4-1.4M14.6 5.4 16 4" strokeLinecap="round" />
        </svg>
      ) : (
        // Bulan sabit: beralih ke gelap
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M16.5 12.3A7 7 0 0 1 7.7 3.5a7 7 0 1 0 8.8 8.8Z" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}
