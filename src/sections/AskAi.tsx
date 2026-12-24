import { useEffect, useState } from 'react'
import type { Copy } from '../content/copy'
import { Face } from '../brand/Face'
import { Check, SectionHead } from '../components/ui'
import { useSeen } from '../lib/motion'

/** Example questions for the read-only AI (MCP) connection. Each one matches a tool that exists. */
export default function AskAi({ t }: { t: Copy['ai'] }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  const [pick, setPick] = useState(0)
  const [ready, setReady] = useState(true)
  const { a, q, rows } = t.qa[pick]

  useEffect(() => {
    if (!seen) return
    setReady(false)
    const id = setTimeout(() => setReady(true), 850)
    return () => clearTimeout(id)
  }, [pick, seen])

  return (
    <section id="ai" className="overflow-hidden bg-teal-deep text-white">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20 lg:py-36">
        <div className="flex flex-col gap-9">
          <SectionHead title={t.title} lede={t.lede} dark />
          <ul className="flex flex-col gap-3 text-[18px]">
            {t.guards.map((g) => (
              <li key={g} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 text-teal-soft" />
                {g}
              </li>
            ))}
          </ul>
        </div>

        <div ref={ref}>
          <div className="flex flex-col gap-2.5">
            {t.qa.map((x, i) => (
              <button
                key={x.q}
                type="button"
                onClick={() => setPick(i)}
                aria-pressed={i === pick}
                className={`min-h-[56px] self-end rounded-[28px] rounded-br-md px-6 py-3 text-left text-[18px] font-semibold transition-all duration-300 ${i === pick ? 'bg-white text-ink' : 'mr-3 border-2 border-white/30 text-white hover:border-white'}`}
              >
                {x.q}
              </button>
            ))}
          </div>
          <div className="mt-6 flex items-end gap-4">
            <Face name="chat" onDark open={ready ? 1 : 0.15} className={`h-20 w-20 shrink-0 sm:h-28 sm:w-28 ${ready ? '' : 'thinking'}`} />
            <div className="min-h-[248px] flex-1 rounded-[28px] rounded-bl-md bg-teal p-6 sm:p-7" aria-live="polite">
              {ready ? (
                <div key={q} className="answer">
                  <p className="text-[20px] font-semibold leading-snug">{a}</p>
                  <dl className="mt-4 text-[18px]">
                    {rows.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-t border-white/20 py-2.5">
                        <dt className="num">{k}</dt>
                        <dd className="num font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : (
                <span className="flex gap-2 pt-2" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="dot h-3 w-3 rounded-full bg-white" style={{ animationDelay: `${i * 0.14}s` }} />
                  ))}
                </span>
              )}
            </div>
          </div>
          <p className="mt-4 text-right text-[15px] text-teal-soft">{t.note}</p>
        </div>
      </div>
    </section>
  )
}
