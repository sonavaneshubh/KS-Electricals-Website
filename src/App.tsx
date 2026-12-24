import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navigation } from './components/navigation/Navigation'
import { Footer } from './components/footer'
import { FloatingWhatsApp } from './ui/floating-whatsapp'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section'))
    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    const timer = window.setTimeout(() => {
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < window.innerHeight) s.classList.add('is-visible')
      })
    }, 120)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [pathname])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
