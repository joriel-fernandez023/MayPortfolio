import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data'
import { CloseIcon, MenuIcon } from './icons'

type NavbarProps = {
  activeSection: string
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="fixed left-1/2 top-4 z-50 flex w-[min(1100px,calc(100%_-_2rem))] -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-line bg-white/70 py-2.5 pl-[22px] pr-2.5 shadow-soft backdrop-blur-xl backdrop-saturate-150 max-md:pl-5">
      <a
        href="#home"
        aria-label={`${profile.name} — back to top`}
        className="text-[1.3rem] font-extrabold leading-none tracking-[-0.02em]"
      >
        {profile.initials}
        <span className="text-brand">.</span>
      </a>

      <nav
        aria-label="Primary"
        className={`max-md:absolute max-md:inset-x-0 max-md:top-[calc(100%_+_10px)] max-md:rounded-[22px] max-md:border max-md:border-line max-md:bg-white max-md:shadow-lift max-md:backdrop-blur-xl max-md:transition-all max-md:duration-300 ${
          menuOpen
            ? 'max-md:visible max-md:translate-y-0 max-md:opacity-100'
            : 'max-md:invisible max-md:-translate-y-2 max-md:opacity-0'
        }`}
      >
        <ul
          id="menu"
          className="flex gap-1.5 max-md:flex-col max-md:gap-1 max-md:p-2.5"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id

            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block rounded-full px-4 py-2 text-[0.95rem] font-medium transition max-md:rounded-[14px] max-md:px-4 max-md:py-3 max-md:text-base ${
                    isActive
                      ? 'bg-brand-strong text-white hover:bg-brand-strong'
                      : 'text-ink-soft hover:bg-mist hover:text-brand-strong'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="menu"
        className="hidden h-[42px] w-[42px] place-items-center rounded-full border border-line bg-mist text-ink max-md:grid"
      >
        {menuOpen ? (
          <CloseIcon className="h-5 w-5" />
        ) : (
          <MenuIcon className="h-5 w-5" />
        )}
      </button>
    </header>
  )
}
