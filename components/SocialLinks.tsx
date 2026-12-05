import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import PixelSprite from './PixelSprite'

type SocialLinksProps = {
  /** Tampilkan alamat lengkap (dipakai di section Kontak) */
  detailed?: boolean
  className?: string
}

export default function SocialLinks({ detailed = false, className = '' }: SocialLinksProps) {
  const { linkedin, github, githubLabel, email, whatsapp, whatsappLabel, instagram, instagramLabel } = profile.links
  const items = [
    { label: 'LinkedIn', icon: SPRITES.linkedin, detail: 'linkedin.com/in/awaludhi-ardian', href: linkedin, external: true },
    { label: 'GitHub', icon: SPRITES.github, detail: githubLabel, href: github, external: true },
    { label: 'Email', icon: SPRITES.email, detail: email, href: `mailto:${email}`, external: false },
    { label: 'WhatsApp', icon: SPRITES.whatsapp, detail: whatsappLabel, href: whatsapp, external: true },
    { label: 'Instagram', icon: SPRITES.instagram, detail: instagramLabel, href: instagram, external: true },
  ]

  const newTab = (external: boolean) =>
    external ? (
      <>
        <span aria-hidden> ↗</span>
        <span className="sr-only"> (buka di tab baru)</span>
      </>
    ) : null

  // Section Kontak: label pixel di atas, alamat lengkap di bawahnya
  if (detailed) {
    return (
      <ul className={`flex flex-col gap-3 ${className}`}>
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              data-track="contact"
              data-track-label={item.label}
              className="group -mx-2 flex items-center gap-4 px-2 py-2 hover:bg-checker"
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <PixelSprite map={item.icon} size={3} className="shrink-0 hover-bob" />
              <span className="min-w-0">
                <span className="block font-pixel text-label">{item.label}</span>
                <span className="mt-1 block text-body-lg underline decoration-2 underline-offset-4 [overflow-wrap:anywhere] group-hover:no-underline">
                  {item.detail}
                  {newTab(item.external)}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    )
  }

  // Hero: ikon berjejer saja, nama layanan untuk screen reader & tooltip
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            data-track="contact"
            data-track-label={item.label}
            title={item.label}
            className="group grid size-12 place-items-center border-[3px] border-transparent hover:border-ink hover:bg-checker"
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <PixelSprite map={item.icon} size={3} className="hover-bob" />
            <span className="sr-only">
              {item.label}
              {item.external ? ' (buka di tab baru)' : ''}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
