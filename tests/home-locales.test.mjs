import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'vue/compiler-sfc'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const { descriptor, errors } = parse(read('../app.vue'))
assert.deepEqual(errors, [])

function pathToClass(node, name) {
  if (node.props?.some(p => p.name === 'class' && p.value?.content.split(/\s+/).includes(name))) return [node]
  for (const child of node.children ?? []) {
    const path = pathToClass(child, name)
    if (path) return [node, ...path]
  }
}

test('gift remains restricted to Brazilian Portuguese browsers', () => {
  const path = pathToClass(descriptor.template.ast, 'links-gift-wrap')
  assert.ok(path?.some(node => node.props?.some(p => p.name === 'if' && p.exp?.content === 'isBrazilianPortugueseBrowser')))
})

for (const name of ['wanessa-socials', 'bio-copy']) {
  test(name + ' remains available outside Brazilian Portuguese', () => {
    const path = pathToClass(descriptor.template.ast, name)
    assert.ok(path, 'Missing ' + name)
    for (const node of path) {
      for (const directive of node.props ?? []) {
        if (['if', 'else-if', 'show'].includes(directive.name)) {
          assert.doesNotMatch(directive.exp.content, /\b(?:isBrazilianPortugueseBrowser|isPt|isBrazilAudience)\b/)
        }
      }
    }
  })
}

test('WhatsApp is only rendered for the Brazilian market', () => {
  const cards = pathToClass(descriptor.template.ast, 'main-cards').at(-1)
  const whatsapp = cards.children.find(node => node.props?.some(p => p.name === 'brand' && p.value?.content === 'whatsapp'))
  assert.ok(whatsapp?.props.some(p => p.name === 'if' && p.exp?.content === 'isBrazilianPortugueseBrowser'))
  assert.doesNotMatch(descriptor.scriptSetup.content, /'Private chat'/)
})

test('all supported languages have a social heading', async () => {
  const { t } = await import('../utils/i18n.ts')
  const locales = [...read('../utils/i18n.ts').match(/^export type Locale = (.+)$/m)[1].matchAll(/'([^']+)'/g)].map(m => m[1])
  assert.equal(locales.length, 16)
  for (const locale of locales) {
    const label = t(locale, 'socialLinksLabel')
    assert.ok(label.trim())
    if (locale !== 'en') assert.notEqual(label, t('en', 'socialLinksLabel'), locale)
  }
})

test('footer includes the copyright symbol and current year with the creator name', () => {
  const footer = pathToClass(descriptor.template.ast, 'bio-copy').at(-1)
  assert.match(footer.loc.source, /© {{ new Date\(\)\.getUTCFullYear\(\) }} Wanessa/)
})

test('social footer follows the first viewport outside the offer container', () => {
  const path = pathToClass(descriptor.template.ast, 'wanessa-socials')
  assert.ok(path)
  assert.ok(!path.some(node => node.tag === 'main'))
  assert.match(read('../assets/css/link-motion.css'), /grid-template-rows: minmax\(100lvh, auto\) auto/)
})
