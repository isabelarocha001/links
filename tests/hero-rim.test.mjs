import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'vue/compiler-sfc'

function component(path) {
  const { descriptor, errors } = parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
  assert.deepEqual(errors, [])
  return descriptor
}

function find(node, matches) {
  if (matches(node)) return node
  for (const child of node.children ?? []) {
    const result = find(child, matches)
    if (result) return result
  }
}

const attr = (node, name) => node.props?.find(prop => prop.name === name)?.value?.content

test('hero rim stays inside the photo frame and outside the photo itself', () => {
  const frame = find(component('../app.vue').template.ast, node => attr(node, 'class')?.split(/\s+/).includes('photo-frame'))
  assert.ok(frame)
  assert.ok(find(frame, node => node.tag === 'HeroRim'), 'missing HeroRim inside photo-frame')
  assert.ok(find(frame, node => node.tag === 'img'))
})

test('hero rim matches the original crop, ignores input and respects reduced motion', () => {
  const rim = component('../components/HeroRim.vue')
  const svg = find(rim.template.ast, node => node.tag === 'svg')
  assert.equal(attr(svg, 'viewBox'), '10 12 370 370')
  assert.equal(attr(svg, 'aria-hidden'), 'true')
  const css = rim.styles.map(style => style.content).join('\n')
  assert.match(css, /pointer-events:\s*none/)
  assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*animation:\s*none/)
})

test('Wanessa signature remains decorative and inside the photo', () => {
  const rim = component('../components/HeroRim.vue')
  const title = find(rim.template.ast, node => attr(node, 'class') === 'marquee')
  assert.equal(attr(title, 'aria-hidden'), 'true')
  assert.equal(find(title, node => node.tag === 'text').children[0].content, 'Wanessa')
})
