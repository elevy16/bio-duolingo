import { useState } from 'react'

interface Props {
  q: string
  model: string
  points: string[]
  onDone: (shaky: boolean) => void
  onNotYet: () => void
}

/** Answer first, then see the perfect answer and tick what you really said. */
export function TeachBack({ q, model, points, onDone, onNotYet }: Props) {
  const [answer, setAnswer] = useState('')
  const [shown, setShown] = useState(false)
  const [ticks, setTicks] = useState<Record<number, boolean>>({})
  const all = points.every((_, i) => ticks[i])
  return (
    <div className="card">
      <h2>Your turn</h2>
      <p>{q}</p>
      <textarea
        rows={4}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Say it out loud. Use the keyboard mic to dictate if you like."
        aria-label="Your answer"
      />
      {!shown ? (
        <>
          <button className="go" disabled={!answer.trim()} onClick={() => setShown(true)}>Show the perfect answer</button>
          <button className="plain" onClick={() => setShown(true)}>I said it out loud</button>
        </>
      ) : (
        <>
          <p className="example"><b>Perfect answer:</b> {model}</p>
          <p className="small-text">Tick only what you actually said.</p>
          {points.map((pt, i) => (
            <label key={pt} className="tick">
              <input type="checkbox" checked={!!ticks[i]} onChange={(e) => setTicks({ ...ticks, [i]: e.target.checked })} />
              {pt}
            </label>
          ))}
          <button className="go" disabled={!all} onClick={() => onDone(false)}>I got it all</button>
          <button className="amber" disabled={!all} onClick={() => onDone(true)}>Got it, but shaky: come back</button>
          <button className="plain" onClick={onNotYet}>Not yet: teach me again</button>
        </>
      )}
    </div>
  )
}
