import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Sun, Zap, Sparkles } from 'lucide-react'
import { companyConfig } from '../../config/company'

const headlinePhrase = 'ELECTRICAL & SOLAR ENGINEERING SOLUTIONS.'

const highlights = [
  { icon: Zap, label: 'Electrical Engineering', mobileLabel: 'Electrical' },
  { icon: Sun, label: 'Solar EPC Solutions', mobileLabel: 'Solar EPC' },
  { icon: ShieldCheck, label: 'MSEDCL Liaisoning', mobileLabel: 'Liaisoning' },
]

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 639px)').matches)
  const [typedPhrase, setTypedPhrase] = useState('')

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)')
    const updateIsMobile = () => setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', updateIsMobile)
    return () => mediaQuery.removeEventListener('change', updateIsMobile)
  }, [])

  useEffect(() => {
    if (!isMobile || prefersReducedMotion) {
      setTypedPhrase(headlinePhrase)
      return
    }

    let characterIndex = 0
    let timeoutId: number
    setTypedPhrase('')
    const typeNextCharacter = () => {
      characterIndex += 1
      setTypedPhrase(headlinePhrase.slice(0, characterIndex))
      if (characterIndex < headlinePhrase.length) {
        timeoutId = window.setTimeout(typeNextCharacter, 42)
      }
    }

    timeoutId = window.setTimeout(typeNextCharacter, 250)
    return () => window.clearTimeout(timeoutId)
  }, [isMobile, prefersReducedMotion])

  return (
    <section className="relative min-h-[100svh] lg:min-h-screen flex items-center overflow-hidden bg-deep pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pt-24 lg:pt-20 pb-4 sm:pb-10 lg:pb-8">
      <div
        className="absolute inset-0 bg-cover bg-[center_62%] scale-105 sm:bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#1C2B3A]/65 sm:bg-gradient-to-r sm:from-[#1C2B3A]/95 sm:via-[#1C2B3A]/80 sm:to-[#1C2B3A]/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B3A]/45 via-transparent to-[#1C2B3A]/75 sm:bg-gradient-to-t sm:from-[#1C2B3A] sm:via-transparent sm:to-[#1C2B3A]/45" aria-hidden="true" />
      <div className="absolute -top-24 right-[-8%] w-[420px] h-[420px] rounded-full bg-roseGold/20 blur-3xl animate-glow-pulse" aria-hidden="true" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-lightGold to-transparent opacity-80" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-8 lg:py-6 w-full flex flex-col items-center justify-center gap-3.5 sm:gap-6 lg:gap-5 text-center text-cream">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-lightGold/40 bg-[#1C2B3A]/60 backdrop-blur-sm"
        >
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-lightGold shrink-0" />
          <span className="sm:hidden text-[10px] uppercase tracking-[0.14em] text-cream font-semibold leading-snug">
            Trusted &bull; Safe &bull; Reliable
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-cream font-semibold leading-snug">
            {companyConfig.name} &bull; {companyConfig.serviceArea}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          aria-label={`${companyConfig.tagline} ${headlinePhrase}`}
          className="font-display text-[clamp(1.65rem,7.5vw,2.2rem)] leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl sm:leading-[1.06] font-bold tracking-tight text-cream max-w-4xl"
        >
          <span className="block" aria-hidden="true">{companyConfig.tagline} </span>
          <span className="block text-[#D9A178] sm:text-lightGold" aria-hidden="true">
            {typedPhrase}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mx-auto text-[0.9rem] sm:text-lg text-cream/85 leading-relaxed max-w-[22rem] sm:max-w-2xl"
        >
          {companyConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="sm:hidden w-full max-w-xs mt-5 flex flex-col gap-2.5"
        >
          <Link
            to="/contact"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-lightGold bg-gradient-to-r from-[#D99A61] to-[#E7BC86] px-7 py-3 text-sm font-bold text-deep shadow-[0_10px_28px_-10px_rgba(217,154,97,0.8)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            Get a Quote <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/services"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-lightGold/80 bg-deep/70 backdrop-blur-sm px-7 py-3 text-sm font-semibold text-cream shadow-[0_8px_24px_-12px_rgba(28,43,58,0.9)] transition-colors duration-300 hover:bg-lightGold/20 hover:border-lightGold"
          >
            Explore Services
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="w-full mt-0 sm:mt-4 lg:mt-6 pt-2.5 sm:pt-6 lg:pt-7 border-t border-lightGold/25"
        >
          <div className="flex sm:hidden flex-wrap items-center justify-center gap-2">
            {highlights.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5 rounded-full border border-lightGold/20 bg-[#1C2B3A]/40 px-3 py-1.5 text-[11px] font-medium text-cream/85">
                <item.icon className="w-3.5 h-3.5 text-lightGold shrink-0" />
                {item.mobileLabel}
              </span>
            ))}
          </div>

          <div className="hidden sm:grid grid-cols-3 gap-5 lg:gap-6">
            {highlights.map((item) => (
              <div key={item.label} className="min-w-0 flex flex-col items-center justify-center gap-2 rounded-lg border border-lightGold/20 bg-[#1C2B3A]/35 px-4 py-4 text-center text-cream/90">
                <span className="w-10 h-10 rounded-full bg-lightGold/15 border border-lightGold/35 text-lightGold flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4" />
                </span>
                <span className="text-[0.95rem] font-semibold text-cream">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
