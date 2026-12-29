import { useState } from 'react'
import type { Recall } from '../types'

interface Props {
  items: Recall[]
  /** Called for the first try at each question only: a retry right after seeing the answer is not memory. */
  onAnswer: (id: string, right: boolean) => void
  onDone: (missedAny: boolean) => void
}

/** Write it with no choices, compare, and repeat the misses until each one is had. */
export function FromMemory({ items, onAnswer, onDone }: Props) {
  const [queue, setQueue] = useState(items)
  const [tried, setTried] = useState<Record<string, true>>({})
  const [answer, setAnswer] = useState('')
  const [shown, setShown] = useState(false)
  const [missed, setMissed] = useState(false)
  const q = queue[0]
  if (!q) return null

  const grade = (right: boolean) => {
    if (!tried[q.id]) onAnswer(q.id, right)
    setTried({ ...tried, [q.id]: true })
    if (!right) setMissed(true)
    const rest = right ? queue.slice(1) : [...queue.slice(1), q]
    if (!rest.length) return onDone(missed || !right)
    setQueue(rest)
    setAnswer('')
    setShown(false)
    window.scrollTo(0, 0)
  }

  return (
    <div className="card">
      <p className="small-text">{queue.length} to go</p>
      <p className="q">{q.q}</p>
      <textarea
        rows={4}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Write it from memory, or say it out loud."
        aria-label="Your answer"
      />
      {!shown ? (
        <>
          <button className="go" disabled={!answer.trim()} onClick={() => setShown(true)}>Show the answer</button>
          <button className="plain" onClick={() => setShown(true)}>I said it out loud</button>
        </>
      ) : (
        <>
          <p className="example"><b>Answer:</b> {q.a}</p>
          <button className="go" onClick={() => grade(true)}>I had it</button>
          <button className="amber" onClick={() => grade(false)}>I missed some</button>
        </>
      )}
    </div>
  )
}
