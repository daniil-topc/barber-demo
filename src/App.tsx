import { useEffect, useState } from 'react'
import { Booking } from './components/Booking'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Prices } from './components/Prices'
import { Contacts, DemoBar, Faq, Footer, Reviews } from './components/Sections'
import { Tagline } from './components/Tagline'
import { Works } from './components/Works'
import { services } from './data'
import { useTheme } from './hooks'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [serviceId, setServiceId] = useState(services[0].id)

  // Links like /barber-demo/#booking arrive before React renders the target, so scroll once mounted.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])

  const pickService = (id: string) => {
    setServiceId(id)
    document.getElementById('booking')?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <a href="#main" className="focus-ring button-sm sr-only z-50 rounded-full bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Перейти до змісту
      </a>
      <DemoBar />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Works />
        <Tagline />
        <Prices onPick={pickService} />
        <Booking serviceId={serviceId} onServiceChange={setServiceId} />
        <Reviews />
        <Faq />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}
