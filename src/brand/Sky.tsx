import type { RefObject } from 'react'

/** The sun and the moon of the clinic day. Day.tsx moves them with `placeSky`, from the time on the clock. */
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

/** `min` is minutes since midnight. The sun is up from 06:00 to 18:00 and highest at noon, as it is in Thailand. */
export function placeSky(min: number, sun: HTMLElement | null, moon: HTMLElement | null, dusk: HTMLElement | null) {
  const wide = window.innerWidth >= 1024
  if (sun) {
    const height = min < 1080 ? Math.sin((Math.PI * (min - 360)) / 720) : 0
    const across = between((min - 480) / 600)
    const x = wide ? 49 + across * 22 : 66 + across * 12
    const y = (wide ? 8 : 9) + 112 * Math.pow(1 - height, wide ? 2.5 : 3.2)
    sun.style.transform = `translate(${x.toFixed(2)}vw, ${y.toFixed(2)}svh)`
    sun.style.setProperty('--low', between((0.9 - height) / 0.65).toFixed(3))
    sun.style.opacity = min >= 1080 ? '0' : '1'
  }
  if (moon) {
    const up = between((min - 1185) / 100)
    moon.style.transform = `translate(${wide ? 68 : 74}vw, ${((wide ? 10 : 10) + (1 - up) * 16).toFixed(2)}svh)`
    moon.style.opacity = up.toFixed(3)
  }
  if (dusk) dusk.style.opacity = between((min - 930) / 150).toFixed(3)
}
