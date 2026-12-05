# AWALUDHI.EXE — Portofolio Pixel Art

Website CV portofolio bergaya pixel art 8-bit. Dibuat dengan Next.js (App Router, static export), TypeScript, dan Tailwind CSS v4. Tanpa library animasi.

## Menjalankan di lokal

Butuh Node.js 20 atau lebih baru.

```bash
npm install
cp .env.example .env.local   # lalu isi nilainya, lihat bagian "Environment"
npm run dev                  # http://localhost:3000
```

Perintah lain:

| Perintah | Fungsi |
| --- | --- |
| `npm run build` | Build situs statis ke folder `out/` |
| `npm run lint` | Cek kode dengan ESLint |
| `npx serve out` | Pratinjau hasil build |
| `node scripts/generate-assets.mjs` (OG image) | Gambar pratinjau share, ikut memakai avatar dari `data/sprites.ts` |
| `npm run cv` | Build lalu cetak halaman `/cv` menjadi `public/cv.pdf` (butuh Google Chrome/Edge; path bisa diatur lewat env `CHROME_PATH`) |
| `node scripts/generate-assets.mjs` | Buat ulang `public/og-image.png` |

## Mengganti konten

Semua teks ada di folder `data/`. Komponen tidak perlu diubah.

- **`data/profile.ts`**: nama, peran, ringkasan, paragraf "Tentang", angka statistik, link sosial, skill, dan riwayat pengalaman. Ganti semua teks dalam `[kurung siku]`.
  - Foto: taruh file di `public/` (mis. `public/foto.jpg`) lalu isi `photo: '/foto.jpg'`. Kalau kosong, tampil placeholder papan catur.
  - Username GitHub dan email ada di variabel `githubUsername` dan `email` di bagian atas file.
- **`data/projects.ts`**: daftar proyek. Setiap proyek otomatis punya halaman detail di `/proyek/<slug>`. Untuk menambah proyek, tambahkan satu objek ke array `projects`:

  ```ts
  {
    slug: 'toko-online',                 // unik, dipakai di URL
    title: 'Toko Online',
    categories: ['Web App'],            // 'Web App' | 'API' | 'Backend' | 'Mobile' | 'Desktop'
    summary: 'Satu kalimat untuk kartu di beranda.',
    description: 'Paragraf penjelasan di halaman detail.',
    features: ['Fitur 1', 'Fitur 2'],
    stack: ['Next.js', 'Stripe'],       // [] untuk menyembunyikan
    role: 'Fullstack Developer',        // opsional
    image: '/projects/toko.webp',       // opsional, 16:9, file di public/projects/
    demoUrl: 'https://toko.example.com', // '' untuk menyembunyikan
    sourceUrl: '',
  },
  ```

- **`public/cv.pdf`**: dibuat otomatis dari data yang sama (`profile.ts` + `projects.ts`) lewat halaman `/cv`. Setelah mengubah data, jalankan `npm run cv` untuk membuat ulang PDF-nya.
- **`public/og-image.png`**: gambar pratinjau saat link dibagikan (1200×630). Boleh diganti dengan desain sendiri.

## Menambah sprite

Sprite didefinisikan di `data/sprites.ts` sebagai array string. Setiap karakter adalah satu pixel:

| Karakter | Warna | Karakter | Warna |
| --- | --- | --- | --- |
| `k` | hitam | `g` | hijau |
| `w` | putih | `b` | biru |
| `r` | merah | `n` | navy |
| `o` | oranye | `p` | pink |
| `y` | kuning | `c` | cokelat |
| `@` | kuning berkedip | `s` | abu |
| `.` | transparan | | |

Langkah:

1. Tambahkan entri baru di `SPRITES`, mis. `star: ['..y..', '.yyy.', 'yyyyy', '.yyy.', '..y..']`. Semua baris sebaiknya sama panjang.
2. Pakai dengan komponen `PixelSprite`:

   ```tsx
   <PixelSprite map={SPRITES.star} size={8} className="bob" />
   ```

   `size` adalah ukuran satu pixel dalam px. Isi `label="..."` kalau sprite punya makna (dibaca screen reader); tanpa `label`, sprite dianggap dekorasi.

Warna palet hanya untuk ilustrasi. Teks dan UI tetap hitam-putih.

## Environment

Salin `.env.example` ke `.env.local` untuk lokal, dan isi variabel yang sama di dashboard Vercel.

| Variabel | Isi |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ID` | ID form Formspree. Buat form di [formspree.io](https://formspree.io), salin bagian akhir endpoint (`https://formspree.io/f/`**`xyzabcd`**). Default-nya sudah diisi di `data/profile.ts` (`formspreeId`), jadi variabel ini opsional. |
| `NEXT_PUBLIC_SITE_URL` | URL situs final, mis. `https://awaludhi.dev` (tanpa `/` di akhir). Dipakai untuk metadata, Open Graph, `sitemap.xml`, dan `robots.txt`. |

### Iklan & analitik (opsional)

Isi variabel berikut di Vercel untuk mengaktifkan tracking. Kalau kosong, tidak ada script pihak ketiga yang dimuat.

| Variabel | Isi |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Measurement ID Google Analytics 4 (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | ID Google Ads (`AW-123456789`) |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Label konversi Google Ads untuk lead (form kontak terkirim) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Pixel ID dari Meta Events Manager |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Kode verifikasi Google Search Console (metode HTML tag) |

Event yang dikirim otomatis (GA4 → Meta Pixel):

| Event | Kapan | Meta Pixel |
| --- | --- | --- |
| `generate_lead` | Form kontak berhasil terkirim (+ konversi Google Ads) | `Lead` |
| `contact` | Klik LinkedIn, GitHub, Email, WhatsApp, Instagram | `Contact` |
| `file_download` | Klik unduh CV | `ViewContent` |
| `cta_click` | Klik tombol di hero | custom |
| `outbound_project` | Klik Live Demo / Source di halaman proyek | custom |

Untuk melacak elemen baru, cukup beri atribut `data-track="nama_event"` (dan opsional `data-track-label`).

Kedua nilai ini memang publik (masuk ke bundle browser). Jangan taruh secret lain dengan awalan `NEXT_PUBLIC_`.

## Deploy ke Vercel

1. Push proyek ke repo GitHub.
2. Di [vercel.com/new](https://vercel.com/new), import repo tersebut. Framework terdeteksi otomatis sebagai Next.js; build command `npm run build` tidak perlu diubah.
3. Di **Settings → Environment Variables**, isi `NEXT_PUBLIC_FORMSPREE_ID` dan `NEXT_PUBLIC_SITE_URL`.
4. Klik **Deploy**. Setelah domain final diketahui, perbarui `NEXT_PUBLIC_SITE_URL` lalu redeploy.

Karena `output: 'export'`, hasil build di `out/` juga bisa di-host di hosting statis mana pun (Netlify, GitHub Pages, Cloudflare Pages).

## Struktur

```
app/          layout, halaman utama, proyek/[slug] (detail proyek), 404, sitemap, robots, ikon, globals.css
components/   Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer,
              PixelSprite, PixelButton, PixelCard, SectionHeader, Sparkles, SocialLinks, Reveal
data/         profile.ts, projects.ts, sprites.ts
hooks/        useReveal.ts (fallback IntersectionObserver)
public/       cv.pdf, og-image.png
scripts/      generate-assets.mjs
```

Token desain (warna, font, ukuran teks, bayangan) ada di blok `@theme` dalam `app/globals.css`. Di Tailwind v4, blok ini menggantikan `tailwind.config`.
