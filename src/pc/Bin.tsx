import { Fragment, useState } from 'react'
import type { Copy } from '../content/copy'
import { Mark } from '../brand/Face'
import type { Page } from './Clinic'

type T = Copy['pc']['bin']

export function Sheet({ className = 'h-12 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" className={className} aria-hidden="true">
      <path d="M4 2h22l12 12v30a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#9DB3B2" strokeWidth="1.5" />
      <path d="M26 2v10a2 2 0 0 0 2 2h10" fill="#DCE8E7" stroke="#9DB3B2" strokeWidth="1.5" />
      <path d="M8 21h24v18H8zM8 27h24M8 33h24M16 21v18M24 21v18" fill="none" stroke="#2E8B57" strokeWidth="1.8" />
      <path d="M8 21h24v6H8z" fill="#2E8B57" />
    </svg>
  )
}

/** The easter egg: every spreadsheet the clinic no longer needs. */
export default function Bin({ t, files, setFiles, openPage }: { t: T; files: number[]; setFiles: (f: number[]) => void; openPage: (p: Page | null) => void }) {
  const [pick, setPick] = useState<number | null>(null)
  const [refused, setRefused] = useState(0)

  if (!files.length)
    return (
      <div className="grid h-full place-content-center justify-items-center gap-4 bg-teal p-6 text-center text-white" role="status">
        <Mark className="h-32 w-auto" />
        <p className="font-display text-[24px] font-bold leading-snug">{t.empty}</p>
        <p className="text-[16px] text-[#DDEFEE]">{t.emptyBody}</p>
        <button type="button" onClick={() => openPage('schedule')} className="min-h-11 rounded-xl bg-white px-5 text-[16px] font-semibold text-teal-deep hover:bg-teal-soft">
          {t.open}
        </button>
      </div>
    )

  const file = pick === null ? null : t.files[pick]
  return (
    <div className="flex h-full flex-col bg-white text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-2.5">
        <p className="num text-[15px]">{t.count.replace('{n}', String(files.length))}</p>
        <button type="button" onClick={() => setFiles([])} className="min-h-10 rounded-xl bg-teal px-4 text-[15px] font-semibold text-white hover:bg-teal-deep">
          {t.emptyIt}
        </button>
      </div>
      <ul className="grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-1 overflow-y-auto p-3 sm:grid-cols-3">
        {files.map((i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => {
                setPick(i)
                setRefused(0)
              }}
              aria-pressed={pick === i}
              className={`flex h-full w-full flex-col items-center gap-2 rounded-xl p-3 text-center ${pick === i ? 'bg-teal-wash' : 'hover:bg-teal-wash/60'}`}
            >
              <Sheet />
              <span className="w-full text-[14px] leading-snug [overflow-wrap:anywhere]">{t.files[i].name.split('_').map((part, n) => (
                  <Fragment key={n}>
                    {n > 0 && (
                      <>
                        _<wbr />
                      </>
                    )}
                    {part}
                  </Fragment>
                ))}</span>
            </button>
          </li>
        ))}
      </ul>
      {file && (
        <div className="border-t border-rule bg-teal-wash p-4" aria-live="polite">
          <p className="text-[16px] font-semibold leading-snug">{refused ? t.refuse[Math.min(refused, t.refuse.length) - 1] : file.why}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => openPage(file.page as Page | null)} className="min-h-10 rounded-xl bg-teal px-4 text-[15px] font-semibold text-white hover:bg-teal-deep">
              {file.page ? t.open : t.demo}
            </button>
            <button type="button" onClick={() => setRefused((n) => n + 1)} className="min-h-10 rounded-xl border border-teal/40 bg-white px-4 text-[15px] font-semibold hover:border-teal">
              {t.restore}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
