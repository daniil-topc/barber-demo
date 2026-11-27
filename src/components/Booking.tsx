import { CheckCircleIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { useMemo, useState, type FormEvent } from 'react'
import { master, services, uah } from '../data'
import { useReveal } from '../hooks'

interface Day {
  key: string
  weekday: string
  label: string
  long: string
  slots: { time: string; taken: boolean }[]
}

const WEEKDAY_SHORT = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const WEEKDAY_LONG = ['неділю', 'понеділок', 'вівторок', 'середу', 'четвер', 'п’ятницю', 'суботу']
const MONTH_GEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня']

/** Opening hours per weekday (0 = Sunday). Monday is a day off. */
const OPEN: Record<number, [number, number] | null> = { 0: [10, 16], 1: null, 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [9, 18] }

/** Deterministic "taken" pattern so the demo looks lived in without randomness on every render. */
function isTaken(date: Date, hour: number): boolean {
  return (date.getDate() * 7 + hour * 3) % 5 === 0 || (date.getDate() + hour) % 7 === 0
}

function buildDays(count: number): Day[] {
  const days: Day[] = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    const open = OPEN[d.getDay()]
    if (!open) continue
    const slots = []
    for (let h = open[0]; h < open[1]; h++) slots.push({ time: `${String(h).padStart(2, '0')}:00`, taken: isTaken(d, h) })
    days.push({
      key: d.toISOString().slice(0, 10),
      weekday: WEEKDAY_SHORT[d.getDay()],
      label: String(d.getDate()),
      long: `${WEEKDAY_LONG[d.getDay()]}, ${d.getDate()} ${MONTH_GEN[d.getMonth()]}`,
      slots,
    })
  }
  return days
}

type Status = 'idle' | 'sending' | 'done'
type Errors = Partial<Record<'name' | 'phone' | 'time', string>>

const PHONE_RE = /^\+?3?8?0\d{9}$/

