import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { Container, SectionTitle } from './ui'

const number = (slug: string) => String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, '0')

export default function Work() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="karya" aria-labelledby="karya-title" className="py-16 md:py-24">
      <Container>
        <SectionTitle
          index="01"
          id="karya-title"
          title="Karya terpilih"
          lead={`${projects.length} proyek: sistem internal, produk donasi, SaaS, dan aplikasi desktop. Tiga di antaranya saya uraikan lebih dalam di bawah.`}
        />

        {/* Studi kasus unggulan: gambar & teks bergantian sisi supaya ritme tidak monoton */}
        <div className="mt-14 space-y-20 md:space-y-28">
          {featured.map((project, i) => (
            <article
              key={project.slug}
              aria-labelledby={`karya-${project.slug}`}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <Link
                href={`/proyek/${project.slug}`}
                tabIndex={-1}
                aria-hidden
                className={`group block overflow-hidden rounded-lg border border-line bg-bg-2 lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt=""
                    width={1280}
                    height={720}
                    sizes="(min-width: 1120px) 620px, 100vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                )}
              </Link>

              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                <p className="text-sm text-ink-2">
                  <span className="tabular font-serif italic text-accent">{number(project.slug)}</span>
                  <span className="mx-2 text-line" aria-hidden>
                    /
                  </span>
                  {project.categories.join(', ')}
                </p>
                <h3 id={`karya-${project.slug}`} className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight font-medium">
                  {project.title}
                </h3>
                <p className="mt-4 text-ink-2">{project.description}</p>
                {project.stack.length > 0 && (
                  <p className="mt-5 text-sm text-ink-2">
                    <span className="font-semibold text-ink">Teknologi: </span>
                    {project.stack.slice(0, 6).join(', ')}
                  </p>
                )}
                <Link
                  href={`/proyek/${project.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  Baca studi kasus
                  <span className="sr-only"> {project.title}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Proyek lain: daftar bernomor ala daftar isi */}
        <div className="mt-24">
          <h3 className="font-serif text-2xl font-medium">Proyek lainnya</h3>
          <ul className="mt-6 border-t border-line">
            {others.map((project) => (
              <li key={project.slug} className="border-b border-line">
                <Link
                  href={`/proyek/${project.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 py-5 transition-colors hover:bg-bg-2 md:grid-cols-[3rem_1.3fr_1fr] md:px-3"
                >
                  <span className="tabular font-serif italic text-accent">{number(project.slug)}</span>
                  <span>
                    <span className="block font-serif text-xl leading-snug font-medium group-hover:text-accent">{project.title}</span>
                    <span className="mt-1 block text-[15px] text-ink-2">{project.summary}</span>
                  </span>
                  <span className="col-start-2 text-sm text-ink-2 md:col-start-3 md:text-right">
                    {project.categories.join(', ')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
