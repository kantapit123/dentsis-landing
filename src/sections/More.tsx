import type { Copy } from '../content/copy'
import { Face, type FaceName } from '../brand/Face'
import { Check, SectionHead } from '../components/ui'

export default function More({ t }: { t: Copy['more'] }) {
  return (
    <section id="more" className="bg-white">
      <div className="wrap flex flex-col gap-14 py-24 lg:py-36">
        <SectionHead title={t.title} />
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <article className="card-face relative flex flex-col justify-between gap-10 overflow-hidden rounded-[36px] bg-teal p-8 text-white lg:row-span-2 lg:p-10">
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
            <Face name="clock" onDark className="jump -mb-20 -mr-6 h-56 w-56 self-end lg:-mb-24" />
          </article>
          {t.cards.map((c, i) => (
            <article key={c.title} className={`card-face flex min-h-[250px] flex-col justify-between gap-8 rounded-[36px] p-8 ${i === 0 || i === 3 ? 'bg-teal-wash' : 'bg-teal-soft'}`}>
              <Face name={c.face as FaceName} className="jump h-20 w-20" delay={i * 0.8} />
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
