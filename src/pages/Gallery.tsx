import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon, ShieldCheck, X } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { galleryCategories } from '../config/content'
import { cn } from '../lib/utils'
import { useLanguage } from '../config/i18n'
import { usePageMeta } from '../lib/seo'

export function GalleryPage() {
  const { t } = useLanguage()
  const [category, setCategory] = useState('All')
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null)

  usePageMeta('Gallery', 'Electrical work, solar installation, office, project site and testing & commissioning photos of KS Electrical & Liaisoning Solution Nashik.')

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const categories = useMemo(() => ['All', ...galleryCategories.map((c) => c.title)], [])
  const visible = useMemo(
    () => (category === 'All' ? galleryCategories : galleryCategories.filter((c) => c.title === category)),
    [category]
  )
  const totalImages = galleryCategories.reduce((sum, c) => sum + c.items.length, 0)

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.25)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: t('nav.gallery') }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">{t('nav.gallery')}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 max-w-3xl leading-tight">
            Project Gallery
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Electrical work, solar installations, office, project sites and testing &amp; commissioning photographs.
          </p>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.25)] p-6 sm:p-8 flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-roseGold shrink-0 mt-0.5" />
            <p className="text-sm text-secondaryText leading-relaxed">
              Site and project photographs are published only after confirming client permission and removing any sensitive information such as bills, meter numbers or personal identification.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-sm text-xs sm:text-sm font-medium border transition-colors',
                  category === cat
                    ? 'bg-roseGold text-white border-roseGold shadow-sm'
                    : 'bg-card text-secondaryText border-[rgba(184,107,54,0.2)] hover:text-roseGold hover:border-roseGold/50'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {totalImages > 0 ? (
            <div className="space-y-12">
              {visible.map((group) => (
                <div key={group.title}>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-mainText mb-5">{group.title}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {group.items.map((item, i) => (
                      <button
                        key={`${item.src}-${i}`}
                        type="button"
                        onClick={() => setLightbox(item)}
                        className="group aspect-[4/3] rounded-sm overflow-hidden bg-card border border-[rgba(184,107,54,0.2)] hover:border-roseGold/50 transition-colors"
                      >
                        <img src={item.src} alt={item.caption} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.2)] p-10 sm:p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E7D8C5] border border-[rgba(184,107,54,0.25)] flex items-center justify-center mx-auto mb-6">
                <ImageIcon className="w-7 h-7 text-roseGold" strokeWidth={1.5} />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-mainText mb-3">
                Photos Coming Soon
              </h2>
              <p className="text-secondaryText text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Verified electrical work, solar installation, office, site and testing photos will be added here once approved for publication.
              </p>
              <Link to="/contact" className="btn-primary mt-7">
                {t('common.contactUs')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-cream hover:text-roseGold"
            onClick={() => setLightbox(null)}
            aria-label="Close image"
          >
            <X className="w-7 h-7" />
          </button>
          <div className="text-center max-w-5xl">
            <img src={lightbox.src} alt={lightbox.caption} className="max-w-full max-h-[80vh] object-contain rounded-sm mx-auto" />
            {lightbox.caption && <p className="text-sm text-cream/80 mt-3">{lightbox.caption}</p>}
          </div>
        </div>
      )}
    </>
  )
}
