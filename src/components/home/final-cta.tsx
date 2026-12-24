import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone, Sparkles } from 'lucide-react'
import { companyConfig, whatsappLink } from '../../config/company'
import { WhatsAppIcon } from '../../ui/whatsapp-icon'

export function FinalCTA() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 bg-gradient-to-br from-[#2A3D4F] via-[#1C2B3A] to-[#4A3528] overflow-hidden border-t border-lightGold/30 text-cream">
      <div className="absolute inset-0 hero-glow opacity-70" aria-hidden="true" />
      <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-lightGold/20 blur-3xl animate-glow-pulse" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-accentTeal/15 blur-3xl" aria-hidden="true" />
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-lightGold font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Start a Conversation
        </span>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-cream mt-4 leading-tight">
          Let&apos;s Power Your Next Project.
        </h2>
        <p className="text-cream/75 text-base sm:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
          Share your electrical, solar or liaisoning requirement with our team and get a considered, professional response.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-primary">
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
          <a href={`tel:${companyConfig.phoneRaw}`} className="btn-outline btn-outline-light">
            <Phone className="w-4 h-4 text-lightGold" /> Call {companyConfig.phone}
          </a>
          <Link to="/contact" className="btn-outline btn-outline-light">
            <Mail className="w-4 h-4 text-lightGold" /> Contact Us
          </Link>
        </div>
        <div className="mt-6">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp btn-sm"
          >
            <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp ({companyConfig.phone})
          </a>
        </div>
      </div>
    </section>
  )
}
