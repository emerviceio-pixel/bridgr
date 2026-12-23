import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Check } from 'lucide-react'
import Button from '../ui/Button'
import Eyebrow from '../ui/Eyebrow'
import { EASE } from '../ui/Reveal'
import { hero } from '../../data/site'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export default function Hero() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950 text-ivory-50"
    >
      {/* Background image with subtle parallax */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduceMotion ? undefined : { y }}
      >
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="h-[115%] w-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      {/* Editorial dark overlays */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/95 via-forest-950/70 to-forest-950/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/15 to-forest-950/45"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.12] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-28 sm:pb-12 sm:pt-32 lg:pb-12 lg:pt-36">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-5xl"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow theme="dark">{hero.eyebrow}</Eyebrow>
          </motion.div>

          <h1 className="mt-6 text-[clamp(3.1rem,10.5vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
            <motion.span variants={fadeUp} className="block">
              {hero.titleTop}
            </motion.span>
            <motion.span variants={fadeUp} className="block">
              {hero.titleMid}
            </motion.span>
            <motion.span
              variants={fadeUp}
              className="serif-accent block text-[1.04em] leading-[0.9] text-champagne-300"
            >
              {hero.titleAccent}
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory-100/80 sm:text-lg lg:text-xl"
          >
            {hero.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button to={hero.primaryCta.to} variant="champagne" size="lg">
              {hero.primaryCta.label}
            </Button>
            <Button to={hero.secondaryCta.to} variant="outlineLight" size="lg">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating capability panel */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
          className="absolute bottom-28 right-12 hidden w-[300px] border border-ivory-50/15 bg-forest-950/60 p-6 backdrop-blur-md xl:block"
          aria-label="Lamamda capabilities"
        >
          <p className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-champagne-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-champagne-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-champagne-400" />
            </span>
            {hero.panel.label}
          </p>
          <ul className="mt-5 space-y-3.5">
            {hero.panel.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-snug text-ivory-100/85"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-ivory-50/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory-100/45">
            {hero.sectors}
          </p>
        </motion.aside>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="mt-10 flex items-center justify-between gap-6 border-t border-ivory-50/15 pt-5 lg:mt-12"
        >
          <Link
            to="/#trust"
            className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-ivory-100/60 transition-colors duration-300 hover:text-ivory-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/25 transition-colors duration-300 group-hover:border-champagne-400 group-hover:text-champagne-300">
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </span>
            {hero.scrollLabel}
          </Link>
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory-100/40 sm:block">
            Design · Install · Monitor
          </p>
        </motion.div>
      </div>
    </section>
  )
}
