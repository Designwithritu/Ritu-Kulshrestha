import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Free-hand highlighter pen for mouse users. Hold the left button and drag anywhere
// on the page to mark it with lime ink (the brand's lime, as on the hero pills). Right-click erases every mark.
// The nib is a slanted chisel like a real marker: thick when you sweep across a line of
// text, thin along its angle, with slightly rough edges. Each stroke is translucent, so
// going over the same spot again builds the ink up darker.
const INK = 'rgb(0 165 154 / 0.35)'
const NIB = 26 // chisel length in px
const ANGLE = (-50 * Math.PI) / 180

const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed % 1000) / 1000
}

// The area swept by the chisel along the points, as one path (quads all wound the same way so they merge).
function outline(points) {
  // Fill in extra points between fast, sparse mouse samples so edges wobble like real ink
  const dense = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    const n = Math.min(40, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 5))
    for (let k = 1; k <= n; k++) dense.push([x0 + ((x1 - x0) * k) / (n + 1), y0 + ((y1 - y0) * k) / (n + 1)])
    dense.push(points[i])
  }
  points = dense
  const rnd = seeded(Math.floor(points[0][0] * 3 + points[0][1] * 7) | 1)
  const nx = Math.cos(ANGLE) * (NIB / 2)
  const ny = Math.sin(ANGLE) * (NIB / 2)
  const ends = points.map(([x, y]) => {
    const wobble = (rnd() - 0.5) * 1.8
    const k = 1 + (rnd() - 0.5) * 0.08
    return [
      [x - nx * k + wobble, y - ny * k + (rnd() - 0.5) * 1.4],
      [x + nx * k + wobble, y + ny * k + (rnd() - 0.5) * 1.4],
    ]
  })
  let d = ''
  for (let i = 0; i < ends.length - 1; i++) {
    const q = [ends[i][0], ends[i][1], ends[i + 1][1], ends[i + 1][0]]
    let area = 0
    for (let j = 0; j < 4; j++) {
      const [x1, y1] = q[j]
      const [x2, y2] = q[(j + 1) % 4]
      area += x1 * y2 - x2 * y1
    }
    if (area < 0) q.reverse()
    d += 'M' + q.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z'
  }
  return d
}

const SKIP = 'a,button,input,textarea,select,label,summary,[role="button"],[data-grab],[data-draggable],[data-handle]'
const inFixed = (el) => {
  for (let n = el; n && n !== document.body; n = n.parentElement) {
    if (n.hasAttribute('data-stack')) continue // home page sections: sticky, but still page content
    const p = getComputedStyle(n).position
    if (p === 'fixed' || p === 'sticky') return true
  }
  return false
}

export default function Highlighter() {
  const [marks, setMarks] = useState([])
  const [live, setLive] = useState(null)
  const pen = useRef(null) // points of the stroke being drawn
  const count = useRef(0)
  const raf = useRef(0)
  const { pathname } = useLocation()

  const clear = useCallback(() => {
    setMarks([])
    setLive(null)
  }, [])
  useEffect(clear, [pathname, clear])
  useEffect(() => {
    count.current = marks.length
  }, [marks])

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const root = document.documentElement

    const onDown = (e) => {
      if (e.button !== 0 || e.pointerType !== 'mouse') return
      if (e.clientX >= root.clientWidth || e.clientY >= root.clientHeight) return // scrollbars
      if (e.target.closest?.(SKIP) || inFixed(e.target)) return
      pen.current = { points: [[e.clientX + scrollX, e.clientY + scrollY]], moved: false }
    }
    const onMove = (e) => {
      const s = pen.current
      if (!s) return
      const p = [e.clientX + scrollX, e.clientY + scrollY]
      const last = s.points[s.points.length - 1]
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 2) return
      s.points.push(p)
      if (!s.moved && Math.hypot(p[0] - s.points[0][0], p[1] - s.points[0][1]) > 4) {
        s.moved = true
        root.classList.add('marking')
        getSelection().removeAllRanges()
      }
      if (s.moved) {
        cancelAnimationFrame(raf.current)
        raf.current = requestAnimationFrame(() => setLive(outline(s.points)))
      }
    }
    const onUp = () => {
      const s = pen.current
      pen.current = null
      root.classList.remove('marking')
      cancelAnimationFrame(raf.current)
      setLive(null)
      if (s?.moved && s.points.length > 1) setMarks((m) => [...m, outline(s.points)])
    }
    // While drawing, don't let the browser start a text selection or drag
    const onSelect = (e) => pen.current?.moved && e.preventDefault()
    const onMouseDown = (e) => {
      if (pen.current && e.detail === 1) e.preventDefault()
    }
    // Right-click wipes the marks (the normal menu stays when there is nothing to wipe)
    const onContext = (e) => {
      if (!count.current) return
      e.preventDefault()
      clear()
    }
    let width = innerWidth
    const onResize = () => {
      if (innerWidth !== width) {
        width = innerWidth
        clear()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointercancel', onUp)
    document.addEventListener('selectstart', onSelect)
    document.addEventListener('contextmenu', onContext)
    addEventListener('resize', onResize)
    return () => {
      root.classList.remove('marking')
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onUp)
      document.removeEventListener('selectstart', onSelect)
      document.removeEventListener('contextmenu', onContext)
      removeEventListener('resize', onResize)
      cancelAnimationFrame(raf.current)
    }
  }, [clear])

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[55] size-px overflow-visible [mix-blend-mode:multiply]">
        {[...marks, live].filter(Boolean).map((d, i) => (
          <path key={i} d={d} fill={INK} />
        ))}
      </svg>
      {marks.length > 0 && (
        <button type="button" onClick={clear} className="btn btn-ghost btn-sm fixed bottom-4 left-4 z-[70]">
          Clear highlights
        </button>
      )}
    </>
  )
}
