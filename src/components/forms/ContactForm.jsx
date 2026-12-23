import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, ChevronDown, LoaderCircle, Send } from 'lucide-react'
import Button from '../ui/Button'
import { contactPage } from '../../data/site'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

const validators = {
  name: (value) =>
    !value.trim()
      ? 'Please enter your full name.'
      : value.trim().length < 2
        ? 'Please enter at least 2 characters.'
        : '',
  email: (value) => {
    if (!value.trim()) return 'Please enter your email address.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? ''
      : 'Please enter a valid email address.'
  },
  phone: (value) =>
    value.trim() && !/^[+\d][\d\s().-]{6,}$/.test(value.trim())
      ? 'Please enter a valid phone number.'
      : '',
  service: (value) => (!value ? 'Please select a service.' : ''),
  message: (value) => {
    if (!value.trim()) return 'Please tell us a little about your project.'
    return value.trim().length < 20
      ? 'Please add a little more detail (at least 20 characters).'
      : ''
  },
}

function validateAll(values) {
  const nextErrors = {}
  Object.entries(validators).forEach(([field, validate]) => {
    const message = validate(values[field] ?? '')
    if (message) nextErrors[field] = message
  })
  return nextErrors
}

function Field({ id, label, error, required = false, className = '', children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-forest-900"
      >
        {label}
        {required && (
          <span className="ml-1 text-champagne-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-[#9c3b2e]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success
  const [submittedName, setSubmittedName] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const successHeadingRef = useRef(null)

  useEffect(() => {
    if (status === 'success') successHeadingRef.current?.focus()
  }, [status])

  const fieldClass = (field) =>
    `w-full rounded-none border bg-ivory-50 px-4 py-3.5 text-sm text-forest-900 placeholder:text-stone-400 transition-colors duration-200 ${
      errors[field]
        ? 'border-[#9c3b2e] focus:border-[#9c3b2e]'
        : 'border-forest-900/15 focus:border-forest-900'
    }`

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (errors[name]) {
      const message = validators[name]?.(value) ?? ''
      setErrors((prev) => {
        const next = { ...prev }
        if (message) next[name] = message
        else delete next[name]
        return next
      })
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    if (!value.trim() || !validators[name]) return

    const message = validators[name](value)
    setErrors((prev) => {
      const next = { ...prev }
      if (message) next[name] = message
      else delete next[name]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Honeypot: silently accept bot submissions without processing
    if (honeypot) {
      setStatus('success')
      return
    }

    const nextErrors = validateAll(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    setStatus('submitting')
    setSubmittedName(values.name.trim().split(/\s+/)[0])

    // ------------------------------------------------------------------
    // TODO: FORM INTEGRATION POINT
    // Replace this simulated submission with a real request, e.g.:
    //
    // await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(values),
    // })
    //
    // Validate the response and surface errors to the user.
    // ------------------------------------------------------------------
    await new Promise((resolve) => setTimeout(resolve, 900))

    setStatus('success')
    setValues(initialValues)
    setErrors({})
  }

  const resetForm = () => {
    setStatus('idle')
    setSubmittedName('')
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col items-start justify-center p-8 sm:p-10 lg:p-12"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-900 text-champagne-300">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 text-2xl font-extrabold tracking-[-0.02em] text-forest-900 outline-none sm:text-3xl"
        >
          Thank you{submittedName ? `, ${submittedName}` : ''}.
        </h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-stone-600">
          Your enquiry has been received. A Lamamda solar specialist will review
          your details and get back to you within one business day.
        </p>
        <p className="mt-6 max-w-md text-xs leading-relaxed text-stone-500">
          Demonstration mode — this form is not yet connected to an inbox.
          Connect your endpoint at the marked integration point in{' '}
          <code className="font-semibold text-forest-900">ContactForm.jsx</code>.
        </p>
        <Button variant="primary" className="mt-8" onClick={resetForm}>
          Send another enquiry
        </Button>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form noValidate onSubmit={handleSubmit} className="p-8 sm:p-10 lg:p-12">
      {/* Honeypot field — hidden from assistive technology and keyboard users */}
      <div className="hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" required error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={fieldClass('name')}
          />
        </Field>

        <Field id="contact-email" label="Email address" required error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={fieldClass('email')}
          />
        </Field>

        <Field id="contact-phone" label="Phone number" error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Optional"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={fieldClass('phone')}
          />
        </Field>

        <Field id="contact-service" label="I’m interested in" required error={errors.service}>
          <div className="relative">
            <select
              id="contact-service"
              name="service"
              value={values.service}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'contact-service-error' : undefined}
              className={`${fieldClass('service')} appearance-none pr-10 ${
                values.service ? '' : 'text-stone-400'
              }`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {contactPage.serviceOptions.map((option) => (
                <option key={option} value={option} className="text-forest-900">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field
          id="contact-message"
          label="Tell us about your project"
          required
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Location, approximate energy use, timeline, or anything else we should know…"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${fieldClass('message')} min-h-[140px] resize-y`}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          icon={submitting ? LoaderCircle : Send}
          iconClassName={submitting ? 'animate-spin' : undefined}
          className="w-full sm:w-auto"
        >
          {submitting ? 'Sending enquiry…' : 'Send Enquiry'}
        </Button>
        <p className="text-xs leading-relaxed text-stone-500">
          Fields marked <span className="text-champagne-600">*</span> are
          required. We usually reply within one business day.
        </p>
      </div>
    </form>
  )
}
