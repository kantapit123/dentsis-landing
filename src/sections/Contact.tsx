import { useState, type FormEvent } from 'react'
import type { Copy } from '../content/copy'
import { Face } from '../brand/Face'

const DENTISTS = ['1', '2–3', '4–6', '7+']
const REQUIRED = ['name', 'phone', 'clinic'] as const
type Required = (typeof REQUIRED)[number]
const EMPTY = { name: '', phone: '', clinic: '', dentists: '', message: '', website: '' }

/** The face smiles wider with every field. It only says "sent" when the server took the request. */
export default function Contact({ t }: { t: Copy['contact'] }) {
  const [data, setData] = useState(EMPTY)
  const [missing, setMissing] = useState<Required[]>([])
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setData((d) => ({ ...d, [k]: value }))
    setMissing((m) => m.filter((x) => x !== k))
  }
  const done = [data.name, data.phone, data.clinic, data.dentists].filter((v) => v.trim()).length
  const open = state === 'sent' ? 1 : 0.22 + done * 0.17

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
    <section id="contact" className="overflow-hidden bg-teal text-white">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-36">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[1.18] tracking-[-0.02em]">{t.title}</h2>
            <p className="mt-5 max-w-[30rem] text-[19px] leading-[1.7] text-[#DDEFEE]">{t.lede}</p>
          </div>
          <Face name="sun" onDark open={open} className={`h-44 w-44 sm:h-64 sm:w-64 lg:h-[340px] lg:w-[340px] ${state === 'sent' ? 'cheer' : ''}`} />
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
