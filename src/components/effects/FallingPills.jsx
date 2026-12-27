import { useEffect, useRef } from 'react'
import { isMotionPaused } from '@/hooks/useMotionPause'

// Playful pills that drop to the bottom of their parent and can be dragged and thrown.
// Physics by matter-js, loaded only when this mounts. Decorative, so hidden from screen readers.
// `wide: true` items are skipped on small screens so the pile stays low.
// Pastels from the logo gradient (lime → mint → aqua) plus the site blue
const LIME = 'var(--color-mint-lime)'
const MINT = 'var(--color-mint)'
const AQUA = 'var(--color-mint-aqua)'
const SKY = 'var(--color-mint-sky)'

const ITEMS = [
  { text: 'Improving UX', icon: 'smile', color: LIME },
  { icon: 'star', color: MINT, wide: true },
  { text: 'Design systems', icon: 'corner', color: AQUA, wide: true },
  { icon: 'coffee', color: SKY },
  { text: 'Prototyping', icon: 'shuffle', color: MINT },
  { text: 'User research', icon: 'move', color: LIME, wide: true },
  { text: 'Thinking systems', icon: 'globe', color: AQUA },
  { text: 'User testing', icon: 'pencil', color: SKY },
  { text: 'Making it pop', icon: 'spark', color: LIME },
  { icon: 'pen', color: AQUA, wide: true },
  { icon: 'cursor', color: MINT, wide: true },
  { text: 'Reframing problems', icon: 'hash', color: MINT, wide: true },
  { text: 'Shipping React', icon: 'code', color: SKY },
  { icon: 'clock', color: LIME },
]

const ICONS = {
  smile: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8.5 14s1.2 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01',
  star: 'm12 4 2.3 4.9 5.2.7-3.8 3.7.9 5.2L12 16l-4.6 2.5.9-5.2-3.8-3.7 5.2-.7z',
  corner: 'M5 9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z',
  coffee: 'M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zm11 1h1.5a2.5 2.5 0 0 1 0 5H16M8 4v2.5M12 4v2.5',
  shuffle: 'M3 7h3l9 10h6m-3-3 3 3-3 3M3 17h3l2.5-2.8M13 9.5 15 7h6m-3-3 3 3-3 3',
  move: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  pencil: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  pen: 'M5 19c0-8 6-12 14-12M5 19h.01M19 7h.01M10 12l7 2-3 1-1 3z',
  cursor: 'm10 10 10 4-4 1.5-1.5 4.5zM8 3v3M3 8h3M4.5 4.5l2 2',
  hash: 'M9 4 7 20M17 4l-2 16M4 9h16M3 15h16',
  code: 'm8 7-5 5 5 5M16 7l5 5-5 5',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8v4l-3 2',
}

const WALL = 400
const MAX_TILT = 0.3 // radians (~17°): tags lean, but text never turns upside down

