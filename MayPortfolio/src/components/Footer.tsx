import { profile } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-mist px-6 py-8 text-center text-[0.9rem] text-muted">
      © {year} {profile.name}. Built with React, Tailwind CSS &amp; TypeScript.
    </footer>
  )
}
