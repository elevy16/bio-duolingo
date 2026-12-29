import type { DrawingName } from './components/Drawings'

export type DiagramName =
  | DrawingName
  | 'families' | 'tree' | 'fattyAcid' | 'triglyceride' | 'satUnsat'
  | 'energy' | 'phospholipid' | 'steroid' | 'oilWater'
  | 'shapes' | 'mosaic' | 'boundary' | 'packing' | 'membraneLipids'

/** 'root' is the node itself; anything else is one of the node's branches. */
export type Branch = string

export interface Choice { options: string[]; answer: number }

/** One small screen of teaching: analogy or story first, then definition, visual, example. */
export interface Step {
  title: string
  story?: string
  text: string
  diagram?: DiagramName
  example?: string
  /** Show this chunk's side-by-side map. */
  showMap?: boolean
}

/** A side-by-side comparison, shown once and then rebuilt from memory. */
export interface CompareMap {
  labels: string[]
  columns: { name: string; cells: string[] }[]
}

export interface LearnChunk {
  kind: 'learn'
  id: string
  title: string
  branch: Branch
  link: string
  steps: Step[]
  map?: CompareMap
  ask: string
  model: string
  points: string[]
}

export interface Question extends Choice {
  id: string
  q: string
  why: string
}

/** A question answered with no choices. */
export interface Recall { id: string; q: string; a: string }

export interface Pair { term: string; meaning: string }

export type Chunk =
  | LearnChunk
  | { kind: 'mystery'; id: string; title: string; q: string; reveal: string }
  | { kind: 'match'; id: string; title: string; pairs: Pair[] }
  | { kind: 'cards'; id: string; title: string; cards: Pair[] }
  | { kind: 'order'; id: string; title: string; rounds: { task: string; items: string[] }[] }
  | { kind: 'build'; id: string; title: string; tray: PartId[]; goals: BuildGoal[] }
  | { kind: 'label'; id: string; title: string; rounds: LabelRound[] }
  | { kind: 'predict'; id: string; title: string; items: Question[] }
  | { kind: 'spot'; id: string; title: string; items: Question[] }
  | { kind: 'quiz'; id: string; title: string; items: Question[] }
  | { kind: 'teach'; id: string; title: string; prompts: { q: string; model: string; points: string[] }[] }
  | { kind: 'memory'; id: string; title: string; items: Recall[] }
  | { kind: 'case'; id: string; title: string; story: string; items: Question[] }

export type PartId = 'glycerol' | 'saturated' | 'unsaturated' | 'phosphate' | 'sugar'

export interface BuildGoal {
  task: string
  /** Parts needed, in any order. */
  need: PartId[]
  done: string
}

export interface LabelRound {
  diagram: DiagramName
  targets: { spot: string; prompt: string }[]
}

export interface Node {
  id: string
  title: string
  /** Which third of the course: 1 is Lectures 1–4, 2 is 5–6, 3 is 7 on. */
  stage: 1 | 2 | 3
  plate: 'lipid' | 'border' | 'crossing' | 'pumps' | 'vesicle' | 'endo' | 'sugar' | 'gene' | 'dna' | 'life' | 'water' | 'carbon' | 'energy' | 'enzyme' | 'polymer' | 'amino' | 'fold' | 'work' | 'nucleic'
  branches: { id: Branch; name: string }[]
  terms: string[]
  chunks: Chunk[]
}
