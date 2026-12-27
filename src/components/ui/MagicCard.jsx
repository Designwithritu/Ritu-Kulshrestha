/** Card with a pointer-following blue spotlight on hover (styles: .magic-card in styles/effects.css). */
export default function MagicCard({ children, className = '', as: Tag = 'div', ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Tag onPointerMove={onMove} className={`magic-card ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
