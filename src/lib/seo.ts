import { useEffect } from 'react'
import { companyConfig } from '../config/company'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | ${companyConfig.name}`
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.name = 'description'
      document.head.appendChild(tag)
    }
    tag.content = description
  }, [title, description])
}
