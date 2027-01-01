import { ArrowRight, ArrowUpRight, Building2, Calendar, ChevronLeft, CircleAlert, CircleCheck, Info, Layers, Monitor, Package, PenTool, Repeat, ShieldCheck, Sparkles, Tag, Trophy, UserRound, Wrench } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Img from '@/components/ui/Img'
import ContactCTA from '@/components/sections/ContactCTA'
import usePageMeta from '@/hooks/usePageMeta'
import { categories, getProject, nextOf } from '@/data/projects'
import { playgroundCases } from '@/data/playgroundCases'

// Icons for the project facts, matched by label
const metaIcons = { Client: Building2, Company: Building2, Studio: Building2, Role: UserRound, Timeline: Calendar, Year: Calendar, Platform: Monitor, Product: Package, Scope: Layers, Status: CircleCheck, Tools: Wrench }
const focusIcons = [Sparkles, Repeat, ShieldCheck]

export default function CaseStudy({ playground = false }) {
  const { slug } = useParams()
  const p = playground ? playgroundCases.find((c) => c.slug === slug) : getProject(slug)
  usePageMeta(p?.name, p ? `${p.title}. ${p.tldr?.problem ?? ''}` : undefined)

  if (!p) return <Navigate to="/404" replace />
  if (p.external) {
    return (
      <article className="container-page pb-14 pt-8 md:pb-20 md:pt-12">
        <Link to="/#work" className="link flex w-fit items-center gap-1 text-[0.9375rem]">
          <ChevronLeft aria-hidden="true" className="size-4" />All work
        </Link>
        <p className="eyebrow mt-10">
          <Tag aria-hidden="true" />
          {categories.find((c) => c.id === p.category)?.label}
        </p>
        <h1 className="mt-3 max-w-4xl text-display font-semibold">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lead text-grey-600">{p.summary}</p>
        <Img
          k={p.card}
          alt={p.heroAlt ?? `${p.name} case study cover`}
          priority
          sizes="(min-width: 1280px) 1184px, 100vw"
          className="mt-10 w-full rounded-[var(--radius-card)] border border-line bg-paper-2"
        />
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {p.focus.map(([k, v], i) => {
            const Icon = focusIcons[i % focusIcons.length]
            return (
            <div key={k} className="tile p-6">
              <Icon aria-hidden="true" className="mb-4 size-6 text-aqua-link" />
              <h2 className="text-h3 font-semibold">{k}</h2>
              <p className="mt-2 text-muted">{v}</p>
            </div>
            )
          })}
        </div>
        <div className="mt-10 flex flex-col items-start gap-5 rounded-[var(--radius-card)] border border-line bg-aqua-soft p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <p className="max-w-3xl">
            <strong className="font-semibold">Want the full story?</strong> The complete case study, with screens and decisions, lives on Behance.
          </p>
          <a href={p.external} target="_blank" rel="noreferrer" className="btn btn-primary shrink-0">
            {p.externalLabel} <ArrowUpRight aria-hidden="true" className="inline size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </article>
    )
  }

  const category = categories.find((c) => c.id === p.category)
  const next = playground ? playgroundCases[(playgroundCases.indexOf(p) + 1) % playgroundCases.length] : nextOf(p.slug)
  const base = playground ? '/playground' : '/work'

  return (
    <article className={p.centered ? 'case-centered' : undefined}>
      {/* Header */}
      <header className="container-page pb-10 pt-8 md:pb-14 md:pt-12">
        <Link to={playground ? '/playground' : '/#work'} className="link flex w-fit items-center gap-1 text-[0.9375rem]">
          <ChevronLeft aria-hidden="true" className="size-4" />{playground ? 'Playground' : 'All work'}
        </Link>
        <p className="eyebrow mt-10">
          <Tag aria-hidden="true" />
          {playground ? 'Playground' : category?.label}
        </p>
        <h1 className="mt-3 max-w-4xl text-display font-semibold">{p.title}</h1>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-5">
          {p.meta.map(([k, v]) => {
            const Icon = metaIcons[k] ?? Info
            return (
            <div key={k}>
              <dt className="flex items-center gap-1.5 text-xs text-muted">
                <Icon aria-hidden="true" className="size-3.5" />
                {k}
              </dt>
              <dd className="mt-0.5 font-semibold">{v}</dd>
            </div>
            )
          })}
        </dl>
      </header>

      {p.showHero && (
        <div className="container-page">
          <Img k={p.hero} alt={p.heroAlt} priority sizes="(min-width: 1280px) 1184px, 100vw" className="w-full rounded-[var(--radius-card)] border border-line bg-paper-2" />
        </div>
      )}

      {/* 60-second read */}
      <section aria-label="Summary" className="container-page py-14 md:py-20">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            ['The problem', p.tldr.problem, CircleAlert],
            ['What I did', p.tldr.approach, PenTool],
            ['The result', p.tldr.result, Trophy],
          ].map(([h, t, Icon], i) => (
            <div key={h} className={`rounded-[var(--radius-card)] p-7 md:p-8 ${i === 2 ? 'border border-aqua-deep/30 bg-aqua-soft' : 'tile'}`}>
              <h2 className={`flex items-center gap-2 font-sans text-[1.0625rem] font-semibold tracking-normal! ${i === 2 ? 'text-aqua-link' : 'text-muted'}`}>
                <Icon aria-hidden="true" className="size-5" />
                {h}
              </h2>
              <p className="mt-2 text-lead">{t}</p>
            </div>
          ))}
        </div>
        {p.links?.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn-primary">
                {l.label} <ArrowUpRight aria-hidden="true" className="size-4" /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Sections */}
      <div className="container-page space-y-20 pb-24 md:space-y-28">
        {p.sections.map((s, i) => (s.lead ? (
          <VisualSection key={s.heading} section={s} id={`s-${i}`} />
        ) : (
          <section key={s.heading} aria-labelledby={`s-${i}`}>
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id={`s-${i}`} className="text-h2 font-semibold">
                  {s.heading}
                </h2>
              </div>
              <div className="prose-case max-w-[68ch] lg:col-span-7 lg:col-start-6">
                {s.body?.map((t) => <p key={t}>{t}</p>)}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.note && <p className="!text-sm !text-muted">{s.note}</p>}
              </div>
            </div>
            {s.images && <Figures images={s.images} />}
          </section>
        )))}
      </div>

      {/* Next project: one quiet line */}
      <nav aria-label="Next case study" className="container-page border-t border-line">
        <Link to={`${base}/${next.slug}`} className="group flex items-center justify-between gap-4 py-6 text-muted transition-colors hover:text-teal-800">
          <span className="text-[0.9375rem]">
            Next case study: <span className="font-semibold text-ink group-hover:text-teal-800">{next.name}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} />
        </Link>
      </nav>

      <ContactCTA />
    </article>
  )
}

