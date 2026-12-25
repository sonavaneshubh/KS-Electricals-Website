import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Factory, Quote, ShieldCheck, Users } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { clientsData } from '../config/content'
import { useLanguage } from '../config/i18n'
import { usePageMeta } from '../lib/seo'

export function ClientsPage() {
  const { t } = useLanguage()
  usePageMeta(
    'Our Clients',
    'Industrial and commercial clients, client logos and customer feedback of KS Electrical & Liaisoning Solution Nashik, published with client permission.'
  )

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.25)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: t('nav.clients') }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">{t('nav.clients')}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            Our Clients
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Industrial and commercial relationships built on dependable execution, coordination and clear communication.
          </p>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.25)] p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-roseGold shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-semibold text-mainText">Client Privacy &amp; Permission</h2>
              <p className="text-sm text-secondaryText leading-relaxed mt-2">
                Client company names, logos, site photographs and feedback are published only with the client&apos;s prior permission. We never publish customer personal details, bills, meter numbers, PAN, Aadhaar, signatures or other sensitive documents.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-7 sm:p-9 rounded-sm bg-card border border-[rgba(184,107,54,0.2)]">
              <span className="w-12 h-12 rounded-sm bg-[#E7D8C5] border border-[rgba(184,107,54,0.25)] text-roseGold flex items-center justify-center mb-5">
                <Factory className="w-6 h-6" strokeWidth={1.6} />
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-mainText">Industrial Clients</h2>
              {clientsData.industrial.length > 0 ? (
                <ul className="mt-5 space-y-2.5 text-sm text-secondaryText">
                  {clientsData.industrial.map((name) => (
                    <li key={name} className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-roseGold" /> {name}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-secondaryText leading-relaxed mt-4">
                  Industrial client names will be listed here after written permission is received.
                </p>
              )}
            </div>
            <div className="p-7 sm:p-9 rounded-sm bg-card border border-[rgba(184,107,54,0.2)]">
              <span className="w-12 h-12 rounded-sm bg-[#E7D8C5] border border-[rgba(184,107,54,0.25)] text-roseGold flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6" strokeWidth={1.6} />
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-mainText">Commercial Clients</h2>
              {clientsData.commercial.length > 0 ? (
                <ul className="mt-5 space-y-2.5 text-sm text-secondaryText">
                  {clientsData.commercial.map((name) => (
                    <li key={name} className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-roseGold" /> {name}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-secondaryText leading-relaxed mt-4">
                  Commercial client names will be listed here after written permission is received.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> With Permission
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Client Logos</h2>
          </div>
          {clientsData.logos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {clientsData.logos.map((logo) => (
                <div key={logo.name} className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.2)] flex items-center justify-center min-h-[120px]">
                  <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" className="max-h-16 max-w-full object-contain" />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.2)] p-8 sm:p-12 text-center">
              <Users className="w-8 h-8 text-roseGold/70 mx-auto mb-4" strokeWidth={1.5} />
              <p className="text-sm text-secondaryText max-w-xl mx-auto leading-relaxed">
                Client logos are displayed only with written authorisation. Approved logos will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Customer Testimonials</h2>
          </div>
          {clientsData.testimonials.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {clientsData.testimonials.map((item) => (
                <div key={`${item.name}-${item.company}`} className="p-7 rounded-sm bg-card border border-[rgba(184,107,54,0.2)]">
                  <Quote className="w-7 h-7 text-roseGold/60 mb-4" />
                  <p className="text-sm text-secondaryText leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                  <p className="font-semibold text-mainText mt-5">{item.name}</p>
                  <p className="text-xs text-roseGold mt-1">{item.company}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.2)] p-8 sm:p-12 text-center">
              <p className="text-sm text-secondaryText max-w-xl mx-auto leading-relaxed">
                Genuine customer feedback will be published here with the customer&apos;s consent.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 border-t border-[rgba(184,107,54,0.25)] page-header-warm">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-mainText">Become Our Next Client</h2>
          <p className="text-secondaryText mt-3 leading-relaxed">
            Discuss your electrical, solar EPC or liaisoning requirement with our team in Nashik.
          </p>
          <Link to="/contact" className="btn-primary mt-7">
            {t('common.getAQuote')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
