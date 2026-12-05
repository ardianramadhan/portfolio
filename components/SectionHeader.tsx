import PixelSprite from './PixelSprite'

type SectionHeaderProps = {
  stage: string
  title: string
  sprite: string[]
  /** id untuk dihubungkan dengan aria-labelledby milik section */
  id: string
}

export default function SectionHeader({ stage, title, sprite, id }: SectionHeaderProps) {
  return (
    <header className="mb-10 flex items-end gap-5 md:mb-14">
      <PixelSprite map={sprite} size={5} className="bob shrink-0" />
      <div>
        <p className="font-pixel text-label-lg">{stage}</p>
        <h2 id={id} className="mt-3 font-pixel text-h2">
          {title}
        </h2>
      </div>
    </header>
  )
}
