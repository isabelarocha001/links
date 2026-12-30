import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'

const page = readFileSync(new URL('../app.vue', import.meta.url), 'utf8')

test('Instagram link points to nessabsx', () => {
  assert.ok(page.includes('href="https://www.instagram.com/nessabsx/"'))
})

test('home soundtrack is a required build asset', () => {
  const source = page.match(/import soundtrack from '(.+\.mp3)\?url'/)
  assert.ok(source)
  assert.ok(statSync(new URL('../' + source[1], import.meta.url)).size > 0)
})
