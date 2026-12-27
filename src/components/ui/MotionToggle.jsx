import useMotionPause, { toggleMotion } from '@/hooks/useMotionPause'

// Pause / play control for moving decoration (WCAG 2.2.2).
export default function MotionToggle({ className = '' }) {
  const paused = useMotionPause()
  return (
    <button type="button" onClick={toggleMotion} aria-pressed={paused} className={`btn btn-ghost btn-sm ${className}`}>
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
      </svg>
      {paused ? 'Play animation' : 'Pause animation'}
    </button>
  )
}
