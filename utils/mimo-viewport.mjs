export function bindMimoViewport(overlay) {
  const viewport = window.visualViewport
  const keyboard = window.navigator?.virtualKeyboard
  const content = overlay.querySelector('.mimo-gift-content')
  let frame = null

  function sync() {
    frame = null
    const top = Math.max(0, viewport?.offsetTop ?? 0)
    const visible = viewport?.height ?? window.innerHeight
    const kb = keyboard?.boundingRect
    // Overlay keyboards can cover the viewport without triggering resize.
    const docked = kb?.height > 0 && kb.width >= window.innerWidth * 0.9 &&
      kb.bottom >= window.innerHeight - 1
    const height = docked ? Math.min(visible, kb.top - top) : visible
    if (!(height > 0)) return
    overlay.style.setProperty('--mimo-height', `${height}px`)
    overlay.style.setProperty('--mimo-top', `${top}px`)

    const field = document.activeElement?.closest('.mimo-gift-amount-wrap, textarea')
    if (!field || !content?.contains(field)) return
    const bounds = content.getBoundingClientRect()
    const rect = field.getBoundingClientRect()
    if (rect.top < bounds.top) content.scrollTop += rect.top - bounds.top
    else if (rect.bottom > bounds.bottom) content.scrollTop += rect.bottom - bounds.bottom
  }

  function schedule() {
    if (frame === null) frame = window.requestAnimationFrame(sync)
  }

  sync()
  viewport?.addEventListener('resize', schedule)
  viewport?.addEventListener('scroll', schedule)
  keyboard?.addEventListener('geometrychange', schedule)
  window.addEventListener('pageshow', schedule)
  window.addEventListener('resize', schedule)
  overlay.addEventListener('focusin', schedule)

  return () => {
    viewport?.removeEventListener('resize', schedule)
    viewport?.removeEventListener('scroll', schedule)
    keyboard?.removeEventListener('geometrychange', schedule)
    window.removeEventListener('pageshow', schedule)
    window.removeEventListener('resize', schedule)
    overlay.removeEventListener('focusin', schedule)
    if (frame !== null) window.cancelAnimationFrame(frame)
    overlay.style.removeProperty('--mimo-height')
    overlay.style.removeProperty('--mimo-top')
  }
}
