import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, FolderOpen, Search } from 'lucide-react'
import { Breadcrumb } from '../components/common/Breadcrumb'
import { projectsData, projectCategories } from '../config/projects'
import { cn } from '../lib/utils'
import { usePageMeta } from '../lib/seo'

export function ProjectsPage() {
  usePageMeta('Our Projects | KS Electrical & Liaisoning Solution Nashik', 'Client-approved electrical, solar EPC and liaisoning projects from KS Electrical & Liaisoning Solution Nashik. Project photos and details published with permission.')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <>
      <section className="relative pt-28 pb-20 page-header-warm border-b border-[rgba(184,107,54,0.24)] overflow-hidden">
        <div className="absolute inset-0 hero-glow" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Our Projects' }]} />
          <span className="text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">Portfolio</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-mainText mt-4 leading-tight">
            Project Portfolio
          </h1>
          <p className="text-secondaryText text-base sm:text-lg mt-5 max-w-2xl leading-relaxed">
            Verified electrical, solar EPC and HT/LT liaisoning projects will be showcased here once approved for publication.
          </p>
        </div>
      </section>

      <section className="py-14 bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-10">
            <div className="flex flex-wrap gap-2">
              {['All', ...projectCategories].map((cat) => (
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
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-secondaryText absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search projects"
                className="w-full pl-9 pr-4 py-2.5 rounded-sm bg-card border border-[rgba(184,107,54,0.2)] text-sm text-mainText placeholder-secondaryText focus:outline-none focus:border-roseGold/60"
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="group rounded-sm bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden hover:border-roseGold/50 transition-colors"
                >
                  <div
                    className="h-52 bg-cover bg-center bg-background-secondary"
                    style={project.coverImage ? { backgroundImage: `url(${project.coverImage})` } : undefined}
                  />
                  <div className="p-6">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-roseGold">{project.category}</span>
                    <h2 className="font-display text-xl font-semibold text-mainText mt-2 group-hover:text-roseGold transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-secondaryText mt-2 line-clamp-2">{project.description}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-xs font-medium text-roseGold">
                      View Project <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-sm bg-card border border-[rgba(184,107,54,0.18)] p-12 sm:p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-roseGold/10 border border-roseGold/25 flex items-center justify-center mx-auto mb-6">
                <FolderOpen className="w-7 h-7 text-roseGold/70" strokeWidth={1.4} />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-mainText mb-3">
                {projectsData.length === 0 ? 'Projects Coming Soon' : 'No Matching Projects'}
              </h2>
              <p className="text-secondaryText text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                {projectsData.length === 0
                  ? 'We publish project details only with client approval. Verified case studies will appear here once available. We do not present fictional projects as completed client work.'
                  : 'Try adjusting your category filter or search term.'}
              </p>
              <Link to="/contact" className="btn-primary mt-7">
                Discuss Your Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-background-secondary border-t border-[rgba(184,107,54,0.25)]">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-mainText">Have a Project in Mind?</h2>
          <p className="text-secondaryText mt-3 leading-relaxed">Our team can discuss your technical requirements and prepare a quotation.</p>
          <Link to="/contact" className="btn-primary mt-7">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
