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

// Floating pill nav: frosted white with a soft shadow; the current page sits in its own raised pill.
// It sits 28px from the top on desktop and 16px on phones, where space is tighter.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  // Highlight the link for the page you're on, including pages under it (e.g. a case study → Work).
  const current = (l) => location.pathname === l.page || (l.page !== '/' && location.pathname.startsWith(`${l.page}/`))

  return (
    <header className="site-nav sticky top-0 z-50 h-17.5 pt-4 md:h-21 md:pt-7">
      <div className="container-page">
        <div className={`mx-auto border border-white/60 bg-white/80 pl-1.5 pr-1.5 md:w-fit shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_0_0_1px_rgb(15_23_42/0.07),0_8px_24px_-16px_rgb(15_23_42/0.18)] backdrop-blur-xl backdrop-saturate-180 ${open ? 'rounded-3xl' : 'rounded-full'}`}>
        <nav className="flex h-12.5 items-center justify-between gap-6 md:justify-center md:gap-5" aria-label="Main">
          <Link to="/" className="flex items-center gap-2 text-[1rem] font-semibold tracking-tight" aria-label={`${profile.name}, home`}>
            <img src="/logo.webp" alt="" width="40" height="40" className="size-9 rounded-full" />
            Ritu Kulshrestha
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={current(l) ? 'page' : undefined}
                  className="nav-pill"
                >
                  <l.icon aria-hidden="true" className="size-4.5" strokeWidth={1.8} />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/resume" className="btn btn-primary btn-sm hidden md:inline-flex">
            <FileText aria-hidden="true" className="size-4" strokeWidth={1.8} />
            View resume
          </Link>

          <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full hover:text-aqua"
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
            <ul className="flex flex-col gap-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    aria-current={current(l) ? 'page' : undefined}
                    className="nav-pill flex! min-h-12! text-[1.0625rem]!"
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
      </div>
    </header>
  )
}
