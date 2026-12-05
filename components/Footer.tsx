import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 font-pixel text-label sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p>© 2026 {profile.name}</p>
        <p>
          THANKS FOR PLAYING<span aria-hidden className="blink">_</span>
        </p>
      </div>
    </footer>
  )
}
