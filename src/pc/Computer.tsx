import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import type { Copy } from '../content/copy'
import { SectionHead } from '../components/ui'
import { Face } from '../brand/Face'
import Bin, { Sheet } from './Bin'
import Clinic, { type Page } from './Clinic'
import { bookings, entries, patients, requests, stock } from './clinic-data'
import { Icon } from './Icon'

type T = Copy['pc']
type Id = 'clinic' | 'todo' | 'bin'
type Win = { open: boolean; hidden: boolean; big: boolean; x: number; y: number }

const PLACE: Record<Id, string> = {
  clinic: 'sm:left-[112px] sm:right-5 sm:top-5 sm:bottom-[72px]',
  todo: 'sm:left-[150px] sm:top-16 sm:h-[330px] sm:w-[330px]',
  bin: 'sm:right-10 sm:top-12 sm:bottom-[96px] sm:w-[min(560px,72%)]',
}

function Bucket({ full }: { full: boolean }) {
  return (
    <svg viewBox="0 0 48 52" className="h-12 w-12 overflow-visible" aria-hidden="true">
      {full && (
        <g stroke="#9DB3B2">
          <path d="M12 18L9 3l11-3 5 17z" fill="#fff" />
          <path d="M22 18L24 2l12 2-2 15z" fill="#CFEBDB" />
          <path d="M13 9l6-1.5M26 8l7 1M25.5 12l7 1" stroke="#2E8B57" strokeWidth="1.6" />
        </g>
      )}
      <path d="M7 16h34l-3.5 32a4 4 0 0 1-4 3.5h-19a4 4 0 0 1-4-3.5z" fill="#fff" fillOpacity=".92" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 24l1.5 20M24 24v20M30 24l-1.5 20" stroke="#0A6E70" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Window({ id, title, win, z, t, act, children }: { id: Id; title: string; win: Win; z: number; t: T; act: (id: Id, change: Partial<Win> | null) => void; children: ReactNode }) {
  const from = useRef<{ x: number; y: number } | null>(null)
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (!from.current) return
    const screen = e.currentTarget.closest('[data-screen]')!.getBoundingClientRect()
    // The pointer stays inside the screen, so the title bar can always be reached again
    const x = Math.min(screen.right - 40, Math.max(screen.left + 40, e.clientX))
    const y = Math.min(screen.bottom - 70, Math.max(screen.top + 12, e.clientY))
    act(id, { x: x - from.current.x, y: y - from.current.y })
  }
  const ctl = 'grid h-9 w-9 place-items-center rounded-lg'
  return (
    <section
      aria-label={title}
      hidden={!win.open || win.hidden}
      onPointerDownCapture={() => act(id, null)}
      onFocusCapture={() => act(id, null)}
      style={{ zIndex: z, transform: win.big ? undefined : `translate(${win.x}px, ${win.y}px)` }}
      className={`window absolute inset-2 bottom-[60px] flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(4,36,38,.6)] [&[hidden]]:hidden ${win.big ? 'sm:inset-0 sm:bottom-[52px] sm:rounded-none' : `sm:inset-auto ${PLACE[id]}`}`}
    >
      <div
        className={`flex h-11 shrink-0 touch-none select-none items-center gap-3 border-b border-rule bg-[#EDF3F3] pl-4 pr-1.5 text-ink ${win.big ? '' : 'sm:cursor-grab sm:active:cursor-grabbing'}`}
        onPointerDown={(e) => {
          if (win.big || window.innerWidth < 640 || (e.target as Element).closest('button')) return
          e.currentTarget.setPointerCapture(e.pointerId)
          from.current = { x: e.clientX - win.x, y: e.clientY - win.y }
        }}
        onPointerMove={drag}
        onPointerUp={() => (from.current = null)}
        onPointerCancel={() => (from.current = null)}
      >
        <p className="min-w-0 flex-1 truncate text-[15px] font-semibold">
          {id === 'clinic' ? <span className="rounded-full bg-white px-4 py-1 font-normal text-ink-2">{title}</span> : title}
        </p>
        <button type="button" className={`${ctl} hover:bg-white`} aria-label={`${t.minimize} ${title}`} onClick={() => act(id, { hidden: true })}>
          <Icon name="minimize" className="h-4 w-4" />
        </button>
        <button type="button" className={`${ctl} hidden hover:bg-white sm:grid`} aria-label={`${t.maximize} ${title}`} aria-pressed={win.big} onClick={() => act(id, { big: !win.big })}>
          <Icon name="maximize" className="h-3.5 w-3.5" />
        </button>
        <button type="button" className={`${ctl} hover:bg-[#C6402A] hover:text-white`} aria-label={`${t.close} ${title}`} onClick={() => act(id, { open: false })}>
          <Icon name="close" className="h-4 w-4" />
        </button>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}

const START: Win = { open: false, hidden: false, big: false, x: 0, y: 0 }

/** The computer at the front desk. The clinic app opens first; the rest of the desktop is there to be found. */
export default function Computer({ t }: { t: T }) {
  const [wins, setWins] = useState<Record<Id, Win>>({ clinic: { ...START, open: true }, todo: START, bin: START })
  const [order, setOrder] = useState<Id[]>(['todo', 'bin', 'clinic'])
  const [page, setPage] = useState<Page>('schedule')
  const [list, setList] = useState(() => bookings(t.app.patients))
  const [items, setItems] = useState(() => stock(t.app.products))
  const [people, setPeople] = useState(() => patients(t.app.patients))
  const [money, setMoney] = useState(entries)
  const [asks, setAsks] = useState(requests)
  const [forWho, setForWho] = useState('')
  const [files, setFiles] = useState(() => t.bin.files.map((_, i) => i))
  const [done, setDone] = useState<number[]>([0])
  const [now, setNow] = useState('')

  useEffect(() => {
    const read = () => setNow(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
    read()
    const id = setInterval(read, 10_000)
    return () => clearInterval(id)
  }, [])

  const front = (id: Id) => setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id]))
  /** Changes a window; null only brings it to the front. */
  const act = (id: Id, change: Partial<Win> | null) => {
    front(id)
    if (change) setWins((w) => ({ ...w, [id]: { ...w[id], ...change } }))
  }
  const launch = (id: Id) => act(id, wins[id].open ? { hidden: false } : { ...START, open: true })
  const top = [...order].reverse().find((id) => wins[id].open && !wins[id].hidden)

  const apps: { id: Id; name: string; icon: ReactNode; small: ReactNode }[] = [
    { id: 'clinic', name: 'Dentsis', icon: <span className="grid h-12 w-12 place-items-center rounded-xl bg-white"><Face name="sun" className="h-9 w-9" /></span>, small: <Face name="sun" className="h-6 w-6" /> },
    { id: 'todo', name: t.todo.name, icon: <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#FFF3CF] text-[26px] font-bold leading-none text-[#7A5A00]">✓</span>, small: <span className="grid h-6 w-6 place-items-center rounded bg-[#FFF3CF] text-[14px] font-bold text-[#7A5A00]">✓</span> },
    { id: 'bin', name: t.bin.name, icon: <Bucket full={files.length > 0} />, small: <Sheet className="h-6 w-5" /> },
  ]

  return (
    <section id="screens" className="overflow-hidden bg-white">
      <div className="wrap flex flex-col gap-10 py-24 lg:py-32">
        <SectionHead title={t.title} lede={t.lede} />
        <div>
          <div className="rounded-[26px] bg-[#0B1F20] p-2.5 pb-7 shadow-[0_50px_90px_-50px_rgba(4,36,38,.7)] sm:rounded-[34px] sm:p-4 sm:pb-10">
            <div data-screen className="desk relative isolate h-[620px] overflow-hidden rounded-[18px] text-white sm:h-[600px] sm:rounded-[20px] lg:h-[700px]" role="group" aria-label={t.label}>
              <ul className="absolute left-3 top-4 flex flex-col gap-3 max-sm:flex-row sm:left-4 sm:top-5">
                {apps.map((a) => (
                  <li key={a.id}>
                    <button type="button" onClick={() => launch(a.id)} className="flex w-[84px] flex-col items-center gap-1.5 rounded-xl p-2 text-[14px] font-medium leading-tight hover:bg-white/15">
                      {a.icon}
                      {a.name}
                    </button>
                  </li>
                ))}
              </ul>

              <Window id="clinic" title={t.address} win={wins.clinic} z={order.indexOf('clinic') + 1} t={t} act={act}>
                <Clinic t={t.app} s={{ page, setPage, list, setList, items, setItems, patients: people, setPatients: setPeople, entries: money, setEntries: setMoney, requests: asks, setRequests: setAsks, forWho, setForWho }} />
              </Window>
              <Window id="todo" title={t.todo.name} win={wins.todo} z={order.indexOf('todo') + 1} t={t} act={act}>
                <ul className="flex h-full flex-col gap-1 bg-[#FFFAEB] p-4 text-ink">
                  {t.todo.items.map((x, i) => (
                    <li key={x}>
                      <label className="flex cursor-pointer gap-3 rounded-lg p-2 text-[16px] leading-snug hover:bg-[#FFF3CF]">
                        <input type="checkbox" checked={done.includes(i)} onChange={() => setDone((d) => (d.includes(i) ? d.filter((n) => n !== i) : [...d, i]))} className="mt-0.5 h-5 w-5 shrink-0 accent-teal" />
                        <span className={done.includes(i) ? 'line-through opacity-60' : ''}>{x}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </Window>
              <Window id="bin" title={t.bin.name} win={wins.bin} z={order.indexOf('bin') + 1} t={t} act={act}>
                <Bin
                  t={t.bin}
                  files={files}
                  setFiles={(left) => {
                    setFiles(left)
                    // The last job on today's list is throwing the old files away
                    if (!left.length) setDone((d) => [...new Set([...d, t.todo.items.length - 1])])
                  }}
                  openPage={(p) => {
                    if (!p) {
                      document.getElementById('contact')?.scrollIntoView()
                      return
                    }
                    setPage(p)
                    act('bin', { open: false })
                    launch('clinic')
                  }}
                />
              </Window>

              <div className="absolute inset-x-0 bottom-0 z-30 flex h-[52px] items-center gap-1.5 bg-teal-night/85 px-2.5">
                {apps
                  .filter((a) => wins[a.id].open)
                  .map((a) => (
                    <button key={a.id} type="button" onClick={() => (top === a.id ? act(a.id, { hidden: true }) : launch(a.id))} aria-pressed={top === a.id} className={`flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-medium ${top === a.id ? 'bg-white/25' : 'hover:bg-white/15'}`}>
                      {a.small}
                      <span className="max-sm:hidden">{a.name}</span>
                    </button>
                  ))}
                <time className="num ml-auto px-2 text-[15px] font-medium">{now}</time>
              </div>
            </div>
          </div>
          <div className="mx-auto h-12 w-40 bg-[#16302F] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)] sm:h-16 sm:w-56" aria-hidden="true" />
          <div className="mx-auto h-3 w-64 rounded-full bg-[#0B1F20] sm:w-96" aria-hidden="true" />
        </div>
        <p className="text-[17px] text-ink-2">{t.note}</p>
      </div>
    </section>
  )
}
