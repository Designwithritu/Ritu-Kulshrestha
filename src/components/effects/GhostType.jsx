import { useEffect, useState } from 'react'

// Types text in letter by letter; each letter fades up out of a blur, like a ghost writing it.
// Starts after `delay` ms (the hero uses it to wait for the pills to land).
// Layout never shifts: every letter is in place from the start, just invisible.
// Screen readers get the full text at once; reduced-motion users see it immediately.
export default function GhostType({ lines, delay = 2000, speed = 60, start = true, onDone }) {
  const total = lines.reduce((n, l) => n + l.text.length, 0)
  const reduced = false
  const [shown, setShown] = useState(reduced ? total : 0)

  useEffect(() => {
    if (reduced) return onDone?.()
    if (!start) return
    let timer
    const begin = setTimeout(() => {
      let n = 0
      timer = setInterval(() => {
        n += 1
        setShown(n)
        if (n >= total) {
          clearInterval(timer)
          onDone?.()
        }
      }, speed)
    }, delay)
    return () => {
      clearTimeout(begin)
      clearInterval(timer)
    }
  }, [total, delay, speed, reduced, start]) // eslint-disable-line react-hooks/exhaustive-deps

  let index = 0
  return (
    <>
      <span className="sr-only">{lines.map((l) => l.text).join(' ')}</span>
      <span aria-hidden="true">
        {lines.map((line) => (
          <span key={line.text} className={line.className ?? 'block'}>
            {line.text.split(' ').map((word, w) => (
              <span key={w}>
                {w > 0 && (index++, ' ')}
                <span className={`inline-block whitespace-nowrap ${line.bold?.includes(word) ? 'font-bold' : ''}`}>
                  {[...word].map((ch, i) => {
                    const on = index++ < shown
                    return (
                      <span
                        key={i}
                        className="inline-block transition-[opacity,filter,transform] duration-500 ease-out"
                        style={{ opacity: on ? 1 : 0, filter: on ? 'blur(0)' : 'blur(6px)', transform: on ? 'none' : 'translateY(0.15em)' }}
                      >
                        {ch}
                      </span>
                    )
                  })}
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  )
}
