import { skills, tools } from '../data'
import { useInView } from '../hooks'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'

export default function Skills() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <Section id="skills">
      <SectionHeading kicker="02 · What I do" title="My" accent="skills" />

      <div className="grid items-start gap-[clamp(28px,4vw,52px)] lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="text-[1.08rem] leading-[1.75] text-ink-soft">
            These are the skills I have been building as an Information
            Technology student — from designing clean, responsive interfaces to
            writing code that brings ideas to life.
          </p>

          <div className="mt-[26px]">
            <span className="mb-3 block text-[0.76rem] font-bold uppercase tracking-[0.12em] text-brand-strong">
              Tools I use
            </span>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-mint px-3.5 py-1.5 text-[0.85rem] font-semibold text-brand-deep"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            ref={ref}
            className="grid gap-x-7 gap-y-6 rounded-[32px] border border-line bg-mist p-[34px] max-sm:grid-cols-1 max-sm:p-6 sm:grid-cols-2"
          >
            {skills.map((skill, index) => (
              <div key={skill.name}>
                <div className="mb-2.5 flex justify-between gap-3 text-[0.95rem] font-semibold">
                  <span>{skill.name}</span>
                  <span className="tabular-nums text-brand-strong">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full border border-line bg-white">
                  <div
                    className="h-full rounded-full bg-linear-to-br from-brand-light via-brand to-brand-strong transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{
                      width: inView ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 80}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
