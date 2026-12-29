import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Diagram } from '../components/Diagrams'
import { describe, expect, it } from 'vitest'
import { nodes } from '../data'
import { matchRounds } from '../data/lipids'
import { addDays, complete, empty, isDue, isMastered, parse, remember, setFlag } from '../progress'
import { recallItems } from '../data'
import { memory } from '../data/memory'
import type { Chunk } from '../types'

it('chunk ids are unique across nodes, so progress never crosses over', () => {
  const ids = nodes.flatMap((n) => n.chunks.map((c) => c.id))
  expect(new Set(ids).size).toBe(ids.length)
})

describe.each(nodes)('no watering down: $title', (node) => {
  const text = (kinds: Chunk['kind'][]) =>
    JSON.stringify(node.chunks.filter((c) => kinds.includes(c.kind))).toLowerCase()

  it.each(node.terms)('"%s" is taught, matched and tested', (term) => {
    const t = term.toLowerCase()
    expect(text(['learn'])).toContain(t)
    expect(text(['match'])).toContain(t)
    expect(text(['cards'])).toContain(t)
    expect(text(['order', 'build', 'label', 'predict', 'spot', 'quiz', 'teach', 'memory', 'case'])).toContain(t)
  })

  it('has valid answers and reachable build and map tiles', () => {
    for (const c of node.chunks) {
      if (c.kind !== 'memory' && 'items' in c) for (const q of c.items) expect(q.options[q.answer]).toBeDefined()
      if (c.kind === 'build') for (const g of c.goals) for (const p of g.need) expect(c.tray).toContain(p)
      if (c.kind === 'learn' && c.map) {
        const cells = c.map.columns.flatMap((col) => col.cells)
        expect(new Set(cells).size).toBe(cells.length)
      }
    }
  })

  it('puts matching before flashcards', () => {
    const k = node.chunks.map((c) => c.kind)
    expect(k.indexOf('match')).toBeLessThan(k.indexOf('cards'))
  })

  it('matching rounds cover every pair', () => {
    const c = node.chunks.find((x) => x.kind === 'match')!
    if (c.kind === 'match') expect(matchRounds(c.pairs).flat()).toHaveLength(c.pairs.length)
  })
})

describe('honest progress', () => {
  it('pays XP once', () => {
    const p = complete(complete(empty(), 'a'), 'a')
    expect(p.xp).toBe(10)
  })
  it('a flag does not turn anything green', () => {
    const p = setFlag(empty(), 'a', true)
    expect(p.done.a).toBeUndefined()
    expect(setFlag(p, 'a', false).flags.a).toBeUndefined()
  })
  it('survives junk in storage', () => {
    expect(parse('nonsense')).toEqual(empty())
    expect(parse(null)).toEqual(empty())
  })
})

it('every "tap this" target exists in its drawing', () => {
  for (const c of nodes.flatMap((n) => n.chunks))
    if (c.kind === 'label')
      for (const r of c.rounds) {
        const html = renderToStaticMarkup(createElement(Diagram, { name: r.diagram, onSpot: () => {} }))
        for (const t of r.targets) expect(html, `${c.id} ${t.spot}`).toContain(`aria-label="diagram part ${t.spot}"`)
      }
})

describe('from memory', () => {
  it('asks every review question exactly once, in a node that exists', () => {
    const ids = recallItems.map((r) => r.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const rows of Object.values(memory)) for (const [id] of rows) expect(ids).toContain(id)
    for (const n of nodes) expect(n.chunks.some((c) => c.kind === 'memory')).toBe(true)
  })

  it('is mastered only after three separate days', () => {
    let p = remember(remember(empty(), 'x', true, '2026-12-28'), 'x', true, '2026-12-28')
    expect(p.mem.x.days).toHaveLength(1)
    expect(isDue(p, 'x', '2026-12-28')).toBe(false)
    expect(isDue(p, 'x', '2026-12-29')).toBe(true)
    p = remember(p, 'x', true, '2026-12-29')
    expect(p.mem.x.due).toBe('2027-01-01')
    expect(isMastered(p, 'x')).toBe(false)
    p = remember(p, 'x', true, '2027-01-01')
    expect(isMastered(p, 'x')).toBe(true)
    p = remember(p, 'x', false, '2027-01-15')
    expect(isMastered(p, 'x')).toBe(false)
    expect(p.mem.x.due).toBe('2027-01-16')
  })

  it('keeps progress saved before this existed', () => {
    expect(parse('{"done":{"a":true},"flags":{},"xp":10}')).toEqual({ done: { a: true }, flags: {}, xp: 10, mem: {} })
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
})
