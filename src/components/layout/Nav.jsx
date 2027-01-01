import { FileText, Laptop, Lightbulb, Menu, Palette, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '@/data/site'

const links = [
  { to: '/work', label: 'Work', page: '/work', icon: Laptop },
  { to: '/about', label: 'About', page: '/about', icon: Palette },
  // Playground is private for now (see App.jsx), so its tab only shows on the local dev server.
  ...(import.meta.env.DEV ? [{ to: '/playground', label: 'Playground', page: '/playground', icon: Lightbulb }] : []),
]

// Magic UI-style floating pill nav: frosted white, hairline border, soft shadow.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  // Highlight the link for the page you're on, including pages under it (e.g. a case study → Work).
  const current = (l) => location.pathname === l.page || (l.page !== '/' && location.pathname.startsWith(`${l.page}/`))

  return (
    <header className="site-nav sticky top-0 z-50 border-b border-white/40 bg-white/55 shadow-[0_1px_0_0_rgb(0_0_0/0.06)] backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page">
        <nav className="flex h-[69px] items-center justify-between gap-6 md:grid md:grid-cols-[1fr_auto_1fr]" aria-label="Main">
          <Link to="/" className="flex items-center gap-2 justify-self-start text-[1rem] font-semibold tracking-tight" aria-label={`${profile.name}, home`}>
            <img src="/logo.webp" alt="" width="40" height="40" className="size-10 rounded-lg" />
            Ritu Kulshrestha
          </Link>

          <ul className="hidden items-center gap-6 md:flex md:justify-self-center">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={current(l) ? 'page' : undefined}
                  className="nav-tab"
                >
                  <l.icon aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.8} />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/resume" className="btn btn-primary btn-sm hidden justify-self-end md:inline-flex">
            <FileText aria-hidden="true" className="size-4" strokeWidth={1.8} />
            View resume
          </Link>

          <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full hover:text-teal-800"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line pb-7 pt-4 md:hidden">
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    aria-current={current(l) ? 'page' : undefined}
                    className="nav-tab !flex !min-h-12 !text-[1.0625rem]"
                  >
                    <l.icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/resume" className="btn btn-primary mt-6 w-full">
              <FileText aria-hidden="true" className="size-4" strokeWidth={1.8} />
              View resume
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
