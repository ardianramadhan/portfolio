import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import { profile } from '@/data/profile'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  description: profile.summary,
  url: profile.siteUrl,
  email: `mailto:${profile.links.email}`,
  worksFor: { '@type': 'Organization', name: profile.company },
  address: { '@type': 'PostalAddress', addressLocality: 'Kota Bogor', addressRegion: 'Jawa Barat', addressCountry: 'ID' },
  telephone: '+6282128454137',
  sameAs: [profile.links.linkedin, profile.links.github, profile.links.instagram],
  knowsAbout: profile.skills.flatMap((group) => group.items),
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
      </main>
      <Footer />
    </>
  )
}
