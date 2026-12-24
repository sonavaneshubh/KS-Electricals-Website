import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

const faqs = [
  {
    question: 'What services does KS Electrical provide?',
    answer:
      'KS Electrical & Liaisoning Solution provides electrical engineering services (HT/LT works, installations, panel and transformer-related works, cable laying and maintenance), Solar EPC services, and HT/LT liaisoning coordination.',
  },
  {
    question: 'Does the company provide Solar EPC solutions?',
    answer:
      'Yes. Our Solar EPC scope includes consultation, site feasibility, system design, engineering, procurement, installation, grid-connected systems, testing and commissioning, and operations & maintenance.',
  },
  {
    question: 'What is HT/LT liaisoning?',
    answer:
      'HT/LT liaisoning is coordination and documentation assistance for High Tension and Low Tension electricity connections with the distribution utility, including new connections, load enhancement, CEI inspection coordination and metering/energisation support. Approvals and timelines are decided by the relevant authority.',
  },
  {
    question: 'How can I request a quotation?',
    answer:
      'You can submit the enquiry form on our Contact page with your project details, or reach us by phone, email or WhatsApp. We will review your requirement and get in touch.',
  },
  {
    question: 'Can I discuss my project before submitting an enquiry?',
    answer:
      'Yes. You are welcome to call or message us on WhatsApp to discuss your requirement before submitting a formal enquiry.',
  },
  {
    question: 'How can I contact the company?',
    answer:
      'Use the Contact page, call us, send an email, or start a WhatsApp conversation. Contact details are listed on our Contact page and in the footer.',
  },
]

export function FAQs() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
            <span className="w-6 h-0.5 bg-roseGold rounded-full" /> FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className="rounded-lg bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden card-hover"
            >
              <button
                type="button"
                className="w-full flex items-center justify-between gap-4 text-left px-4 sm:px-6 py-3.5 sm:py-4 text-mainText font-semibold text-sm sm:text-base hover:text-roseGold transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                {faq.question}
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
                  <p className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm text-secondaryText leading-relaxed">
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
