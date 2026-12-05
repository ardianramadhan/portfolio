// Membuat public/og-image.png (1200x630, pixel art). CV PDF dibuat terpisah lewat `npm run cv`.
// Jalankan: node scripts/generate-assets.mjs
// Tanpa dependensi: PNG ditulis langsung dengan zlib bawaan Node.

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const PUBLIC = new URL('../public/', import.meta.url)
mkdirSync(PUBLIC, { recursive: true })

// ---------- Palet & sprite (sama dengan data/sprites.ts) ----------
const PALETTE = {
  k: '#000000', w: '#FFFFFF', r: '#FF004D', o: '#FFA300', y: '#FFEC27',
  g: '#00E436', b: '#29ADFF', n: '#1D2B53', p: '#FF77A8', c: '#AB5236',
  s: '#C2C3C7', '@': '#FFEC27',
}
const MONITOR = ['kkkkkkkkkkkkkkkk','kssssssssssssssk','ksnnnnnnnnnnnnsk','ksnnnnnnnnnnnnsk','ksnngnnnnnnnnnsk','ksnnngnnnnnnnnsk','ksnngnn@@@@nnnsk','ksnnnnnnnnnnnnsk','ksnbbbnyynnnnnsk','ksnppnbbbbnnnnsk','ksssssssssssrssk','kkkkkkkkkkkkkkkk','......kkkk......','....kkkkkkkk....']
const CLOUD_BLUE = ['....bbbb....','..bbwwwwbb..','.bwwwwwwwwb.','bwwwwwwwwwwb','.bbbbbbbbbb.']
const CLOUD_PINK = ['....pppp....','..ppwwwwpp..','.pwwwwwwwwp.','pwwwwwwwwwwp','.pppppppppp.']

