import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'pixel-btn inline-flex min-h-12 items-center justify-center gap-3 px-5 py-3 font-pixel text-label-lg uppercase shadow-jagged cursor-pointer select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:bg-paper hover:text-ink',
  secondary: 'bg-paper text-ink hover:bg-ink hover:text-paper',
}

export function pixelButtonClass(variant: Variant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`
}

type CommonProps = { variant?: Variant; className?: string; children: ReactNode }
type LinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'className' | 'children'> & { href: string }
type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'> & { href?: undefined }

export default function PixelButton({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: CommonProps & (LinkProps | ButtonProps)) {
  const cls = pixelButtonClass(variant, className)

  if (rest.href !== undefined) {
    return (
      <a className={cls} {...(rest as LinkProps)}>
        {children}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest as ButtonProps
  return (
    <button type={type} className={cls} {...buttonRest}>
      {children}
    </button>
  )
}
