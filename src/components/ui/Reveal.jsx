import { motion, useReducedMotion } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

/**
 * Gentle fade + rise as an element enters the viewport.
 * Falls back to static, fully visible content for prefers-reduced-motion users.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
  duration = 0.75,
  once = true,
  amount = 0.2,
  as = 'div',
}) {
  const reduceMotion = useReducedMotion()
  const Component = motion[as] ?? motion.div

  if (reduceMotion) {
    return <Component className={className}>{children}</Component>
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Component>
  )
}
