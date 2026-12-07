'use client'

import { useEffect, type RefObject } from 'react'
import { PALETTE } from '@/data/sprites'

const CELL = 16 // ukuran satu kotak di layar (px)
const SUB = 4 // resolusi tiap kotak di canvas, untuk efek pixel yang mengecil
const DURATION = 700 // ms total sampai section utuh
const FLASH = 110 // ms tiap kotak berkedip sebelum hilang
const SPARKS = [PALETTE.y, PALETTE.r, PALETTE.b, PALETTE.g, PALETTE.p, PALETTE.o]

/**
 * Efek "disusun dari pixel": section tertutup grid kotak yang menghilang acak (bias atas ke bawah),
 * tiap kotak sempat berkedip jadi pixel kecil berwarna sebelum hilang.
 * Canvas hanya dipasang lewat JS, jadi tanpa JS / dengan reduced motion konten langsung tampil.
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Section yang sudah jelas terlihat saat halaman dibuka tidak dianimasikan
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) return

    const cols = Math.ceil(el.offsetWidth / CELL)
    const rows = Math.ceil(el.offsetHeight / CELL)
    const canvas = document.createElement('canvas')
    canvas.width = cols * SUB
    canvas.height = rows * SUB
    canvas.setAttribute('aria-hidden', 'true')
    Object.assign(canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      imageRendering: 'pixelated',
      pointerEvents: 'none',
      zIndex: '5',
    })
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Warna tutup = latar section; kedipan memakai warna kontras + sedikit warna palet
    const bg = getComputedStyle(el).backgroundColor
    const cover = !bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent' ? '#ffffff' : bg
    const isDark = cover !== '#ffffff' && cover.startsWith('rgb(0, 0, 0')
    const ink = isDark ? '#ffffff' : '#000000'

    const cells = Array.from({ length: cols * rows }, (_, i) => {
      const y = Math.floor(i / cols)
      return {
        x: i % cols,
        y,
        delay: (Math.random() * 0.6 + (y / rows) * 0.4) * (DURATION - FLASH),
        color: Math.random() < 0.2 ? SPARKS[Math.floor(Math.random() * SPARKS.length)] : ink,
      }
    })

    ctx.fillStyle = cover
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
    el.appendChild(canvas)

    let raf = 0
    const run = () => {
      const start = performance.now()
      const frame = (now: number) => {
        const t = now - start
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        let pending = 0
        for (const c of cells) {
          const px = c.x * SUB
          const py = c.y * SUB
          if (t < c.delay) {
            ctx.fillStyle = cover
            ctx.fillRect(px, py, SUB, SUB)
            pending++
          } else if (t < c.delay + FLASH) {
            // Pixel mengecil: 2x2 lalu 1x1 di tengah kotak
            const size = t < c.delay + FLASH / 2 ? 2 : 1
            ctx.fillStyle = c.color
            ctx.fillRect(px + 1, py + 1, size, size)
            pending++
          }
        }
        if (pending > 0) raf = requestAnimationFrame(frame)
        else canvas.remove()
      }
      raf = requestAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      canvas.remove()
    }
  }, [ref])
}
