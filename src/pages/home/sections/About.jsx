import { ChevronLeft, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Draggable from '@/components/effects/Draggable'
import PolaroidPrinter from '@/components/effects/PolaroidPrinter'

// Intro + photo printer. Shown on the home page and, with `page` set, at the top of /about.
export default function About({ page = false }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section id="about" aria-labelledby="about-title" className={page ? undefined : 'border-t border-line'}>
      <div className={`container-page ${page ? 'pb-14 pt-8 md:pb-20 md:pt-14' : 'py-14 md:py-20'}`}>
        {page && (
          <Link to="/" className="link mb-10 flex w-fit items-center gap-1 text-[0.9375rem]">
            <ChevronLeft aria-hidden="true" className="size-4" />Home
          </Link>
        )}
        {/* Phones read heading, printer, text. From lg up the printer sits to the right of both text blocks. */}
        <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="eyebrow">
            <UserRound aria-hidden="true" />
            About
          </p>
          <Heading id="about-title" className={`mt-3 font-semibold ${page ? 'text-display' : 'text-h1'}`}>
            I notice the small things.
          </Heading>
        </div>

        <Draggable className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center lg:max-w-[300px] lg:mr-0">
          <PolaroidPrinter />
        </Draggable>

        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="space-y-4 text-left lg:mt-5 text-grey-600">
            <p>
              I’m Ritu, a Product Designer driven by a simple habit, getting to the root of a problem before touching a solution. Even as a kid, knowing what something was never felt like enough; I wanted to know why it existed and how people used it.
            </p>
            <p>
              That mindset took me from an undergraduate degree in interior design to building digital products, where structured curiosity turns into clear flows, reusable design rules, and interfaces that feel effortless.
            </p>
            <p>
              Off the clock, you’ll find me painting, doing pottery, lifting at the gym, or hanging out with my pet, finding a new recipe of coffee.
            </p>
          </div>
          <Link to={page ? '/resume' : '/about'} className="link chevron mt-5 inline-block">
            {page ? 'Full resume' : 'Know More'}
          </Link>
        </div>

        </div>
      </div>
    </section>
  )
}
