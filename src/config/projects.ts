export interface ProjectData {
  slug: string
  title: string
  category: string
  location: string
  description: string
  scopeOfWork: string[]
  capacity?: string
  completionYear?: string
  coverImage?: string
  images?: string[]
  beforeAfter?: { before: string; after: string; caption?: string }[]
  isFeatured?: boolean
}

export const projectsData: ProjectData[] = []

export const projectCategories = [
  'Residential Solar Projects',
  'Commercial Solar Projects',
  'Industrial Solar Projects',
  'HT / LT Projects',
  'Electrical Installation Projects',
  'MSEDCL Liaisoning Projects',
]

export const getProjectBySlug = (slug: string) => projectsData.find((p) => p.slug === slug)
