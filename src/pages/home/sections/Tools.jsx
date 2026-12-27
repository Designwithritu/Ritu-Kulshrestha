import { Wrench } from 'lucide-react'
import TextPath from '@/components/effects/TextPath'
import { toolLogos } from '@/data/site'

const tools = Object.entries(toolLogos).map(([name, logo]) => ({ name, logo }))

export default function Tools() {
  return (
    <section aria-labelledby="tools-title" className="border-t border-line py-14 md:py-20">
      <h2 id="tools-title" className="container-page flex items-center gap-2 font-sans text-sm font-medium text-muted">
        <Wrench aria-hidden="true" className="size-4" />
        Tools I use
      </h2>
      <div className="mt-5">
        <TextPath items={tools} label="Tools I use" />
      </div>
    </section>
  )
}
