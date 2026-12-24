import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { companyConfig, whatsappLink } from '../config/company'
import { servicesData } from '../config/services'
import { useLanguage } from '../config/i18n'
import { BrandLogo } from '../ui/brand-logo'
import { WhatsAppIcon } from '../ui/whatsapp-icon'

const currentYear = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-deep border-t border-lightGold/30 text-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 pb-24 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link to="/" aria-label={companyConfig.name}>
              <BrandLogo imageClassName="h-16 sm:h-20" darkSurface />
            </Link>
            <p className="text-sm text-cream/70 leading-relaxed mt-5">
              {companyConfig.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-lightGold/12 border border-lightGold/25 text-lightGold text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-lightGold animate-glow-pulse" />
              {companyConfig.tagline}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {[
                { to: '/', key: 'nav.home' },
                { to: '/about', key: 'nav.about' },
                { to: '/services', key: 'nav.services' },
                { to: '/projects', key: 'nav.projects' },
                { to: '/gallery', key: 'nav.gallery' },
                { to: '/contact', key: 'nav.contact' },
                { to: '/privacy', key: 'footer.privacy' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex items-center gap-1 hover:text-lightGold transition-colors">
                    {t(item.key as Parameters<typeof t>[0])} <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">{t('footer.services')}</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-lightGold transition-colors">
                    {service.code}. {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-cream mb-5">{t('footer.contact')}</h4>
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
                <MapPin className="w-4 h-4 text-lightGold shrink-0 mt-0.5" /> {companyConfig.serviceArea}
              </li>
              {companyConfig.mapsUrl && (
                <li>
                  <a href={companyConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-lightGold hover:text-cream transition-colors text-xs">
                    View office on Google Maps →
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-lightGold/20 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-cream/55 text-center sm:text-left">
          <p>&copy; {currentYear} {companyConfig.name}. All rights reserved.</p>
          <p>
            <Link to="/privacy" className="hover:text-lightGold transition-colors">{t('footer.privacy')}</Link>
            {' · '}
            {t('footer.disclaimer')}
          </p>
        </div>
      </div>
    </footer>
  )
}
