import Image from 'next/image'
import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import PixelCard from './PixelCard'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function About() {
  return (
    <Reveal id="tentang" aria-labelledby="tentang-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="tentang-title" stage="STAGE 01" title="TENTANG SAYA" sprite={SPRITES.heart} />

        <div className="grid items-start gap-10 md:grid-cols-[280px_1fr]">
          <PixelCard className="relative aspect-square w-full max-w-[280px] overflow-hidden">
            {profile.photo ? (
              <Image src={profile.photo} alt={profile.photoAlt} fill sizes="280px" className="object-cover" />
            ) : (
              <div role="img" aria-label="Tempat foto (belum diisi)" className="checker size-full" />
            )}
          </PixelCard>

          <div className="space-y-5 text-body-lg">
            {profile.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-3 gap-3 sm:gap-8">
          {profile.stats.map((stat, i) => (
            <li key={stat.label}>
              <PixelCard inverted={i === 2} className="h-full p-3 sm:p-6">
                <p className="font-pixel text-h2">{stat.value}</p>
                <p className="mt-2 text-[13px] leading-snug sm:mt-3 sm:text-body-lg">{stat.label}</p>
              </PixelCard>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
