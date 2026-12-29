export interface Progress {
  done: Record<string, true>
  flags: Record<string, true>
  xp: number
}

export const XP_PER_CHUNK = 10
const KEY = 'bio-path-progress-v1'

export const empty = (): Progress => ({ done: {}, flags: {}, xp: 0 })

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

export function parse(raw: string | null): Progress {
  try {
    const v = JSON.parse(raw ?? '')
    if (v && typeof v.done === 'object' && typeof v.flags === 'object' && typeof v.xp === 'number') return v
  } catch { /* unreadable: start fresh */ }
  return empty()
}

export const load = () => parse(localStorage.getItem(KEY))
export const save = (p: Progress) => localStorage.setItem(KEY, JSON.stringify(p))
