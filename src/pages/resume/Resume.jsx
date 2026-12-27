import { Award, BriefcaseBusiness, Download, FileText, GraduationCap, PenTool, Search, Wrench } from 'lucide-react'
import usePageMeta from '@/hooks/usePageMeta'
import BrandLogo from '@/components/ui/BrandLogo'
import { certifications, education, experience, profile, skills, socials, toolkit, toolLogos } from '@/data/site'

export default function Resume() {
  usePageMeta('Resume', 'Resume of Ritu Kulshrestha, product designer: experience, skills, education and certifications.')

  return (
    <div className="container-page py-10 md:py-16">
      <header className="flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-display font-semibold">{profile.name}</h1>
          <p className="mt-2 text-lead text-grey-600">
            Product Designer · {profile.locationLine}
          </p>
          <p className="mt-3 text-sm">
            <a href={`mailto:${profile.email}`} className="link">
              {profile.email}
            </a>
            {socials.map((s) => (
              <span key={s.label}>
                {' · '}
                <a href={s.href} target="_blank" rel="noreferrer" className="link">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        </div>
        <a href={profile.resume} download className="btn btn-primary shrink-0">
          <Download aria-hidden="true" className="size-4" />
          Download PDF
        </a>
      </header>

      <section aria-labelledby="r-summary" className="py-10">
        <h2 id="r-summary" className="eyebrow">
          <FileText aria-hidden="true" />
          Summary
        </h2>
        <p className="mt-4 max-w-3xl text-lead text-ink">
          Product Designer with 2+ years of experience taking web and mobile products from user research to developer handoff. I combine
          interviews, information architecture, design systems and edge-case thinking with business goals to improve conversion,
          engagement and delivery speed. I work closely with engineering teams and enterprise stakeholders, and use AI tools (Claude,
          Lovable, Google Stitch) to speed up research synthesis and prototyping.
        </p>
      </section>

      <section aria-labelledby="r-exp" className="border-t border-line py-10">
        <h2 id="r-exp" className="eyebrow">
          <BriefcaseBusiness aria-hidden="true" />
          Experience
        </h2>
        <ol className="mt-6 space-y-10">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-2 md:grid-cols-4 md:gap-8">
              <p className="text-sm tabular-nums text-muted">{e.period}</p>
              <div className="md:col-span-3">
                <h3 className="text-h3 font-semibold">{e.company}</h3>
                <p className="text-lead text-muted">{e.role}</p>
                <ul className="prose-case">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="r-skills" className="grid gap-10 border-t border-line py-10 md:grid-cols-2">
        <h2 id="r-skills" className="sr-only">
          Skills
        </h2>
        {Object.entries(skills).map(([group, list]) => (
          <div key={group}>
            <h3 className="eyebrow">
              {group.startsWith('Research') ? <Search aria-hidden="true" /> : <PenTool aria-hidden="true" />}
              {group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {list.map((s) => (
                <li key={s} className="rounded-full bg-paper-2 px-3.5 py-1.5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="eyebrow">
            <Wrench aria-hidden="true" />
            Tools
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {toolkit.map((t) => (
              <li key={t} className="flex items-center gap-2 rounded-full bg-paper-2 px-3.5 py-1.5 text-sm">
                {toolLogos[t] && <BrandLogo name={toolLogos[t]} className="size-4" />}
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">
            <Award aria-hidden="true" />
            Certifications
          </h3>
          <p className="mt-4 text-lead text-ink-2">{certifications.join(' · ')}</p>
        </div>
      </section>

      <section aria-labelledby="r-edu" className="border-t border-line py-10">
        <h2 id="r-edu" className="eyebrow">
          <GraduationCap aria-hidden="true" />
          Education
        </h2>
        <ul className="mt-6 space-y-4">
          {education.map((e) => (
            <li key={e.title} className="grid gap-1 md:grid-cols-4 md:gap-8">
              <p className="text-sm tabular-nums text-muted">{e.period}</p>
              <p className="md:col-span-3">
                <span className="font-semibold">{e.title}</span>
                <br />
                <span className="text-muted">{e.place}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
