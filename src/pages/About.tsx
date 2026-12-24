import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { companyConfig, whatsappLink } from '../config/company'
import { WhatsAppIcon } from '../ui/whatsapp-icon'
import { BrandLogo } from '../ui/brand-logo'
import { usePageMeta } from '../lib/seo'

export function AboutPage() {
  usePageMeta(`About Us | ${companyConfig.name}`, `Learn about ${companyConfig.name} in Nashik – electrical engineering, Solar EPC, drawing approval, MSEDCL liaisoning and industrial electrical services.`)

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About Us' }]} />
          <div className="mb-4"><BrandLogo imageClassName="h-20" /></div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">The Company</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            About {companyConfig.name}
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            {companyConfig.tagline} — {companyConfig.taglineSub}. Serving {companyConfig.serviceArea} with technical discipline and a customer-first approach.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Company Introduction</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4 leading-tight">
                Engineering Reliable Power Solutions
              </h2>
              <div className="w-14 h-0.5 bg-roseGold my-6" />
              <p className="text-secondaryText leading-relaxed mb-5">
                {companyConfig.name} provides five service categories: Electrical Engineering, Solar EPC Solutions, Electrical Drawing &amp; Approval, MSEDCL Liaisoning Services, and Industrial Electrical Services for industrial, commercial and infrastructure requirements. We support clients across the project lifecycle — from requirement discussion and technical planning to execution, testing and handover.
              </p>
              <p className="text-secondaryText leading-relaxed mb-5">
                Our work covers HT/LT electrical installations, panel and transformer-related works, cable laying and termination, solar system design and commissioning, SLD &amp; CEI drawing documentation, and process coordination with the relevant authority. Liaisoning is strictly documentation and coordination support; approvals are granted by the concerned authority.
              </p>
              <p className="text-sm text-roseGold/90 leading-relaxed border-l-2 border-roseGold pl-4">
                Proprietor name/designation, establishment details, infrastructure, office address and verified certificates will be published here once confirmed and supplied by the client.
              </p>
            </div>
            <div
              className="aspect-[4/3] rounded-sm bg-cover bg-center border border-[rgba(184,107,54,0.25)]"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80)' }}
              role="img"
              aria-label="Industrial electrical engineering work"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Vision</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Our Vision</h2>
              <p className="text-secondaryText leading-relaxed mt-4">
                To be a trusted engineering partner for reliable electrical infrastructure and sustainable solar energy solutions, delivering value through technical competence, safety and dependable service.
              </p>
            </div>
            <div className="p-8 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
              <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Mission</span>
              <h2 className="font-display text-3xl font-bold text-mainText mt-3">Our Mission</h2>
              <ul className="text-secondaryText leading-relaxed mt-4 list-disc list-inside space-y-2 text-sm">
                <li>Deliver safe, reliable and well-engineered electrical and solar solutions.</li>
                <li>Assist customers through clear documentation and authority coordination.</li>
                <li>Maintain transparent communication and quality-focused execution on every project.</li>
                <li>Build long-term relationships grounded in trust and professional delivery.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">What Guides Us</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Integrity', text: 'Honest communication, transparent processes and ethical conduct in every engagement.' },
              { title: 'Quality', text: 'Careful workmanship and technical standards applied consistently from design to handover.' },
              { title: 'Safety', text: 'Safety-first practices for personnel, equipment and installations on every site.' },
              { title: 'Customer Focus', text: 'Listening to client requirements and delivering practical, well-coordinated solutions.' },
            ].map((v) => (
              <div key={v.title} className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                <h3 className="font-display text-xl font-semibold text-roseGold mb-2.5">{v.title}</h3>
                <p className="text-sm text-secondaryText leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Capabilities</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Technical Capabilities</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              'HT / LT Electrical Work, Installation, Maintenance & Panels',
              'Electrical Testing & Commissioning',
              'Residential, Commercial & Industrial Solar EPC and Net Metering',
              'SLD, Electrical Layout & CEI Drawing Approval Documentation',
              'MSEDCL New Connection, Meter Testing & Load Extension Coordination',
              'HT Consumer, Transformer, Substation & Industrial Electrical Projects',
            ].map((cap) => (
              <div key={cap} className="flex items-start gap-3 p-5 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                <span className="w-1.5 h-1.5 rounded-full bg-roseGold mt-2 shrink-0" />
                <span className="text-sm text-mainText leading-relaxed">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Approach</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Our Approach</h2>
            <p className="text-secondaryText mt-4 leading-relaxed">
              Every engagement follows a disciplined, transparent process tailored to the project&apos;s technical and commercial requirements.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { n: '01', t: 'Consultation', d: 'Understand the requirement, site and constraints.' },
              { n: '02', t: 'Engineering', d: 'Prepare design, scope and documentation.' },
              { n: '03', t: 'Execution', d: 'Coordinate installations and authority processes.' },
              { n: '04', t: 'Handover', d: 'Test, verify and document the completed work.' },
            ].map((s) => (
              <div key={s.n} className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                <span className="font-display text-3xl font-bold text-roseGold/60">{s.n}</span>
                <h3 className="font-display text-xl font-semibold text-mainText mt-2 mb-2">{s.t}</h3>
                <p className="text-sm text-secondaryText leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 page-header-warm border-t border-[rgba(184,107,54,0.25)]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText">Let&apos;s Discuss Your Requirement</h2>
          <p className="text-secondaryText mt-4 leading-relaxed">
            Reach out to our team to discuss your electrical, solar EPC or liaisoning project.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`tel:${companyConfig.phoneRaw}`} className="btn-outline">
              <Phone className="w-4 h-4 text-roseGold" /> Call Us
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
