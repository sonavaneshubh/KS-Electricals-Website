import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Sun, ClipboardList, Factory } from 'lucide-react'
import { companyConfig } from '../../config/company'
const capabilities = [
  { icon: Zap, title: 'Electrical Expertise', text: 'HT/LT works, electrical installation, maintenance, panels, testing & commissioning.', tint: 'bg-[#E7D8C5]' },
  { icon: Sun, title: 'Solar EPC Solutions', text: 'Residential, commercial & industrial rooftop solar, on-grid systems and net metering.', tint: 'bg-[#D3E5E1]' },
  { icon: ClipboardList, title: 'Drawing & Liaisoning', text: 'SLD, layout, CEI drawing approval and MSEDCL new connection / net metering coordination.', tint: 'bg-[#E7D8C5]' },
  { icon: Factory, title: 'Industrial Services', text: 'HT consumer work, transformer-related work, substation and industrial electrical projects.', tint: 'bg-[#D3E5E1]' },
]

export function CompanyIntro() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> About the Company
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4 leading-tight">
              Engineering Reliable Power Solutions
            </h2>
            <p className="text-secondaryText text-sm sm:text-base leading-relaxed mt-4 sm:mt-6">
              {companyConfig.name} delivers electrical engineering, solar EPC, electrical drawing &amp; approval, MSEDCL liaisoning and industrial electrical services in {companyConfig.serviceArea}. We work closely with our clients from initial consultation through execution and handover.
            </p>
            <p className="text-secondaryText text-sm sm:text-base leading-relaxed mt-3 sm:mt-4">
              Our approach combines technical planning, careful execution and clear communication so that every project is handled with attention to safety, quality and the client&apos;s specific requirements.
            </p>
            <Link to="/about" className="btn-outline mt-8">
              Read More About Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden border border-[rgba(184,107,54,0.28)] shadow-xl shadow-[#15273B]/10 aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80)' }}
              role="img"
              aria-label="Industrial electrical engineering work"
            />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-auto sm:-bottom-5 sm:left-auto sm:-left-6 sm:right-auto bg-card/95 backdrop-blur-sm border border-[rgba(184,107,54,0.28)] shadow-lg shadow-[#15273B]/10 rounded-lg p-3.5 sm:p-5 sm:max-w-[235px] animate-float-slow">
              <p className="font-display text-xl font-bold text-roseGold">Integrated</p>
              <p className="text-xs text-secondaryText mt-1 leading-relaxed">
                Electrical, solar and liaisoning coordination under one roof
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-10 sm:mt-16 lg:mt-20">
          {capabilities.map((item) => (
            <div key={item.title} className="p-5 sm:p-6 rounded-lg bg-card border border-[rgba(184,107,54,0.18)] card-hover">
              <span className={`w-12 h-12 rounded-lg ${item.tint} text-roseGold flex items-center justify-center mb-4`}>
                <item.icon className="w-6 h-6" strokeWidth={1.6} />
              </span>
              <h3 className="font-display text-lg font-bold text-mainText mb-2">{item.title}</h3>
              <p className="text-sm text-secondaryText leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
