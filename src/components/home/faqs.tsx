import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'
import { companyConfig } from '../../config/company'

const faqs = [
  {
    question: 'What services does KS Electrical provide?',
    answer:
      'KS Electrical & Liaisoning Solution Nashik offers five service categories: A. Electrical Engineering, B. Solar EPC Solutions, C. Electrical Drawing & Approval, D. MSEDCL Liaisoning Services, and E. Industrial Electrical Services.',
  },
  {
    question: 'Does the company provide Solar EPC solutions?',
    answer:
      'Yes. Scope includes residential, commercial and industrial rooftop solar, on-grid solar systems and net metering coordination.',
  },
  {
    question: 'What is MSEDCL liaisoning?',
    answer:
      'MSEDCL liaisoning means process coordination and documentation assistance for new connections, solar net metering, meter testing, CT/PT testing, load extension, meter installation coordination and work completion reports. Approvals and timelines are decided by the relevant authority; we do not claim official partnership or authorisation.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      `Use the Enquiry / Quotation form on our Contact page, call ${companyConfig.phone}, email ${companyConfig.email}, or send your requirements on WhatsApp. We will review your requirement and get in touch.`,
  },
  {
    question: 'Can I discuss my project before submitting an enquiry?',
    answer:
      'Yes. You are welcome to call or message us on WhatsApp to discuss your requirement before submitting a formal enquiry.',
  },
  {
    question: 'How can I contact the company?',
    answer:
      `Call or WhatsApp ${companyConfig.phone}, email ${companyConfig.email}, or use the Contact page. We serve ${companyConfig.serviceArea}.`,
  },
]

export function FAQs() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
            <span className="w-6 h-0.5 bg-roseGold rounded-full" /> FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-lg bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden card-hover"
            >
              <button
                type="button"
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-mainText font-semibold text-sm sm:text-base hover:text-roseGold transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-center flex-1">{faq.question}</span>
                <ChevronDown
                  className={cn('w-4 h-4 shrink-0 text-roseGold transition-transform duration-300', open === i && 'rotate-180')}
                />
              </button>
              <div
                className={cn(
                  'grid transition-all duration-300',
                  open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 sm:px-6 pb-5 text-sm text-secondaryText leading-relaxed text-center">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
