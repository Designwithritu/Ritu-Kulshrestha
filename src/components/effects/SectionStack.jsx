import { Children, useEffect, useRef } from 'react'

const NAV = 70 // height of the sticky header

// Where a panel sits in the page when nothing is pinned. Its own position can't be
// used, because once it is stuck the browser reports where it is stuck.
function naturalTop(panel) {
  let y = panel.parentElement.getBoundingClientRect().top + window.scrollY
  for (let p = panel.previousElementSibling; p; p = p.previousElementSibling) y += p.offsetHeight
  return y
}

// Scroll to a section inside the stack. Returns false for elements outside it.
export function scrollToStacked(el) {
  const panel = el.closest('[data-stack]')
  if (!panel) return false
  window.scrollTo({ top: naturalTop(panel) - NAV, behavior: 'smooth' })
  return true
}

// Each section pins while the next one slides up over it. A section taller than the
// screen scrolls all the way through first and pins once its bottom is reached.
export default function SectionStack({ children }) {
  const root = useRef(null)

  useEffect(() => {
    const panels = [...root.current.children]
    const place = () => {
      for (const p of panels) p.style.top = `${Math.min(NAV, window.innerHeight - p.offsetHeight)}px`
    }
    const sizes = new ResizeObserver(place)
    panels.forEach((p) => sizes.observe(p))
    window.addEventListener('resize', place)
    return () => {
      sizes.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [])

  // Keyboard users tabbing back to a covered section: bring it out from underneath
  const reveal = (e) => {
    const el = e.target
    if (!el.matches(':focus-visible')) return
    const panel = el.closest('[data-stack]')
    const next = panel?.nextElementSibling
    const box = el.getBoundingClientRect()
    if (!next || next.getBoundingClientRect().top >= box.bottom) return
    const offset = box.top - panel.getBoundingClientRect().top
    window.scrollTo({ top: naturalTop(panel) + offset - window.innerHeight / 2, behavior: 'instant' })
  }

  return (
    <div ref={root} onFocus={reveal}>
      {Children.map(children, (child) => (
        <div
          data-stack
          className="sticky rounded-t-[28px] bg-paper shadow-[0_-12px_32px_-16px_rgb(15_23_42/0.22)] [&>section]:rounded-t-[inherit] [&>section>div:only-child]:rounded-t-[inherit] [&>div]:rounded-t-[inherit] [&>div>section:first-child]:rounded-t-[inherit]"
        >
          {child}
        </div>
      ))}
    </div>
  )
}
