import { BriefcaseBusiness, Mail } from 'lucide-react'
import ConnectForm from '@/components/sections/ConnectForm'
import SocialIcon from '@/components/ui/SocialIcon'
import { profile, socials } from '@/data/site'

// Text sits on the page on the left; only the compact form is boxed, on the right.
export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-mint-gradient">
      <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <p className="eyebrow">
            <BriefcaseBusiness aria-hidden="true" />
            {profile.availability}
          </p>
          <h2 id="contact-title" className="mt-3 text-h1 font-semibold">
            Let’s get in touch
          </h2>
          <p className="mt-4 max-w-md text-lead text-ink-2">Have a product question, a project in mind, or an open role? Drop a note below, I’m always up for a good conversation.</p>
          <a href={`mailto:${profile.email}`} className="text-hover mt-8 flex items-center gap-2 break-all text-lg font-medium">
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {profile.email}
          </a>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-hover flex items-center gap-2 text-muted">
                  <SocialIcon label={s.label} />
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative overflow-clip rounded-[var(--radius-card)] border border-line bg-white p-5 md:p-6 lg:col-span-5 lg:col-start-8">
          <ConnectForm />
        </div>
      </div>
    </section>
  )
}
