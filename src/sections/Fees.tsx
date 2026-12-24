import { useState } from 'react'
import type { Copy } from '../content/copy'
import { SectionHead } from '../components/ui'
import { baht } from '../components/format'
import { useCount } from '../lib/motion'

const GUARANTEES = [2000, 3000, 4000]

/** A working example of the clinic's own fee rules. */
export default function Fees({ t, sample }: { t: Copy['df']; sample: string }) {
  const [rate, setRate] = useState(40)
  const [withMed, setWithMed] = useState(false)
  const [guarantee, setGuarantee] = useState(3000)

  const base = t.cases.reduce((s, c) => s + c.fee + (withMed ? c.med : 0), 0)
  const fee = Math.round((base * rate) / 100)
  const topUp = Math.max(0, guarantee - fee)
  const payout = fee + topUp
  const shown = useCount(payout)

  const seg = (on: boolean) => `min-h-11 rounded-full px-4 text-[16px] font-semibold transition-colors ${on ? 'bg-teal text-white' : 'hover:bg-teal-wash'}`

  return (
    <section id="df" className="bg-teal-wash">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-36">
        <div className="flex flex-col gap-10">
          <SectionHead title={t.title} lede={t.lede} />
          <div aria-live="polite">
            <p className="text-[18px] font-semibold">{t.payout}</p>
            <p className="num font-display text-[clamp(3.6rem,9vw,7.4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-teal">฿{baht(shown)}</p>
            <p className="num mt-2 text-[18px]">{t.split.replace('{d}', String(rate)).replace('{c}', String(100 - rate))}</p>
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-6 sm:p-9">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[22px] font-semibold">{t.caseTitle}</h3>
            <span className="text-[15px] text-ink-2">{sample}</span>
          </div>
          <ul className="mt-3 text-[17px]">
            {t.cases.map((c) => (
              <li key={c.name} className="flex justify-between gap-4 border-b border-rule py-2.5">
                <span>
                  {c.name}
                  {withMed && c.med > 0 && (
                    <span className="text-ink-2">
                      {' '}
                      + {t.med} {c.med}
                    </span>
                  )}
                </span>
                <span className="num font-semibold">{baht(c.fee + (withMed ? c.med : 0))}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-6">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="rate" className="text-[17px] font-semibold">
                  {t.rate}
                </label>
                <output htmlFor="rate" className="num font-display text-[28px] font-bold text-teal">
                  {rate}%
                </output>
              </div>
              <input id="rate" type="range" min={20} max={65} step={5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="slider mt-2 w-full" style={{ ['--fill' as string]: `${((rate - 20) / 45) * 100}%` }} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span id="base" className="text-[17px] font-semibold">
                {t.base}
              </span>
              <div role="group" aria-labelledby="base" className="flex rounded-full border border-rule p-1">
                <button type="button" className={seg(!withMed)} aria-pressed={!withMed} onClick={() => setWithMed(false)}>
                  {t.baseFee}
                </button>
                <button type="button" className={seg(withMed)} aria-pressed={withMed} onClick={() => setWithMed(true)}>
                  {t.baseTotal}
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span id="guarantee" className="text-[17px] font-semibold">
                {t.guarantee}
              </span>
              <div role="group" aria-labelledby="guarantee" className="flex rounded-full border border-rule p-1">
                {GUARANTEES.map((g) => (
                  <button key={g} type="button" className={`num ${seg(guarantee === g)}`} aria-pressed={guarantee === g} onClick={() => setGuarantee(g)}>
                    {baht(g)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex h-5 gap-1 overflow-hidden rounded-full bg-teal-wash" aria-hidden="true">
            <div className="h-full bg-teal transition-all duration-500" style={{ width: `${(fee / payout) * 100}%` }} />
            {topUp > 0 && <div className="h-full flex-1 bg-teal-soft" />}
          </div>
          <dl className="mt-3 flex justify-between text-[16px]">
            <div>
              <dt className="text-ink-2">{t.total}</dt>
              <dd className="num text-[20px] font-semibold">{baht(fee)}</dd>
            </div>
            <div className="text-right">
              <dt className="text-ink-2">{t.topUp}</dt>
              <dd className="num text-[20px] font-semibold">{topUp ? baht(topUp) : t.reached}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
