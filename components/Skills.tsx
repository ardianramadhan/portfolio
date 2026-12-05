import { profile } from '@/data/profile'
import { SPRITES } from '@/data/sprites'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'

export default function Skills() {
  return (
    <Reveal id="skill" aria-labelledby="skill-title" className="on-dark border-b-4 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-24">
        <SectionHeader id="skill-title" stage="STAGE 02" title="INVENTORI SKILL" sprite={SPRITES.joystick} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skills.map((group) => (
            <div key={group.title} className="border-4 border-paper p-5">
              <h3 className="font-pixel text-h3">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="bg-paper px-3 py-1 text-body text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
