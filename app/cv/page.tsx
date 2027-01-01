import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { buttonClass } from '@/components/ui'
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
      <h2 className="border-b border-ink pb-[1.5mm] font-serif text-[13pt] font-medium">{title}</h2>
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
    <div className="force-light min-h-dvh bg-bg-2 py-8 print:bg-white print:py-0">
      {/* Bar aksi, tidak ikut tercetak */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap justify-between gap-4 px-4 print:hidden">
        <Link href="/" className={buttonClass('secondary')}>
          Kembali ke beranda
        </Link>
        <a href={profile.cvPath} download className={buttonClass('primary')} data-track="file_download" data-track-label="CV (halaman cv)">
          Unduh PDF
        </a>
      </div>

      <main
        id="konten"
        className="mx-auto max-w-[210mm] rounded-md border border-line bg-white p-[14mm] text-[9.5pt] leading-[1.5] print:max-w-none print:rounded-none print:border-0 print:p-0"
      >
        {/* Kepala */}
        <header className="grid grid-cols-[1fr_auto] items-start gap-[8mm]">
          <div>
            <p className="text-[8pt] text-ink-2">Curriculum vitae</p>
            <h1 className="mt-[1mm] font-serif text-[26pt] leading-[1.1] font-medium tracking-[-0.01em]">{profile.name}</h1>
            <p className="mt-[2mm] text-[11.5pt] font-semibold text-accent">{profile.role}</p>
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
            <div className="relative size-[28mm] overflow-hidden rounded-[2mm]">
              <Image src={profile.photo} alt={profile.photoAlt} fill sizes="200px" className="object-cover" priority />
            </div>
          )}
        </header>

        <Section title="Ringkasan">
          <p>{profile.summary}</p>
          <p className="mt-[2mm]">{profile.about.join(' ')}</p>
        </Section>

        <Section title="Keahlian" keepTogether>
          <dl className="grid grid-cols-2 gap-x-[8mm] gap-y-[2mm]">
            {profile.skills.map((group) => (
              <div key={group.title} className="break-inside-avoid">
                <dt className="text-[8pt] font-semibold text-ink-2">{group.title.charAt(0) + group.title.slice(1).toLowerCase()}</dt>
                <dd className="mt-[0.5mm]">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Pengalaman">
          <ol className="space-y-[3.5mm]">
            {profile.experience.map((item) => (
              <li key={`${item.period}-${item.role}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-[4mm]">
                  <h3 className="font-serif text-[12pt] font-medium">{item.role}</h3>
                  <p className="tabular text-[8.5pt] text-ink-2">{item.period}</p>
                </div>
                <p className="font-semibold">{item.organization}</p>
                <p className="mt-[0.5mm]">{item.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Proyek pilihan">
          <ul className="grid grid-cols-2 gap-x-[8mm] gap-y-[3.5mm]">
            {projects.map((project) => (
              <li key={project.slug} className="break-inside-avoid">
                <h3 className="font-serif text-[11pt] leading-snug font-medium">{project.title}</h3>
                <p className="text-[8pt] text-ink-2">
                  {project.categories.join(', ')}
                  {project.role ? ` · ${project.role}` : ''}
                </p>
                <p className="mt-[0.5mm] text-[8.5pt]">{project.summary}</p>
                {project.stack.length > 0 && <p className="mt-[0.5mm] text-[8pt] text-ink-2">{project.stack.slice(0, 6).join(', ')}</p>}
                {project.demoUrl && (
                  <a href={project.demoUrl} className="text-[8pt] underline decoration-1 underline-offset-2">
                    {project.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

      </main>
    </div>
  )
}
