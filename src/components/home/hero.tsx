import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Sun, Zap, Sparkles } from 'lucide-react'
import { companyConfig } from '../../config/company'

const highlights = [
  { icon: Zap, label: 'HT/LT Electrical Works' },
  { icon: Sun, label: 'Solar EPC Solutions' },
  { icon: ShieldCheck, label: 'Liaisoning Coordination' },
]

export function Hero() {
  return (
    <section className="relative min-h-[600px] sm:min-h-[640px] lg:min-h-[760px] flex items-center overflow-hidden bg-deep pt-20 lg:pt-[88px] pb-16 sm:pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C2B3A]/95 via-[#1C2B3A]/80 to-[#1C2B3A]/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C2B3A] via-transparent to-[#1C2B3A]/45" aria-hidden="true" />
      <div className="absolute -top-24 right-[-8%] w-[420px] h-[420px] rounded-full bg-roseGold/20 blur-3xl animate-glow-pulse" aria-hidden="true" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-lightGold to-transparent opacity-80" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
        <div className="max-w-3xl text-cream">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-lightGold/40 bg-[#1C2B3A]/60 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-lightGold shrink-0" />
            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-cream font-semibold leading-snug">
              Electrical Engineering · Solar EPC · HT/LT Liaisoning
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-display text-[2rem] leading-[1.14] sm:text-5xl lg:text-6xl xl:text-7xl sm:leading-[1.08] font-bold tracking-tight text-cream mt-5 sm:mt-6"
          >
            POWERING PROGRESS THROUGH{' '}
            <span className="text-lightGold">ELECTRICAL EXCELLENCE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="mt-5 sm:mt-6 text-sm sm:text-lg text-cream/80 leading-relaxed max-w-2xl"
          >
            {companyConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Link to="/contact" className="btn-primary">
              Get a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="btn-outline btn-outline-light">
              Explore Our Services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-9 sm:mt-12 pt-6 sm:pt-8 border-t border-lightGold/25 grid grid-cols-1 sm:flex sm:flex-wrap gap-3 sm:gap-x-8 sm:gap-y-4"
          >
            {highlights.map((item) => (
              <div key={item.label} className="inline-flex items-center gap-2.5 text-cream/85 text-xs sm:text-sm font-medium">
                <span className="w-7 h-7 rounded-full bg-lightGold/15 border border-lightGold/35 text-lightGold flex items-center justify-center shrink-0">
                  <item.icon className="w-3.5 h-3.5" />
                </span>
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
