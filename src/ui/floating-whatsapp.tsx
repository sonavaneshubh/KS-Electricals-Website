import { useState } from 'react'
import { X } from 'lucide-react'
import { whatsappLink, serviceWhatsappMessages, companyConfig } from '../config/company'
import { WhatsAppIcon } from './whatsapp-icon'

export function FloatingWhatsApp({ message }: { message?: string }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {showMenu && (
        <div className="w-[min(19rem,calc(100vw-2.5rem))] rounded-xl overflow-hidden shadow-2xl shadow-black/25 animate-fade-up border border-[#128C7E]/30">
          <div className="bg-[#128C7E] px-4 py-3.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center">
                <WhatsAppIcon className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <p className="font-semibold text-sm">{companyConfig.shortName}</p>
                <p className="text-[11px] text-white/75">Typically replies on WhatsApp</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowMenu(false)}
              aria-label="Close WhatsApp options"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="bg-[#ECE5DD] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#075E54] font-semibold mb-2.5">
              Start a chat about
            </p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'General Enquiry', msg: serviceWhatsappMessages.general },
                { label: 'A. Electrical Engineering', msg: serviceWhatsappMessages['electrical-engineering'] },
                { label: 'B. Solar EPC Solutions', msg: serviceWhatsappMessages['solar-epc'] },
                { label: 'C. Drawing & Approval', msg: serviceWhatsappMessages['electrical-drawing-approval'] },
                { label: 'D. MSEDCL Liaisoning', msg: serviceWhatsappMessages['msedcl-liaisoning'] },
                { label: 'E. Industrial Electrical', msg: serviceWhatsappMessages['industrial-electrical'] },
                { label: 'Request a Quotation', msg: serviceWhatsappMessages.quotation },
              ].map((item) => (
                <a
                  key={item.label}
                  href={whatsappLink(item.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left text-sm px-3.5 py-2.5 rounded-lg bg-white border border-[#128C7E]/20 text-[#075E54] font-medium hover:bg-[#D9FDD3] hover:border-[#25D366] transition-colors shadow-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setShowMenu((v) => !v)}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#25D366] text-xs font-semibold text-white shadow-md hover:bg-[#128C7E] transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 text-white" />
          Quick Options
        </button>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="Chat on WhatsApp"
          className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_12px_28px_-6px_rgba(37,211,102,0.65)] hover:bg-[#128C7E] hover:-translate-y-1 hover:shadow-[0_16px_34px_-6px_rgba(18,140,126,0.75)] transition-all duration-300"
        >
          <WhatsAppIcon className="relative w-8 h-8" />
        </a>
      </div>
    </div>
  )
}
