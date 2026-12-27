import BrandLogo from '@/components/ui/BrandLogo'

// Endless logo marquee, modelled on React Bits "Logo Loop" (styles: .logo-loop in styles/effects.css).
// Two identical halves slide by 50%, so the loop has no seam. Pauses on hover.
const REPEAT = 4 // copies per half, enough to fill a wide screen

export default function LogoLoop({ items, label }) {
  return (
    <div className="logo-loop">
      <ul className="sr-only" aria-label={label}>
        {items.map((item) => (
          <li key={item.name}>{item.name}</li>
        ))}
      </ul>
      <div className="logo-loop-track" aria-hidden="true">
        {Array.from({ length: REPEAT * 2 }, (_, copy) =>
          items.map((item) => (
            <div key={`${copy}-${item.name}`} data-copy={copy} className="logo-loop-item">
              <BrandLogo name={item.logo} className="size-9" />
              <span className="whitespace-nowrap text-[1.125rem] font-medium text-ink-2">{item.name}</span>
            </div>
          )),
        )}
      </div>
    </div>
  )
}
