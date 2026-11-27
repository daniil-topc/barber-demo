import { MoonIcon, SunIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { master, sections } from '../data'
import { useActiveSection, type Theme } from '../hooks'

const ids = sections.map((s) => s.id)

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
      title={dark ? 'Світла тема' : 'Темна тема'}
      className="focus-ring relative grid size-10 place-items-center rounded-full text-ink transition-colors duration-300 ease-out-soft hover:bg-raised active:scale-[0.98]"
    >
      <SunIcon
        size={20}
        weight="bold"
        aria-hidden
        className={`absolute transition-[opacity,transform] duration-500 ease-out-soft ${dark ? 'rotate-0 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}
      />
      <MoonIcon
        size={20}
        weight="bold"
        aria-hidden
        className={`absolute transition-[opacity,transform] duration-500 ease-out-soft ${dark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 opacity-100'}`}
      />
    </button>
  )
}

export function Nav({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Головна навігація"
          className="flex w-full max-w-3xl items-center gap-2 rounded-full border border-line bg-canvas/75 py-2 pr-2 pl-4 backdrop-blur-xl"
        >
          <a href="#top" className="focus-ring title-3 mr-auto rounded-full whitespace-nowrap">
            {master.name}
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  className="focus-ring caption-1 rounded-full px-3 py-2 text-muted transition-colors duration-300 ease-out-soft hover:text-ink aria-[current]:bg-raised aria-[current]:text-ink"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#booking"
            className="focus-ring button-sm hidden rounded-full bg-ink px-4 py-2 text-canvas transition-transform duration-300 ease-out-soft hover:scale-[1.03] active:scale-[0.98] sm:inline-block"
          >
            Записатися
          </a>
          <button
            type="button"
            className="focus-ring relative grid size-10 place-items-center rounded-full hover:bg-raised md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              aria-hidden
              className={`absolute h-0.5 w-5 rounded-full bg-ink transition-transform duration-500 ease-out-soft ${open ? 'rotate-45' : '-translate-y-1'}`}
            />
            <span
              aria-hidden
              className={`absolute h-0.5 w-5 rounded-full bg-ink transition-transform duration-500 ease-out-soft ${open ? '-rotate-45' : 'translate-y-1'}`}
            />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-30 bg-canvas/95 backdrop-blur-2xl transition-opacity duration-500 ease-out-soft md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden={!open}
      >
        <ul className="flex h-full flex-col justify-center gap-6 px-8">
          {[...sections, { id: 'faq', label: 'Питання' }].map((s, i) => (
            <li
              key={s.id}
              style={{ transitionDelay: open ? `${Math.min(i * 60, 400)}ms` : '0ms' }}
              className={`transition-[opacity,transform] duration-500 ease-out-soft ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            >
              <a
                href={`#${s.id}`}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                aria-current={active === s.id ? 'true' : undefined}
                className="focus-ring heading-3 rounded-lg text-muted aria-[current]:text-ink"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
