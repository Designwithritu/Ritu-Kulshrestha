import { House, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageMeta from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">
        <SearchX aria-hidden="true" />
        404
      </p>
      <h1 className="mt-3 text-h1 font-semibold">This page wandered off.</h1>
      <Link to="/" className="btn btn-primary mt-8">
        <House aria-hidden="true" className="size-4" />
        Back to home
      </Link>
    </div>
  )
}
