import usePageMeta from '../hooks/usePageMeta'
import Hero from '../components/sections/Hero'
import TrustStats from '../components/sections/TrustStats'
import AboutPreview from '../components/sections/AboutPreview'
import ServicesPreview from '../components/sections/ServicesPreview'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import FeaturedProjects from '../components/sections/FeaturedProjects'
import Process from '../components/sections/Process'
import FinalCTA from '../components/sections/FinalCTA'

export default function Home() {
  usePageMeta(
    'Lamamda — Powering Tomorrow. Today.',
    'Lamamda designs, installs and maintains premium solar energy solutions for homes, businesses and industries. Smarter solar, engineered end to end.',
    { canonical: 'https://lamamda.store/', robots: 'index, follow' },
  )

  return (
    <>
      <Hero />
      <TrustStats />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <FeaturedProjects />
      <Process />
      <FinalCTA />
    </>
  )
}
