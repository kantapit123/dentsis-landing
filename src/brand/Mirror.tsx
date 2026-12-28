import type { ReactNode } from 'react'
import { useDrift } from '../lib/motion'

/**
 * The dental mirror of the logo, large enough to look into. `children` is what it reflects:
 * size it in cqw, where 100cqw is the width of the glass.
 */
export default function Mirror({ children, className = '', label }: { children: ReactNode; className?: string; label?: string }) {
  const ref = useDrift<HTMLDivElement>()
  return (
    <div ref={ref} className={`mirror ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <div className="mirror-handle" />
      <div className="mirror-rim" />
      <div className="mirror-glass">
        <div className="mirror-image">{children}</div>
        <div className="mirror-shine" />
      </div>
    </div>
  )
}
