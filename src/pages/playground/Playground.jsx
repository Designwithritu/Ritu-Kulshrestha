import { ArrowUpRight, ChevronLeft, Construction, Lightbulb, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectCard from '@/components/work/ProjectCard'
import ContactCTA from '@/components/sections/ContactCTA'
import usePageMeta from '@/hooks/usePageMeta'
import { ideas } from '@/data/playground'
import { playgroundCases } from '@/data/playgroundCases'
import { getProject } from '@/data/projects'

// Pastel card tints, matching the sticky notes on the About canvas.
const tints = ['var(--color-pastel-aqua)', 'var(--color-pastel-lime)', 'var(--color-pastel-pink)', 'var(--color-pastel-butter)']

export default function Playground() {
  const visual = getProject('visual-design')
  usePageMeta('Playground', 'Random ideas and side thoughts from Ritu Kulshrestha, Product & UX Designer.')

  return (
    <>
      <header className="container-page pb-10 pt-8 md:pt-14">
        <Link to="/" className="link flex w-fit items-center gap-1 text-[0.9375rem]">
          <ChevronLeft aria-hidden="true" className="size-4" />Home
        </Link>
        <p className="eyebrow mt-10">
          <Lightbulb aria-hidden="true" />
          Side thoughts
        </p>
        <h1 className="mt-3 max-w-4xl text-display font-semibold">Playground</h1>
        <p className="mt-5 max-w-2xl text-lead text-grey-600">Random ideas, half-baked and happily so.</p>
        <p role="note" className="mt-6 flex w-fit items-center gap-3 rounded-2xl border border-dashed border-ink-2 bg-pastel-butter px-4 py-3 text-base">
          <Construction aria-hidden="true" className="size-5 shrink-0" />
          This page is a work in progress. Expect unfinished ideas and frequent changes.
        </p>
      </header>

      <section aria-labelledby="cases-title" className="container-page pb-10">
        <h2 id="cases-title" className="text-h2 font-semibold">Projects</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {playgroundCases.map((c) => (
            <li key={c.slug} className="flex">
              <ProjectCard project={c} base="/playground" className="w-full" />
            </li>
          ))}
          <li className="flex">
            <ProjectCard project={visual} base="/playground" className="w-full" />
          </li>
        </ul>
      </section>

      <section aria-label="Ideas" className="container-page pb-14 md:pb-20">
        <ul className="gap-4 sm:columns-2 lg:columns-3">
          {ideas.map((idea, i) => (
            <li key={idea.title} className="mb-4 break-inside-avoid overflow-hidden rounded-3xl border border-line" style={{ background: tints[i % tints.length] }}>
              {idea.image && <img src={idea.image} alt={idea.alt ?? ''} loading="lazy" className="block w-full" />}
              <div className="p-6">
                {idea.tag && (
                  <p className="eyebrow">
                    <Tag aria-hidden="true" />
                    {idea.tag}
                  </p>
                )}
                <h2 className="mt-2 text-[1.375rem] font-semibold leading-snug">{idea.title}</h2>
                <p className="mt-2">{idea.note}</p>
                {idea.link && (
                  <a href={idea.link} target="_blank" rel="noreferrer" className="link mt-4 inline-block">
                    Take a look<span className="sr-only">: {idea.title}</span> <ArrowUpRight aria-hidden="true" className="inline size-4" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ContactCTA />
    </>
  )
}
