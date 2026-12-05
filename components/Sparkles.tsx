import { PALETTE } from '@/data/sprites'

// Posisi relatif terhadap kontainer sprite hero
const SPARKS = [
  { color: PALETTE.y, size: 12, top: '4%', left: '6%', delay: '0s' },
  { color: PALETTE.r, size: 8, top: '18%', left: '92%', delay: '0.3s' },
  { color: PALETTE.b, size: 10, top: '58%', left: '2%', delay: '0.6s' },
  { color: PALETTE.g, size: 8, top: '70%', left: '96%', delay: '0.15s' },
  { color: PALETTE.p, size: 12, top: '-4%', left: '70%', delay: '0.45s' },
  { color: PALETTE.o, size: 10, top: '88%', left: '20%', delay: '0.75s' },
]

export default function Sparkles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="blink absolute block"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            left: s.left,
            backgroundColor: s.color,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  )
}
