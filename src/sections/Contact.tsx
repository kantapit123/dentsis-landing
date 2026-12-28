import { useState, type FormEvent } from 'react'
import type { Copy } from '../content/copy'
import { company } from '../content/company'
import { Billboard, ClinicFront, Stars, Street } from '../brand/Street'

const DENTISTS = ['1', '2–3', '4–6', '7+']
const REQUIRED = ['name', 'phone', 'clinic'] as const
type Required = (typeof REQUIRED)[number]
const EMPTY = { name: '', phone: '', clinic: '', dentists: '', message: '', website: '' }

/** It only says "sent" when the server took the request. */
export default function Contact({ t, sign }: { t: Copy['contact']; sign: string }) {
  const [data, setData] = useState(EMPTY)
  const [missing, setMissing] = useState<Required[]>([])
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setData(d => ({ ...d, [k]: value }))
    setMissing(m => m.filter(x => x !== k))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const gaps = REQUIRED.filter(k => !data[k].trim())
    setMissing(gaps)
    if (gaps.length) {
      document.getElementById(`c-${gaps[0]}`)?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/demo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      const reply = (await res.json()) as { ok?: boolean }
      setState(res.ok && reply.ok ? 'sent' : 'failed')
    } catch {
      setState('failed')
    }
  }

  const box = 'w-full rounded-lg border border-transparent bg-[#EDF3F1] px-4 text-[17px] text-ink outline-none transition-shadow focus:bg-white focus:shadow-[0_0_0_4px_rgba(127,207,196,.55)]'
  const field = (k: Required, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-1.5 block text-[16px] font-semibold">
        {t[k]}
      </label>
      <input
        id={`c-${k}`}
        name={k}
        type={type}
        autoComplete={autoComplete}
        maxLength={120}
        value={data[k]}
        onChange={set(k)}
        className={`${box} h-12`}
        aria-required="true"
        aria-invalid={missing.includes(k)}
        aria-describedby={missing.includes(k) ? `c-${k}-e` : undefined}
      />
      {missing.includes(k) && (
        <p id={`c-${k}-e`} className="mt-1 text-[15px] font-semibold text-[#FFD9A0]">
          {t.required}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="evening relative overflow-hidden text-white">
      <Stars />
      <div className="absolute inset-x-0 bottom-0 h-[clamp(210px,34svh,330px)]">
        <svg viewBox="0 0 100 100" className="absolute -top-14 left-[27%] h-16 w-16 max-lg:left-auto max-lg:right-6 max-lg:hidden" aria-hidden="true">
          <path d="M60 8A44 44 0 1 0 92 62 37 37 0 1 1 60 8z" fill="#F3EFDD" />
        </svg>
        <Street mood="night" />
      </div>
      <div className="wrap relative grid gap-x-12 gap-y-10 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:pt-32">
        <div>
          <h2 className="whitespace-pre-line font-display text-[clamp(2.5rem,5.2vw,4.6rem)] font-bold leading-[1.2] tracking-[-0.02em]">{t.title}</h2>
          <p className="mt-4 max-w-[27rem] text-[18px] leading-[1.7] text-[#DDEFEE] sm:text-[19px]">{t.lede}</p>
          {company.phone && (
            <p className="mt-6 text-[17px] text-[#DDEFEE]">
              {t.call}{' '}
              <a href={company.phoneHref} className="num whitespace-nowrap font-display text-[24px] font-semibold text-white underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
                {company.phone}
              </a>
            </p>
          )}
        </div>
        <div className="flex flex-col items-center self-end">
          <Billboard mood="night" className="w-full max-w-[660px]">
            {state === 'sent' ? (
              <div className="flex min-h-[360px] flex-col justify-center rounded-[5px] bg-teal-ground p-8 sm:p-10" role="status">
                <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.3]">{t.success}</p>
                <p className="mt-2 text-[19px] text-[#DDEFEE]">{t.successBody}</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-x-4 gap-y-4 rounded-[5px] bg-teal-ground p-5 sm:grid-cols-2 sm:p-7">
                {field('name', 'text', 'name')}
                {field('phone', 'tel', 'tel')}
                {field('clinic', 'text', 'organization')}
                <fieldset>
                  <legend className="mb-1.5 text-[16px] font-semibold">{t.dentists}</legend>
                  <div className="flex flex-wrap gap-2">
                    {DENTISTS.map(d => (
                      <label
                        key={d}
                        className={`num grid h-12 min-w-[56px] cursor-pointer place-items-center rounded-lg border-2 px-3 text-[17px] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-white/50 ${data.dentists === d ? 'border-white bg-white text-teal-deep' : 'border-white/45 hover:border-white'}`}
                      >
                        <input type="radio" name="dentists" value={d} checked={data.dentists === d} onChange={set('dentists')} className="sr-only" />
                        {d}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="sm:col-span-2">
                  <label htmlFor="c-message" className="mb-1.5 block text-[16px] font-semibold">
                    {t.message}
                  </label>
                  <textarea id="c-message" rows={2} maxLength={1000} value={data.message} onChange={set('message')} className={`${box} block py-3`} />
                </div>
                {/* Honeypot: people never see it, bots fill it in */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} className="hidden" aria-hidden="true" />
                {state === 'failed' && (
                  <p role="alert" className="rounded-lg bg-teal-deep p-4 text-[16px] font-semibold sm:col-span-2">
                    {t.failed}
                  </p>
                )}
                <button type="submit" disabled={state === 'sending'} className="btn !rounded-lg bg-[#7FCFC4] text-teal-deep hover:bg-white disabled:opacity-70 sm:col-span-2">
                  {state === 'sending' ? t.sending : t.submit}
                </button>
                <p className="text-[15px] leading-relaxed text-[#DDEFEE] sm:col-span-2">
                  {t.privacy}{' '}
              {company.privacyUrl && (
                <a href={company.privacyUrl} className="whitespace-nowrap underline underline-offset-4 hover:text-white">
                  {t.policy}
                </a>
              )}
                </p>
              </form>
            )}
          </Billboard>
          <ClinicFront mood="night" sign={sign} className="block h-auto w-[min(76%,300px)] lg:w-[330px]" />
        </div>
      </div>
    </section>
  )
}
