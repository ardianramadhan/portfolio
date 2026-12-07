import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import PixelCard from './PixelCard'
import PixelSprite from './PixelSprite'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

// Tinggi tiap batang equalizer dan jeda animasinya, supaya bergerak tidak serempak
const EQ_BARS = [
  { height: 'h-5', delay: '0s' },
  { height: 'h-8', delay: '0.3s' },
  { height: 'h-4', delay: '0.15s' },
  { height: 'h-7', delay: '0.45s' },
  { height: 'h-6', delay: '0.6s' },
]

/** Kartu musik bergaya kaset dengan pemutar Spotify di dalam bingkai pixel. */
export default function NowPlaying() {
  const { spotifyTrackId, title, artist, album, year } = profile.music

  return (
    <Reveal id="musik" aria-labelledby="musik-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="musik-title" stage="BONUS STAGE" title="NOW PLAYING" sprite={SPRITES.cassette} />

        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Kartu lagu */}
          <PixelCard className="p-5 md:p-8">
            <div className="flex items-center gap-5">
              <PixelSprite map={SPRITES.cassette} size={5} className="bob shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="font-pixel text-label">TRACK 01</p>
                <p className="mt-2 text-body-lg font-bold leading-snug">{title}</p>
                <p className="text-body">
                  {artist} · {album} ({year})
                </p>
              </div>
              {/* Equalizer pixel (dekorasi) */}
              <div aria-hidden className="hidden h-8 shrink-0 items-end gap-1 sm:flex">
                {EQ_BARS.map((bar, i) => (
                  <span key={i} className={`eq block w-2 bg-ink ${bar.height}`} style={{ animationDelay: bar.delay }} />
                ))}
              </div>
            </div>

            <div className="mt-6 border-t-4 border-dashed border-ink pt-6">
              {/* Bingkai pixel; latar hitam menutup sudut membulat bawaan Spotify */}
              <div className="border-4 border-ink bg-ink">
                <iframe
                  title={`Pemutar Spotify: ${title} – ${artist}`}
                  src={`https://open.spotify.com/embed/track/${spotifyTrackId}?utm_source=generator&theme=0`}
                  width="100%"
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block h-[152px] w-full rounded-xl"
                />
              </div>
            </div>
          </PixelCard>

          {/* Ilustrasi retro "Like a Coffee" */}
          <figure className="flex flex-col items-center">
            <div className="relative flex flex-col items-center">
              <PixelSprite map={SPRITES.steam} size={8} className="steam -mb-1 mr-9" />
              <PixelSprite map={SPRITES.coffee} size={12} label="Ilustrasi pixel secangkir kopi dengan gambar hati" />
            </div>
            <figcaption className="mt-6 text-center">
              <span className="block font-pixel text-h3">LIKE A COFFEE</span>
              <span className="mt-2 block font-pixel text-label">
                BAHAN BAKAR SETIAP BARIS KODE<span aria-hidden className="blink">_</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </Reveal>
  )
}