export function Booking({ serviceId, onServiceChange }: { serviceId: string; onServiceChange: (id: string) => void }) {
  const ref = useReveal<HTMLElement>()
  const days = useMemo(() => buildDays(6), [])
  const [dayKey, setDayKey] = useState(days[0].key)
  const [time, setTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const day = days.find((d) => d.key === dayKey) ?? days[0]
  const service = services.find((s) => s.id === serviceId) ?? services[0]

  const validate = (): Errors => {
    const e: Errors = {}
    if (!time) e.time = 'Оберіть вільний час.'
    if (name.trim().length < 2) e.name = 'Вкажіть ім’я, щоб майстер знав, до кого звертатись.'
    if (!PHONE_RE.test(phone.replace(/[\s()-]/g, ''))) e.phone = 'Номер має бути у форматі +380 67 123 45 67.'
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setStatus('sending')
    setTimeout(() => {
      setStatus('done')
      document.getElementById('booking')?.scrollIntoView({ block: 'start' })
    }, 900)
  }

  const reset = () => {
    setStatus('idle')
    setTime(null)
    setName('')
    setPhone('')
  }

  return (
    <section id="booking" ref={ref} className="reveal mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="heading-3 md:heading-2">Запис</h2>
          <ol className="mt-6 space-y-4">
            {['Оберіть послугу', 'Оберіть день і вільну годину', 'Залиште ім’я і телефон'].map((t, i) => (
              <li key={t} className="flex items-center gap-4">
                <span className="caption-3 grid size-8 shrink-0 place-items-center rounded-full border border-line tabular-nums">{i + 1}</span>
                <span className="body-3">{t}</span>
              </li>
            ))}
          </ol>
          <p className="body-6 mt-6 max-w-sm text-muted">
            {master.short} підтверджує кожен запис у Telegram протягом 15 хвилин у робочий час.
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-4 md:p-8">
          {status === 'done' ? (
            <div className="flex min-h-96 flex-col items-start justify-center gap-4" role="status">
              <CheckCircleIcon size={40} weight="fill" className="text-success" aria-hidden />
              <p className="heading-5">Заявку надіслано</p>
              <p className="body-3 text-muted">
                {master.short} отримав запис на {day.long}, о {time}: {service.name.toLowerCase()}, {uah(service.price)}.
                Він підтвердить його в Telegram.
              </p>
              <p className="caption-5 text-muted">Це демонстраційний сайт, тому заявка нікуди не надсилається.</p>
              <button type="button" onClick={reset} className="focus-ring button-md mt-2 rounded-full border border-line px-6 py-3 transition-colors duration-300 ease-out-soft hover:bg-raised active:scale-[0.98]">
                Записатися ще раз
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="space-y-8">
              <fieldset>
                <legend className="title-3 mb-4">Послуга</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {services.map((s) => (
                    <label
                      key={s.id}
                      className="flex cursor-pointer items-center justify-between gap-2 rounded-2xl border border-line bg-canvas px-4 py-3 transition-colors duration-300 ease-out-soft hover:border-muted has-[:checked]:border-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
                    >
                      <input type="radio" name="service" value={s.id} checked={s.id === serviceId} onChange={() => onServiceChange(s.id)} className="sr-only" />
                      <span className="body-5">{s.name}</span>
                      <span className="caption-1 whitespace-nowrap text-muted tabular-nums">{uah(s.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="title-3 mb-4">День</legend>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {days.map((d) => (
                    <label
                      key={d.key}
                      className="flex cursor-pointer flex-col items-center rounded-2xl border border-line bg-canvas py-3 transition-colors duration-300 ease-out-soft hover:border-muted has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-canvas has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
                    >
                      <input
                        type="radio"
                        name="day"
                        value={d.key}
                        checked={d.key === dayKey}
                        onChange={() => {
                          setDayKey(d.key)
                          setTime(null)
                        }}
                        className="sr-only"
                      />
                      <span className="caption-5 opacity-70">{d.weekday}</span>
                      <span className="title-2 tabular-nums">{d.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset aria-describedby={errors.time ? 'err-time' : undefined}>
                <legend className="title-3 mb-4">Час</legend>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {day.slots.map((s) => (
                    <label
                      key={s.time}
                      className={`flex items-center justify-center rounded-xl border py-2 tabular-nums transition-colors duration-300 ease-out-soft ${
                        s.taken
                          ? 'cursor-not-allowed border-transparent text-muted line-through opacity-50'
                          : 'cursor-pointer border-line bg-canvas hover:border-muted has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-canvas has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="time"
                        value={s.time}
                        disabled={s.taken}
                        checked={time === s.time}
                        onChange={() => {
                          setTime(s.time)
                          setErrors((e) => ({ ...e, time: undefined }))
                        }}
                        className="sr-only"
                      />
                      <span className="body-5">{s.time}</span>
                      {s.taken && <span className="sr-only">, зайнято</span>}
                    </label>
                  ))}
                </div>
                {errors.time && <FieldError id="err-time" text={errors.time} />}
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Ім’я" value={name} onChange={setName} error={errors.name} autoComplete="given-name" placeholder="Олег" />
                <Field id="phone" label="Телефон" value={phone} onChange={setPhone} error={errors.phone} autoComplete="tel" inputMode="tel" placeholder="+380 67 123 45 67" />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="focus-ring button-md relative w-full overflow-hidden rounded-full bg-ink px-6 py-3 text-canvas transition-transform duration-300 ease-out-soft hover:scale-[1.01] active:scale-[0.98] disabled:cursor-wait"
              >
                {status === 'sending' ? (
                  <span className="mx-auto block h-6 w-40 animate-pulse rounded-full bg-canvas/25" aria-label="Надсилаємо заявку" />
                ) : time ? (
                  `Записатися на ${day.long}, ${time}`
                ) : (
                  'Записатися'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function FieldError({ id, text }: { id: string; text: string }) {
  return (
    <p id={id} className="caption-1 mt-2 flex items-center gap-2 text-danger">
      <WarningCircleIcon size={16} weight="fill" aria-hidden />
      {text}
    </p>
  )
}

interface FieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  autoComplete?: string
  inputMode?: 'tel' | 'text'
  placeholder?: string
}

function Field({ id, label, value, onChange, error, autoComplete, inputMode, placeholder }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="title-3 mb-2 block">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `err-${id}` : undefined}
        className="body-3 w-full rounded-xl border border-line bg-canvas px-4 py-3 outline-none transition-colors duration-300 ease-out-soft placeholder:text-muted/70 hover:border-muted focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-[invalid=true]:border-danger"
      />
      {error && <FieldError id={`err-${id}`} text={error} />}
    </div>
  )
}
