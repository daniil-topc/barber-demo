import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState, type KeyboardEvent } from 'react'
import { works } from '../data'
import { usePrefersReducedMotion, useReveal } from '../hooks'

const pad = (n: number) => String(n).padStart(2, '0')

export function Works() {
  const reduced = usePrefersReducedMotion()
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: 'start', duration: reduced ? 0 : 28 })
  const [selected, setSelected] = useState(0)
  const [progress, setProgress] = useState(0)
  const ref = useReveal<HTMLElement>()

  const onSelect = useCallback(() => {
    if (!embla) return
    setSelected(embla.selectedScrollSnap())
  }, [embla])

  const onScroll = useCallback(() => {
    if (!embla) return
    setProgress(Math.max(0, Math.min(1, embla.scrollProgress())))
  }, [embla])

  useEffect(() => {
    if (!embla) return
    onSelect()
    onScroll()
    embla.on('select', onSelect).on('reInit', onSelect).on('scroll', onScroll).on('reInit', onScroll)
    return () => {
      embla.off('select', onSelect).off('scroll', onScroll)
    }
  }, [embla, onSelect, onScroll])

  const prev = () => embla?.scrollPrev()
  const next = () => embla?.scrollNext()
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <section id="works" ref={ref} className="reveal py-16 md:py-24" aria-roledescription="карусель" aria-label="Роботи майстра">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 md:px-8">
        <div>
          <h2 className="heading-3 md:heading-2">Роботи</h2>
          <p className="body-3 mt-4 max-w-md text-muted">Свіжі стрижки з крісла. Гортайте стрілками або перетягуйте фото.</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="caption-1 tabular-nums text-muted" aria-live="polite">
            <span className="text-ink">{pad(selected + 1)}</span> / {pad(works.length)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Попередня робота"
              className="focus-ring grid size-12 place-items-center rounded-full border border-line transition-[background-color,transform] duration-300 ease-out-soft hover:bg-surface active:scale-[0.98]"
            >
              <CaretLeftIcon size={20} weight="bold" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Наступна робота"
              className="focus-ring grid size-12 place-items-center rounded-full border border-line transition-[background-color,transform] duration-300 ease-out-soft hover:bg-surface active:scale-[0.98]"
            >
              <CaretRightIcon size={20} weight="bold" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <div
        className="focus-ring mx-auto mt-10 max-w-6xl cursor-grab overflow-hidden px-4 active:cursor-grabbing md:px-8"
        ref={emblaRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label="Фото робіт, використовуйте стрілки вліво і вправо"
      >
        <ul className="-ml-4 flex touch-pan-y">
          {works.map((w, i) => (
            <li
              key={w.src}
              className="min-w-0 shrink-0 grow-0 basis-[82%] pl-4 sm:basis-1/2 lg:basis-1/3"
              aria-roledescription="слайд"
              aria-label={`${i + 1} з ${works.length}: ${w.title}`}
            >
              <figure className="group relative overflow-hidden rounded-3xl bg-surface">
                <img
                  src={w.src}
                  alt={w.alt}
                  loading="lazy"
                  draggable={false}
                  width={900}
                  height={1200}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-black/55 px-4 py-3 text-white backdrop-blur-md">
                  <span className="title-3">{w.title}</span>
                  <span className="caption-1 whitespace-nowrap text-white/75">{w.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 md:px-8" aria-hidden>
        <div className="h-0.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full origin-left rounded-full bg-ink"
            style={{ transform: `scaleX(${Math.max(progress, 1 / works.length)})` }}
          />
        </div>
      </div>
    </section>
  )
}
