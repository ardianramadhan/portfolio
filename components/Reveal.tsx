'use client'

import { useRef, type ComponentPropsWithoutRef } from 'react'
import { useReveal } from '@/hooks/useReveal'

type RevealProps = ComponentPropsWithoutRef<'section'>

/** Section yang muncul dengan animasi pixel saat di-scroll. */
export default function Reveal({ className = '', children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </section>
  )
}
