import { useEffect, useRef, useState } from 'react'
import BrandLogo from '@/components/ui/BrandLogo'

// Tools flowing along a wavy ribbon, in the style of React Bits "Text Path" (own build).
// Items follow the curve and tilt with it; the flow pauses on hover.
const SPEED = 45 // px per second
const GAP = 56
const BLEED = 200 // the ribbon runs past both edges so items never pop in

// Sample the sine wave once so items can be placed by distance travelled along it
function makeWave(width, height) {
  const amp = width < 640 ? 28 : 48
  const length = Math.max(width * 0.8, 520)
  const samples = []
  let dist = 0
  let prev = null
  for (let x = -BLEED; x <= width + BLEED; x += 4) {
    const y = height / 2 + amp * Math.sin((x / length) * Math.PI * 2)
    if (prev) dist += Math.hypot(x - prev.x, y - prev.y)
    prev = { x, y, dist }
    samples.push(prev)
  }
  return { samples, total: dist, d: 'M' + samples.map((p) => `${p.x} ${p.y.toFixed(1)}`).join('L') }
}

function at(samples, dist) {
  let lo = 0
  let hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].dist < dist) lo = mid
    else hi = mid
  }
  const a = samples[lo]
  const b = samples[hi]
  const t = (dist - a.dist) / (b.dist - a.dist || 1)
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: Math.atan2(b.y - a.y, b.x - a.x) }
}

const HEIGHT = 190
const COPIES = 5

export default function TextPath({ items, label }) {
  const box = useRef(null)
  const paused = useRef(false)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [])

  const wave = width ? makeWave(width, HEIGHT) : null

  useEffect(() => {
    if (!wave) return
    const nodes = [...box.current.querySelectorAll('[data-item]')]
    let widths = []
    let starts = []
    let loop = 0
    const measure = () => {
      widths = nodes.map((n) => n.offsetWidth)
      loop = 0
      starts = widths.map((w) => {
        const s = loop + w / 2
        loop += w + GAP
        return s
      })
    }
    measure()
    let offset = 0
    let last = 0
    let raf = 0
    const tick = (now) => {
      if (!paused.current) offset += (Math.min(now - (last || now), 100) / 1000) * SPEED
      last = now
      nodes.forEach((n, i) => {
        const s = (((starts[i] - offset) % loop) + loop) % loop
        const show = s <= wave.total
        n.style.visibility = show ? 'visible' : 'hidden'
        if (!show) return
        const p = at(wave.samples, s)
        n.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) rotate(${p.angle}rad)`
      })
      raf = requestAnimationFrame(tick)
    }
    document.fonts?.ready.then(measure)
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (e.isIntersecting) raf = requestAnimationFrame(tick)
    })
    seen.observe(box.current)
    return () => {
      cancelAnimationFrame(raf)
      seen.disconnect()
    }
  }, [width]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden"
      style={{ height: HEIGHT }}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <ul className="sr-only" aria-label={label}>
        {items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
      <div aria-hidden="true">
        {wave && (
          <svg width={width} height={HEIGHT} className="absolute inset-0 overflow-visible">
            <defs>
              <linearGradient id="ribbon" x1="0" x2={width} gradientUnits="userSpaceOnUse">
                <stop offset="0" style={{ stopColor: 'var(--color-mint-lime)' }} />
                <stop offset="0.5" style={{ stopColor: 'var(--color-mint)' }} />
                <stop offset="1" style={{ stopColor: 'var(--color-mint-aqua)' }} />
              </linearGradient>
            </defs>
            <path d={wave.d} fill="none" stroke="url(#ribbon)" strokeWidth="68" />
          </svg>
        )}
        {Array.from({ length: COPIES }, (_, copy) =>
          items.map((item) => (
            <div key={`${copy}-${item.name}`} data-item className="invisible absolute left-0 top-0 flex items-center gap-2.5 mix-blend-multiply">
              <BrandLogo name={item.logo} className="size-8 [filter:grayscale(1)_brightness(0.58)_contrast(10)]" />
              <span className="whitespace-nowrap text-[1.125rem] font-semibold text-ink">{item.name}</span>
            </div>
          )),
        )}
      </div>
    </div>
  )
}
