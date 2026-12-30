// Chrome DevTools, 375 x 667, gift dialog open. Simulates only the visual viewport.
(async () => {
  const viewport = window.visualViewport
  const find = part => document.querySelector('.mimo-gift-' + part)
  const bounds = part => find(part).getBoundingClientRect()
  const results = []
  const notify = async () => {
    viewport.dispatchEvent(new Event('resize'))
    viewport.dispatchEvent(new Event('scroll'))
    await new Promise(resolve => setTimeout(resolve, 350))
  }
  try {
    for (const [height, offsetTop, field] of [[367, 28, 'msg'], [278, 0, 'amount'], [278, 44, 'msg'], [367, 0, 'amount'], [160, 0, 'msg'], [160, 0, 'amount']]) {
      find(field).focus()
      Object.defineProperties(viewport, {
        height: { value: height, configurable: true },
        offsetTop: { value: offsetTop, configurable: true }
      })
      await notify()
      const input = bounds(field === 'amount' ? 'amount-wrap' : field)
      const content = bounds('content')
      const send = bounds('send')
      const avatar = bounds('avatar')
      if (avatar.width < 30 || avatar.top < offsetTop - 1 || avatar.bottom > content.top + 1) throw Error('Avatar hidden at ' + height)
      const close = bounds('x')
      if ((input.top < close.bottom && input.bottom > close.top && input.right > close.left) ||
          input.top < Math.max(content.top, offsetTop) - 1 ||
          input.bottom > content.bottom + 1 || send.bottom > offsetTop + height + 1 ||
          send.top < input.bottom - 1) throw Error('Obscured ' + field + ' at ' + height)
      results.push([height, offsetTop, field, Math.round(send.bottom)])
    }
  } finally {
    delete viewport.height
    delete viewport.offsetTop
    await notify()
  }
  if (bounds('card').bottom > viewport.height + viewport.offsetTop + 1) throw Error('Restore failed')
  return results
})()