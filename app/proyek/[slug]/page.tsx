import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import PixelButton, { pixelButtonClass } from '@/components/PixelButton'
import PixelCard from '@/components/PixelCard'
import PixelSprite from '@/components/PixelSprite'
import { profile } from '@/data/profile'
import { getProject, projects } from '@/data/projects'
import { SPRITES } from '@/data/sprites'

type Params = { params: Promise<{ slug: string }> }

// Static export: semua halaman proyek dibuat saat build, slug lain jadi 404
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  const title = `${project.title} — Proyek`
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
          { '@type': 'ListItem', position: 2, name: 'Proyek', item: `${profile.siteUrl}/#proyek` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <main id="konten" tabIndex={-1} className="outline-none">
        <article aria-labelledby="proyek-judul">
          {/* Kepala */}
          <header className="border-b-4 border-ink">
            <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-16">
              <Link
                href="/#proyek"
                className="inline-flex min-h-11 items-center gap-2 font-pixel text-label underline decoration-4 underline-offset-[6px] hover:bg-ink hover:text-paper hover:no-underline"
              >
                <span aria-hidden>◀</span> KEMBALI KE PROYEK
              </Link>

              <div className="mt-8 flex items-center gap-4">
                <PixelSprite map={SPRITES.chest} size={4} className="bob shrink-0" />
                <p className="font-pixel text-label-lg">
                  PROYEK {number}/{String(projects.length).padStart(2, '0')}
                </p>
              </div>
              <h1 id="proyek-judul" className="mt-5 max-w-[30ch] font-pixel text-h2">
                {project.title}
              </h1>
              <p className="mt-5 max-w-[60ch] text-body-lg">{project.summary}</p>

              {(project.demoUrl || project.sourceUrl) && (
                <div className="mt-8 flex flex-wrap gap-5 p-1">
                  {project.demoUrl && (
                    <PixelButton href={project.demoUrl} target="_blank" rel="noopener noreferrer" data-track="outbound_project" data-track-label={`Live demo: ${project.slug}`}>
                      <span aria-hidden>▶</span> LIVE DEMO <span aria-hidden>↗</span>
                      <span className="sr-only">(buka di tab baru)</span>
                    </PixelButton>
                  )}
                  {project.sourceUrl && (
                    <PixelButton href={project.sourceUrl} variant="secondary" target="_blank" rel="noopener noreferrer" data-track="outbound_project" data-track-label={`Source: ${project.slug}`}>
                      SOURCE CODE <span aria-hidden>↗</span>
                      <span className="sr-only">(buka di tab baru)</span>
                    </PixelButton>
                  )}
                </div>
              )}
            </div>
          </header>

          <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-16">
            {/* Gambar */}
            <PixelCard className="relative aspect-video w-full overflow-hidden">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`Tampilan ${project.title}`}
                  fill
                  priority
                  sizes="(min-width: 1200px) 1150px, 100vw"
                  className="object-cover"
                />
              ) : (
                <div aria-hidden className="checker size-full" />
              )}
            </PixelCard>

            <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_340px]">
              {/* Deskripsi & fitur */}
              <div>
                <h2 className="font-pixel text-h3">TENTANG PROYEK</h2>
                <p className="mt-4 max-w-[65ch] text-body-lg">{project.description}</p>

                {project.features.length > 0 && (
                  <>
                    <h2 className="mt-12 font-pixel text-h3">FITUR UTAMA</h2>
                    <ul className="mt-5 space-y-4">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-4 text-body-lg">
                          <span aria-hidden className="mt-[0.55em] size-3 shrink-0 bg-ink" />
                          <span className="max-w-[60ch]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              {/* Info samping */}
              <aside className="order-first space-y-8 lg:order-none" aria-label="Info proyek">
                {project.stack.length > 0 && (
                  <div className="on-dark bg-ink p-6 text-paper">
                    <h2 className="font-pixel text-label-lg">SKILL & TEKNOLOGI</h2>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li key={item} className="bg-paper px-3 py-1 text-body text-ink">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <PixelCard className="p-6">
                  <h2 className="font-pixel text-label-lg">KATEGORI</h2>
                  <p className="mt-3 text-body-lg">{project.categories.join(' · ')}</p>
                  {project.role && (
                    <>
                      <h2 className="mt-6 font-pixel text-label-lg">PERAN</h2>
                      <p className="mt-3 text-body-lg">{project.role}</p>
                    </>
                  )}
                </PixelCard>
              </aside>
            </div>
          </div>
        </article>

        {/* Navigasi antar proyek */}
        <nav aria-label="Proyek lain" className="border-y-4 border-ink">
          <div className="mx-auto grid max-w-[1200px] gap-6 px-4 py-10 sm:grid-cols-2 md:px-6">
            {prev ? (
              <Link href={`/proyek/${prev.slug}`} className="group block border-4 border-ink p-5 hover:bg-ink hover:text-paper">
                <span className="font-pixel text-label">◀ SEBELUMNYA</span>
                <span className="mt-2 block text-body-lg font-bold">{prev.title}</span>
              </Link>
            ) : (
              <span aria-hidden />
            )}
            {next && (
              <Link href={`/proyek/${next.slug}`} className="group block border-4 border-ink p-5 text-right hover:bg-ink hover:text-paper">
                <span className="font-pixel text-label">BERIKUTNYA ▶</span>
                <span className="mt-2 block text-body-lg font-bold">{next.title}</span>
              </Link>
            )}
          </div>
          <div className="pb-10 text-center">
            <Link href="/#proyek" className={pixelButtonClass('primary')}>
              SEMUA PROYEK
            </Link>
          </div>
        </nav>
      </main>
      <Footer />
    </>
  )
}
