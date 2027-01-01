'use client'

import { useState } from 'react'
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from '@/data/projects'
import ProjectCard from './ProjectCard'
import { delay } from './ui'

type Filter = 'Semua' | ProjectCategory

/** Grid semua proyek dengan filter kategori */
export default function ProjectsBrowser() {
  const [filter, setFilter] = useState<Filter>('Semua')
  const filters: Filter[] = ['Semua', ...PROJECT_CATEGORIES.filter((c) => projects.some((p) => p.categories.includes(c)))]
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <>
      <div role="group" aria-label="Filter kategori" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => {
          const count = f === 'Semua' ? projects.length : projects.filter((p) => p.categories.includes(f)).length
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                filter === f ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-card text-ink-2 hover:border-accent-2 hover:text-ink'
              }`}
            >
              {f}
              <span className="tabular text-xs opacity-80">{count}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {visible.length} proyek
      </p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <li key={project.slug} data-reveal style={delay(i % 3)}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </>
  )
}
