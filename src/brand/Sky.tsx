import type { RefObject } from 'react'

/** The sun and the moon of the clinic day. Day.tsx moves them with `placeSky`. */
export function Sun({ innerRef }: { innerRef: RefObject<HTMLDivElement> }) {
  return (
    <div ref={innerRef} className="sun" aria-hidden="true">
      <span className="sun-glow" />
      <span className="sun-glow sun-glow-low" />
      <span className="sun-disc" />
      <span className="sun-disc sun-disc-low" />
    </div>
  )
}

function MoonFace() {
  return (
    <>
      <defs>
        <radialGradient id="moon-face" cx=".38" cy=".34" r=".78">
          <stop offset="0" stopColor="#FBFAF3" />
          <stop offset=".62" stopColor="#E6E6DC" />
          <stop offset="1" stopColor="#B4BDB9" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#moon-face)" />
      <g fill="#9BA8A5" opacity=".34">
        <ellipse cx="36" cy="33" rx="15" ry="12" />
        <ellipse cx="60" cy="27" rx="9" ry="7" />
        <ellipse cx="66" cy="49" rx="12" ry="14" />
        <ellipse cx="31" cy="60" rx="9" ry="11" />
        <circle cx="53" cy="76" r="5" />
        <circle cx="76" cy="70" r="3.5" />
      </g>
    </>
  )
}

export function Moon({ innerRef }: { innerRef: RefObject<HTMLDivElement> }) {
  return (
    <div ref={innerRef} className="moon" style={{ opacity: 0 }} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="relative h-full w-full">
        <MoonFace />
      </svg>
    </div>
  )
}

const between = (v: number) => Math.max(0, Math.min(1, v))
/** 0 → 1 as `v` goes from `a` to `b`, starting and ending gently. */
export const ease = (v: number, a: number, b: number) => {
  const x = between((v - a) / (b - a))
  return x * x * x * (x * (x * 6 - 15) + 10)
}

/**
 * `p` is how far the day has scrolled, 0 to 1. The sun runs along one arc without stopping: slowly across the day,
 * then down behind the horizon between the 14:00 and 19:30 steps. The moon rises after it.
 */
export function placeSky(p: number, sun: HTMLElement | null, moon: HTMLElement | null) {
  const wide = window.innerWidth >= 1024
  if (sun) {
    const angle = ((62 + 95 * p + 62 * ease(p, 0.5, 0.74)) * Math.PI) / 180
    const height = Math.sin(angle)
    const x = (wide ? 60 : 72) - (wide ? 22 : 14) * Math.cos(angle)
    const y = (wide ? 113 : 110) - (wide ? 105 : 101) * height
    sun.style.transform = `translate3d(${x.toFixed(3)}vw, ${y.toFixed(3)}svh, 0)`
    sun.style.setProperty('--low', Math.max(0.45 * (1 - ease(p, 0, 0.3)), between((0.9 - height) / 0.6)).toFixed(3))
    sun.style.visibility = p > 0.8 ? 'hidden' : 'visible'
  }
  if (moon) {
    const up = ease(p, 0.72, 0.94)
    moon.style.transform = `translate3d(${(wide ? 66 : 73) + up * 2}vw, ${(10 + (1 - up) * 22).toFixed(3)}svh, 0)`
    moon.style.opacity = up.toFixed(3)
  }
}
