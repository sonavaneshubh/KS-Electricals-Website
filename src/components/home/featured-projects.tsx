import { Link } from 'react-router-dom'
import { ArrowRight, FolderOpen } from 'lucide-react'
import { projectsData } from '../../config/projects'

export function FeaturedProjects() {
  const featured = projectsData.filter((p) => p.isFeatured).slice(0, 3)

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-roseGold font-semibold">
              <span className="w-6 h-0.5 bg-roseGold rounded-full" /> Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-mainText mt-4">
              Featured Projects
            </h2>
          </div>
          <Link to="/projects" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-sm border border-roseGold/30 bg-card text-sm font-semibold text-roseGold hover:text-lightGold sm:border-0 sm:bg-transparent sm:p-0 transition-colors">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group rounded-lg bg-card border border-[rgba(184,107,54,0.18)] overflow-hidden card-hover"
              >
                <div
                  className="h-52 bg-cover bg-center"
                  style={{ backgroundImage: project.coverImage ? `url(${project.coverImage})` : undefined }}
                />
                <div className="p-6">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-roseGold font-semibold">{project.category}</span>
                  <h3 className="font-display text-xl font-bold text-mainText mt-2">{project.title}</h3>
                  <p className="text-sm text-secondaryText mt-2">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-card border border-[rgba(184,107,54,0.22)] p-7 sm:p-14 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#E7D8C5] border border-roseGold/30 flex items-center justify-center mx-auto mb-6">
              <FolderOpen className="w-7 h-7 text-roseGold" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-2xl font-bold text-mainText mb-3">
              Project Portfolio
            </h3>
            <p className="text-secondaryText text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Client-approved project photos, capacities and locations will be published here after permission. We do not present fictional projects as completed client work.
            </p>
            <Link to="/contact" className="btn-primary mt-7">
              Discuss Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
