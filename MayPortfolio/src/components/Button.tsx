import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'ghost'
  href?: string
  type?: 'button' | 'submit'
  className?: string
  onClick?: () => void
  target?: string
  rel?: string
  'aria-label'?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-[0.98rem] font-semibold leading-tight transition duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none'

const variants = {
  primary:
    'border-transparent bg-brand-strong text-white shadow-[0_10px_24px_-8px_rgba(5,150,105,0.6)] hover:bg-brand-deep hover:shadow-[0_14px_30px_-8px_rgba(5,150,105,0.7)]',
  ghost:
    'border-line bg-white text-ink shadow-soft hover:border-brand hover:text-brand-strong',
}

export default function Button({
  children,
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  onClick,
  target,
  rel,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  )
}
