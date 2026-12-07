'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AVATAR, AVATAR_PALETTE, PALETTE, SPRITES } from '@/data/sprites'
import { track } from '@/lib/analytics'
import PixelButton from './PixelButton'

// Dunia game dalam pixel logis; canvas diperbesar lewat CSS dengan image-rendering: pixelated
const W = 400
const H = 120
const GROUND_Y = 102
const PLAYER_X = 28
const PLAYER_H = 20 // kepala 16 + kaki 4
const GRAVITY = 900
const JUMP_VELOCITY = -300
const GOAL_SECONDS = 30
const COFFEE_BONUS = 2.5 // detik tambahan progress per kopi

type Status = 'idle' | 'playing' | 'over' | 'clear'
type Kind = 'bug' | 'error' | 'errorTall' | 'coffee'
type Entity = { kind: Kind; x: number; y: number; w: number; h: number; taken?: boolean }

function spriteCanvas(map: string[], palette: Record<string, string>) {
  const c = document.createElement('canvas')
  c.width = Math.max(...map.map((r) => r.length))
  c.height = map.length
  const ctx = c.getContext('2d')!
  map.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === '.' || !palette[ch]) return
      ctx.fillStyle = palette[ch]
      ctx.fillRect(x, y, 1, 1)
    }),
  )
  return c
}

const progressOf = (g: { elapsed: number; bonus: number }) => Math.min(1, (g.elapsed + g.bonus) / GOAL_SECONDS)

type Props = {
  /** Dipanggil sekali saat pemain mencapai 100% */
  onWin: () => void
}

