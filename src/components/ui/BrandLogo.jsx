// Third-party brand marks from public/logos/. Decorative: always pair with a visible or sr-only name.
// `mono` renders the mark in black (social links).
export default function BrandLogo({ name, mono = false, className = 'size-5' }) {
  return (
    <img
      src={`/logos/${name}.webp`}
      alt=""
      width="96"
      height="96"
      className={`object-contain ${mono ? '[filter:grayscale(1)_contrast(10)]' : ''} ${className}`}
    />
  )
}
