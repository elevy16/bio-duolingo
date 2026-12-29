/** The days a question was answered right from memory, and when it returns. Days are YYYY-MM-DD. */
export interface Memory { days: string[]; due: string }

export const MASTERY_DAYS = 3

export interface Progress {
  done: Record<string, true>
  flags: Record<string, true>
  xp: number
  mem: Record<string, Memory>
}

export const XP_PER_CHUNK = 10
const KEY = 'bio-path-progress-v1'

export const empty = (): Progress => ({ done: {}, flags: {}, xp: 0, mem: {} })

/** Green only for finished work. XP is paid once per chunk. */
export function complete(p: Progress, id: string): Progress {
  if (p.done[id]) return p
  return { ...p, done: { ...p.done, [id]: true }, xp: p.xp + XP_PER_CHUNK }
}

/** Come-back flag, separate from done. */
export function setFlag(p: Progress, id: string, on: boolean): Progress {
  const flags = { ...p.flags }
  if (on) flags[id] = true
  else delete flags[id]
  return { ...p, flags }
}

export const dayOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function addDays(day: string, n: number) {
  const [y, m, d] = day.split('-').map(Number)
  return dayOf(new Date(y, m - 1, d + n))
}

/** Right: back after 1 day, then 3, then every 14. Missed: back tomorrow, and a mastered one loses its mastery. */
export function remember(p: Progress, id: string, right: boolean, today: string): Progress {
  const was = p.mem[id]?.days ?? []
  const days = !right ? was.slice(0, MASTERY_DAYS - 1) : was.includes(today) ? was : [...was, today]
  const wait = !right ? 1 : days.length === 1 ? 1 : days.length === 2 ? 3 : 14
  return { ...p, mem: { ...p.mem, [id]: { days, due: addDays(today, wait) } } }
}

export const isDue = (p: Progress, id: string, today: string) => !!p.mem[id] && p.mem[id].due <= today
export const isMastered = (p: Progress, id: string) => (p.mem[id]?.days.length ?? 0) >= MASTERY_DAYS

export function parse(raw: string | null): Progress {
  try {
    const v = JSON.parse(raw ?? '')
    if (v && typeof v.done === 'object' && typeof v.flags === 'object' && typeof v.xp === 'number') return { ...v, mem: v.mem ?? {} }
  } catch { /* unreadable: start fresh */ }
  return empty()
}

export const load = () => parse(localStorage.getItem(KEY))
export const save = (p: Progress) => localStorage.setItem(KEY, JSON.stringify(p))
