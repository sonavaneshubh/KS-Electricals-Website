import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  to?: string
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-secondaryText">
        <li>
          <Link to="/" className="hover:text-roseGold transition-colors">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="w-3 h-3 text-roseGold/60" />
            {item.to ? (
              <Link to={item.to} className="hover:text-roseGold transition-colors">{item.label}</Link>
            ) : (
              <span className="text-roseGold">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
