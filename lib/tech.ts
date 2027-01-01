import {
  siDocker,
  siElectron,
  siJavascript,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siRedis,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons'
import { projects } from '@/data/projects'

// Nama teknologi di data proyek memuat versi/varian ("Laravel 13", "PostgreSQL (RLS)").
// Dinormalkan supaya bisa dihitung per teknologi.
const ALIASES: [RegExp, string][] = [
  [/^laravel/i, 'Laravel'],
  [/^next\.?js/i, 'Next.js'],
  [/^react(?! native)/i, 'React'],
  [/^typescript/i, 'TypeScript'],
  [/^javascript/i, 'JavaScript'],
  [/^postgresql/i, 'PostgreSQL'],
  [/^redis/i, 'Redis'],
  [/^tailwind/i, 'Tailwind CSS'],
  [/^supabase/i, 'Supabase'],
  [/^php/i, 'PHP'],
  [/^node/i, 'Node.js'],
  [/^vite/i, 'Vite'],
  [/^electron/i, 'Electron'],
]

export const TECH_ICONS: Record<string, SimpleIcon> = {
  Laravel: siLaravel,
  'Next.js': siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  'Tailwind CSS': siTailwindcss,
  Supabase: siSupabase,
  PHP: siPhp,
  'Node.js': siNodedotjs,
  Vite: siVite,
  Electron: siElectron,
  Docker: siDocker,
  MySQL: siMysql,
  MongoDB: siMongodb,
}

export function normalizeTech(name: string) {
  return ALIASES.find(([re]) => re.test(name.trim()))?.[1] ?? name.trim()
}

/** Jumlah proyek yang memakai tiap teknologi, dari yang terbanyak */
export function techUsage() {
  const counts = new Map<string, number>()
  for (const project of projects) {
    const unique = new Set(project.stack.map(normalizeTech))
    unique.forEach((tech) => counts.set(tech, (counts.get(tech) ?? 0) + 1))
  }
  return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
}

/** Banyaknya teknologi berbeda yang dipakai di seluruh proyek */
export const techCount = () => techUsage().length
