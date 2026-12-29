import { useMemo, useState } from 'react'
import { matchRounds } from '../data/lipids'
import type { BuildGoal, LabelRound, Pair, PartId } from '../types'
import { Diagram, Molecule, partName } from './Diagrams'

export function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

export function Match({ pairs, onDone }: { pairs: Pair[]; onDone: (shaky: boolean) => void }) {
  const rounds = useMemo(() => matchRounds(shuffle(pairs)), [pairs])
  const [r, setR] = useState(0)
  const meanings = useMemo(() => shuffle(rounds[r]), [rounds, r])
  const [term, setTerm] = useState<string | null>(null)
  const [solved, setSolved] = useState<string[]>([])
  const [wrong, setWrong] = useState<string | null>(null)

  const choose = (m: string) => {
    if (!term) return
    if (term !== m) return setWrong(m)
    const now = [...solved, m]
    setSolved(now)
    setTerm(null)
    setWrong(null)
    if (now.length === rounds[r].length) {
      if (r + 1 === rounds.length) return onDone(false)
      setR(r + 1)
      setSolved([])
    }
  }

  return (
    <div className="card">
      <p className="small-text">Round {r + 1} of {rounds.length}. Tap a word, then its meaning.</p>
      <div className="match">
        <div>
          {rounds[r].map((p) => (
            <button key={p.term} disabled={solved.includes(p.term)} className={`option ${term === p.term ? 'sel' : ''} ${solved.includes(p.term) ? 'right' : ''}`} onClick={() => { setTerm(p.term); setWrong(null) }}>{p.term}</button>
          ))}
        </div>
        <div>
          {meanings.map((p) => (
            <button key={p.term} disabled={solved.includes(p.term)} className={`option small-text ${wrong === p.term ? 'wrong' : ''} ${solved.includes(p.term) ? 'right' : ''}`} onClick={() => choose(p.term)}>{p.meaning}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Cards({ cards, onDone }: { cards: Pair[]; onDone: (shaky: boolean) => void }) {
  const [queue, setQueue] = useState(() => shuffle(cards))
  const [flipped, setFlipped] = useState(false)
  const [missed, setMissed] = useState(false)
  const c = queue[0]
  if (!c) return null
  const answer = (knew: boolean) => {
    const rest = knew ? queue.slice(1) : [...queue.slice(1), c]
    if (!knew) setMissed(true)
    if (!rest.length) return onDone(missed)
    setQueue(rest)
    setFlipped(false)
  }
  return (
    <div className="card">
      <p className="small-text">{queue.length} left. Say the meaning out loud, then flip.</p>
      <button className="flash" onClick={() => setFlipped(!flipped)}>{flipped ? c.meaning : c.term}</button>
      {flipped ? (
        <>
          <button className="go" onClick={() => answer(true)}>I knew it</button>
          <button className="amber" onClick={() => answer(false)}>Again later</button>
        </>
      ) : (
        <button className="go" onClick={() => setFlipped(true)}>Flip</button>
      )}
    </div>
  )
}

const same = (a: PartId[], b: PartId[]) => [...a].sort().join() === [...b].sort().join()

export function Build({ tray, goals, onDone }: { tray: PartId[]; goals: BuildGoal[]; onDone: (shaky: boolean) => void }) {
  const [g, setG] = useState(0)
  const [parts, setParts] = useState<PartId[]>([])
  const [result, setResult] = useState<'right' | 'wrong' | null>(null)
  const [missed, setMissed] = useState(false)
  const goal = goals[g]
  const add = (p: PartId) => {
    if (parts.length >= 4) return
    setParts([...parts, p])
    setResult(null)
  }
  const check = () => {
    const ok = same(parts, goal.need)
    setResult(ok ? 'right' : 'wrong')
    if (!ok) setMissed(true)
  }
  const next = () => {
    if (g + 1 === goals.length) return onDone(missed)
    setG(g + 1)
    setParts([])
    setResult(null)
  }
  return (
    <div className="card">
      <p className="small-text">Build {g + 1} of {goals.length}</p>
      <p className="q">{goal.task}</p>
      <Molecule parts={parts} />
      {result !== 'right' && (
        <div className="tray">
          {tray.map((p) => <button key={p} className="part" onClick={() => add(p)}>+ {partName[p]}</button>)}
        </div>
      )}
      {result === 'wrong' && <p className="example">Not yet. How many tails does it need, and what kind? Clear it and try again.</p>}
      {result === 'right' ? (
        <>
          <p className="example"><b>Built it.</b> {goal.done}</p>
          <button className="go" onClick={next}>Continue</button>
        </>
      ) : (
        <>
          <button className="go" disabled={!parts.length} onClick={check}>Check</button>
          <button className="plain" onClick={() => { setParts([]); setResult(null) }}>Clear</button>
        </>
      )}
    </div>
  )
}

export function Label({ rounds, onDone }: { rounds: LabelRound[]; onDone: (shaky: boolean) => void }) {
  const all = rounds.flatMap((r) => r.targets.map((t) => ({ ...t, diagram: r.diagram })))
  const [i, setI] = useState(0)
  const [wrong, setWrong] = useState(false)
  const [missed, setMissed] = useState(false)
  const t = all[i]
  const tap = (spot: string) => {
    if (spot !== t.spot) {
      setWrong(true)
      return setMissed(true)
    }
    setWrong(false)
    if (i + 1 === all.length) return onDone(missed)
    setI(i + 1)
  }
  return (
    <div className="card">
      <p className="small-text">{i + 1} of {all.length}</p>
      <p className="q">{t.prompt}</p>
      <Diagram name={t.diagram} onSpot={tap} />
      {wrong && <p className="example">That is a different part. Try again.</p>}
    </div>
  )
}

/** Tap the steps in the order they happen. */
export function Order({ rounds, onDone }: { rounds: { task: string; items: string[] }[]; onDone: (shaky: boolean) => void }) {
  const [r, setR] = useState(0)
  const mixed = useMemo(() => shuffle(rounds[r].items), [rounds, r])
  const [n, setN] = useState(0)
  const [wrong, setWrong] = useState<string | null>(null)
  const [missed, setMissed] = useState(false)
  const { task, items } = rounds[r]
  const tap = (t: string) => {
    if (t !== items[n]) {
      setMissed(true)
      return setWrong(t)
    }
    setWrong(null)
    setN(n + 1)
  }
  const next = () => {
    if (r + 1 === rounds.length) return onDone(missed)
    setR(r + 1)
    setN(0)
  }
  return (
    <div className="card">
      <p className="small-text">{r + 1} of {rounds.length}. Tap what comes first, then the next.</p>
      <p className="q">{task}</p>
      <ol>{items.slice(0, n).map((t) => <li key={t}>{t}</li>)}</ol>
      {mixed.filter((t) => items.indexOf(t) >= n).map((t) => (
        <button key={t} className={`option ${wrong === t ? 'wrong' : ''}`} onClick={() => tap(t)}>{t}</button>
      ))}
      {n === items.length && <button className="go" onClick={next}>Continue</button>}
    </div>
  )
}
