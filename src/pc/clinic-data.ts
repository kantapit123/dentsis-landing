export type Status = 'wait' | 'ok' | 'in'
export interface Booking {
  id: number
  doc: number
  /** Half-hour row from 11:00 */
  at: number
  len: number
  who: string
  what: number
  status: Status
}
export interface Item {
  id: number
  name: string
  code: string
  qty: number
  min: number
  expiring?: boolean
}

export interface Patient {
  id: number
  dn: string
  name: string
  phone: string
  /** Index into the treatments, newest first */
  visits: number[]
}
export interface Entry {
  id: number
  doc: number
  what: number
  amount: number
  cash: boolean
}
export interface Request {
  id: number
  who: number
  kind: number
  days: number
  left: number
  answer: 'yes' | 'no' | null
}

export const OPEN = 11 * 60
export const ROWS = 14 // 11:00–18:00
export const LUNCH = [2, 3]

export const bookings = (names: string[]): Booking[] =>
  (
    [
      [0, 0, 2, 0, 0, 'in'],
      [0, 5, 2, 1, 1, 'ok'],
      [0, 10, 3, 2, 4, 'wait'],
      [1, 0, 2, 3, 2, 'in'],
      [1, 6, 3, 4, 5, 'ok'],
      [2, 1, 1, 5, 3, 'in'],
      [2, 4, 2, 6, 6, 'ok'],
      [2, 9, 2, 7, 6, 'wait'],
    ] as const
  ).map(([doc, at, len, who, what, status], id) => ({ id, doc, at, len, who: names[who], what, status }))

export const stock = (names: string[]): Item[] =>
  (
    [
      [2, 1, true],
      [3, 2, false],
      [4, 2, true],
      [6, 2, false],
      [3, 3, false],
      [15, 3, false],
      [30, 5, false],
      [0, 2, false],
    ] as const
  ).map(([qty, min, expiring], id) => ({ id, name: names[id], code: `88500010000${10 + id}`, qty, min, expiring }))

/** Three made-up months. The clinic is closed on Sundays, so those days are empty. */
export const MONTHS = [
  { y: 2026, m: 9, seed: 3 },
  { y: 2026, m: 10, seed: 8 },
  { y: 2026, m: 11, seed: 5 },
].map(({ y, m, seed }) => {
  const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
  const days = Array.from({ length: count }, (_, i) => {
    const weekday = new Date(Date.UTC(y, m, i + 1)).getUTCDay()
    if (weekday === 0) return 0
    return 18000 + ((i * 37 + seed * 53) % 41) * 700 + (weekday === 6 ? 16000 : 0)
  })
  const income = days.reduce((a, b) => a + b, 0)
  const dentists = Math.round((income * 0.46) / 100) * 100
  return { y, m, days, income, dentists, clinic: income - dentists }
})

export const clock = (row: number) => {
  const t = OPEN + row * 30
  return `${Math.floor(t / 60)}:${t % 60 ? '30' : '00'}`
}

export const patients = (names: string[]): Patient[] =>
  names.map((name, i) => ({ id: i, dn: `DN${1204 + i * 17}`, name, phone: `08x-xxx-${2140 + i * 731}`, visits: [[0, 3], [1, 0, 3], [4, 2], [2, 1], [5, 3], [3], [6, 6, 3], [6, 0]][i] }))

export const entries = (): Entry[] =>
  (
    [
      [0, 0, 1200, false],
      [1, 2, 6500, false],
      [2, 3, 300, true],
      [0, 1, 1500, true],
    ] as const
  ).map(([doc, what, amount, cash], id) => ({ id, doc, what, amount, cash }))

export const requests = (): Request[] => [
  { id: 0, who: 1, kind: 0, days: 2, left: 6, answer: null },
  { id: 1, who: 3, kind: 1, days: 1, left: 28, answer: null },
]
/** Minutes after midnight each person clocked in; null = not yet. Work starts at 10:30. */
export const CLOCKED: (number | null)[] = [618, 625, 641, null]
export const START_WORK = 630

/** Sample rule: dentists earn half of the treatment fee. */
export const DF = 0.5
