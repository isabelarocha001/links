/** @param {(level: number, treble: number) => void} [onLevels] Bass and treble magnitudes from 0 to 1. */
export function mountLinkAudio(audio, doc, onLevels) {
  audio.loop = true
  audio.controls = false
  let disposed = false
  const view = doc.defaultView
  const AudioContext = view?.AudioContext || view?.webkitAudioContext
  const reducedMotion = view?.matchMedia?.('(prefers-reduced-motion: reduce)')
  let context, analyser, source, bins, frame
  let bassEnd, trebleStart
  function mean(start, end) {
    if (start >= end) return 0
    let total = 0
    for (let i = start; i < end; i++) total += bins[i]
    return total / ((end - start) * 255)
  }
  function sample() {
    if (disposed || doc.hidden || audio.paused) return
    analyser.getByteFrequencyData(bins)
    onLevels(mean(1, bassEnd), mean(trebleStart, bins.length))
    frame = view.requestAnimationFrame(sample)
  }
  function stopPulse() {
    if (frame != null) view.cancelAnimationFrame(frame)
    frame = null
  }
  async function syncPulse() {
    stopPulse()
    if (!onLevels || !AudioContext || reducedMotion?.matches || disposed || doc.hidden || audio.paused) return
    try {
      context ??= new AudioContext()
      // Leave playback on the media element until Web Audio can output sound.
      if (context.state !== 'running') await context.resume()
      if (context.state !== 'running' || disposed || doc.hidden || audio.paused || reducedMotion?.matches || frame != null) return
      if (!source) {
        analyser = context.createAnalyser()
        analyser.fftSize = 1024
        analyser.smoothingTimeConstant = 0.72
        const hzPerBin = context.sampleRate / analyser.fftSize
        bassEnd = 1 + Math.max(1, Math.floor(180 / hzPerBin))
        trebleStart = Math.ceil(4000 / hzPerBin)
        bins = new Uint8Array(Math.min(analyser.fftSize / 2, 1 + Math.floor(10000 / hzPerBin)))
        source = context.createMediaElementSource(audio)
        source.connect(context.destination)
        source.connect(analyser)
      }
      frame = view.requestAnimationFrame(sample)
    } catch (error) {
      if (!disposed) console.warn('Music lighting unavailable', error.name)
    }
  }
  const gestures = ['click', 'touchend', 'keydown']
  function removeGestures() {
    for (const event of gestures) doc.removeEventListener(event, play, true)
  }
  async function play() {
    if (disposed || doc.hidden || !audio.paused) return
    try {
      await audio.play()
      removeGestures()
      void syncPulse()
    } catch (error) {
      if (disposed || doc.hidden || error.name === 'AbortError') return
      if (error.name !== 'NotAllowedError') {
        removeGestures()
        console.warn('Background audio unavailable', error.name)
      }
    }
  }
  function visibility() {
    if (doc.hidden) {
      stopPulse()
      audio.pause()
    } else play()
  }
  for (const event of gestures) doc.addEventListener(event, play, { capture: true, passive: true })
  doc.addEventListener('visibilitychange', visibility)
  reducedMotion?.addEventListener?.('change', syncPulse)
  play()
  return () => {
    disposed = true
    removeGestures()
    doc.removeEventListener('visibilitychange', visibility)
    reducedMotion?.removeEventListener?.('change', syncPulse)
    stopPulse()
    source?.disconnect()
    analyser?.disconnect()
    void context?.close()
    audio.pause()
    audio.removeAttribute?.('src')
    audio.load?.()
  }
}
