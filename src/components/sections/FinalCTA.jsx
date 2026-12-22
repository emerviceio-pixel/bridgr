import { PhoneCall } from 'lucide-react'
import Button from '../ui/Button'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { finalCta, siteConfig } from '../../data/site'

export default function FinalCTA() {
  return (
    <section
      id="contact-cta"
      className="relative isolate overflow-hidden bg-forest-950 text-ivory-50"
    >
      <img
        src={finalCta.image}
        alt={finalCta.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-forest-950/72" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/20 to-forest-950/40"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="container-x relative py-24 text-center sm:py-32 lg:py-40">
        <Reveal>
          <Eyebrow theme="dark" className="justify-center">
            {finalCta.eyebrow}
          </Eyebrow>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {finalCta.titleLead}{' '}
            <span className="serif-accent text-champagne-300">
              {finalCta.titleAccent}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory-100/75 sm:text-lg">
            {finalCta.description}
          </p>
        </Reveal>

        <Reveal
          delay={0.24}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button to={finalCta.cta.to} variant="champagne" size="lg">
            {finalCta.cta.label}
          </Button>
          <Button
            href={siteConfig.phones[0].href}
            variant="outlineLight"
            size="lg"
            icon={PhoneCall}
            iconPosition="left"
          >
            Call {siteConfig.phones[0].label}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
