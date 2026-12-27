import { useEffect, useMemo, useRef, useState } from 'react'

// A pixel black Labrador (the About page companion) that lives along the bottom of the screen.
// Mouse: it trots after the pointer. Touch: it trots to wherever you tap. Idle: it wags its tail.
// No activity for 2 minutes: it sits. A minute after that: it lies down and sleeps.
// Any scroll, mouse move, tap or key press wakes it so it stands again.
// Phones only: it leaves a trail of paw prints wherever it walks; each one fades after 3 seconds.
// Click or tap the dog itself: it barks and hops. Reduced motion: it stays put and only barks.
// Phones: the dog lives in the bottom-right corner (its start line). Tap anywhere on the screen and it trots
// to that spot, then heads back to the corner a couple of seconds later. Drag it anywhere and it trots back
// when you let go; tap the dog itself and it runs to the other side (and that becomes its new home).
const COLORS = { B: '#161616', G: '#4a4a4a', E: '#343434', W: '#ffffff', K: '#8a8a8a', N: '#000000', P: '#ff8fa3', C: '#d3202a', Y: '#ffc83d', F: '#2a2a2a' }
const WIDTH = 96
const SPEED = 230 // px per second
const RETURN_SPEED = 460 // px per second, falling back to the ground after a drag
const DRAG_SLOP = 8 // px of finger travel that turns a tap into a drag
const RETURN_DELAY = 2000 // ms the dog waits where you sent it before heading back
const STEP = 34 // px walked between footprints
const PRINT_LIFE = 3000
const MAX_PRINTS = 24
const SIT_AFTER = 2 * 60 * 1000
const SLEEP_AFTER = SIT_AFTER + 60 * 1000

function grid() {
  const g = Array.from({ length: 16 }, () => Array(24).fill('.'))
  const R = (x0, y0, x1, y1, c) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = c
  }
  const S = (x, y, c) => {
    g[y][x] = c
  }
  return { g, R, S }
}

function toRects(g) {
  const rects = []
  g.forEach((row, y) => row.forEach((c, x) => c !== '.' && rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} />)))
  return rects
}

// Head, ear, eye, nose, tongue: shared by standing and sitting. dy lowers the head (used when lying down).
function head({ R, S }, { dy = 0, eyeOpen = true } = {}) {
  R(3, 1 + dy, 8, 2 + dy, 'B')
  R(2, 3 + dy, 9, 7 + dy, 'B')
  R(0, 4 + dy, 3, 7 + dy, 'B')
  R(0, 4 + dy, 2, 4 + dy, 'G')
  R(3, 2 + dy, 5, 2 + dy, 'G')
  R(5, 3 + dy, 7, 7 + dy, 'E')
  S(5, 8 + dy, 'E')
  S(6, 8 + dy, 'E')
  if (eyeOpen) {
    S(3, 3 + dy, 'W')
    S(2, 3 + dy, 'K')
  } else {
    S(2, 3 + dy, 'N')
    S(3, 3 + dy, 'N')
  }
  S(0, 5 + dy, 'N')
  S(0, 6 + dy, 'N')
}

