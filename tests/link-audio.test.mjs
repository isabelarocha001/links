import test from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate } from 'node:timers/promises'
import { mountLinkAudio } from '../utils/link-audio.mjs'

test('blocked autoplay retries on click and cleanup stops playback and further retries', async () => {
  const doc = Object.assign(new EventTarget(), { hidden: false })
  let attempts = 0
  const audio = Object.assign(new EventTarget(), {
    paused: true,
    loop: false,
    controls: true,
    async play() {
      if (++attempts === 1) throw new DOMException('Autoplay blocked', 'NotAllowedError')
      this.paused = false
    },
    pause() { this.paused = true }
  })

  const cleanup = mountLinkAudio(audio, doc)
  await setImmediate()
  assert.equal(audio.loop, true)
  assert.equal(audio.controls, false)
  assert.equal(attempts, 1)
  assert.equal(audio.paused, true)

  doc.dispatchEvent(new Event('click'))
  await setImmediate()
  assert.equal(attempts, 2)
  assert.equal(audio.paused, false)

  cleanup()
  assert.equal(audio.paused, true)
  for (const type of ['click', 'pointerdown', 'touchstart', 'keydown', 'visibilitychange']) {
    doc.dispatchEvent(new Event(type))
  }
  await setImmediate()
  assert.equal(attempts, 2)
  assert.equal(audio.paused, true)
})

test('music drives a single bass pulse loop only while visible and releases its context', async () => {
  let frame, closed = false
  let spectrum = data => data.fill(255)
  const view = {
    AudioContext: class {
      state = 'running'
      sampleRate = 48000
      createMediaElementSource() { return { connect() {}, disconnect() {} } }
      createAnalyser() {
        return { connect() {}, disconnect() {}, getByteFrequencyData(data) { spectrum(data) } }
      }
      async close() { closed = true }
    },
    requestAnimationFrame(fn) { frame = fn; return 1 },
    cancelAnimationFrame() { frame = null }
  }
  const doc = Object.assign(new EventTarget(), { defaultView: view, hidden: false })
  const audio = { async play() { this.paused = false }, pause() { this.paused = true }, paused: true }
  const levels = []
  const highs = []
  const cleanup = mountLinkAudio(audio, doc, (level, treble) => {
    levels.push(level)
    highs.push(treble)
  })
  await setImmediate()
  frame()
  assert.equal(levels.at(-1), 1)
  // At 48 kHz and FFT size 1024, bins 86 through 213 are in 4–10 kHz.
  spectrum = data => data.fill(0).fill(128, 86, 214)
  frame()
  assert.equal(levels.at(-1), 0)
  assert.equal(highs.at(-1), 128 / 255)
  spectrum = data => data.fill(255).fill(0, 86, 214)
  frame()
  assert.equal(levels.at(-1), 1)
  assert.equal(highs.at(-1), 0)
  doc.hidden = true
  doc.dispatchEvent(new Event('visibilitychange'))
  assert.equal(frame, null)
  doc.hidden = false
  doc.dispatchEvent(new Event('visibilitychange'))
  await setImmediate()
  assert.equal(typeof frame, 'function')
  cleanup()
  assert.equal(frame, null)
  assert.equal(closed, true)
})
