// Semua konten profil ada di sini. Ganti teks dalam [kurung siku] dengan data asli.

export type Stat = { value: string; label: string }
export type SkillGroup = { title: string; items: string[] }
export type ExperienceItem = {
  period: string
  role: string
  organization: string
  description: string
}

// Ambil ID dari nilai env Formspree, baik berupa ID maupun URL endpoint lengkap
function formspreeIdFrom(value?: string) {
  const trimmed = value?.trim().replace(/\/+$/, '') ?? ''
  return trimmed.split('/f/').pop() ?? ''
}

const githubUsername = 'ardianramadhan'
const email = 'ardian.ramadhan0312@gmail.com'
const whatsappNumber = '6282128454137'

export const profile = {
  name: 'Awaludhi Ardian',
  shortName: 'AWALUDHI',
  // Nama brand di logo navbar (sama dengan domain ardiandev.vercel.app)
  brand: 'ARDIANDEV',
  role: 'Fullstack & AI Engineer',
  summary:
    'Membangun web, mobile & integrasi AI untuk sistem bisnis. Spesialis API, webhook & sinkronisasi data dengan Laravel, Next.js, dan Node.',
  location: 'Kota Bogor, Jawa Barat',
  company: 'Amazing Group',

  // URL situs setelah deploy. Bisa juga diisi lewat env NEXT_PUBLIC_SITE_URL.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://ardiandev.vercel.app',

  // Taruh foto di public/ lalu isi path-nya, mis. '/foto.jpg'. Kosong = placeholder papan catur.
  photo: '/1705634295442.jpg',
  photoAlt: 'Foto Awaludhi Ardian',

  about: [
    'Fullstack Developer di Amazing Group. Saya membangun sistem yang membantu tim bekerja dari satu tempat.',
    'Saat ini saya mengembangkan platform CRM & Commerce yang menyatukan beberapa aplikasi (donasi, crowdfunding, event, dan LMS) ke dalam satu sistem: data customer terpadu, POS & kasir, toko online, payment gateway, broadcast WhatsApp, sampai laporan dan dashboard untuk tim sales.',
    'Senang berdiskusi soal arsitektur sistem, integrasi data, dan membangun produk internal yang benar-benar dipakai tim.',
  ],

  stats: [
    { value: '8+', label: 'Tahun pengalaman' },
    { value: '13+', label: 'Proyek selesai' },
    { value: '15+', label: 'Klien & perusahaan' },
  ] satisfies Stat[],

  links: {
    linkedin: 'https://www.linkedin.com/in/awaludhi-ardian/',
    github: `https://github.com/${githubUsername}`,
    githubLabel: `github.com/${githubUsername}`,
    email,
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Awaludhi, saya melihat portofolio Anda.')}`,
    whatsappLabel: '+62 821-2845-4137',
    instagram: 'https://www.instagram.com/awldhardnrmdhn/',
    instagramLabel: '@awldhardnrmdhn',
  },

  cvPath: '/cv.pdf',

  // Section musik di bagian bawah. ID dari link Spotify: open.spotify.com/track/<ID>
  music: {
    spotifyTrackId: '6s2yqZbiPNPL1B2IeCMsUA',
    title: 'The End.',
    artist: 'My Chemical Romance',
    album: 'The Black Parade',
    year: 2006,
  },

  // SEO: judul ±60 karakter dan deskripsi ±155 karakter supaya tidak terpotong di hasil Google
  seo: {
    title: 'Awaludhi Ardian — Fullstack & AI Engineer (Laravel, Next.js)',
    description:
      'Fullstack & AI Engineer di Bogor. Membangun web, mobile & integrasi AI untuk bisnis: Laravel, Next.js, Node, API, webhook, CRM, POS & payment gateway.',
    keywords: [
      'Awaludhi Ardian',
      'Fullstack Developer',
      'Fullstack Developer Bogor',
      'AI Engineer',
      'Laravel Developer',
      'Next.js Developer',
      'Node.js Developer',
      'Programmer Bogor',
      'Software Engineer Indonesia',
      'jasa pembuatan website',
      'jasa pembuatan aplikasi',
      'jasa pembuatan aplikasi mobile',
      'pembuatan sistem CRM',
      'aplikasi POS kasir',
      'website crowdfunding donasi',
      'integrasi API',
      'integrasi payment gateway Midtrans',
      'integrasi WhatsApp',
      'integrasi AI',
      'webhook',
      'sinkronisasi data',
      'portofolio programmer',
    ],
  },

  // ID form Formspree untuk form kontak (publik, aman ditulis di sini). Bisa ditimpa lewat env NEXT_PUBLIC_FORMSPREE_ID,
  // yang boleh berisi ID saja (xpprzwwp) maupun URL lengkap (https://formspree.io/f/xpprzwwp).
  formspreeId: formspreeIdFrom(process.env.NEXT_PUBLIC_FORMSPREE_ID) || 'xpprzwwp',

  skills: [
    { title: 'FRONTEND', items: ['Next.js', 'TypeScript', 'React', 'JavaScript', 'HTML/CSS', 'Tailwind'] },
    {
      title: 'BACKEND',
      items: ['PHP/Laravel', 'Node.js', 'REST API', 'Webhook', 'Queue & Background Job', 'Midtrans', 'Integrasi AI', 'Express', 'Python'],
    },
    { title: 'DATABASE', items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'Sinkronisasi Data', 'Report & Dashboard'] },
    { title: 'TOOLS', items: ['Git', 'Docker', 'Linux', 'CI/CD', 'Vercel'] },
  ] satisfies SkillGroup[],

  experience: [
    {
      period: 'Agt 2026 — Sekarang',
      role: 'Senior Information Technology Officer',
      organization: 'Amazing Group · Kontrak · Kota Bogor',
      description:
        'Mengembangkan ekosistem aplikasi internal di atas satu platform: Launchpad (SSO staf), CRM Customer 360, POS & Commerce Core, Chat & Bot Broadcast WhatsApp, dan Cinta Quran Call.',
    },
    {
      period: 'Jun 2022 — Okt 2026',
      role: 'Fullstack Programmer',
      organization: 'Amazing Group · Kontrak · Kota Bogor',
      description:
        'Membangun situs crowdfunding Cinta Quran Foundation beserta dashboard admin-nya, platform crowdfunding multi-yayasan UntukUmat, dan menjadi backup programmer Mastermind Event.',
    },
    {
      period: 'Apr 2021 — Jun 2022',
      role: 'Co-Founder | Back End Developer',
      organization: 'Diginusa Studio · Paruh waktu · Bandung',
      description: 'Ikut mendirikan studio dan menangani pengembangan backend dengan Laravel, termasuk aplikasi crowdfunding Noorwalhayah.',
    },
    {
      period: 'Jul 2018 — Mar 2021',
      role: 'Back End Developer',
      organization: 'Aksikode',
      description: 'Pengembangan backend aplikasi dengan Laravel.',
    },
    {
      period: '2017 · 3 bulan',
      role: 'QA (Magang)',
      organization: 'PT Walden Global Services (WGS) · Bandung',
      description: 'Magang sebagai Quality Assurance: menguji aplikasi dan melaporkan bug ke tim developer.',
    },
  ] satisfies ExperienceItem[],
}
