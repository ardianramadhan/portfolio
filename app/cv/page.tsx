import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { pixelButtonClass } from '@/components/PixelButton'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

// Versi cetak CV. public/cv.pdf dibuat dari halaman ini lewat `npm run cv`.
export const metadata: Metadata = {
  title: 'CV',
  description: `Curriculum vitae ${profile.name}, ${profile.role}.`,
  robots: { index: false },
}

const site = profile.siteUrl.replace(/^https?:\/\//, '')

function Section({ title, children, keepTogether = false }: { title: string; children: React.ReactNode; keepTogether?: boolean }) {
  return (
    <section className={`mt-[6mm] ${keepTogether ? 'break-inside-avoid' : ''}`}>
      <h2 className="border-b-[3px] border-ink pb-[1.5mm] font-pixel text-[8.5pt] tracking-wide">{title}</h2>
      <div className="mt-[3mm]">{children}</div>
    </section>
  )
}

export default function CvPage() {
  const { links } = profile
  const contacts = [
    ['Email', links.email, `mailto:${links.email}`],
    ['WhatsApp', links.whatsappLabel, links.whatsapp],
    ['LinkedIn', 'linkedin.com/in/awaludhi-ardian', links.linkedin],
    ['GitHub', links.githubLabel, links.github],
    ['Portofolio', site, profile.siteUrl],
  ]

  return (
    <div className="min-h-dvh bg-checker py-8 print:bg-paper print:py-0">
      {/* Bar aksi, tidak ikut tercetak */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap justify-between gap-4 px-4 print:hidden">
        <Link href="/" className={pixelButtonClass('secondary')}>
          <span aria-hidden>◀</span> BERANDA
        </Link>
        <a href={profile.cvPath} download className={pixelButtonClass('primary')} data-track="file_download" data-track-label="CV (halaman cv)">
          UNDUH PDF
        </a>
      </div>

      <main
        id="konten"
        className="mx-auto max-w-[210mm] border-4 border-ink bg-paper p-[14mm] text-[9.5pt] leading-[1.5] shadow-card print:max-w-none print:border-0 print:p-0 print:shadow-none"
      >
        {/* Kepala */}
        <header className="grid grid-cols-[1fr_auto] items-start gap-[8mm]">
          <div>
            <p className="font-pixel text-[6.5pt]">CURRICULUM VITAE</p>
            <h1 className="mt-[3mm] font-pixel text-[19pt] leading-[1.3]">{profile.name.toUpperCase()}</h1>
            <p className="mt-[2mm] text-[12pt] font-bold">{profile.role}</p>
            <p className="text-[9.5pt]">{profile.location}, Indonesia</p>

            <ul className="mt-[4mm] grid grid-cols-2 gap-x-[6mm] gap-y-[1mm] text-[8.5pt]">
              {contacts.map(([label, text, href]) => (
                <li key={label} className="flex gap-[2mm]">
                  <span className="w-[17mm] shrink-0 font-bold">{label}</span>
                  <a href={href} className="underline decoration-1 underline-offset-2 [overflow-wrap:anywhere]">
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {profile.photo && (
            <div className="relative size-[30mm] border-[3px] border-ink shadow-[2mm_2mm_0_#000]">
              <Image src={profile.photo} alt={profile.photoAlt} fill sizes="200px" className="object-cover" priority />
            </div>
          )}
        </header>

        <Section title="RINGKASAN">
          <p>{profile.summary}</p>
          <p className="mt-[2mm]">{profile.about.join(' ')}</p>
        </Section>

        <Section title="SKILL" keepTogether>
          <dl className="grid grid-cols-2 gap-x-[8mm] gap-y-[2mm]">
            {profile.skills.map((group) => (
              <div key={group.title} className="break-inside-avoid">
                <dt className="font-pixel text-[6.5pt]">{group.title}</dt>
                <dd className="mt-[1mm]">{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="PENGALAMAN">
          <ol className="space-y-[3.5mm]">
            {profile.experience.map((item) => (
              <li key={`${item.period}-${item.role}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[4mm]">
                  <h3 className="text-[10.5pt] font-bold">{item.role}</h3>
                  <p className="font-pixel text-[6.5pt]">{item.period}</p>
                </div>
                <p className="font-semibold">{item.organization}</p>
                <p className="mt-[0.5mm]">{item.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="PROYEK PILIHAN">
          <ul className="grid grid-cols-2 gap-x-[8mm] gap-y-[3.5mm]">
            {projects.map((project) => (
              <li key={project.slug} className="break-inside-avoid">
                <h3 className="font-bold leading-snug">{project.title}</h3>
                <p className="text-[7.5pt] font-semibold uppercase tracking-wide">
                  {project.categories.join(' / ')}
                  {project.role ? ` · ${project.role}` : ''}
                </p>
                <p className="mt-[0.5mm] text-[8.5pt]">{project.summary}</p>
                {project.stack.length > 0 && <p className="mt-[0.5mm] text-[8pt]">&gt; {project.stack.slice(0, 6).join(' · ')}</p>}
                {project.demoUrl && (
                  <a href={project.demoUrl} className="text-[8pt] underline decoration-1 underline-offset-2">
                    {project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <footer className="mt-[7mm] border-t-[3px] border-ink pt-[2mm] text-[8pt]">
          Detail setiap proyek: <a href={profile.siteUrl} className="underline">{site}</a>
        </footer>
      </main>
    </div>
  )
}
