export const companyConfig = {
  name: 'KS Electrical & Liaisoning Solution',
  shortName: 'KS Electrical',
  tagline: 'Powering Progress Through Electrical Excellence',
  description:
    'Delivering reliable electrical engineering, solar EPC and HT/LT liaisoning solutions for industrial, commercial and infrastructure requirements.',
  phone: '+91 98765 43210',
  phoneRaw: '919876543210',
  whatsapp: '919876543210',
  email: 'contact@kselectrical.in',
  address: 'Maharashtra, India',
  siteUrl: 'https://www.kselectrical.in',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM',
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
  },
  mapsUrl: '',
  isPlaceholderContact: true,
}

export const whatsappLink = (message?: string) =>
  `https://wa.me/${companyConfig.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const serviceWhatsappMessages = {
  electrical:
    'Hello KS Electrical Team, I would like to enquire about your Electrical Services for my project.',
  'solar-epc':
    'Hello KS Electrical Team, I would like to enquire about your Solar EPC Services for my project.',
  'ht-lt-liaisoning':
    'Hello KS Electrical Team, I would like to enquire about HT/LT Liaisoning assistance.',
  general:
    'Hello KS Electrical Team, I have a project enquiry and would like to discuss my requirements.',
}
