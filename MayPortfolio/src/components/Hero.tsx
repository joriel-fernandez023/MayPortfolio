import { profile, typedRoles } from '../data'
import { useTyped } from '../hooks'
import Button from './Button'
import Reveal from './Reveal'
import { ArrowRightIcon, GraduationIcon, SparkleIcon } from './icons'

export default function Hero() {
  const typed = useTyped(typedRoles)

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-svh max-w-[1280px] items-center justify-between gap-12 overflow-hidden px-[6%] pb-[90px] pt-[150px] max-lg:flex-col-reverse max-lg:justify-center max-lg:pt-[132px] max-lg:text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 aspect-square w-[min(900px,80vw)] rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.28),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 aspect-square w-[min(420px,50vw)] rounded-full bg-[radial-gradient(closest-side,rgba(132,204,22,0.16),transparent)]"
      />

      <Reveal className="relative">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-[0.85rem] font-semibold text-brand-deep">
          <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
          Hello, I'm
        </p>

        <h1 className="text-[clamp(3rem,7.5vw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          {profile.name}
        </h1>

        <h2 className="mb-[18px] mt-3.5 min-h-[1.5em] text-[clamp(1.15rem,2.6vw,1.75rem)] font-semibold text-ink-soft">
          I am a{' '}
          <span className="bg-linear-to-br from-brand-light via-brand to-brand-strong bg-clip-text text-transparent">
            {typed}
          </span>
          <span aria-hidden="true" className="ml-0.5 animate-blink text-brand">
            |
          </span>
        </h2>

        <p className="max-w-[520px] text-[1.1rem] text-muted max-lg:mx-auto">
          An Information Technology student at Central Philippines State
          University (CPSU) Main Campus, passionate about web development,
          computer programming, and digital design.
        </p>

        <div className="mt-[34px] flex flex-wrap gap-3 max-lg:justify-center">
          <Button href="#projects">
            View my work
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </Button>
          <Button href="#contact" variant="ghost">
            Contact me
          </Button>
        </div>
      </Reveal>

      <Reveal
        delay={140}
        className="relative shrink-0 px-[30px] py-[30px] max-sm:px-6 max-sm:py-6"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin-slow rounded-full border-[1.5px] border-dashed border-brand/35 motion-reduce:animate-none"
        />

        <div className="relative aspect-square w-[clamp(230px,26vw,340px)] animate-morph overflow-hidden rounded-[45%_55%_52%_48%/50%_45%_55%_50%] bg-linear-to-br from-brand-light via-brand to-brand-strong shadow-lift motion-reduce:animate-none">
          <img
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            width={640}
            height={640}
            className="h-full w-full object-cover object-[center_18%]"
          />
        </div>

        <span className="absolute left-[-8%] top-[5%] z-10 inline-flex animate-float items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/90 px-3.5 py-2 text-[0.82rem] font-semibold text-ink-soft shadow-soft backdrop-blur-sm motion-reduce:animate-none max-sm:left-0 max-sm:top-0 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[0.72rem]">
          <GraduationIcon className="h-[15px] w-[15px] text-brand" />
          BS Information Technology
        </span>

        <span className="absolute bottom-[3%] right-[-10%] z-10 inline-flex animate-float-reverse items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/90 px-3.5 py-2 text-[0.82rem] font-semibold text-ink-soft shadow-soft backdrop-blur-sm motion-reduce:animate-none max-sm:bottom-0 max-sm:right-0 max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[0.72rem]">
          <SparkleIcon className="h-[15px] w-[15px] text-brand" />
          CPSU · Main Campus
        </span>
      </Reveal>
    </section>
  )
}
