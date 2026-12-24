import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { usePageMeta } from '../lib/seo'

export function NotFoundPage() {
  usePageMeta('Page Not Found', 'The requested page could not be found on the KS Electrical & Liaisoning Solution website.')

  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-background px-5 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-lg text-center">
        <span className="font-display text-7xl font-bold text-roseGold/70">404</span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-mainText mt-4">Page Not Found</h1>
        <p className="text-secondaryText mt-4 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
