import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Press_Start_2P } from 'next/font/google'
import { profile } from '@/data/profile'
import './globals.css'

const pressStart = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-press-start',
})

// Font teks informasi: mudah dibaca. Font pixel hanya untuk judul, label, dan tombol.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
})

const title = `${profile.name} — ${profile.role}`
const description = `Portofolio ${profile.name}, ${profile.role} di ${profile.location}. ${profile.summary}`

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    locale: 'id_ID',
    url: '/',
    siteName: profile.name,
    title,
    description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${profile.name} — portofolio pixel art` }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${pressStart.variable} ${jakarta.variable}`}>
      <body>
        <a
          href="#konten"
          className="sr-only z-[100] bg-ink px-4 py-3 font-pixel text-label-lg text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  )
}
