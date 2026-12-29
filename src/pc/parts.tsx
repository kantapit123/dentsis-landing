import type { ReactNode } from 'react'
import { Icon } from './Icon'

/** Pieces shared by the pages of the sample clinic app. */
export const DOTS = ['bg-[#0ea5e9]', 'bg-[#a855f7]', 'bg-[#22c55e]']
export const chip = (on: boolean) => `min-h-9 whitespace-nowrap rounded-full border px-3.5 text-[14px] font-medium transition-colors ${on ? 'border-teal/40 bg-teal-wash text-teal' : 'border-rule bg-white hover:border-teal/50'}`
export const primary = 'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-teal px-4 text-[15px] font-semibold text-white hover:bg-teal-deep disabled:opacity-40'
export const plain = 'inline-flex min-h-10 items-center justify-center rounded-xl border border-rule bg-white px-4 text-[15px] font-semibold hover:border-teal'

export const card = 'rounded-2xl border border-rule bg-white'
export const input = 'h-11 w-full rounded-xl border border-rule bg-white px-3 text-[16px] font-normal outline-none placeholder:text-ink-2 focus:border-teal'

export function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-10 w-1 rounded-full bg-teal" />
      <div>
        <p className="text-[20px] font-bold leading-tight">{title}</p>
        <p className="num text-[14px] text-ink-2">{sub}</p>
      </div>
    </div>
  )
}

/** A small sheet over the current page of the clinic app. */
export function Sheet({ title, onClose, close, children }: { title: string; onClose: () => void; close: string; children: ReactNode }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center bg-teal-deep/35 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label={title} className="max-h-full w-full max-w-[340px] overflow-y-auto rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[18px] font-bold leading-snug">{title}</p>
          <button type="button" onClick={onClose} aria-label={close} className="-mr-2 -mt-1 grid h-9 w-9 place-items-center rounded-lg hover:bg-teal-wash">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
