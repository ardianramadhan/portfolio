import { siGithub, siInstagram, siWhatsapp } from 'simple-icons'
import { profile } from '@/data/profile'
import BrandIcon, { LinkedInIcon } from './BrandIcon'

const { linkedin, github, whatsapp, instagram } = profile.links

const ITEMS = [
  { label: 'GitHub', href: github, icon: <BrandIcon icon={siGithub} mono /> },
  { label: 'LinkedIn', href: linkedin, icon: <LinkedInIcon /> },
  { label: 'WhatsApp', href: whatsapp, icon: <BrandIcon icon={siWhatsapp} mono /> },
  { label: 'Instagram', href: instagram, icon: <BrandIcon icon={siInstagram} mono /> },
]

/** Deretan ikon sosmed bulat (hero & footer) */
export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {ITEMS.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.label}
            data-track="contact"
            data-track-label={item.label}
            className="grid size-11 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-accent-2 hover:text-accent-2"
          >
            {item.icon}
            <span className="sr-only">{item.label} (buka di tab baru)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
