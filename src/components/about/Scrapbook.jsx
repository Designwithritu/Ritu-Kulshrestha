import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { happyThings, intro, stories } from '@/data/scrapbook'
//hey
// Ritu's scrapbook as an infinite canvas: drag the paper to pan, drag any photo or
// note to move it. Content lives in src/data/scrapbook.js.
// All handwriting on the canvas is blue gel-pen ink
const ink = 'var(--color-gel-pen)'
const pink = 'var(--color-gel-pen)'
const hand = "'Caveat Variable', cursive"
// Pastel aqua, lime, pink and butter, for the tags
const TAG_COLORS = ['var(--color-pastel-aqua)', 'var(--color-pastel-lime)', 'var(--color-pastel-pink)', 'var(--color-pastel-butter)']
const paper = { background: 'var(--color-photo-paper)', boxShadow: '0 6px 16px rgba(60,35,20,.22)' }
const src = (file) => `/img/scrapbook/${file}.webp`

/* ── layout ── */
const TOP = 90 // room for the story label
const COLUMN = 880 // tallest a column grows before starting the next one
const GAP = 48
const STORY_GAP = 260
const SPREAD_GAP = 900 // keeps the neighbouring pair out of view
const WIDE = 900 // from this canvas width, two stories are shown side by side
const TILT = [-2.5, 2, -1.5, 2, -1, 2.5]
const NUDGE = [0, 12, -8, 6]
const ZOOM = 0.72 // largest default zoom

function height(it) {
  if (it.type === 'photo') {
    const [w, h] = it.ratio.split('/').map(Number)
    return ((it.width - 20) * h) / w + 62
  }
  if (it.type === 'note') return it.lines.length * 31 + 52
  if (it.type === 'aside') return it.lines.length * 36
  if (it.type === 'stamp') return 160
  if (it.type === 'map') return 560
  return COLUMN // intro
}

// Fill columns top to bottom, then centre each column in the board.
function arrange(story) {
  const columns = [[]]
  let used = 0
  story.items.forEach((it, i) => {
    const h = height(it)
    if (used && used + h > COLUMN) {
      columns.push([])
      used = 0
    }
    columns.at(-1).push({ it, h, i })
    used += h + GAP
  })

  let left = 0
  const placed = []
  for (const col of columns) {
    const width = Math.max(...col.map((c) => c.it.width))
    const total = col.reduce((sum, c) => sum + c.h, 0) + GAP * (col.length - 1)
    let top = TOP + Math.max(0, (COLUMN - total) / 2)
    for (const { it, h, i } of col) {
      const fixed = it.type === 'intro' || it.type === 'map'
      placed.push({
        ...it,
        id: `${story.id}-${i}`,
        x: it.x ?? left + (width - it.width) / 2 + (fixed ? 0 : NUDGE[i % 4]),
        y: it.y ?? top,
        rot: fixed ? 0 : TILT[i % TILT.length],
      })
      top += h + GAP
    }
    left += width + GAP
  }
  return { ...story, placed, width: left - GAP }
}

// Stories are shown in pairs ("spreads"), each pair centred on its own stretch of canvas.
const arranged = stories.map(arrange)
const pairs = arranged.reduce((all, board, i) => {
  if (i % 2) all.at(-1).push(board)
  else all.push([board])
  return all
}, [])
const pairWidth = (pair) => pair.reduce((sum, board) => sum + board.width, STORY_GAP * (pair.length - 1))
const WIDEST = Math.max(...pairs.map(pairWidth))

const boards = pairs.flatMap((pair, spread) => {
  const center = spread * (WIDEST + SPREAD_GAP) + WIDEST / 2
  let left = center - pairWidth(pair) / 2
  return pair.map((board) => {
    const placed = { ...board, left, spread, center }
    left += board.width + STORY_GAP
    return placed
  })
})

