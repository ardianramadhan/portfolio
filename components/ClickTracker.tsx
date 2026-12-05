'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

/**
 * Mencatat klik pada elemen ber-atribut data-track (mis. data-track="contact" data-track-label="WhatsApp").
 * Dengan cara ini komponen server cukup diberi atribut, tanpa perlu dijadikan client component.
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
      if (!el) return
      const params: Record<string, string> = {}
      if (el.dataset.trackLabel) params.label = el.dataset.trackLabel
      if (el instanceof HTMLAnchorElement) params.link_url = el.href
      track(el.dataset.track!, params)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
