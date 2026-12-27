import { useEffect, useRef, useState } from 'react'
import Img from '@/components/ui/Img'
import playPrintSound from '@/components/effects/printSound'

/* A small instant printer. It feeds out a polaroid of the portrait,
   in steps like a thermal printer. Prints once on load, and again on click (with sound). */
export default function PolaroidPrinter() {
  const [state, setState] = useState('idle') // idle | printing | done
  const [run, setRun] = useState(0)
  const reduced = useRef(false)

  const print = () => {
    if (reduced.current) return setState('done')
    setRun((n) => n + 1)
    setState('printing')
  }

  useEffect(() => {
    const t = setTimeout(print, 700)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col">
      {/* Printer body */}
      <div data-handle className="relative z-10 touch-none rounded-2xl border border-line bg-white p-3 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted">
            <span className={`size-2 rounded-full ${state === 'printing' ? 'bg-aqua' : 'bg-line'}`} aria-hidden="true" />
            {state === 'printing' ? 'Printing…' : state === 'done' ? 'Printed' : 'Ready'}
          </span>
          <button
            type="button"
            onClick={() => {
              // Sound only on click: browsers block audio before the visitor interacts
              playPrintSound()
              print()
            }}
            disabled={state === 'printing'}
            className="btn btn-ghost whitespace-nowrap !min-h-8 !border-0 !bg-line/60 !px-4 !text-sm hover:!bg-aqua-mid"
          >
            {state === 'idle' ? 'Print' : 'Reprint'}
          </button>
        </div>
        {/* Paper slot */}
        <div className="mt-3 h-2 rounded-full bg-ink" aria-hidden="true" />
      </div>

      {/* Paper exits below the slot; clipped so it appears from inside */}
      <div className="-mt-2.5 min-h-[340px] lg:min-h-[310px] overflow-hidden px-5 pb-6 pt-1" aria-hidden={state === 'idle'}>
        {state !== 'idle' && (
          <figure
            key={run}
            className={`paper relative mx-auto w-[92%] rounded-[3px] border border-black/5 p-2.5 pb-12 shadow-[0_10px_24px_-10px_rgb(0_0_0/0.35)] ${state === 'printing' ? 'feeding' : ''}`}
            style={{ '--tilt': '0deg' }}
            onAnimationEnd={() => setState('done')}
          >
            <div className="relative aspect-square overflow-hidden bg-line">
              <Img k="site/ritu" alt="Polaroid print of Ritu Kulshrestha" sizes="320px" draggable={false} className="print-photo size-full object-cover" />
              <div className="print-tint absolute inset-0" />
              <div className="print-grain absolute inset-0" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3.5 text-center font-display text-base font-semibold text-ink-2">Ritu · India</figcaption>
          </figure>
        )}
      </div>
      <p className="sr-only" role="status">
        {state === 'done' ? 'Photo printed' : ''}
      </p>
    </div>
  )
}
