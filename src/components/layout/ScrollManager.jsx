import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToStacked } from '@/components/effects/SectionStack'

// New page → top. Hash link (e.g. /#work from a case study) → that section,
// once the lazily loaded page has rendered it.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    let tries = 0
    const find = () => {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        if (!scrollToStacked(el)) el.scrollIntoView({ behavior: 'smooth' })
      } else if (tries++ < 20) setTimeout(find, 50)
    }
    // a short wait lets the mobile menu close first, or the target shifts mid-scroll
    setTimeout(find, 60)
  }, [pathname, hash, key])

  return null
}
