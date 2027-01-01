import { profile } from '@/data/profile'
import { TECH_ICONS, techUsage } from '@/lib/tech'
import BrandIcon from './BrandIcon'
import { Container, SectionHeading, buttonClass, delay } from './ui'

export default function About() {
  const usage = techUsage().filter((t) => TECH_ICONS[t.name])
  const top = usage.slice(0, 6)
  const max = top[0]?.count ?? 1
  const shown = new Set(top.map((t) => t.name.toLowerCase()))
  const others = profile.skills
    .flatMap((g) => g.items)
    .filter((item) => !shown.has(item.toLowerCase()) && !shown.has(item.replace('PHP/', '').toLowerCase()))

  return (
    <section aria-label="Tentang dan skill" className="py-14 md:py-20">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div id="tentang" className="scroll-mt-24">
          <SectionHeading id="tentang-title" title="Tentang saya" />
          <div className="mt-5 space-y-4 text-ink-2">
            {profile.about.map((paragraph, i) => (
              <p key={i} data-reveal style={delay(i + 1)}>
                {paragraph}
              </p>
            ))}
          </div>
          <a href="#pengalaman" data-reveal style={delay(4)} className={buttonClass('secondary', 'mt-7')}>
            Lihat pengalaman kerja
          </a>
        </div>

        <div id="skill" className="scroll-mt-24">
          <SectionHeading id="skill-title" title="Skill utama" />
          <p data-reveal style={delay(1)} className="mt-2 text-sm text-ink-2">Panjang bar = jumlah proyek di portofolio ini yang memakai teknologi tersebut.</p>

          <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {top.map((tech, i) => (
              <li key={tech.name} data-reveal style={delay(i + 1)} className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-raise">
                  <BrandIcon icon={TECH_ICONS[tech.name]} className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{tech.name}</span>
                    <span className="tabular text-sm text-ink-2">{tech.count} proyek</span>
                  </div>
                  <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-raise">
                    <div
                      data-bar
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                      style={{ width: `${Math.round((tech.count / max) * 100)}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {others.length > 0 && (
            <p data-reveal style={delay(3)} className="mt-8 border-t border-line pt-5 text-sm leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">Juga: </span>
              {others.join(', ')}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
