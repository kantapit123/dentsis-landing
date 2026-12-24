import { useState } from 'react'
import type { Copy } from '../content/copy'
import { SectionHead } from '../components/ui'

const SHOTS = ['appointments', 'monthly', 'stock'] as const

/** Real screens of the app, taken from a demo clinic. Phones get the phone version of each screen. */
export default function Screens({ t }: { t: Copy['screens'] }) {
  const [pick, setPick] = useState(0)
  return (
    <section id="screens" className="bg-white">
      <div className="wrap flex flex-col gap-10 py-24 lg:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead title={t.title} lede={t.lede} />
          <div role="group" aria-label={t.title} className="flex w-fit rounded-full border border-rule p-1">
            {t.tabs.map((tab, i) => (
              <button key={tab.name} type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className={`min-h-11 whitespace-nowrap rounded-full px-4 text-[16px] font-semibold transition-colors sm:px-6 ${i === pick ? 'bg-teal text-white' : 'hover:bg-teal-wash'}`}>
                {tab.name}
              </button>
            ))}
          </div>
        </div>
        <figure>
          <div className="grid">
            {SHOTS.map((s, i) => (
              <picture key={s} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === pick ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={i !== pick}>
                <source media="(max-width: 639px)" srcSet={`/screens/${s}-phone.webp`} width={780} height={1400} />
                <img src={`/screens/${s}.webp`} alt={t.tabs[i].alt} width={2160} height={1290} loading="lazy" className="h-auto w-full rounded-[20px] border border-rule shadow-[0_40px_80px_-50px_rgba(4,36,38,.5)] max-sm:mx-auto max-sm:max-w-[330px]" />
              </picture>
            ))}
          </div>
          <figcaption className="mt-5 text-[17px] text-ink-2">
            {t.tabs[pick].caption} <span className="whitespace-nowrap">({t.note})</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
