import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectCard from '@/components/work/ProjectCard'
import SectionHead from '@/components/ui/SectionHead'
import Carousel from '@/components/ui/Carousel'
import { workProjects } from '@/data/projects'

// The three featured case studies; the rest live on /work.
const featured = ['bidsquare', 'ecom-suite', 'ai-learning-platform'].map((slug) => workProjects.find((p) => p.slug === slug)).filter(Boolean)

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page py-14 md:py-20">
        <SectionHead id="work-title" eyebrow="Work" icon={BookOpen} title="Product Stories" blurb="Real products with measurable results, and how I figured out the messy middle to make every screen feel like one system." />

      <div className="mt-8">
        {/* Phones swipe through the cards; from sm up they're a grid */}
        <Carousel
          label="story"
          className="sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3"
          itemClassName="w-[85%] sm:w-auto"
          dotsClassName="sm:hidden"
        >
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} className="w-full" />
          ))}
        </Carousel>
        <div className="mt-6 flex justify-end">
          <Link to="/work" className="btn btn-primary">
            See all stories <ArrowRight aria-hidden="true" className="inline size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
