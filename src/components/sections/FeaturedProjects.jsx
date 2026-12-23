import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/site'

const layouts = [
  { wrapper: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
  { wrapper: 'lg:col-span-5 lg:mt-20', aspect: 'aspect-[4/5]' },
  { wrapper: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { wrapper: 'lg:col-span-7 lg:mt-16', aspect: 'aspect-[16/11]' },
]

export default function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured).slice(0, 4)

  return (
    <section id="projects" className="section-y scroll-mt-24 bg-ivory-50">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Featured projects</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
                Selected work,{' '}
                <span className="serif-accent text-champagne-600">
                  built to last.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="max-w-sm lg:pb-1">
            <p className="text-base leading-relaxed text-stone-600">
              Every installation is a long-term commitment. These are a few
              recent systems designed, delivered and supported by Lamamda.
            </p>
            <Link
              to="/projects"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest-900"
            >
              <span className="border-b border-forest-900/30 pb-0.5 transition-colors duration-300 group-hover:border-champagne-500">
                View all projects
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* Editorial gallery */}
        <div className="mt-12 grid gap-x-6 gap-y-14 lg:mt-20 lg:grid-cols-12 lg:gap-y-6">
          {featured.map((project, index) => {
            const layout = layouts[index % layouts.length]
            return (
              <Reveal
                key={project.id}
                delay={(index % 2) * 0.1}
                className={layout.wrapper}
              >
                <article className="group">
                  <div className={`relative overflow-hidden bg-forest-900 ${layout.aspect}`}>
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      style={project.objectPosition ? { objectPosition: project.objectPosition } : undefined}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-forest-950/0 transition-colors duration-500 group-hover:bg-forest-950/15"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 border border-ivory-50/25 bg-forest-950/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory-50 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                      {project.location}
                    </span>
                    <span className="h-px w-5 bg-forest-900/25" aria-hidden="true" />
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-forest-900 sm:text-[1.7rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                    {project.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
