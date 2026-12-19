import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import {
  CodeIcon,
  GraduationIcon,
  HeartIcon,
  SparkleIcon,
  UserIcon,
} from './icons'

const cardClass =
  'flex h-full flex-col gap-2 rounded-3xl border border-line bg-mist p-6 transition duration-300 hover:-translate-y-1 hover:border-brand hover:bg-white hover:shadow-soft motion-reduce:transition-none'

const iconClass =
  'mb-1 grid h-[42px] w-[42px] place-items-center rounded-[14px] bg-mint text-brand-deep'

const labelClass =
  'text-[0.76rem] font-bold uppercase tracking-[0.12em] text-brand-strong'

const chipClass =
  'rounded-full border border-line bg-white px-2.5 py-1 text-[0.78rem] font-medium text-ink-soft'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading kicker="01 · Who I am" title="About" accent="me" />

      <div className="grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-[1.12rem] leading-[1.8] text-ink-soft">
            <p>
              I consider myself a curious, dedicated, and motivated student who
              is always willing to learn and improve. My interest in technology
              encourages me to explore different areas of IT, especially web
              development, computer programming, and digital design.
            </p>
            <p>
              I enjoy watching K-pop music videos, exploring creative ideas, and
              spending my free time relaxing. I also believe that learning is a
              continuous process, and every challenge is an opportunity to
              develop my skills and become better.
            </p>
          </div>

          <span className="mt-[26px] inline-flex items-center gap-2.5 rounded-full border border-line bg-mist px-[18px] py-2.5 text-[0.9rem] font-semibold text-brand-deep">
            <CodeIcon className="h-4 w-4" />
            Curious · Dedicated · Motivated
          </span>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 max-lg:max-w-[640px]">
          <Reveal>
            <article className={cardClass}>
              <div className={iconClass}>
                <GraduationIcon />
              </div>
              <span className={labelClass}>Education</span>
              <strong className="text-[1.08rem] font-bold leading-[1.35] tracking-[-0.01em]">
                Information Technology
              </strong>
              <span className="text-[0.88rem] leading-[1.55] text-muted">
                Central Philippines State University (CPSU) — Main Campus
              </span>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <article className={cardClass}>
              <div className={iconClass}>
                <UserIcon />
              </div>
              <span className={labelClass}>Personal info</span>
              <dl className="mt-0.5 grid gap-2">
                <div className="flex justify-between gap-3 border-b border-dashed border-line pb-2 text-[0.88rem]">
                  <dt className="text-muted">Name</dt>
                  <dd className="text-right font-semibold text-ink-soft">
                    May Salan
                  </dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-dashed border-line pb-2 text-[0.88rem]">
                  <dt className="text-muted">Role</dt>
                  <dd className="text-right font-semibold text-ink-soft">
                    IT Student
                  </dd>
                </div>
                <div className="flex justify-between gap-3 text-[0.88rem]">
                  <dt className="text-muted">Status</dt>
                  <dd className="text-right font-semibold text-ink-soft">
                    Student
                  </dd>
                </div>
              </dl>
            </article>
          </Reveal>

          <Reveal delay={160}>
            <article className={cardClass}>
              <div className={iconClass}>
                <HeartIcon />
              </div>
              <span className={labelClass}>Interests</span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Web Development',
                  'Computer Programming',
                  'Digital Design',
                  'K-pop',
                  'Creative Ideas',
                ].map((interest) => (
                  <span key={interest} className={chipClass}>
                    {interest}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={230}>
            <article className="relative flex h-full flex-col gap-2 overflow-hidden rounded-3xl border border-transparent bg-linear-to-br from-brand-light via-brand to-brand-strong p-6 text-white">
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15"
              />
              <div className="mb-1 grid h-[42px] w-[42px] place-items-center rounded-[14px] bg-white/20 text-white">
                <SparkleIcon />
              </div>
              <span className="text-[0.76rem] font-bold uppercase tracking-[0.12em] text-white/85">
                My motto
              </span>
              <strong className="text-[1.1rem] font-bold leading-[1.35] tracking-[-0.01em] text-white">
                “Learning is a continuous process.”
              </strong>
              <span className="text-[0.88rem] leading-[1.55] text-white/90">
                Every challenge is an opportunity to develop my skills and
                become better.
              </span>
            </article>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
