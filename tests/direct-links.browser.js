// Run in Chrome DevTools after the links page has hydrated.
(async () => {
  const results = []
  for (const selector of ['.o0', '.o1']) {
    const anchor = document.querySelector('#links-main-cards a' + selector)
    if (!anchor?.getAttribute('href')?.trim() || !['https:', 'tg:'].includes(anchor.protocol)) {
      throw Error(selector + ' missing destination')
    }
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, view: window })
    let prevented
    function blockNavigation(event) {
      if (event !== click) return
      prevented = event.defaultPrevented
      event.preventDefault()
    }
    window.addEventListener('click', blockNavigation)
    try {
      anchor.dispatchEvent(click)
    } finally {
      window.removeEventListener('click', blockNavigation)
    }
    await new Promise(resolve => requestAnimationFrame(resolve))
    const modal = Boolean(document.querySelector('.platform-modal, .platform-modal-backdrop'))
    if (prevented !== false || modal) {
      throw Error(selector + ' prevented=' + prevented + ' modal=' + modal)
    }
    results.push({ selector, host: anchor.host, prevented, modal })
  }
  return results
})()
