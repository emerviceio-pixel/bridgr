import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { aboutPreview } from '../../data/site'

export default function AboutPreview() {
  return (
    <section id="about" className="section-y scroll-mt-24 overflow-hidden bg-ivory-50">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Image composition */}
        <div className="relative order-2 mb-12 lg:order-1 lg:col-span-6 lg:mb-0">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-[82%] overflow-hidden bg-forest-900">
              <img
                src={aboutPreview.imageMain}
                alt={aboutPreview.imageMainAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-5 left-5 border border-ivory-50/20 bg-forest-950/65 px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-50 backdrop-blur-sm">
                Engineered in-house
              </span>
            </div>

            <div className="absolute -bottom-10 right-0 w-[46%] border-[10px] border-ivory-50 bg-forest-900 shadow-soft sm:-bottom-12">
              <div className="aspect-square overflow-hidden">
                <img
                  src={aboutPreview.imageSmall}
                  alt={aboutPreview.imageSmallAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <span
              className="absolute -left-4 top-8 hidden h-24 w-1 bg-champagne-400 sm:block"
              aria-hidden="true"
            />
          </Reveal>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <Reveal>
            <Eyebrow>{aboutPreview.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
              {aboutPreview.titleLead}{' '}
              <span className="serif-accent text-champagne-600">
                {aboutPreview.titleAccent}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 text-base leading-relaxed text-stone-600 sm:text-lg">
              {aboutPreview.paragraphs[0]}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              {aboutPreview.paragraphs[1]}
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <dl className="mt-8 grid gap-6 border-t border-forest-900/10 pt-8 sm:grid-cols-2">
              {[aboutPreview.mission, aboutPreview.approach].map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-champagne-600">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-forest-900/85">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.32}>
            <Link
              to={aboutPreview.cta.to}
              className="group mt-9 inline-flex items-center gap-2 text-sm font-bold text-forest-900"
            >
              <span className="border-b border-forest-900/30 pb-0.5 transition-colors duration-300 group-hover:border-champagne-500 group-hover:text-forest-600">
                {aboutPreview.cta.label}
              </span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
