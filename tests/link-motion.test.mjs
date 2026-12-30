import test from 'node:test'
import assert from 'node:assert/strict'
import { mountLinkMotion } from '../utils/link-motion.mjs'

// Exercise the gesture guard even when all motion is disabled.
function menu(t, reduced = true) {
  let render
  class Box extends EventTarget {
    style = { setProperty() {}, removeProperty() {} }
    getBoundingClientRect() {
      return { x: 0, y: 0, left: 0, top: 0, width: 320, height: 80, right: 320, bottom: 80 }
    }
  }
  const card = new Box()
  card.closest = selector => selector === '.offer-link' ? card : null
  card.querySelector = () => null
  const background = new Box()
  const root = new Box()
  const classes = new Set()
  const page = {
    querySelector: () => background,
    classList: { add: k => classes.add(k), remove: k => classes.delete(k) },
  }
  root.closest = () => page
  Object.assign(card, { offsetLeft: 0, offsetTop: 0, offsetWidth: 320, offsetHeight: 80 })
  root.querySelectorAll = selector => selector === '.offer-link' ? [card] : []
  root.contains = node => node === card
  const media = Object.assign(new EventTarget(), { matches: reduced })
  const mobile = { matches: true }
  const window = Object.assign(new EventTarget(), {
    matchMedia: query => query.includes('max-width') ? mobile : media,
  })
  const document = Object.assign(new EventTarget(), { hidden: false, visibilityState: 'visible' })
  const mocks = { window, document, Element: Box, requestAnimationFrame: fn => { render = fn; return 1 }, cancelAnimationFrame() {} }
  for (const [key, value] of Object.entries(mocks)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => saved ? Object.defineProperty(globalThis, key, saved) : delete globalThis[key])
  }
  const cleanup = mountLinkMotion(root)
  function send(type, y = 20, detail = 1) {
    const event = Object.assign(new Event(type, { cancelable: true, bubbles: true }), {
      clientX: 50, clientY: y, pointerType: detail ? 'touch' : '', pointerId: 1,
      isPrimary: true, button: 0, detail,
    })
    Object.defineProperty(event, 'target', { value: card })
    const receiver = type === 'pointerdown' || type === 'click' ? root : window
    return receiver.dispatchEvent(event)
  }
  function drag() {
    assert.equal(send('pointerdown'), true)
    assert.equal(send('pointermove', 52), true, 'native scrolling must stay available')
    send('pointerup', 52)
  }
  return { send, drag, cleanup, background, root, card, mobile, classes, tick: () => render(16) }
}

test('mobile scroll pauses through inertia and cleans up without affecting desktop', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { classes, mobile, cleanup } = menu(t, false)
  const scroll = () => window.dispatchEvent(new Event('scroll'))
  const paused = () => classes.has('links-scrolling')
  scroll()
  t.mock.timers.tick(120)
  scroll()
  t.mock.timers.tick(120)
  assert.ok(paused())
  t.mock.timers.tick(40)
  assert.ok(!paused())
  mobile.matches = false
  scroll()
  assert.ok(!paused())
  mobile.matches = true
  scroll()
  assert.ok(paused())
  cleanup()
  assert.ok(!paused())
})

test('mouse lights the lower half of a card at 2x CSS zoom in local coordinates', t => {
  const { root, card, tick, cleanup } = menu(t, false)
  root.currentCSSZoom = 2
  root.getBoundingClientRect = () => ({ left: 30, top: 50, width: 680, height: 200 })
  Object.assign(card, { offsetLeft: 10, offsetTop: 20 })
  const props = new Map()
  card.style.setProperty = (key, value) => props.set(key, value)
  window.dispatchEvent(Object.assign(new Event('pointermove'), {
    pointerType: 'mouse', buttons: 0, clientX: 370, clientY: 210
  }))
  tick()
  assert.ok(Number(props.get('--beam')) > 0, 'expected light at 75% of the visual card height')
  assert.equal(props.get('--mx'), '160px')
  assert.equal(props.get('--my'), '60px')
  cleanup()
})

test('a touch drag cancels the synthetic click and leaves scrolling and the next tap intact', t => {
  const { send, drag, cleanup } = menu(t)
  drag()
  assert.equal(send('click', 52), false)
  send('pointerdown')
  send('pointerup', 22)
  assert.equal(send('click', 22), true)
  cleanup()
})

test('keyboard activation survives a drag and cleanup removes gesture interception', t => {
  const { send, drag, cleanup } = menu(t)
  drag()
  assert.equal(send('click', 20, 0), true)
  drag()
  cleanup()
  assert.equal(send('click', 52), true)
  drag()
  assert.equal(send('click', 52), true)
})

test('native scrolling can cancel a touch without triggering a link', t => {
  const { send, cleanup } = menu(t)
  send('pointerdown')
  send('pointercancel')
  assert.equal(send('click'), false)
  send('pointerdown')
  send('pointerup')
  assert.equal(send('click'), true)
  cleanup()
})

test('native touchmove after pointer cancellation keeps waves still and allows the next tap', t => {
  const { send, background, tick, cleanup } = menu(t, false)
  try {
    send('pointerdown')
    assert.equal(send('pointermove', 52), true)
    tick()
    assert.notEqual(background.style.translate, '0px 0px')
    send('pointercancel', 52)
    window.dispatchEvent(Object.assign(new Event('touchmove'), {
      touches: [{ clientX: 50, clientY: 68 }]
    }))
    tick()
    assert.equal(background.style.translate, '0px 0px')
    window.dispatchEvent(new Event('touchend'))
    assert.equal(send('click', 68), false)
    send('pointerdown')
    send('pointerup')
    assert.equal(send('click'), true)
  } finally {
    cleanup()
  }
})

test('touch moves background waves and releases them after a drag', t => {
  const { send, background, tick, cleanup } = menu(t, false)
  send('pointerdown')
  tick()
  assert.notEqual(background.style.translate, '0px 0px')
  send('pointermove', 52)
  send('pointerup', 52)
  tick()
  assert.equal(background.style.translate, '0px 0px')
  cleanup()
})
