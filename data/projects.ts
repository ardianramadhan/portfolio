// Daftar proyek. Untuk menambah proyek, cukup tambahkan satu objek ke array `projects`.
// Setiap proyek otomatis punya halaman detail di /proyek/<slug>.
// - slug: huruf kecil dan tanda hubung, unik (dipakai di URL)
// - summary: satu kalimat untuk kartu di beranda
// - description, features, stack: tampil di halaman detail
// - image: path di public/ (mis. '/projects/toko.webp'). Kosong = tanpa gambar.
// - demoUrl / sourceUrl: kosongkan ('') untuk menyembunyikan link.
// - stack: kosongkan ([]) untuk menyembunyikan bagian teknologi.

export const PROJECT_CATEGORIES = ['Web App', 'API', 'Backend', 'Mobile', 'Desktop'] as const
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type Project = {
  slug: string
  title: string
  categories: ProjectCategory[]
  summary: string
  description: string
  features: string[]
  stack: string[]
  role?: string
  /** Ditampilkan di 'Proyek unggulan' beranda (ideal 4 proyek) */
  featured?: boolean
  image?: string
  demoUrl?: string
  sourceUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'crowdfunding-cinta-quran-foundation',
    featured: true,
    title: 'Crowdfunding Cinta Quran Foundation + Dashboard',
    categories: ['Web App'],
    summary: 'Situs donasi dan crowdfunding yayasan, lengkap dengan dashboard admin untuk tim.',
    description:
      'Situs publik tempat donatur menjelajah kampanye, berdonasi, membayar zakat, atau menyumbangkan barang, lalu membayar lewat Midtrans. Donatur dan fundraiser punya dashboard pribadi untuk transaksi dan program mereka. Di sisi internal, dashboard admin dipakai staf untuk mengelola program yang tampil di situs, memantau revenue dan transaksi, menindaklanjuti donatur lewat WhatsApp, dan membaca laporan per program dan kanal.',
    features: [
      'Donasi kampanye dan program dengan checkout Midtrans (Snap, GoPay langsung terbuka)',
      'Kalkulator zakat dan program zakat',
      'Barang Berkah: donasi barang dengan katalog, keranjang, dan invoice',
      'Halaman fundraiser pribadi dan live donation dengan overlay untuk streaming',
      'Login OTP & Google, dashboard donatur, dan 3 bahasa (Indonesia, Inggris, Arab)',
      'Dashboard admin: analitik revenue, segmentasi RFM, CRM donatur, broadcast WhatsApp, dan notifikasi realtime',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'NextAuth', 'next-intl', 'ApexCharts', 'Midtrans', 'Pusher'],
    image: '/projects/cqf.webp',
    demoUrl: 'https://cqfoundation.or.id',
    sourceUrl: '',
  },
  {
    slug: 'launchpad',
    title: 'Launchpad Amazing Group',
    categories: ['Web App', 'Backend'],
    summary: 'Portal staf: sekali login, lalu buka semua aplikasi internal lewat SSO.',
    description:
      'Pintu masuk untuk semua aplikasi Amazing Group. Staf login sekali lewat Microsoft Entra ID, lalu membuka aplikasi platform maupun aplikasi eksternal tanpa login ulang. Launchpad juga memuat alat bantu internal seperti Knowledge Base, Network Center, Support Center, dan inventaris aset. Dibangun sebagai bagian dari modular monolith yang dipakai bersama CRM, POS, Chat, dan Bot.',
    features: [
      'Katalog aplikasi dengan kategori, banner, dan catatan update',
      'SSO ke aplikasi platform (token sekali pakai) dan aplikasi eksternal (tiket RSA + endpoint JWKS)',
      'Login Microsoft Entra ID dengan cadangan email dan password',
      'Knowledge Base, Network Center, dan Support Center berbasis tiket',
      'Inventaris aset: impor barang, stock opname, dan label aset publik',
      'Manajemen user, role, anak perusahaan, dan divisi',
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'PostgreSQL', 'Redis', 'Microsoft Entra ID'],
    image: '/projects/launchpad.webp',
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'amazing-crm',
    featured: true,
    title: 'Amazing CRM',
    categories: ['Web App', 'Backend', 'API'],
    summary: 'Customer 360 yang menyatukan kontak dari 4 aplikasi lewat webhook.',
    description:
      'CRM untuk staf yayasan yang menggabungkan kontak dari aplikasi donasi, crowdfunding, event, dan LMS menjadi satu data customer. Setiap aplikasi sumber mengirim webhook bertanda tangan HMAC yang masuk ke inbox, diantrekan, lalu diproses secara idempoten. Di atas data itu, tim bisa mengelola leads, membuat segmen, dan menyusun laporan sendiri.',
    features: [
      'Contacts & Accounts dengan kode unik, review duplikat, dan riwayat merge',
      'Leads pipeline dengan tipe lead, deteksi lead basi, dan target',
      'Segmen, tag, custom field, dan analisis RFM',
      'Alur reaktivasi dan daftar donatur rutin',
      'Tabel kustom, riwayat impor, dan Report Builder',
      'Integrasi webhook HMAC → inbox → queue, plus rekonsiliasi dan migrasi data historis',
    ],
    stack: ['Laravel 13', 'Next.js 16', 'TypeScript', 'PostgreSQL', 'Redis', 'Horizon', 'TanStack Query', 'Recharts', 'Webhook'],
    image: '/projects/crm.webp',
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'amazing-pos',
    title: 'Amazing POS',
    categories: ['Web App', 'Backend'],
    summary: 'Kasir, toko online, dan pembayaran di atas satu Commerce Core.',
    description:
      'Aplikasi kasir dan transaksi yang berjalan di atas Commerce Core bersama (produk, harga, order, stok, pembayaran). Selain kasir, aplikasi ini juga melayani toko online per tenant dan formulir penjualan publik. Pembayaran memakai adapter sehingga Midtrans dan iFortepay bisa dipakai berdampingan.',
    features: [
      'Layar kasir dengan shift, blind cash count, dan struk',
      'Outlet F&B: layar dapur, pemesanan lewat QR meja, dan layar antrean',
      'Order, pembayaran, dan impor transaksi dari Excel',
      'Produk, kampanye donasi, katalog, dan stok per lokasi',
      'Form Builder untuk halaman penjualan publik, termasuk custom domain',
      'Toko online per tenant dengan guest checkout dan halaman bio afiliasi',
      'Pembayaran Midtrans & iFortepay, dengan pengecekan status otomatis tiap 15 menit',
    ],
    stack: ['Laravel 13', 'Next.js 16', 'TypeScript', 'PostgreSQL', 'Redis', 'Midtrans', 'iFortepay', 'ZXing', 'PhpSpreadsheet'],
    image: '/projects/pos.webp',
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'amazing-chat-bot-broadcast',
    title: 'Amazing Chat & Bot Broadcast',
    categories: ['Web App', 'API'],
    summary: 'Inbox omnichannel untuk CS dan broadcast WhatsApp dengan approval.',
    description:
      'Dua aplikasi pesan dalam satu platform. Chat adalah inbox bersama untuk tim customer service yang menampung percakapan WhatsApp, Facebook, Instagram, TikTok, dan Shopee lewat Pancake API. Bot Broadcast mengirim pesan WhatsApp lewat Botcake ke leads CRM, kontak, tabel kustom, atau file unggahan, dengan langkah approval dan pelacakan biaya.',
    features: [
      'Inbox bersama untuk WhatsApp, Facebook, Instagram, TikTok, dan Shopee',
      'Quick replies, media proxy, dan notifikasi web push',
      'Composer broadcast ke leads, kontak, tabel kustom, atau file',
      'Approval sebelum kirim dan daftar opt-out',
      'Analitik sebaran dan efektivitas, plus pelacakan biaya',
      'Laporan hasil per penerima, lengkap dengan balasan mentah dari Botcake',
    ],
    stack: ['Laravel 13', 'Next.js 16', 'TypeScript', 'PostgreSQL', 'Redis', 'Pancake API', 'Botcake', 'Web Push'],
    image: '/projects/bot-chat.webp',
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'cinta-quran-call',
    title: 'Cinta Quran Call',
    categories: ['Web App', 'Backend', 'API'],
    summary: 'Bimbingan baca Al-Qur’an gratis dengan plotting ustadz dan jadwal otomatis.',
    description:
      'Aplikasi untuk program bimbingan tahsin gratis dari Cinta Quran Foundation. Sebelumnya hanya ada formulir pendaftaran, sementara pencocokan peserta dengan ustadz, jadwal, absensi, dan honor pembimbing dikerjakan manual. Sekarang semuanya berjalan di satu sistem dengan tiga dashboard (Admin, Pembimbing, Peserta) dan PWA yang bisa dipasang di HP.',
    features: [
      'Pendaftaran publik untuk 4 jenis kelas: Personal, Group, Family, dan Perkantoran',
      'Plotting otomatis dan manual peserta ke pembimbing, dengan slot waktu yang dijamin tidak bentrok',
      'Absensi, reschedule, progres belajar, dan amalan harian peserta',
      'Perhitungan ujrah pro-rata, payroll, slip PDF, dan sertifikat',
      'Notifikasi WhatsApp, web push, sinkron ke CRM, dan SSO Launchpad untuk staf',
      'Pembaca Al-Qur’an dengan audio murattal',
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'Next.js 16', 'React 19', 'TanStack Query', 'PostgreSQL', 'Redis', 'MinIO', 'OpenAPI', 'Playwright', 'PWA'],
    image: '/projects/cqcall.webp',
    demoUrl: 'https://cqcall.cqfoundation.or.id',
    sourceUrl: '',
  },
  {
    slug: 'zakat-management',
    featured: true,
    title: 'Zakat 100%: Zakat Management',
    categories: ['Web App', 'Backend', 'API'],
    summary: 'Aplikasi operasional amil zakat: dari pengajuan bantuan sampai penyaluran dan laporan.',
    description:
      'Aplikasi untuk amil zakat Cinta Quran Foundation. Calon penerima mengajukan bantuan lewat formulir publik dalam tiga bahasa dan memantau statusnya di portal pemohon. Amil meninjau pengajuan, menilai dan memverifikasi mustahik, menyusun program dan rencana penyaluran, mencatat bukti terima, lalu menyusun laporan. Saldo dana tetap di aplikasi keuangan terpisah yang dihubungi lewat REST bertanda tangan HMAC.',
    features: [
      'Formulir pengajuan bantuan bertahap (individu atau kelompok) dalam bahasa Indonesia, Inggris, dan Arab, lengkap dengan unggah dokumen',
      'Antrean pengajuan untuk amil dengan tab status, penugasan, tag, lokasi di peta, dan ekspor Excel',
      'Data mustahik terenkripsi, ditampilkan tersamar, dan setiap akses penuh tercatat di audit log',
      'Asesmen berbobot dengan revisi dan aturan maker-checker yang dijaga trigger database, plus tugas survei lapangan',
      'Program, rencana penyaluran, bukti terima, pemantauan dampak, serta dokumen PDF (surat pernyataan dan berita acara)',
      'Portal pemohon dengan login nomor HP dan PIN, timeline status, dan notifikasi',
      'Multi-organisasi dengan row-level security PostgreSQL, notifikasi realtime, Web Push, dan SSO Launchpad untuk staf',
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL (RLS)', 'Redis', 'Laravel Reverb', 'Tiptap', 'Leaflet', 'PWA'],
    image: '/projects/zakat.webp',
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'mastermind-event',
    title: 'Mastermind Event',
    categories: ['Web App'],
    summary: 'Platform event dan pelatihan Mastermind. Peran: backup programmer.',
    description:
      'Platform pendaftaran event dan pelatihan Mastermind. Saya terlibat sebagai backup programmer untuk pemeliharaan dan perbaikan aplikasi.',
    features: [
      'Katalog event dengan poster',
      'Daftar event pilihan, sedang berlangsung, dan yang sudah lewat',
      'Pencarian event',
      'Akun peserta (masuk dan daftar)',
    ],
    stack: [],
    role: 'Backup programmer',
    image: '/projects/mastermind.webp',
    demoUrl: 'https://mastermindevent.id',
    sourceUrl: '',
  },
  {
    slug: 'untukumat',
    title: 'UntukUmat: Crowdfunding Multi Yayasan',
    categories: ['Web App', 'Mobile'],
    summary: 'Crowdfunding untuk banyak yayasan, tersedia di web dan aplikasi mobile native.',
    description:
      'Platform crowdfunding yang menampung program dari banyak yayasan sekaligus. Donatur memilih program berdasarkan kategori atau program spesial, lalu berdonasi lewat web app maupun aplikasi mobile native.',
    features: [
      'Kategori donasi, mis. panti, difabel, hewan, modal usaha, dan hadiah',
      'Program spesial yang ditampilkan di halaman utama',
      'Pencarian program',
      'Akun donatur (masuk dan daftar)',
      'Web app dan aplikasi mobile native',
    ],
    stack: [],
    image: '/projects/untukumat.webp',
    demoUrl: 'https://untukumat.com',
    sourceUrl: '',
  },
  {
    slug: 'noorwalhayah',
    title: 'Crowdfunding Noorwalhayah',
    categories: ['Web App'],
    summary: 'Situs crowdfunding Yayasan Al Noor Wal Hayah Al Khairiah.',
    description:
      'Situs crowdfunding untuk Yayasan Al Noor Wal Hayah Al Khairiah, dikerjakan bersama Diginusa Studio. Pengunjung bisa mencari program donasi, membaca cerita inspirasi, dan melihat ringkasan donasi yang sudah terkumpul.',
    features: [
      'Daftar dan pencarian program donasi',
      'Halaman inspirasi',
      'Ringkasan donasi terkumpul, total donatur, dan jumlah program',
      'Akun donatur (masuk dan daftar)',
      'Pilihan bahasa',
    ],
    stack: ['Laravel'],
    role: 'Back End Developer · Diginusa Studio',
    image: '/projects/noorwalhayah.webp',
    demoUrl: 'https://noorwalhayah.org',
    sourceUrl: '',
  },
  {
    slug: 'zenopod',
    featured: true,
    title: 'Zenopod: Dynamic Island untuk Desktop',
    categories: ['Desktop'],
    summary: 'Kapsul ala Dynamic Island di desktop Windows dan macOS, dengan maskot Zeno.',
    description:
      'Widget kecil berbentuk kapsul hitam di tepi atas layar, ditemani maskot robot beranimasi bernama Zeno. Zenopod menyatukan musik, notifikasi, peluncur aplikasi, pengingat, dan chat AI dalam satu widget yang selalu di atas. Semua data disimpan lokal, tanpa server.',
    features: [
      'Now playing untuk Spotify, YouTube, dan pemutar lain, lengkap dengan kontrol dan lirik tersinkron',
      'Mirror notifikasi Windows (WhatsApp, Outlook, dan lainnya) lewat WinRT',
      'Peluncur aplikasi, kalkulator, timer, dan riwayat clipboard',
      'Perintah suara offline (whisper.cpp) dan ambil teks dari layar dengan OCR',
      'Chat dengan Zeno lewat Claude, ChatGPT, atau Gemini, plus jawab izin Claude Code langsung dari kapsul',
      'Jadwal meeting dari iCal, Pomodoro, kebiasaan, cuaca, jadwal salat, dan monitor sistem',
    ],
    stack: ['Electron', 'JavaScript', 'Anthropic SDK', 'whisper.cpp', 'PowerShell / WinRT', 'Swift', 'electron-builder', 'GitHub Actions'],
    image: '/projects/zenopod.webp',
    demoUrl: 'https://ardianramadhan.github.io/Zenopod/',
    sourceUrl: 'https://github.com/ardianramadhan/Zenopod',
  },
  {
    slug: 'ditaarufin-aja',
    title: 'Ditaarufin Aja',
    categories: ['Web App', 'Mobile'],
    summary: 'PWA persiapan nikah dan ta’aruf yang terarah sampai khitbah.',
    description:
      'PWA mobile-first untuk Muslim lajang yang menggabungkan persiapan nikah dan ta’aruf. Pengguna wajib menyelesaikan persiapan dulu (profil, Buku Pra-Nikah dengan kuis, dan 30 hari Amaliyah Harian) sebelum Discovery terbuka. Setelah cocok, prosesnya dipandu bertahap: Nadzhar, Ta’aruf, Keputusan, lalu Khitbah. Privasi dijaga langsung di level database.',
    features: [
      'Onboarding 6 langkah dan CV Ta’aruf; kontak baru terbuka di tahap khitbah',
      'Buku Pra-Nikah dengan kuis per bab, plus e-course video',
      'Tracker Amaliyah Harian: 18 amalan per hari selama 30 hari',
      'Discovery dengan swipe, match, dan proses ta’aruf bertahap',
      'Laporan, blokir, verifikasi identitas, dan foto yang bisa diburamkan',
      'Membership berbayar, kupon, panel admin, CRM, dan audit log',
    ],
    stack: ['React 19', 'Vite', 'TypeScript', 'Tailwind 4', 'Supabase', 'PostgreSQL RLS', 'TipTap', 'Cloudflare Workers', 'PWA'],
    image: '/projects/ditaarufin.webp',
    demoUrl: 'https://ditaarufin.com',
    sourceUrl: '',
  },
  {
    slug: 'sakulawarga',
    title: 'Sakulawarga: Keuangan Keluarga',
    categories: ['Web App', 'Mobile'],
    summary: 'Keuangan keluarga yang diatur bersama, terasa seperti feed sosial.',
    description:
      'Aplikasi keuangan untuk rumah tangga Indonesia yang dirancang terasa seperti feed sosial, bukan aplikasi akuntansi, dengan sentuhan brand Sunda. Anggota keluarga bergabung lewat kode undangan dan mencatat keuangan bersama secara realtime. Tersedia sebagai PWA dan aplikasi Android.',
    features: [
      'Keluarga dengan kode undangan, banyak dompet, dan transfer antar dompet',
      'Feed aktivitas realtime dengan reaksi emoji dan komentar',
      'Transaksi dengan daftar item dan foto struk, kalender, transaksi berulang, dan anggaran',
      'Target tabungan, tagihan, utang-piutang dengan cicilan, dan uang saku anak',
      'Statistik, kartu kesehatan keuangan, dan ekspor laporan PDF/CSV',
      'PWA, notifikasi push, dan aplikasi Android',
    ],
    stack: ['React 19', 'Vite', 'JavaScript', 'Tailwind 4', 'Supabase', 'Capacitor', 'ApexCharts', 'jsPDF', 'PWA'],
    image: '/projects/sakulawarga.webp',
    // Situs production sedang error (env Supabase belum diisi di Vercel). Isi lagi setelah diperbaiki.
    demoUrl: '',
    sourceUrl: '',
  },
  {
    slug: 'tokona',
    title: 'Tokona: POS Kasir F&B',
    categories: ['Web App', 'Backend'],
    summary: 'SaaS kasir multi-tenant untuk UMKM, dengan mode Retail atau F&B.',
    description:
      'Aplikasi kasir SaaS untuk warung, kedai kopi, toko, dan usaha kecil di Indonesia. Setiap bisnis memilih mode Retail atau F&B; mode F&B menambahkan dine-in, meja, layar dapur, antrean, dan pemesanan mandiri lewat QR. Dirancang untuk HP dan tablet di meja kasir, dengan keamanan data dijaga di level database.',
    features: [
      'POS dengan pencarian produk, scan barcode, varian, dan pembayaran tunai, QRIS, transfer, atau kartu',
      'Transaksi ditahan tersimpan di perangkat, dan checkout aman dari dobel saat koneksi putus',
      'Riwayat stok, pelanggan, supplier, pengeluaran, serta laporan penjualan dan laba',
      'Peran owner, manager, kasir, dan dapur; harga modal disembunyikan dari kasir',
      'F&B: denah meja dengan QR, papan dapur per stasiun, open bill, dan layar antrean TV',
      'Panel admin platform: bisnis, paket langganan, dan akses support yang tercatat di audit log',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'Supabase', 'PostgreSQL', 'Zod', 'PGlite'],
    image: '/projects/tokona.webp',
    demoUrl: '',
    sourceUrl: '',
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
