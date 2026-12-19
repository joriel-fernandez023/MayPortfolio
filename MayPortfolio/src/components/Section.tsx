import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
}

/** Shared page section shell: centred container with vertical rhythm. */
export default function Section({
  id,
  children,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-[1180px] px-[6%] py-[clamp(72px,9vw,110px)] ${className}`}
    >
      {children}
    </section>
  )
}
