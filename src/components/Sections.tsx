import { ArrowUpRightIcon, ClockIcon, MapPinIcon, PlusIcon, StarIcon, XIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { faq, hours, master, reviews, veltrixUrl } from '../data'
import { useReveal } from '../hooks'

export function DemoBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <aside
      aria-label="Про цей сайт"
      className="caption-1 fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-md items-center gap-2 rounded-full bg-ink py-2 pr-2 pl-4 text-canvas sm:inset-x-0"
    >
      <p className="min-w-0 flex-1">
        Демонстраційний сайт від Veltrix.{' '}
        <a href={veltrixUrl} target="_blank" rel="noreferrer" className="focus-ring rounded underline underline-offset-4">
          Хочете такий?
        </a>
      </p>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Сховати повідомлення"
        className="grid size-8 shrink-0 place-items-center rounded-full outline-none transition-colors duration-300 ease-out-soft hover:bg-canvas/15 focus-visible:outline-2 focus-visible:outline-canvas"
      >
        <XIcon size={16} weight="bold" aria-hidden />
      </button>
    </aside>
  )
}

export function Reviews() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="reveal mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24" aria-labelledby="reviews-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="reviews-title" className="heading-3 md:heading-2">
          Відгуки
        </h2>
        <p className="caption-1 flex items-center gap-2 text-muted">
          <StarIcon size={18} weight="fill" className="text-ink" aria-hidden />
          {master.rating} у Google · {master.reviews} відгуків
        </p>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name} className="flex flex-col justify-between gap-8 rounded-3xl bg-surface p-6">
            <blockquote className="body-3">{r.text}</blockquote>
            <div>
              <p className="title-3">{r.name}</p>
              <p className="caption-1 text-muted">{r.meta}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Faq() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="faq" ref={ref} className="reveal mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <h2 className="heading-3 md:heading-2">Питання</h2>
        <div className="divide-y divide-line border-y border-line">
          {faq.map((f) => (
            <details key={f.q} className="group">
              <summary className="focus-ring title-2 flex cursor-pointer list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon size={20} weight="bold" aria-hidden className="shrink-0 transition-transform duration-500 ease-out-soft group-open:rotate-45" />
              </summary>
              <p className="body-3 pb-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contacts() {
  const ref = useReveal<HTMLElement>()
  return (
    <section id="contacts" ref={ref} className="reveal mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-surface p-6 md:p-8">
          <MapPinIcon size={28} weight="duotone" aria-hidden />
          <h2 className="heading-5 mt-6">Адреса</h2>
          <p className="body-3 mt-2 text-muted">
            {master.city}, {master.address}. Вхід з боку двору, двері з табличкою «Барбер».
          </p>
          <a
            href={master.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="focus-ring button-md mt-6 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 transition-colors duration-300 ease-out-soft hover:bg-raised active:scale-[0.98]"
          >
            Відкрити на карті
            <ArrowUpRightIcon size={18} weight="bold" aria-hidden />
          </a>
        </div>
        <div className="rounded-3xl bg-surface p-6 md:p-8">
          <ClockIcon size={28} weight="duotone" aria-hidden />
          <h2 className="heading-5 mt-6">Графік</h2>
          <dl className="mt-2 divide-y divide-line">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4 py-3">
                <dt className="body-3 text-muted">{h.days}</dt>
                <dd className="body-1 tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink p-6 text-canvas md:flex-row md:items-center md:p-8">
        <p className="heading-5 max-w-md">Оберіть вільний час, поки його не забрали</p>
        <a
          href="#booking"
          className="focus-ring button-md rounded-full bg-canvas px-6 py-3 text-ink transition-transform duration-300 ease-out-soft hover:scale-[1.03] active:scale-[0.98]"
        >
          Обрати час
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <footer className="border-t border-line">
      <div className="caption-1 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-muted md:px-8">
        <p>© 2026 {master.name}</p>
        <div className="flex flex-wrap items-center gap-6">
          <button type="button" onClick={() => dialog.current?.showModal()} className="focus-ring rounded hover:text-ink">
            Політика конфіденційності
          </button>
          <a href={veltrixUrl} target="_blank" rel="noreferrer" className="focus-ring rounded hover:text-ink">
            Сайт зробив Veltrix
          </a>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="m-auto max-w-lg rounded-3xl border border-line bg-canvas p-6 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm md:p-8"
        aria-labelledby="privacy-title"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="privacy-title" className="heading-5">
            Політика конфіденційності
          </h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрити" className="focus-ring grid size-10 shrink-0 place-items-center rounded-full hover:bg-raised">
            <XIcon size={20} weight="bold" aria-hidden />
          </button>
        </div>
        <div className="body-3 mt-4 space-y-4 text-muted">
          <p>Ім’я і телефон із форми запису потрібні лише для того, щоб підтвердити візит. Ми не передаємо їх третім особам і не надсилаємо реклами.</p>
          <p>Сайт не використовує рекламні cookie. Обрана тема зберігається тільки у вашому браузері.</p>
          <p>Це демонстраційна сторінка, тому дані з форми нікуди не надсилаються.</p>
        </div>
      </dialog>
    </footer>
  )
}
