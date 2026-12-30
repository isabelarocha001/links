import test from 'node:test'
import assert from 'node:assert/strict'
import { bindMimoViewport } from '../utils/mimo-viewport.mjs'

for (const visual of [true, false]) {
  test(visual ? 'Mimo follows keyboard resize and viewport scroll' : 'Mimo falls back to window height', t => {
    const frames = new Map()
    let id = 0
    const viewport = Object.assign(new EventTarget(), { height: 670, offsetTop: 10 })
    const keyboard = new EventTarget()
    const win = Object.assign(new EventTarget(), {
      navigator: { virtualKeyboard: keyboard },
      innerWidth: 375,
      innerHeight: 800,
      visualViewport: visual ? viewport : undefined,
      requestAnimationFrame(callback) {
        frames.set(++id, callback)
        return id
      },
      cancelAnimationFrame: key => frames.delete(key)
    })
    globalThis.window = win
    globalThis.document = { activeElement: null }
    t.after(() => {
      delete globalThis.window
      delete globalThis.document
    })
    const field = { getBoundingClientRect: () => ({ top: 280, bottom: 340 }) }
    const content = {
      contains: element => element === field,
      scrollTop: 0,
      getBoundingClientRect: () => ({ top: 20, bottom: 300 })
    }
    const styles = new Map()
    const overlay = new EventTarget()
    overlay.querySelector = () => content
    overlay.style = {
      setProperty: (name, value) => styles.set(name, value),
      removeProperty: name => styles.delete(name)
    }
    const dispose = bindMimoViewport(overlay)
    function check(height, top) {
      for (const [key, callback] of [...frames]) {
        frames.delete(key)
        callback()
      }
      assert.equal(styles.get('--mimo-height'), height + 'px')
      assert.equal(styles.get('--mimo-top'), top + 'px')
    }
    check(visual ? 670 : 800, visual ? 10 : 0)
    const target = visual ? viewport : win
    if (visual) viewport.height = 370
    else win.innerHeight = 450
    target.dispatchEvent(new Event('resize'))
    assert.ok(frames.size)
    check(visual ? 370 : 450, visual ? 10 : 0)
    if (visual) {
      viewport.offsetTop = 90
      viewport.dispatchEvent(new Event('scroll'))
      assert.ok(frames.size)
      check(370, 90)
    }
    target.dispatchEvent(new Event('resize'))
    document.activeElement = { closest: () => field }
    overlay.dispatchEvent(new Event('focusin'))
    assert.equal(frames.size, 1)
    check(visual ? 370 : 450, visual ? 90 : 0)
    assert.equal(content.scrollTop, 40)
    document.activeElement = null
    keyboard.boundingRect = { width: 375, height: 480, top: 320, bottom: 800 }
    keyboard.dispatchEvent(new Event('geometrychange'))
    check(visual ? 230 : 320, visual ? 90 : 0)
    keyboard.boundingRect = null
    keyboard.dispatchEvent(new Event('geometrychange'))
    check(visual ? 370 : 450, visual ? 90 : 0)
    target.dispatchEvent(new Event('resize'))
    dispose()
    keyboard.dispatchEvent(new Event('geometrychange'))
    win.dispatchEvent(new Event('pageshow'))
    assert.equal(styles.size, 0)
    overlay.dispatchEvent(new Event('focusin'))
    win.dispatchEvent(new Event('resize'))
    viewport.dispatchEvent(new Event('resize'))
    viewport.dispatchEvent(new Event('scroll'))
    assert.equal(frames.size, 0)
  })
}
