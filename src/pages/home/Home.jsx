import usePageMeta from '@/hooks/usePageMeta'
import SectionStack from '@/components/effects/SectionStack'
import ContactCTA from '@/components/sections/ContactCTA'
import Hero from './sections/Hero'
// Tools ribbon hidden for now: uncomment this and <Tools /> below to bring it back
// import Tools from './sections/Tools'
import Proof from './sections/Proof'
import Work from './sections/Work'
import Process from './sections/Process'
import About from './sections/About'
import HiringBand from './sections/HiringBand'

export default function Home() {
  usePageMeta(null, 'Product & UX designer for e-commerce, SaaS and AI teams. Research-led UX, design systems and front-end collaboration. Bangalore, India · Open to remote or relocation.')
  return (
    <SectionStack>
      <Hero />
      <Work />
      <Process />
      {/* One panel: the two short sections scroll along with Proof instead of stacking */}
      <div>
        <Proof />
        <HiringBand />
        {/* <Tools /> */}
      </div>
      <About />
      <ContactCTA />
    </SectionStack>
  )
}
