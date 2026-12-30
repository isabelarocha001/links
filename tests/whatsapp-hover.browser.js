// Run in Chrome DevTools on the desktop links page, with motion enabled.
(async () => {
  await document.fonts.ready
  const root = document.documentElement
  const card = document.querySelector('#links-main-cards .o3')
  const box = card.getBoundingClientRect()
  const sizes = new Set()
  const glow = document.querySelector('.bg-glow')
  const positions = new Set()
  for (const [x, y] of [[0, 0], [.15, .3], [.85, .8], [.5, .5], [0, 0]]) {
    window.dispatchEvent(new PointerEvent('pointermove', {
      pointerType: 'mouse',
      clientX: x ? box.x + x * box.width : innerWidth / 2,
      clientY: y ? box.y + y * box.height : innerHeight / 2
    }))
    const start = performance.now()
    do {
      await new Promise(resolve => requestAnimationFrame(resolve))
      positions.add(glow.style.translate)
      sizes.add([root.clientWidth, root.scrollHeight, document.querySelector('.container').offsetWidth,
        document.querySelector('.hero').offsetWidth, card.offsetWidth].join('/'))
    } while (performance.now() - start < 420)
  }
  if (positions.size < 2) throw Error('Parallax inactive')
  if (sizes.size !== 1) throw Error('Layout shifted: ' + [...sizes].join(', '))
  return [...sizes]
})()