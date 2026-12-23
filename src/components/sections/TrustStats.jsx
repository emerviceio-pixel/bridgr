import { Info } from 'lucide-react'
import Counter from '../ui/Counter'
import Eyebrow from '../ui/Eyebrow'
import Reveal from '../ui/Reveal'
import { stats } from '../../data/site'

export default function TrustStats() {
  return (
    <section
      id="trust"
      aria-label="Lamamda by the numbers"
      className="scroll-mt-24 border-b border-forest-900/10 bg-ivory-100"
    >
      <div className="container-x py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Eyebrow>Credibility, measured</Eyebrow>
          </Reveal>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-12 lg:grid-cols-4 lg:gap-x-0">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className={`border-t border-forest-900/15 pt-6 lg:border-t-0 lg:pt-0 ${
                index > 0 ? 'lg:border-l lg:border-forest-900/15 lg:pl-8' : ''
              }`}
            >
              <div className="flex h-full flex-col">
                <dt className="mt-4">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-forest-900 sm:text-xs">
                    {stat.label}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-stone-500">
                    {stat.detail}
                  </span>
                </dt>
                <dd className="order-first whitespace-nowrap text-4xl font-extrabold leading-none tracking-[-0.045em] text-forest-900 sm:text-6xl lg:text-[4rem]">
                  <Counter
                    value={stat.value}
                    decimals={stat.decimals ?? 0}
                    suffix={stat.suffix}
                    suffixClassName="text-champagne-500"
                  />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
