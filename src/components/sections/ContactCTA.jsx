import { BriefcaseBusiness, Mail, Smartphone } from 'lucide-react'
import ConnectForm from '@/components/sections/ConnectForm'
import { profile } from '@/data/site'

// Text sits on the page; only the compact stacked form is boxed, on the right.
export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-mint-gradient">
      <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="eyebrow">
            <BriefcaseBusiness aria-hidden="true" />
            {profile.availability}
          </p>
          <h2 id="contact-title" className="mt-3 text-h1 font-semibold">
            Let’s get in touch
          </h2>
          <p className="mt-4 max-w-xl text-balance text-lead text-ink-2">Have a product question, a project in mind, or an open role? Drop a note below, I’m always up for a good conversation.</p>
          <a href={`mailto:${profile.email}`} className="text-hover mt-8 flex items-center gap-2 break-all text-lg font-medium">
            <Mail aria-hidden="true" className="size-5 shrink-0" />
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="text-hover mt-3 flex items-center gap-2 text-lg font-medium">
            <Smartphone aria-hidden="true" className="size-5 shrink-0" />
            {profile.phone}
          </a>
        </div>
        <div className="relative overflow-clip rounded-[var(--radius-card)] border border-line bg-white p-4 md:p-5 lg:col-span-4 lg:col-start-9">
          <ConnectForm />
        </div>
      </div>
    </section>
  )
}
