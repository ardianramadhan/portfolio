import type { SimpleIcon } from 'simple-icons'

// Warna brand yang hampir hitam (Next.js, GitHub) akan hilang di latar gelap
const DARK_BRANDS = new Set(['000000', '181717', '111111'])

/** Logo brand dari simple-icons. Brand berwarna hitam memakai warna teks agar tetap terlihat di mode gelap. */
export default function BrandIcon({ icon, className = 'size-5', mono = false }: { icon: SimpleIcon; className?: string; mono?: boolean }) {
  const isDark = DARK_BRANDS.has(icon.hex.toUpperCase())
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill={mono || isDark ? 'currentColor' : `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  )
}

/** Logo LinkedIn (tidak lagi tersedia di simple-icons), digambar sederhana: kotak membulat + "in" */
export function LinkedInIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3.1 7.5H4.9V19h2.2V9.5ZM6 5.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM19 13.6c0-2.6-1.4-4.3-3.6-4.3-1.2 0-2 .6-2.4 1.3V9.5h-2.1V19h2.2v-5c0-1.3.5-2.3 1.8-2.3 1.2 0 1.8.9 1.8 2.3v5H19v-5.4Z" />
    </svg>
  )
}
