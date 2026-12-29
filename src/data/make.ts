import type { BuildGoal, Chunk, CompareMap, LabelRound, LearnChunk, Node, Pair, Question, Step } from '../types'

/** A question as: what is asked, the right answer, the wrong ones, and why. */
export type Q = [q: string, right: string, wrong: string[], why: string]
/** A spot-the-mistake as: the false sentence, two true ones, and why. */
export type Mistake = [wrong: string, true1: string, true2: string, why: string]

export interface Spec {
  id: string
  title: string
  stage?: Node['stage']
  plate: Node['plate']
  branches: Node['branches']
  words: [term: string, meaning: string][]
  mystery: [q: string, reveal: string]
  learns: Omit<LearnChunk, 'kind'>[]
  whole: { link: string; map: CompareMap; story: Step[]; ask: string; model: string; points: string[] }
  extra?: Chunk[]
  order: { task: string; items: string[] }[]
  label: LabelRound[]
  build?: BuildGoal[]
  predict: Q[]
  spot: Mistake[]
  quiz: Q[]
  teach: [q: string, model: string, points: string[]][]
  case: { title: string; story: string; items: Q[] }
}

export function makeNode(s: Spec): Node {
  const k = (name: string) => `${s.id}-${name}`
  // The right answer moves around so its position never gives it away.
  const ask = (list: Q[], tag: string): Question[] =>
    list.map(([q, right, wrong, why], i) => {
      const answer = (i + tag.length) % (wrong.length + 1)
      const options = [...wrong]
      options.splice(answer, 0, right)
      return { id: k(`${tag}${i}`), q, options, answer, why }
    })
  const words: Pair[] = s.words.map(([term, meaning]) => ({ term, meaning }))
  const { story, ...whole } = s.whole
  return {
    id: s.id,
    title: s.title,
    stage: s.stage ?? 3,
    plate: s.plate,
    branches: s.branches,
    terms: words.map((w) => w.term),
    chunks: [
      { kind: 'mystery', id: k('mystery'), title: 'The opening mystery', q: s.mystery[0], reveal: s.mystery[1] },
      ...s.learns.map((l): Chunk => ({ kind: 'learn', ...l, id: k(l.id) })),
      {
        kind: 'learn', id: k('whole'), title: 'The whole picture', branch: 'root', ...whole,
        steps: [{ title: 'The map', text: 'Side by side. Look at what differs. Next you will rebuild this from memory.', showMap: true }, ...story],
      },
      { kind: 'match', id: k('match'), title: 'Matching game', pairs: words },
      { kind: 'cards', id: k('cards'), title: 'Flashcards: key words', cards: words },
      ...(s.extra ?? []),
      { kind: 'order', id: k('order'), title: 'Put it in order', rounds: s.order },
      { kind: 'label', id: k('label'), title: 'Label it', rounds: s.label },
      { kind: 'predict', id: k('predict'), title: 'Predict it', items: ask(s.predict, 'p') },
      { kind: 'spot', id: k('spot'), title: 'Spot the mistake', items: ask(s.spot.map(([w, a, b, why]): Q => ['Which sentence is wrong?', w, [a, b], why]), 'sp') },
      { kind: 'quiz', id: k('quiz'), title: 'Test questions', items: ask(s.quiz, 'quiz') },
      { kind: 'teach', id: k('teach'), title: 'Say it back', prompts: s.teach.map(([q, model, points]) => ({ q, model, points })) },
      { kind: 'case', id: k('case'), title: s.case.title, story: s.case.story, items: ask(s.case.items, 'case') },
    ],
  }
}
