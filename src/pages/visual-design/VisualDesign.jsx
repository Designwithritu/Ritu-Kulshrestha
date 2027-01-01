import { ChevronLeft, Palette } from 'lucide-react'
import { Link } from 'react-router-dom'
import Img from '@/components/ui/Img'
import ContactCTA from '@/components/sections/ContactCTA'
import usePageMeta from '@/hooks/usePageMeta'
import { getProject } from '@/data/projects'

export default function VisualDesign() {
  const p = getProject('visual-design')
  usePageMeta('Visual design', 'Campaign, social and festive visuals for travel, food and tech brands by Ritu Kulshrestha.')

  return (
    <>
      <header className="container-page pb-12 pt-8 md:pb-16 md:pt-14">
        <Link to="/playground" className="link flex w-fit items-center gap-1 text-[0.9375rem]">
          <ChevronLeft aria-hidden="true" className="size-4" />Playground
        </Link>
        <p className="eyebrow mt-10">
          <Palette aria-hidden="true" />
          Visual design
        </p>
        <h1 className="mt-3 max-w-4xl text-display font-semibold">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lead text-grey-600">
          Travel campaigns for Global Trails, festive greetings for Sosimtech and brand visuals for Whisked. Bold type, one strong image and a
          clear offer, made for the feed.
        </p>
      </header>

      <section aria-label="Gallery" className="container-page pb-24">
        <ul className="columns-1 gap-4 sm:columns-2 md:gap-6 lg:columns-3">
          {p.gallery.map((g) => (
            <li key={g.k} className="mb-4 break-inside-avoid md:mb-6">
              <Img
                k={g.k}
                alt={g.alt}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="w-full rounded-[var(--radius-card)]"
              />
            </li>
          ))}
        </ul>
      </section>

      <ContactCTA />
    </>
  )
}