/* ── pieces ── */
function HappyMap() {
  const at = [[180, 70], [500, 40], [820, 70], [120, 200], [880, 200], [120, 420], [880, 420], [180, 550], [500, 585], [820, 550]]
  const lines = [
    'M334 190Q312 153 270 132', 'M500 175Q510 135 500 110', 'M666 190Q708 153 730 132', 'M302 255Q274 234 226 229', 'M698 255Q746 234 774 229',
    'M302 365Q274 370 226 391', 'M698 365Q746 370 774 391', 'M334 430Q312 451 270 488', 'M500 448Q510 472 500 514', 'M666 430Q708 451 730 488',
  ]
  return (
    <svg viewBox="0 0 1000 620" role="img" aria-label={`Things that make me happy: ${happyThings.join(', ')}`} className="block w-full">
      {lines.map((d) => (
        <path key={d} d={d} fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
      ))}
      {happyThings.slice(0, at.length).map((label, i) => (
        <text key={label} x={at[i][0]} y={at[i][1]} textAnchor="middle" fontSize="42" fill={i % 2 ? pink : ink}>{label}</text>
      ))}
      <text x="500" y="300" textAnchor="middle" fontSize="62" fontWeight="700" fill={ink}>THINGS THAT</text>
      <text x="500" y="362" textAnchor="middle" fontSize="62" fontWeight="700" fill={ink}>MAKE ME HAPPY</text>
    </svg>
  )
}

function Intro() {
  const faded = 'opacity-50 blur-[1.3px]'
  return (
    <div className="space-y-3 text-[1.8rem] leading-[1.2]" style={{ color: pink }}>
      <div aria-hidden="true" className="flex flex-wrap gap-1.5 text-2xl text-ink">
        {intro.tags.map((label, i) => (
          <span key={label} className="px-3 pb-2.5 pt-1" style={{ background: TAG_COLORS[i % TAG_COLORS.length], rotate: `${TILT[i % TILT.length]}deg` }}>
            {label}
          </span>
        ))}
      </div>
      <h2 className="-rotate-3 pt-5 text-[5.5rem] font-bold leading-[0.95]" style={{ fontFamily: hand, color: ink }}>
        hi, i’m Ritu <span style={{ color: pink }}>♡</span>
      </h2>
      <p>UX + product designer. I like quirky things, <s>neat things</s> things slightly out of order, prints that clash, comics and characters with opinions.</p>
      <p style={{ color: ink }}>I sketch streets, shape clay, pour paint to see how <span className={faded}>colours bleed into</span> each other, and hoard journals like they might run out.</p>
    </div>
  )
}

function Piece({ it }) {
  if (it.type === 'intro') return <Intro />
  if (it.type === 'map') return <HappyMap />
  if (it.type === 'photo')
    return (
      <figure className="relative p-2.5 pb-3" style={paper}>
        <span aria-hidden="true" className="absolute -top-3 left-[32%] h-6 w-[36%] -rotate-3 opacity-80" style={{ background: it.tape }} />
        <img src={src(it.file)} alt={it.alt ?? ''} loading="lazy" draggable={false} className="block w-full object-cover" style={{ aspectRatio: it.ratio }} />
        <figcaption className="pt-2 text-center text-[1.375rem] leading-tight" style={{ color: ink }}>{it.caption}</figcaption>
      </figure>
    )
  if (it.type === 'note')
    return (
      <p className="rounded-br-2xl px-4 pb-7 pt-6 text-[1.7rem] leading-[1.15] shadow-[2px_8px_14px_rgb(60_35_20/0.2)]" style={{ background: it.bg, color: ink }}>
        {it.lines.map((l) => (
          <span key={l} className={`block ${l.startsWith('~') ? 'opacity-50 blur-[1.3px]' : ''}`}>{l.replace('~', '')}</span>
        ))}
      </p>
    )
  if (it.type === 'stamp')
    return (
      <div className="border-[5px] border-dotted border-stamp-edge bg-stamp-paper p-2 shadow-md">
        <img src={src(it.file)} alt="" loading="lazy" draggable={false} className="block aspect-square w-full object-cover" />
        <p className="pt-1.5 text-center font-display text-xs tracking-[3px]">{it.label}</p>
      </div>
    )
  return (
    <p className="text-center text-[1.9rem] leading-tight" style={{ color: it.color }}>
      {it.lines.map((l) => (
        <span key={l} className="block">{l}</span>
      ))}
    </p>
  )
}

