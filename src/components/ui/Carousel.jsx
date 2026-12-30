import { Children, useRef, useState } from 'react'

// Scroll position that puts a slide at the left edge, limited to how far the row can scroll
const stopFor = (row, slide) => Math.min(slide.offsetLeft - row.children[0].offsetLeft, row.scrollWidth - row.clientWidth)

// Swipeable, snapping row with dots. The caller's classes decide the breakpoint where
// the row turns back into a grid (and where the dots hide).
export default function Carousel({ children, className = '', itemClassName = '', dotsClassName = '', label = 'slide' }) {
  const rowRef = useRef(null)
  const [active, setActive] = useState(0)
  const slides = Children.toArray(children)

  const onScroll = () => {
    const row = rowRef.current
    const distances = [...row.children].map((slide) => Math.abs(stopFor(row, slide) - row.scrollLeft))
    setActive(distances.indexOf(Math.min(...distances)))
  }

  const goTo = (i) => {
    const row = rowRef.current
    row.scrollTo({ left: stopFor(row, row.children[i]) })
  }

  return (
    <>
      <ul
        ref={rowRef}
        onScroll={onScroll}
        className={`relative flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none] motion-safe:scroll-smooth md:gap-4 [&::-webkit-scrollbar]:hidden ${className}`}
      >
        {slides.map((slide, i) => (
          <li key={slide.key ?? i} className={`flex shrink-0 snap-start ${itemClassName}`}>
            {slide}
          </li>
        ))}
      </ul>
      <div className={`mt-3 flex justify-center gap-1 ${dotsClassName}`}>
        {slides.map((slide, i) => (
          <button
            key={slide.key ?? i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${label} ${i + 1} of ${slides.length}`}
            aria-current={i === active}
            className="group grid h-6 min-w-6 place-items-center"
          >
            <span className="h-2 w-2 rounded-full bg-grey-600/30 transition-all group-aria-[current=true]:w-5 group-aria-[current=true]:bg-aqua-deep" />
          </button>
        ))}
      </div>
    </>
  )
}
