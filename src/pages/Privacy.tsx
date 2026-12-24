import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { companyConfig } from '../config/company'
import { usePageMeta } from '../lib/seo'

export function PrivacyPage() {
  usePageMeta('Privacy Policy', 'How KS Electrical & Liaisoning Solution handles enquiry information submitted through this website.')

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Legal</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-mainText mt-4">Privacy Policy</h1>
          <p className="text-secondaryText mt-5 max-w-2xl leading-relaxed">
            This draft explains the intended handling of information submitted through the enquiry form. Review and finalize with legal counsel before publication.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10 text-sm text-secondaryText leading-relaxed">
          <p className="p-4 rounded-sm bg-roseGold/10 border border-roseGold/40 text-lightGold">
            Draft notice: online enquiry storage and delivery are not yet enabled. This policy will be updated to match the finalized backend, retention periods and contact details before launch.
          </p>

          <div>
            <h2 className="font-display text-2xl font-semibold text-mainText mb-3">Information We Collect</h2>
            <p>When you contact us directly or submit an enquiry once online submission is enabled, we may collect your name, mobile number, email address, company name, project location, service interest, project requirements and any document you choose to attach.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-mainText mb-3">How We Use Information</h2>
            <p>Information is used to understand your requirement, respond to your enquiry, prepare quotations, coordinate project delivery and maintain internal records. We do not sell your personal information.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-mainText mb-3">Storage and Security</h2>
            <p>Once backend integration is configured, enquiry records and attachments will be stored with appropriate access controls and restricted to authorized personnel. Passing an email notification is not required for an enquiry to be saved.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-mainText mb-3">Third-Party Services</h2>
            <p>Links to WhatsApp or other external platforms are provided for your convenience. Communication through those platforms is governed by their respective privacy policies.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-mainText mb-3">Contact</h2>
            <p>For privacy-related questions, contact {companyConfig.name} at <a href={`mailto:${companyConfig.email}`} className="text-roseGold hover:text-lightGold">{companyConfig.email}</a> or <a href={`tel:${companyConfig.phoneRaw}`} className="text-roseGold hover:text-lightGold">{companyConfig.phone}</a>.</p>
          </div>

          <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-roseGold hover:text-lightGold transition-colors">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
