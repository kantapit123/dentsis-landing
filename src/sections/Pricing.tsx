import type { Copy } from '../content/copy'
import { Check, SectionHead } from '../components/ui'

export default function Pricing({ t }: { t: Copy['pricing'] }) {
  return (
    <section id="pricing" className="bg-teal-wash">
      <div className="wrap flex flex-col gap-14 py-24 lg:py-36">
        <SectionHead title={t.title} />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.plans.map((p, i) => {
            const hot = i === 1
            return (
              <article key={p.name} className={`flex flex-col rounded-[36px] p-8 lg:p-10 ${hot ? 'bg-teal-deep text-white lg:-my-5 lg:py-14' : 'bg-white'}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[26px] font-bold">{p.name}</h3>
                  {hot && <span className="rounded-full bg-white px-3.5 py-1 text-[15px] font-semibold text-teal-deep">{t.popular}</span>}
                </div>
                <p className={`text-[17px] ${hot ? 'text-teal-soft' : 'text-ink-2'}`}>{p.desc}</p>
                <p className="mt-7 flex min-h-[68px] flex-wrap items-baseline gap-x-2">
                  {p.price ? (
                    <>
                      <span className="num font-display text-[60px] font-bold leading-none tracking-[-0.04em]">{p.price}</span>
                      <span className={`text-[16px] ${hot ? 'text-teal-soft' : 'text-ink-2'}`}>{t.perMonth}</span>
                    </>
                  ) : (
                    <span className="font-display text-[34px] font-bold leading-[1.4]">{t.custom}</span>
                  )}
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 text-[17px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Check className={`mt-1 h-5 w-5 ${hot ? 'text-teal-soft' : 'text-teal'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`btn mt-9 ${hot ? 'bg-white text-teal-deep hover:bg-teal-soft' : 'border-2 border-teal text-teal hover:bg-teal hover:text-white'}`} aria-label={`${t.cta} ${p.name}`}>
                  {t.cta}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
