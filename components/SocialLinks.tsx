import { profile } from '@/data/profile'

type SocialLinksProps = {
  /** Daftar lengkap dengan alamat (dipakai di section Kontak) */
  detailed?: boolean
  className?: string
}

export default function SocialLinks({ detailed = false, className = '' }: SocialLinksProps) {
  const { linkedin, github, githubLabel, email, whatsapp, whatsappLabel, instagram, instagramLabel } = profile.links
  const items = [
    { label: 'LinkedIn', detail: 'linkedin.com/in/awaludhi-ardian', href: linkedin, external: true },
    { label: 'GitHub', detail: githubLabel, href: github, external: true },
    { label: 'Email', detail: email, href: `mailto:${email}`, external: false },
    { label: 'WhatsApp', detail: whatsappLabel, href: whatsapp, external: true },
    { label: 'Instagram', detail: instagramLabel, href: instagram, external: true },
  ]
  const linkProps = (item: (typeof items)[number]) => ({
    href: item.href,
    'data-track': 'contact',
    'data-track-label': item.label,
    ...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  })

  if (detailed) {
    // Email sudah tampil besar di atas daftar ini, jadi tidak diulang
    return (
      <dl className={`divide-y divide-line border-y border-line ${className}`}>
        {items.filter((item) => item.label !== 'Email').map((item) => (
          <div key={item.label} className="grid gap-1 py-3.5 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4">
            <dt className="text-sm text-ink-2">{item.label}</dt>
            <dd className="min-w-0">
              <a
                {...linkProps(item)}
                className="break-words font-medium underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {item.detail}
                {item.external && <span className="sr-only"> (buka di tab baru)</span>}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    )
  }

  // Hero: tanpa email (sudah jadi tombol), hanya nama layanan
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      {items
        .filter((item) => item.label !== 'Email')
        .map((item) => (
          <li key={item.label}>
            <a
              {...linkProps(item)}
              className="inline-flex min-h-11 items-center text-[15px] font-medium underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {item.label}
              {item.external && <span className="sr-only"> (buka di tab baru)</span>}
            </a>
          </li>
        ))}
    </ul>
  )
}
