import { AppWindow, BookOpen, ChevronLeft, Globe, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from '@/components/work/ProjectCard'
import usePageMeta from '@/hooks/usePageMeta'
import { workProjects } from '@/data/projects'

// Featured order first (Bidsquare, Ecom Suite, AI-Powered LMS), then the rest as listed in the data.
const order = ['bidsquare', 'ecom-suite', 'ai-learning-platform']
const rank = (p) => (order.includes(p.slug) ? order.indexOf(p.slug) : order.length)
const sorted = [...workProjects].sort((a, b) => rank(a) - rank(b))

// Websites = Shopify storefronts; Software = product and AI work.
const categories = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'ecommerce', label: 'Websites', icon: Globe },
  { id: 'product', label: 'Software', icon: AppWindow },
]

export default function AllWork() {
  usePageMeta('Product Stories', 'Website and software projects by Ritu Kulshrestha, Product & UX Designer.')
  const [filter, setFilter] = useState('all')
  const shown = sorted.filter((p) => filter === 'all' || p.category === filter)

  return (
    <>
      <header className="container-page pb-10 pt-8 md:pt-14">
        <Link to="/#work" className="link flex w-fit items-center gap-1 text-[0.9375rem]">
          <ChevronLeft aria-hidden="true" className="size-4" />Home
        </Link>
        <p className="eyebrow mt-10">
          <BookOpen aria-hidden="true" />
          Work
        </p>
        <h1 className="mt-3 max-w-4xl text-display font-semibold">Product Stories</h1>
        <p className="mt-5 max-w-2xl text-lead text-grey-600">Real products with measurable results, and how I figured out the messy middle to make every screen feel like one system.</p>
        <div role="group" aria-label="Filter projects by category" className="mt-8 flex w-fit flex-wrap gap-1">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)} className="nav-pill cursor-pointer max-sm:gap-1.5! max-sm:px-2.5! max-sm:text-sm!">
              <c.icon aria-hidden="true" className="size-4.5" strokeWidth={1.8} />
              {c.label}
            </button>
          ))}
        </div>
      </header>

      <section aria-label="Projects" className="container-page pb-14 md:pb-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((p) => (
            <li key={p.slug} className="flex">
              <ProjectCard project={p} className="w-full" />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
