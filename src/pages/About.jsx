import { DraftingCompass, Handshake, Leaf, ShieldCheck } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/ui/PageHero'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import FinalCTA from '../components/sections/FinalCTA'
import { aboutPage } from '../data/site'

const valueIcons = {
  ShieldCheck,
  DraftingCompass,
  Handshake,
  Leaf,
}

export default function About() {
  usePageMeta(
    'About Us — Lamamda',
    'Learn about Lamamda: our story, mission and the engineering discipline behind our solar energy solutions for homes, businesses and industries.',
    { canonical: 'https://lamamda.store/about', robots: 'index, follow' },
  )

  const { hero, story, pillars, values } = aboutPage

  return (
    <>
      <PageHero {...hero} />

      {/* Story */}
      <section className="section-y bg-ivory-50">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>{story.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
                {story.title}{' '}
                <span className="serif-accent text-champagne-600">
                  {story.titleAccent}
                </span>
              </h2>
            </Reveal>
            <div className="mt-7 space-y-5">
              {story.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.12 + index * 0.06}>
                  <p className="text-base leading-relaxed text-stone-600 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Image composition */}
          <div className="relative mb-12 lg:col-span-5 lg:col-start-8 lg:mb-0">
            <Reveal className="relative">
              <div className="relative aspect-[4/5] w-[84%] overflow-hidden bg-forest-900">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 right-0 w-[48%] border-[10px] border-ivory-50 bg-forest-900 shadow-soft sm:-bottom-12">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={story.imageSmall}
                    alt={story.imageSmallAlt}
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
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative overflow-hidden bg-forest-900 text-ivory-50">
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="container-x relative grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
          {pillars.map((pillar, index) => (
            <Reveal
              key={pillar.label}
              delay={index * 0.1}
              className={index > 0 ? 'lg:border-l lg:border-ivory-50/12 lg:pl-16' : ''}
            >
              <Eyebrow theme="dark">{pillar.label}</Eyebrow>
              <h3 className="mt-5 max-w-md text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                {pillar.title}
              </h3>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ivory-100/70 sm:text-lg">
                {pillar.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-y bg-ivory-100">
        <div className="container-x">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>What guides us</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
                Principles behind{' '}
                <span className="serif-accent text-champagne-600">
                  every system.
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = valueIcons[value.icon] ?? ShieldCheck
              return (
                <Reveal
                  key={value.title}
                  delay={index * 0.08}
                  className="border-t border-forest-900/15 pt-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-forest-900/12 text-forest-700">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-2xl italic text-forest-900/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.015em] text-forest-900">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {value.text}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
