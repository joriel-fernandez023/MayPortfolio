import Reveal from './Reveal'

type SectionHeadingProps = {
  kicker: string
  title: string
  accent: string
}

export default function SectionHeading({
  kicker,
  title,
  accent,
}: SectionHeadingProps) {
  return (
    <>
      <Reveal>
        <p className="mb-2.5 text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-brand-strong">
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={70}>
        <h2 className="mb-11 text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
          {title}{' '}
          <span className="bg-linear-to-br from-brand-light via-brand to-brand-strong bg-clip-text text-transparent">
            {accent}
          </span>
        </h2>
      </Reveal>
    </>
  )
}
