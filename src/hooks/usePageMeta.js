import { useEffect } from 'react'

const SITE = 'Ritu Kulshrestha'
const CANONICAL_ORIGIN = 'https://ritu-kulshrestha.netlify.app'

// Sets a unique <title> and meta description per page.
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Product & UX Designer`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    }
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    // Canonical and og:url follow the current page
    const url = `${CANONICAL_ORIGIN}${location.pathname === '/' ? '/' : location.pathname.replace(/\/$/, '')}`
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url)
  }, [title, description])
}
