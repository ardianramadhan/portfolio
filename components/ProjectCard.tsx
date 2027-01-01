import Image from 'next/image'
import Link from 'next/link'
import { siGithub } from 'simple-icons'
import type { Project } from '@/data/projects'
import BrandIcon from './BrandIcon'

const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export default function ProjectCard({ project }: { project: Project }) {
  const detail = `/proyek/${project.slug}`
  return (
    <article
      aria-labelledby={`kartu-${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-accent-2/60 hover:shadow-[0_24px_50px_-24px_var(--glow)]"
    >
      <Link href={detail} tabIndex={-1} aria-hidden className="block overflow-hidden border-b border-line bg-raise">
        {project.image && (
          <Image
            src={project.image}
            alt=""
            width={1280}
            height={720}
            sizes="(min-width: 1200px) 290px, (min-width: 640px) 45vw, 100vw"
            className="aspect-[16/10] h-auto w-full object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.06]"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 id={`kartu-${project.slug}`} className="text-[17px] leading-snug font-bold">
          <Link href={detail} className="hover:text-accent-2">
            {project.title}
          </Link>
        </h3>
        {project.stack.length > 0 && <p className="mt-1.5 text-xs text-ink-2">{project.stack.slice(0, 4).join(', ')}</p>}
        <p className="mt-3 text-sm text-ink-2">{project.summary}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link href={detail} className="inline-flex min-h-11 items-center text-sm font-semibold text-accent-2 hover:underline hover:underline-offset-4">
            Studi kasus
            <span className="sr-only"> {project.title}</span>
          </Link>
          <div className="flex items-center gap-1">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={displayUrl(project.demoUrl)}
                data-track="outbound_project"
                data-track-label={`Live: ${project.slug}`}
                className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-ink-2 hover:text-ink"
              >
                Live
                <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only"> {project.title} (buka di tab baru)</span>
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Source code"
                data-track="outbound_project"
                data-track-label={`Source: ${project.slug}`}
                className="grid size-11 place-items-center text-ink-2 hover:text-ink"
              >
                <BrandIcon icon={siGithub} mono className="size-[18px]" />
                <span className="sr-only">Source code {project.title} (buka di tab baru)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
