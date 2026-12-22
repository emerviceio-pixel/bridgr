import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Eyebrow from './Eyebrow'
import { EASE } from './Reveal'

/** Shared inner-page hero with breadcrumb, parallax image and entrance motion. */
export default function PageHero({ eyebrow, title, titleAccent, description, image, imageAlt, breadcrumb }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-forest-950 text-ivory-50">
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduceMotion ? undefined : { y }}
      >
        <img
          src={image}
          alt={imageAlt}
          className="h-[116%] w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/92 via-forest-950/62 to-forest-950/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/95 via-forest-950/15 to-forest-950/55"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="container-x relative flex min-h-[62vh] flex-col justify-end pb-16 pt-36 sm:min-h-[64vh] sm:pb-20 lg:min-h-[68vh] lg:pb-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-100/60"
        >
          <Link to="/" className="transition-colors hover:text-champagne-300">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-ivory-50" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <Eyebrow theme="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-[5rem]">
            {title}{' '}
            {titleAccent && (
              <span className="serif-accent text-champagne-300">{titleAccent}</span>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-100/75 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
