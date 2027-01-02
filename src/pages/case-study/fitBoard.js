// Shows a fixed-layout board at its desktop width on phones, scaled down to fit, with a button that opens it
// at full size. At 768px and wider it does nothing and the board lays out as usual.
// Markup: [data-fit] > [data-fit-inner] > board, followed by [data-fit-open] and dialog[data-fit-full] (styles: .fit in ecomsuite.css).

// Width the board renders at on desktop (measured at a 1280px viewport: 920px column minus 2 × 32px padding)
const DESIGN_WIDTH = 856

export default function initFitBoard(root = document) {
  const outer = root.querySelector('[data-fit]')
  if (!outer) return () => {}
  const inner = outer.querySelector('[data-fit-inner]')
  const opener = root.querySelector('[data-fit-open]')
  const dialog = root.querySelector('[data-fit-full]')
  const stage = dialog.querySelector('[data-fit-stage]')
  const small = matchMedia('(max-width: 767.98px)')

  const fit = () => {
    if (!small.matches) {
      if (dialog.open) dialog.close()
      outer.style.height = inner.style.width = inner.style.transform = ''
      return
    }
    inner.style.width = `${DESIGN_WIDTH}px`
    // While the board is in the overlay, the page keeps the space it had
    if (dialog.open) {
      inner.style.transform = ''
      return
    }
    const width = outer.clientWidth
    if (!width) return // hidden, e.g. inside a closed <details>; the observer runs again once it shows
    const scale = Math.min(1, width / DESIGN_WIDTH)
    inner.style.transform = `scale(${scale})`
    outer.style.height = `${inner.offsetHeight * scale}px`
  }

  // The live board moves into the overlay and back, so ids stay unique and typed text and toggles carry over
  const open = () => {
    dialog.showModal()
    stage.append(inner)
    document.documentElement.style.overflow = 'hidden'
    fit()
    stage.scrollTo(0, 0)
  }
  const onClose = () => {
    outer.append(inner)
    document.documentElement.style.overflow = ''
    fit()
  }
  const close = () => dialog.close()
  const closer = dialog.querySelector('[data-fit-close]')

  const observer = new ResizeObserver(fit)
  observer.observe(outer)
  observer.observe(inner)
  small.addEventListener('change', fit)
  opener.addEventListener('click', open)
  closer.addEventListener('click', close)
  dialog.addEventListener('close', onClose)
  fit()

  return () => {
    observer.disconnect()
    small.removeEventListener('change', fit)
    opener.removeEventListener('click', open)
    closer.removeEventListener('click', close)
    dialog.removeEventListener('close', onClose)
    document.documentElement.style.overflow = ''
  }
}
