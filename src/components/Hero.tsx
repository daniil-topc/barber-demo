import { ArrowDownIcon, StarIcon } from '@phosphor-icons/react'
import { img, master } from '../data'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-32 pb-16 md:grid-cols-[1.25fr_0.75fr] md:px-8 md:pt-40 md:pb-24">
      <div>
        <p className="caption-1 mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-muted">
          <span className="size-2 rounded-full bg-success" aria-hidden />
          Є вільні вікна на цьому тижні
        </p>
        <h1 className="hero-gradient heading-3 max-w-[680px] pb-1 md:heading-1">
          Чіткий фейд і борода
          <br />
          у центрі Вінниці
        </h1>
        <p className="body-3 mt-6 max-w-[680px] text-muted md:title-2 md:font-normal">
          Ціни, роботи і вільний час на одній сторінці. Обираєте послугу та годину, а {master.short} підтверджує запис
          у&nbsp;Telegram.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#booking"
            className="focus-ring button-md inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-canvas transition-transform duration-300 ease-out-soft hover:scale-[1.03] active:scale-[0.98]"
          >
            Обрати час
            <ArrowDownIcon size={18} weight="bold" aria-hidden />
          </a>
          <p className="caption-1 flex items-center gap-2 text-muted">
            <StarIcon size={18} weight="fill" className="text-ink" aria-hidden />
            <span>
              <span className="text-ink">{master.rating}</span> у Google · {master.reviews} відгуків
            </span>
          </p>
        </div>
      </div>

      <figure className="relative">
        <img
          src={img('hero.jpg')}
          alt={`${master.name} за роботою в барбершопі`}
          width={1200}
          height={1500}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-3xl bg-surface object-cover"
        />
        <figcaption className="caption-1 absolute bottom-4 left-4 rounded-full bg-canvas/80 px-3 py-2 backdrop-blur-md">
          {master.name} · 9 років у професії
        </figcaption>
      </figure>
    </section>
  )
}
