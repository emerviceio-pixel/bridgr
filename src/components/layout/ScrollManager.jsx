import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to top on route change, or to an element when a hash is present. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      let attempts = 0
      let rafId

      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        } else if (attempts < 45) {
          attempts += 1
          rafId = requestAnimationFrame(tryScroll)
        }
      }

      rafId = requestAnimationFrame(tryScroll)
      return () => cancelAnimationFrame(rafId)
    }

    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}
