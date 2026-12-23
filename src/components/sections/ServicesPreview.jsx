import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Factory,
  House,
  Wrench,
  Zap,
} from 'lucide-react'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { services } from '../../data/site'

const iconMap = {
  House,
  Building2,
  Factory,
  BatteryCharging,
  Zap,
  Wrench,
}

const featured = services.slice(0, 2)
const compact = services.slice(2)

export default function ServicesPreview() {
  return (
    <section id="services" className="section-y scroll-mt-24 bg-ivory-100">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
                Solar solutions,{' '}
                <span className="serif-accent text-champagne-600">
                  engineered end to end.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="max-w-sm lg:pb-1">
            <p className="text-base leading-relaxed text-stone-600">
              From the first site visit to long-term monitoring, every Lamamda
              system is designed, installed and supported by one accountable
              team.
            </p>
            <Link
              to="/services"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest-900"
            >
              <span className="border-b border-forest-900/30 pb-0.5 transition-colors duration-300 group-hover:border-champagne-500">
                Explore all services
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* Featured services */}
        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          {featured.map((service, index) => (
            <Reveal
              key={service.id}
              delay={index * 0.1}
              className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <article className="group relative flex h-[440px] flex-col justify-end overflow-hidden bg-forest-900 text-ivory-50 sm:h-[500px] lg:h-[560px]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/45 to-forest-950/5"
                  aria-hidden="true"
                />
                <div className="relative p-7 sm:p-9 lg:p-10">
                  <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-champagne-300">
                    <span>{service.number}</span>
                    <span className="h-px w-6 bg-champagne-300/60" aria-hidden="true" />
                    <span>{service.tagline}</span>
                  </p>
                  <h3 className="mt-4 max-w-md text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl lg:text-[2.1rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-100/75 sm:text-[15px]">
                    {service.summary}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ivory-50"
                  >
                    <span className="border-b border-ivory-50/30 pb-0.5 transition-colors duration-300 group-hover:border-champagne-300 group-hover:text-champagne-300">
                      Learn More
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Supporting services */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {compact.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Wrench
            return (
              <Reveal key={service.id} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col border border-forest-900/12 bg-ivory-50 p-6 transition-all duration-300 hover:border-forest-900/30 hover:shadow-card sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-forest-900/12 text-forest-700 transition-colors duration-300 group-hover:border-champagne-500 group-hover:bg-champagne-400 group-hover:text-forest-950">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-2xl italic text-forest-900/25">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold leading-snug tracking-[-0.015em] text-forest-900">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {service.summary}
                  </p>
                  <Link
                    to={`/services#${service.id}`}
                    className="group/link mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-900"
                  >
                    <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-champagne-500">
                      Learn More
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
