'use client'

import { useState } from 'react'
import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import { track } from '@/lib/analytics'
import PixelButton from './PixelButton'
import PixelCard from './PixelCard'
import PixelSprite from './PixelSprite'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

/**
 * Pemutar Spotify yang baru dimuat setelah diklik: iframe Spotify berat dan memasang cookie,
 * jadi sebelum itu yang tampil hanya kartu kaset pixel.
 */
export default function NowPlaying() {
  const { spotifyTrackId, title, artist, album, year } = profile.music
  const [loaded, setLoaded] = useState(false)

  function loadPlayer() {
    setLoaded(true)
    track('music_play', { label: `${artist} - ${title}` })
  }

  return (
    <Reveal id="musik" aria-labelledby="musik-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="musik-title" stage="BONUS STAGE" title="NOW PLAYING" sprite={SPRITES.cassette} />

        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          {/* Pemutar */}
          <PixelCard className="p-5 md:p-8">
            <div className="flex items-center gap-5">
              <PixelSprite map={SPRITES.cassette} size={5} className={`shrink-0 ${loaded ? 'bob' : ''}`} />
              <div className="min-w-0">
                <p className="font-pixel text-label">TRACK 01</p>
                <p className="mt-2 text-body-lg font-bold leading-snug">{title}</p>
                <p className="text-body">
                  {artist} · {album} ({year})
                </p>
              </div>
            </div>

            <div className="mt-6">
              {loaded ? (
                <iframe
                  title={`Pemutar Spotify: ${title} – ${artist}`}
                  src={`https://open.spotify.com/embed/track/${spotifyTrackId}?utm_source=generator&theme=0`}
                  width="100%"
                  height="80"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block border-4 border-ink"
                />
              ) : (
                <div className="flex flex-wrap items-center gap-4 p-1">
                  <PixelButton onClick={loadPlayer}>
                    <span aria-hidden>▶</span> PUTAR DI SPOTIFY
                  </PixelButton>
                  <p className="text-body">Pemutar dimuat setelah diklik.</p>
                </div>
              )}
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
