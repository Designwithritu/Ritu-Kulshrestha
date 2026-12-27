import usePageMeta from '@/hooks/usePageMeta'
import ContactCTA from '@/components/sections/ContactCTA'
import Hero from './sections/Hero'
import Tools from './sections/Tools'
import Proof from './sections/Proof'
import Work from './sections/Work'
import Process from './sections/Process'
import About from './sections/About'
import HiringBand from './sections/HiringBand'

export default function Home() {
  usePageMeta(null, 'Product & UX designer for e-commerce, SaaS and AI teams. Research-led UX, design systems and front-end collaboration. Bangalore, India · Open to remote or relocation.')
  return (
    <>
      <Hero />
      <Work />
      <Process />
      <Proof />
      <HiringBand />
      <Tools />
      <About />
      <ContactCTA />
    </>
  )
}
