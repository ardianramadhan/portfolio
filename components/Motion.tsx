'use client'

import { useEffect } from 'react'

// Menjalankan gerak saat scroll: elemen [data-reveal] diberi .is-in ketika masuk layar,
// angka [data-count] dihitung naik dari 0. Tanpa JS (atau reduced motion) semua tampil apa adanya.
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('motion')) return
    root.dataset.motionReady = '1'

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          entry.target.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
          reveal.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const scan = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => reveal.observe(el))
    scan()
    // Elemen baru (pindah halaman, filter proyek) ikut diamati
    const mutations = new MutationObserver(scan)
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      reveal.disconnect()
      mutations.disconnect()
    }
  }, [])

  return null
}

/** Hitung naik "13+" dari 0 ke 13, akhiran tetap. Teks akhir sudah ada di HTML. */
function countUp(el: HTMLElement) {
  const final = el.dataset.count ?? el.textContent ?? ''
  const match = final.match(/^(\d+)(.*)$/)
  if (!match) return
  const target = Number(match[1])
  const suffix = match[2]
  const duration = 1400
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = `${Math.round(target * eased)}${suffix}`
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
