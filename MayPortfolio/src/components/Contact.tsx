import { useState } from 'react'
import type { FormEvent } from 'react'
import { profile, socials } from '../data'
import Button from './Button'
import Reveal from './Reveal'
import Section from './Section'
import SectionHeading from './SectionHeading'
import { ExternalIcon, MailIcon, SendIcon } from './icons'

type Status = { type: 'idle' | 'error' | 'ok'; message: string }

const EMPTY_FORM = { name: '', email: '', message: '' }

const inputClass =
  'w-full rounded-2xl border border-transparent bg-mist px-[18px] py-3.5 text-ink transition placeholder:text-[#8aa597] focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15'

const labelClass = 'text-[0.85rem] font-semibold text-ink-soft'

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState<Status>({
    type: 'idle',
    message: '',
  })

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name) {
      setStatus({ type: 'error', message: 'Please tell me your name.' })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    if (!message) {
      setStatus({ type: 'error', message: 'Please write a short message.' })
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setStatus({
      type: 'ok',
      message: `Thanks, ${name.split(' ')[0]}! Your email app should open with the message ready to send.`,
    })
  }

  return (
    <Section id="contact">
      <SectionHeading kicker="04 · Contact" title="Get in" accent="touch" />

      <div className="grid items-start gap-[clamp(32px,5vw,56px)] lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="mb-[26px] max-w-[440px] text-[1.05rem] text-muted">
            Have a question, an opportunity, or just want to say hi? Send me a
            message and I will get back to you as soon as I can.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mb-[30px] inline-flex max-sm:w-full items-center gap-3.5 rounded-[20px] border border-line bg-mist p-4 pr-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-white hover:shadow-soft motion-reduce:transition-none"
          >
            <span className="grid h-[46px] w-[46px] flex-none place-items-center rounded-[14px] bg-linear-to-br from-brand-light via-brand to-brand-strong text-white">
              <MailIcon className="h-[22px] w-[22px]" />
            </span>
            <span>
              <small className="block text-[0.78rem] font-medium text-muted">
                Email me at
              </small>
              <strong className="break-all text-[1rem] font-bold text-ink">
                {profile.email}
              </strong>
            </span>
          </a>

          <p className="mb-3 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-brand-strong">
            Find me online
          </p>
          <div className="flex flex-wrap gap-2.5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-[18px] py-2.5 text-[0.95rem] font-medium text-ink-soft transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-mist hover:text-brand-strong motion-reduce:transition-none"
              >
                {social.label}
                <ExternalIcon className="h-3.5 w-3.5 opacity-70" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-4 rounded-[32px] border border-line bg-white p-6 shadow-soft sm:p-9"
          >
            <div className="grid gap-1.5">
              <label htmlFor="contact-name" className={labelClass}>
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Juan Dela Cruz"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-email" className={labelClass}>
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="contact-message" className={labelClass}>
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here…"
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                required
                className={`${inputClass} min-h-[130px] resize-y`}
              />
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[1.4em] text-[0.92rem] font-medium ${
                status.type === 'error'
                  ? 'text-amber-700'
                  : status.type === 'ok'
                    ? 'text-brand-strong'
                    : ''
              }`}
            >
              {status.message}
            </p>

            <Button type="submit" className="justify-self-start">
              Send message
              <SendIcon className="h-[18px] w-[18px]" />
            </Button>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
