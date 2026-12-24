import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { getServiceBySlug, servicesData } from '../config/services'
import { whatsappLink } from '../config/company'
import { WhatsAppIcon } from '../ui/whatsapp-icon'
import { cn } from '../lib/utils'
import { NotFoundPage } from './NotFound'
import { usePageMeta } from '../lib/seo'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug ?? '')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  usePageMeta(service ? `${service.code}. ${service.title} | KS Electrical Nashik` : 'Service | KS Electrical Nashik', service?.shortDescription ?? '')

  if (!service) return <NotFoundPage />

  const related = servicesData.filter((s) => s.slug !== service.slug)

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Services', to: '/services' }, { label: service.title }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Service Category {service.code}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            {service.code}. {service.title}
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            {service.shortDescription}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="btn-primary">
              Get a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={whatsappLink(service.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="w-4 h-4" /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-16">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Overview</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Service Introduction</h2>
              <p className="text-secondaryText leading-relaxed mt-4">{service.intro}</p>
              {service.note && (
                <p className="mt-6 text-xs text-lightGold/90 leading-relaxed border-l-2 border-roseGold pl-4 bg-roseGold/5 py-3 pr-4">
                  {service.note}
                </p>
              )}
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">What We Cover</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Scope of Services</h2>
              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {service.scope.map((item) => (
                  <div key={item} className="flex items-start gap-3 p-4 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                    <Check className="w-4 h-4 text-roseGold shrink-0 mt-0.5" />
                    <span className="text-sm text-mainText">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Why It Matters</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Benefits</h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-secondaryText text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-roseGold mt-2 shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Workflow</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Work Process</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                {service.process.map((step, i) => (
                  <div key={step.title} className="p-5 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                    <span className="text-xs font-semibold text-roseGold/80 tracking-widest">0{i + 1}</span>
                    <h3 className="font-display text-lg font-semibold text-mainText mt-1">{step.title}</h3>
                    <p className="text-sm text-secondaryText mt-2 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Clarifications</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Frequently Asked Questions</h2>
              <div className="space-y-3 mt-6">
                {service.faqs.map((faq, i) => (
                  <div key={faq.question} className="rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 text-sm font-medium text-mainText hover:text-roseGold transition-colors"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                    >
                      {faq.question}
                      <ChevronDown className={cn('w-4 h-4 text-roseGold shrink-0 transition-transform', openFaq === i && 'rotate-180')} />
                    </button>
                    {openFaq === i && (
                      <p className="px-5 pb-4 text-sm text-secondaryText leading-relaxed">{faq.answer}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.25)] sticky top-28">
              <h3 className="font-display text-xl font-semibold text-mainText">Enquire About This Service</h3>
              <p className="text-sm text-secondaryText mt-3 leading-relaxed">
                Share your project location, requirement and capacity for a tailored response.
              </p>
              <Link to="/contact" className="btn-primary btn-block mt-6">
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={whatsappLink(service.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-block mt-3">
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>

              <div className="mt-8 pt-6 border-t border-[rgba(184,107,54,0.18)]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-roseGold mb-3">Related Services</p>
                <div className="flex flex-col gap-2">
                  {related.map((r) => (
                    <Link key={r.slug} to={`/services/${r.slug}`} className="text-sm text-secondaryText hover:text-roseGold transition-colors">
                      {r.code}. {r.title} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
