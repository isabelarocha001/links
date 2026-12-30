// Chrome DevTools on the Portuguese links page, after fonts and layout settle.
(async () => {
  window.scrollTo({ top: 0, behavior: 'instant' })
  await document.fonts.ready
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const items = document.querySelectorAll('#links-main-cards a, .links-gift-button')
  if (items.length !== 5 || document.documentElement.scrollWidth > innerWidth) throw Error('Invalid menu layout')
  for (const item of items) {
    const box = item.getBoundingClientRect()
    if (box.top < 0 || box.bottom > innerHeight || box.left < 0 || box.right > innerWidth || box.height < 44)
      throw Error('Outside first viewport: ' + item.textContent.trim())
  }
  const icon = document.querySelector('.links-gift-button svg')
  if (icon.getBoundingClientRect().width < 30 || getComputedStyle(icon).backgroundImage === 'none')
    throw Error('Missing gift icon styling')
  return [innerWidth, innerHeight, Math.round(items[4].getBoundingClientRect().bottom)]
})()