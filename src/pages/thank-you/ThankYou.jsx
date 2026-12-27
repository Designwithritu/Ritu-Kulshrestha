import { CircleCheck, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageMeta from '@/hooks/usePageMeta'

// Where FormSubmit sends visitors after the contact form
export default function ThankYou() {
  usePageMeta('Thank you', 'Your message has been sent to Ritu Kulshrestha.')
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">
        <CircleCheck aria-hidden="true" />
        Message sent
      </p>
      <h1 className="mt-3 text-h1 font-semibold">Thank you for reaching out.</h1>
      <p className="mt-4 max-w-xl text-lead text-grey-600">Your message is on its way. I’ll get back to you soon.</p>
      <Link to="/" className="btn btn-primary mt-8">
        <House aria-hidden="true" className="size-4" />
        Back to home
      </Link>
    </div>
  )
}
