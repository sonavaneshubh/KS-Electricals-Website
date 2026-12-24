import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send, Clock } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { companyConfig, serviceWhatsappMessages, whatsappLink } from '../config/company'
import { WhatsAppIcon } from '../ui/whatsapp-icon'
import { servicesData } from '../config/services'
import { usePageMeta } from '../lib/seo'

const enquirySchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  mobileNumber: z.string().min(10, 'Enter a valid mobile number').max(15, 'Enter a valid mobile number'),
  email: z.string().email('Enter a valid email address').optional().or(z.literal('')),
  companyName: z.string().optional(),
  serviceRequired: z.string().min(1, 'Please select a service'),
  projectLocation: z.string().min(2, 'Project location is required'),
  projectType: z.string().optional(),
  requiredCapacity: z.string().optional(),
  preferredContact: z.string().optional(),
  projectRequirement: z.string().min(5, 'Please describe your requirement (at least 5 characters)'),
  additionalMessage: z.string().max(1000, 'Message must be 1000 characters or fewer').optional(),
  fileAttachment: z.unknown().optional(),
})

type EnquiryFormValues = z.infer<typeof enquirySchema>

const inputClass =
  'w-full rounded-sm bg-card border border-[rgba(184,107,54,0.25)] px-3.5 py-3 text-sm text-mainText placeholder-secondaryText focus:outline-none focus:border-roseGold/70 transition-colors'
const labelClass = 'block text-sm font-medium text-mainText mb-2'

