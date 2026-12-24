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
