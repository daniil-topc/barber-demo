import { services, uah } from '../data'
import { useReveal } from '../hooks'


export function Prices({ onPick }: { onPick: (id: string) => void }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="prices" ref={ref} className="reveal mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="heading-3 md:heading-2">Ціни</h2>
          <p className="body-3 mt-4 max-w-sm text-muted">
            Ціна фіксована: що бачите тут, те й платите. Натисніть послугу, щоб одразу перейти до запису.
          </p>
        </div>
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line">
          {services.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onPick(s.id)}
                className="focus-ring flex w-full items-center gap-4 px-6 py-4 text-left transition-colors duration-300 ease-out-soft hover:bg-surface focus-visible:outline-offset-[-2px]"
              >
                <span className="min-w-0 flex-1">
                  <span className="title-2 block">{s.name}</span>
                  {s.note && <span className="body-6 block text-muted">{s.note}</span>}
                </span>
                <span className="caption-1 hidden whitespace-nowrap text-muted sm:block">{s.minutes} хв</span>
                <span className="title-2 whitespace-nowrap tabular-nums">{uah(s.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
