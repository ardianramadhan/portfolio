import { profile } from '@/data/profile'
import { Container, SectionTitle } from './ui'

export default function Experience() {
  return (
    <section id="pengalaman" aria-labelledby="pengalaman-title" className="bg-bg-2 py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Judul menempel di kiri saat daftar di kanan di-scroll */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionTitle
              index="02"
              id="pengalaman-title"
              title="Pengalaman"
              lead="Sejak 2018 membangun backend dan produk web, dari studio pengembangan di Bandung sampai platform internal Amazing Group."
            />
          </div>
        </div>

        <ol className="lg:col-span-8">
          {profile.experience.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="grid gap-x-8 gap-y-2 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[10rem_1fr] lg:first:pt-6 lg:first:border-t"
            >
              <p className="tabular pt-1 text-sm text-ink-2">{item.period}</p>
              <div>
                <h3 className="font-serif text-2xl leading-snug font-medium">{item.role}</h3>
                <p className="mt-1 text-[15px] font-semibold">{item.organization}</p>
                <p className="mt-3 max-w-[60ch] text-ink-2">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
