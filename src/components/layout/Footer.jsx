import { Link } from 'react-router-dom'
import { ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, services, siteConfig } from '../../data/site'

const socialPaths = {
  linkedin:
    'M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.02h4.56V24H.22V8.02zM8.34 8.02h4.37v2.18h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7V24h-4.56v-8.13c0-1.94-.03-4.43-2.7-4.43-2.7 0-3.12 2.11-3.12 4.29V24H8.34V8.02z',
  instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.45.71-2.12 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.71 1.45 1.38 2.12.67.67 1.34 1.08 2.12 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.45-.71 2.12-1.38.67-.67 1.08-1.34 1.38-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.71-1.45-1.38-2.12-.67-.67-1.34-1.08-2.12-1.38-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm7.85-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z',
  x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.63 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.29L17.61 20.65z',
}

function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d={socialPaths[name]} />
    </svg>
  )
}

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
              bridgr designs, installs and maintains solar energy systems for
              homes, businesses and industries — reliable power, engineered end
              to end.
            </p>
            <ul className="mt-7 flex items-center gap-3" aria-label="bridgr on social media">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`bridgr on ${social.label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-50/15 text-ivory-100/70 transition-all duration-300 hover:border-champagne-400 hover:bg-champagne-400 hover:text-forest-950"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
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
