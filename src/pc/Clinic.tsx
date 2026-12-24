import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import type { Copy } from '../content/copy'
import { Wordmark } from '../brand/Face'
import { baht } from '../components/format'
import { Icon, type IconName } from './Icon'
import { clock, LUNCH, MONTHS, ROWS, type Booking, type Item, type Status } from './clinic-data'

type T = Copy['pc']['app']
export type Page = 'schedule' | 'month' | 'stock' | 'patients' | 'income' | 'staff'

const NAV: [Page, IconName][] = [
  ['schedule', 'calendar'],
  ['patients', 'users'],
  ['income', 'wallet'],
  ['month', 'chart'],
  ['stock', 'box'],
  ['staff', 'id'],
]
const DOTS = ['bg-[#0ea5e9]', 'bg-[#a855f7]', 'bg-[#22c55e]']
const EDGE = ['border-l-[#0ea5e9]', 'border-l-[#a855f7]', 'border-l-[#22c55e]']
const TONE: Record<Status, string> = { wait: 'bg-[#FFF7DB] text-[#7A4B00]', ok: 'bg-[#E6F2FF] text-[#17457A]', in: 'bg-[#F0E9FF] text-[#4C2A8C]' }

const chip = (on: boolean) => `min-h-9 whitespace-nowrap rounded-full border px-3.5 text-[14px] font-medium transition-colors ${on ? 'border-teal/40 bg-teal-wash text-teal' : 'border-rule bg-white hover:border-teal/50'}`
const primary = 'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-teal px-4 text-[15px] font-semibold text-white hover:bg-teal-deep disabled:opacity-40'
const plain = 'inline-flex min-h-10 items-center justify-center rounded-xl border border-rule bg-white px-4 text-[15px] font-semibold hover:border-teal'

function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-10 w-1 rounded-full bg-teal" />
      <div>
        <p className="text-[20px] font-bold leading-tight">{title}</p>
        <p className="num text-[14px] text-ink-2">{sub}</p>
      </div>
    </div>
  )
}

