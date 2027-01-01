import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import ProjectsBrowser from '@/components/ProjectsBrowser'
import { Container } from '@/components/ui'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Semua proyek',
  description: `${projects.length} proyek ${profile.name}: sistem internal, produk donasi, SaaS, aplikasi mobile, dan desktop.`,
  alternates: { canonical: '/proyek' },
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="konten" tabIndex={-1} className="outline-none">
        <Container className="pb-20 pt-10 md:pt-14">
          <Link
            href="/#proyek"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M13 8H3M7 4 3 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Kembali ke beranda
          </Link>
          <h1 className="mt-4 text-[clamp(2rem,5vw,3rem)] leading-tight font-extrabold tracking-tight">
            Semua <span className="text-accent-2">proyek</span>
          </h1>
          <p className="mt-3 max-w-[60ch] text-ink-2">
            {projects.length} proyek yang saya bangun atau ikut kerjakan: dari platform internal grup perusahaan sampai aplikasi
            pribadi. Setiap kartu membuka studi kasusnya.
          </p>
          <div className="mt-8">
            <ProjectsBrowser />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
