import { useState, type Dispatch, type SetStateAction } from 'react'
import type { Copy } from '../content/copy'
import { baht } from '../components/format'
import { CLOCKED, DF, START_WORK, type Entry, type Patient, type Request } from './clinic-data'
import { Icon } from './Icon'
import { card, chip, DOTS, Head, input, plain, primary, Sheet } from './parts'

type T = Copy['pc']['app']
type List<X> = { t: T; list: X[]; setList: Dispatch<SetStateAction<X[]>> }

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]))

export function Patients({ t, list, setList, onBook }: List<Patient> & { onBook: (name: string) => void }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Patient | null>(null)
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const seen = list.filter((p) => `${p.name} ${p.dn} ${p.phone}`.toLowerCase().includes(q.trim().toLowerCase()))

  const add = () => {
    if (!name.trim()) return
    const tail = phone.replace(/\D/g, '').slice(-4)
    const p: Patient = { id: Date.now(), dn: `DN${1340 + list.length}`, name: name.trim(), phone: tail ? `08x-xxx-${tail}` : '–', visits: [] }
    setList((l) => [p, ...l])
    setAdding(false)
    setName('')
    setPhone('')
    setQ('')
    setOpen(p)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Head title={t.pages.patients} sub={fill(t.people, { n: list.length })} />
        <button type="button" className={primary} onClick={() => setAdding(true)}>
          <Icon name="plus" className="h-4 w-4" />
          {t.addPatient}
        </button>
      </div>
      <label className="relative block">
        <span className="sr-only">{t.findPatient}</span>
        <Icon name="search" className="absolute left-3 top-3 h-5 w-5 text-ink-2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.findPatient} className={`${input} !pl-10`} />
      </label>
      <ul className={`min-h-0 flex-1 divide-y divide-rule overflow-y-auto ${card}`}>
        {seen.length === 0 && <li className="p-8 text-center text-[16px] text-ink-2">{t.noPatient}</li>}
        {seen.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => setOpen(p)} className="flex min-h-[60px] w-full items-center gap-3 px-4 py-2 text-left hover:bg-teal-wash">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] font-semibold">{p.name}</span>
                <span className="num block text-[14px] text-ink-2">
                  {p.dn} · {p.phone}
                </span>
              </span>
              <span className="hidden text-[14px] text-ink-2 sm:block">{p.visits.length ? t.treatments[p.visits[0]] : t.firstVisit}</span>
              <Icon name="right" className="h-4 w-4 text-ink-2" />
            </button>
          </li>
        ))}
      </ul>

      {adding && (
        <Sheet title={t.addPatient} close={t.close} onClose={() => setAdding(false)}>
          <label className="mt-4 block text-[15px] font-semibold">
            {t.patient}
            <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} maxLength={40} className={`${input} mt-1.5`} />
          </label>
          <label className="mt-3 block text-[15px] font-semibold">
            {t.phone}
            <input value={phone} onChange={(e) => setPhone(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} inputMode="tel" maxLength={14} className={`${input} mt-1.5`} />
          </label>
          <button type="button" className={`${primary} mt-5 w-full`} disabled={!name.trim()} onClick={add}>
            {t.savePatient}
          </button>
        </Sheet>
      )}
      {open && (
        <Sheet title={open.name} close={t.close} onClose={() => setOpen(null)}>
          <p className="num mt-1 text-[15px] text-ink-2">
            {open.dn} · {open.phone}
          </p>
          <p className="mt-4 text-[15px] font-semibold">{t.history}</p>
          <ul className="mt-1 divide-y divide-rule text-[16px]">
            {open.visits.length === 0 && <li className="py-2 text-ink-2">{t.firstVisit}</li>}
            {open.visits.map((v, i) => (
              <li key={i} className="flex justify-between gap-3 py-2">
                <span>{t.treatments[v]}</span>
                <span className="text-ink-2">{t.ago[i]}</span>
              </li>
            ))}
          </ul>
          <button type="button" className={`${primary} mt-4 w-full`} onClick={() => onBook(open.name)}>
            {t.bookFor}
          </button>
        </Sheet>
      )}
    </div>
  )
}