// mode: 'stand' | 'sit' | 'sleep'. legs (stand only): 'stand' | 'a' | 'b'. tail: 'down' | 'up'
function drawDog(mode, legs, tail) {
  const t = grid()
  const { g, R, S } = t
  if (mode === 'stand') {
    R(9, 5, 21, 10, 'B')
    R(7, 3, 10, 9, 'B')
    head(t)
    R(1, 8, 2, 8, 'P')
    if (tail === 'down') {
      R(22, 5, 23, 6, 'B')
      S(23, 7, 'B')
      S(23, 8, 'B')
    } else {
      R(22, 4, 23, 5, 'B')
      S(23, 3, 'B')
      S(23, 2, 'B')
    }
    const legSet = {
      stand: [[8, 11, 15], [11, 11, 15], [16, 11, 15], [19, 11, 15]],
      a: [[7, 11, 15], [12, 11, 13], [16, 11, 13], [20, 11, 15]],
      b: [[8, 11, 13], [13, 11, 15], [17, 11, 15], [19, 11, 13]],
    }[legs]
    for (const [x, top, bottom] of legSet) {
      R(x, top, x + 1, bottom, 'B')
      R(x, bottom, x + 1, bottom, 'F')
    }
    R(9, 4, 10, 9, 'C')
    R(9, 10, 10, 11, 'Y')
  } else if (mode === 'sit') {
    // upright: head high, chest forward, haunches on the ground, front legs straight down
    R(7, 3, 10, 9, 'B')
    R(8, 8, 13, 14, 'B')
    R(11, 6, 15, 12, 'B')
    R(12, 9, 19, 15, 'B')
    head(t)
    R(1, 8, 2, 8, 'P')
    R(8, 10, 9, 15, 'B')
    R(8, 15, 9, 15, 'F')
    R(14, 15, 17, 15, 'F')
    if (tail === 'down') R(20, 14, 23, 15, 'B')
    else {
      R(20, 14, 21, 15, 'B')
      R(22, 12, 23, 14, 'B')
    }
    R(9, 4, 10, 8, 'C')
    R(9, 9, 10, 10, 'Y')
  } else {
    // asleep: flat on the ground, chin on the front paws, eyes closed
    R(8, 9, 21, 15, 'B')
    head(t, { dy: 6, eyeOpen: false })
    R(0, 15, 6, 15, 'F')
    R(22, 13, 23, 15, 'B')
    R(9, 9, 10, 14, 'C')
    S(9, 15, 'Y')
    S(10, 15, 'Y')
  }
  return toRects(g)
}

