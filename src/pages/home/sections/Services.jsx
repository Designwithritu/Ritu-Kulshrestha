import Img from '@/components/ui/Img'
import SectionHead from '@/components/ui/SectionHead'
import { mailto, services } from '@/data/site'

const previews = ['services/audit', 'services/sprint', 'services/store', 'services/partner']

// List rows: name, what you get, arrow. A preview image follows hover on desktop.
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-line">
      <div className="container-page py-14 md:py-20">
        <SectionHead id="services-title" eyebrow="Services" title="Ways to work together" blurb="Fixed scope, clear timelines, no agency overhead." />
        <ul className="mt-10 border-t border-line">
          {services.map((s, i) => (
            <li key={s.title} className="group relative border-b border-line">
              <a
                href={mailto(`${s.title} enquiry`)}
                className="grid items-center gap-x-8 gap-y-2 px-3 py-6 transition-colors hover:bg-paper-2 focus-visible:bg-paper-2 md:grid-cols-[1fr_1.4fr_auto] md:px-6 md:py-7"
              >
                <span>
                  <span className="block font-display text-h2 font-semibold">{s.title}</span>
                  <span className="mt-1 block text-sm text-muted">{s.time}</span>
                </span>
                <span className="text-muted">{s.body}</span>
                <span
                  aria-hidden="true"
                  className="hidden size-14 place-items-center rounded-full border border-line bg-white text-xl transition-all duration-300 group-hover:-rotate-45 group-hover:border-mint-edge group-hover:bg-aqua md:grid"
                >
                  →
                </span>
                <span className="sr-only">Ask about {s.title}</span>
              </a>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-28 z-10 hidden aspect-[4/3] w-[250px] translate-y-2 -rotate-3 overflow-hidden rounded-xl border-4 border-white bg-paper-2 opacity-0 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.35)] transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:block"
              >
                <Img k={previews[i]} alt="" sizes="250px" className="size-full object-cover" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