const AMOUNTS = [500, 900, 1500, 3500]

export function Income({ t, list, setList }: List<Entry>) {
  const [adding, setAdding] = useState(false)
  const [doc, setDoc] = useState(0)
  const [what, setWhat] = useState(0)
  const [amount, setAmount] = useState('900')
  const [cash, setCash] = useState(false)
  const value = Math.min(999_999, Number(amount) || 0)
  const sum = (pick: (e: Entry) => boolean) => list.filter(pick).reduce((s, e) => s + e.amount, 0)
  const total = sum(() => true)
  const dentists = list.reduce((s, e) => s + Math.round(e.amount * DF), 0)

  const add = () => {
    if (!value) return
    setList((l) => [{ id: Date.now(), doc, what, amount: value, cash }, ...l])
    setAdding(false)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Head title={t.pages.income} sub={fill(t.entries, { n: list.length })} />
        <button type="button" className={primary} onClick={() => setAdding(true)}>
          <Icon name="plus" className="h-4 w-4" />
          {t.addIncome}
        </button>
      </div>
      <dl className="num grid grid-cols-2 gap-2.5 lg:grid-cols-4" aria-live="polite">
        {(
          [
            [t.cash, sum((e) => e.cash), 'border border-rule bg-white'],
            [t.transfer, sum((e) => !e.cash), 'border border-rule bg-white'],
            [t.dentists, dentists, 'bg-[#E3F2FF] text-[#0B4F85]'],
            [t.clinic, total - dentists, 'bg-[#E3F7EC] text-[#12663D]'],
          ] as const
        ).map(([label, v, tone]) => (
          <div key={label} className={`rounded-2xl px-3.5 py-2.5 ${tone}`}>
            <dt className="text-[14px] font-medium">{label}</dt>
            <dd className="text-[20px] font-bold leading-tight sm:text-[22px]">฿{baht(v)}</dd>
          </div>
        ))}
      </dl>
      <ul className={`min-h-0 flex-1 divide-y divide-rule overflow-y-auto ${card}`}>
        {list.length === 0 && <li className="p-8 text-center text-[16px] text-ink-2">{t.noIncome}</li>}
        {list.map((e) => (
          <li key={e.id} className="flex items-center gap-3 py-2.5 pl-4 pr-2">
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[16px] font-semibold">{t.treatments[e.what]}</span>
              <span className="flex items-center gap-1.5 text-[14px] text-ink-2">
                <span className={`h-2.5 w-2.5 rounded-full ${DOTS[e.doc]}`} />
                {t.doctors[e.doc]} · {e.cash ? t.cash : t.transfer}
              </span>
            </span>
            <span className="num text-right">
              <span className="block text-[17px] font-bold">฿{baht(e.amount)}</span>
              <span className="block text-[13px] text-[#0B4F85]">DF ฿{baht(Math.round(e.amount * DF))}</span>
            </span>
            <button type="button" onClick={() => setList((l) => l.filter((x) => x.id !== e.id))} aria-label={`${t.remove} ${t.treatments[e.what]} ฿${baht(e.amount)}`} className="grid h-10 w-10 place-items-center rounded-lg text-ink-2 hover:bg-teal-wash hover:text-ink">
              <Icon name="close" className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>

      {adding && (
        <Sheet title={t.addIncome} close={t.close} onClose={() => setAdding(false)}>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {t.doctors.map((d, i) => (
              <button key={d} type="button" className={chip(doc === i)} aria-pressed={doc === i} onClick={() => setDoc(i)}>
                {d}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {t.treatments.slice(0, 6).map((n, i) => (
              <button key={n} type="button" className={chip(what === i)} aria-pressed={what === i} onClick={() => setWhat(i)}>
                {n}
              </button>
            ))}
          </div>
          <label className="mt-4 block text-[15px] font-semibold">
            {t.amount}
            <input value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, '').slice(0, 6))} onKeyDown={(e) => e.key === 'Enter' && add()} inputMode="numeric" className={`${input} num mt-1.5 !text-[20px] font-bold`} />
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {AMOUNTS.map((n) => (
              <button key={n} type="button" className={`num ${chip(value === n)}`} onClick={() => setAmount(String(n))}>
                {baht(n)}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-1.5">
            {[false, true].map((c) => (
              <button key={String(c)} type="button" className={`flex-1 ${chip(cash === c)}`} aria-pressed={cash === c} onClick={() => setCash(c)}>
                {c ? t.cash : t.transfer}
              </button>
            ))}
          </div>
          <p className="num mt-4 rounded-xl bg-teal-wash px-3 py-2.5 text-[15px]" aria-live="polite">
            {fill(t.split, { d: baht(Math.round(value * DF)), c: baht(value - Math.round(value * DF)) })}
          </p>
          <button type="button" className={`${primary} mt-4 w-full`} disabled={!value} onClick={add}>
            {t.saveIncome}
          </button>
        </Sheet>
      )}
    </div>
  )
}

const hhmm = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

export function Staff({ t, list, setList }: List<Request>) {
  const [tab, setTab] = useState<'today' | 'leave'>('today')
  const waiting = list.filter((r) => r.answer === null).length
  const answer = (id: number, a: 'yes' | 'no' | null) => setList((l) => l.map((r) => (r.id === id ? { ...r, answer: a } : r)))

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <Head title={t.pages.staff} sub={fill(t.staffSub, { n: CLOCKED.filter((c) => c !== null).length, all: CLOCKED.length })} />
      <div className="flex gap-2">
        <button type="button" className={chip(tab === 'today')} aria-pressed={tab === 'today'} onClick={() => setTab('today')}>
          {t.clockedToday}
        </button>
        <button type="button" className={chip(tab === 'leave')} aria-pressed={tab === 'leave'} onClick={() => setTab('leave')}>
          {t.leave}
          {waiting > 0 && <span className="num ml-2 rounded-full bg-[#C6402A] px-2 text-[13px] font-bold text-white">{waiting}</span>}
        </button>
      </div>
      {tab === 'today' ? (
        <ul className={`min-h-0 flex-1 divide-y divide-rule overflow-y-auto ${card}`}>
          {CLOCKED.map((c, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] font-semibold">{t.team[i].name}</span>
                <span className="block truncate text-[14px] text-ink-2">{t.team[i].job}</span>
              </span>
              <span className="num text-right">
                <span className="block text-[17px] font-bold">{c === null ? '–' : hhmm(c)}</span>
                <span className={`text-[14px] font-medium ${c !== null && c <= START_WORK ? 'text-[#12663D]' : 'text-[#8A5200]'}`}>{c === null ? t.reminded : c <= START_WORK ? t.onTime : fill(t.late, { n: c - START_WORK })}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
          {list.map((r) => (
            <li key={r.id} className={`p-4 ${card}`}>
              <p className="text-[17px] font-bold">{fill(t.asks, { p: t.team[r.who].name, k: t.kinds[r.kind], n: r.days })}</p>
              <p className="num text-[15px] text-ink-2">{fill(t.daysLeft, { n: r.answer === 'yes' ? r.left - r.days : r.left })}</p>
              {r.answer === null ? (
                <div className="mt-3 flex gap-2">
                  <button type="button" className={primary} onClick={() => answer(r.id, 'yes')}>
                    {t.approve}
                  </button>
                  <button type="button" className={plain} onClick={() => answer(r.id, 'no')}>
                    {t.refuse}
                  </button>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2" role="status">
                  <p className={`text-[15px] font-semibold ${r.answer === 'yes' ? 'text-[#12663D]' : 'text-[#A32A18]'}`}>{r.answer === 'yes' ? t.approved : t.refused}</p>
                  <button type="button" className="min-h-9 text-[15px] font-semibold text-teal underline underline-offset-4" onClick={() => answer(r.id, null)}>
                    {t.undo}
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
