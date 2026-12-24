import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { companyConfig, whatsappLink } from '../config/company'
import { WhatsAppIcon } from '../ui/whatsapp-icon'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-deep border-t border-lightGold/30 text-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link to="/" className="flex items-center gap-3 group">
              <span className="w-11 h-11 rounded-md border border-lightGold/45 bg-deepSoft flex items-center justify-center font-brand text-xl font-bold italic text-lightGold shadow-sm group-hover:-translate-y-0.5 transition-transform">
                KS
              </span>
              <span className="leading-tight">
                <span className="block font-brand text-lg font-bold text-cream">KS Electrical</span>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-lightGold font-semibold">&amp; Liaisoning Solution</span>
              </span>
            </Link>
            <p className="text-sm text-cream/70 leading-relaxed mt-5">
              {companyConfig.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-lightGold/12 border border-lightGold/25 text-lightGold text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-lightGold animate-glow-pulse" />
              Electrical · Solar · Liaisoning
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Services' },
                { to: '/projects', label: 'Projects' },
                { to: '/liaisoning', label: 'Liaisoning' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy', label: 'Privacy Policy' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex items-center gap-1 hover:text-lightGold transition-colors">
                    {item.label} <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">Services</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><Link to="/services/electrical-services" className="hover:text-lightGold transition-colors">Electrical Services</Link></li>
              <li><Link to="/services/solar-epc" className="hover:text-lightGold transition-colors">Solar EPC Services</Link></li>
              <li><Link to="/services/ht-lt-liaisoning" className="hover:text-lightGold transition-colors">HT/LT Liaisoning</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">Contact</h4>
            <ul className="space-y-3.5 text-sm text-cream/70">
              <li>
                <a href={`tel:${companyConfig.phoneRaw}`} className="flex items-start gap-2.5 hover:text-lightGold transition-colors">
                  <Phone className="w-4 h-4 text-lightGold shrink-0 mt-0.5" /> {companyConfig.phone}
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-lightGold transition-colors">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${companyConfig.email}`} className="flex items-start gap-2.5 hover:text-lightGold transition-colors break-all">
                  <Mail className="w-4 h-4 text-lightGold shrink-0 mt-0.5" /> {companyConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-lightGold shrink-0 mt-0.5" /> {companyConfig.address}
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-lightGold shrink-0 mt-0.5" /> {companyConfig.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-lightGold/20 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-cream/55">
          <p>&copy; {currentYear} {companyConfig.name}. All rights reserved.</p>
          <p>
            <Link to="/privacy" className="hover:text-lightGold transition-colors">Privacy Policy</Link>
            {' · '}
            Statutory approvals subject to the relevant authority.
          </p>
        </div>
      </div>
    </footer>
  )
}
