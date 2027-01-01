import Image from 'next/image'
import { profile } from '@/data/profile'
import { techCount } from '@/lib/tech'
import SocialLinks from './SocialLinks'
import { Container, buttonClass, delay } from './ui'

// Ikon sederhana untuk strip angka (garis tipis, sesuai isi tiap angka)
const ICONS = {
  code: <path d="M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16" strokeLinecap="round" strokeLinejoin="round" />,
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.8 2.8L16.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.8 2.6 2.6 3 5.2" strokeLinecap="round" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" strokeLinejoin="round" />,
}

function StatIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-raise text-accent-2">
      <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        {ICONS[name]}
      </svg>
    </span>
  )
}

export default function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  const [years, projectsDone, clients] = profile.stats
  const stats = [
    { icon: 'code' as const, value: years.value, label: years.label },
    { icon: 'check' as const, value: projectsDone.value, label: projectsDone.label },
    { icon: 'users' as const, value: clients.value, label: clients.label },
    // Dihitung dari teknologi berbeda di data proyek, bukan angka karangan
    { icon: 'layers' as const, value: `${techCount()}`, label: 'Teknologi & layanan di proyek' },
  ]

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-14 pt-10 md:pb-20 md:pt-16">
      {/* Cahaya ungu lembut di belakang foto: satu-satunya glow besar di halaman, bernapas pelan */}
      <div aria-hidden className="breathe pointer-events-none absolute -right-40 top-10 size-[520px] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p data-reveal style={delay(0)} className="inline-flex items-center rounded-full border border-line bg-card px-4 py-1.5 text-sm font-medium text-ink-2">
              Halo, saya
            </p>
            <h1 id="hero-title" data-reveal style={delay(1)} className="mt-5 text-[clamp(2.6rem,6.5vw,4.5rem)] leading-[1.05] font-extrabold tracking-tight">
              {first}{' '}
              <span className="bg-gradient-to-r from-accent-2 to-accent bg-clip-text text-transparent">{rest.join(' ')}</span>
            </h1>
            <p data-reveal style={delay(2)} className="mt-4 text-xl font-semibold md:text-2xl">{profile.role}</p>
            <p data-reveal style={delay(3)} className="mt-4 max-w-[50ch] text-ink-2">{profile.summary}</p>

            <div data-reveal style={delay(4)} className="mt-8 flex flex-wrap gap-3">
              <a
                href="#kontak"
                className={buttonClass('primary', 'group shadow-[0_10px_30px_-8px_var(--glow)] hover:-translate-y-0.5')}
                data-track="cta_click"
                data-track-label="Ajak kerja sama (hero)"
              >
                Ajak kerja sama
                <svg aria-hidden viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#proyek" className={buttonClass('secondary')} data-track="cta_click" data-track-label="Lihat proyek (hero)">
                Lihat proyek
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="2" y="2" width="5" height="5" rx="1" />
                  <rect x="9" y="2" width="5" height="5" rx="1" />
                  <rect x="2" y="9" width="5" height="5" rx="1" />
                  <rect x="9" y="9" width="5" height="5" rx="1" />
                </svg>
              </a>
            </div>

            <div data-reveal style={delay(5)} className="mt-8 flex flex-wrap items-center gap-4">
              <p className="text-sm text-ink-2">Temukan saya di</p>
              <SocialLinks />
            </div>
          </div>

          {/* Foto dalam lingkaran ungu + kartu angka melayang */}
          <div className="relative mx-auto w-full max-w-[420px]">
            <div aria-hidden data-reveal="left" style={delay(3)} className="dot-grid absolute -left-2 top-2 size-36 rounded-xl" />
            <div data-reveal="zoom" style={delay(1)} className="relative mx-auto aspect-square w-[78%]">
              {/* Cincin gradien berputar pelan di belakang foto; fotonya sendiri diam */}
              <div aria-hidden className="spin-slow absolute inset-0 rounded-full bg-gradient-to-br from-accent-2 to-accent shadow-[0_30px_80px_-20px_var(--glow)]" />
              <div className="relative size-full p-2">
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width={400}
                  height={400}
                  priority
                  className="size-full rounded-full object-cover"
                />
              </div>
            </div>
            <div data-reveal="left" style={delay(5)} className="absolute left-0 top-[58%]">
              <div className="float rounded-xl border border-line bg-card px-4 py-3 shadow-lg">
                <p className="tabular text-2xl font-bold text-accent-2">{years.value}</p>
                <p className="text-xs text-ink-2">{years.label}</p>
              </div>
            </div>
            <div data-reveal="right" style={delay(6)} className="absolute right-0 top-[12%]">
              <div className="float float-delay rounded-xl border border-line bg-card px-4 py-3 shadow-lg">
                <p className="tabular text-2xl font-bold text-accent-2">{projectsDone.value}</p>
                <p className="text-xs text-ink-2">{projectsDone.label}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Strip angka */}
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} data-reveal style={delay(i)} className="flex items-center gap-4 bg-card px-5 py-5">
              <StatIcon name={stat.icon} />
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-ink-2">{stat.label}</dt>
                <dd className="tabular text-2xl font-bold">
                  {/* Dihitung naik saat terlihat; pembaca layar langsung mendapat angka akhir */}
                  <span aria-hidden data-count={stat.value}>
                    {stat.value}
                  </span>
                  <span className="sr-only">{stat.value}</span>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
