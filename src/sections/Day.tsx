import { useRef, useState, type ReactNode } from 'react'
import type { Copy } from '../content/copy'
import { Face, type FaceName } from '../brand/Face'
import { baht } from '../components/format'
import { useCount, useScrollProgress } from '../lib/motion'
import { Check } from '../components/ui'

type T = Copy['day']

const SKY = [
  'linear-gradient(#F7D9CC, #FBEFE8)',
  'linear-gradient(#BFE3EA, #EAF6F5)',
  'linear-gradient(#8FD0DC, #DDF1F0)',
  'linear-gradient(#6DBFC9, #D3ECE9)',
  'linear-gradient(#1D4C63, #E08E73)',
  'linear-gradient(#042426, #0B4A4D)',
]
const FACES: FaceName[] = ['clock', 'calendar', 'box', 'coin', 'bag', 'chat']
const DARK_FROM = 4 // evening and night use white text

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const clock = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(Math.floor(min % 60)).padStart(2, '0')}`

const card = 'w-full rounded-[28px] bg-white p-5 text-ink shadow-[0_30px_70px_-30px_rgba(4,36,38,.55)] sm:p-6'

function ClockIn({ t }: { t: T['clockin'] }) {
  return (
    <div className={card}>
      <p className="font-display text-[19px] font-semibold">{t.name}</p>
      <p className="mt-4 w-fit max-w-[88%] rounded-[20px] rounded-tl-md bg-teal-wash px-4 py-3 text-[17px] leading-snug">{t.msg}</p>
      <p className="mt-5 rounded-full bg-[#06A84A] py-3.5 text-center text-[18px] font-semibold text-white">{t.button}</p>
      <p className="mt-4 flex items-center justify-center gap-2 text-[17px] font-semibold text-teal">
        <Check />
        {t.done}
      </p>
    </div>
  )
}

const TONE: Record<string, string> = { in: 'bg-teal text-white', ok: 'bg-teal-soft', wait: 'border-2 border-dashed border-teal/50 bg-white' }

function Board({ t }: { t: T['board'] }) {
  const ROW = 42
  return (
    <div className={card}>
      <div className="grid grid-cols-3 gap-2">
        {t.doctors.map((d, col) => (
          <div key={d}>
            <p className="pb-2 font-display text-[16px] font-semibold">{d}</p>
            <div className="relative rounded-xl bg-teal-wash" style={{ height: ROW * 6 }}>
              {t.items
                .filter((a) => a.doc === col)
                .map((a) => (
                  <div key={a.who} className={`absolute inset-x-1 overflow-hidden rounded-[10px] px-2 py-1 leading-tight ${TONE[a.tone]}`} style={{ top: a.at * ROW + 2, height: a.len * ROW - 4 }}>
                    <p className="truncate text-[14px] font-semibold">{a.who}</p>
                    {a.len > 1 && <p className="truncate text-[13px] opacity-85">{a.what}</p>}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] short:hidden">
        {(['in', 'ok', 'wait'] as const).map((k) => (
          <span key={k} className="flex items-center gap-2">
            <span className={`h-3.5 w-3.5 rounded ${TONE[k]}`} />
            {t.legend[k]}
          </span>
        ))}
      </div>
    </div>
  )
}

function Room({ t }: { t: T['room'] }) {
  return (
    <div className={card}>
      <p className="font-display text-[21px] font-semibold">{t.name}</p>
      <ul className="mt-4 flex flex-col gap-5">
        {t.items.map((it) => (
          <li key={it.name}>
            <div className="flex items-baseline justify-between gap-3 text-[17px]">
              <span className="font-medium">{it.name}</span>
              <span className={`text-[15px] ${it.level < 25 ? 'font-semibold text-[#B3401F]' : 'text-ink-2'}`}>{it.state}</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-teal-wash">
              <div className={`h-full rounded-full ${it.level < 25 ? 'bg-[#D9603B]' : 'bg-teal'}`} style={{ width: `${it.level}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Fee({ t }: { t: T['fee'] }) {
  return (
    <div className={card}>
      <p className="text-[17px] font-medium text-ink-2">{t.what}</p>
      <div className="mt-2 flex items-baseline justify-between gap-3">
        <span className="font-display text-[19px] font-semibold">{t.fee}</span>
        <span className="num font-display text-[38px] font-bold leading-tight sm:text-[44px]">฿3,500</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-1.5">
        {[t.df, t.clinic].map((label, i) => (
          <div key={label} className={`rounded-2xl p-4 ${i ? 'bg-teal-soft' : 'bg-teal text-white'}`}>
            <p className="text-[15px]">{label}</p>
            <p className="num font-display text-[27px] font-bold">฿1,750</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Close({ t, live }: { t: T['close']; live: boolean }) {
  const total = useCount(live ? t.total : 0, 900)
  return (
    <div className={card}>
      <p className="font-display text-[19px] font-semibold">{t.title}</p>
      <p className="num font-display text-[52px] font-bold leading-[1.15] tracking-tight sm:text-[66px]">฿{baht(total)}</p>
      <dl className="mt-4 text-[17px]">
        {t.rows.map(([k, v]) => (
          <div key={k} className="flex justify-between border-t border-rule py-3">
            <dt>{k}</dt>
            <dd className="num font-semibold">฿{baht(v)}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-rule pt-3 text-[16px] text-ink-2">{t.foot}</p>
    </div>
  )
}

function Night({ t }: { t: T['night'] }) {
  return (
    <div className={card}>
      <p className="font-display text-[19px] font-semibold">{t.name}</p>
      <div className="mt-4 rounded-[20px] rounded-tl-md bg-teal-wash p-4 text-[17px]">
        <p className="font-semibold">{t.title}</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          {t.rows.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-3 border-t border-teal/20 pt-3 font-semibold text-teal">{t.foot}</p>
      </div>
    </div>
  )
}

export type Tone = 'light' | 'dark' | null

/** `onTone` tells the header which text colour the sky needs; null when the sky is not behind it. */
export default function Day({ t, sample, onTone }: { t: T; sample: string; onTone: (tone: Tone) => void }) {
  const section = useRef<HTMLElement>(null)
  const time = useRef<HTMLSpanElement>(null)
  const sun = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const n = t.steps.length
  const dark = step >= DARK_FROM

  // Each step holds its time, then the clock runs to the next one.
  useScrollProgress(section, (p) => {
    const at = Math.min(n - 0.001, p * n)
    const i = Math.floor(at)
    const run = i < n - 1 ? Math.max(0, (at - i - 0.62) / 0.38) : 0
    const from = minutes(t.steps[i].time)
    const to = minutes(t.steps[Math.min(n - 1, i + 1)].time)
    if (time.current) time.current.textContent = clock(from + (to - from) * run)
    if (sun.current) {
      // Rises beside the clock, then drifts across the open sky above the cards
      const rise = Math.pow(1 - Math.min(1, p / 0.22), 2)
      const wide = window.innerWidth >= 1024
      sun.current.style.transform = `translate(${(wide ? 44 + p * 25 : 62 + p * 13).toFixed(2)}vw, ${(wide ? 9 + rise * 24 : 10 + rise * 4).toFixed(2)}svh)`
    }
    setStep(i)
    onTone(p <= 0 || p >= 1 ? null : i >= DARK_FROM ? 'dark' : 'light')
  })

  const panels: ReactNode[] = [
    <ClockIn t={t.clockin} />,
    <Board t={t.board} />,
    <Room t={t.room} />,
    <Fee t={t.fee} />,
    <Close t={t.close} live={step === 4} />,
    <Night t={t.night} />,
  ]
  const jump = (i: number) => {
    const el = section.current
    if (el) window.scrollTo({ top: el.offsetTop + ((i + 0.3) / n) * (el.offsetHeight - window.innerHeight) })
  }

  return (
    <section id="day" ref={section} className="relative" style={{ height: `${n * 85 + 100}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {SKY.map((bg, i) => (
          <div key={bg} className="absolute inset-0 transition-opacity duration-1000" style={{ backgroundImage: bg, opacity: i <= step ? 1 : 0 }} />
        ))}
        <div className={`stars absolute inset-0 transition-opacity duration-1000 ${step === n - 1 ? 'opacity-100' : 'opacity-0'}`} />
        <div ref={sun} className="absolute left-0 top-0 h-[84px] w-[84px] short:h-[64px] short:w-[64px] will-change-transform lg:h-[132px] lg:w-[132px]" style={{ transform: 'translate(62vw, 14svh)' }}>
          <Face name="sun" onDark asleep={step === n - 1} className="h-full w-full" />
        </div>

        <div className={`wrap relative flex h-full flex-col pt-20 short:!pt-[68px] transition-colors duration-700 sm:pt-24 ${dark ? 'text-white' : 'text-ink'}`}>
          <h2 className="short:sr-only font-display text-[19px] font-semibold sm:text-[22px]">{t.title}</h2>
          <div className="grid min-h-0 flex-1 content-start gap-x-16 gap-y-4 short:gap-y-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:content-center">
            <div>
              <p className="num font-display text-[clamp(4.6rem,14vw,12.5rem)] font-bold leading-[1] tracking-[-0.02em]" aria-hidden="true">
                <span ref={time}>{t.steps[0].time}</span>
              </p>
              <ol className="relative mt-2 h-[172px] sm:mt-5 sm:h-[180px] short:!mt-1 short:!h-[158px] tiny:!h-[112px]">
                {t.steps.map((s, i) => (
                  <li key={s.time} className={`absolute inset-x-0 top-0 max-w-[36rem] transition-all duration-500 ${i === step ? 'opacity-100' : i < step ? '-translate-y-6 opacity-0' : 'translate-y-6 opacity-0'}`}>
                    <p className={`text-[16px] font-semibold ${dark ? 'text-teal-soft' : 'text-teal'}`}>
                      <span className="sr-only">{s.time} </span>
                      {s.role}
                    </p>
                    <h3 className="mt-1 font-display text-[clamp(1.45rem,2.9vw,2.5rem)] font-bold leading-[1.3]">{s.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.65] sm:text-[18px] short:!mt-1 short:!leading-[1.5] tiny:sr-only">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative mx-auto h-[330px] w-full max-w-[440px] lg:h-[460px]" role="group" aria-label={sample}>
              {panels.map((panel, i) => (
                <div
                  key={i}
                  className={`absolute inset-x-0 top-[46px] transition-all duration-700 ease-[cubic-bezier(.2,.9,.25,1)] lg:top-[84px] ${i === step ? 'opacity-100' : `pointer-events-none opacity-0 ${i < step ? '-translate-y-24 -rotate-6' : 'translate-y-32 rotate-6'}`}`}
                >
                  <span className={`absolute -top-[60px] right-6 block h-[68px] w-[68px] short:!-top-[42px] short:right-16 short:!h-[50px] short:!w-[50px] transition-transform delay-200 duration-500 lg:-top-[102px] lg:h-[112px] lg:w-[112px] ${i === step ? '' : 'translate-y-20'}`}>
                    <Face name={FACES[i]} onDark={i >= DARK_FROM} className="h-full w-full" />
                  </span>
                  <div className="relative max-lg:origin-top max-lg:scale-[.86] short:!scale-[.76] tiny:!scale-[.6]">{panel}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-1.5 pb-[max(20px,env(safe-area-inset-bottom))]">
            {t.steps.map((s, i) => (
              <button key={s.time} type="button" onClick={() => jump(i)} aria-label={`${s.time} ${s.title}`} aria-current={i === step ? 'step' : undefined} className="group flex-1 pt-3 text-left">
                <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? 'bg-current' : 'bg-current opacity-25 group-hover:opacity-60'}`} />
                <span className={`num mt-2 block text-[14px] font-semibold sm:text-[16px] ${i === step ? '' : 'opacity-70'}`}>{s.time}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
