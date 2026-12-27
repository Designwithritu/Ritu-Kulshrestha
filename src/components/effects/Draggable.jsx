import { useEffect, useRef } from 'react'

// Lets its content be dragged around inside the nearest <section>, always upright (no rotation).
// Mouse can grab anywhere; touch only on elements marked data-handle, so the page still scrolls.
export default function Draggable({ children, className = '' }) {
  const el = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const drag = useRef(null)

  const place = (x, y) => {
    pos.current = { x, y }
    el.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  // Go back home when the window width changes, so it can't end up off screen
  useEffect(() => {
    let width = innerWidth
    const reset = () => {
      if (innerWidth === width) return
      width = innerWidth
      place(0, 0)
    }
    addEventListener('resize', reset)
    return () => removeEventListener('resize', reset)
  }, [])

  const down = (e) => {
    if (e.button !== 0 || e.target.closest('a,button')) return
    if (e.pointerType === 'touch' && !e.target.closest('[data-handle]')) return
    e.preventDefault()
    const box = el.current.getBoundingClientRect()
    const area = el.current.closest('section').getBoundingClientRect()
    const { x, y } = pos.current
    drag.current = {
      id: e.pointerId,
      dx: e.clientX - x,
      dy: e.clientY - y,
      minX: x + area.left - box.left,
      maxX: x + area.right - box.right,
      minY: y + area.top - box.top,
      maxY: y + area.bottom - box.bottom,
    }
    el.current.setPointerCapture(e.pointerId)
    el.current.style.cursor = 'grabbing'
  }
  const move = (e) => {
    const d = drag.current
    if (d?.id !== e.pointerId) return
    const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max))
    place(clamp(e.clientX - d.dx, d.minX, d.maxX), clamp(e.clientY - d.dy, d.minY, d.maxY))
  }
  const up = (e) => {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    el.current.style.cursor = ''
  }

  return (
    <div
      ref={el}
      data-draggable
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className={`relative z-20 cursor-grab select-none ${className}`}
    >
      {children}
    </div>
  )
}
