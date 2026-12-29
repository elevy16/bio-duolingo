import { useMemo, useState } from 'react'
import type { CompareMap } from '../types'
import { shuffle } from './Games'

/** The map as one card per column. `filled` hides every cell not in the set. */
export function MapView({ map, filled, onCell }: { map: CompareMap; filled?: Set<string>; onCell?: (text: string) => void }) {
  return (
    <>
      {map.columns.map((col) => (
        <div key={col.name} className="mapcol">
          <h3>{col.name}</h3>
          {col.cells.map((cell, i) => (
            <div key={cell} className="maprow">
              <span className="small-text">{map.labels[i]}</span>
              {!filled || filled.has(cell) ? (
                <span>{cell}</span>
              ) : (
                <button className="slot" onClick={() => onCell?.(cell)} aria-label={`${col.name}, ${map.labels[i]}: empty`}>?</button>
              )}
            </div>
          ))}
        </div>
      ))}
    </>
  )
}

/** Fill the empty map one row at a time: pick a tile, then tap the box it belongs in. */
export function MapFill({ map, onDone }: { map: CompareMap; onDone: (missed: boolean) => void }) {
  const rows = useMemo(() => map.labels.map((_, i) => shuffle(map.columns.map((c) => c.cells[i]))), [map])
  const [filled, setFilled] = useState(new Set<string>())
  const [picked, setPicked] = useState<string | null>(null)
  const [wrong, setWrong] = useState(false)
  const [missed, setMissed] = useState(false)
  const row = rows.findIndex((r) => r.some((t) => !filled.has(t)))

  const place = (cell: string) => {
    if (!picked) return
    if (cell !== picked) {
      setWrong(true)
      return setMissed(true)
    }
    setFilled(new Set(filled).add(cell))
    setPicked(null)
    setWrong(false)
  }

  return (
    <div className="card">
      <h2>Rebuild the map</h2>
      <p className="small-text">Pick an answer, then tap the empty box where it belongs.</p>
      {row >= 0 ? (
        <div className="bank">
          <p className="q">{map.labels[row]}</p>
          {rows[row].filter((t) => !filled.has(t)).map((t) => (
            <button key={t} className={`option small-text ${picked === t ? 'sel' : ''}`} onClick={() => { setPicked(t); setWrong(false) }}>{t}</button>
          ))}
          {wrong && <p className="example">Not that box. Which type does it describe?</p>}
        </div>
      ) : (
        <p className="example"><b>Whole map rebuilt.</b> Now say the story.</p>
      )}
      <MapView map={map} filled={filled} onCell={place} />
      {row < 0 && <button className="go" onClick={() => onDone(missed)}>Tell the story</button>}
    </div>
  )
}
