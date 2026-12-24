import type { Copy } from '../content/copy'
import { Face, Wordmark, type FaceName } from '../brand/Face'

export default function Hero({ t }: { t: Copy['hero'] }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-teal pt-20 text-white">
      <div className="wrap flex flex-1 flex-col justify-center gap-6 pb-7">
        <h1 className="font-display text-[min(14.2vw,4.6rem)] sm:text-[min(8.6vw,12.4svh)] font-bold leading-[1.16] tracking-[-0.02em]">
          <span className="block">{t.title[0]}</span>
          <span className="block">{t.title[1]}</span>
        </h1>
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <p className="max-w-[34rem] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.7] text-[#DDEFEE]">{t.lede}</p>
          <div className="flex flex-wrap gap-3">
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
        <Wordmark onDark play className="hero-mark block w-full" />
      </div>
    </section>
  )
}

const FACES: FaceName[] = ['calendar', 'coin', 'box', 'bag', 'chat', 'clock']

/** The family walks past. Decorative: the same words are in the sections below. */
export function Parade({ t }: { t: string[] }) {
  return (
    <div className="overflow-hidden bg-teal-deep py-7 text-white" aria-hidden="true">
      <div className="parade flex w-max">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="flex shrink-0">
            {FACES.map((f, i) => (
              <div key={f} className="flex items-center gap-4 pr-14">
                <span className="walk block" style={{ animationDelay: `${i * -0.17}s` }}>
                  <Face name={f} onDark className="h-14 w-14 sm:h-[72px] sm:w-[72px]" delay={i * 0.7} />
                </span>
                <span className="whitespace-nowrap font-display text-[24px] font-semibold sm:text-[32px]">{t[i]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
