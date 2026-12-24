export const companyConfig = {
  name: 'KS Electrical & Liaisoning Solution Nashik',
  legalName: 'KS Electrical & Liaisoning Solution',
  shortName: 'KS Electrical',
  locationName: 'Nashik',
  tagline: 'POWERING YOUR FUTURE',
  taglineSub: 'Professional Electrical, Solar EPC & Liaisoning Solutions',
  heroTagline: 'Powering Your Future – Electrical & Solar Engineering Solutions',
  description:
    'Electrical engineering, Solar EPC and MSEDCL liaisoning coordination services in Nashik for residential, commercial and industrial requirements.',
  phone: '8007089908',
  phoneRaw: '918007089908',
  whatsapp: '918007089908',
  email: 'ksliaisoning@gmail.com',
  address: '',
  addressNote: 'Final office address will be published once confirmed.',
  serviceArea: 'Nashik, Maharashtra and nearby regions',
  mapsUrl: '',
  companyProfilePdfUrl: '',
  siteUrl: '',
  hours: '',
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
  },
}

export const whatsappLink = (message?: string) =>
  `https://wa.me/${companyConfig.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const serviceWhatsappMessages = {
  'electrical-engineering':
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about your Electrical Engineering services.',
  'solar-epc':
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about your Solar EPC solutions.',
  'electrical-drawing-approval':
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about Electrical Drawing & Approval assistance.',
  'msedcl-liaisoning':
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about MSEDCL Liaisoning services.',
  'industrial-electrical':
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about Industrial Electrical services.',
  quotation:
    'Hello KS Electrical & Liaisoning Solution Nashik, I would like to request a quotation for my project.',
  general:
    'Hello KS Electrical & Liaisoning Solution Nashik, I have a project enquiry and would like to discuss my requirements.',
}
