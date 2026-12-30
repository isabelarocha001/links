// Run in Chrome DevTools on the links page.
(async () => {
  await document.fonts.ready
  const links = [...document.querySelectorAll('.social-links a')]
  if (links.length !== 2) throw Error('Expected two social links')
  const hosts = new Set(['x.com', 'instagram.com'])
  const results = links.map(link => {
    const host = link.hostname.replace(/^www\./, '')
    if (link.protocol !== 'https:' || !hosts.delete(host)) throw Error('Unexpected host ' + host)
    const label = link.getAttribute('aria-label')?.trim()
    if (!label) throw Error('Missing accessible label for ' + host)
    const { width, height } = link.getBoundingClientRect()
    if (Math.min(width, height) < 44) throw Error(host + ' target ' + width + ' x ' + height)
    const gradient = getComputedStyle(link).backgroundImage
    if (!gradient.includes('gradient(')) throw Error('Missing gradient for ' + host)
    return { host, label, width, height, gradient }
  })
  if (results[0].gradient === results[1].gradient) throw Error('Identical social gradients')
  if (results[0].label === results[1].label) throw Error('Identical social labels')
  return results
})()
