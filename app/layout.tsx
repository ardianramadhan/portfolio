import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Analytics from '@/components/Analytics'
import Motion from '@/components/Motion'
import { profile } from '@/data/profile'
import './globals.css'

// Plus Jakarta Sans: sans geometris seperti referensi desain, buatan foundry Indonesia
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
})

const { title, description, keywords } = profile.seo
const ogImage = { url: '/og-image.png', width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  keywords,
  applicationName: `${profile.name}, Portofolio`,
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
  themeColor: '#0b0b14',
  // Agar bottom navbar bisa memakai area aman (home indicator iPhone)
  viewportFit: 'cover',
}

// Pasang tema (default gelap) dan mode gerak sebelum halaman tampil, supaya tidak berkedip
const themeScript = `(function(){var h=document.documentElement;try{var t=localStorage.getItem('theme');h.dataset.theme=t==='light'?'light':'dark'}catch(e){h.dataset.theme='dark'}try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('motion');setTimeout(function(){if(!h.dataset.motionReady)h.classList.remove('motion')},3000)}}catch(e){}})()`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#konten"
          className="sr-only z-[100] rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Lewati ke konten
        </a>
        {/* Progress baca (animasi berbasis scroll, lihat globals.css) */}
        <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-accent to-accent-2" />
        {children}
        <Motion />
        <Analytics />
      </body>
    </html>
  )
}
