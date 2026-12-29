import type { Copy } from '../content/copy'
import { Icon, type IconName } from '../pc/Icon'
import { Check, SectionHead } from '../components/ui'

/** A wall clock at 08:40, the start of the shift. */
function Clock({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <circle cx="100" cy="100" r="94" strokeWidth="5" opacity=".9" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={i % 3 ? 'M100 18v7' : 'M100 18v14'} strokeWidth={i % 3 ? 3 : 5} opacity={i % 3 ? 0.5 : 0.9} transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <path d="M100 100V58" strokeWidth="8" transform="rotate(260 100 100)" />
      <path d="M100 100V36" strokeWidth="5" className="text-[#7FCFC4]" transform="rotate(240 100 100)" />
      <circle cx="100" cy="100" r="6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function More({ t }: { t: Copy['more'] }) {
  return (
    <section id="more" className="bg-white">
      <div className="wrap flex flex-col gap-14 py-24 lg:py-36">
        <SectionHead title={t.title} />
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <article className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-[36px] bg-teal-ground p-8 text-white lg:row-span-2 lg:p-10">
            <div>
              <h3 className="font-display text-[clamp(1.9rem,3vw,2.7rem)] font-bold leading-[1.25]">{t.line.title}</h3>
              <p className="mt-3 text-[18px] leading-[1.65] text-[#DDEFEE]">{t.line.body}</p>
              <ul className="mt-7 flex flex-col gap-3 text-[18px] font-medium">
                {t.line.items.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 text-teal-soft" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <Clock className="-mb-24 -mr-10 h-64 w-64 self-end lg:-mb-28" />
          </article>
          {t.cards.map((c, i) => (
            <article key={c.title} className={`flex min-h-[250px] flex-col justify-between gap-8 rounded-[36px] p-8 ${i === 0 || i === 3 ? 'bg-teal-wash' : 'bg-teal-soft'}`}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal">
                <Icon name={c.icon as IconName} className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-[23px] font-bold leading-[1.35]">{c.title}</h3>
                <p className="mt-2 text-[17px] leading-[1.65]">{c.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
