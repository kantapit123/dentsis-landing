import type { Copy } from '../content/copy'
import { SectionHead } from '../components/ui'

export default function Faq({ t }: { t: Copy['faq'] }) {
  return (
    <section id="faq" className="bg-white">
      <div className="wrap grid gap-10 py-24 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:py-36">
        <SectionHead title={t.title} />
        <div className="border-t-2 border-ink">
          {t.items.map((it) => (
            <details key={it.q} className="group border-b border-rule">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[21px] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                {it.q}
                <svg viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-teal transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                  <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-[42rem] pb-7 text-[18px] leading-[1.75] text-ink-2">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
