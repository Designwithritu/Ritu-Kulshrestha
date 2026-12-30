import { ArrowRight, ArrowUp, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import SocialIcon from '@/components/ui/SocialIcon'
import { caseStudies } from '@/data/projects'
import { mailto, profile, socials } from '@/data/site'

// Footer: a dark rounded panel (Ink Grey-800) with a call to action, link columns and a huge wordmark.
// Colours stay inside the brand palette: Grey-800 panel, Grey-500 secondary text, Teal-500 button.
const explore = [
  { label: 'Home', to: '/' },
  { label: 'Product Stories', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Resume', to: '/resume' },
]

const linkClass = 'text-[0.9375rem] text-grey-500 transition-colors hover:text-white hover:underline hover:underline-offset-4'

function Column({ title, children }) {
  return (
    <nav aria-label={title}>
      <h3 className="font-sans text-[0.9375rem] font-semibold !tracking-normal text-white">{title}</h3>
      <ul className="mt-4 space-y-3">{children}</ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="bg-white px-3 pb-3 pt-3 md:px-4 md:pb-4">
      <div className="overflow-hidden rounded-[var(--radius-card)] bg-ink text-white">
        <div className="mx-auto max-w-[1184px] px-6 py-10 md:px-10 md:py-14">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Call to action */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-[1.75rem] font-semibold leading-tight !tracking-[-1px]">Currently accepting the right role</h2>
              <p className="mt-3 max-w-sm text-lead text-grey-500">
                I’m currently looking for full-time Product Designer roles in Bangalore or remote. If your team cares about clear flows, scalable systems, and shipping cleanly, send a note.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/book" className="btn btn-sm bg-aqua !text-ink hover:bg-aqua-mid">
                  Let’s talk <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a href={mailto()} className="inline-flex items-center gap-2 text-[0.9375rem] text-white transition-colors hover:text-aqua-mid">
                  <Mail aria-hidden="true" className="size-4" strokeWidth={1.8} />
                  {profile.email}
                </a>
              </div>
              <ul className="mt-7 flex gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      title={s.label}
                      className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-aqua hover:text-aqua"
                    >
                      <SocialIcon label={s.label} className="size-[1.125rem]" />
                      <span className="sr-only">{s.label} (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
              <Column title="Case studies">
                {caseStudies.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/work/${p.slug}`} className={linkClass}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </Column>
              <Column title="Explore">
                {explore.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </Column>
              <Column title="Connect">
                <li>
                  <Link to="/book" className={linkClass}>
                    Book a call
                  </Link>
                </li>
                <li>
                  <a href={mailto()} className={linkClass}>
                    Email me
                  </a>
                </li>
                <li>
                  <a href={profile.resume} download className={linkClass}>
                    Download resume
                  </a>
                </li>
                <li className="text-[0.9375rem] text-grey-500">{profile.location}</li>
              </Column>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1184px] flex-col gap-3 border-t border-white/15 px-6 py-5 text-[0.8125rem] text-grey-500 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.locationLine}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-1.5 self-start transition-colors hover:text-white sm:self-auto">
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
