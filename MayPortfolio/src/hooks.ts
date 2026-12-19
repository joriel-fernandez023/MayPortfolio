import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Observes an element and reports when it enters the viewport (once).
 * Also counts as "in view" when the element has already been scrolled past,
 * so fast jumps never leave content hidden.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(
    () => prefersReducedMotion() || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (inView) return

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const passed = entry.boundingClientRect.bottom < 0
          if (!entry.isIntersecting && !passed) return
          setInView(true)
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [inView])

  return { ref, inView }
}

/** Tracks which section is currently in the middle of the viewport. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

/** Typewriter effect for the hero subtitle. */
export function useTyped(
  words: readonly string[],
  typeSpeed = 80,
  deleteSpeed = 40,
  pause = 1700,
) {
  const [text, setText] = useState(() =>
    prefersReducedMotion() ? (words[0] ?? '') : '',
  )
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0 || prefersReducedMotion()) return

    const word = words[wordIndex % words.length]
    let timer: number | undefined

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      }, 180)
    } else {
      timer = window.setTimeout(
        () => {
          setText(word.slice(0, deleting ? text.length - 1 : text.length + 1))
        },
        deleting ? deleteSpeed : typeSpeed,
      )
    }

    return () => window.clearTimeout(timer)
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause])

  return text
}
