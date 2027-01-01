import { profile } from '@/data/profile'
import { Logo } from './Navbar'
import SocialLinks from './SocialLinks'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink-2">
            © 2027 {profile.name} · {profile.location}
          </p>
        </div>
        <SocialLinks />
      </Container>
    </footer>
  )
}
