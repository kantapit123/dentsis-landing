import { useEffect, useState } from 'react'
import type { Copy } from '../content/copy'
import Mirror from '../brand/Mirror'
import { baht } from '../components/format'
import { Check } from '../components/ui'
import { Icon, type IconName } from '../pc/Icon'

/** col, first row, rows, patient, treatment, and the beat on which the booking is confirmed (0 = from the start) */
const BOOKINGS = [
  [0, 0, 2, 0, 0, 0],
  [0, 3, 3, 1, 1, 0],
  [1, 0.5, 2, 3, 2, 0],
  [1, 3, 2, 5, 3, 1],
  [1, 5.5, 2, 7, 0, 3],
  [2, 0, 1.5, 6, 6, 0],
  [2, 2, 3, 4, 5, 2],
] as const
const BEATS = 5

/** Today's appointments as seen in the mirror: one booking after another gets confirmed. */
function Board({ t, beat }: { t: Copy['pc']['app']; beat: number }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-white to-teal-wash text-ink">
      <p className="absolute inset-x-0 top-[7cqw] text-center font-display text-[4.4cqw] font-bold leading-none">{t.pages.schedule}</p>
      {t.doctors.map((d, col) => (
        <div key={d} className="absolute bottom-0 top-[15.5cqw] w-[34cqw]" style={{ left: `${-4.5 + col * 37}cqw` }}>
          <p className="text-center text-[3.4cqw] font-semibold leading-none text-ink-2">{d}</p>
          <div className="absolute inset-x-0 bottom-0 top-[6.5cqw] rounded-t-[2.4cqw] bg-white shadow-[inset_0_0_0_.25cqw_#D8E2E1]">
            {BOOKINGS.filter((b) => b[0] === col).map(([, at, len, who, what, on]) => {
              const wait = beat < on
              const here = !wait && on === 0 && at < 1
              return (
                <div
                  key={who}
                  className={`absolute inset-x-[1cqw] rounded-[1.8cqw] p-[1.6cqw] leading-tight transition-colors duration-700 ${wait ? 'bg-white shadow-[inset_0_0_0_.35cqw_#9FBFBD]' : here ? 'bg-teal text-white' : 'bg-teal-soft'}`}
                  style={{ top: `${1 + at * 9.6}cqw`, height: `${len * 9.6 - 1}cqw` }}
                >
                  <p className="truncate text-[3.3cqw] font-semibold">{t.patients[who]}</p>
                  <p className="truncate text-[2.8cqw] opacity-85">{t.treatments[what]}</p>
                  {len >= 2 && <p className="mt-[.6cqw] truncate text-[2.6cqw] font-semibold opacity-85">{wait ? t.status.wait : here ? t.status.in : t.status.ok}</p>}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Hero({ t, app, close, sample }: { t: Copy['hero']; app: Copy['pc']['app']; close: Copy['day']['close']; sample: string }) {
  const [beat, setBeat] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setBeat((b) => (b + 1) % BEATS), 2600)
    return () => clearInterval(id)
  }, [])
  // The latest booking to be confirmed; before the first beat, one that already was
  const newest = BOOKINGS.filter((b) => b[5] > 0 && b[5] <= beat).sort((a, b) => b[5] - a[5])[0] ?? BOOKINGS[1]

  return (
    <section id="top" className="dawn relative overflow-hidden text-white">
      <div className="wrap grid min-h-[100svh] content-start gap-y-10 pt-24 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:content-center lg:items-center lg:gap-x-10 lg:pb-12">
        <div className="relative z-10">
          <h1 className="font-display text-[min(11.6vw,4.6rem)] font-bold leading-[1.18] tracking-[-0.02em] lg:text-[min(5.4vw,5rem)]">
            <span className="block">{t.title[0]}</span>
            <span className="block">{t.title[1]}</span>
          </h1>
          <p className="mt-5 max-w-[32rem] text-[clamp(1.1rem,1.45vw,1.3rem)] leading-[1.7] text-[#DDEFEE]">{t.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn bg-white text-teal-deep hover:bg-teal-soft">
              {t.primary}
            </a>
            <a href="#day" className="btn border-2 border-white/45 text-white hover:border-white">
              {t.secondary}
            </a>
          </div>
        </div>
        <div className="relative mx-auto -mb-[34vw] w-[min(88vw,460px)] sm:-mb-40 lg:mb-0 lg:ml-0 lg:w-[min(41vw,68svh,600px)]">
          <Mirror label={sample}>
            <Board t={app} beat={beat} />
          </Mirror>
          <div className="chip-float left-[-4%] top-[14%] lg:left-[-9%] lg:top-[16%]" aria-hidden="true">
            <span className="block text-[13px] leading-tight text-ink-2">{close.title}</span>
            <span className="num block font-display text-[22px] font-bold leading-tight">฿{baht(close.total)}</span>
          </div>
          <div className="chip-float bottom-[17%] left-[-7%] !hidden items-center gap-2.5 lg:!flex" aria-hidden="true">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-teal text-white">
              <Check />
            </span>
            <span key={newest[3]} className="answer">
              <span className="block text-[13px] leading-tight text-ink-2">{app.status.ok}</span>
              <span className="block text-[16px] font-semibold leading-tight">{app.patients[newest[3]]}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

const FACT_ICONS: IconName[] = ['message', 'lock', 'download']

/** Three plain facts, right under the promise. */
export function Facts({ t }: { t: Copy['facts'] }) {
  return (
    <section className="relative z-10 bg-teal-deep text-white">
      <ul className="wrap grid gap-x-12 gap-y-9 py-14 md:grid-cols-3 lg:py-20">
        {t.map((f, i) => (
          <li key={f.title} className="flex gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-[#7FCFC4]">
              <Icon name={FACT_ICONS[i]} className="h-6 w-6" />
            </span>
            <div>
              <h2 className="font-display text-[22px] font-semibold leading-snug">{f.title}</h2>
              <p className="mt-1.5 text-[17px] leading-[1.65] text-teal-soft">{f.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
