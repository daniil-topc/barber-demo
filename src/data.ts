// All content is fictional: this is a Veltrix demo site.

export const img = (name: string): string => `${import.meta.env.BASE_URL}img/${name}`

export const master = {
  name: 'Остап Мельник',
  short: 'Остап',
  city: 'Вінниця',
  address: 'вул. Соборна, 54, 2 поверх',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%D0%92%D1%96%D0%BD%D0%BD%D0%B8%D1%86%D1%8F+%D0%A1%D0%BE%D0%B1%D0%BE%D1%80%D0%BD%D0%B0+54',
  rating: '4,9',
  reviews: 187,
} as const

export const veltrixUrl = 'https://www.instagram.com/veltrix_devy/'

export interface Work {
  src: string
  title: string
  detail: string
  alt: string
}

export const works: Work[] = [
  { src: img('work-1.jpg'), title: 'Скін фейд з лінією', detail: '50 хв', alt: 'Скін фейд з вибритою лінією, вид збоку' },
  { src: img('work-2.jpg'), title: 'Текстурний кроп', detail: '45 хв', alt: 'Короткий текстурний кроп, профіль на світлому тлі' },
  { src: img('work-3.jpg'), title: 'Оформлення бороди', detail: '30 хв', alt: 'Майстер підрівнює бороду ножицями' },
  { src: img('work-4.jpg'), title: 'Кроп з фейдом', detail: '45 хв', alt: 'Короткий кроп з плавним переходом на скронях' },
  { src: img('work-5.jpg'), title: 'Дитяча стрижка', detail: '40 хв', alt: 'Хлопчик після стрижки в кріслі барбера' },
  { src: img('work-6.jpg'), title: 'Класика з проділом', detail: '45 хв', alt: 'Класична стрижка з проділом і короткими боками' },
  { src: img('work-7.jpg'), title: 'Тейпер', detail: '40 хв', alt: 'Майстер робить перехід машинкою на потилиці' },
  { src: img('work-8.jpg'), title: 'Фейд машинкою', detail: '50 хв', alt: 'Фейд машинкою в процесі, вид ззаду' },
]

export interface Service {
  id: string
  name: string
  note?: string
  minutes: number
  price: number
}

export const services: Service[] = [
  { id: 'cut', name: 'Чоловіча стрижка', note: 'Ножиці й машинка, миття голови, укладка', minutes: 45, price: 450 },
  { id: 'fade', name: 'Фейд', note: 'Плавний перехід від шкіри або від нуля', minutes: 50, price: 500 },
  { id: 'combo', name: 'Стрижка і борода', note: 'Повний догляд за один візит', minutes: 75, price: 720 },
  { id: 'beard', name: 'Оформлення бороди', note: 'Форма, контур, гарячий рушник', minutes: 30, price: 320 },
  { id: 'kids', name: 'Дитяча стрижка', note: 'Для дітей від 4 до 12 років', minutes: 40, price: 380 },
  { id: 'buzz', name: 'Стрижка машинкою', note: 'Одна насадка по всій голові', minutes: 25, price: 290 },
]

export interface Review {
  text: string
  name: string
  meta: string
}

export const reviews: Review[] = [
  {
    text: 'Ходжу до Остапа вже рік. Він пам’ятає, як я стрижусь, тому фото з телефона більше не показую.',
    name: 'Денис Ковальчук',
    meta: 'Фейд, раз на три тижні',
  },
  {
    text: 'Записав сина на суботу ввечері прямо з сайту. Малий спокійно відсидів сорок хвилин, вийшло акуратно.',
    name: 'Ігор Савчук',
    meta: 'Дитяча стрижка',
  },
  {
    text: 'Борода роками росла як хотіла. Після першого візиту форма трималась майже місяць.',
    name: 'Андрій Ткач',
    meta: 'Оформлення бороди',
  },
]

export interface Faq {
  q: string
  a: string
}

export const faq: Faq[] = [
  { q: 'Як перенести або скасувати запис?', a: 'Напишіть Остапу в Telegram хоча б за 3 години до візиту. Він перенесе вас на інший вільний час.' },
  { q: 'Чи доведеться чекати в черзі?', a: 'Ні. Між клієнтами є 10 хвилин запасу, тому ви сідаєте в крісло у свій час.' },
  { q: 'Як можна оплатити?', a: 'Карткою через термінал, готівкою або переказом на картку після стрижки.' },
  { q: 'З якого віку стрижете дітей?', a: 'З 4 років. Для дітей до 12 років діє окрема ціна, 380 грн.' },
  { q: 'Що взяти з собою?', a: 'Нічого. Якщо хочете конкретну стрижку, покажіть фото, і Остап скаже, чи підійде вона до вашого волосся.' },
  { q: 'Де залишити машину?', a: 'Біля входу є безкоштовна міська парковка на 6 місць. У суботу краще приїхати на 5 хвилин раніше.' },
]

export const hours = [
  { days: 'З вівторка по п’ятницю', time: 'з 10:00 до 20:00' },
  { days: 'Субота', time: 'з 09:00 до 18:00' },
  { days: 'Неділя', time: 'з 10:00 до 16:00' },
  { days: 'Понеділок', time: 'вихідний' },
]

export const sections = [
  { id: 'works', label: 'Роботи' },
  { id: 'prices', label: 'Ціни' },
  { id: 'booking', label: 'Запис' },
  { id: 'contacts', label: 'Контакти' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const uah = (n: number): string => `${n} грн`
