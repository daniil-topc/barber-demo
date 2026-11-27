import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks'

const lines = ['Одне крісло і один майстер.', 'Ви приходите на свій час', 'і не пояснюєте стрижку двічі.']

/** Words go from muted to full ink one by one as they cross a line at 60% of the viewport. */
export function Tagline() {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll<HTMLSpanElement>('.tag-word')
    if (reduced) {
      words.forEach((w) => w.classList.add('is-on'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add('is-on')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -40% 0px' },
    )
    words.forEach((w) => io.observe(w))
    return () => io.disconnect()
  }, [reduced])

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 md:px-8 md:py-32" aria-label="Про майстра">
      <h2 ref={ref} className="heading-3 max-w-[680px] md:heading-1">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(' ').map((w, wi) => (
              <span key={wi} className="tag-word">
                {w}{' '}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </section>
  )
}
