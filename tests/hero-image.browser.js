// Chrome DevTools on a fresh homepage load, before opening the gift modal.
(async () => {
  const photo = document.querySelector('.hero-photo')
  if (!photo || document.querySelector('.mimo-gift-overlay')) throw Error('Expected homepage with gift closed')
  await photo.decode()
  await document.fonts.ready
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const source = new URL(photo.currentSrc).pathname
  if (!photo.naturalWidth || !source.endsWith('.webp')) throw Error('Invalid hero image: ' + source)
  const paths = performance.getEntriesByType('resource').map(entry => new URL(entry.name).pathname)
  if (paths.some(path => path.endsWith('/home-hero-wanessa.png'))) throw Error('Unexpected PNG request')
  if (!paths.includes(source)) throw Error('Missing hero request in Resource Timing')
  const box = photo.getBoundingClientRect()
  if (!photo.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ||
      box.width <= 0 || box.height <= 0 || box.left < 0 || box.right > innerWidth ||
      box.bottom <= 0 || box.top >= innerHeight || document.documentElement.scrollWidth > innerWidth)
    throw Error('Hero hidden, offscreen or overflowing')
  return { source, naturalWidth: photo.naturalWidth, width: box.width, height: box.height }
})()