export function ContactPage() {
  usePageMeta(`Contact Us | ${companyConfig.name}`, `Contact ${companyConfig.name} on ${companyConfig.phone} or ${companyConfig.email} for electrical, solar EPC, drawing approval, MSEDCL liaisoning and industrial electrical enquiries in Nashik.`)

  const [searchParams] = useSearchParams()
  const [activeTab, setActiveTab] = useState<'enquiry' | 'quotation'>(searchParams.get('mode') === 'quotation' ? 'quotation' : 'enquiry')
  const [status, setStatus] = useState<'idle' | 'validated' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({ mode: 'onSubmit' })

  const onSubmit = (data: EnquiryFormValues) => {
    const parsed = enquirySchema.safeParse(data)
    if (!parsed.success) {
      setStatus('error')
      setStatusMessage(parsed.error.issues[0]?.message ?? 'Please check the form fields.')
      return
    }

    const files = data.fileAttachment as FileList | undefined
    const attachment = files && files.length > 0 ? files[0] : undefined
    if (attachment && attachment.size > 5 * 1024 * 1024) {
      setStatus('error')
      setStatusMessage('Attachment must be 5MB or smaller.')
      return
    }

    const service = servicesData.find((s) => s.slug === data.serviceRequired)
    const lines = [
      `*${activeTab === 'quotation' ? 'Quotation Request' : 'Enquiry'} – ${companyConfig.name}*`,
      `Name: ${data.fullName}`,
      `Mobile: ${data.mobileNumber}`,
      data.email ? `Email: ${data.email}` : '',
      data.companyName ? `Company: ${data.companyName}` : '',
      `Service: ${service ? `${service.code}. ${service.title}` : data.serviceRequired}`,
      `Location: ${data.projectLocation}`,
      data.projectType ? `Project Type: ${data.projectType}` : '',
      data.requiredCapacity ? `Load / Capacity: ${data.requiredCapacity}` : '',
      data.preferredContact ? `Preferred Contact: ${data.preferredContact}` : '',
      `Requirement: ${data.projectRequirement}`,
      data.additionalMessage ? `Additional: ${data.additionalMessage}` : '',
      attachment ? `Attachment note: ${attachment.name} (please share separately on WhatsApp/email)` : '',
    ].filter(Boolean)

    const message = lines.join('\n')
    const url = whatsappLink(message)
    window.open(url, '_blank', 'noopener,noreferrer')

    setStatus('validated')
    setStatusMessage(`Your ${activeTab === 'quotation' ? 'quotation request' : 'enquiry'} is ready in WhatsApp. Please press Send there, or email the same details to ${companyConfig.email}. Do not share PAN, Aadhaar, or meter numbers.`)
    reset()
  }

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact' }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Get in Touch</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Share your electrical, solar EPC, drawing approval, MSEDCL liaisoning or industrial electrical requirement with our team.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-6 inline-flex rounded-sm bg-background-secondary border border-[rgba(184,107,54,0.2)] p-1">
              {(['enquiry', 'quotation'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors ${activeTab === tab ? 'bg-roseGold text-white' : 'text-secondaryText hover:text-roseGold'}`}
                >
                  {tab === 'enquiry' ? 'General Enquiry' : 'Quotation Request'}
                </button>
              ))}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-mainText mb-2">
              {activeTab === 'quotation' ? 'Request a Quotation' : 'Send an Enquiry'}
            </h2>
            <p className="text-sm text-secondaryText mb-8">Fields marked * are required. Submitting opens a prefilled WhatsApp message or email.</p>

            {status === 'validated' && (
              <div className="mb-6 rounded-sm bg-emerald-500/10 border border-emerald-400/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-mainText leading-relaxed">{statusMessage}</p>
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 rounded-sm bg-red-500/10 border border-red-400/30 p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <p className="text-sm text-mainText leading-relaxed">{statusMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="fullName">Full Name *</label>
                  <input id="fullName" {...register('fullName')} className={inputClass} placeholder="Your full name" autoComplete="name" />
                  {errors.fullName && <p className="text-xs text-red-400 mt-1.5">{errors.fullName.message}</p>}
                </div>
                <div>
                  <label className={labelClass} htmlFor="mobileNumber">Mobile Number *</label>
                  <input id="mobileNumber" {...register('mobileNumber')} className={inputClass} placeholder="10-digit mobile number" type="tel" autoComplete="tel" />
                  {errors.mobileNumber && <p className="text-xs text-red-400 mt-1.5">{errors.mobileNumber.message}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="email">Email Address</label>
                  <input id="email" {...register('email')} className={inputClass} placeholder="you@example.com" type="email" autoComplete="email" />
                  {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email.message}</p>}
                </div>
                <div>
                  <label className={labelClass} htmlFor="companyName">Company Name</label>
                  <input id="companyName" {...register('companyName')} className={inputClass} placeholder="Optional" autoComplete="organization" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="serviceRequired">Service Required *</label>
                  <select id="serviceRequired" {...register('serviceRequired')} className={inputClass}>
                    <option value="" disabled>Select a service</option>
                    {servicesData.map((service) => (
                      <option key={service.slug} value={service.slug}>{service.code}. {service.title}</option>
                    ))}
                  </select>
                  {errors.serviceRequired && <p className="text-xs text-red-400 mt-1.5">{errors.serviceRequired.message}</p>}
                </div>
                <div>
                  <label className={labelClass} htmlFor="projectLocation">Project Location *</label>
                  <input id="projectLocation" {...register('projectLocation')} className={inputClass} placeholder="City / district / site location" />
                  {errors.projectLocation && <p className="text-xs text-red-400 mt-1.5">{errors.projectLocation.message}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className={labelClass} htmlFor="projectType">Project Type</label>
                  <select id="projectType" {...register('projectType')} className={inputClass}>
                    <option value="" disabled>Select type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="institutional">Institutional</option>
                    <option value="infrastructure">Infrastructure</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="requiredCapacity">Required Load / Capacity</label>
                  <input id="requiredCapacity" {...register('requiredCapacity')} className={inputClass} placeholder="e.g., 10 kW, 50 kVA" />
                </div>
                <div>
                  <label className={labelClass} htmlFor="preferredContact">Preferred Contact</label>
                  <select id="preferredContact" {...register('preferredContact')} className={inputClass}>
                    <option value="" disabled>Select method</option>
                    <option value="phone">Phone Call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="projectRequirement">Project Requirement *</label>
                <textarea
                  id="projectRequirement"
                  {...register('projectRequirement')}
                  className={`${inputClass} h-32 resize-y`}
                  placeholder="Describe your requirement, approximate load or capacity, and any relevant timeline..."
                  rows={4}
                />
                {errors.projectRequirement && <p className="text-xs text-red-400 mt-1.5">{errors.projectRequirement.message}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="additionalMessage">Additional Message</label>
                <textarea
                  id="additionalMessage"
                  {...register('additionalMessage')}
                  className={`${inputClass} h-24 resize-y`}
                  placeholder="Any other details you would like to share (optional)"
                  rows={3}
                />
                {errors.additionalMessage && <p className="text-xs text-red-400 mt-1.5">{errors.additionalMessage.message}</p>}
              </div>

              <div>
                <label className={labelClass} htmlFor="fileAttachment">File Attachment (Optional)</label>
                <input
                  id="fileAttachment"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.docx"
                  {...register('fileAttachment')}
                  className="w-full rounded-sm bg-card border border-[rgba(184,107,54,0.25)] px-3.5 py-2.5 text-sm text-secondaryText file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:bg-roseGold/15 file:text-roseGold hover:file:bg-roseGold/25 transition-colors"
                />
                <p className="text-xs text-secondaryText mt-1.5">PDF, JPG, PNG or DOCX, up to 5MB. Attachments are not stored on this site; please share files directly by WhatsApp or email. Redact sensitive numbers before sharing.</p>
              </div>

              <button
                type="submit"
                className="btn-primary"
              >
                <Send className="w-4 h-4" /> {activeTab === 'quotation' ? 'Send Quotation Request' : 'Send Enquiry'}
              </button>
              <p className="text-xs text-secondaryText">
                Prefer email? <a className="text-roseGold hover:text-lightGold underline" href={`mailto:${companyConfig.email}?subject=${encodeURIComponent(`${activeTab === 'quotation' ? 'Quotation Request' : 'Enquiry'} – ${companyConfig.name}`)}`}>{companyConfig.email}</a>. Do not share PAN, Aadhaar, or meter numbers.
              </p>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.25)]">
              <h3 className="font-display text-xl font-semibold text-mainText mb-5">Direct Contact</h3>
              <ul className="space-y-5 text-sm text-secondaryText">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-roseGold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-roseGold/80">Phone</span>
                    <a href={`tel:${companyConfig.phoneRaw}`} className="text-mainText hover:text-roseGold transition-colors">{companyConfig.phone}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-roseGold/80">WhatsApp</span>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-mainText hover:text-roseGold transition-colors">Start a WhatsApp chat</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-roseGold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-roseGold/80">Email</span>
                    <a href={`mailto:${companyConfig.email}`} className="text-mainText hover:text-roseGold transition-colors break-all">{companyConfig.email}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-roseGold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-roseGold/80">Service Area</span>
                    <span className="text-mainText block mt-0.5">{companyConfig.serviceArea}</span>
                    {companyConfig.address && <span className="text-mainText block mt-1">{companyConfig.address}</span>}
                    {companyConfig.mapsUrl && (
                      <a href={companyConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-roseGold hover:text-lightGold transition-colors text-xs mt-1 inline-block">View on map →</a>
                    )}
                  </div>
                </li>
                {companyConfig.hours && (
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-roseGold shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-roseGold/80">Business Hours</span>
                      <span className="text-mainText block mt-0.5">{companyConfig.hours}</span>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="p-6 rounded-sm bg-background-secondary border border-[rgba(184,107,54,0.18)]">
              <h3 className="font-display text-lg font-semibold text-mainText mb-3">Quick WhatsApp Enquiry</h3>
              <p className="text-sm text-secondaryText leading-relaxed mb-4">Choose a topic to open a prefilled WhatsApp message.</p>
              <div className="flex flex-col gap-2">
                {Object.entries({
                  'A. Electrical Engineering': 'electrical-engineering',
                  'B. Solar EPC Solutions': 'solar-epc',
                  'C. Electrical Drawing & Approval': 'electrical-drawing-approval',
                  'D. MSEDCL Liaisoning Services': 'msedcl-liaisoning',
                  'E. Industrial Electrical Services': 'industrial-electrical',
                  'Request a Quotation': 'quotation',
                  'General Enquiry': 'general',
                }).map(([label, key]) => (
                  <a
                    key={key}
                    href={whatsappLink(serviceWhatsappMessages[key as keyof typeof serviceWhatsappMessages])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between text-sm px-4 py-2.5 rounded-sm bg-white border border-[#128C7E]/25 text-[#075E54] font-medium hover:bg-[#D9FDD3] hover:border-[#25D366] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2"><WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> {label}</span> →
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
