import { profile } from '@/data/profile'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-4 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2027 {profile.name}. {profile.location}.
        </p>
        <a href="#top" className="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:text-ink">
          Kembali ke atas
        </a>
      </Container>
    </footer>
  )
}
