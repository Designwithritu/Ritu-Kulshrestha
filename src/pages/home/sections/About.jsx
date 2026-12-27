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
          <Link to="/" className="link mb-10 block w-fit text-[0.9375rem]">
            <ChevronLeft aria-hidden="true" className="size-4" />Home
          </Link>
        )}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="eyebrow">
            <UserRound aria-hidden="true" />
            About
          </p>
          <Heading id="about-title" className={`mt-3 font-semibold ${page ? 'text-display' : 'text-h1'}`}>
            I notice the small things.
          </Heading>
          <div className="mt-5 space-y-4 text-justify text-grey-600 [hyphens:auto] md:text-left md:[hyphens:manual]">
            <p>
              I’m Ritu, a UX and Product Designer who can’t help noticing things: the bracket under a balcony, marigolds heaped on a pavement, two
              colours bleeding into each other on wet paper.
            </p>
            <p>
              Away from the screen I sketch city streets, shape clay, and play with watercolour and fluid art to learn how colour and texture behave.
              I collect journals, photograph anything I might want to remember, and linger over a well-styled corner.
              Good craftsmanship gets me every time.
            </p>
            <p>
              I bring the same habit to product design: look closely, try things, care about the details. Usually with a coffee in hand, and happily
              interrupted by any dog.
            </p>
          </div>
          <Link to={page ? '/resume' : '/about'} className="link chevron mt-5 inline-block">
            {page ? 'Full resume' : 'Know More'}
          </Link>
        </div>

        <Draggable className="mx-auto hidden w-full max-w-[360px] md:block lg:col-span-5 lg:max-w-[300px] lg:mr-0">
          <PolaroidPrinter />
        </Draggable>
        </div>
      </div>
    </section>
  )
}
