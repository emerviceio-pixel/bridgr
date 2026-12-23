import { Link } from 'react-router-dom'
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, services, siteConfig } from '../../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory-100">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-forest-700/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo className="text-ivory-50" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory-100/60">
              Lamamda designs, installs and maintains solar energy systems for
              homes, businesses and industries — reliable power, engineered end
              to end.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore" className="lg:col-span-2 lg:col-start-5">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-300/80">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-100/65 transition-colors duration-300 hover:text-ivory-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer — services" className="lg:col-span-3 lg:col-start-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-300/80">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-ivory-100/65 transition-colors duration-300 hover:text-ivory-50"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3 lg:col-start-10">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-champagne-300/80">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ivory-100/65">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                <span className="flex flex-col gap-1.5">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="transition-colors duration-300 hover:text-ivory-50"
                    >
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-start gap-3 transition-colors duration-300 hover:text-ivory-50"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-ivory-50/10 py-7 text-xs text-ivory-100/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="hidden sm:block">Engineered for a cleaner tomorrow.</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-ivory-100/60 transition-colors duration-300 hover:text-champagne-300"
            >
              Back to top
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ivory-50/15 transition-colors duration-300 group-hover:border-champagne-400">
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
