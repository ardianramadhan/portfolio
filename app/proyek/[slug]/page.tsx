import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { Container, buttonClass } from '@/components/ui'
import { profile } from '@/data/profile'
import { getProject, projects } from '@/data/projects'

type Params = { params: Promise<{ slug: string }> }

// Static export: semua halaman proyek dibuat saat build, slug lain jadi 404
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  const title = `${project.title}, studi kasus`
  const images = project.image ? [{ url: project.image, width: 1280, height: 720, alt: project.title }] : undefined
  return {
    title,
    description: project.summary,
    keywords: [project.title, ...project.categories, ...project.stack, profile.name],
    alternates: { canonical: `/proyek/${project.slug}` },
    openGraph: { type: 'article', url: `/proyek/${project.slug}`, title: `${title} | ${profile.name}`, description: project.summary, images },
    twitter: { card: 'summary_large_image', title: `${title} | ${profile.name}`, description: project.summary, images: images?.map((i) => i.url) },
  }
}

const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export default async function ProjectDetail({ params }: Params) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const index = projects.indexOf(project)
  const prev = projects[index - 1]
  const next = projects[index + 1]
  const number = String(index + 1).padStart(2, '0')
  const url = `${profile.siteUrl}/proyek/${project.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#proyek`,
        name: project.title,
        description: project.description,
        url,
        image: project.image ? `${profile.siteUrl}${project.image}` : undefined,
        keywords: project.stack.join(', '),
        genre: project.categories.join(', '),
        creator: { '@type': 'Person', name: profile.name, url: profile.siteUrl },
        ...(project.demoUrl ? { sameAs: project.demoUrl } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: profile.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Karya', item: `${profile.siteUrl}/#karya` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        // Escape '<' agar isi JSON tidak bisa menutup tag script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <main id="konten" tabIndex={-1} className="outline-none">
        <article aria-labelledby="proyek-judul">
          <Container className="pt-10 md:pt-16">
            <Link
              href="/#karya"
              className="inline-flex min-h-11 items-center text-[15px] text-ink-2 underline decoration-line underline-offset-4 hover:text-ink"
            >
              Kembali ke semua karya
            </Link>

            <header className="mt-8 max-w-[820px]">
              <p className="text-sm text-ink-2">
                <span className="tabular font-serif italic text-accent">{number}</span>
                <span className="mx-2 text-line" aria-hidden>
                  /
                </span>
                {project.categories.join(', ')}
              </p>
              <h1
                id="proyek-judul"
                className="mt-4 font-serif text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.05] font-medium tracking-[-0.02em]"
              >
                {project.title}
              </h1>
              <p className="mt-6 max-w-[56ch] text-xl text-ink-2">{project.summary}</p>

              {(project.demoUrl || project.sourceUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClass('primary')}
                      data-track="outbound_project"
                      data-track-label={`Live demo: ${project.slug}`}
                    >
                      Buka situs live
                      <span className="sr-only"> (buka di tab baru)</span>
                    </a>
                  )}
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClass('secondary')}
                      data-track="outbound_project"
                      data-track-label={`Source: ${project.slug}`}
                    >
                      Lihat source code
                      <span className="sr-only"> (buka di tab baru)</span>
                    </a>
                  )}
                </div>
              )}
            </header>
          </Container>

          {project.image && (
            <Container className="mt-12 md:mt-16">
              <Image
                src={project.image}
                alt={`Tampilan ${project.title}`}
                width={1280}
                height={720}
                priority
                sizes="(min-width: 1120px) 1056px, 100vw"
                className="h-auto w-full rounded-lg border border-line"
              />
            </Container>
          )}

          <Container className="mt-14 grid gap-14 pb-20 md:mt-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium">Ringkasan</h2>
              <p className="mt-5 font-serif text-[1.25rem] leading-[1.65]">{project.description}</p>

              {project.features.length > 0 && (
                <>
                  <h2 className="mt-14 font-serif text-3xl font-medium">Yang dibangun</h2>
                  <ol className="mt-6 border-t border-line">
                    {project.features.map((feature, i) => (
                      <li key={feature} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-line py-4">
                        <span className="tabular pt-0.5 font-serif italic text-accent">{String(i + 1).padStart(2, '0')}</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            {/* Fakta singkat: di mobile tampil lebih dulu agar teknologi langsung terlihat */}
            <aside aria-label="Fakta proyek" className="order-first lg:order-none lg:col-span-4 lg:col-start-9">
              <dl className="divide-y divide-line border-y border-line lg:sticky lg:top-28">
                {project.role && (
                  <div className="py-4">
                    <dt className="text-sm text-ink-2">Peran</dt>
                    <dd className="mt-1 font-medium">{project.role}</dd>
                  </div>
                )}
                <div className="py-4">
                  <dt className="text-sm text-ink-2">Kategori</dt>
                  <dd className="mt-1 font-medium">{project.categories.join(', ')}</dd>
                </div>
                {project.stack.length > 0 && (
                  <div className="py-4">
                    <dt className="text-sm text-ink-2">Teknologi</dt>
                    <dd className="mt-1 leading-relaxed font-medium">{project.stack.join(', ')}</dd>
                  </div>
                )}
                {project.demoUrl && (
                  <div className="py-4">
                    <dt className="text-sm text-ink-2">Situs</dt>
                    <dd className="mt-1">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-words font-medium underline decoration-line underline-offset-4 hover:text-accent"
                      >
                        {displayUrl(project.demoUrl)}
                        <span className="sr-only"> (buka di tab baru)</span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </Container>
        </article>

        {/* Navigasi antar proyek */}
        <nav aria-label="Proyek lain" className="border-t border-line bg-bg-2">
          <Container className="grid gap-4 py-10 sm:grid-cols-2">
            {prev ? (
              <Link href={`/proyek/${prev.slug}`} className="group rounded-lg border border-line bg-bg p-5 transition-colors hover:border-ink-2">
                <span className="text-sm text-ink-2">Sebelumnya</span>
                <span className="mt-1 block font-serif text-xl font-medium group-hover:text-accent">{prev.title}</span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
            {next && (
              <Link
                href={`/proyek/${next.slug}`}
                className="group rounded-lg border border-line bg-bg p-5 text-right transition-colors hover:border-ink-2"
              >
                <span className="text-sm text-ink-2">Berikutnya</span>
                <span className="mt-1 block font-serif text-xl font-medium group-hover:text-accent">{next.title}</span>
              </Link>
            )}
          </Container>
        </nav>
      </main>
      <Footer />
    </>
  )
}
