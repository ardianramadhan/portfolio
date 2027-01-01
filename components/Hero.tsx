import Image from 'next/image'
import { profile } from '@/data/profile'
import SocialLinks from './SocialLinks'
import { Container, buttonClass } from './ui'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pb-16 pt-12 md:pb-24 md:pt-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-20">
        <div>
          <p className="text-[15px] text-ink-2">
            {profile.name} · {profile.role} · {profile.location}
          </p>
          {/* Titik fokus halaman: kalimat Anda sendiri, bukan jargon */}
          <h1
            id="hero-title"
            className="mt-6 max-w-[16ch] font-serif text-[clamp(2.6rem,6.4vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.02em]"
          >
            {profile.headline}
          </h1>
          <p className="mt-8 max-w-[54ch] text-lg text-ink-2">{profile.summary}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#karya" className={buttonClass('primary')} data-track="cta_click" data-track-label="Lihat studi kasus (hero)">
              Lihat studi kasus
            </a>
            <a
              href={`mailto:${profile.links.email}`}
              className={buttonClass('secondary')}
              data-track="contact"
              data-track-label="Email (hero)"
            >
              Kirim email
            </a>
          </div>
        </div>

        <aside aria-label="Sekilas" className="flex flex-col gap-8 lg:pt-3">
          <figure className="flex items-center gap-4 lg:flex-col lg:items-start">
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              width={200}
              height={200}
              priority
              className="size-24 rounded-md object-cover lg:size-[200px]"
            />
            <figcaption className="text-sm leading-relaxed text-ink-2">
              <span className="block font-semibold text-ink">Saat ini</span>
              {profile.currentPosition}
            </figcaption>
          </figure>

          {/* Angka dari data Anda sendiri (data/profile.ts) */}
          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6 lg:grid-cols-1 lg:gap-5">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-ink-2">{stat.label}</dt>
                <dd className="tabular font-serif text-3xl font-medium">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <SocialLinks />
        </aside>
      </Container>
    </section>
  )
}
