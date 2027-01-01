import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useMatch } from 'react-router-dom'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import ScrollManager from '@/components/layout/ScrollManager'
import Highlighter from '@/components/effects/Highlighter'
import Home from '@/pages/home/Home'

// Home ships in the main bundle; everything else loads on demand.
const CaseStudy = lazy(() => import('@/pages/case-study/CaseStudy'))
const EcomSuiteCaseStudy = lazy(() => import('@/pages/case-study/EcomSuiteCaseStudy'))
const LmsCaseStudy = lazy(() => import('@/pages/case-study/LmsCaseStudy'))
const BidsquareCaseStudy = lazy(() => import('@/pages/case-study/BidsquareCaseStudy'))
const AllWork = lazy(() => import('@/pages/work/AllWork'))
const AboutPage = lazy(() => import('@/pages/about/AboutPage'))
// Private for now: Playground and its Visual design gallery exist only on the local
// dev server and are left out of the published build. To publish them, drop the DEV checks
// here and in Nav.jsx.
const Playground = import.meta.env.DEV ? lazy(() => import('@/pages/playground/Playground')) : null
const PlaygroundCase = import.meta.env.DEV ? CaseStudy : null
const VisualDesign = import.meta.env.DEV ? lazy(() => import('@/pages/visual-design/VisualDesign')) : null
const Book = lazy(() => import('@/pages/book/Book'))
const Resume = lazy(() => import('@/pages/resume/Resume'))
const ThankYou = lazy(() => import('@/pages/thank-you/ThankYou'))
const NotFound = lazy(() => import('@/pages/not-found/NotFound'))

export default function App() {
  // The eComSuite case study is has its own styles and footer; it shares only the site nav
  const standalone = useMatch('/work/ecom-suite')
  const lms = useMatch('/work/ai-learning-platform')
  const bidsquare = useMatch('/work/bidsquare')
  if (standalone || lms || bidsquare) {
    return (
      <>
        <ScrollManager />
        <Nav />
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          {bidsquare ? <BidsquareCaseStudy /> : lms ? <LmsCaseStudy /> : <EcomSuiteCaseStudy />}
        </Suspense>
      </>
    )
  }
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Highlighter />
      <Nav />
      <main id="main">
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<AllWork />} />
            <Route path="/work/visual-design" element={<Navigate to="/playground/visual-design" replace />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/about" element={<AboutPage />} />
            {Playground && <Route path="/playground" element={<Playground />} />}
            {PlaygroundCase && <Route path="/playground/:slug" element={<PlaygroundCase playground />} />}
            {VisualDesign && <Route path="/playground/visual-design" element={<VisualDesign />} />}
            <Route path="/book" element={<Book />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