/* ── canvas ── */
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export default function Scrapbook() {
  const viewport = useRef(null)
  const drag = useRef(null)
  const top = useRef(1)
  const [cam, setCam] = useState({ x: 0, y: 0, s: 1 })
  const [glide, setGlide] = useState(false) // animate jumps, never dragging
  const [moved, setMoved] = useState({}) // id → { dx, dy, z }
  const [width, setWidth] = useState(0)

  // Default camera: the story's pair on wide screens, the story alone on narrow ones.
  // Every view uses the same scale, so nothing jumps in size between stories.
  const frame = (board) => {
    const { clientWidth: w, clientHeight: h } = viewport.current
    const y = (s) => Math.max(44, (h - 70 - (TOP + COLUMN) * s) / 2) // 44: clear of the site nav
    const fit = Math.min(ZOOM, (h - 110) / (TOP + COLUMN))
    if (w >= WIDE) {
      const s = Math.min(fit, (w - 120) / WIDEST)
      return { s, x: w / 2 - board.center * s, y: y(s) }
    }
    const s = Math.min(fit, Math.max(w / 650, 0.55))
    const fits = board.width * s < w - 48
    return { s, x: (fits ? (w - board.width * s) / 2 : 16) - board.left * s, y: y(s) }
  }

  const jump = (board) => {
    setGlide(true)
    setCam(frame(board))
  }

  // Highlight whatever is in the middle of the view, however you got there.
  const middle = (width / 2 - cam.x) / cam.s
  const distance = (board) => Math.abs((width >= WIDE ? board.center : board.left + board.width / 2) - middle)
  const nearest = boards.reduce((best, board) => (distance(board) < distance(best) ? board : best))
  const isActive = (board) => (width >= WIDE ? board.spread === nearest.spread : board.id === nearest.id)

  const zoom = (factor, cx, cy) => {
    const el = viewport.current
    const px = cx ?? el.clientWidth / 2
    const py = cy ?? el.clientHeight / 2
    setCam((c) => {
      const s = clamp(c.s * factor, 0.3, 1.6)
      return { s, x: px - ((px - c.x) * s) / c.s, y: py - ((py - c.y) * s) / c.s }
    })
  }

  const pan = (dx, dy) => setCam((c) => ({ ...c, x: c.x + dx, y: c.y + dy }))

  const reset = () => {
    setMoved({})
    jump(boards[0])
  }

  useLayoutEffect(() => {
    let last = 0
    const watch = new ResizeObserver(() => {
      const next = viewport.current.clientWidth
      if (next === last) return
      last = next
      setWidth(next)
      setCam(frame(boards[0]))
    })
    watch.observe(viewport.current)
    return () => watch.disconnect()
  }, [])

  // Sideways scroll / shift+wheel pans, ctrl+wheel (pinch) zooms. A plain
  // vertical wheel is left alone so the page can still scroll past the canvas.
  useEffect(() => {
    const el = viewport.current
    const onWheel = (e) => {
      const sideways = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)
      if (!e.ctrlKey && !sideways) return
      e.preventDefault()
      setGlide(false)
      const box = el.getBoundingClientRect()
      if (e.ctrlKey) zoom(Math.exp(-e.deltaY / 200), e.clientX - box.left, e.clientY - box.top)
      else if (e.deltaX) pan(-e.deltaX, -e.deltaY)
      else pan(-e.deltaY, 0)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const down = (e) => {
    if (e.button !== 0 || drag.current) return
    const id = e.target.closest('[data-item]')?.dataset.item
    e.currentTarget.setPointerCapture(e.pointerId)
    setGlide(false)
    drag.current = { pointer: e.pointerId, id, x: e.clientX, y: e.clientY }
    if (id) {
      const z = ++top.current
      setMoved((m) => ({ ...m, [id]: { dx: 0, dy: 0, ...m[id], z } }))
    }
  }

  const move = (e) => {
    const d = drag.current
    if (!d || d.pointer !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    d.x = e.clientX
    d.y = e.clientY
    const { id } = d
    if (id) setMoved((m) => ({ ...m, [id]: { ...m[id], dx: m[id].dx + dx / cam.s, dy: m[id].dy + dy / cam.s } }))
    else pan(dx, dy)
  }

  const up = (e) => {
    if (drag.current?.pointer === e.pointerId) drag.current = null
  }

  const keys = (e) => {
    const step = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key]
    if (step) pan(...step)
    else if (e.key === '+' || e.key === '=') zoom(1.15)
    else if (e.key === '-') zoom(1 / 1.15)
    else if (e.key === '0') jump(boards[0])
    else return
    e.preventDefault()
  }

  const tool = 'flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-[0.9375rem] transition-colors hover:text-teal-800'
  const bar = 'pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-white/90 p-1 shadow-card backdrop-blur'

  return (
    // data-grab: the highlighter pen leaves the canvas alone
    <section data-grab="" aria-label="Scrapbook" className="relative w-full select-none border-y border-line" style={{ fontFamily: hand }}>
      <div
        ref={viewport}
        tabIndex={0}
        role="group"
        aria-label="Scrapbook canvas. Drag to move around, or use the arrow keys. Plus and minus zoom."
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={keys}
        className="relative h-[max(780px,calc(100svh-80px))] cursor-grab touch-pan-y overflow-clip bg-line/30 bg-[radial-gradient(rgb(122_128_141/0.35)_1px,transparent_1.3px)] active:cursor-grabbing"
        style={{ backgroundSize: `${26 * cam.s}px ${26 * cam.s}px`, backgroundPosition: `${cam.x}px ${cam.y}px` }}
      >
        <div
          className={`absolute left-0 top-0 origin-top-left ${glide ? 'transition-transform duration-700 ease-out-soft' : ''}`}
          style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}
        >
          {boards.map((board, n) => (
            <div key={board.id} className="absolute top-0" style={{ left: board.left }}>
              {board.id !== 'hello' && (
                <p className="absolute left-0 top-2 flex w-max -rotate-2 items-center gap-3 text-6xl font-bold" style={{ color: ink }}>
                  {/* the number tells the eye where to go next */}
                  <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full border-[3px] border-current pb-1 text-4xl">{n}</span>
                  {board.label}
                </p>
              )}
              {board.placed.map((it) => {
                const m = moved[it.id]
                return (
                  <div
                    key={it.id}
                    data-item={it.id}
                    className="absolute touch-none"
                    style={{ left: it.x, top: it.y, width: it.width, translate: m ? `${m.dx}px ${m.dy}px` : undefined, rotate: `${it.rot}deg`, zIndex: m?.z ?? 1 }}
                  >
                    <Piece it={it} />
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col-reverse items-center gap-2 font-sans lg:flex-row lg:justify-center">
        <nav aria-label="Scrapbook stories" className={`${bar} max-w-full overflow-x-auto`}>
          {boards.map((board) => (
            <button
              key={board.id}
              type="button"
              aria-pressed={isActive(board)}
              onClick={() => jump(board)}
              className={`${tool} shrink-0 whitespace-nowrap aria-pressed:bg-aqua-soft aria-pressed:font-semibold`}
            >
              {board.label}
            </button>
          ))}
        </nav>
        <div className={bar}>
          <button type="button" aria-label="Zoom out" onClick={() => { setGlide(true); zoom(1 / 1.2) }} className={tool}><Minus aria-hidden="true" className="size-4" /></button>
          <button type="button" aria-label="Zoom in" onClick={() => { setGlide(true); zoom(1.2) }} className={tool}><Plus aria-hidden="true" className="size-4" /></button>
          <button type="button" onClick={reset} className={`${tool} gap-1.5`}><RotateCcw aria-hidden="true" className="size-4" />Reset</button>
        </div>
      </div>

      <p aria-hidden="true" className="pointer-events-none absolute right-4 top-3 rounded-full bg-white/90 px-3 py-1 font-sans text-sm text-muted shadow-card">
        Drag to explore · move anything
      </p>
    </section>
  )
}
