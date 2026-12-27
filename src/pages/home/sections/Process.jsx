import { FlaskConical, Workflow } from 'lucide-react'
import BrandLogo from '@/components/ui/BrandLogo'
import SectionHead from '@/components/ui/SectionHead'
import { workflow } from '@/data/site'

// Each tool is a round chip: its logo if we have one in public/logos/, otherwise a Lucide icon.
const toolChips = {
  Perplexity: { logo: 'perplexity' },
  Gemini: { logo: 'gemini' },
  Claude: { logo: 'claude' },
  Figma: { logo: 'figma' },
  'Figma Make': { logo: 'figma-make' },
  Lovable: { logo: 'lovable' },
  Framer: { logo: 'framer' },
  Replit: { logo: 'replit' },
  'Google Stitch': { icon: FlaskConical, tint: 'border-pen-pink/30 bg-pastel-pink' },
}

function ToolChip({ name }) {
  const { logo, icon: Icon, tint = 'border-line bg-white' } = toolChips[name] ?? {}
  return (
    <li
      title={name}
      className={`grid size-11 place-items-center rounded-full border ${tint} transition-transform duration-200 hover:-translate-y-0.5 hover:border-mint-edge`}
    >
      {logo ? <BrandLogo name={logo} className="size-5" /> : Icon && <Icon aria-hidden="true" className="size-5 text-ink" strokeWidth={1.6} />}
      <span className="sr-only">{name}</span>
    </li>
  )
}

// Four stages on one connected line: a numbered node, the tools used, what it does, and what comes out.
export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-line">
      <div className="bg-grey-100">
      <div className="container-page flex min-h-[550px] flex-col justify-center py-14 md:py-[73px]">
        <SectionHead
          id="process-title"
          eyebrow="Process"
          icon={Workflow}
          title="Design Workflow"
          wide
          titleClass="text-teal-800"
          blurbClass="font-display text-lead font-medium text-ink-2"
          blurb="Traditional waterfall design is too slow for modern product teams. The 2027 workflow runs as a tight, repeatable system: I research with AI, generate working flows early, polish the rules in Figma, and loop back and forth between prototype and code until every state feels right."
        />

        <ol className="mt-10 grid gap-10 md:grid-cols-4 md:gap-6">
          {workflow.map((w) => (
            <li key={w.step}>
              <h3 className="text-[1.375rem] font-medium leading-tight text-teal-800">{w.title}</h3>
              <ul aria-label={`Tools for ${w.title}`} className="mt-4 flex flex-wrap gap-2">
                {w.tools.map((t) => (
                  <ToolChip key={t} name={t} />
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-3 font-display text-base font-medium leading-[26px] text-ink-2">
                {w.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </section>
  )
}
