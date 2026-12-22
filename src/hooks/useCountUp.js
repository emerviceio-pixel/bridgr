import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Animates a number from 0 to `target` once the element scrolls into view.
 * Respects prefers-reduced-motion by jumping straight to the final value.
 */
export default function useCountUp(target, { decimals = 0, duration = 1.8 } = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    // Reduced-motion users see the final value immediately, with no animation.
    if (reduceMotion) {
      setValue(target)
      return undefined
    }

    if (!inView) return undefined

    const controls = animate(0, target, {
      duration,
      ease: EASE,
      onUpdate: (latest) => setValue(latest),
    })

    return () => controls.stop()
  }, [inView, reduceMotion, target, duration])

  return { ref, display: value.toFixed(decimals) }
}
