import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { processSteps } from '../../data/site'

export default function Process() {
  return (
    <section id="process" className="section-y scroll-mt-24 bg-ivory-100">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>How we work</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-forest-900 sm:text-5xl">
              A clear path from first visit to{' '}
              <span className="serif-accent text-champagne-600">
                grid connection.
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mt-14 lg:mt-20">
          {/* Horizontal connector (desktop) */}
          <span
            className="absolute left-0 right-0 top-0 hidden h-px bg-forest-900/15 lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-0 lg:grid-cols-5 lg:gap-8">
            {processSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative border-l border-forest-900/15 pb-9 pl-8 last:pb-0 lg:border-l-0 lg:pb-0 lg:pl-0 lg:pt-10"
              >
                <span
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-champagne-500 ring-4 ring-ivory-100 lg:left-0 lg:top-[-5px]"
                  aria-hidden="true"
                />
                <Reveal delay={index * 0.08}>
                  <span className="font-serif text-3xl italic text-champagne-600">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-[-0.015em] text-forest-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
