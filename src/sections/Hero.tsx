import type { Copy } from '../content/copy'
import { Wordmark } from '../brand/Face'

export default function Hero({ t }: { t: Copy['hero'] }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-teal pt-20 text-white">
      <div className="wrap flex flex-1 flex-col justify-center gap-6 pb-7">
        <h1 className="font-display text-[min(11.6vw,4.6rem)] sm:text-[min(8.6vw,12.4svh)] font-bold leading-[1.16] tracking-[-0.02em]">
          <span className="block">{t.title[0]}</span>
          <span className="block">{t.title[1]}</span>
        </h1>
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <p className="max-w-[34rem] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.7] text-[#DDEFEE]">{t.lede}</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#contact" className="btn bg-white text-teal-deep hover:bg-teal-soft">
              {t.primary}
            </a>
            <a href="#day" className="btn border-2 border-white/45 text-white hover:border-white">
              {t.secondary}
            </a>
          </div>
        </div>
      </div>
      <div className="px-[max(12px,2.2vw)]">
        <Wordmark onDark volunteer className="hero-mark block w-full" />
      </div>
    </section>
  )
}

/** Three plain facts, right under the promise. */
export function Facts({ t }: { t: Copy['facts'] }) {
  return (
    <section className="bg-teal-deep text-white">
      <ul className="wrap grid gap-x-12 gap-y-8 py-12 md:grid-cols-3 lg:py-16">
        {t.map((f) => (
          <li key={f.title} className="border-t border-white/25 pt-5">
            <h2 className="font-display text-[22px] font-semibold leading-snug">{f.title}</h2>
            <p className="mt-1.5 text-[17px] leading-[1.65] text-teal-soft">{f.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
