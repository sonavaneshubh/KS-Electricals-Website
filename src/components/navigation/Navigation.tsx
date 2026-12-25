import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown, ClipboardList, Factory, FileText, Mail, Menu, Phone, Sun, X, Zap } from 'lucide-react'
import { companyConfig, whatsappLink } from '../../config/company'
import { servicesData, type ServiceIcon } from '../../config/services'
import { useLanguage } from '../../config/i18n'
import { BrandLogo } from '../../ui/brand-logo'
import { WhatsAppIcon } from '../../ui/whatsapp-icon'
import { cn } from '../../lib/utils'

const navLinks = [
  { to: '/', label: 'nav.home' },
  { to: '/about', label: 'nav.about' },
  { to: '/services', label: 'nav.services' },
  { to: '/projects', label: 'nav.projects' },
  { to: '/gallery', label: 'nav.gallery' },
  { to: '/contact', label: 'nav.contact' },
] as const

const serviceIcons: Record<ServiceIcon, typeof Zap> = {
  zap: Zap,
  sun: Sun,
  file: FileText,
  clipboard: ClipboardList,
  factory: Factory,
}

export function Navigation() {
  const { pathname } = useLocation()
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [headerVisible, setHeaderVisible] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const previousScrollY = useRef(window.scrollY)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDelta = currentScrollY - previousScrollY.current

      setScrolled(currentScrollY > 24)
      if (mobileOpen || currentScrollY <= 24 || scrollDelta < 0) {
        setHeaderVisible(true)
      } else if (scrollDelta > 0 && currentScrollY > 80) {
        setHeaderVisible(false)
      }
      previousScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)

  return (
    <>
      <header
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setServicesOpen(false)
        }}
        className={cn(
          'fixed top-2.5 left-3 right-3 z-50 overflow-hidden rounded-full border shadow-[0_8px_28px_-12px_rgba(28,43,58,0.45)] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out lg:top-0 lg:left-0 lg:right-0 lg:overflow-visible lg:rounded-none lg:border-x-0 lg:border-t-0 lg:shadow-none lg:duration-500',
          headerVisible || mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-[150%] pointer-events-none opacity-0',
          scrolled || mobileOpen
            ? 'bg-card/95 backdrop-blur-xl border-roseGold/25 shadow-[0_12px_40px_-24px_rgba(28,43,58,0.5)]'
            : 'bg-card/75 backdrop-blur-md border-roseGold/15'
        )}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 lg:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <Link to="/" aria-label={companyConfig.name} className="shrink-0">
            <BrandLogo imageClassName="h-[44px] sm:h-[52px] lg:h-[72px]" />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.to === '/services' ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to="/services"
                    className={cn(
                      'group relative inline-flex items-center gap-1.5 px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-colors duration-300',
                      isActive('/services') ? 'text-roseGold' : 'text-secondaryText hover:text-mainText'
                    )}
                    aria-expanded={servicesOpen}
                  >
                    {t(link.label)}
                    <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-300', servicesOpen && 'rotate-180 text-roseGold')} />
                    <span className={cn('absolute bottom-0.5 left-2 xl:left-3 right-2 xl:right-3 h-[2px] rounded-full bg-roseGold origin-left transition-transform duration-300', isActive('/services') || servicesOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')} />
                  </Link>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.97 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-3 w-80 origin-top"
                      >
                        <div className="rounded-xl bg-card border border-roseGold/25 shadow-2xl shadow-[#1C2B3A]/15 p-2.5 overflow-hidden">
                          <div className="px-3 pt-1.5 pb-2 flex items-center justify-between">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-roseGold font-bold">{t('nav.whatWeDo')}</span>
                            <span className="h-px flex-1 ml-3 bg-roseGold/20" />
                          </div>
                          {servicesData.map((service) => {
                            const Icon = serviceIcons[service.icon]
                            return (
                              <Link
                                key={service.slug}
                                to={`/services/${service.slug}`}
                                className="group/item flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-[#E7D8C5] transition-colors duration-200"
                              >
                                <span className="w-9 h-9 rounded-lg bg-roseGold/10 border border-roseGold/20 text-roseGold flex items-center justify-center shrink-0 group-hover/item:bg-roseGold group-hover/item:text-white transition-colors duration-200">
                                  <Icon className="w-4 h-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-mainText group-hover/item:text-roseGold transition-colors">
                                    {service.code}. {service.title}
                                  </span>
                                  <span className="block text-[11px] text-secondaryText leading-snug mt-0.5 line-clamp-2">
                                    {service.shortDescription}
                                  </span>
                                </span>
                              </Link>
                            )
                          })}
                          <Link
                            to="/services"
                            className="mt-1 flex items-center justify-between px-3 py-2.5 rounded-lg bg-[#E9E4DC] border border-roseGold/15 text-xs font-semibold text-roseGold hover:bg-roseGold hover:text-white transition-colors duration-200"
                          >
                            {t('nav.viewAllServices')} <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                      'group relative px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-semibold rounded-lg transition-colors duration-300',
                      isActive(link.to) ? 'text-roseGold' : 'text-secondaryText hover:text-mainText'
                    )}
                  >
                    {t(link.label)}
                    <span className={cn('absolute bottom-0.5 left-2 xl:left-3 right-2 xl:right-3 h-[2px] rounded-full bg-roseGold origin-left transition-transform duration-300', isActive(link.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')} />
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="px-2.5 py-1.5 rounded-full border border-roseGold/30 text-[11px] font-bold text-roseGold hover:bg-[#E7D8C5] transition-colors"
              aria-label="Switch language between English and Marathi"
              title="English / मराठी"
            >
              {language === 'en' ? 'मराठी' : 'English'}
            </button>
            <Link to="/contact" className="btn-primary btn-sm group rounded-full px-4 xl:px-6 shadow-lg shadow-roseGold/25">
              {t('common.getAQuote')} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            <a
              href={`tel:${companyConfig.phoneRaw}`}
              aria-label={`Call ${companyConfig.phone}`}
              title={`Call ${companyConfig.phone}`}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#1C2B3A] hover:bg-[#E7D8C5] transition-colors"
            >
              <Phone className="w-[18px] h-[18px]" />
            </a>
            <button
              type="button"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#1C2B3A] hover:bg-[#E7D8C5] transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX: progress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-roseGold via-lightGold to-accentTeal"
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-deep/60 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 w-[min(22rem,88vw)] bg-card border-l border-roseGold/25 shadow-2xl lg:hidden flex flex-col overflow-hidden"
              aria-label="Mobile navigation"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-roseGold via-lightGold to-accentTeal" aria-hidden="true" />
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-lightGold/15 blur-3xl pointer-events-none" aria-hidden="true" />

              <div className="relative h-20 px-5 flex items-center justify-between border-b border-[rgba(184,107,54,0.2)] shrink-0">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label={companyConfig.name}>
                  <BrandLogo imageClassName="h-14" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-lg border border-roseGold/20 text-mainText hover:text-roseGold hover:bg-[#E7D8C5] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="relative flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2 px-3 mb-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-roseGold font-bold">{t('nav.navigation')}</span>
                  <div className="inline-flex rounded-sm bg-background-secondary border border-[rgba(184,107,54,0.2)] p-0.5">
                    {(['en', 'mr'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setLanguage(lang)}
                        className={`px-2.5 py-1 rounded-sm text-[11px] font-bold transition-colors ${language === lang ? 'bg-roseGold text-white' : 'text-secondaryText hover:text-roseGold'}`}
                        aria-pressed={language === lang}
                      >
                        {lang === 'en' ? 'English' : 'मराठी'}
                      </button>
                    ))}
                  </div>
                </div>
                {navLinks.map((link) =>
                  link.to === '/services' ? (
                    <div key={link.to}>
                      <div className="flex items-center">
                        <Link
                          to="/services"
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex-1 px-3 py-3 rounded-lg text-base font-semibold transition-colors',
                            isActive(link.to) ? 'text-roseGold bg-roseGold/10' : 'text-mainText hover:text-roseGold hover:bg-background-secondary'
                          )}
                        >
                          {t(link.label)}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle services dropdown"
                          className="p-2.5 ml-1 rounded-lg text-roseGold hover:bg-background-secondary transition-colors"
                        >
                          <ChevronDown className={cn('w-4 h-4 transition-transform duration-300', mobileServicesOpen && 'rotate-180')} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            key="mobile-services-dropdown"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 pl-3 mt-1 mb-2 border-l border-roseGold/35 flex flex-col gap-0.5">
                              {servicesData.map((service) => {
                                const Icon = serviceIcons[service.icon]
                                return (
                                  <Link
                                    key={service.slug}
                                    to={`/services/${service.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-secondaryText hover:text-roseGold hover:bg-background-secondary transition-colors"
                                  >
                                    <Icon className="w-4 h-4 text-roseGold shrink-0" />
                                    {service.code}. {service.title}
                                  </Link>
                                )
                              })}
                              <Link
                                to="/services"
                                onClick={() => setMobileOpen(false)}
                                className="px-3 py-2 text-xs font-semibold text-roseGold hover:text-lightGold transition-colors"
                              >
                                {t('nav.viewAllServices')} →
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'px-3 py-3 rounded-lg text-base font-semibold transition-colors',
                        isActive(link.to) ? 'text-roseGold bg-roseGold/10' : 'text-mainText hover:text-roseGold hover:bg-background-secondary'
                      )}
                    >
                      {t(link.label)}
                    </Link>
                  )
                )}

                <div className="mt-5 pt-5 border-t border-roseGold/20 flex flex-col gap-4">
                  <span className="px-3 text-[10px] uppercase tracking-[0.22em] text-roseGold font-bold">{t('footer.contact')}</span>
                  <div className="flex flex-col gap-3 px-3 text-sm text-secondaryText">
                    <a href={`tel:${companyConfig.phoneRaw}`} className="inline-flex items-center gap-2 hover:text-roseGold transition-colors">
                      <Phone className="w-4 h-4 text-roseGold" /> {companyConfig.phone}
                    </a>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-roseGold transition-colors">
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> WhatsApp
                    </a>
                    <a href={`mailto:${companyConfig.email}`} className="inline-flex items-center gap-2 hover:text-roseGold transition-colors break-all">
                      <Mail className="w-4 h-4 text-roseGold shrink-0" /> {companyConfig.email}
                    </a>
                  </div>
                  <Link to="/contact" onClick={() => setMobileOpen(false)} className="btn-primary btn-block group rounded-full">
                    {t('common.getAQuote')} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
