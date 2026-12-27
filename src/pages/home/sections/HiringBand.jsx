import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

// Edge-to-edge brand band: the hiring call to action, placed right after the metrics.
export default function HiringBand() {
  return (
    <section aria-label="Hiring" className="bg-[linear-gradient(135deg,rgb(214_248_196/0.4),rgb(188_240_238/0.45))]">
      <div className="container-page flex flex-col items-start gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <p className="max-w-3xl text-lead">
          <strong className="font-semibold">Hiring for Product Design role?</strong> I’m open to full-time &amp; contractual roles, and happy to walk your team through any case study.
        </p>
        <Link to="/book" className="btn btn-primary shrink-0">
          Let’s talk <ArrowRight aria-hidden="true" className="inline size-4" />
        </Link>
      </div>
    </section>
  )
}
