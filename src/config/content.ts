export interface ClientLogo {
  name: string
  src: string
}

export interface Testimonial {
  name: string
  company: string
  quote: string
}

export interface ClientsData {
  industrial: string[]
  commercial: string[]
  logos: ClientLogo[]
  testimonials: Testimonial[]
}

export const clientsData: ClientsData = {
  industrial: [],
  commercial: [],
  logos: [],
  testimonials: [],
}

export interface GalleryItem {
  src: string
  caption: string
}

export interface GalleryCategory {
  title: string
  items: GalleryItem[]
}

export const galleryCategories: GalleryCategory[] = [
  { title: 'Electrical Work Photos', items: [] },
  { title: 'Solar Installation Photos', items: [] },
  { title: 'Office Photos', items: [] },
  { title: 'Project Site Photos', items: [] },
  { title: 'Testing & Commissioning Photos', items: [] },
]

export interface CompanyDocument {
  name: string
  detail: string
  fileUrl?: string
  publishNote?: string
}

export const companyDocuments: CompanyDocument[] = [
  {
    name: 'Company Profile PDF',
    detail: 'Company overview, services and contact information.',
  },
  {
    name: 'Udyam Certificate',
    detail: 'Published only if registered and a clear redacted copy is available.',
  },
  {
    name: 'Shop Act Certificate',
    detail: 'Published only if available and verified.',
  },
  {
    name: 'GST Certificate',
    detail: 'Published only if applicable and available.',
    publishNote: 'Sensitive identification numbers are redacted before publishing.',
  },
  {
    name: 'Electrical Licence / Relevant Permits',
    detail: 'Information on applicable licences and permits is published only when verified.',
  },
  {
    name: 'ISO Certificate',
    detail: 'Displayed only after the certificate is actually awarded.',
  },
]
