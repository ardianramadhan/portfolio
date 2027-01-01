import { profile } from '@/data/profile'
import { Container, SectionTitle } from './ui'

export default function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="py-16 md:py-24">
      <Container>
        <SectionTitle index="03" id="tentang-title" title="Tentang saya" />

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Prosa dibaca seperti artikel: serif, baris nyaman */}
          <div className="space-y-6 font-serif text-[1.3rem] leading-[1.6] lg:col-span-7">
            {profile.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-sm font-semibold">Keahlian</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {profile.skills.map((group) => (
                <div key={group.title} className="py-4">
                  <dt className="text-sm text-ink-2">
                    {group.title.charAt(0) + group.title.slice(1).toLowerCase()}
                  </dt>
                  <dd className="mt-1 text-[15px] leading-relaxed">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
