import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import Button from '../ui/Button'
import { EASE } from '../ui/Reveal'
import { navLinks, siteConfig } from '../../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock body scroll + close on Escape while the menu is open
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // While the dark mobile drawer is open, keep the bar content light so the
  // logo and close button stay visible above it.
  const darkBar = scrolled && !open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/*
        Visual bar background as a sibling layer — applying backdrop-blur to
        the header itself would turn it into a containing block for the
        fixed-position mobile menu and clip the menu to the bar height.
      */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-500 ${
          darkBar
            ? 'bg-ivory-50/95 shadow-[0_1px_0_0_rgba(12,27,20,0.08)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      />
      <div
        className={`container-x relative z-50 flex h-20 items-center justify-between transition-colors duration-500 lg:h-[88px] ${
          darkBar ? 'text-forest-900' : 'text-ivory-50'
        }`}
      >
        <Logo onClick={() => setOpen(false)} />

        {/* Desktop navigation */}
        <div className="hidden items-center gap-10 lg:flex">
          <nav aria-label="Primary" className="flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `group relative py-2 text-sm font-semibold tracking-[-0.005em] transition-colors duration-300 ${
                    darkBar
                      ? isActive
                        ? 'text-forest-900'
                        : 'text-forest-900/60 hover:text-forest-900'
                      : isActive
                        ? 'text-ivory-50'
                        : 'text-ivory-100/70 hover:text-ivory-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-champagne-400 transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <Button
            to="/contact"
            variant={darkBar ? 'primary' : 'champagne'}
            size="sm"
            className="px-5 py-3"
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
            darkBar
              ? 'border-forest-900/15 text-forest-900 hover:border-forest-900/40'
              : 'border-ivory-50/25 text-ivory-50 hover:border-ivory-50/60'
          }`}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-forest-950 text-ivory-50 lg:hidden"
          >
            <div
              className="grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
              aria-hidden="true"
            />
            <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-forest-700/40 blur-3xl" aria-hidden="true" />

            <div className="container-x relative flex h-full flex-col overflow-y-auto pb-10 pt-28">
              <nav aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      delay: 0.06 + index * 0.055,
                      duration: 0.5,
                      ease: EASE,
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between border-b border-ivory-50/10 py-5 text-3xl font-extrabold tracking-[-0.03em] transition-colors duration-300 sm:text-4xl ${
                          isActive
                            ? 'text-champagne-300'
                            : 'text-ivory-50 hover:text-champagne-300'
                        }`
                      }
                    >
                      {link.label}
                      <span className="text-[11px] font-semibold tracking-[0.22em] text-ivory-100/30">
                        0{index + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
                className="mt-auto space-y-7 pt-10"
              >
                <Button
                  to="/contact"
                  variant="champagne"
                  size="lg"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Get a Quote
                </Button>

                <div className="flex flex-col gap-2.5 text-sm text-ivory-100/70">
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                    <span className="flex flex-col gap-1.5">
                      {siteConfig.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="transition-colors hover:text-champagne-300"
                        >
                          {phone.label}
                        </a>
                      ))}
                    </span>
                  </div>
                  <a
                    href={siteConfig.emailHref}
                    className="transition-colors hover:text-champagne-300"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
