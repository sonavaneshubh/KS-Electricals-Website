import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Factory, Quote, ShieldCheck, Users } from 'lucide-react'
import { clientsData } from '../../config/content'

export function OurClients() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-4 sm:gap-5 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> Our Clients
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4 leading-tight">
              Trusted Across Industrial &amp; Commercial Projects
            </h2>
          </div>
          <p className="text-secondaryText text-sm sm:text-base max-w-2xl leading-relaxed">
            Long-term relationships built on dependable execution, coordination and clear communication.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          <div className="p-6 sm:p-7 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] card-hover text-center flex flex-col items-center">
            <span className="w-12 h-12 rounded-lg bg-[#E7D8C5] text-roseGold flex items-center justify-center mb-4">
              <Factory className="w-6 h-6" strokeWidth={1.6} />
            </span>
            <h3 className="font-display text-xl font-bold text-mainText mb-2">Industrial Clients</h3>
            {clientsData.industrial.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-secondaryText text-left">
                {clientsData.industrial.map((name) => (
                  <li key={name} className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-roseGold" /> {name}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-secondaryText leading-relaxed max-w-sm">
                Industrial client names will be listed here after written permission is received.
              </p>
            )}
          </div>
          <div className="p-6 sm:p-7 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] card-hover text-center flex flex-col items-center">
            <span className="w-12 h-12 rounded-lg bg-[#D3E5E1] text-roseGold flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6" strokeWidth={1.6} />
            </span>
            <h3 className="font-display text-xl font-bold text-mainText mb-2">Commercial Clients</h3>
            {clientsData.commercial.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm text-secondaryText text-left">
                {clientsData.commercial.map((name) => (
                  <li key={name} className="flex items-center gap-2.5"><span className="w-1.5 h-1.5 rounded-full bg-roseGold" /> {name}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-secondaryText leading-relaxed max-w-sm">
                Commercial client names will be listed here after written permission is received.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-card border border-[rgba(184,107,54,0.22)] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left max-w-4xl mx-auto">
          <ShieldCheck className="w-5 h-5 text-roseGold shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-secondaryText leading-relaxed">
            Client names, logos, site photographs and feedback are published only with prior permission. We never publish customer personal details, bills, meter numbers, PAN, Aadhaar or signatures.
          </p>
        </div>

        {(clientsData.logos.length > 0 || clientsData.testimonials.length > 0) && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {clientsData.logos.length > 0 && (
              <div className="p-6 rounded-lg bg-card border border-[rgba(184,107,54,0.18)]">
                <h3 className="font-display text-xl font-bold text-mainText mb-4">Client Logos</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {clientsData.logos.map((logo) => (
                    <div key={logo.name} className="p-4 flex items-center justify-center min-h-[90px] bg-background rounded-sm">
                      <img src={logo.src} alt={logo.name} className="max-h-12 max-w-full object-contain" />
                    </div>
                  ))}
                </div>
              </div>
            )}
            {clientsData.testimonials.length > 0 && (
              <div className="p-6 rounded-lg bg-card border border-[rgba(184,107,54,0.18)]">
                <h3 className="font-display text-xl font-bold text-mainText mb-4">Customer Testimonials</h3>
                <div className="space-y-4">
                  {clientsData.testimonials.map((item) => (
                    <div key={`${item.name}-${item.company}`}>
                      <Quote className="w-5 h-5 text-roseGold/60 mb-2" />
                      <p className="text-sm text-secondaryText leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                      <p className="text-sm font-semibold text-mainText mt-2">{item.name}</p>
                      <p className="text-xs text-roseGold">{item.company}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {clientsData.logos.length === 0 && clientsData.testimonials.length === 0 && (
          <div className="mt-6 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] p-6 sm:p-8 text-center">
            <Users className="w-7 h-7 text-roseGold mx-auto mb-3" strokeWidth={1.5} />
            <p className="text-sm text-secondaryText max-w-xl mx-auto leading-relaxed">
              Approved client logos and genuine customer feedback will be published here with written consent.
            </p>
          </div>
        )}

        <div className="text-center mt-8 sm:mt-10">
          <Link to="/contact" className="btn-outline">
            Discuss Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