/** A small sheet over the current page of the clinic app. */
function Sheet({ title, onClose, close, children }: { title: string; onClose: () => void; close: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 z-20 grid place-items-center bg-teal-deep/35 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-label={title} className="max-h-full w-full max-w-[340px] overflow-y-auto rounded-2xl bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[18px] font-bold leading-snug">{title}</p>
          <button type="button" onClick={onClose} aria-label={close} className="-mr-2 -mt-1 grid h-9 w-9 place-items-center rounded-lg hover:bg-teal-wash">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function Schedule({ t, list, setList }: { t: T; list: Booking[]; setList: Dispatch<SetStateAction<Booking[]>> }) {
  const [slot, setSlot] = useState<{ doc: number; at: number } | null>(null)
  const [who, setWho] = useState('')
  const [what, setWhat] = useState(0)
  const [openId, setOpenId] = useState<number | null>(null)
  const [only, setOnly] = useState<number | null>(null)
  // Three columns do not fit on a phone: start with one dentist there
  useEffect(() => {
    if (window.innerWidth < 640) setOnly(0)
  }, [])
  const booked = list.find((b) => b.id === openId)
  const docs = t.doctors.map((name, i) => ({ name, i })).filter((d) => only === null || d.i === only)
  const waiting = list.filter((b) => b.status === 'wait').length

  const book = () => {
    if (!slot || !who.trim()) return
    setList((l) => [...l, { id: Date.now(), ...slot, len: 1, who: who.trim(), what, status: 'wait' }])
    setSlot(null)
    setWho('')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <Head title={t.pages.schedule} sub={t.bookings.replace('{n}', String(list.length)).replace('{w}', String(waiting))} />
      <div className="flex gap-2 overflow-x-auto pb-0.5">
        <button type="button" className={chip(only === null)} aria-pressed={only === null} onClick={() => setOnly(null)}>
          {t.everyone}
        </button>
        {t.doctors.map((d, i) => (
          <button key={d} type="button" className={`flex items-center gap-2 ${chip(only === i)}`} aria-pressed={only === i} onClick={() => setOnly(i)}>
            <span className={`h-2.5 w-2.5 rounded-full ${DOTS[i]}`} />
            {d}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-rule bg-white">
        <div className="grid" style={{ gridTemplateColumns: `52px repeat(${docs.length}, minmax(0, 1fr))` }}>
          <div className="sticky top-0 z-10 border-b border-rule bg-white" />
          {docs.map((d) => (
            <div key={d.i} className="sticky top-0 z-10 flex items-center gap-1.5 truncate border-b border-l border-rule bg-white px-2 py-2 text-[14px] font-bold">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOTS[d.i]}`} />
              {d.name}
            </div>
          ))}
          <div className="num text-[13px] text-ink-2">
            {Array.from({ length: ROWS }, (_, r) => (
              <div key={r} className="h-10 border-b border-rule/70 px-1.5 pt-1">
                {clock(r)}
              </div>
            ))}
          </div>
          {docs.map((d) => (
            <div key={d.i} className="relative border-l border-rule">
              {Array.from({ length: ROWS }, (_, r) =>
                LUNCH.includes(r) ? (
                  <div key={r} className="lunch h-10 border-b border-rule/70 px-2 pt-1.5 text-[13px] text-ink-2">
                    {r === LUNCH[0] && t.lunch}
                  </div>
                ) : (
                  <button key={r} type="button" onClick={() => setSlot({ doc: d.i, at: r })} aria-label={`${t.book} ${d.name} ${clock(r)}`} className="block h-10 w-full border-b border-rule/70 px-2 text-left text-[13px] text-transparent hover:bg-teal-wash hover:text-teal focus-visible:text-teal sm:text-ink-2/50">
                    + {t.free}
                  </button>
                ),
              )}
              {list
                .filter((b) => b.doc === d.i)
                .map((b) => (
                  <button key={b.id} type="button" onClick={() => setOpenId(b.id)} className={`absolute inset-x-1 flex flex-col items-stretch justify-start overflow-hidden rounded-lg border-l-4 px-2 pt-1 text-left text-[13px] leading-[1.35] hover:brightness-95 ${EDGE[d.i]} ${TONE[b.status]}`} style={{ top: b.at * 40 + 2, height: b.len * 40 - 4 }}>
                    <span className="block truncate font-bold">{b.who}</span>
                    {b.len > 1 && (
                      <span className="block truncate">
                        {t.treatments[b.what]} · {t.status[b.status]}
                      </span>
                    )}
                  </button>
                ))}
            </div>
          ))}
        </div>
      </div>

      {slot && (
        <Sheet title={`${t.book} ${t.doctors[slot.doc]} ${clock(slot.at)}`} close={t.close} onClose={() => setSlot(null)}>
          <label className="mt-4 block text-[15px] font-semibold">
            {t.patient}
            <input value={who} onChange={(e) => setWho(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && book()} maxLength={40} className="mt-1.5 h-11 w-full rounded-xl border border-rule px-3 text-[16px] font-normal outline-none focus:border-teal" />
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {t.suggest.map((n) => (
              <button key={n} type="button" className={chip(who === n)} onClick={() => setWho(n)}>
                {n}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[15px] font-semibold">{t.treatment}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {t.treatments.slice(0, 4).map((n, i) => (
              <button key={n} type="button" className={chip(what === i)} aria-pressed={what === i} onClick={() => setWhat(i)}>
                {n}
              </button>
            ))}
          </div>
          <button type="button" className={`${primary} mt-5 w-full`} disabled={!who.trim()} onClick={book}>
            {t.save}
          </button>
        </Sheet>
      )}
      {booked && (
        <Sheet title={booked.who} close={t.close} onClose={() => setOpenId(null)}>
          <p className="num mt-1 text-[15px] text-ink-2">
            {clock(booked.at)}–{clock(booked.at + booked.len)} · {t.doctors[booked.doc]} · {t.treatments[booked.what]}
          </p>
          <div className="mt-4 flex flex-col gap-2">
            {(['wait', 'ok', 'in'] as const).map((s) => (
              <button key={s} type="button" aria-pressed={booked.status === s} onClick={() => setList((l) => l.map((b) => (b.id === booked.id ? { ...b, status: s } : b)))} className={`min-h-11 rounded-xl border-2 px-4 text-left text-[16px] font-semibold ${TONE[s]} ${booked.status === s ? 'border-current' : 'border-transparent'}`}>
                {t.status[s]}
              </button>
            ))}
            <button
              type="button"
              className={plain}
              onClick={() => {
                setList((l) => l.filter((b) => b.id !== booked.id))
                setOpenId(null)
              }}
            >
              {t.cancelBooking}
            </button>
          </div>
        </Sheet>
      )}
    </div>
  )
}

const level = (i: Item) => (i.qty === 0 ? 'out' : i.qty <= i.min ? 'low' : 'fine')
const LEVEL = { fine: 'bg-[#E3F7EC] text-[#12663D]', low: 'bg-[#FFF1D6] text-[#8A5200]', out: 'bg-[#FFE4E0] text-[#A32A18]' }

function Stock({ t, items, setItems }: { t: T; items: Item[]; setItems: Dispatch<SetStateAction<Item[]>> }) {
  const [q, setQ] = useState('')
  const [show, setShow] = useState<'all' | keyof typeof LEVEL>('all')
  const seen = items.filter((i) => (show === 'all' || level(i) === show) && `${i.name} ${i.code}`.toLowerCase().includes(q.trim().toLowerCase()))
  const add = (id: number, n: number) => setItems((l) => l.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + n) } : i)))
  const round = 'grid h-9 w-9 place-items-center rounded-lg border border-rule bg-white hover:border-teal hover:text-teal disabled:opacity-35'

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <Head title={t.pages.stock} sub={t.toOrder.replace('{n}', String(items.filter((i) => level(i) !== 'fine').length))} />
      <label className="relative block">
        <span className="sr-only">{t.search}</span>
        <Icon name="search" className="absolute left-3 top-3 h-5 w-5 text-ink-2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className="h-11 w-full rounded-xl border border-rule bg-white pl-10 pr-3 text-[16px] outline-none placeholder:text-ink-2 focus:border-teal" />
      </label>
      <div className="flex gap-2 overflow-x-auto pb-0.5">
        {(['all', 'fine', 'low', 'out'] as const).map((k) => (
          <button key={k} type="button" className={chip(show === k)} aria-pressed={show === k} onClick={() => setShow(k)}>
            {t.levels[k]}
          </button>
        ))}
      </div>
      <ul className="min-h-0 flex-1 divide-y divide-rule overflow-y-auto rounded-2xl border border-rule bg-white">
        {seen.length === 0 && <li className="p-8 text-center text-[16px] text-ink-2">{t.nothing}</li>}
        {seen.map((i) => (
          <li key={i.id} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{i.name}</p>
              <p className="flex flex-wrap gap-1.5 pt-1 text-[13px] font-medium">
                <span className={`rounded-full px-2 ${LEVEL[level(i)]}`}>{t.levels[level(i)]}</span>
                {i.expiring && i.qty > 0 && <span className="rounded-full bg-[#FFF1D6] px-2 text-[#8A5200]">{t.expiring}</span>}
              </p>
            </div>
            <button type="button" className={round} aria-label={`${t.takeOut} ${i.name}`} title={t.takeOut} disabled={i.qty === 0} onClick={() => add(i.id, -1)}>
              <Icon name="minimize" className="h-4 w-4" />
            </button>
            <span className="num w-8 text-center text-[18px] font-bold" aria-live="polite">
              {i.qty}
            </span>
            <button type="button" className={round} aria-label={`${t.putIn} ${i.name}`} title={t.putIn} onClick={() => add(i.id, 1)}>
              <Icon name="plus" className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Month({ t }: { t: T }) {
  const [k, setK] = useState(MONTHS.length - 1)
  const [day, setDay] = useState<number | null>(null)
  const m = MONTHS[k]
  const top = Math.max(...m.days)
  const go = (n: number) => {
    setK(k + n)
    setDay(null)
  }
  const arrow = 'grid h-10 w-10 place-items-center rounded-xl border border-rule bg-white hover:border-teal disabled:opacity-35'
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Head title={t.pages.month} sub={t.months[k]} />
        <div className="flex gap-2">
          <button type="button" className={arrow} disabled={k === 0} onClick={() => go(-1)} aria-label={t.prev}>
            <Icon name="left" />
          </button>
          <button type="button" className={arrow} disabled={k === MONTHS.length - 1} onClick={() => go(1)} aria-label={t.next}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <dl className="num grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {(
          [
            [t.income, m.income, 'bg-[#FFF1DF] text-[#8A3B00] max-sm:col-span-2'],
            [t.dentists, m.dentists, 'bg-[#E3F2FF] text-[#0B4F85]'],
            [t.clinic, m.clinic, 'bg-[#E3F7EC] text-[#12663D]'],
          ] as const
        ).map(([label, v, tone]) => (
          <div key={label} className={`rounded-2xl p-3.5 ${tone}`}>
            <dt className="text-[14px] font-medium">{label}</dt>
            <dd className="text-[clamp(1.15rem,2.2vw,1.7rem)] font-bold leading-tight">฿{baht(v)}</dd>
          </div>
        ))}
      </dl>
      <div className="flex min-h-[190px] flex-1 flex-col rounded-2xl border border-rule bg-white p-4">
        <p className="num text-[15px] font-semibold" aria-live="polite">
          {day === null ? t.daily : `${t.day.replace('{d}', String(day + 1))}: ฿${baht(m.days[day])}`}
        </p>
        <div className="mt-3 flex min-h-0 flex-1 items-end gap-[2px] sm:gap-1" onPointerLeave={() => setDay(null)}>
          {m.days.map((v, i) => (
            <button key={i} type="button" className="group flex h-full flex-1 items-end" onPointerEnter={() => setDay(i)} onFocus={() => setDay(i)} onClick={() => setDay(i)} aria-label={`${t.day.replace('{d}', String(i + 1))} ฿${baht(v)}`}>
              <span className={`block w-full rounded-t-[4px] ${day === i ? 'bg-teal-deep' : 'bg-teal group-hover:bg-teal-deep'}`} style={{ height: `${Math.max(v ? 4 : 1, (v / top) * 100)}%` }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export interface ClinicState {
  page: Page
  setPage: (p: Page) => void
  list: Booking[]
  setList: Dispatch<SetStateAction<Booking[]>>
  items: Item[]
  setItems: Dispatch<SetStateAction<Item[]>>
}

/** A small working copy of the clinic app. Everything lives in this tab: nothing is sent or saved. */
export default function Clinic({ t, s }: { t: T; s: ClinicState }) {
  return (
    <div className="flex h-full bg-[#F8FAFB] text-ink max-sm:flex-col-reverse">
      <nav aria-label={t.menu} className="flex shrink-0 gap-1 border-rule bg-white max-sm:justify-around max-sm:border-t max-sm:px-1 max-sm:py-1.5 sm:w-[64px] sm:flex-col sm:border-r sm:p-2 lg:w-[196px]">
        <Wordmark className="mx-2 mb-3 mt-2 hidden h-7 w-auto self-start lg:block" />
        {NAV.map(([p, icon]) => (
          <button key={p} type="button" onClick={() => s.setPage(p)} aria-current={s.page === p ? 'page' : undefined} aria-label={t.pages[p]} title={t.pages[p]} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-left text-[15px] font-medium max-lg:justify-center max-sm:min-w-0 max-sm:flex-1 max-sm:px-0 ${s.page === p ? 'bg-teal-wash text-teal' : 'hover:bg-teal-wash/60'}`}>
            <Icon name={icon} />
            <span className="hidden truncate lg:inline">{t.pages[p]}</span>
          </button>
        ))}
      </nav>
      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col p-3 sm:p-5">
        {s.page === 'schedule' && <Schedule t={t} list={s.list} setList={s.setList} />}
        {s.page === 'stock' && <Stock t={t} items={s.items} setItems={s.setItems} />}
        {s.page === 'month' && <Month t={t} />}
        {(s.page === 'patients' || s.page === 'income' || s.page === 'staff') && (
          <div className="grid flex-1 place-content-center justify-items-center gap-4 text-center">
            <p className="text-[22px] font-bold">{t.pages[s.page]}</p>
            <p className="max-w-[24rem] text-[16px] text-ink-2">{t.inDemo}</p>
            <a href="#contact" className={primary}>
              {t.askDemo}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
