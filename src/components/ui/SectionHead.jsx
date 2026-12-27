// One heading style for every section so the page reads as a single system.
export default function SectionHead({ id, eyebrow, icon: Icon, title, blurb, wide, titleClass = '', blurbClass = 'text-lead text-grey-600' }) {
  return (
    <div className={wide ? undefined : 'max-w-2xl'}>
      <p className="eyebrow">
        {Icon && <Icon aria-hidden="true" />}
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-3 text-h1 font-semibold max-[480px]:whitespace-nowrap max-[480px]:text-[8.2vw] ${titleClass}`}>
        {title}
      </h2>
      {[blurb].flat().filter(Boolean).map((text) => (
        <p key={text} className={`mt-3 ${blurbClass} ${wide ? 'max-w-[40rem]' : ''}`}>
          {text}
        </p>
      ))}
    </div>
  )
}
