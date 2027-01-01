import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary'

// Tombol utama memakai aksen (satu-satunya bidang berwarna di halaman); sekunder hanya garis tipis
const BUTTON_BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[15px] font-semibold transition-colors'
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-ink hover:text-bg',
  secondary: 'border border-ink-2 text-ink hover:border-ink hover:bg-ink hover:text-bg',
}

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${extra}`
}

/** Lebar konten & gutter yang sama di semua section */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-5 md:px-8 ${className}`}>{children}</div>
}

/**
 * Judul section bernomor ala daftar isi laporan cetak (motif identitas situs).
 * Nomor memakai serif miring berwarna aksen; judul serif besar.
 */
export function SectionTitle({
  index,
  title,
  id,
  lead,
}: {
  index: string
  title: string
  id: string
  lead?: ReactNode
}) {
  return (
    <header className="border-t border-line pt-6">
      <p className="tabular font-serif text-lg italic text-accent">{index}</p>
      <h2 id={id} className="mt-1 font-serif text-[clamp(2rem,4.2vw,3rem)] leading-[1.1] font-medium tracking-[-0.01em]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[60ch] text-ink-2">{lead}</p>}
    </header>
  )
}
