// Tracking untuk iklan & analitik. Semua ID diambil dari env; kalau kosong, tidak ada script yang dimuat
// dan track() tidak melakukan apa-apa.

export const analytics = {
  gaId: process.env.NEXT_PUBLIC_GA_ID || '', // Google Analytics 4, mis. G-XXXXXXXXXX
  adsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '', // Google Ads, mis. AW-123456789
  adsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || '', // label konversi "Lead" dari Google Ads
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '', // Meta (Facebook/Instagram) Pixel
}

type Params = Record<string, string | number>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

// Nama event GA4 → event standar Meta Pixel
const META_EVENTS: Record<string, string> = {
  generate_lead: 'Lead',
  contact: 'Contact',
  file_download: 'ViewContent',
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', event, params)

  // Konversi Google Ads untuk lead (form kontak terkirim)
  if (event === 'generate_lead' && analytics.adsId && analytics.adsLeadLabel) {
    window.gtag?.('event', 'conversion', { send_to: `${analytics.adsId}/${analytics.adsLeadLabel}` })
  }

  const metaEvent = META_EVENTS[event]
  if (metaEvent) window.fbq?.('track', metaEvent, params)
  else window.fbq?.('trackCustom', event, params)
}
