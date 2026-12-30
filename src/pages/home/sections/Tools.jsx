import { Wrench } from 'lucide-react'
import TextPath from '@/components/effects/TextPath'
import { toolLogos } from '@/data/site'

const tools = Object.entries(toolLogos).map(([name, logo]) => ({ name, logo }))

export default function Tools() {
  return (
    <section aria-labelledby="tools-title" className="border-t border-line py-14 md:py-20">
      <div className="container-page">
        <h2 id="tools-title" className="sr-only">Tools I use</h2>
        <p aria-hidden="true" className="eyebrow">
          <Wrench />
          Tools I use
        </p>
      </div>
      <div className="mt-5">
        <TextPath items={tools} label="Tools I use" />
      </div>
    </section>
  )
}
