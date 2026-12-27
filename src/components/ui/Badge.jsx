/** Pill badge with a status dot. */
export default function Badge({ children, className = '' }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[0.9375rem] font-normal text-grey-600 ${className}`}>
      <span className="size-2 rounded-full bg-teal-400" aria-hidden="true" />
      {children}
    </p>
  )
}
