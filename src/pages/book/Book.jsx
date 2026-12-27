import { CalendarDays, CalendarPlus, ChevronLeft, CircleCheck, Clock } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageMeta from '@/hooks/usePageMeta'
import { mailto, profile } from '@/data/site'

// Meeting request page. Slots are offered in India time from tomorrow, weekdays only.
// Requests are sent by FormSubmit (a free form-to-email service): one email to me,
// with a copy to the visitor. The first ever request needs a one-time activation click.
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`
const SLOTS = ['10:00', '11:30', '14:00', '15:30', '17:00']
const MINUTES = 30
const DAYS_AHEAD = 21

// A calendar day with no time-zone surprises (held at UTC midnight)
const day = (ms) => new Date(ms)
const key = (d) => d.toISOString().slice(0, 10)
const fmt = (d, opts) => d.toLocaleDateString('en-GB', { timeZone: 'UTC', ...opts })
const istToday = () => Math.floor((Date.now() + 5.5 * 36e5) / 864e5) * 864e5

// Start of the slot as a real moment (India is UTC+5:30)
const startOf = (date, slot) => {
  const [h, m] = slot.split(':').map(Number)
  return new Date(date.getTime() + (h * 60 + m - 330) * 60000)
}

const calendarFile = (start, name) => {
  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const end = new Date(start.getTime() + MINUTES * 60000)
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Portfolio//Booking//EN', 'BEGIN:VEVENT',
    `UID:${start.getTime()}@ritu-portfolio`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:Intro call: ${name} and ${profile.name} (to be confirmed)`, 'END:VEVENT', 'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

const field = 'field'

