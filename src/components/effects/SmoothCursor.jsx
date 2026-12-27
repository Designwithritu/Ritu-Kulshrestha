import { useEffect, useRef } from 'react'

/* Smooth cursor: an arrow that trails the pointer with easing and turns
   toward the direction you move. Only inside the element passed as `area`,
   only for fine pointers, and off for people who prefer reduced motion.
   Links and buttons keep the normal cursor so nothing is hidden from users. */
export default function SmoothCursor({ area }) {
  const el = useRef(null)

  useEffect(() => {
    const host = area.current
    const node = el.current
    if (!host || !node) return
    const ok = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!ok) return

    let tx = 0, ty = 0, x = 0, y = 0, angle = 0, scale = 1, raf = 0, shown = false, first = true
    const show = (v) => {
      if (v === shown) return
      shown = v
      node.style.opacity = v ? '1' : '0'
      host.style.cursor = v ? 'none' : ''
    }
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      if (first) { x = tx; y = ty; first = false }
      show(!e.target.closest('a,button,input,textarea,select,[role="button"],[data-grab],[data-draggable]'))
    }
    const leave = () => show(false)
    const tick = () => {
      const dx = tx - x, dy = ty - y
      x += dx * 0.2
      y += dy * 0.2
      const speed = Math.hypot(dx, dy)
      if (speed > 1.5) {
        const target = (Math.atan2(dy, dx) * 180) / Math.PI + 90
        let d = target - angle
        d = ((d + 540) % 360) - 180
        angle += d * 0.2
      }
      scale += ((speed > 8 ? 0.82 : 1) - scale) * 0.2
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`
      raf = requestAnimationFrame(tick)
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(tick)
    return () => {
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
      host.style.cursor = ''
    }
  }, [area])

  return (
    <div ref={el} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[60] opacity-0 transition-opacity duration-200">
      <svg width="28" height="28" viewBox="0 0 24 24" className="drop-shadow-[0_2px_4px_rgb(0_0_0/0.25)]">
        <path d="M12 2.5 20 21l-8-4.4L4 21z" fill="#00a59a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
