// Mencetak halaman /cv menjadi public/cv.pdf (dan out/cv.pdf) lewat Chrome headless.
// Jalankan: npm run cv   (otomatis build dulu)
// Butuh Google Chrome / Chromium / Edge. Path bisa diatur lewat env CHROME_PATH.

import { createServer } from 'node:http'
import { readFile, copyFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import puppeteer from 'puppeteer-core'
import { extname, join, resolve } from 'node:path'

const OUT_DIR = resolve('out')
const PDF_PATH = resolve('public/cv.pdf')

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p))
if (!chrome) {
  console.error('Chrome tidak ditemukan. Isi env CHROME_PATH dengan path Chrome/Chromium.')
  process.exit(1)
}
if (!existsSync(join(OUT_DIR, 'cv.html'))) {
  console.error('out/cv.html belum ada. Jalankan `npm run build` dulu.')
  process.exit(1)
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.txt': 'text/plain',
}

// Server statis kecil untuk folder out/ (font & gambar butuh http, bukan file://)
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (path.endsWith('/')) path += 'index.html'
  if (!extname(path)) path += '.html'
  try {
    const body = await readFile(join(OUT_DIR, path))
    res.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404).end()
  }
})

// Hapus PDF lama supaya kegagalan cetak tidak tertutupi file sebelumnya
await rm(PDF_PATH, { force: true })

await new Promise((done) => server.listen(0, done))
const { port } = server.address()
const browser = await puppeteer.launch({ executablePath: chrome, headless: true })
try {
  const page = await browser.newPage()
  // CV dicetak dalam tema terang, apa pun pengaturan sistem mesin yang menjalankan script
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }])
  await page.evaluateOnNewDocument(() => localStorage.setItem('theme', 'light'))
  await page.goto(`http://localhost:${port}/cv`, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: PDF_PATH, preferCSSPageSize: true, printBackground: true })
} finally {
  await browser.close()
  server.close()
}

if (!existsSync(PDF_PATH)) {
  console.error('Gagal membuat PDF: file tidak terbentuk')
  process.exit(1)
}
await copyFile(PDF_PATH, join(OUT_DIR, 'cv.pdf'))
console.log('OK: public/cv.pdf dan out/cv.pdf diperbarui')
