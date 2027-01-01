import { profile } from '@/data/profile'
import { Container, SectionHeading, delay } from './ui'

export default function Experience() {
  return (
    <section id="pengalaman" aria-labelledby="pengalaman-title" className="py-14 md:py-20">
      <Container>
        <SectionHeading id="pengalaman-title" title="Pengalaman kerja" />

        <ol className="relative mt-8 space-y-5 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-line">
          {profile.experience.map((item, i) => (
            <li key={`${item.period}-${item.role}`} data-reveal="left" style={delay(Math.min(i, 2))} className="relative grid grid-cols-[40px_1fr] gap-4">
              {/* Titik timeline: posisi terkini disorot */}
              <span aria-hidden className="relative z-10 mt-6 grid size-10 place-items-center">
                <span className={`size-3 rounded-full ring-4 ring-bg ${i === 0 ? 'bg-accent-2 shadow-[0_0_0_6px_var(--glow)]' : 'bg-line'}`} />
              </span>
              <div className="rounded-2xl border border-line bg-card p-5 transition-[border-color,transform] duration-300 hover:translate-x-1 hover:border-accent-2/60 md:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-bold">{item.role}</h3>
                  <p className={`tabular text-sm font-medium ${i === 0 ? 'text-accent-2' : 'text-ink-2'}`}>{item.period}</p>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-ink-2">{item.organization}</p>
                <p className="mt-3 max-w-[70ch] text-ink-2">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
