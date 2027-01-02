import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const page = readFileSync(new URL('../app.vue', import.meta.url), 'utf8')

test('Instagram link points to nessabsx', () => {
  assert.ok(page.includes('href="https://www.instagram.com/nessabsx/"'))
})

test('home does not bundle the soundtrack', () => {
  assert.doesNotMatch(page, /links-theme\.mp3|import soundtrack/)
})

test('home keeps pointer motion without starting background audio', () => {
  assert.match(page, /mountLinkMotion\(root\)/)
  assert.doesNotMatch(page, /mountLinkAudio|new Audio\(soundtrack/)
})