export default function PixelDog() {
  const dog = useRef(null)
  const st = useRef(null)
  const [pose, setPose] = useState({ mode: 'stand', legs: 'stand', tail: 'down', dir: -1 })
  const [barking, setBarking] = useState(false)
  const [prints, setPrints] = useState([])
  const frames = useMemo(() => {
    const f = {}
    for (const legs of ['stand', 'a', 'b']) for (const tail of ['down', 'up']) f[`stand-${legs}-${tail}`] = drawDog('stand', legs, tail)
    for (const tail of ['down', 'up']) f[`sit-stand-${tail}`] = drawDog('sit', 'stand', tail)
    f['sleep-stand-down'] = drawDog('sleep', 'stand', 'down')
    return f
  }, [])

  useEffect(() => {
    const el = dog.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clamp = (x) => Math.max(8, Math.min(window.innerWidth - WIDTH - 8, x))
    const now0 = performance.now()
    const timers = new Set()
    let printId = 0
    // Drop a paw print under the dog's feet, pointing the way it is heading (0deg = up)
    const stamp = (x, y, heading) => {
      const id = ++printId
      setPrints((p) => [...p.slice(-(MAX_PRINTS - 1)), { id, x, y, rot: heading }])
      const t = setTimeout(() => {
        setPrints((p) => p.filter((q) => q.id !== id))
        timers.delete(t)
      }, PRINT_LIFE)
      timers.add(t)
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches // phones and tablets: home corner + drag
    const homeX = (side) => (side === 'right' ? window.innerWidth - WIDTH - 8 : 8)
    const s = {
      x: coarse ? homeX('right') : clamp(24), y: 0, target: coarse ? homeX('right') : clamp(24), home: 'right', drag: null, coarse,
      away: false, arrivedAt: 0, trav: 0, foot: 1, dir: -1, last: now0, active: now0, step: 0, wag: 0, mode: 'stand', legs: 'stand', tail: 'down',
    }
    s.homeX = homeX
    st.current = s
    el.style.transform = `translate(${s.x}px, ${s.y}px)`
    const poke = () => {
      s.active = performance.now()
    }
    const aim = (e) => {
      if (!reduce && !coarse) s.target = clamp(e.clientX - WIDTH / 2)
    }
    const onMove = (e) => {
      poke()
      if (e.pointerType !== 'touch') aim(e)
    }
    // Phones: a tap anywhere but on the dog sends it trotting there; it returns to its corner afterwards
    const onDown = (e) => {
      poke()
      if (e.pointerType !== 'touch' || reduce || el.contains(e.target)) return
      s.target = clamp(e.clientX - WIDTH / 2)
      s.away = true
      s.arrivedAt = 0
    }
    const onResize = () => {
      s.x = clamp(s.x)
      s.target = coarse ? homeX(s.home) : clamp(s.target)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    for (const ev of ['scroll', 'wheel', 'keydown', 'touchstart', 'touchmove']) window.addEventListener(ev, poke, { passive: true })
    window.addEventListener('resize', onResize)
    let raf
    const tick = (now) => {
      const dt = Math.min(0.05, (now - s.last) / 1000)
      s.last = now
      const dx = s.target - s.x
      const falling = !s.drag && s.y < -1
      const moving = !!s.drag || Math.abs(dx) > 6 || falling
      if (moving) s.active = now
      if (s.coarse && s.away && !s.drag) {
        // after a trip, wait a moment where it arrived, then head back to the corner
        if (moving) s.arrivedAt = 0
        else if (!s.arrivedAt) s.arrivedAt = now
        else if (now - s.arrivedAt > RETURN_DELAY) {
          s.target = homeX(s.home)
          s.away = false
          s.arrivedAt = 0
        }
      }
      const idle = now - s.active
      const mode = idle >= SLEEP_AFTER ? 'sleep' : idle >= SIT_AFTER ? 'sit' : 'stand'
      if (moving) {
        if (!s.drag) {
          const x0 = s.x
          const y0 = s.y
          if (Math.abs(dx) > 6) {
            s.dir = dx > 0 ? 1 : -1
            s.x += s.dir * Math.min(Math.abs(dx), (falling ? RETURN_SPEED : SPEED) * dt)
          }
          if (s.y < 0) s.y = Math.min(0, s.y + RETURN_SPEED * dt)
          el.style.transform = `translate(${s.x}px, ${s.y}px)`
          // footprints (phones only): one every STEP px, alternating a little above and below the dog's centre line
          const vx = s.x - x0
          const vy = s.y - y0
          s.trav += Math.hypot(vx, vy)
          if (s.coarse && s.trav >= STEP) {
            s.trav -= STEP
            s.foot = -s.foot
            stamp(s.x + WIDTH / 2, 70 + s.y + s.foot * 4, (Math.atan2(vx, -vy) * 180) / Math.PI)
          }
        }
        s.step += dt
        s.wag = 0
      } else {
        s.wag += dt
        s.step = 0
        if (s.coarse && !s.away) s.dir = s.home === 'right' ? -1 : 1 // settled at home: face into the screen
      }
      const legs = moving ? (Math.floor(s.step / 0.13) % 2 ? 'a' : 'b') : 'stand'
      let tail = moving ? 'up' : Math.floor(s.wag / 0.35) % 2 ? 'up' : 'down'
      if (mode === 'sleep') tail = 'down'
      if (mode !== s.mode || legs !== s.legs || tail !== s.tail || s.dir !== Number(el.dataset.dir)) {
        s.mode = mode
        s.legs = legs
        s.tail = tail
        el.dataset.dir = s.dir
        setPose({ mode, legs, tail, dir: s.dir })
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      for (const ev of ['scroll', 'wheel', 'keydown', 'touchstart', 'touchmove']) window.removeEventListener(ev, poke)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Phones: drag the dog anywhere; letting go sends it home, a tap swaps its side
  const clampY = (y) => Math.max(-(window.innerHeight - 100), Math.min(0, y))
  const onDragStart = (e) => {
    const s = st.current
    if (e.pointerType !== 'touch' || !s) return
    e.currentTarget.setPointerCapture(e.pointerId)
    s.drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: s.x, y0: s.y, moved: 0, lastX: s.x }
    s.active = performance.now()
  }
  const onDragMove = (e) => {
    const s = st.current
    const d = s?.drag
    if (!d || e.pointerId !== d.id) return
    const dx = e.clientX - d.sx
    const dy = e.clientY - d.sy
    d.moved = Math.max(d.moved, Math.hypot(dx, dy))
    if (d.moved <= DRAG_SLOP) return
    s.x = Math.max(0, Math.min(window.innerWidth - WIDTH, d.x0 + dx))
    s.y = clampY(d.y0 + dy)
    if (Math.abs(s.x - d.lastX) > 2) {
      s.dir = s.x > d.lastX ? 1 : -1
      d.lastX = s.x
    }
    dog.current.style.transform = `translate(${s.x}px, ${s.y}px)`
    s.active = performance.now()
  }
  const onDragEnd = (e) => {
    const s = st.current
    const d = s?.drag
    if (!d || e.pointerId !== d.id) return
    s.drag = null
    s.away = false
    s.active = performance.now()
    if (d.moved <= DRAG_SLOP && e.type === 'pointerup') {
      s.home = s.home === 'right' ? 'left' : 'right' // a tap: run to the other side
      s.y = 0
    }
    s.target = s.homeX(s.home)
  }

  const bark = () => {
    setBarking(true)
    setTimeout(() => setBarking(false), 1100)
  }

  const asleep = pose.mode === 'sleep'
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-1 z-40 h-20">
      {prints.map((p) => (
        <svg key={p.id} viewBox="0 0 24 24" className="paw-print" style={{ left: p.x, top: p.y, '--r': `${p.rot}deg`, width: 22, height: 22 }} fill="#161616" aria-hidden="true">
          <path d="M12 12.5c-2.9 0-5.7 2.6-5.7 5 0 1.7 1.2 2.8 3 2.8 1 0 1.8-.5 2.7-.5s1.7.5 2.7.5c1.8 0 3-1.1 3-2.8 0-2.4-2.8-5-5.7-5z" />
          <ellipse cx="4.9" cy="10.2" rx="1.9" ry="2.4" transform="rotate(-22 4.9 10.2)" />
          <ellipse cx="9.1" cy="5.9" rx="2" ry="2.7" transform="rotate(-8 9.1 5.9)" />
          <ellipse cx="14.9" cy="5.9" rx="2" ry="2.7" transform="rotate(8 14.9 5.9)" />
          <ellipse cx="19.1" cy="10.2" rx="1.9" ry="2.4" transform="rotate(22 19.1 10.2)" />
        </svg>
      ))}
      <div ref={dog} className="absolute bottom-0 left-0" style={{ width: WIDTH }} data-dir="-1">
        {barking && (
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-[0.8125rem] font-bold text-ink">
            Woof!
          </span>
        )}
        {asleep && (
          <span aria-hidden="true" className="dog-zzz absolute -top-5 left-2 font-mono text-[0.9375rem] font-bold text-grey-600">
            z<span>z</span>
            <span>Z</span>
          </span>
        )}
        <button
          type="button"
          onClick={bark}
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
          aria-label="Say hi to the dog. It barks."
          className={`pointer-events-auto block cursor-pointer ${barking ? 'dog-hop' : ''}`}
          style={{ width: WIDTH, transform: pose.dir > 0 ? 'scaleX(-1)' : undefined, touchAction: 'none' }}
        >
          <svg viewBox="0 0 24 16" width={WIDTH} height={(WIDTH * 16) / 24} shapeRendering="crispEdges" aria-hidden="true">
            {frames[`${pose.mode}-${pose.legs}-${pose.tail}`]}
          </svg>
        </button>
      </div>
    </div>
  )
}
