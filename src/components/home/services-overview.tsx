import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Sun, FileText, ClipboardList, Factory } from 'lucide-react'
import { servicesData, type ServiceIcon } from '../../config/services'

const icons: Record<ServiceIcon, typeof Zap> = {
  zap: Zap,
  sun: Sun,
  file: FileText,
  clipboard: ClipboardList,
  factory: Factory,
}
const images = [
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80',
]

export function ServicesOverview() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-4 sm:gap-5 mb-10 sm:mb-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> What We Do
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4 leading-tight">
              Comprehensive Service Categories
            </h2>
          </div>
          <p className="text-secondaryText text-sm sm:text-base max-w-2xl leading-relaxed">
            Focused engineering services for industrial, commercial and infrastructure requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesData.map((service, i) => {
            const Icon = icons[service.icon]
            return (
              <article
                key={service.slug}
                className="group rounded-lg bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden card-hover flex flex-col text-center"
              >
                <div
                  className="h-44 sm:h-52 bg-cover bg-center relative overflow-hidden"
                  style={{ backgroundImage: `url(${images[i]})` }}
                  role="img"
                  aria-label={service.title}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15273B]/60 via-transparent to-transparent group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-lg bg-card/95 border border-roseGold/40 flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5 text-roseGold" strokeWidth={1.7} />
                  </div>
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1 items-center">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-mainText mb-3">
                    {service.code}. {service.title}
                  </h3>
                  <p className="text-sm text-secondaryText leading-relaxed mb-6 flex-1 max-w-sm">
                    {service.shortDescription}
                  </p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-roseGold group-hover:text-lightGold transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <Link to="/services" className="btn-outline mx-auto">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
