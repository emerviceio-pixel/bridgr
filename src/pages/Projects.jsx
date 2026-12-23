import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info, MapPin } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/ui/PageHero'
import Reveal, { EASE } from '../components/ui/Reveal'
import FinalCTA from '../components/sections/FinalCTA'
import { projects, projectsNote, projectsPage } from '../data/site'

const tileLayout = [
  { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
  { span: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
  { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
  { span: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-5', aspect: 'aspect-[4/5]' },
  { span: 'lg:col-span-7', aspect: 'aspect-[16/11]' },
]

export default function Projects() {
  usePageMeta(
    'Projects — Lamamda',
    'Explore solar installations delivered by Lamamda across residential, commercial, industrial and storage projects.',
  )

  const [filter, setFilter] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    [],
  )

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  )

  return (
    <>
      <PageHero {...projectsPage.hero} />

      <section className="section-y bg-ivory-50">
        <div className="container-x">
          {/* Filter bar */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={`rounded-full border px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                    filter === category
                      ? 'border-forest-900 bg-forest-900 text-ivory-50'
                      : 'border-forest-900/15 text-forest-900/65 hover:border-forest-900/40 hover:text-forest-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p
              role="status"
              aria-live="polite"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
            >
              {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          <Reveal delay={0.05}>
            <p className="mt-5 flex max-w-2xl items-start gap-2.5 text-xs leading-relaxed text-stone-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-600" aria-hidden="true" />
              <span>{projectsNote}</span>
            </p>
          </Reveal>

          {/* Gallery */}
          <motion.div
            layout
            className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-y-16"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => {
                const layout = tileLayout[index % tileLayout.length]
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: EASE, delay: index * 0.04 }}
                    className={`group ${layout.span}`}
                  >
                    <div className={`relative overflow-hidden bg-forest-900 ${layout.aspect}`}>
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        decoding="async"
                        style={project.objectPosition ? { objectPosition: project.objectPosition } : undefined}
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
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

                    <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-forest-900 sm:text-[1.7rem]">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                      {project.description}
                    </p>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