export default function Book() {
  usePageMeta('Book a call', 'Pick a day and time for a 30-minute intro call with Ritu Kulshrestha, Product & UX Designer.')
  const today = istToday()
  const days = Array.from({ length: DAYS_AHEAD }, (_, i) => day(today + (i + 1) * 864e5))
  const open = (d) => d.getUTCDay() !== 0 && d.getUTCDay() !== 6
  const [date, setDate] = useState(() => days.find(open))
  const [slot, setSlot] = useState(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [sent, setSent] = useState(null)

  const start = slot && startOf(date, slot)
  const local = start?.toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })
  const when = slot && `${fmt(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${slot} IST`

  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (data._honey) return
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          'Requested slot': `${when} (${MINUTES} minutes)`,
          'Visitor local time': local,
          message: data.message || '—',
          _subject: `Call request: ${data.name}, ${when}`,
          _cc: data.email,
          _template: 'table',
        }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || String(body.success) === 'false') throw new Error(body.message)
      setSent({ name: data.name, email: data.email, when, start })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const lead = days[0].getUTCDay() // blank cells before tomorrow, Monday first
  const blanks = (lead + 6) % 7

  return (
    <div className="container-page pb-14 pt-8 md:pb-20 md:pt-14">
      <Link to="/" className="link flex w-fit items-center gap-1 text-[0.9375rem]">
        <ChevronLeft aria-hidden="true" className="size-4" />Home
      </Link>
      <p className="eyebrow mt-10">
        <CalendarDays aria-hidden="true" />
        Book a call
      </p>
      <h1 className="mt-3 max-w-3xl text-display font-semibold">Pick a day. Let’s talk.</h1>
      <p className="mt-4 max-w-2xl text-lead text-grey-600">A {MINUTES}-minute intro call. Choose a weekday from tomorrow onwards and I’ll confirm by email.</p>

      {status === 'sent' ? (
        <div role="status" className="mt-10 max-w-xl rounded-[var(--radius-card)] border-2 border-dashed border-aqua bg-aqua-soft p-8">
          <p className="eyebrow">
            <CircleCheck aria-hidden="true" />
            Request sent
          </p>
          <h2 className="mt-4 text-h2 font-semibold">{sent.when}</h2>
          <p className="mt-3 text-muted">
            Thanks, {sent.name}. The request has gone to me with a copy to {sent.email}. Check spam if you don’t see it. The slot is confirmed once I reply.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={calendarFile(sent.start, sent.name)} download="intro-call.ics" className="btn btn-primary">
              <CalendarPlus aria-hidden="true" className="size-4" />
              Add to calendar
            </a>
            <Link to="/" className="btn btn-ghost">
              Back home
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Desk calendar */}
          <section aria-label="Choose a day" className="lg:col-span-6">
            <div className="relative mx-auto max-w-sm rounded-[var(--radius-card)] border border-line bg-white shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)] lg:mx-0">
              <div aria-hidden="true" className="absolute -top-3 left-0 right-0 flex justify-around px-8">
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} className="h-7 w-2.5 rounded-full border-2 border-ink-2 bg-white" />
                ))}
              </div>
              {/* Tear-off page for the chosen day */}
              <div key={key(date)} className="tear-page flex items-center gap-4 rounded-t-[var(--radius-card)] bg-gradient-to-r from-mint-lime to-mint-aqua px-5 pb-4 pt-7">
                <p className="font-display text-[3.5rem] font-bold leading-none text-ink">{date.getUTCDate()}</p>
                <p className="leading-tight">
                  <span className="block font-display text-h3 font-semibold">{fmt(date, { weekday: 'long' })}</span>
                  <span className="text-ink-2">{fmt(date, { month: 'long', year: 'numeric' })}</span>
                </p>
              </div>
              <div className="p-4">
                <div aria-hidden="true" className="grid grid-cols-7 text-center text-xs font-medium text-muted">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {Array.from({ length: blanks }, (_, i) => (
                    <span key={i} />
                  ))}
                  {days.map((d, i) => {
                    const on = key(d) === key(date)
                    return (
                      <button
                        key={key(d)}
                        type="button"
                        disabled={!open(d)}
                        aria-pressed={on}
                        aria-label={fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}
                        onClick={() => {
                          setDate(d)
                          setSlot(null)
                        }}
                        className="relative grid aspect-square cursor-pointer place-items-center rounded-full text-[0.9375rem] font-semibold hover:text-teal-800 hover:underline hover:underline-offset-4 disabled:cursor-default disabled:font-normal disabled:text-line disabled:no-underline"
                      >
                        {d.getUTCDate()}
                        {(i === 0 || d.getUTCDate() === 1) && <span className="absolute bottom-0.5 text-[0.625rem] font-medium uppercase text-muted">{fmt(d, { month: 'short' })}</span>}
                        {on && (
                          // Hand-drawn marker circle around the chosen day
                          <svg aria-hidden="true" viewBox="0 0 40 40" className="pointer-events-none absolute inset-0 size-full overflow-visible">
                            <path pathLength="1" d="M31 8C22 1 6 6 4 18S11 37 23 36s16-11 13-21S23 3 12 8" fill="none" className="draw-circle stroke-aqua" strokeWidth="2.6" strokeLinecap="round" />
                          </svg>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Time and details */}
          <form onSubmit={submit} className="max-w-sm text-[0.9375rem] lg:col-span-6">
            <fieldset>
              <legend className="flex items-center gap-2 font-display text-[1.0625rem] font-semibold">
                <Clock aria-hidden="true" className="size-4 text-aqua-link" />
                Pick a time (IST)
              </legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SLOTS.map((s) => (
                  <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className="chip !min-h-8 !px-3 !text-[0.875rem]">
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-1 min-h-5 text-[0.8125rem] text-muted" aria-live="polite">
                {local ? `Your time: ${local}` : ''}
              </p>
            </fieldset>

            <label className="mt-2 block text-[0.9375rem] font-semibold">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="mt-3 block text-[0.9375rem] font-semibold">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="mt-3 block text-[0.9375rem] font-semibold">
              What would you like to talk about? <span className="font-normal text-muted">(optional)</span>
              <textarea name="message" rows="2" className={field} />
            </label>
            <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <button type="submit" disabled={!slot || status === 'sending'} className="btn btn-primary mt-4 !min-h-10 !px-5 !text-[0.9375rem]">
              {status === 'sending' ? 'Sending…' : slot ? 'Request this slot' : 'Pick a time first'}
            </button>
            <p className="mt-2 text-[0.8125rem] text-muted">Your details are only used to arrange this call, and are delivered by FormSubmit.</p>
            {status === 'error' && (
              <p role="alert" className="mt-3 text-ink">
                That didn’t send. <a className="link" href={mailto(`Call request: ${when ?? ''}`)}>Email me instead</a>.
              </p>
            )}
          </form>
        </div>
      )}
    </div>
  )
}
