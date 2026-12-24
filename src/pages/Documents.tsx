import { Link } from 'react-router-dom'
import { ArrowRight, Download, FileCheck2, FileText, Lock, ShieldAlert } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { companyConfig } from '../config/company'
import { companyDocuments } from '../config/content'
import { useLanguage } from '../config/i18n'
import { usePageMeta } from '../lib/seo'

export function DocumentsPage() {
  const { t } = useLanguage()
  usePageMeta(
    'Company Documents',
    'Company profile and verified certificates of KS Electrical & Liaisoning Solution Nashik. Only available and verified documents are published.'
  )

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.25)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: t('nav.documents') }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">{t('nav.documents')}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            Company Documents &amp; Certificates
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Documents and certificates are listed here only when actually available and verified.
          </p>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.35)] p-6 sm:p-8 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-roseGold shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-xl font-semibold text-mainText">Publication Policy</h2>
              <p className="text-sm text-secondaryText leading-relaxed mt-2">
                We do not claim certificates, licences, approvals or accreditations that we do not hold. Copies are uploaded only after redacting sensitive serial numbers and personal information. PAN, Aadhaar, bills, meter numbers, signatures and other confidential identity details are never published in full.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
                <span className="w-6 h-0.5 bg-roseGold rounded-full" /> Verified Records
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">
                Documents Checklist
              </h2>
            </div>
            {companyConfig.companyProfilePdfUrl ? (
              <a
                href={companyConfig.companyProfilePdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                <Download className="w-4 h-4" /> Download Company Profile
              </a>
            ) : (
              <Link to="/contact" className="btn-outline w-full sm:w-auto">
                <Download className="w-4 h-4" /> Request Company Profile
              </Link>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {companyDocuments.map((doc) => (
              <div key={doc.name} className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.2)] card-hover flex flex-col">
                <span className="w-11 h-11 rounded-sm bg-[#E7D8C5] border border-[rgba(184,107,54,0.25)] text-roseGold flex items-center justify-center mb-4">
                  {doc.fileUrl ? <FileCheck2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </span>
                <h3 className="font-display text-xl font-bold text-mainText">{doc.name}</h3>
                <p className="text-sm text-secondaryText leading-relaxed mt-2 flex-1">{doc.detail}</p>
                {doc.publishNote && (
                  <p className="text-xs text-roseGold/90 mt-3">{doc.publishNote}</p>
                )}
                {doc.fileUrl ? (
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-roseGold hover:text-lightGold transition-colors"
                  >
                    <Download className="w-4 h-4" /> View / Download
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 mt-5 text-xs font-medium text-secondaryText/80">
                    <Lock className="w-3.5 h-3.5" /> Available on request / upon verification
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-[rgba(184,107,54,0.25)] page-header-warm">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-mainText">Need a Document Copy?</h2>
          <p className="text-secondaryText mt-3 leading-relaxed">
            Contact us to request the company profile or discuss verification requirements for your project.
          </p>
          <Link to="/contact" className="btn-primary mt-7">
            {t('common.contactUs')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
