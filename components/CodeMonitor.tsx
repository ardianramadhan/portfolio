'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { PALETTE, SPRITES, type PaletteKey } from '@/data/sprites'
import Sparkles from './Sparkles'

// Layar monitor: kolom 2–13, baris 2–9 pada sprite monitor (12x8),
// dirender 2x lebih rapat (24x16) supaya adegan punya cukup detail.
const W = 24
const H = 16
const TICK_MS = 140
const SCENE_TICKS = 36
const GLITCH_TICKS = 3

type Grid = (PaletteKey | null)[][]
type Scene = { name: string; draw: (g: Grid, t: number) => void }

const blank = (): Grid => Array.from({ length: H }, () => Array<PaletteKey | null>(W).fill(null))
const put = (g: Grid, x: number, y: number, c: PaletteKey) => {
  if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = c
}
const stamp = (g: Grid, map: string[], x: number, y: number) =>
  map.forEach((row, dy) => [...row].forEach((ch, dx) => ch !== '.' && put(g, x + dx, y + dy, ch as PaletteKey)))

// Baris "kode": [x awal, [panjang, warna] ...]; '.' = spasi
type CodeLine = [number, [number, PaletteKey | '.'][]]
const CODE: CodeLine[] = [
  [1, [[3, 'p'], [1, '.'], [6, 'b'], [1, '.'], [2, 'w']]],
  [3, [[4, 'y'], [1, '.'], [8, 'g'], [1, '.'], [3, 's']]],
  [3, [[3, 'o'], [1, '.'], [5, 'b'], [1, 'w'], [4, 's']]],
  [5, [[6, 'g'], [1, '.'], [4, 'p'], [1, '.'], [3, 'y']]],
  [3, [[7, 's'], [1, '.'], [2, 'r']]],
  [1, [[2, 'w']]],
]
function codeCells(dim: boolean) {
  const cells: { x: number; y: number; c: PaletteKey }[] = []
  CODE.forEach(([x0, segs], i) => {
    let x = x0
    for (const [len, c] of segs) {
      for (let k = 0; k < len; k++, x++) if (c !== '.') cells.push({ x, y: 1 + i * 2, c: dim ? 's' : c })
    }
  })
  return cells
}
const CODE_CELLS = codeCells(false)

const BUG_A = ['.k.k.', 'krrrk', '.rrr.', 'k.k.k']
const BUG_B = ['k.k.k', 'krrrk', '.rrr.', '.k.k.']
const CHECK = ['......g', '.....gg', 'g...gg.', 'gg.gg..', '.ggg...', '..g....']
const MUG = ['.wwwwww..', '.wccccw..', '.wccccwww', '.wccccw.w', '.wccccwww', '.wwwwww..', 'sssssssss']
const ROCKET = ['..r..', '.www.', '.wbw.', '.www.', '.www.', 'rwwwr', 'r.s.r']
const STARS = [[2, 1], [20, 3], [6, 6], [17, 9], [3, 12], [12, 2], [22, 13], [9, 14]]

const SCENES: Scene[] = [
  {
    name: 'MENULIS KODE',
    draw: (g, t) => {
      const shown = Math.min(CODE_CELLS.length, t * 2)
      CODE_CELLS.slice(0, shown).forEach(({ x, y, c }) => put(g, x, y, c))
      const last = CODE_CELLS[Math.max(0, shown - 1)]
      if (t % 4 < 2) put(g, last.x + 1, last.y, 'w')
    },
  },
  {
    name: 'BUILD & TEST',
    draw: (g, t) => {
      put(g, 1, 1, 'g')
      for (let x = 3; x < Math.min(14, 3 + t); x++) put(g, x, 1, 's')
      // Kotak progress bar
      for (let x = 2; x <= 21; x++) {
        put(g, x, 5, 'w')
        put(g, x, 8, 'w')
      }
      put(g, 2, 6, 'w'); put(g, 2, 7, 'w'); put(g, 21, 6, 'w'); put(g, 21, 7, 'w')
      const fill = Math.max(0, Math.min(18, Math.floor((t - 8) * 1.2)))
      for (let x = 0; x < fill; x++) {
        put(g, 3 + x, 6, 'g')
        put(g, 3 + x, 7, 'g')
      }
      if (fill >= 18) {
        if (t % 4 < 3) stamp(g, CHECK, 9, 10)
        for (let x = 1; x < 6; x++) put(g, x, 14, 's')
      }
    },
  },
  {
    name: 'BERBURU BUG',
    draw: (g, t) => {
      const fixed = t >= 24
      codeCells(!fixed).forEach(({ x, y, c }) => put(g, x, y, fixed ? 'g' : c))
      if (t < 20) {
        const x = Math.min(10, Math.floor(t / 1.5))
        stamp(g, t % 2 ? BUG_A : BUG_B, x, 6)
        if (t >= 14) {
          // Bidikan
          for (let k = -1; k <= 5; k++) { put(g, x + k, 4, 'w'); put(g, x + k, 11, 'w') }
          for (let k = 4; k <= 11; k++) { put(g, x - 1, k, 'w'); put(g, x + 5, k, 'w') }
        }
      } else if (t < 24) {
        // Ledakan pixel
        const r = t - 19
        for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) put(g, 12 + dx * r, 8 + dy * r, t % 2 ? 'y' : 'o')
      } else if (t % 4 < 3) {
        stamp(g, CHECK, 16, 9)
      }
    },
  },
  {
    name: 'GIT MERGE',
    draw: (g, t) => {
      const head = t * 0.9
      const cell = (x: number, y: number, c: PaletteKey) => x <= head && put(g, x, y, c)
      for (let x = 1; x <= 22; x++) cell(x, 11, 'b') // main
      for (let k = 0; k < 5; k++) cell(5 + k, 10 - k, 'p') // cabang naik
      for (let x = 10; x <= 15; x++) cell(x, 5, 'p') // branch fitur
      for (let k = 0; k < 5; k++) cell(16 + k, 6 + k, 'p') // merge turun
      const dots: [number, number, PaletteKey][] = [[2, 11, 'y'], [8, 11, 'y'], [11, 5, 'w'], [14, 5, 'w'], [21, 11, 'g']]
      dots.forEach(([x, y, c]) => {
        if (x <= head) {
          put(g, x, y, c); put(g, x + 1, y, c); put(g, x, y - 1, c); put(g, x + 1, y - 1, c)
        }
      })
      if (head > 22 && t % 4 < 2) for (let x = 1; x < 9; x++) put(g, x, 14, 'g')
    },
  },
  {
    name: 'NGOPI DULU',
    draw: (g, t) => {
      stamp(g, MUG, 7, 8)
      // Tiga kolom uap yang naik dan bergelombang
      ;[9, 11, 13].forEach((cx, i) => {
        for (let k = 0; k < 3; k++) {
          const y = 7 - ((t + i * 2 + k * 2) % 7)
          put(g, cx + (y % 2), y, 's')
        }
      })
      if (t % 8 < 4) {
        put(g, 19, 3, 'p'); put(g, 21, 3, 'p'); put(g, 18, 4, 'p'); put(g, 19, 4, 'p'); put(g, 20, 4, 'p')
        put(g, 21, 4, 'p'); put(g, 22, 4, 'p'); put(g, 19, 5, 'p'); put(g, 20, 5, 'p'); put(g, 21, 5, 'p'); put(g, 20, 6, 'p')
      }
    },
  },
  {
    name: 'DEPLOY!',
    draw: (g, t) => {
      STARS.forEach(([x, y]) => put(g, x, (y + t) % H, 'w'))
      const y = 4 - (t % 2)
      stamp(g, ROCKET, 10, y)
      stamp(g, t % 2 ? ['.oyo.', '..o..'] : ['.yoy.', '.oyo.', '..y..'], 10, y + 7)
    },
  },
]

