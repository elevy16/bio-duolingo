import type { Chunk, Node, Recall } from '../types'
import { amino } from './amino'
import { border } from './border'
import { carbon } from './carbon'
import { crossing } from './crossing'
import { dna } from './dna'
import { endo } from './endo'
import { energy } from './energy'
import { enzymes } from './enzymes'
import { folding } from './folding'
import { genes } from './genes'
import { jobs } from './jobs'
import { life } from './life'
import { lipids } from './lipids'
import { memory } from './memory'
import { nucleic } from './nucleic'
import { polymers } from './polymers'
import { pumps } from './pumps'
import { sugar } from './sugar'
import { vesicles } from './vesicles'
import { water } from './water'

/** Each node's teach-back becomes “From memory”: its review-sheet questions, then the explain-it prompts. */
function withMemory(n: Node): Node {
  const chunks = n.chunks.map((c): Chunk => {
    if (c.kind !== 'teach') return c
    const items: Recall[] = [
      ...memory[n.id].map(([id, q, a]) => ({ id, q, a })),
      ...c.prompts.map((p, i) => ({ id: `${n.id}-t${i}`, q: p.q, a: p.model })),
    ]
    return { kind: 'memory', id: `${n.id}-memory`, title: 'From memory', items }
  })
  return { ...n, chunks }
}

/** In path order within each stage. */
export const nodes = [life, water, carbon, energy, enzymes, polymers, amino, folding, jobs, nucleic, lipids, border, crossing, pumps, vesicles, endo, sugar, genes, dna].map(withMemory)

export const recallItems: Recall[] = nodes.flatMap((n) => n.chunks.flatMap((c) => (c.kind === 'memory' ? c.items : [])))
