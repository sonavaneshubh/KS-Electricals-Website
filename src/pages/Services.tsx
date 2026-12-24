import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Sun, FileText, ClipboardList, Factory } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { servicesData, type ServiceIcon } from '../config/services'
import { companyConfig } from '../config/company'
import { usePageMeta } from '../lib/seo'

const icons: Record<ServiceIcon, typeof Zap> = { zap: Zap, sun: Sun, file: FileText, clipboard: ClipboardList, factory: Factory }
const images = [
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80',
]

export function ServicesPage() {
  usePageMeta(`Our Services | ${companyConfig.name}`, `Explore the five service categories of ${companyConfig.name}: Electrical Engineering, Solar EPC, Drawing & Approval, MSEDCL Liaisoning and Industrial Electrical Services.`)

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Services' }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Expertise</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            Our Services
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Five focused service categories covering electrical engineering, solar EPC, drawing &amp; approval, MSEDCL liaisoning coordination and industrial electrical projects in {companyConfig.serviceArea}.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          {servicesData.map((service, i) => {
            const Icon = icons[service.icon]
            return (
              <article key={service.slug} className="group rounded-lg bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden grid lg:grid-cols-3 card-hover">
                <div className="relative min-h-[220px] bg-cover bg-center" style={{ backgroundImage: `url(${images[i]})` }} role="img" aria-label={service.title}>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15273B]/60 to-transparent group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-5 left-5 w-12 h-12 rounded-lg bg-card/95 border border-roseGold/40 flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6 text-roseGold" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="lg:col-span-2 p-7 sm:p-9">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-mainText">{service.code}. {service.title}</h2>
                  <p className="text-secondaryText leading-relaxed mt-3 text-sm sm:text-base">{service.intro}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.scope.map((item) => (
                      <span key={item} className="text-xs px-3 py-1.5 rounded-sm bg-background-secondary border border-[rgba(184,107,54,0.2)] text-secondaryText">
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-roseGold hover:text-lightGold transition-colors"
                  >
                    Explore Service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="py-16 bg-background-secondary border-t border-[rgba(184,107,54,0.25)]">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-mainText">Need a Service Quotation?</h2>
          <p className="text-secondaryText mt-3 leading-relaxed">Tell us about your project and our team will get in touch.</p>
          <Link to="/contact" className="btn-primary mt-7">
            Request a Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
