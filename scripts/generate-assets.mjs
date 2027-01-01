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
const photo = field('photo')
const site = (src.match(/NEXT_PUBLIC_SITE_URL \|\| '([^']+)'/)?.[1] ?? '').replace(/^https?:\/\//, '')

const [first, ...rest] = name.split(' ')
const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;800&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;color:#f4f4fa;font-family:'Plus Jakarta Sans',sans-serif;padding:72px 80px;display:flex;align-items:center;gap:64px;
  background:radial-gradient(700px 500px at 88% 30%,rgba(110,92,242,.45),transparent 60%),linear-gradient(160deg,#15142a,#0b0b14)}
.text{flex:1}
.hi{display:inline-block;border:1px solid #2e2c4a;background:#13131f;color:#a9a9c2;font-size:22px;font-weight:500;padding:8px 20px;border-radius:999px}
h1{font-size:84px;font-weight:800;line-height:1.02;letter-spacing:-.02em;margin-top:22px}
h1 span{background:linear-gradient(90deg,#a99fff,#6e5cf2);-webkit-background-clip:text;color:transparent}
.role{font-size:32px;font-weight:600;margin-top:14px}
.site{margin-top:40px;font-size:24px;color:#a99fff;font-weight:600}
.photo{width:330px;height:330px;border-radius:50%;padding:10px;background:linear-gradient(135deg,#a99fff,#6e5cf2);box-shadow:0 30px 80px -20px rgba(110,92,242,.6)}
.photo img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
</style></head><body>
<div class="text"><span class="hi">Halo, saya</span><h1>${first}<br><span>${rest.join(' ')}</span></h1><p class="role">${role}</p><p class="site">${site}</p></div>
<div class="photo"><img src="${pathToFileURL(resolve('public' + photo)).href}"></div>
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
