import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Press_Start_2P } from 'next/font/google'
import Analytics from '@/components/Analytics'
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

const { title, description, keywords } = profile.seo
const ogImage = { url: '/og-image.png', width: 1200, height: 630, alt: `${profile.name} — ${profile.role}` }

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  keywords,
  applicationName: `${profile.name} — Portofolio`,
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  category: 'technology',
  alternates: { canonical: '/' },
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  // Isi env NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION dengan kode dari Google Search Console
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: 'profile',
    locale: 'id_ID',
    url: '/',
    siteName: profile.name,
    title,
    description,
    images: [ogImage],
    firstName: 'Awaludhi',
    lastName: 'Ardian',
    username: 'ardianramadhan',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  // Agar bottom navbar bisa memakai area aman (home indicator iPhone)
  viewportFit: 'cover',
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
        <Analytics />
      </body>
    </html>
  )
}
