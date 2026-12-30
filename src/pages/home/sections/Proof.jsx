import { ChartColumn, PenLine, TrendingDown, TrendingUp, Users } from 'lucide-react'
import MagicCard from '@/components/ui/MagicCard'
import SectionHead from '@/components/ui/SectionHead'
import Carousel from '@/components/ui/Carousel'
import { proof } from '@/data/site'

// One icon per result, in the order they appear in data/site.js
const icons = [TrendingUp, TrendingDown, Users, PenLine]

export default function Proof() {
  return (
    <section aria-labelledby="proof-title" className="border-y border-line bg-paper-2">
      <div className="container-page w-full py-14 md:py-20">
        <SectionHead id="proof-title" eyebrow="Impact" icon={ChartColumn} title="Proof it worked" blurb="Metrics from shipping clearer flows, sharper copy, and better systems." />
        {/* Below xl the cards are a swipeable row; from xl all four fit side by side */}
        <div className="mt-7">
          <Carousel
            label="result"
            className="xl:grid xl:grid-cols-4 xl:overflow-visible"
            itemClassName="w-[85%] sm:w-[60%] lg:w-[40%] xl:w-auto"
            dotsClassName="xl:hidden"
          >
          {proof.map((p, i) => {
            const Icon = icons[i % icons.length]
            return (
              <MagicCard key={p.label} className="tile card-hover w-full !rounded-[12px] p-6">
                <div className="mb-4 flex h-8 items-center justify-between gap-3">
                  <Icon aria-hidden="true" className="size-6 text-aqua-link" />
                  {p.pill && <span className="eyebrow">{p.pill}</span>}
                </div>
                <p className="text-[2.25rem] font-semibold leading-none tracking-tight text-aqua-deep">{p.value}</p>
                <p className="mt-2 text-lead text-grey-600">{p.label}</p>
              </MagicCard>
            )
          })}
          </Carousel>
        </div>
      </div>
    </section>
  )
}
