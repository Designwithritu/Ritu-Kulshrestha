import { Children, useEffect, useRef } from 'react'

const NAV = 0 // sections pin at the very top; the nav pill floats over them

// Where a panel sits in the page when nothing is pinned. Its own position can't be
// used, because once it is stuck the browser reports where it is stuck.
function naturalTop(panel) {
  let y = panel.parentElement.getBoundingClientRect().top + window.scrollY
  for (let p = panel.previousElementSibling; p; p = p.previousElementSibling) y += p.offsetHeight + parseFloat(getComputedStyle(p).marginBottom)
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
// screen scrolls all the way through first and pins once its bottom is reached. The bottom
// margin then holds it still for a while before the next one rises, so its last lines aren't
// covered straight away. Panels fill the screen so nothing older shows through that gap.
// The first panel is left alone: it is already on screen when the page opens.
export default function SectionStack({ children }) {
  const root = useRef(null)
  const room = useRef(null)

  useEffect(() => {
    const panels = [...root.current.querySelectorAll(':scope > [data-stack]')]
    const place = () => {
      for (const p of panels) p.style.top = `${Math.min(NAV, window.innerHeight - p.offsetHeight)}px`
    }
    const sizes = new ResizeObserver(place)
    panels.forEach((p) => sizes.observe(p))
    window.addEventListener('resize', place)

    // The footer sits outside the stack. Leave room for it at the end and pull it up by the same
    // amount, so it slides over the last section like the sections do to each other.
    const footer = document.querySelector('main + footer')
    const spacer = room.current
    const cover = new ResizeObserver(() => {
      spacer.style.height = `${footer.offsetHeight}px`
      footer.style.marginTop = `-${footer.offsetHeight}px`
    })
    if (footer) {
      footer.classList.add('relative', 'rounded-t-[18px]')
      cover.observe(footer)
    }
    return () => {
      cover.disconnect()
      footer?.classList.remove('relative', 'rounded-t-[18px]')
      footer?.style.removeProperty('margin-top')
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
          className="sticky mb-[35vh] flex min-h-screen flex-col first:mb-0 first:min-h-0 *:flex-1 rounded-t-[18px] first:rounded-none first:border-0 first:shadow-none bg-paper shadow-[0_-12px_32px_-16px_rgb(15_23_42/0.22)] [&>section]:rounded-t-[inherit] [&>section>div:only-child]:rounded-t-[inherit] [&>div]:rounded-t-[inherit] [&>div>section:first-child]:rounded-t-[inherit]"
        >
          {child}
        </div>
      ))}
      <div ref={room} aria-hidden="true" />
    </div>
  )
}
