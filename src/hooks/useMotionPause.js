import { useSyncExternalStore } from 'react'

// One shared "pause animations" switch for the tools ticker and the hero pills.
// Starts paused for people who set "reduce motion" in their system.
let paused = false
const listeners = new Set()

const apply = () => document.documentElement.toggleAttribute('data-motion-paused', paused)
if (typeof document !== 'undefined') apply()

export const isMotionPaused = () => paused
export const toggleMotion = () => {
  paused = !paused
  apply()
  listeners.forEach((l) => l())
}
const subscribe = (l) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export default function useMotionPause() {
  return useSyncExternalStore(subscribe, isMotionPaused, () => false)
}
