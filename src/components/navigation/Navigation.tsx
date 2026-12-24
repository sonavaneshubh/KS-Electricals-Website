import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { companyConfig, whatsappLink } from '../../config/company'
import { servicesData } from '../../config/services'
import { WhatsAppIcon } from '../../ui/whatsapp-icon'
import { cn } from '../../lib/utils'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/liaisoning', label: 'Liaisoning' },
  { to: '/contact', label: 'Contact' },
]

export function Navigation() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
          if ((e.target as HTMLElement).closest('a')) {
            setServicesOpen(false)
          }
        }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
          scrolled || mobileOpen
            ? 'bg-card/95 backdrop-blur-md border-[rgba(184,107,54,0.28)] shadow-sm'
            : 'bg-card/80 backdrop-blur-sm border-[rgba(184,107,54,0.16)]'
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-20 lg:h-24 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <span className="w-10 h-10 rounded-md border border-roseGold/40 bg-[#E7D8C5] flex items-center justify-center font-display text-lg font-bold text-roseGold shadow-sm">
              KS
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-bold text-mainText tracking-wide">
                {companyConfig.shortName}
              </span>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-roseGold font-semibold">
                &amp; Liaisoning Solution
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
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
                      'inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-sm transition-colors',
                      isActive('/services') ? 'text-roseGold bg-roseGold/10' : 'text-secondaryText hover:text-mainText hover:bg-background-secondary'
                    )}
                    aria-expanded={servicesOpen}
                  >
                    Services <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-300', servicesOpen && 'rotate-180')} />
                  </Link>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 w-64 origin-top"
                      >
                        <div className="rounded-md bg-card border border-[rgba(184,107,54,0.28)] shadow-xl shadow-[#15273B]/10 p-2">
                          {servicesData.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/services/${service.slug}`}
                              className="block px-3.5 py-2.5 rounded-sm text-sm text-secondaryText hover:text-roseGold hover:bg-[#E7D8C5] transition-colors"
                            >
                              {service.title}
                            </Link>
                          ))}
                          <Link
                            to="/services"
                            className="block px-3.5 py-2.5 mt-1 border-t border-[rgba(184,107,54,0.18)] text-xs font-semibold text-roseGold hover:text-lightGold transition-colors"
                          >
                            View All Services →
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
                    'px-3.5 py-2 text-sm font-medium rounded-sm transition-colors',
                    isActive(link.to) ? 'text-roseGold bg-roseGold/10' : 'text-secondaryText hover:text-mainText hover:bg-background-secondary'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex flex-col items-end gap-2 shrink-0">
            <div className="flex items-center gap-3 text-[11px] font-medium text-secondaryText">
              <a
                href={`tel:${companyConfig.phoneRaw}`}
                aria-label={`Call ${companyConfig.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-roseGold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-roseGold" />
                <span className="hidden xl:inline">{companyConfig.phone}</span>
              </a>
              <span className="w-px h-3 bg-roseGold/30" aria-hidden="true" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp us"
                className="inline-flex items-center gap-1.5 hover:text-roseGold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>
              <span className="w-px h-3 bg-roseGold/30" aria-hidden="true" />
              <a
                href={`mailto:${companyConfig.email}`}
                aria-label={`Email ${companyConfig.email}`}
                className="inline-flex items-center gap-1.5 hover:text-roseGold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-roseGold" />
                <span className="hidden xl:inline">{companyConfig.email}</span>
              </a>
            </div>
            <Link to="/contact" className="btn-primary btn-sm">
              Get a Quote <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-sm text-mainText hover:text-roseGold hover:bg-background-secondary transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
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
              className="fixed inset-y-0 right-0 z-50 w-[min(22rem,88vw)] bg-card border-l border-[rgba(184,107,54,0.25)] shadow-2xl lg:hidden flex flex-col"
              aria-label="Mobile navigation"
            >
              <div className="h-20 px-5 flex items-center justify-between border-b border-[rgba(184,107,54,0.2)] shrink-0">
                <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-md border border-roseGold/40 bg-[#E7D8C5] flex items-center justify-center font-display text-lg font-bold text-roseGold">
                    KS
                  </span>
                  <span className="leading-tight">
                    <span className="block font-display text-base font-bold text-mainText">{companyConfig.shortName}</span>
                    <span className="block text-[9px] uppercase tracking-[0.18em] text-roseGold font-semibold">&amp; Liaisoning Solution</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-sm text-mainText hover:text-roseGold hover:bg-background-secondary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
                {navLinks.map((link) =>
                  link.to === '/services' ? (
                    <div key={link.to}>
                      <div className="flex items-center">
                        <Link
                          to="/services"
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex-1 px-3 py-3 rounded-sm text-base font-medium transition-colors',
                            isActive(link.to) ? 'text-roseGold bg-roseGold/10' : 'text-mainText hover:text-roseGold hover:bg-background-secondary'
                          )}
                        >
                          Services
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle services dropdown"
                          className="p-2.5 ml-1 rounded-sm text-roseGold hover:bg-background-secondary transition-colors"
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
                              {servicesData.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={`/services/${service.slug}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="px-3 py-2.5 rounded-sm text-sm text-secondaryText hover:text-roseGold hover:bg-background-secondary transition-colors"
                                >
                                  {service.title}
                                </Link>
                              ))}
                              <Link
                                to="/services"
                                onClick={() => setMobileOpen(false)}
                                className="px-3 py-2 text-xs font-semibold text-roseGold hover:text-lightGold transition-colors"
                              >
                                View All Services →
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
                        'px-3 py-3 rounded-sm text-base font-medium transition-colors',
                        isActive(link.to) ? 'text-roseGold bg-roseGold/10' : 'text-mainText hover:text-roseGold hover:bg-background-secondary'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}

                <div className="mt-5 pt-5 border-t border-[rgba(184,107,54,0.2)] flex flex-col gap-4">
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
                  <Link to="/contact" onClick={() => setMobileOpen(false)} className="btn-primary btn-block">
                    Get a Quote <ArrowRight className="w-4 h-4" />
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
