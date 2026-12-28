import { useEffect, useState } from 'react'
import type { Copy } from '../content/copy'
import { Wordmark } from '../brand/Logo'
import { Billboard, ClinicFront, Street } from '../brand/Street'
import { Icon, type IconName } from '../pc/Icon'

/** doctor, first half hour, half hours, patient, treatment, and the beat on which it is confirmed (0 = from the start, -1 = already here) */
const BOOKINGS = [
  [0, 0, 2, 0, 0, -1],
  [0, 3, 3, 1, 1, 0],
  [1, 0, 3, 3, 2, -1],
  [1, 4, 2, 5, 3, 1],
  [2, 1, 2, 6, 6, 0],
  [2, 3, 3, 4, 5, 2],
] as const
const BEATS = 4
const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']

/** The day's schedule on the billboard. Sizes are in `u`, a share of the board's width, so it reads the same at any size. */
function Board({ t, sample, beat }: { t: Copy['pc']['app']; sample: string; beat: number }) {
  return (
    <div className="board overflow-hidden rounded-[5px] bg-white text-ink" role="img" aria-label={`${t.pages.schedule} (${sample})`}>
      <div className="flex items-center justify-between border-b border-rule px-[calc(var(--u)*3)] py-[calc(var(--u)*1.7)]">
        <span className="flex items-center gap-[calc(var(--u)*2.4)]">
          <Wordmark className="h-[calc(var(--u)*4)] w-auto" />
          <span className="text-[calc(var(--u)*2.9)] font-semibold leading-none">{t.pages.schedule}</span>
        </span>
        <span className="rounded-full bg-teal-wash px-[calc(var(--u)*1.8)] py-[calc(var(--u)*.9)] text-[calc(var(--u)*2.2)] leading-none text-ink-2">{sample}</span>
      </div>
      <div className="grid flex-1 grid-cols-[calc(var(--u)*10)_1fr_1fr_1fr] gap-x-[calc(var(--u)*1.2)] px-[calc(var(--u)*2.4)] pt-[calc(var(--u)*1.8)] max-sm:grid-cols-[calc(var(--u)*10)_1fr_1fr]">
        <div />
        {t.doctors.map((d, i) => (
          <p key={d} className={`pb-[calc(var(--u)*1.4)] text-center text-[calc(var(--u)*2.5)] font-semibold leading-none ${i === 2 ? 'max-sm:hidden' : ''}`}>
            {d}
          </p>
        ))}
        <div className="num">
          {TIMES.map((x) => (
            <p key={x} className="h-[calc(var(--u)*7.4)] text-[calc(var(--u)*2.2)] leading-none text-ink-2">
              {x}
            </p>
          ))}
        </div>
        {t.doctors.map((d, col) => (
          <div key={d} className={`relative rounded-t-[calc(var(--u)*1.2)] bg-teal-wash ${col === 2 ? 'max-sm:hidden' : ''}`}>
            {BOOKINGS.filter((b) => b[0] === col).map(([, at, len, who, what, on]) => {
              const wait = beat < on
              return (
                <div
                  key={who}
                  className={`absolute inset-x-[calc(var(--u)*.6)] overflow-hidden rounded-[calc(var(--u)*1)] px-[calc(var(--u)*1.4)] py-[calc(var(--u)*1.2)] leading-[1.3] transition-colors duration-700 ${on < 0 ? 'bg-teal text-white' : wait ? 'bg-white shadow-[inset_0_0_0_1.5px_#9FBFBD]' : 'bg-teal-soft'}`}
                  style={{ top: `calc(var(--u) * ${at * 7.4 + 0.6})`, height: `calc(var(--u) * ${len * 7.4 - 1})` }}
                >
                  <p className="truncate text-[calc(var(--u)*2.5)] font-semibold">{t.patients[who]}</p>
                  <p className="truncate text-[calc(var(--u)*2.1)] opacity-85">{t.treatments[what]}</p>
                  <p className="truncate text-[calc(var(--u)*2.1)] font-semibold opacity-90">{on < 0 ? t.status.in : wait ? t.status.wait : t.status.ok}</p>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Hero({ t, app, sample }: { t: Copy['hero']; app: Copy['pc']['app']; sample: string }) {
  const [beat, setBeat] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setBeat((b) => (b + 1) % BEATS), 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="dawn relative flex min-h-[100svh] flex-col overflow-hidden text-ink">
      <div className="absolute inset-x-0 bottom-0 h-[clamp(210px,34svh,330px)]">
        <div className="sunrise" />
        <Street mood="dawn" />
      </div>
      <div className="wrap relative grid flex-1 gap-y-9 pt-[88px] lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-x-12">
        <div className="lg:pt-[clamp(0px,calc(18svh-100px),84px)]">
          <h1 className="font-display text-[min(11.4vw,4.4rem)] font-bold leading-[1.18] tracking-[-0.02em] lg:text-[min(5.5vw,5.1rem,11.5svh)]">
            <span className="block">{t.title[0]}</span>
            <span className="block">{t.title[1]}</span>
          </h1>
          <p className="mt-4 max-w-[33rem] text-[clamp(1.08rem,1.4vw,1.25rem)] leading-[1.7]">
            {t.lede.map((line) => (
              <span key={line} className="sm:block">
                {line}{' '}
              </span>
            ))}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3">
            <a href="#contact" className="btn bg-teal text-white hover:bg-teal-deep max-sm:!h-12 max-sm:!px-[18px] max-sm:!text-[16px]">
              {t.primary}
            </a>
            <a href="#day" className="btn border-2 border-ink hover:bg-ink hover:text-white max-sm:!h-12 max-sm:!px-[18px] max-sm:!text-[16px]">
              {t.secondary}
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center self-end">
          <Billboard mood="dawn" className="w-full max-w-[min(660px,78svh)] max-lg:max-w-[560px]">
            <Board t={app} sample={sample} beat={beat} />
          </Billboard>
          <ClinicFront mood="dawn" sign={t.sign} className="block h-auto w-[min(76%,300px)] lg:w-[min(76%,40svh)]" />
        </div>
      </div>
    </section>
  )
}

const FACT_ICONS: IconName[] = ['message', 'lock', 'download']

/** Three plain facts, right under the promise. */
export function Facts({ t }: { t: Copy['facts'] }) {
  return (
    <section className="relative z-10 border-t-[14px] border-[#3E5053] bg-teal-deep text-white">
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
