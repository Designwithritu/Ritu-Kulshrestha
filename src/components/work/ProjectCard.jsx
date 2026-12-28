import { Link } from 'react-router-dom'
import Img from '@/components/ui/Img'

// Work card: inset image on top, title + one-line pitch below.
// Every card uses the same image height so nothing dominates the grid.
export default function ProjectCard({ project, className = '' }) {
  const body = (
    <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-4 transition-colors md:p-5 group-hover:border-mint-edge">
      <div className="h-44 overflow-hidden rounded-xl border border-line bg-paper-2 lg:h-48">
        <Img
          k={project.card}
          alt={project.heroAlt ?? project.gallery?.find((g) => g.k === project.card)?.alt ?? `${project.name} case study preview`}
          sizes="(min-width: 1024px) 700px, (min-width: 640px) 50vw, 100vw"
          className={`size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${project.cardPosition ?? 'object-top'}`}
        />
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
        <h3 className="text-h3 font-semibold !tracking-normal">{project.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-base leading-[26px] text-grey-600">{project.cardLine}</p>
      </div>
    </div>
  )

  const cls = `group block rounded-[var(--radius-card)] ${className}`
  return (
    <Link to={`/work/${project.slug}`} className={cls}>
      {body}
    </Link>
  )
}
