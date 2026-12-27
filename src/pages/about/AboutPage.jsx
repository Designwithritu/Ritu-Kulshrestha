import PixelDog from '@/components/effects/PixelDog'
import Scrapbook from '@/components/about/Scrapbook'
import LenticularCarousel from '@/components/effects/LenticularCarousel'
import ContactCTA from '@/components/sections/ContactCTA'
import usePageMeta from '@/hooks/usePageMeta'
import About from '@/pages/home/sections/About'

const slides = [
  { title: 'Third Shift', to: '/work/third-shift', image: 'third-shift/01-cover', alt: 'Third Shift storefront homepage and product page on a red background' },
  { title: 'Martina', to: '/work/martina', image: 'martina/02-shop', alt: 'Martina shop page with three mushroom pendants' },
  { title: 'Ecom Suite', to: '/work/ecom-suite', image: 'ecom-suite/14-cover', alt: 'E-com Suite, an e-commerce business management system: sign-up, inventory, home and company profile screens with the colour system.' },
  { title: 'AI-Powered LMS', to: '/work/ai-learning-platform', image: 'ai-learning-platform/02-cover', alt: 'LearnOS AI Advisor: a context summary, top risks, a recommendation and follow-up chat over the performance dashboard.' },
]

export default function AboutPage() {
  usePageMeta('About', 'About Ritu Kulshrestha, a Product & UX Designer: background, scrapbook and selected work.')
  return (
    <>
      <About page />
      <Scrapbook />
      <div className="container-page py-14 md:py-20">
        <LenticularCarousel slides={slides} label="Selected work" />
      </div>
      <ContactCTA />
      <PixelDog />
    </>
  )
}
