import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/ui/PageHero'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import ContactForm from '../components/forms/ContactForm'
import { contactPage, siteConfig } from '../data/site'

export default function Contact() {
  usePageMeta(
    'Contact — Lamamda',
    'Talk to Lamamda about your solar project. Call, email or send an enquiry and a solar specialist will respond within one business day.',
    { canonical: 'https://lamamda.store/contact', robots: 'index, follow' },
  )

  const contactItems = [
    {
      icon: Phone,
      label: 'Call us',
      links: siteConfig.phones,
    },
    {
      icon: Mail,
      label: 'Email us',
      value: siteConfig.email,
      href: siteConfig.emailHref,
    },
    {
      icon: MapPin,
      label: 'Visit us',
      value: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    },
    {
      icon: Clock,
      label: 'Office hours',
      value: siteConfig.hours,
    },
  ]

  return (
    <>
      <PageHero {...contactPage.hero} />

      {/* Contact panel + form */}
      <section className="relative z-10 -mt-12 pb-20 sm:-mt-16 lg:pb-28">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* Details */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden bg-forest-900 p-8 text-ivory-50 sm:p-10">
              <div
                className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
                aria-hidden="true"
              />
              <div className="relative">
                <Eyebrow theme="dark">Contact details</Eyebrow>
                <h2 className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
                  Speak with a solar{' '}
                  <span className="serif-accent text-champagne-300">specialist.</span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-100/70 sm:text-base">
                  Tell us what you are planning — a new installation, storage
                  upgrade or a second opinion. We will point you in the right
                  direction.
                </p>

                <ul className="mt-8">
                  {contactItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <li
                        key={item.label}
                        className="flex gap-4 border-t border-ivory-50/10 py-5"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ivory-50/15 text-champagne-300">
                          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ivory-100/45">
                            {item.label}
                          </p>
                          {item.links ? (
                            <span className="mt-1 flex flex-col gap-1.5">
                              {item.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  className="text-sm font-semibold text-ivory-50 transition-colors duration-300 hover:text-champagne-300 sm:text-[15px]"
                                >
                                  {link.label}
                                </a>
                              ))}
                            </span>
                          ) : item.href ? (
                            <a
                              href={item.href}
                              className="mt-1 block text-sm font-semibold text-ivory-50 transition-colors duration-300 hover:text-champagne-300 sm:text-[15px]"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm font-semibold leading-relaxed text-ivory-50 sm:text-[15px]">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <p className="mt-6 text-xs leading-relaxed text-ivory-100/45">
                  Prefer to write? Use the form and we will reply within one
                  business day.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full border border-forest-900/10 bg-ivory-50 shadow-soft">
              <div className="border-b border-forest-900/10 px-8 pb-6 pt-8 sm:px-10 sm:pt-10 lg:px-12">
                <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-forest-900 sm:text-3xl">
                  Request a consultation
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Share a few details and we will come back with clear next
                  steps. No obligation.
                </p>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* What happens next */}
      <section className="border-t border-forest-900/10 bg-ivory-100">
        <div className="container-x py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>What happens next</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-forest-900 sm:text-4xl">
                Three clear steps to your{' '}
                <span className="serif-accent text-champagne-600">
                  tailored proposal.
                </span>
              </h2>
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {contactPage.nextSteps.map((step, index) => (
              <Reveal
                key={step.number}
                as="li"
                delay={index * 0.08}
                className="border-t border-forest-900/15 pt-6"
              >
                <span className="font-serif text-3xl italic text-champagne-600">
                  {step.number}
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-[-0.015em] text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
