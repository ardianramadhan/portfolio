import type { ComponentPropsWithoutRef } from 'react'

type PixelCardProps = ComponentPropsWithoutRef<'div'> & {
  /** Latar hitam, teks putih */
  inverted?: boolean
}

export default function PixelCard({ inverted = false, className = '', children, ...rest }: PixelCardProps) {
  const colors = inverted ? 'bg-ink text-paper' : 'bg-paper text-ink'
  return (
    <div className={`border-4 border-ink shadow-card ${colors} ${className}`} {...rest}>
      {children}
    </div>
  )
}
