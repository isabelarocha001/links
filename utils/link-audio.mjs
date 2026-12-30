/** @param {(level: number) => void} [onBass] Normalized bass energy from 0 to 1. */
export function mountLinkAudio(audio, doc, onBass) {
  audio.loop = true
  audio.controls = false
  let disposed = false
  const view = doc.defaultView
  const AudioContext = view?.AudioContext || view?.webkitAudioContext
  const reducedMotion = view?.matchMedia?.('(prefers-reduced-motion: reduce)')
  let context, analyser, source, bins, frame
  function sample() {
    if (disposed || doc.hidden || audio.paused) return
    analyser.getByteFrequencyData(bins)
    let total = 0
    for (let i = 1; i < bins.length; i++) total += bins[i]
    onBass(total / ((bins.length - 1) * 255))
    frame = view.requestAnimationFrame(sample)
  }
  function stopPulse() {
    if (frame != null) view.cancelAnimationFrame(frame)
    frame = null
  }
  async function syncPulse() {
    stopPulse()
    if (!onBass || !AudioContext || reducedMotion?.matches || disposed || doc.hidden || audio.paused) return
    try {
      context ??= new AudioContext()
      // Leave playback on the media element until Web Audio can output sound.
      if (context.state !== 'running') await context.resume()
      if (context.state !== 'running' || disposed || doc.hidden || audio.paused || reducedMotion?.matches || frame != null) return
      if (!source) {
        analyser = context.createAnalyser()
        analyser.fftSize = 1024
        analyser.smoothingTimeConstant = 0.72
        bins = new Uint8Array(1 + Math.max(1, Math.floor(180 * analyser.fftSize / context.sampleRate)))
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
