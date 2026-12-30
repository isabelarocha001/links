const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Positions are sampled once per frame, not once per input event.
export function mountLinkMotion(root) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mobile = window.matchMedia('(max-width: 700px)')
  const page = root.closest?.('.page')
  const background = page?.querySelector('.bg-glow')
  const listeners = new AbortController()
  const listen = (el, type, fn, capture = false) =>
    el.addEventListener(type, fn, { signal: listeners.signal, passive: type !== 'click', capture })
  let point, down, suppress = false, frame = 0, last = 0, scrollTimer = null
  let cards = [], bounds, zoom, dirty = true
  const springs = new Map()
  const spring = (el, key, target, dt) => {
    const state = springs.get(el)
    const axis = state[key] ||= { value: 0, speed: 0 }
    // Semi-implicit integration in small steps keeps the spring stable on slow frames.
    for (let remaining = dt; remaining > 0; remaining -= .008) {
      const step = Math.min(.008, remaining)
      axis.speed += ((target - axis.value) * 570 - axis.speed * 35) * step
      axis.value += axis.speed * step
    }
    if (Math.abs(axis.speed) + Math.abs(axis.value - target) < .003) {
      axis.value = target
      axis.speed = 0
    } else schedule()
    return axis.value
  }
  function schedule() {
    if (!frame && !reduce.matches && !document.hidden) frame = requestAnimationFrame(render)
  }
  function render(now) {
    frame = 0
    const dt = last ? Math.min(.05, (now - last) / 1000) : .016
    last = now
    if (dirty) {
      bounds = root.getBoundingClientRect()
      zoom = root.currentCSSZoom || 1
      cards = [...root.querySelectorAll('.offer-link')].map(el => {
        if (!springs.has(el)) springs.set(el, {})
        // The root is stationary. offset metrics exclude the card's own tilt.
        return { el, x: el.offsetLeft, y: el.offsetTop,
          w: el.offsetWidth, h: el.offsetHeight }
      })
      dirty = false
    }
    const mouse = point?.type === 'mouse'
    // Card offsets use local CSS pixels. Keep the viewport point for parallax.
    const localX = point ? (point.x - bounds.left) / zoom : null
    const localY = point ? (point.y - bounds.top) / zoom : null
    for (const { el, x, y, w, h } of cards) {
      if (!w || !h) continue
      const dx = (localX ?? x) - x, dy = (localY ?? y) - y
      const gap = Math.hypot(Math.max(-dx, dx-w, 0), Math.max(-dy, dy-h, 0))
      const weight = point ? Math.max(0, 1 - gap / (mouse ? 26 : 48)) : 0
      const light = spring(el, 'light', weight, dt)
      const press = spring(el, 'press', down?.el === el && !suppress ? 1 : 0, dt)
      const nx = spring(el, 'x', clamp(2*dx/w-1,-1,1)*weight, dt)
      const ny = spring(el, 'y', clamp(2*dy/h-1,-1,1)*weight, dt)
      const style = el.style
      if (weight) {
        style.setProperty('--mx', clamp(dx,0,w)+'px')
        style.setProperty('--my', clamp(dy,0,h)+'px')
      }
      style.setProperty('--beam', clamp(light,0,1).toFixed(3))
      const magnet = spring(el, 'magnet', mouse && weight ? 1 : 0, dt)
      style.setProperty('--tilt-x',nx.toFixed(3))
      style.setProperty('--tilt-y',ny.toFixed(3))
      style.transform = light || press || nx || ny
        ? 'perspective(980px) translate3d('+nx*5*magnet+'px,'+ny*3*magnet+'px,0) rotateX('+(-ny*6)+'deg) rotateY('+nx*3.25+'deg) scale('+(1-.03*press)+')'
        : ''
    }
    if (background && bounds.width && bounds.height) {
      const x = point ? clamp((point.x - bounds.left)/bounds.width-.5,-1,1) : 0
      const y = point ? clamp((point.y - bounds.top)/bounds.height-.5,-1,1) : 0
      background.style.translate = (x*20)+'px '+(y*12)+'px'
    }
    if (!frame) last = 0
  }
  function follow(e) {
    point = { x: e.clientX, y: e.clientY, type: e.pointerType }
    if (down && Math.hypot(point.x-down.x, point.y-down.y) > 10) suppress = true
    schedule()
  }
  function release() {
    down = point = null
    schedule()
  }
  listen(root, 'pointerdown', e => {
    if (!e.isPrimary) { suppress = true; release(); return }
    const el = e.target.closest('.offer-link')
    if (!el || !root.contains(el) || e.button !== 0) return
    suppress = false
    dirty = true
    down = { el, id:e.pointerId, x:e.clientX, y:e.clientY }
    follow(e)
    if (reduce.matches) return
    const ripple = el.querySelector('.ripple')
    if (!ripple) return
    const rect = el.getBoundingClientRect()
    ripple.style.left = (e.clientX-rect.left)/rect.width*100+'%'
    ripple.style.top = (e.clientY-rect.top)/rect.height*100+'%'
    ripple.getAnimations?.().forEach(a=>a.cancel())
    ripple.animate?.([{ transform:'scale(0)',opacity:.4 },{ transform:'scale(1)',opacity:0 }], {
      duration:520, easing:'cubic-bezier(.15,.66,.3,1)'
    })
  })
  listen(window, 'pointermove', e => {
    if (reduce.matches && !down) return
    if (down ? down.id === e.pointerId : e.pointerType === 'mouse' && !e.buttons) follow(e)
  })
  listen(window, 'pointerup', e => {
    if (e.pointerId !== down?.id) return
    follow(e)
    const tap = !suppress && e.pointerType === 'touch'
    down = null
    if (e.pointerType !== 'mouse') point = null
    if (tap && !reduce.matches && navigator.vibrate) navigator.vibrate(8)
    schedule()
  })
  listen(window, 'pointercancel', e => {
    if (e.pointerId !== down?.id) return
    suppress = true
    release()
  })
  listen(root,'click',e=>{
    if (suppress && e.detail !== 0) {
      e.preventDefault()
      e.stopImmediatePropagation()
    }
  },true)
  listen(window,'pointerout',e=>{ if (!e.relatedTarget && !down) release() })
  listen(window,'blur',release)
  const refresh = () => { dirty=true; if (point) schedule() }
  function finishScroll() {
    if (scrollTimer === null) return
    clearTimeout(scrollTimer)
    scrollTimer = null
    page.classList.remove('links-scrolling')
  }
  listen(window, 'scroll', e => {
    refresh()
    if (e.target !== document && e.target !== window) return
    if (!mobile.matches || reduce.matches || document.hidden || !page?.classList) return
    if (scrollTimer === null) page.classList.add('links-scrolling')
    else clearTimeout(scrollTimer)
    scrollTimer = setTimeout(finishScroll, 160)
  }, true)
  listen(window,'resize',refresh)
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(refresh) : null
  observer?.observe(root)
  function reset() {
    cancelAnimationFrame(frame)
    frame = last = 0
    point = down = null
    finishScroll()
    for (const el of springs.keys()) {
      el.style.transform = ''
      for (const key of ['--beam','--mx','--my','--tilt-x','--tilt-y']) el.style.removeProperty(key)
      el.querySelector('.ripple')?.getAnimations?.().forEach(a=>a.cancel())
    }
    if (background) background.style.translate = ''
    springs.clear()
    dirty = true
  }
  listen(reduce,'change',reset)
  listen(document,'visibilitychange',reset)
  return () => { listeners.abort(); observer?.disconnect(); reset() }
}
