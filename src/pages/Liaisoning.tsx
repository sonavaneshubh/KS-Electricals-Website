import { ArrowRight, CheckCircle2, FileText, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { companyConfig, whatsappLink } from '../config/company'
import { WhatsAppIcon } from '../ui/whatsapp-icon'
import { getServiceBySlug } from '../config/services'
import { usePageMeta } from '../lib/seo'

const service = getServiceBySlug('ht-lt-liaisoning')!

const documentChecklist = [
  'Applicant identity and address proof (as required by the authority)',
  'Site location details and ownership/occupancy documents',
  'Electrical load details and single-line diagram',
  'Technical site plan and relevant drawings',
  'Any additional documents specified by the distribution utility for the connection category',
]

export function LiaisoningPage() {
  usePageMeta('HT/LT Liaisoning', 'HT/LT connection coordination, documentation assistance and authority follow-up for MSEDCL processes.')

  return (
    <>
      <section className="relative pt-32 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Liaisoning' }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Authority Coordination</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            HT/LT Liaisoning Services
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            {service.intro}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="btn-primary">
              Discuss Your Requirement <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={whatsappLink(service.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon className="w-4 h-4" /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-card border border-roseGold/40 p-6 sm:p-8 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-roseGold shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-semibold text-mainText">Important Clarification</h2>
              <p className="text-sm text-secondaryText leading-relaxed mt-2">
                KS Electrical &amp; Liaisoning Solution is a private service provider offering coordination and documentation assistance. We are not a government authority and do not issue statutory approvals. Approvals, requirements, timelines and decisions rest solely with the relevant electricity distribution utility and governing bodies. We do not guarantee approval or timelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Scope</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Types of Assistance</h2>
            <p className="text-secondaryText mt-4 leading-relaxed">{service.shortDescription}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.scope.map((item) => (
              <div key={item} className="flex items-start gap-3 p-5 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                <CheckCircle2 className="w-5 h-5 text-roseGold shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="text-sm text-mainText leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Workflow</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">How Coordination Works</h2>
            <div className="space-y-4 mt-8">
              {service.process.map((step, i) => (
                <div key={step.title} className="flex gap-4 p-5 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                  <span className="font-display text-2xl font-bold text-roseGold/70">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-mainText">{step.title}</h3>
                    <p className="text-sm text-secondaryText mt-1 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Preparation</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Typical Document Checklist</h2>
            <p className="text-sm text-secondaryText mt-3 leading-relaxed">
              Exact requirements vary by connection category and authority. We assist in reviewing and preparing documentation based on the applicable checklist.
            </p>
            <div className="mt-6 p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
              <div className="flex items-center gap-2.5 mb-5">
                <FileText className="w-5 h-5 text-roseGold" />
                <span className="font-display text-lg font-semibold text-mainText">Examples of Supporting Documents</span>
              </div>
              <ul className="space-y-3">
                {documentChecklist.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-sm text-secondaryText leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-roseGold mt-2 shrink-0" /> {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background-secondary">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText">Need Liaisoning Assistance?</h2>
          <p className="text-secondaryText mt-4 leading-relaxed">
            Share your connection category, load requirement and location to discuss how we can assist with the process.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`tel:${companyConfig.phoneRaw}`} className="btn-outline">
              Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
