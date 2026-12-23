import {
  BadgeCheck,
  DraftingCompass,
  Gauge,
  HardHat,
  Headphones,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { whyChooseUs } from '../../data/site'

const iconMap = {
  DraftingCompass,
  BadgeCheck,
  HardHat,
  Gauge,
  Headphones,
  SlidersHorizontal,
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-lamamda"
      className="section-y relative scroll-mt-24 overflow-hidden bg-forest-900 text-ivory-50"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-forest-700/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Sticky intro */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow theme="dark">Why Lamamda</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                Built on engineering.{' '}
                <span className="serif-accent text-champagne-300">
                  Backed by discipline.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-ivory-100/70 sm:text-lg">
                Clean energy only creates lasting value when it is designed
                properly, installed carefully and supported for the long term.
                That is exactly where we focus.
              </p>
            </Reveal>

            <Reveal delay={0.24} className="mt-10 hidden lg:block">
              <div className="relative aspect-[4/3] overflow-hidden border border-ivory-50/10">
                <img
                  src={whyChooseUs.image}
                  alt={whyChooseUs.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-forest-950/25" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory-100/40">
                {whyChooseUs.imageCaption}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Advantages */}
        <div className="lg:col-span-6 lg:col-start-7">
          <ul className="border-t border-ivory-50/12">
            {whyChooseUs.items.map((item, index) => {
              const Icon = iconMap[item.icon] ?? ShieldCheck
              return (
                <Reveal
                  key={item.title}
                  as="li"
                  delay={index * 0.06}
                  className="group border-b border-ivory-50/12"
                >
                  <div className="grid grid-cols-[auto_1fr] gap-5 py-7 sm:gap-8 sm:py-8">
                    <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center border border-ivory-50/15 text-ivory-100/80 transition-colors duration-300 group-hover:border-champagne-400 group-hover:bg-champagne-400/10 group-hover:text-champagne-300">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-champagne-300/70">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-xl font-bold tracking-[-0.015em] sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-ivory-100/65 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
