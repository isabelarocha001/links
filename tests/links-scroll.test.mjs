import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const css = file => readFileSync(new URL('../assets/css/' + file, import.meta.url), 'utf8')

for (const [file, selector] of [['links-page.css', '.photo-frame'], ['link-motion.css', '#links-main-cards']]) {
  test(selector + ' stays stable when mobile browser bars collapse', () => {
    const rules = Array.from(css(file).matchAll(/([^{}]+)\{([^{}]*)\}/g))
      .filter(([, target]) => target.includes(selector))
      .map(([, , body]) => body).join('\n')
    assert.ok(!rules.includes('100dvh'), 'dynamic viewport changes first-fold layout on scroll')
    assert.ok(rules.includes('100svh'), 'expected stable small viewport sizing')
  })
}
