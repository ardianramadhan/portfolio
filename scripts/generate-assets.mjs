// Membuat public/og-image.png (1200x630): gambar pratinjau saat link dibagikan.
// Jalankan: node scripts/generate-assets.mjs
// Dirender dari HTML dengan font situs lewat Chrome headless (puppeteer-core + Chrome terpasang).

import { existsSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p))
if (!CHROME) {
  console.error('Chrome tidak ditemukan. Isi env CHROME_PATH dengan path Chrome/Chromium.')
  process.exit(1)
}

// Ambil data dari data/profile.ts tanpa menjalankan TypeScript
const src = readFileSync(resolve('data/profile.ts'), 'utf8')
const field = (name) => src.match(new RegExp(`\\n  ${name}: '([^']+)'`))?.[1] ?? ''
const name = field('name')
const role = field('role')
const location = field('location')
const headline = field('headline')
const photo = field('photo')
const site = (src.match(/NEXT_PUBLIC_SITE_URL \|\| '([^']+)'/)?.[1] ?? '').replace(/^https?:\/\//, '')

const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500&family=Plus+Jakarta+Sans:wght@500;600&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f6f3ec;color:#1b1a17;font-family:'Plus Jakarta Sans',sans-serif;padding:72px 80px;display:flex;flex-direction:column;position:relative}
.top{display:flex;align-items:center;gap:20px}
.top img{width:88px;height:88px;border-radius:8px;object-fit:cover}
.who{font-size:26px;font-weight:600}
.who small{display:block;font-size:20px;font-weight:500;color:#57524a;margin-top:2px}
h1{font-family:'Newsreader',serif;font-weight:500;font-size:68px;line-height:1.04;letter-spacing:-.02em;margin-top:auto;max-width:980px}
.bottom{margin-top:36px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #d6cebf;padding-top:22px;font-size:22px;color:#57524a}
.bottom b{color:#2e5b4c;font-weight:600}
</style></head><body>
<div class="top"><img src="${pathToFileURL(resolve('public' + photo)).href}"><div class="who">${name}<small>${role}, ${location}</small></div></div>
<h1>${headline}</h1>
<div class="bottom"><span>Portofolio & studi kasus</span><b>${site}</b></div>
</body></html>`

const dir = mkdtempSync(join(tmpdir(), 'og-'))
const file = join(dir, 'og.html')
writeFileSync(file, html)

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files'] })
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve('public/og-image.png') })
} finally {
  await browser.close()
}
console.log('OK: public/og-image.png dibuat')
