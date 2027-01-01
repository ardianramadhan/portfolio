import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

const BUTTON_BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-semibold transition-[color,background-color,border-color,filter,transform] duration-200 active:scale-[0.97]'
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:brightness-110',
  secondary: 'border border-line bg-card text-ink hover:border-accent-2 hover:text-accent-2',
}

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${extra}`
}

/** Urutan muncul untuk [data-reveal]: tiap langkah menunda 90ms (lihat globals.css) */
export const delay = (step: number) => ({ '--d': step }) as CSSProperties

/** Lebar konten & gutter yang sama di semua section */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>
}

/** Judul section seperti referensi: judul di kiri, aksi opsional di kanan */
export function SectionHeading({
  id,
  title,
  action,
}: {
  id: string
  title: string
  action?: { href: string; label: string }
}) {
  return (
    <div data-reveal className="flex items-end justify-between gap-4">
      <h2 id={id} className="text-2xl font-bold tracking-tight md:text-[1.75rem]">
        {title}
      </h2>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-2 hover:underline hover:underline-offset-4"
        >
          {action.label}
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      )}
    </div>
  )
}

/** Kartu permukaan standar */
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-card ${className}`}>{children}</div>
}
