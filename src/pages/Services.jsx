import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/ui/PageHero'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import Process from '../components/sections/Process'
import FinalCTA from '../components/sections/FinalCTA'
import { services, servicesPage } from '../data/site'

export default function Services() {
  usePageMeta(
    'Services & Solutions — Lamamda',
    'Explore Lamamda solar services: residential, commercial and industrial solar, battery storage, hybrid systems, maintenance and technical support.',
    { canonical: 'https://lamamda.store/services', robots: 'index, follow' },
  )

  return (
    <>
      <PageHero {...servicesPage.hero} />

      {/* Service index */}
      <nav aria-label="Services index" className="border-b border-forest-900/10 bg-ivory-50">
        <div className="container-x flex flex-wrap gap-2 py-5">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services#${service.id}`}
              className="border border-forest-900/12 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-forest-900/70 transition-colors duration-300 hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50"
            >
              {service.shortTitle}
            </Link>
          ))}
        </div>
      </nav>

      {/* Detailed services */}
      <section className="bg-ivory-50 pb-20 pt-16 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
        <div className="container-x space-y-20 lg:space-y-28">
          {services.map((service, index) => {
            const reversed = index % 2 === 1
            return (
              <article
                key={service.id}
                id={service.id}
                className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                <Reveal
                  className={`lg:row-start-1 ${
                    reversed
                      ? 'lg:col-span-6 lg:col-start-7'
                      : 'lg:col-span-6 lg:col-start-1'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-4 top-4 border border-ivory-50/25 bg-forest-950/55 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ivory-50 backdrop-blur-sm">
                      {service.number} · {service.tagline}
                    </span>
                  </div>
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={`lg:row-start-1 ${
                    reversed
                      ? 'lg:col-span-5 lg:col-start-1'
                      : 'lg:col-span-5 lg:col-start-8'
                  }`}
                >
                  <Eyebrow>{service.shortTitle}</Eyebrow>
                  <h2 className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-forest-900 sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
                    {service.description}
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-forest-900/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-forest-900"
                  >
                    <span className="border-b border-forest-900/30 pb-0.5 transition-colors duration-300 group-hover:border-champagne-500 group-hover:text-forest-600">
                      Discuss this solution
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <Process />
      <FinalCTA />
    </>
  )
}
