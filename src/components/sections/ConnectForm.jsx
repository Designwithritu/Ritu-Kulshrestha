import { CircleAlert } from 'lucide-react'
import { useEffect, useState } from 'react'
import { mailto, profile } from '@/data/site'

// "Leave a message" form. It posts straight to FormSubmit (free form-to-email), which
// runs a spam check, emails me, sends the visitor an auto-reply, then returns them to
// /thank-you. The auto-reply only works with a normal post, not a background request.
// The first ever submission needs a one-time activation click in my inbox.
const ENDPOINT = `https://formsubmit.co/${profile.email}`
const AUTO_REPLY = 'Thanks for getting in touch! Your message has reached me and I will reply soon. Ritu Kulshrestha'
const label = 'block text-[0.9375rem] font-normal text-ink-2'

// Each rule returns a short corrective tip, or '' when the value is fine.
const rules = {
  'First name': (v) => (v.trim() ? '' : 'Enter your first name.'),
  'Last name': (v) => (v.trim() ? '' : 'Enter your last name.'),
  email: (v) => {
    if (!v.trim()) return 'Enter your email so I can reply.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Check your email. It should look like name@company.com.'
  },
  // Optional: only checked when something is typed
  mobile: (v) => {
    if (!v.trim()) return ''
    return /^\+?[\d\s\-()]{7,20}$/.test(v.trim()) ? '' : 'Use digits only, with an optional + and country code, like +91 98765 43210.'
  },
  // Optional: no rule, so it is never flagged
  message: () => '',
}

export default function ConnectForm() {
  const [status, setStatus] = useState('idle') // idle | sending | offline
  const [errors, setErrors] = useState({})

  // Coming back with the browser's Back button can restore the "Sending…" state
  useEffect(() => {
    const reset = () => setStatus('idle')
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  // Check a field when you leave it, then keep re-checking as you fix it
  const recheck = (e) => {
    const n = e.target.name
    if (!rules[n]) return
    if (e.type === 'blur' || errors[n]) setErrors((prev) => ({ ...prev, [n]: rules[n](e.target.value) }))
  }

  const submit = (e) => {
    const form = e.currentTarget
    const data = new FormData(form)
    const next = {}
    for (const n of Object.keys(rules)) next[n] = rules[n](String(data.get(n) ?? ''))
    const firstBad = Object.keys(rules).find((n) => next[n])
    if (firstBad) {
      e.preventDefault()
      setErrors(next)
      setStatus('idle')
      form.elements[firstBad]?.focus()
      return
    }
    if (!navigator.onLine) {
      e.preventDefault()
      setStatus('offline')
    } else setStatus('sending')
  }

  // One labelled field with its corrective tip underneath when it has an error
  const input = (name, text, props = {}, Tag = 'input') => {
    const tip = errors[name]
    const tipId = `tip-${name.replace(/\s+/g, '-')}`
    return (
      <div>
        <label className={label}>
          {text}
          <Tag
            name={name}
            className="field"
            aria-invalid={tip ? 'true' : undefined}
            aria-describedby={tip ? tipId : undefined}
            {...props}
          />
        </label>
        {tip && (
          <p id={tipId} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-snug text-red-500">
            <CircleAlert aria-hidden="true" className="mt-px size-4 shrink-0" strokeWidth={1.8} />
            {tip}
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      action={ENDPOINT}
      method="POST"
      noValidate
      onSubmit={submit}
      onBlur={recheck}
      onChange={recheck}
      aria-label="Contact form"
      className="grid gap-3"
    >
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_autoresponse" value={AUTO_REPLY} />
      <input type="hidden" name="_next" value={`${window.location.origin}/thank-you`} />
      <div className="grid gap-3 sm:grid-cols-2 sm:items-start">
        {input('First name', 'Name', { autoComplete: 'given-name', placeholder: 'First name' })}
        {input('Last name', 'Last name', { autoComplete: 'family-name', placeholder: 'Last name' })}
      </div>
      {input('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
      {input('mobile', 'Mobile number (optional)', { type: 'tel', autoComplete: 'tel', placeholder: '+91 98765 43210' })}
      {input('message', 'Message (optional)', { rows: 2, placeholder: 'I wanted to connect regarding…' }, 'textarea')}
      <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={status === 'sending'} className="btn btn-primary btn-submit w-full">
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </button>
      <p className="text-[0.8125rem] text-muted">Your details are only used to reply to you, and are delivered by FormSubmit.</p>
      {status === 'offline' && (
        <p role="alert" className="text-base text-ink">
          You seem to be offline, so this didn’t send. <a className="link" href={mailto()}>Or email me</a>.
        </p>
      )}
    </form>
  )
}
