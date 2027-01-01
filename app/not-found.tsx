import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonClass } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Halaman tidak ditemukan',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="konten" tabIndex={-1} className="grid min-h-dvh place-items-center px-5 outline-none">
      <div className="max-w-[520px] text-center">
        <p className="tabular text-lg font-bold text-accent-2">404</p>
        <h1 className="mt-2 text-[clamp(2.2rem,6vw,3.5rem)] leading-tight font-extrabold tracking-tight">Halaman ini tidak ada.</h1>
        <p className="mt-4 text-ink-2">Mungkin tautannya sudah berubah. Semua karya dan kontak ada di beranda.</p>
        <Link href="/" className={buttonClass('primary', 'mt-8')}>
          Kembali ke beranda
        </Link>
      </div>
    </main>
  )
}
