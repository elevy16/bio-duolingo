import { useState } from 'react'
import { getKey, grade as askAI, type Grade } from '../grade'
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
  const [checking, setChecking] = useState(false)
  const [ai, setAi] = useState<Grade | null>(null)
  const [error, setError] = useState('')
  const q = queue[0]
  if (!q) return null

  const check = async () => {
    setChecking(true)
    setError('')
    try { setAi(await askAI(q.q, q.a, answer)) }
    catch (e) { setError(e instanceof Error ? e.message : 'The AI check did not work this time.') }
    setChecking(false)
    setShown(true)
  }

  const grade = (right: boolean) => {
    if (!tried[q.id]) onAnswer(q.id, right)
    setTried({ ...tried, [q.id]: true })
    if (!right) setMissed(true)
    const rest = right ? queue.slice(1) : [...queue.slice(1), q]
    if (!rest.length) return onDone(missed || !right)
    setQueue(rest)
    setAnswer('')
    setShown(false)
    setAi(null)
    setError('')
    window.scrollTo(0, 0)
  }

  return (
    <div className="card">
      <p className="small-text">{queue.length} to go</p>
      <p className="q">{q.q}</p>
      <textarea
        rows={4}
        value={answer}
        disabled={checking}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Write it from memory, or say it out loud."
        aria-label="Your answer"
      />
      {!shown ? (
        <>
          {getKey()
            ? <button className="go" disabled={!answer.trim() || checking} onClick={check}>{checking ? 'Checking…' : 'Check my answer'}</button>
            : <button className="go" disabled={!answer.trim()} onClick={() => setShown(true)}>Show the answer</button>}
          <button className="plain" disabled={checking} onClick={() => setShown(true)}>I said it out loud</button>
        </>
      ) : (
        <>
          {ai && <p className="ai" role="status"><b>{ai.right ? 'You got it.' : 'Not quite.'}</b> {ai.feedback}</p>}
          {error && <p className="story" role="alert">{error} Mark yourself this time.</p>}
          <p className="example"><b>Answer:</b> {q.a}</p>
          {ai ? (
            <>
              <button className="go" onClick={() => grade(ai.right)}>Next</button>
              <button className="plain" onClick={() => grade(!ai.right)}>{ai.right ? 'No, I missed some' : 'No, I had it'}</button>
            </>
          ) : (
            <>
              <button className="go" onClick={() => grade(true)}>I had it</button>
              <button className="amber" onClick={() => grade(false)}>I missed some</button>
            </>
          )}
        </>
      )}
    </div>
  )
}
