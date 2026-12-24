import { useEffect } from 'react'
import { companyConfig } from '../config/company'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | ${companyConfig.name}`

    const setMeta = (selector: string, name: string, content: string, attribute: 'name' | 'property' = 'name') => {
      let tag = document.querySelector<HTMLMetaElement>(selector)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, name)
        document.head.appendChild(tag)
      }
      tag.content = content
    }

    setMeta('meta[name="description"]', 'description', description)
    setMeta('meta[property="og:title"]', 'og:title', document.title, 'property')
    setMeta('meta[property="og:description"]', 'og:description', description, 'property')

    if (companyConfig.siteUrl) {
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = `${companyConfig.siteUrl}${window.location.pathname}`
    }
  }, [title, description])
}
