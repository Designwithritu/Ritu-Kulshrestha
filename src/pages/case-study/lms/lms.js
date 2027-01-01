// Chapter dots, progress bar and click-to-enlarge, matching the Ecom Suite case study.
export default function initLms() {
  const off = []
  const listen = (target, type, fn, options) => {
    target.addEventListener(type, fn, options)
    off.push(() => target.removeEventListener(type, fn, options))
  }

  const sections = [...document.querySelectorAll('section[data-label]')]
  const nav = document.getElementById('nav')
  const links = sections.map((s) => {
    const a = document.createElement('a')
    a.href = `#${s.id}`
    a.innerHTML = `<i></i><span>${s.dataset.label}</span>`
    nav.append(a)
    return a
  })
  const bar = document.getElementById('bar')
  const update = () => {
    const h = document.documentElement
    const max = h.scrollHeight - h.clientHeight
    bar.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`
    const current = sections.reduce((found, s, i) => (s.getBoundingClientRect().top < innerHeight * 0.4 ? i : found), 0)
    links.forEach((a, i) => a.classList.toggle('on', i === current))
  }
  listen(window, 'scroll', update, { passive: true })
  listen(window, 'resize', update)
  update()

  const box = document.getElementById('lb')
  const big = box.querySelector('img')
  document.querySelectorAll('figure img').forEach((img) =>
    listen(img, 'click', () => {
      big.src = img.src
      big.alt = img.alt
      box.classList.add('on')
    }),
  )
  listen(box, 'click', () => box.classList.remove('on'))
  listen(window, 'keydown', (e) => e.key === 'Escape' && box.classList.remove('on'))

  return () => off.forEach((stop) => stop())
}
