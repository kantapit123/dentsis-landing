import type { ReactNode } from 'react'
import { LETTERS } from './letters'

/**
 * Dentsis brand, same drawings as dentsis-web components/brand/Brand.tsx.
 * No face and no yellow in the logo.
 */
const TEAL = '#0A6E70'
const INK = '#07393B'
const MINT = '#7FCFC4'

/** A dental mirror is the d of "dentsis". `children` (a 100 × 100 drawing) shows in the mirror; `moonlit` fades the letters down. */
export function Wordmark({ className, onDark, moonlit, children }: { className?: string; onDark?: boolean; moonlit?: boolean; children?: ReactNode }) {
  const light = moonlit ? 'url(#moonlight)' : '#fff'
  return (
    <svg viewBox="0 -73 311.4 75" className={className} aria-hidden="true">
      {moonlit && (
        <linearGradient id="moonlight" gradientUnits="userSpaceOnUse" x1="0" y1="-70" x2="90" y2="60">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#4F8C8B" />
        </linearGradient>
      )}
      {children && (
        <svg x="15.4" y="-34.3" width="20" height="20" viewBox="0 0 100 100">
          {children}
        </svg>
      )}
      <g transform="translate(25.4 -24.3)">
        <path fill={onDark ? MINT : INK} d="M23.55 9.52L41.81 -35.69A7.25 7.25 0 0 0 28.37 -41.12L10.11 4.08z" />
        <path fill={onDark ? '#fff' : TEAL} fillRule="evenodd" d="M25.4 0A25.4 25.4 0 1 1 -25.4 0A25.4 25.4 0 1 1 25.4 0zM10.9 0A10.9 10.9 0 1 0 -10.9 0A10.9 10.9 0 1 0 10.9 0z" />
      </g>
      <g transform="translate(57.3 0)" fill={onDark ? light : INK}>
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
