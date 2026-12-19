import type { ReactNode } from 'react'
import { useInView } from '../hooks'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/** Fades and lifts its children into view the first time they are seen. */
export default function Reveal({
  children,
  className = '',
  delay = 0,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
