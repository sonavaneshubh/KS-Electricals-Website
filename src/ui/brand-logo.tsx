import { companyConfig } from '../config/company'

interface BrandLogoProps {
  imageClassName?: string
  darkSurface?: boolean
}

export function BrandLogo({ imageClassName = 'h-10', darkSurface = false }: BrandLogoProps) {
  return (
    <img
      src="/ks-electrical-logo.png"
      alt={`${companyConfig.name} logo`}
      className={`${imageClassName} w-auto object-contain shrink-0 ${darkSurface ? 'brightness-0 invert' : ''}`}
    />
  )
}
