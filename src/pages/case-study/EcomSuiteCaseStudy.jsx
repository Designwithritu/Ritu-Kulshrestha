import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import usePageMeta from '@/hooks/usePageMeta'
import body from './ecomsuite/ecomsuite.body.html?raw'
import css from './ecomsuite/ecomsuite.css?raw'
import initEcomSuite from './ecomsuite/ecomsuite.js'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600&display=swap'

// eComSuite case study. A standalone page with its own header, chapter dots and footer, so it
// renders without the site nav. Its styles are injected only while it is open, so they never touch other pages.
// Source: ecomsuite/ (copied unchanged from the finished reference page; images in public/img/ecomsuite/).
export default function EcomSuiteCaseStudy() {
  const navigate = useNavigate()
  const root = useRef(null)
  usePageMeta(
    'eComSuite: a calm control room for Amazon sellers',
    'Product design case study: eComSuite, a seller dashboard for Amazon sellers. Sign-up, an action-led home, inventory, notifications and a semantic-token design system.',
  )

  useEffect(() => {
    const style = document.createElement('style')
    style.dataset.ecomsuite = ''
    style.textContent = css
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONTS
    document.head.append(link, style)
    // Fresh markup on every mount, so the chapter dots and handlers are never added twice (React StrictMode runs effects twice in dev)
    const el = root.current
    el.innerHTML = body
    const stop = initEcomSuite()
    return () => {
      stop()
      el.innerHTML = ''
      style.remove()
      link.remove()
    }
  }, [])

  // Links to other pages of the site go through the router instead of reloading
  const onClick = (e) => {
    const a = e.target.closest?.('a[href^="/"]')
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return
    e.preventDefault()
    navigate(a.getAttribute('href'))
  }

  // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
  return <div ref={root} onClick={onClick} />
}