export default function FallingPills() {
  const box = useRef(null)

  useEffect(() => {
    const host = box.current
    let dead = false
    let stop = () => {}

    const start = async () => {
      const [{ default: M }] = await Promise.all([import('matter-js'), document.fonts.ready])
      if (dead) return
      const { Engine, Bodies, Body, Composite, Constraint } = M
      const engine = Engine.create({ positionIterations: 10, velocityIterations: 8 })
      const W = host.clientWidth
      const H = host.clientHeight

      const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true })
      Composite.add(engine.world, [
        wall(W / 2, H + WALL / 2, W + WALL * 2, WALL), // floor
        wall(W / 2, -WALL / 2, W + WALL * 2, WALL), // ceiling: stay inside the strip
        wall(-WALL / 2, 0, WALL, H * 5), // left
        wall(W + WALL / 2, 0, WALL, H * 5), // right
      ])

      const nodes = [...host.children].filter((n) => n.offsetWidth > 0)
      // Shuffled drop slots so neighbours in the list don't always land together
      const pills = nodes.map((node, i) => {
        const w = node.offsetWidth
        const h = node.offsetHeight
        const slot = ((i * 5) % nodes.length) + 0.5
        const x = Math.min(Math.max((slot / nodes.length) * W, w / 2), W - w / 2)
        const y = h / 2 + ((i % 4) / 4) * (H - h)
        const opts = { restitution: 0.35, friction: 0.5, frictionAir: 0.015, angle: (((i * 37) % 11) - 5) / 20 }
        const body = node.dataset.round ? Bodies.circle(x, y, w / 2, opts) : Bodies.rectangle(x, y, w, h, { ...opts, chamfer: { radius: h / 2 - 1 } })
        Composite.add(engine.world, body)
        return { node, body, w, h }
      })

      const draw = () => {
        for (const { node, body, w, h } of pills) {
          // Bring back anything flung out of the box
          if (body.position.y > H + 100 || body.position.y < -100 || body.position.x < -100 || body.position.x > W + 100) {
            Body.setPosition(body, { x: W / 2, y: H / 2 })
            Body.setVelocity(body, { x: 0, y: 0 })
          }
          node.style.transform = `translate3d(${body.position.x - w / 2}px, ${body.position.y - h / 2}px, 0) rotate(${body.angle}rad)`
          node.style.opacity = '1'
        }
      }

      const step = () => {
        // Cap speed so a hard throw can't pass through a wall
        for (const { body } of pills) {
          const { x, y } = body.velocity
          const speed = Math.hypot(x, y)
          if (speed > 35) Body.setVelocity(body, { x: (x / speed) * 35, y: (y / speed) * 35 })
        }
        Engine.update(engine, 1000 / 60)
        for (const { body } of pills) {
          if (Math.abs(body.angle) <= MAX_TILT) continue
          Body.setAngle(body, Math.sign(body.angle) * MAX_TILT)
          Body.setAngularVelocity(body, 0)
        }
      }

      // Drag and throw: a spring ties the grabbed point to the pointer
      const point = (e) => {
        const r = host.getBoundingClientRect()
        return { x: Math.min(Math.max(e.clientX - r.left, 8), W - 8), y: Math.min(Math.max(e.clientY - r.top, 8), H - 8) }
      }
      let grab = null
      const down = (e) => {
        const pill = pills.find((p) => p.node === e.target.closest('[data-grab]'))
        if (!pill || grab || e.button !== 0) return
        e.preventDefault()
        const at = point(e)
        const spring = Constraint.create({
          pointA: at,
          bodyB: pill.body,
          pointB: { x: at.x - pill.body.position.x, y: at.y - pill.body.position.y },
          length: 0,
          stiffness: 0.12,
          damping: 0.12,
        })
        Composite.add(engine.world, spring)
        grab = { spring, node: pill.node, id: e.pointerId }
        pill.node.setPointerCapture(e.pointerId)
        pill.node.style.cursor = 'grabbing'
        pill.node.style.zIndex = '1'
      }
      const move = (e) => {
        if (grab?.id === e.pointerId) grab.spring.pointA = point(e)
      }
      const up = (e) => {
        if (grab?.id !== e.pointerId) return
        Composite.remove(engine.world, grab.spring)
        grab.node.style.cursor = ''
        grab.node.style.zIndex = ''
        grab = null
      }
      host.addEventListener('pointerdown', down)
      host.addEventListener('pointermove', move)
      host.addEventListener('pointerup', up)
      host.addEventListener('pointercancel', up)

      // Run only while on screen
      let raf = 0
      let last = 0
      let lag = 0
      const tick = (now) => {
        lag += Math.min(now - (last || now), 100)
        last = now
        const frozen = isMotionPaused() && !grab
        if (frozen) lag = 0
        while (lag >= 1000 / 60) {
          step()
          lag -= 1000 / 60
        }
        draw()
        raf = requestAnimationFrame(tick)
      }
      const seen = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(raf)
        last = 0
        if (entry.isIntersecting) raf = requestAnimationFrame(tick)
      })
      seen.observe(host)
      // With motion paused nothing animates, so settle the pile before showing it
      if (isMotionPaused()) for (let i = 0; i < 240; i++) step()
      draw()

      stop = () => {
        cancelAnimationFrame(raf)
        seen.disconnect()
        host.removeEventListener('pointerdown', down)
        host.removeEventListener('pointermove', move)
        host.removeEventListener('pointerup', up)
        host.removeEventListener('pointercancel', up)
        Engine.clear(engine)
      }
    }

    start()

    // Rebuild when the width changes (rotation, window resize)
    let width = host.clientWidth
    let timer = 0
    const resize = new ResizeObserver(() => {
      if (host.clientWidth === width) return
      width = host.clientWidth
      clearTimeout(timer)
      timer = setTimeout(() => {
        stop()
        start()
      }, 250)
    })
    resize.observe(host)

    return () => {
      dead = true
      clearTimeout(timer)
      resize.disconnect()
      stop()
    }
  }, [])

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden">
      {ITEMS.map((p) => (
        <div
          key={`${p.icon}-${p.text ?? ''}`}
          data-grab
          data-round={p.text ? undefined : true}
          style={{ backgroundColor: p.color }}
          className={`pointer-events-auto absolute left-0 top-0 cursor-grab touch-none items-center justify-center gap-2.5 rounded-full border border-black/5 font-mono text-sm font-medium uppercase text-ink opacity-0 md:text-[0.875rem] ${
            p.wide ? 'hidden md:flex' : 'flex'
          } ${p.text ? 'h-11 whitespace-nowrap px-5 md:h-12 md:px-5' : 'size-11 md:size-12'}`}
        >
          {p.text}
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 md:size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={ICONS[p.icon]} />
          </svg>
        </div>
      ))}
    </div>
  )
}
