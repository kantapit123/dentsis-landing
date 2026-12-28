import { useState, type FormEvent } from 'react'
import type { Copy } from '../content/copy'
import Mirror from '../brand/Mirror'
import { Check } from '../components/ui'

const DENTISTS = ['1', '2–3', '4–6', '7+']
const REQUIRED = ['name', 'phone', 'clinic'] as const
type Required = (typeof REQUIRED)[number]
const EMPTY = { name: '', phone: '', clinic: '', dentists: '', message: '', website: '' }

/** The demo booking in the mirror. It fills in as the visitor types. */
function Ticket({ t, name, clinic, dentists, sent }: { t: Copy['contact']['card']; name: string; clinic: string; dentists: string; sent: boolean }) {
  const line = (value: string, empty: string) => <span className={`block truncate ${value.trim() ? '' : 'opacity-40'}`}>{value.trim() || empty}</span>
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-white to-teal-wash text-ink">
      <div className="squares absolute inset-0" />
      <div className="relative w-[70cqw] overflow-hidden rounded-[4.5cqw] bg-white shadow-[0_3cqw_9cqw_-3cqw_rgba(4,36,38,.45)]">
        <div className="bg-teal px-[5cqw] py-[3.6cqw] text-white">
          <p className="font-display text-[5.6cqw] font-bold leading-tight">{t.title}</p>
          <p className="text-[3.9cqw] leading-tight text-[#DDEFEE]">{t.length}</p>
        </div>
        <div className="flex flex-col gap-[1.2cqw] px-[5cqw] py-[4.4cqw] leading-snug">
          <p className="text-[5.6cqw] font-semibold">{line(name, t.name)}</p>
          <p className="text-[4.4cqw]">{line(clinic, t.clinic)}</p>
          {dentists && <p className="num text-[4cqw] text-ink-2">{t.dentists.replace('{n}', dentists)}</p>}
          <p className={`mt-[1.6cqw] flex w-fit items-center gap-[1.4cqw] rounded-full px-[3.4cqw] py-[1.2cqw] text-[3.7cqw] font-semibold ${sent ? 'bg-teal text-white' : 'bg-teal-wash text-ink-2'}`}>
            {sent && <Check className="h-[4cqw] w-[4cqw]" />}
            {sent ? t.done : t.wait}
          </p>
        </div>
      </div>
    </div>
  )
}

/** It only says "sent" when the server took the request. */
export default function Contact({ t }: { t: Copy['contact'] }) {
  const [data, setData] = useState(EMPTY)
  const [missing, setMissing] = useState<Required[]>([])
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setData((d) => ({ ...d, [k]: value }))
    setMissing((m) => m.filter((x) => x !== k))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const gaps = REQUIRED.filter((k) => !data[k].trim())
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

  const box = 'w-full rounded-2xl border-2 border-transparent bg-white px-5 text-[18px] text-ink outline-none transition-shadow focus:shadow-[0_0_0_4px_rgba(255,255,255,.45)]'
  const field = (k: Required, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`c-${k}`} className="mb-2 block text-[17px] font-semibold">
        {t[k]}
      </label>
      <input id={`c-${k}`} name={k} type={type} autoComplete={autoComplete} maxLength={120} value={data[k]} onChange={set(k)} className={`${box} h-14`} aria-required="true" aria-invalid={missing.includes(k)} aria-describedby={missing.includes(k) ? `c-${k}-e` : undefined} />
      {missing.includes(k) && (
        <p id={`c-${k}-e`} className="mt-1.5 text-[16px] font-semibold">
          {t.required}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="evening overflow-hidden text-white">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-36">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[1.18] tracking-[-0.02em] whitespace-pre-line">{t.title}</h2>
            <p className="mt-5 max-w-[30rem] text-[19px] leading-[1.7] text-[#DDEFEE]">{t.lede}</p>
          </div>
          <Mirror className="ml-[2%] [--handle:112%] !w-[min(74vw,430px)] lg:!w-[min(34vw,430px)]">
            <Ticket t={t.card} name={data.name} clinic={data.clinic} dentists={data.dentists} sent={state === 'sent'} />
          </Mirror>
        </div>

        {state === 'sent' ? (
          <div className="flex flex-col justify-center" role="status">
            <p className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.25]">{t.success}</p>
            <p className="mt-3 text-[20px] text-[#DDEFEE]">{t.successBody}</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-6">
            {field('name', 'text', 'name')}
            {field('phone', 'tel', 'tel')}
            {field('clinic', 'text', 'organization')}
            <fieldset>
              <legend className="mb-2 text-[17px] font-semibold">{t.dentists}</legend>
              <div className="flex flex-wrap gap-2.5">
                {DENTISTS.map((d) => (
                  <label key={d} className={`num grid h-14 min-w-[72px] cursor-pointer place-items-center rounded-2xl border-2 px-4 text-[18px] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-4 has-[:focus-visible]:outline-white/50 ${data.dentists === d ? 'border-white bg-white text-teal-deep' : 'border-white/45 hover:border-white'}`}>
                    <input type="radio" name="dentists" value={d} checked={data.dentists === d} onChange={set('dentists')} className="sr-only" />
                    {d}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="c-message" className="mb-2 block text-[17px] font-semibold">
                {t.message}
              </label>
              <textarea id="c-message" rows={3} maxLength={1000} value={data.message} onChange={set('message')} className={`${box} py-4`} />
            </div>
            {/* Honeypot: people never see it, bots fill it in */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} className="hidden" aria-hidden="true" />
            {state === 'failed' && (
              <p role="alert" className="rounded-2xl bg-teal-deep p-5 text-[17px] font-semibold">
                {t.failed}
              </p>
            )}
            <button type="submit" disabled={state === 'sending'} className="btn !h-16 bg-white !text-[20px] text-teal-deep hover:bg-teal-soft disabled:opacity-70">
              {state === 'sending' ? t.sending : t.submit}
            </button>
            <p className="text-[16px] text-[#DDEFEE]">{t.privacy}</p>
          </form>
        )}
      </div>
    </section>
  )
}
