import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { mailto, profile, socials } from '@/data/site'

// Footer: a full-width dark band (Ink Grey-800) with a centred message and one row of contact links.
const contacts = [
  { label: profile.email, href: mailto() },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ...socials.filter((s) => s.label === 'LinkedIn').map((s) => ({ ...s, external: true })),
  { label: 'Resume', href: profile.resume, external: true },
]

export default function Footer() {
  return (
    <footer className="flex min-h-175 flex-col bg-ink text-white">
      <div className="container-page flex flex-1 flex-col justify-center py-20 text-center">
        <h2 className="mx-auto max-w-3xl font-display text-[2rem] font-normal leading-tight md:text-[2.75rem]">
          Currently accepting the right role
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lead font-normal text-grey-500">
          I’m currently looking for full-time Product Designer roles in Bangalore or remote. If your team cares about clear flows, scalable systems, and shipping cleanly, send a note.
        </p>

        <ul className="mt-9 flex flex-col items-center gap-y-1 md:flex-row md:flex-wrap md:justify-center">
          {contacts.map((c) => (
            <li key={c.label} className="flex items-center md:not-first:before:text-white/35 md:not-first:before:content-['|']">
              <a
                href={c.href}
                {...(c.external && { target: '_blank', rel: 'noreferrer' })}
                className="inline-flex min-h-11 items-center gap-1 px-3 text-[1.0625rem] font-normal text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {c.label}
                {c.external && (
                  <>
                    <ArrowUpRight aria-hidden="true" className="size-4.5" strokeWidth={1.8} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page flex flex-col items-center gap-3 border-t border-white/15 py-5 text-[0.8125rem] text-grey-500 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.locationLine}</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-1.5 transition-colors hover:text-white">
          Back to top
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
      </div>
    </footer>
  )
}
