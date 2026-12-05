import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function Experience() {
  return (
    <Reveal id="pengalaman" aria-labelledby="pengalaman-title" className="border-b-4 border-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="pengalaman-title" stage="STAGE 04" title="RIWAYAT LEVEL" sprite={SPRITES.flag} />

        <ol className="ml-2 border-l-4 border-dashed border-ink pl-8 md:pl-12">
          {profile.experience.map((item) => (
            <li key={`${item.period}-${item.role}`} className="relative pb-12 last:pb-0">
              {/* Penanda kotak 20px, tepat di tengah garis 4px */}
              <span aria-hidden className="absolute -left-[44px] top-0 size-5 bg-ink md:-left-[60px]" />
              <p className="font-pixel text-label">{item.period}</p>
              <h3 className="mt-3 text-body-lg font-bold leading-snug">{item.role}</h3>
              <p className="mt-1 text-body font-semibold">{item.organization}</p>
              <p className="mt-2 max-w-[65ch] text-body">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  )
}
