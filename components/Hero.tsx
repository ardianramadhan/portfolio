import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import CodeMonitor from './CodeMonitor'
import PixelButton from './PixelButton'
import PixelSprite from './PixelSprite'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'

export default function Hero() {
  const [first, ...rest] = profile.name.toUpperCase().split(' ')

  return (
    <>
      <Reveal id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
        {/* Awan yang melintas di latar */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="drift absolute left-0 top-6" style={{ animationDuration: '24s' }}>
            <PixelSprite map={SPRITES.cloudBlue} size={6} />
          </div>
          <div
            className="drift absolute left-0 top-[55%]"
            style={{ animationDuration: '34s', animationDelay: '-14s' }}
          >
            <PixelSprite map={SPRITES.cloudPink} size={5} />
          </div>
        </div>

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 py-10 md:px-6 md:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-pixel text-label-lg">
              PLAYER 1 — READY<span aria-hidden className="blink">_</span>
            </p>
            <h1 id="hero-title" className="mt-6 font-pixel text-h1">
              <span className="block">{first}</span>{' '}
              <span className="block">{rest.join(' ')}</span>
            </h1>
            <p className="mt-6 font-pixel text-h3">{profile.role}</p>
            <p className="mt-3 font-pixel text-label">
              <span className="sr-only">Lokasi: </span>
              {profile.location.toUpperCase()}
            </p>
            <p className="mt-4 max-w-[52ch] text-body-lg">{profile.summary}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 p-1 sm:flex sm:flex-wrap sm:gap-5">
              <PixelButton href="#proyek" className="max-sm:w-full max-sm:gap-2 max-sm:px-2 max-sm:text-[10px]" data-track="cta_click" data-track-label="Lihat proyek (hero)">
                <span aria-hidden className="max-sm:hidden">▶</span> LIHAT PROYEK
              </PixelButton>
              <PixelButton href="#kontak" variant="secondary" className="max-sm:w-full max-sm:gap-2 max-sm:px-2 max-sm:text-[10px]" data-track="cta_click" data-track-label="Hubungi saya (hero)">
                HUBUNGI SAYA
              </PixelButton>
            </div>

            <SocialLinks className="mt-8" />
          </div>

          <CodeMonitor size={18} />
        </div>
      </Reveal>
      <div aria-hidden className="checker-strip border-y-4 border-ink" />
    </>
  )
}