// Frame transisi: noise warna-warni yang bergeser
function glitchFrame(g: Grid, seed: number) {
  const colors: PaletteKey[] = ['r', 'b', 'g', 'y', 'p', 'w', 's']
  let s = seed * 9301 + 49297
  for (let y = 0; y < H; y++) {
    const shift = (y + seed) % 3
    for (let x = 0; x < W; x++) {
      s = (s * 9301 + 49297) % 233280
      if (s / 233280 < 0.28) put(g, x + shift, y, colors[s % colors.length])
    }
  }
}

// Gabungkan pixel bersebelahan dengan warna sama menjadi satu <rect>
function toRects(g: Grid) {
  const rects: { x: number; y: number; w: number; c: PaletteKey }[] = []
  g.forEach((row, y) => {
    let x = 0
    while (x < W) {
      const c = row[x]
      if (!c) { x++; continue }
      let w = 1
      while (x + w < W && row[x + w] === c) w++
      rects.push({ x, y, w, c })
      x += w
    }
  })
  return rects
}

// Bingkai monitor dengan layar kosong
const FRAME = SPRITES.monitor.map((row, y) =>
  y >= 2 && y <= 9 ? row.slice(0, 2) + 'n'.repeat(12) + row.slice(14) : row,
)

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CodeMonitor({ size = 18 }: { size?: number }) {
  const [tick, setTick] = useState(0)
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const running = onScreen && tabVisible && !reducedMotion

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    io.observe(el)
    const onVisibility = () => setTabVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setTick((t) => t + 1), TICK_MS)
    return () => window.clearInterval(timer)
  }, [running])

  // Reduced motion: tampilkan adegan pertama yang sudah selesai, tanpa gerak
  const cycle = SCENE_TICKS + GLITCH_TICKS
  const sceneIndex = reducedMotion ? 0 : Math.floor(tick / cycle) % SCENES.length
  const local = reducedMotion ? SCENE_TICKS - 1 : tick % cycle
  const scene = SCENES[sceneIndex]

  const grid = blank()
  if (local < SCENE_TICKS) scene.draw(grid, local)
  else glitchFrame(grid, tick)
  const rects = toRects(grid)

  const cols = FRAME[0].length
  const rows = FRAME.length

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative px-6 pt-6">
        <Sparkles />
        <svg
          viewBox={`0 0 ${cols} ${rows}`}
          width={cols * size}
          height={rows * size}
          shapeRendering="crispEdges"
          role="img"
          aria-label="Ilustrasi pixel monitor yang menampilkan aktivitas programmer secara bergiliran"
          className="bob block h-auto max-w-full"
        >
          {FRAME.flatMap((row, y) =>
            [...row].flatMap((ch, x) =>
              ch === '.' ? [] : [<rect key={`f${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[ch as PaletteKey]} />],
            ),
          )}
          <svg x={2} y={2} width={12} height={8} viewBox={`0 0 ${W} ${H}`} shapeRendering="crispEdges">
            {rects.map((r) => (
              <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={PALETTE[r.c]} />
            ))}
          </svg>
        </svg>
      </div>
      <div aria-hidden className="mt-4 w-48 border-t-4 border-dashed border-ink" />

      {/* Caption adegan */}
      <div aria-hidden className="mt-5 flex flex-col items-center gap-3">
        <p className="font-pixel text-label">
          &gt; {scene.name}
          <span className="blink">_</span>
        </p>
        <div className="flex gap-2">
          {SCENES.map((s, i) => (
            <span key={s.name} className={`block size-2 border-2 border-ink ${i === sceneIndex ? 'bg-ink' : 'bg-paper'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
