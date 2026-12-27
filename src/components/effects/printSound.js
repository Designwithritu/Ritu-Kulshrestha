// Soft instant-printer micro sound, synthesised with the Web Audio API (no audio file needed):
// button click → quiet stepper-motor ticks as the paper feeds → a gentle sheet swish.
let ctx

export default function playPrintSound(duration = 2.6, steps = 26) {
  const Audio = window.AudioContext || window.webkitAudioContext
  if (!Audio) return
  ctx ??= new Audio()
  ctx.resume()
  schedulePrint(ctx, ctx.currentTime + 0.03, duration, steps)
}

export function schedulePrint(ctx, start, duration, steps) {
  const rate = ctx.sampleRate
  const noise = ctx.createBuffer(1, rate, rate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  // Overall volume: quiet on purpose
  const master = ctx.createGain()
  master.gain.value = 0.5
  master.connect(ctx.destination)

  // Filtered noise that fades in and out
  const hiss = (at, type, freq, q, volume, length, attack = 0.002, sweepTo) => {
    const src = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    src.buffer = noise
    filter.type = type
    filter.Q.value = q
    filter.frequency.setValueAtTime(freq, at)
    if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, at + length)
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(volume, at + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    src.connect(filter).connect(gain).connect(master)
    src.start(at, Math.random() * 0.4)
    src.stop(at + length + 0.02)
  }

  const blip = (at, freq, volume, length, type = 'triangle') => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    osc.connect(gain).connect(master)
    osc.start(at)
    osc.stop(at + length + 0.02)
  }

  // Button click
  hiss(start, 'bandpass', 3000, 6, 0.5, 0.025)
  blip(start, 1400, 0.12, 0.03)

  // Paper feeding: one tiny motor tick and paper scratch per animation step
  const gap = duration / steps
  for (let i = 0; i < steps; i++) {
    const t = start + 0.06 + i * gap
    blip(t, i % 2 ? 235 : 215, 0.07, gap * 0.55, 'square')
    hiss(t, 'bandpass', 2600, 4, 0.16, gap * 0.45)
    hiss(t, 'highpass', 6000, 0.7, 0.05, gap * 0.9, gap * 0.4)
  }

  // Sheet slides free, then settles
  const end = start + duration + 0.06
  hiss(end, 'bandpass', 2200, 0.8, 0.35, 0.28, 0.1, 6500)
  hiss(end + 0.27, 'lowpass', 900, 0.7, 0.22, 0.07)
}