// ---------- Font bitmap 5x7 ----------
const FONT = {
  A: ['.###.','#...#','#...#','#####','#...#','#...#','#...#'],
  D: ['####.','#...#','#...#','#...#','#...#','#...#','####.'],
  E: ['#####','#....','#....','####.','#....','#....','#####'],
  F: ['#####','#....','#....','####.','#....','#....','#....'],
  H: ['#...#','#...#','#...#','#####','#...#','#...#','#...#'],
  I: ['#####','..#..','..#..','..#..','..#..','..#..','#####'],
  L: ['#....','#....','#....','#....','#....','#....','#####'],
  N: ['#...#','##..#','#.#.#','#..##','#...#','#...#','#...#'],
  O: ['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],
  P: ['####.','#...#','#...#','####.','#....','#....','#....'],
  R: ['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],
  T: ['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
  U: ['#...#','#...#','#...#','#...#','#...#','#...#','.###.'],
  V: ['#...#','#...#','#...#','#...#','#...#','.#.#.','..#..'],
  W: ['#...#','#...#','#...#','#.#.#','#.#.#','##.##','#...#'],
  Y: ['#...#','#...#','.#.#.','..#..','..#..','..#..','..#..'],
  S: ['.####','#....','#....','.###.','....#','....#','####.'],
  C: ['.####','#....','#....','#....','#....','#....','.####'],
  K: ['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'],
  G: ['.####','#....','#....','#.###','#...#','#...#','.###.'],
  '+': ['.....','..#..','..#..','#####','..#..','..#..','.....'],
  1: ['..#..','.##..','..#..','..#..','..#..','..#..','.###.'],
  _: ['.....','.....','.....','.....','.....','.....','#####'],
  ' ': ['.....','.....','.....','.....','.....','.....','.....'],
}

// ---------- Kanvas ----------
const W = 1200
const H = 630
const px = new Uint8Array(W * H * 3).fill(255)

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

function rect(x, y, w, h, color) {
  const [r, g, b] = hex(color)
  for (let yy = Math.max(0, y); yy < Math.min(H, y + h); yy++) {
    for (let xx = Math.max(0, x); xx < Math.min(W, x + w); xx++) {
      const i = (yy * W + xx) * 3
      px[i] = r; px[i + 1] = g; px[i + 2] = b
    }
  }
}

function sprite(map, x, y, size) {
  map.forEach((row, ry) =>
    [...row].forEach((ch, rx) => {
      if (ch !== '.') rect(x + rx * size, y + ry * size, size, size, PALETTE[ch])
    }),
  )
}

function text(str, x, y, scale, color = '#000000') {
  let cx = x
  for (const ch of str) {
    const glyph = FONT[ch]
    if (!glyph) throw new Error(`Glyph belum ada: "${ch}"`)
    glyph.forEach((row, gy) =>
      [...row].forEach((bit, gx) => {
        if (bit === '#') rect(cx + gx * scale, y + gy * scale, scale, scale, color)
      }),
    )
    cx += 6 * scale
  }
}

// Bingkai
rect(0, 0, W, 16, '#000000')
rect(0, H - 16, W, 16, '#000000')
rect(0, 0, 16, H, '#000000')
rect(W - 16, 0, 16, H, '#000000')

// Strip papan catur di bawah
rect(16, H - 60, W - 32, 4, '#000000')
for (let x = 16, i = 0; x < W - 16; x += 24, i++) {
  if (i % 2 === 0) rect(x, H - 56, Math.min(24, W - 16 - x), 24, '#000000')
}
rect(16, H - 32, W - 32, 4, '#000000')

// Awan
sprite(CLOUD_BLUE, 520, 48, 8)
sprite(CLOUD_PINK, 980, 470, 6)

// Teks
text('PLAYER 1 READY_', 72, 90, 4)
text('AWALUDHI', 72, 160, 11)
text('ARDIAN', 72, 270, 11)
text('FULLSTACK + AI ENGINEER', 72, 400, 4)

// Monitor + bayangan putus-putus
sprite(MONITOR, 800, 110, 20)
for (let x = 840; x < 1080; x += 24) rect(x, 410, 14, 6, '#000000')

// Sparkles
rect(780, 96, 16, 16, PALETTE.y)
rect(1140, 150, 12, 12, PALETTE.r)
rect(760, 330, 14, 14, PALETTE.b)
rect(1130, 360, 12, 12, PALETTE.g)
rect(1060, 76, 16, 16, PALETTE.p)
rect(820, 440, 14, 14, PALETTE.o)

// Avatar pixel (dibaca dari data/sprites.ts supaya selalu sama dengan logo di situs)
const spritesSrc = readFileSync(new URL('../data/sprites.ts', import.meta.url), 'utf8')
const avatarPalette = Object.fromEntries(
  [...spritesSrc.slice(spritesSrc.indexOf('AVATAR_PALETTE')).split('} as const')[0].matchAll(/([A-Za-z]): '(#[0-9a-fA-F]{6})'/g)].map((m) => [m[1], m[2]]),
)
const avatarMap = spritesSrc.slice(spritesSrc.indexOf('export const AVATAR = [')).split(']')[0].match(/'([A-Za-z]+)'/g).map((r) => r.slice(1, -1))
const AV_SIZE = 6
const AV_X = 640
const AV_Y = 178
rect(AV_X - 4, AV_Y - 4, 16 * AV_SIZE + 8, 16 * AV_SIZE + 8, '#000000')
rect(AV_X + 16 * AV_SIZE + 4, AV_Y + 4, 6, 16 * AV_SIZE + 6, '#000000') // bayangan
rect(AV_X + 4, AV_Y + 16 * AV_SIZE + 4, 16 * AV_SIZE + 6, 6, '#000000')
avatarMap.forEach((row, y) => [...row].forEach((c, x) => rect(AV_X + x * AV_SIZE, AV_Y + y * AV_SIZE, AV_SIZE, AV_SIZE, avatarPalette[c])))

// ---------- Encoder PNG ----------
const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
function crc32(buf) {
  let c = 0xffffffff
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

const ihdr = Buffer.alloc(13)
ihdr.writeUInt32BE(W, 0)
ihdr.writeUInt32BE(H, 4)
ihdr[8] = 8 // bit depth
ihdr[9] = 2 // RGB
const raw = Buffer.alloc((W * 3 + 1) * H)
for (let y = 0; y < H; y++) {
  raw[y * (W * 3 + 1)] = 0 // filter: none
  Buffer.from(px.buffer, y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1)
}
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
])
writeFileSync(new URL('og-image.png', PUBLIC), png)

console.log('OK: public/og-image.png dibuat')
