import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'
import { Container, SectionHeading, delay } from './ui'

export default function Work() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="proyek" aria-labelledby="proyek-title" className="py-14 md:py-20">
      <Container>
        <SectionHeading id="proyek-title" title="Proyek unggulan" action={{ href: '/proyek', label: `Semua proyek (${projects.length})` }} />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, i) => (
            <li key={project.slug} data-reveal style={delay(i)}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
