// Chrome DevTools, mobile viewport, gift dialog open.
(async () => {
  const viewport = window.visualViewport
  const original = Object.getOwnPropertyDescriptor(viewport, 'height')
  const avatar = document.querySelector('.mimo-gift-avatar')
  const send = document.querySelector('.mimo-gift-send')
  if (!avatar || !send) throw Error('Open the gift dialog first')
  const resize = () => {
    viewport.dispatchEvent(new Event('resize'))
    return new Promise(resolve => requestAnimationFrame(resolve))
  }
  const max = { dx: 0, dy: 0, gapDelta: 0 }
  let previous
  try {
    for (let i = 0; i <= 90; i++) {
      const height = 380 + 4 * Math.abs(45 - i)
      Object.defineProperty(viewport, 'height', { value: height, configurable: true })
      await resize()
      const { left, top } = avatar.getBoundingClientRect()
      const gap = viewport.offsetTop + height - send.getBoundingClientRect().bottom
      if (previous) {
        max.dx = Math.max(max.dx, Math.abs(left - previous.left))
        max.dy = Math.max(max.dy, Math.abs(top - previous.top))
        max.gapDelta = Math.max(max.gapDelta, Math.abs(gap - previous.gap))
      }
      previous = { left, top, gap }
    }
  } finally {
    if (original) Object.defineProperty(viewport, 'height', original)
    else delete viewport.height
    await resize()
  }
  if (max.dx > 18 || max.dy > 18 || max.gapDelta > 1) throw Error(JSON.stringify(max))
  return max
})()
