import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import images from '@/data/images.json'

// Slideshow with a lenticular-print feel, in the style of React Bits "Lenticular Carousel"
// (own build): each new picture turns in strip by strip behind a ridged lens, and the
// frame tilts towards the pointer. Advances by itself; pauses while you hover or focus it.
const STRIPS = 16
const EVERY = 4500

export default function LenticularCarousel({ slides, label }) {
  const [[index, previous], setSlide] = useState([0, 0])
  const [width, setWidth] = useState(0)
  const [held, setHeld] = useState(false)
  const frame = useRef(null)

  const go = (next) => setSlide(([i]) => (next === i ? [i, i] : [next, i]))

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(frame.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (held) return
    const t = setTimeout(() => go((index + 1) % slides.length), EVERY)
    return () => clearTimeout(t)
  }, [index, held, slides.length])

  const tilt = (e) => {
    const el = frame.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`
    el.style.setProperty('--shine', `${(x + 0.5) * 100}%`)
  }
  const rest = () => {
    frame.current.style.transform = ''
    setHeld(false)
  }

  const slide = slides[index]
  const src = (k) => ({ src: images[k].src, srcSet: images[k].srcset, sizes: '(min-width: 1024px) 900px, 100vw' })

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="[perspective:1400px]"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={rest}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        ref={frame}
        onPointerMove={tilt}
        className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)] transition-transform duration-200 ease-out md:aspect-[16/8]"
      >
        <img {...src(slides[previous].image)} alt="" className="absolute inset-0 size-full object-cover object-top" />
        {/* The current picture, cut into strips that turn into place one after another */}
        <div key={index} className="absolute inset-0 [perspective:900px]">
          {Array.from({ length: STRIPS }, (_, i) => (
            <div
              key={i}
              className="lenticular-strip absolute inset-y-0 overflow-hidden"
              style={{ left: `${(i * 100) / STRIPS}%`, width: `calc(${100 / STRIPS}% + 1px)`, animationDelay: `${i * 35}ms` }}
            >
              <img
                {...src(slide.image)}
                alt={i === 0 ? slide.alt : ''}
                className="absolute top-0 h-full max-w-none object-cover object-top"
                style={{ width, left: -(i * width) / STRIPS }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="lenticular-lens pointer-events-none absolute inset-0" />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Link to={slide.to} className="link chevron">
          {slide.title}
        </Link>
        <div className="flex">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show ${s.title}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className="grid size-8 place-items-center"
            >
              <span className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-aqua' : 'w-2 bg-line'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
