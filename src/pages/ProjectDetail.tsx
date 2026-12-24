import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Calendar, Check, Gauge, MapPin, X } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { getProjectBySlug, projectsData } from '../config/projects'
import { NotFoundPage } from './NotFound'
import { usePageMeta } from '../lib/seo'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug ?? '')
  const [lightbox, setLightbox] = useState<string | null>(null)

  usePageMeta(project ? `${project.title} | KS Electrical Nashik` : 'Project | KS Electrical Nashik', project?.description ?? '')

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  if (!project) return <NotFoundPage />

  const related = projectsData.filter((p) => p.slug !== project.slug).slice(0, 3)

  return (
    <>
      <section className="relative pt-28 pb-16 page-header-warm border-b border-[rgba(184,107,54,0.24)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Projects', to: '/projects' }, { label: project.title }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">{project.category}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-mainText mt-4">{project.title}</h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-sm text-secondaryText">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-roseGold" /> {project.location}</span>
            {project.completionYear && <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4 text-roseGold" /> {project.completionYear}</span>}
            {project.capacity && <span className="inline-flex items-center gap-2"><Gauge className="w-4 h-4 text-roseGold" /> {project.capacity}</span>}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            {project.coverImage && (
              <div
                className="aspect-[16/9] rounded-sm bg-cover bg-center border border-[rgba(184,107,54,0.25)] cursor-pointer"
                style={{ backgroundImage: `url(${project.coverImage})` }}
                onClick={() => setLightbox(project.coverImage!)}
                role="button"
                tabIndex={0}
                aria-label="Open cover image"
              />
            )}
            <div>
              <h2 className="font-display text-3xl font-semibold text-mainText">Project Overview</h2>
              <p className="text-secondaryText leading-relaxed mt-4">{project.description}</p>
            </div>
            {project.scopeOfWork.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-semibold text-mainText">Scope of Work</h2>
                <ul className="mt-5 space-y-3">
                  {project.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-secondaryText text-sm">
                      <Check className="w-4 h-4 text-roseGold shrink-0 mt-0.5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.images && project.images.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-semibold text-mainText mb-5">Project Gallery</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="aspect-[4/3] rounded-sm bg-cover bg-center border border-[rgba(184,107,54,0.2)] hover:border-roseGold/60 transition-colors"
                      style={{ backgroundImage: `url(${img})` }}
                      aria-label={`Open gallery image ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
            {project.beforeAfter && project.beforeAfter.length > 0 && (
              <div>
                <h2 className="font-display text-3xl font-semibold text-mainText mb-5">Before &amp; After</h2>
                <div className="space-y-5">
                  {project.beforeAfter.map((pair, i) => (
                    <div key={i} className="p-4 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-secondaryText font-semibold">Before</span>
                          <button type="button" onClick={() => setLightbox(pair.before)} className="mt-2 block w-full aspect-[4/3] bg-cover bg-center rounded-sm border border-[rgba(184,107,54,0.2)]" style={{ backgroundImage: `url(${pair.before})` }} aria-label="Open before image" />
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.2em] text-roseGold font-semibold">After</span>
                          <button type="button" onClick={() => setLightbox(pair.after)} className="mt-2 block w-full aspect-[4/3] bg-cover bg-center rounded-sm border border-[rgba(184,107,54,0.2)]" style={{ backgroundImage: `url(${pair.after})` }} aria-label="Open after image" />
                        </div>
                      </div>
                      {pair.caption && <p className="text-sm text-secondaryText mt-3">{pair.caption}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.25)] sticky top-28">
              <h3 className="font-display text-xl font-semibold text-mainText mb-4">Project Details</h3>
              <dl className="space-y-3 text-sm">
                <div><dt className="text-secondaryText text-xs uppercase tracking-wider">Category</dt><dd className="text-mainText mt-1">{project.category}</dd></div>
                <div><dt className="text-secondaryText text-xs uppercase tracking-wider">Location</dt><dd className="text-mainText mt-1">{project.location}</dd></div>
                {project.capacity && <div><dt className="text-secondaryText text-xs uppercase tracking-wider">Capacity</dt><dd className="text-mainText mt-1">{project.capacity}</dd></div>}
                {project.completionYear && <div><dt className="text-secondaryText text-xs uppercase tracking-wider">Completion Year</dt><dd className="text-mainText mt-1">{project.completionYear}</dd></div>}
              </dl>
              <Link to="/contact" className="btn-primary btn-block mt-6">
                Discuss a Similar Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {related.length > 0 && (
              <div className="p-6 rounded-sm bg-card border border-[rgba(184,107,54,0.18)]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-roseGold mb-3">More Projects</p>
                <div className="flex flex-col gap-2">
                  {related.map((r) => (
                    <Link key={r.slug} to={`/projects/${r.slug}`} className="text-sm text-secondaryText hover:text-roseGold transition-colors">{r.title} →</Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button type="button" className="absolute top-5 right-5 text-cream hover:text-roseGold" onClick={() => setLightbox(null)} aria-label="Close image">
            <X className="w-7 h-7" />
          </button>
          <img src={lightbox} alt="Project gallery image" className="max-w-full max-h-[85vh] object-contain rounded-sm" />
        </div>
      )}
    </>
  )
}
