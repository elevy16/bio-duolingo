import { useState } from 'react'
import type { Question } from '../types'

/** Missed questions come back at the end. Done only when every one is right. */
export function Questions({ items, askWhy, onDone }: { items: Question[]; askWhy?: boolean; onDone: (shaky: boolean) => void }) {
  const [queue, setQueue] = useState(items)
  const [picked, setPicked] = useState<number | null>(null)
  const [why, setWhy] = useState('')
  const [checked, setChecked] = useState(false)
  const [missed, setMissed] = useState(false)
  const q = queue[0]
  if (!q) return null
  const right = picked === q.answer

  const next = () => {
    const rest = right ? queue.slice(1) : [...queue.slice(1), q]
    if (!rest.length) return onDone(missed)
    setQueue(rest)
    setPicked(null)
    setWhy('')
    setChecked(false)
  }

  return (
    <div className="card">
      <p className="small-text">{queue.length} to go</p>
      <p className="q">{q.q}</p>
      {q.options.map((o, i) => (
        <button
          key={o}
          disabled={checked}
          aria-pressed={picked === i}
          className={`option ${picked === i ? 'sel' : ''} ${checked && i === q.answer ? 'right' : ''} ${checked && picked === i && !right ? 'wrong' : ''}`}
          onClick={() => setPicked(i)}
        >
          {o}
        </button>
      ))}
      {askWhy && (
        <textarea rows={2} value={why} disabled={checked} onChange={(e) => setWhy(e.target.value)} placeholder="Why? Say it out loud or type it." aria-label="Why" />
      )}
      {!checked ? (
        <button className="go" disabled={picked === null} onClick={() => { setChecked(true); if (!right) setMissed(true) }}>Check</button>
      ) : (
        <>
          {right && <p className="stamp" role="status">Correct</p>}
          <p className="example">{!right && <b>Not this one. It will come back. </b>}{q.why}</p>
          <button className="go" onClick={next}>Continue</button>
        </>
      )}
    </div>
  )
}
