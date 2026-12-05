'use client'

import { useEffect, type RefObject } from 'react'

/**
 * Fallback untuk browser tanpa scroll-driven animation.
 * Elemen yang belum terlihat disembunyikan lalu dimunculkan sekali saat masuk viewport.
 * Tanpa JS, class tidak pernah dipasang sehingga konten tetap terlihat.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') return
    if (CSS.supports('animation-timeline: view()')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let primed = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!primed) {
          primed = true
          // Elemen yang sudah terlihat saat halaman dimuat tidak perlu disembunyikan.
          if (entry.isIntersecting) {
            observer.disconnect()
            return
          }
          el.classList.add('reveal-pending')
          return
        }
        if (entry.isIntersecting) {
          el.classList.add('reveal-shown')
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [ref])
}
