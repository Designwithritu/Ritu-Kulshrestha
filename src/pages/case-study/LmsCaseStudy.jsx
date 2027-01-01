import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import usePageMeta from '@/hooks/usePageMeta'
import baseCss from './ecomsuite/ecomsuite.css?raw'
import body from './lms/lms.body.html?raw'
import lmsCss from './lms/lms.css?raw'
import initLms from './lms/lms.js'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Inter:wght@400;500;600&display=swap'

// LearnOS case study, in the same format as Ecom Suite: the shared stylesheet plus a few additions in lms/.
export default function LmsCaseStudy() {
  const navigate = useNavigate()
  const root = useRef(null)
  usePageMeta(
    'AI-Powered LMS',
    'Product design case study: LearnOS, a dashboard that shows L&D leaders whether AI-personalised learning paths are working.',
  )

  useEffect(() => {
    const style = document.createElement('style')
    style.dataset.lms = ''
    style.textContent = baseCss + lmsCss
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONTS
    document.head.append(link, style)
    // Fresh markup on every mount, so the chapter dots and handlers are never added twice (React StrictMode runs effects twice in dev)
    const el = root.current
    el.innerHTML = body
    const stop = initLms()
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
