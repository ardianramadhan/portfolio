import type { MetadataRoute } from 'next'
import { profile } from '@/data/profile'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name}, Portofolio`,
    short_name: 'Awaludhi',
    description: profile.seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b14',
    theme_color: '#0b0b14',
    lang: 'id',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}
