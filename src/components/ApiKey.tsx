import { useState } from 'react'
import { getKey, saveKey } from '../grade'

/** The key is never shown again once saved, and never leaves this device except to go to Anthropic. */
export function ApiKey() {
  const [has, setHas] = useState(() => !!getKey())
  const [value, setValue] = useState('')
  return (
    <div className="card aikey">
      <h2>AI grading</h2>
      {has ? (
        <>
          <p>On. In “From memory” and Today, Claude checks what you write.</p>
          <button className="plain" onClick={() => { saveKey(''); setHas(false) }}>Remove key from this device</button>
        </>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (!value.trim()) return; saveKey(value.trim()); setValue(''); setHas(true) }}>
          <p>Paste your Claude API key. It is saved on this device only.</p>
          <input type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} aria-label="Claude API key" placeholder="sk-ant-…" />
          <button className="go" type="submit" disabled={!value.trim()}>Turn on AI grading</button>
        </form>
      )}
      <p className="small-text">Each check costs about a cent or less from your API credits.</p>
    </div>
  )
}
