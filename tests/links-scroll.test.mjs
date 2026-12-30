import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'postcss'

const css = file => readFileSync(new URL('../assets/css/' + file, import.meta.url), 'utf8')

test('mobile photo starts at the safe inset and native scrolling pauses decorative animations', () => {
  const rules = parse(css('link-motion.css')).nodes
    .filter(node => node.name === 'media' && node.params === '(max-width:700px)')
    .flatMap(node => node.nodes)
  const has = (target, prop, value) => rules.some(rule => rule.selector?.includes(target) &&
    rule.nodes.some(decl => decl.prop === prop && decl.value === value))
  assert.ok(has('.container:has(#links-main-cards)', 'padding-top', 'env(safe-area-inset-top, 0px)'))
  assert.ok(has('.links-scrolling .photo-frame', 'animation-play-state', 'paused'))
  assert.ok(has('.links-scrolling #links-main-cards', 'animation-play-state', 'paused'))
})

test('mobile links keep a subtle top glow without the lower wave', () => {
  const compact = value => value.replace(/\s+/g, '')
  const query = '(max-width:700px), (max-width:950px) and (max-height:540px) and (pointer:coarse)'
  const glow = '.page:has(#links-main-cards)>.bg-glow'
  const mobile = {}
  parse(css('link-motion.css')).walkAtRules('media', media => {
    if (compact(media.params) !== compact(query)) return
    media.walkDecls(decl => {
      const selector = compact(decl.parent.selector)
      if (selector === glow && decl.prop === 'background') mobile.background = compact(decl.value)
      if (selector === glow + '::after' && decl.prop === 'content') mobile.content = decl.value
    })
  })
  assert.deepEqual(mobile, {
    background: compact('radial-gradient(ellipse 56% 38% at 50% 4%,rgba(41,88,255,.2) 0%,transparent 72%)'),
    content: 'none'
  })
})

test('background waves are shared across sizes and extend to 168vw on mobile', () => {
  const sheet = parse(css('link-motion.css'))
  const shared = sheet.nodes.find(rule =>
    rule.type === 'rule' && rule.selector.includes('.bg-glow::before') &&
    rule.nodes.some(decl => decl.value?.includes('repeating-radial-gradient'))
  )
  assert.ok(shared, 'expected wave gradient outside desktop media query')
  assert.ok(shared.selector.includes('.bg-glow::after'))
  let mobile = false
  sheet.walkDecls('width', decl => {
    if (decl.value === '168vw' && decl.parent.selector?.includes('.bg-glow::before') &&
        /max-width/.test(decl.parent.parent.params)) mobile = true
  })
  assert.ok(mobile, 'expected a mobile wave width of 168vw')
})

for (const [file, selector] of [['links-page.css', '.photo-frame'], ['link-motion.css', '#links-main-cards']]) {
  test(selector + ' stays stable when mobile browser bars collapse', () => {
    const rules = Array.from(css(file).matchAll(/([^{}]+)\{([^{}]*)\}/g))
      .filter(([, target]) => target.includes(selector))
      .map(([, , body]) => body).join('\n')
    assert.ok(!rules.includes('100dvh'), 'dynamic viewport changes first-fold layout on scroll')
    assert.ok(rules.includes('100svh'), 'expected stable small viewport sizing')
  })
}
