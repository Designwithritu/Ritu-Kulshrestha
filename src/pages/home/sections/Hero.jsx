import { Link } from 'react-router-dom'
import Badge from '@/components/ui/Badge'
import FallingPills from '@/components/effects/FallingPills'

// Everything is in the page from the first paint and simply rises into place, one block after another
// (see .hero-rise in effects.css), so the hero is never empty when someone lands on it.
export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-70px)] flex-col justify-center overflow-hidden pb-52 pt-16 md:pb-44 md:pt-12 lg:pb-36 lg:pt-8">
      <div className="container-page">
        <div className="max-w-4xl pl-[13px] sm:pl-[9px] lg:pl-[21px]">
          <Badge className="hero-rise [animation-delay:0ms]">Open to Product &amp; UX/UI roles</Badge>
          <h1 className="hero-rise mt-6 text-display font-semibold [animation-delay:70ms] lg:mt-3">
            <span className="block font-normal text-ink">
              Hey, I’m <strong className="font-bold">Ritu.</strong>
            </span>
            <span className="block font-semibold text-aqua-deep">I design software that makes sense.</span>
          </h1>
          <p className="hero-rise mt-5 max-w-2xl text-lead text-grey-600 [animation-delay:150ms] md:mt-7 lg:mt-8">
            I fix the steps where users drop off, bring clarity to ambiguous user flows, and make compliance-heavy flows interactive.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3 [animation-delay:230ms] lg:mt-5">
            <a href="#work" className="btn btn-primary">
              See my work
            </a>
            <Link to="/resume" className="btn btn-ghost">
              Resume
            </Link>
          </div>
        </div>
      </div>
      {/* Pills fall through the whole section and can be dragged anywhere in it. The bottom padding
          keeps the settled pile clear of the text, the Netlify badge and phone toolbars. */}
      <FallingPills />
    </section>
  )
}
