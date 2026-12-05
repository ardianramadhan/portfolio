import { PALETTE } from '@/data/sprites'

type PixelSpriteProps = {
  map: string[]
  /** Ukuran satu pixel dalam px */
  size?: number
  /** Kalau diisi, sprite diumumkan ke screen reader sebagai gambar */
  label?: string
  className?: string
  /** Palet warna lain, mis. AVATAR_PALETTE. Default: PALETTE */
  palette?: Record<string, string>
}

export default function PixelSprite({ map, size = 8, label, className, palette = PALETTE }: PixelSpriteProps) {
  const cols = Math.max(...map.map((row) => row.length))
  const rows = map.length

  const pixels = map.flatMap((row, y) =>
    [...row].flatMap((char, x) => {
      if (char === '.' || !(char in palette)) return []
      return [
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill={palette[char]}
          className={char === '@' ? 'blink' : undefined}
        />,
      ]
    }),
  )

  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      width={cols * size}
      height={rows * size}
      shapeRendering="crispEdges"
      className={`block h-auto max-w-full ${className ?? ''}`}
      focusable="false"
      {...a11y}
    >
      {pixels}
    </svg>
  )
}
