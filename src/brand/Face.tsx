import type { ReactNode } from 'react'
import { useEyes } from '../lib/motion'
import { LETTERS } from './letters'

/**
 * Dentsis brand, same drawings as dentsis-web components/brand/Brand.tsx.
 * The logo has no face and no yellow. In the faces, yellow is only ever the eyes: never paint teeth yellow.
 */
const TEAL = '#0A6E70'
const INK = '#07393B'
const YELLOW = '#FFB92E'
const MINT = '#7FCFC4'

/** A "D" lying on its back: the mouth. x, y = top left. */
export function mouth(x: number, y: number, w: number, h: number, corner = 4) {
  const r = Math.min(corner, h * 0.35)
  const depth = Math.max(0.1, Math.min(w / 2, h - r))
  const side = y + Math.max(r, h - depth)
  return `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${side}A${w / 2} ${depth} 0 0 1 ${x} ${side}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}z`
}

type EyesProps = { at: [number, number][]; r: number; reach?: number; asleep?: boolean; delay?: number }

function Eyes({ at, r, reach = 3, asleep, delay = 0 }: EyesProps) {
  const ref = useEyes(asleep ? 0 : reach)
  return (
    <g ref={ref} className="eyes">
      {at.map(([x, y]) =>
        asleep ? (
          <path key={x} d={`M${x - r} ${y}q${r} ${r * 1.1} ${r * 2} 0`} fill="none" stroke={YELLOW} strokeWidth={r * 0.55} strokeLinecap="round" />
        ) : (
          <circle key={x} className="blink" style={{ animationDelay: `${delay}s` }} cx={x} cy={y} r={r} fill={YELLOW} />
        ),
      )}
    </g>
  )
}

/** A dental mirror is the d of "dentsis". */
export function Wordmark({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 -73 311.4 75" className={className} aria-hidden="true">
      <g transform="translate(25.4 -24.3)">
        <path fill={onDark ? MINT : INK} d="M23.55 9.52L41.81 -35.69A7.25 7.25 0 0 0 28.37 -41.12L10.11 4.08z" />
        <path fill={onDark ? '#fff' : TEAL} fillRule="evenodd" d="M25.4 0A25.4 25.4 0 1 1 -25.4 0A25.4 25.4 0 1 1 25.4 0zM10.9 0A10.9 10.9 0 1 0 -10.9 0A10.9 10.9 0 1 0 10.9 0z" />
      </g>
      <g transform="translate(57.3 0)" fill={onDark ? '#fff' : INK}>
        {LETTERS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}

/** The mirror d on its own, drawn heavier than in the wordmark. For dark ground unless `onLight`. */
export function Mark({ className, onLight }: { className?: string; onLight?: boolean }) {
  return (
    <svg viewBox="-31 -45.67 78 78" className={className} aria-hidden="true">
      <path fill={onLight ? INK : MINT} d="M28.74 11.61L46.35 -31.96A9 9 0 0 0 29.66 -38.71L12.05 4.87z" />
      <path fill={onLight ? TEAL : '#fff'} fillRule="evenodd" d="M31 0A31 31 0 1 1 -31 0A31 31 0 1 1 31 0zM13 0A13 13 0 1 0 -13 0A13 13 0 1 0 13 0z" />
    </svg>
  )
}

export type FaceName = 'calendar' | 'coin' | 'box' | 'bag' | 'chat' | 'clock' | 'sun'

/** `open` 0–1 is how wide the smile is. */
export function Face({ name, className, onDark, open = 1, asleep, delay }: { name: FaceName; className?: string; onDark?: boolean; open?: number; asleep?: boolean; delay?: number }) {
  const c = onDark ? '#fff' : TEAL
  const m = onDark ? TEAL : '#fff'
  const face = (x: number, y: number, k = 1): ReactNode => (
    <>
      <Eyes at={[[x - 13 * k, y], [x + 13 * k, y]]} r={7.5 * k} asleep={asleep} delay={delay} />
      <path fill={m} d={mouth(x - 20 * k, y + 12 * k, 40 * k, (asleep ? 7 : 6 + 15 * open) * k, asleep ? 3 : 4)} />
    </>
  )
  const shape: Record<FaceName, ReactNode> = {
    calendar: (
      <>
        <rect x="7" y="14" width="82" height="77" rx="20" fill={c} />
        <rect x="24.5" y="6" width="15" height="26" rx="7.5" fill={YELLOW} />
        <rect x="56.5" y="6" width="15" height="26" rx="7.5" fill={YELLOW} />
        <path fill={m} d={mouth(21, 44, 54, 9 + 24 * open, 5)} />
      </>
    ),
    coin: (
      <>
        <circle cx="48" cy="48" r="43" fill={c} />
        <circle cx="48" cy="48" r="35" fill="none" stroke={m} strokeWidth="3.5" />
        {face(48, 42)}
      </>
    ),
    box: (
      <>
        <path fill={c} d="M11 8H85a7 7 0 0 1 7 7v9a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7v-9a7 7 0 0 1 7-7zM10 36H86V78a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12z" />
        {face(48, 49)}
      </>
    ),
    bag: (
      <>
        <path fill={c} fillRule="evenodd" d="M34 13a9 9 0 0 1 9-9h10a9 9 0 0 1 9 9v7h7a16 16 0 0 1 16 16v39a16 16 0 0 1-16 16H27a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16h7zM42 12.5a2.5 2.5 0 0 0 0 7h12a2.5 2.5 0 0 0 0-7z" />
        {face(48, 45, 1.08)}
      </>
    ),
    chat: (
      <>
        <path fill={c} d="M48 7c24 0 42 16 42 38S72 83 48 83c-5 0-10-.7-14.5-2L17 90.5c-2.5 1.3-5-.6-4.5-3.3L15 73C9.5 66 6 56 6 45 6 23 24 7 48 7z" />
        {face(48, 36, 1.1)}
      </>
    ),
    clock: (
      <>
        <path d="M12 22a13 13 0 0 1 19-13zM84 22a13 13 0 0 0-19-13zM22 82l-8 9M74 82l8 9" fill={c} stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="48" cy="52" r="38" fill={c} />
        {face(48, 46, 1.1)}
      </>
    ),
    sun: (
      <>
        <circle cx="48" cy="48" r="44" fill={c} />
        {face(48, 42, 1.3)}
      </>
    ),
  }
  return (
    <svg viewBox="0 0 96 96" className={`overflow-visible ${className ?? ''}`} aria-hidden="true">
      {shape[name]}
    </svg>
  )
}
