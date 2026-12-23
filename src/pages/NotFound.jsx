import usePageMeta from '../hooks/usePageMeta'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'

export default function NotFound() {
  usePageMeta(
    'Page not found — Lamamda',
    'The page you are looking for could not be found. Return to the Lamamda homepage or contact our team.',
    { canonical: null, robots: 'noindex, follow' },
  )

  return (
    <section className="relative isolate flex min-h-[86svh] items-center overflow-hidden bg-forest-950 text-ivory-50">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(40,87,61,0.45),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="container-x relative py-32 text-center sm:py-40">
        <Eyebrow theme="dark" className="justify-center">
          Error 404
        </Eyebrow>
        <p className="mt-6 font-extrabold leading-none tracking-[-0.05em]">
          <span className="block text-[7rem] sm:text-[10rem]">404</span>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
          This page is{' '}
          <span className="serif-accent text-champagne-300">off the grid.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ivory-100/70">
          The page you are looking for has been moved or never existed. Let’s
          get you back to reliable ground.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Button to="/" variant="champagne" size="lg">
            Back to Home
          </Button>
          <Button to="/contact" variant="outlineLight" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}