export default function BugRunner({ onWin }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const percentRef = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState(0)

  // Semua keadaan game yang berubah tiap frame disimpan di ref agar tidak memicu render React
  const game = useRef({
    y: GROUND_Y - PLAYER_H,
    vy: 0,
    elapsed: 0,
    bonus: 0,
    speed: 130,
    nextSpawn: 0,
    entities: [] as Entity[],
    clouds: [
      { x: 60, y: 18 },
      { x: 230, y: 30 },
      { x: 340, y: 12 },
    ],
    groundOffset: 0,
    legFrame: 0,
  })
  const sprites = useRef<Record<string, HTMLCanvasElement> | null>(null)
  const onWinRef = useRef(onWin)
  useEffect(() => {
    onWinRef.current = onWin
  }, [onWin])

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d')
    const s = sprites.current
    if (!ctx || !s) return
    const g = game.current

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, W, H)

    // Awan
    for (const c of g.clouds) ctx.drawImage(s.cloud, Math.round(c.x), c.y)

    // Tanah: garis + putus-putus yang bergulir
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, GROUND_Y, W, 2)
    for (let x = -g.groundOffset; x < W; x += 16) ctx.fillRect(Math.round(x), GROUND_Y + 6, 6, 1)
    for (let x = -g.groundOffset + 8; x < W; x += 24) ctx.fillRect(Math.round(x), GROUND_Y + 11, 3, 1)

    // Rintangan & kopi
    for (const e of g.entities) {
      if (e.taken) continue
      if (e.kind === 'errorTall') {
        ctx.drawImage(s.error, Math.round(e.x), Math.round(e.y))
        ctx.drawImage(s.error, Math.round(e.x), Math.round(e.y + 8))
      } else {
        ctx.drawImage(s[e.kind], Math.round(e.x), Math.round(e.y))
      }
    }

    // Pemain: kepala avatar + kaki yang bergantian
    const py = Math.round(g.y)
    ctx.drawImage(s.avatar, PLAYER_X, py)
    ctx.fillStyle = '#000000'
    const onGround = g.y >= GROUND_Y - PLAYER_H - 0.5
    if (!onGround) {
      ctx.fillRect(PLAYER_X + 4, py + 16, 3, 3)
      ctx.fillRect(PLAYER_X + 9, py + 16, 3, 3)
    } else if (g.legFrame === 0) {
      ctx.fillRect(PLAYER_X + 3, py + 16, 3, 4)
      ctx.fillRect(PLAYER_X + 10, py + 16, 3, 2)
    } else {
      ctx.fillRect(PLAYER_X + 3, py + 16, 3, 2)
      ctx.fillRect(PLAYER_X + 10, py + 16, 3, 4)
    }

    // HUD di DOM (lebih tajam daripada teks canvas)
    const p = progressOf(game.current)
    if (barRef.current) barRef.current.style.width = `${p * 100}%`
    if (percentRef.current) percentRef.current.textContent = `${Math.floor(p * 100)}%`
  }, [])

  // Siapkan sprite & gambar frame awal
  useEffect(() => {
    sprites.current = {
      avatar: spriteCanvas(AVATAR, AVATAR_PALETTE),
      bug: spriteCanvas(SPRITES.bug, PALETTE),
      error: spriteCanvas(SPRITES.error, PALETTE),
      coffee: spriteCanvas(SPRITES.coffeeItem, PALETTE),
      cloud: spriteCanvas(SPRITES.cloudSmall, PALETTE),
    }
    draw()
  }, [draw])

  const reset = () => {
    const g = game.current
    g.y = GROUND_Y - PLAYER_H
    g.vy = 0
    g.elapsed = 0
    g.bonus = 0
    g.speed = 130
    g.nextSpawn = 0.8
    g.entities = []
    g.groundOffset = 0
  }

  const jump = useCallback(() => {
    const g = game.current
    if (g.y >= GROUND_Y - PLAYER_H - 0.5) g.vy = JUMP_VELOCITY
  }, [])

  const start = () => {
    reset()
    setStatus('playing')
    track('game_start', { label: 'bug_runner' })
    canvasRef.current?.parentElement?.focus({ preventScroll: true })
  }

  // Game loop
  useEffect(() => {
    if (status !== 'playing') return
    let raf = 0
    let last = performance.now()
    let legTimer = 0

    const spawn = (g: typeof game.current) => {
      const roll = Math.random()
      if (roll < 0.15) {
        g.entities.push({ kind: 'coffee', x: W + 4, y: GROUND_Y - 42, w: 7, h: 7 })
        return
      }
      if (roll < 0.55) g.entities.push({ kind: 'bug', x: W + 4, y: GROUND_Y - 6, w: 7, h: 6 })
      else if (roll < 0.85) g.entities.push({ kind: 'error', x: W + 4, y: GROUND_Y - 8, w: 8, h: 8 })
      else g.entities.push({ kind: 'errorTall', x: W + 4, y: GROUND_Y - 16, w: 8, h: 16 })
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const g = game.current

      g.elapsed += dt
      g.speed = 130 + g.elapsed * 4
      g.vy += GRAVITY * dt
      g.y = Math.min(GROUND_Y - PLAYER_H, g.y + g.vy * dt)
      if (g.y >= GROUND_Y - PLAYER_H) g.vy = 0

      legTimer += dt
      if (legTimer > 0.12) {
        g.legFrame = 1 - g.legFrame
        legTimer = 0
      }
      g.groundOffset = (g.groundOffset + g.speed * dt) % 48
      for (const c of g.clouds) {
        c.x -= g.speed * 0.15 * dt
        if (c.x < -8) c.x = W + Math.random() * 40
      }

      // Jarak antar rintangan dalam detik, selalu cukup untuk satu lompatan
      g.nextSpawn -= dt
      if (g.nextSpawn <= 0) {
        spawn(g)
        g.nextSpawn = 0.75 + Math.random() * 0.9
      }

      for (const e of g.entities) e.x -= g.speed * dt
      g.entities = g.entities.filter((e) => e.x > -20)

      // Tabrakan (hitbox sedikit diperkecil supaya terasa adil)
      const px = PLAYER_X + 2
      const py = g.y + 2
      const pw = 12
      const ph = PLAYER_H - 3
      for (const e of g.entities) {
        if (e.taken) continue
        const hit = px < e.x + e.w - 1 && px + pw > e.x + 1 && py < e.y + e.h - 1 && py + ph > e.y + 1
        if (!hit) continue
        if (e.kind === 'coffee') {
          e.taken = true
          g.bonus += COFFEE_BONUS
        } else {
          draw()
          setResult(Math.floor(progressOf(game.current) * 100))
          setStatus('over')
          track('game_over', { label: 'bug_runner', value: Math.floor(progressOf(game.current) * 100) })
          return
        }
      }

      draw()
      if (progressOf(game.current) >= 1) {
        setResult(100)
        setStatus('clear')
        track('game_clear', { label: 'bug_runner' })
        onWinRef.current()
        return
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [status, draw])

  // Kontrol keyboard saat bermain (cegah spasi menggulir halaman)
  useEffect(() => {
    if (status !== 'playing') return
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault()
        jump()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, jump])

  return (
    <div>
      {/* HUD */}
      <div className="mb-3 flex items-center gap-3">
        <span className="font-pixel text-label">PROGRESS</span>
        <div className="h-4 flex-1 border-[3px] border-ink bg-paper" aria-hidden>
          <div ref={barRef} className="h-full w-0 bg-ink" />
        </div>
        <span ref={percentRef} className="w-12 text-right font-pixel text-label">
          0%
        </span>
      </div>

      <div
        tabIndex={-1}
        className="relative touch-manipulation select-none border-4 border-ink shadow-card outline-none"
        onPointerDown={(e) => {
          if (status === 'playing') {
            e.preventDefault()
            jump()
          }
        }}
      >
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="block h-auto w-full [image-rendering:pixelated]"
          role="img"
          aria-label="Mini game Bug Runner: avatar pixel melompati bug dan error"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-paper/85 p-2 text-center sm:gap-3">
            <p className="font-pixel text-label-lg sm:text-h3">
              {status === 'idle' && 'BUG RUNNER'}
              {status === 'over' && `GAME OVER · ${result}%`}
              {status === 'clear' && 'STAGE CLEAR!'}
            </p>
            {status === 'clear' && <p className="hidden text-body sm:block">♪ Memutar musik di pemutar di bawah.</p>}
            <div className="p-1">
              <PixelButton onClick={start} className="max-sm:min-h-9 max-sm:px-3 max-sm:py-1 max-sm:text-label">
                <span aria-hidden>▶</span> {status === 'idle' ? 'MULAI' : 'MAIN LAGI'}
              </PixelButton>
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-body">
        Lompati bug & error selama 30 detik, ambil kopi untuk bonus. Tembus 100%, musik diputar!
      </p>
      <p className="mt-1 font-pixel text-label">
        LOMPAT: SPASI / ↑ / TAP<span aria-hidden className="blink">_</span>
      </p>
      <p className="sr-only" aria-live="polite">
        {status === 'over' ? `Game over di ${result} persen.` : status === 'clear' ? 'Stage clear. Musik diputar.' : ''}
      </p>
    </div>
  )
}
