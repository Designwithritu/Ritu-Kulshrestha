import images from '@/data/images.json'

// Responsive WebP image from the generated manifest. Width/height are always
// set so the layout never shifts while images load (CLS).
export default function Img({ k, alt, sizes = '100vw', priority = false, className = '', ...rest }) {
  const img = images[k]
  if (!img) {
    if (import.meta.env.DEV) console.warn(`Missing image "${k}". Run npm run images.`)
    return null
  }
  return (
    <img
      src={img.src}
      srcSet={img.srcset}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      {...rest}
    />
  )
}
