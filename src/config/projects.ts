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
  isFeatured?: boolean
}

export const projectsData: ProjectData[] = []

export const projectCategories = [
  'Electrical Projects',
  'Solar EPC Projects',
  'HT/LT Projects',
  'Industrial Projects',
  'Commercial Projects',
]

export const getProjectBySlug = (slug: string) => projectsData.find((p) => p.slug === slug)
