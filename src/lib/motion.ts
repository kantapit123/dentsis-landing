import { useEffect, useRef, useState, type RefObject } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Eyes that look at the pointer. Every pair on the page shares one listener and one animation frame.
 * On touch screens they look at the last tap; with reduced motion they stay still.
 */
type Eye = { el: SVGGElement; reach: number }
const eyes = new Set<Eye>()
let frame = 0
const pointer = { x: 0, y: 0 }

function look() {
  frame = 0
  for (const { el, reach } of eyes) {
    const box = el.getBoundingClientRect()
    if (box.bottom < -200 || box.top > window.innerHeight + 200) continue
    const dx = pointer.x - (box.left + box.width / 2)
    const dy = pointer.y - (box.top + box.height / 2)
    const d = Math.hypot(dx, dy) || 1
    const pull = Math.min(1, d / 260) * reach
    el.style.transform = `translate(${((dx / d) * pull).toFixed(2)}px, ${((dy / d) * pull).toFixed(2)}px)`
  }
}
function onPointer(e: PointerEvent) {
  pointer.x = e.clientX
  pointer.y = e.clientY
  if (!frame) frame = requestAnimationFrame(look)
}

/** Put the ref on the <g> that holds the eyes. `reach` is in SVG units. */
export function useEyes(reach: number): RefObject<SVGGElement> {
  const ref = useRef<SVGGElement>(null)
  useEffect(() => {
    if (!ref.current || reduced()) return
    const eye = { el: ref.current, reach }
    if (!eyes.size) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('pointerdown', onPointer, { passive: true })
    }
    eyes.add(eye)
    return () => {
      eyes.delete(eye)
      if (!eyes.size) {
        window.removeEventListener('pointermove', onPointer)
        window.removeEventListener('pointerdown', onPointer)
      }
    }
  }, [reach])
  return ref
}

/** 0 → 1 while a tall section scrolls past its sticky child. Calls back only when the value changes. */
export function useScrollProgress(ref: RefObject<HTMLElement>, onChange: (p: number) => void) {
  const cb = useRef(onChange)
  cb.current = onChange
  useEffect(() => {
    let raf = 0
    let last = -1
    const read = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const box = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)))
      if (p !== last) cb.current((last = p))
    }
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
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
