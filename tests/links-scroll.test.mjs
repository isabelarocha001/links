import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'postcss'

const css = file => readFileSync(new URL('../assets/css/' + file, import.meta.url), 'utf8')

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
