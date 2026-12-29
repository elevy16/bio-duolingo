import { useState } from 'react'
import type { LearnChunk, Node } from '../types'
import { MapFill, MapView } from './CompareMap'
import { Diagram } from './Diagrams'
import { TeachBack } from './TeachBack'

export function Learn({ node, chunk, onDone, onShaky }: { node: Node; chunk: LearnChunk; onDone: (shaky: boolean) => void; onShaky: () => void }) {
  const [i, setI] = useState(0)
  const [rebuilt, setRebuilt] = useState(false)
  const [missed, setMissed] = useState(false)
  const step = chunk.steps[i]
  return (
    <>
      <div className="here" aria-label="You are here">
        <span className={chunk.branch === 'root' ? 'on' : ''}>{node.title}</span>
        <em>›</em>
        {node.branches.map((b) => <span key={b.id} className={chunk.branch === b.id ? 'on' : ''}>{b.name}</span>)}
      </div>
      {i === 0 && <p className="link">{chunk.link}</p>}
      {step ? (
        <div className="card" key={i}>
          <h2>{step.title}</h2>
          {step.story && <p className="story">{step.story}</p>}
          <p>{step.text}</p>
          {step.showMap && chunk.map && <MapView map={chunk.map} />}
          {step.diagram && <Diagram name={step.diagram} />}
          {step.example && <p className="example"><b>Example:</b> {step.example}</p>}
          <button className="go" onClick={() => setI(i + 1)}>{i + 1 < chunk.steps.length ? 'Turn the page' : 'My turn'}</button>
        </div>
      ) : chunk.map && !rebuilt ? (
        <MapFill map={chunk.map} onDone={(m) => { setMissed(m); setRebuilt(true) }} />
      ) : (
        <TeachBack q={chunk.ask} model={chunk.model} points={chunk.points} onDone={(s) => onDone(s || missed)} onNotYet={() => { onShaky(); setRebuilt(false); setI(0) }} />
      )}
    </>
  )
}
