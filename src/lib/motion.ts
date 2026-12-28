import { useEffect, useRef, useState, type RefObject } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Sets --dx and --dy (-1 to 1) on the element from where the pointer is, so its layers can shift a little. */
export function useDrift<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !window.matchMedia('(hover: hover)').matches) return
    let raf = 0
    let x = 0
    let y = 0
    const paint = () => {
      raf = 0
      el.style.setProperty('--dx', x.toFixed(3))
      el.style.setProperty('--dy', y.toFixed(3))
    }
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      if (box.bottom < 0 || box.top > window.innerHeight) return
      x = Math.max(-1, Math.min(1, (e.clientX - box.left - box.width / 2) / window.innerWidth))
      y = Math.max(-1, Math.min(1, (e.clientY - box.top - box.height / 2) / window.innerHeight))
      if (!raf) raf = requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return ref
}

/**
 * 0 → 1 while a tall section scrolls past its sticky child. `p` glides towards the real position, so a mouse wheel
 * that jumps in steps still moves things evenly; `raw` is the real position. With reduced motion both are the same.
 */
export function useScrollProgress(ref: RefObject<HTMLElement>, onChange: (p: number, raw: number) => void) {
  const cb = useRef(onChange)
  cb.current = onChange
  useEffect(() => {
    const still = reduced()
    let raf = 0
    let p = -1
    let then = 0
    const step = (now: number) => {
      raf = 0
      const el = ref.current
      if (!el) return
      const box = el.getBoundingClientRect()
      const raw = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)))
      const dt = then ? Math.min(50, Math.max(0, now - then)) : 16
      then = now
      const gap = raw - p
      // Glide while the section is in view; land at once on load, after a jump link, or when it is off screen
      const away = box.bottom < 0 || box.top > window.innerHeight
      p = p < 0 || still || away || Math.abs(gap) < 0.0002 ? raw : p + gap * (1 - Math.exp(-dt / 170))
      cb.current(p, raw)
      if (p !== raw) raf = requestAnimationFrame(step)
    }
    const ask = () => {
      if (raf) return
      then = 0
      raf = requestAnimationFrame(step)
    }
    ask()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [ref])
}

/** True from the first time the element is on screen. */
export function useSeen<T extends Element>(margin = '0px 0px -20% 0px'): [RefObject<T>, boolean] {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setSeen(true)
        io.disconnect()
      },
      { rootMargin: margin },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [margin])
  return [ref, seen]
}

/** Counts towards `value`; jumps straight there with reduced motion. */
export function useCount(value: number, ms = 450): number {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    if (reduced()) {
      from.current = value
      setShown(value)
      return
    }
    const start = performance.now()
    const a = from.current
    let raf = requestAnimationFrame(function step(now) {
      const k = Math.min(1, (now - start) / ms)
      const v = Math.round(a + (value - a) * (1 - Math.pow(1 - k, 3)))
      from.current = v
      setShown(v)
      if (k < 1) raf = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return shown
}
