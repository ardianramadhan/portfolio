import type { Metadata } from 'next'
import PixelButton from '@/components/PixelButton'
import PixelSprite from '@/components/PixelSprite'
import { SPRITES } from '@/data/sprites'

export const metadata: Metadata = {
  title: 'GAME OVER — 404',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main id="konten" tabIndex={-1} className="flex min-h-dvh flex-col outline-none">
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-16 text-center">
        <PixelSprite map={SPRITES.heart} size={8} className="bob" />
        <h1 className="font-pixel text-h1">
          GAME OVER<span className="block mt-4 text-h2">— 404 —</span>
        </h1>
        <p className="max-w-[40ch] text-body-lg">
          Halaman yang kamu cari tidak ada di level ini.
        </p>
        <div className="p-1">
          <PixelButton href="/">
            <span aria-hidden>◀</span> KEMBALI KE BERANDA
          </PixelButton>
        </div>
      </div>
      <div aria-hidden className="checker-strip border-t-4 border-ink" />
    </main>
  )
}
