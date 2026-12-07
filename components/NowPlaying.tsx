'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import { track } from '@/lib/analytics'
import BugRunner from './BugRunner'
import PixelCard from './PixelCard'
import PixelSprite from './PixelSprite'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

// Spotify Embed iFrame API: https://developer.spotify.com/documentation/embeds/references/iframe-api
type SpotifyController = {
  play: () => void
  seek: (seconds: number) => void
  addListener: (event: 'ready' | 'playback_update', cb: (e: { data: { isPaused: boolean } }) => void) => void
  destroy: () => void
}
type SpotifyIFrameAPI = {
  createController: (
    el: HTMLElement,
    options: { uri: string; width: string; height: number },
    cb: (controller: SpotifyController) => void,
  ) => void
}
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void
    __spotifyIframeApi?: SpotifyIFrameAPI
  }
}

const SPOTIFY_API_SRC = 'https://open.spotify.com/embed/iframe-api/v1'

// Tinggi tiap batang equalizer dan jeda animasinya, supaya bergerak tidak serempak
const EQ_BARS = [
  { height: 'h-5', delay: '0s' },
  { height: 'h-8', delay: '0.3s' },
  { height: 'h-4', delay: '0.15s' },
  { height: 'h-7', delay: '0.45s' },
  { height: 'h-6', delay: '0.6s' },
]

/** Putar dari 00:00 (bukan melanjutkan posisi terakhir) */
function playFromStart(c: SpotifyController) {
  c.seek(0)
  c.play()
}

/** BONUS STAGE: mini game Bug Runner yang memutar lagu di pemutar Spotify saat menang. */
export default function NowPlaying() {
  const { spotifyTrackId, title, artist, album, year } = profile.music
  const sectionRef = useRef<HTMLDivElement>(null)
  const embedRef = useRef<HTMLDivElement>(null)
  const controllerRef = useRef<SpotifyController | null>(null)
  const pendingPlay = useRef(false)
  const [ready, setReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [needsTap, setNeedsTap] = useState(false)
  const isPlayingRef = useRef(false)

  // Muat Spotify iFrame API hanya saat section mendekati layar
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const create = (api: SpotifyIFrameAPI) => {
      if (!embedRef.current || controllerRef.current) return
      // Spotify mengganti elemen ini dengan iframe, jadi dibuat manual (bukan milik React)
      const host = document.createElement('div')
      embedRef.current.appendChild(host)
      api.createController(host, { uri: `spotify:track:${spotifyTrackId}`, width: '100%', height: 152 }, (c) => {
        controllerRef.current = c
        c.addListener('ready', () => {
          setReady(true)
          if (pendingPlay.current) {
            pendingPlay.current = false
            playFromStart(c)
          }
        })
        c.addListener('playback_update', (e) => {
          isPlayingRef.current = !e.data.isPaused
          setIsPlaying(!e.data.isPaused)
          if (!e.data.isPaused) setNeedsTap(false)
        })
      })
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        if (window.__spotifyIframeApi) return create(window.__spotifyIframeApi)
        window.onSpotifyIframeApiReady = (api) => {
          window.__spotifyIframeApi = api
          create(api)
        }
        if (!document.querySelector(`script[src="${SPOTIFY_API_SRC}"]`)) {
          const script = document.createElement('script')
          script.src = SPOTIFY_API_SRC
          script.async = true
          document.body.appendChild(script)
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(section)
    return () => io.disconnect()
  }, [spotifyTrackId])

  // Dipanggil saat game dimenangkan (atau tombol lewati)
  const playMusic = useCallback(() => {
    track('music_play', { label: `${artist} - ${title}` })
    if (controllerRef.current && ready) playFromStart(controllerRef.current)
    else pendingPlay.current = true
    document.getElementById('pemutar-musik')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    // Sebagian browser (mis. Safari) tetap memblokir putar otomatis: tampilkan petunjuk
    window.setTimeout(() => {
      if (!isPlayingRef.current) setNeedsTap(true)
    }, 3000)
  }, [artist, title, ready])

  return (
    <Reveal id="musik" aria-labelledby="musik-title" className="border-b-4 border-ink">
      <div ref={sectionRef} className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="musik-title" stage="BONUS STAGE" title="NOW PLAYING" sprite={SPRITES.cassette} />

        {/* Mini game */}
        <BugRunner onWin={playMusic} />
        <button
          type="button"
          onClick={playMusic}
          className="mt-2 min-h-11 text-body underline decoration-2 underline-offset-4 hover:no-underline"
        >
          Lewati game, langsung putar musik
        </button>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Kartu lagu */}
          <PixelCard id="pemutar-musik" className="scroll-mt-24 p-5 md:p-8">
            <div className="flex items-center gap-5">
              <PixelSprite map={SPRITES.spotify} size={5} label="Logo Spotify" className={`shrink-0 ${isPlaying ? 'bob' : ''}`} />
              <div className="min-w-0 flex-1">
                <p className="font-pixel text-label">{isPlaying ? 'NOW PLAYING' : 'TRACK 01'}</p>
                <p className="mt-2 text-body-lg font-bold leading-snug">{title}</p>
                <p className="text-body">
                  {artist} · {album} ({year})
                </p>
              </div>
              {/* Equalizer pixel: bergerak hanya saat lagu berputar */}
              <div aria-hidden className="hidden h-8 shrink-0 items-end gap-1 sm:flex">
                {EQ_BARS.map((bar, i) => (
                  <span
                    key={i}
                    className={`block w-2 origin-bottom bg-ink ${bar.height} ${isPlaying ? 'eq' : 'scale-y-[0.35]'}`}
                    style={{ animationDelay: bar.delay }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 border-t-4 border-dashed border-ink pt-6">
              {needsTap && (
                <p className="mb-3 font-pixel text-label" role="status">
                  BROWSER MENAHAN AUTOPLAY. TEKAN ▶ DI PEMUTAR<span aria-hidden className="blink">_</span>
                </p>
              )}
              {/* Bingkai pixel; latar hitam menutup sudut membulat bawaan Spotify */}
              <div className="relative min-h-[152px] border-4 border-ink bg-ink [&_iframe]:block [&_iframe]:rounded-xl">
                <div ref={embedRef} />
                {!ready && (
                  <p className="absolute inset-0 grid place-items-center bg-ink font-pixel text-label text-paper">
                    MEMUAT PEMUTAR...
                  </p>
                )}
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