// Glanceable layout: heading and one line, then cards, numbered steps or screens.
const columns = { 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }
const stepColumns = { 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' }

function VisualSection({ section: s, id }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-h2 font-semibold">{s.heading}</h2>
      <p className="mt-3 max-w-2xl text-lead text-grey-600">{s.lead}</p>
      {s.cards && (
        <ul className={`mt-8 grid gap-3 ${columns[s.cards.length]}`}>
          {s.cards.map((c) => (
            <li key={c.title} className="tile flex flex-col p-6">
              {c.stat && (
                <p className="mb-5">
                  <span className="block text-display font-semibold text-teal-800">{c.stat}</span>
                  <span className="block text-sm text-muted">{c.label}</span>
                </p>
              )}
              <h3 className="text-h3 font-semibold">{c.title}</h3>
              <p className="mt-1 text-muted">{c.text}</p>
              {c.tags && (
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {c.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
      {s.steps && (
        <ol className={`mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 ${stepColumns[s.steps.length]}`}>
          {s.steps.map((step, n) => (
            <li key={step.title} className="border-t-2 border-teal-800 pt-4">
              <span aria-hidden="true" className="text-sm font-semibold text-muted">{n + 1}</span>
              <h3 className="mt-1 font-semibold">{step.title}</h3>
              {step.text && <p className="mt-1 text-sm text-muted">{step.text}</p>}
            </li>
          ))}
        </ol>
      )}
      {s.prototype && (
        <div className="mx-auto mt-8 max-w-4xl">
          {/* From lg up the frame is drawn at 75%, so the small window keeps the full desktop layout */}
          <div className="h-[560px] overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper-2">
            <iframe
              src={s.prototype.src}
              title={s.prototype.title}
              loading="lazy"
              className="size-full origin-top-left lg:h-[133.333%] lg:w-[133.333%] lg:scale-75"
            />
          </div>
          <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <span>Working prototype with sample data. Try the AI Advisor, a department row or the risk card.</span>
            <a href={s.prototype.src} target="_blank" rel="noreferrer" className="link">
              Open full screen <ArrowUpRight aria-hidden="true" className="inline size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      )}
      {s.images && (
        <div className={`mt-8 grid gap-4 md:gap-6 ${s.imageGrid ?? ''}`}>
          {s.images.map((im) => (
            <figure key={im.k}>
              <Img k={im.k} alt={im.alt} sizes="(min-width: 1024px) 800px, 100vw" className="w-full rounded-[var(--radius-card)] border border-line bg-paper-2" />
              {im.caption && <figcaption className="mt-3 text-sm text-muted">{im.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
      {s.note && <p className="mt-4 text-sm text-muted">{s.note}</p>}
    </section>
  )
}

function Figures({ images }) {
  const grid = images.length > 1 && !images.some((i) => i.tall)
  // Smaller images sit on the right, under the text they belong to
  const aside = !grid && images.every((i) => i.small || i.narrow)
  return (
    <div className={`mt-10 grid gap-4 md:gap-6 ${grid ? 'md:grid-cols-2' : ''} ${aside ? 'lg:grid-cols-12' : ''}`}>
      {images.map((im, idx) => (
        <figure
          key={im.k}
          className={`${im.small ? 'max-w-2xl' : ''} ${im.narrow ? 'mx-auto max-w-sm lg:mx-0' : ''} ${aside ? 'lg:col-span-7 lg:col-start-6' : ''} ${grid && images.length % 2 === 1 && idx === 0 ? 'md:col-span-2' : ''}`}
        >
          <Img
            k={im.k}
            alt={im.alt}
            sizes={grid ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1280px) 1184px, 100vw'}
            className={`w-full rounded-[var(--radius-card)] bg-paper-2 ${im.tall ? 'mx-auto max-w-4xl' : ''}`}
          />
          {im.caption && <figcaption className="mt-3 text-sm text-muted">{im.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
