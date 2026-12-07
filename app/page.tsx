import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import NowPlaying from '@/components/NowPlaying'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import { profile } from '@/data/profile'

// Structured data: halaman profil + situs + orang (untuk Google rich results)
const person = {
  '@type': 'Person',
  '@id': `${profile.siteUrl}/#person`,
  name: profile.name,
  alternateName: 'Ardian Ramadhan',
  jobTitle: profile.role,
  description: profile.summary,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${profile.photo}`,
  email: `mailto:${profile.links.email}`,
  telephone: '+6282128454137',
  worksFor: { '@type': 'Organization', name: profile.company },
  address: { '@type': 'PostalAddress', addressLocality: 'Kota Bogor', addressRegion: 'Jawa Barat', addressCountry: 'ID' },
  sameAs: [profile.links.linkedin, profile.links.github, profile.links.instagram],
  knowsAbout: profile.skills.flatMap((group) => group.items),
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    {
      '@type': 'WebSite',
      '@id': `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: `${profile.name} — Portofolio`,
      inLanguage: 'id-ID',
      publisher: { '@id': person['@id'] },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${profile.siteUrl}/#profile`,
      url: profile.siteUrl,
      name: profile.seo.title,
      description: profile.seo.description,
      inLanguage: 'id-ID',
      isPartOf: { '@id': `${profile.siteUrl}/#website` },
      mainEntity: { '@id': person['@id'] },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape '<' agar isi JSON tidak bisa menutup tag script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <Navbar />
      <main id="konten" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <NowPlaying />
      </main>
      <Footer />
    </>
  )
}
