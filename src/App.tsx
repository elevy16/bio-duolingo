import { useEffect, useRef, useState } from 'react'
import { Build, Cards, Label, Match, Order } from './components/Games'
import { Learn } from './components/Learn'
import { Icon, Plate } from './components/Plates'
import { Questions } from './components/Questions'
import { TeachBack } from './components/TeachBack'
import { nodes } from './data'
import { complete, load, parse, save, setFlag } from './progress'
import type { Chunk } from './types'

const kindName: Record<Chunk['kind'], string> = {
  mystery: 'Mystery', learn: 'Learn', match: 'Matching', cards: 'Flashcards', build: 'Build it',
  label: 'Label it', order: 'Order', predict: 'Predict it', spot: 'Spot it', quiz: 'Practice', teach: 'Teach-back', case: 'Case file',
}

const stages = [
  { stage: 1, name: 'Rank 1 · Protocell · Lectures 1–4' },
  { stage: 2, name: 'Rank 2 · Prokaryote · Lectures 5–6' },
  { stage: 3, name: 'Rank 3 · Eukaryote · Lectures 7 on' },
]

type View = { at: 'path' } | { at: 'node'; id: string } | { at: 'chunk'; id: string } | { at: 'back' } | { at: 'more' }

export default function App() {
  const [progress, setProgress] = useState(load)
  const [view, setView] = useState<View>({ at: 'path' })
  const file = useRef<HTMLInputElement>(null)
  useEffect(() => { save(progress) }, [progress])
  useEffect(() => { window.scrollTo(0, 0) }, [view])

  // Chunk ids are unique across nodes, so a chunk id is enough to find its node.
  const nodeOf = (chunkId: string) => nodes.find((n) => n.chunks.some((c) => c.id === chunkId))!
  const node = view.at === 'node' ? nodes.find((n) => n.id === view.id) : view.at === 'chunk' ? nodeOf(view.id) : undefined
  const chunks = node?.chunks ?? []
  const countOf = (cs: Chunk[]) => cs.filter((c) => progress.done[c.id]).length
  const flagged = nodes.flatMap((n) => n.chunks).filter((c) => progress.flags[c.id])
  const next = chunks.find((c) => !progress.done[c.id])

  const finish = (c: Chunk) => (shaky: boolean) => {
    setProgress((p) => setFlag(complete(p, c.id), c.id, shaky))
    setView({ at: 'node', id: nodeOf(c.id).id })
  }

  const row = (c: Chunk) => (
    <button key={c.id} className={`row ${progress.done[c.id] ? 'done' : ''}`} onClick={() => setView({ at: 'chunk', id: c.id })}>
      <span className="mark">{progress.done[c.id] ? '✓' : '○'}</span>
      <span className="name">{c.title}{progress.flags[c.id] && <i className="flag"> ↩ come back</i>}</span>
      <span className="kind">{kindName[c.kind]}</span>
    </button>
  )

  const body = (c: Chunk) => {
    const done = finish(c)
    const toNode = () => setView({ at: 'node', id: nodeOf(c.id).id })
    const flag = () => setProgress((p) => setFlag(p, c.id, true))
    switch (c.kind) {
      case 'mystery': return <TeachBack q={c.q} model={c.reveal} points={['I made a real guess']} onDone={done} onNotYet={toNode} />
      case 'learn': return <Learn node={nodeOf(c.id)} chunk={c} onDone={done} onShaky={flag} />
      case 'match': return <Match pairs={c.pairs} onDone={done} />
      case 'cards': return <Cards cards={c.cards} onDone={done} />
      case 'order': return <Order rounds={c.rounds} onDone={done} />
      case 'build': return <Build tray={c.tray} goals={c.goals} onDone={done} />
      case 'label': return <Label rounds={c.rounds} onDone={done} />
      case 'predict': return <Questions items={c.items} onDone={done} />
      case 'spot': return <Questions items={c.items} onDone={done} />
      case 'quiz': return <Questions items={c.items} askWhy onDone={done} />
      case 'case': return <><p className="link">{c.story}</p><Questions items={c.items} askWhy onDone={done} /></>
      case 'teach': return <TeachSet prompts={c.prompts} onDone={done} onNotYet={() => { flag(); toNode() }} />
    }
  }

  const exportIt = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(progress)], { type: 'application/json' }))
    a.download = 'bio-path-progress.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }
  const importIt = async (f?: File) => {
    if (!f) return
    const p = parse(await f.text())
    if (confirm(`Replace your progress with this file (${p.xp} XP)?`)) setProgress(p)
  }

  const current = view.at === 'chunk' ? chunks.find((c) => c.id === view.id) : undefined

  return (
    <div className="app">
      <header>
        {view.at === 'chunk' || view.at === 'node' ? (
          <button className="back" onClick={() => setView(view.at === 'chunk' ? { at: 'node', id: nodeOf(view.id).id } : { at: 'path' })}>‹ Back</button>
        ) : <b>BioLingo</b>}
        <span className="xp">{progress.xp} XP</span>
      </header>

      <main>
        {view.at === 'path' && (
          <>
            <h1>Contents</h1>
            {stages.map((st) => {
              const inStage = nodes.filter((n) => n.stage === st.stage)
              return (
                <section key={st.name}>
                  <h3 className={inStage.length ? 'rank' : 'rank dim'}>{st.name}{inStage.length ? '' : ' · later'}</h3>
                  {inStage.length > 0 && (
                    <div className="plates">
                      {inStage.map((n, i) => (
                        <button key={n.id} className="plate" onClick={() => setView({ at: 'node', id: n.id })} aria-label={`${n.title}, ${countOf(n.chunks)} of ${n.chunks.length} done`}>
                          <Plate name={n.plate} progress={countOf(n.chunks) / n.chunks.length} />
                          <span><b>{n.title}</b><span className="small-text">Plate {i + 1} · {countOf(n.chunks)} of {n.chunks.length}</span></span>
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )
            })}
          </>
        )}

        {view.at === 'node' && node && (
          <>
            <h1>{node.title}</h1>
            {next && <button className="go" onClick={() => setView({ at: 'chunk', id: next.id })}>Next: {next.title}</button>}
            <div className="listhead"><h2>Chunks</h2><span>{countOf(chunks)} of {chunks.length} done</span></div>
            {chunks.map(row)}
          </>
        )}

        {current && (
          <>
            <h1>{current.title}</h1>
            <div key={current.id}>{body(current)}</div>
          </>
        )}

        {view.at === 'back' && (
          <>
            <h1>Come back</h1>
            {flagged.length ? flagged.map(row) : <p>Nothing waiting. Things you mark as shaky, or miss along the way, show up here.</p>}
          </>
        )}

        {view.at === 'more' && (
          <>
            <h1>More</h1>
            <p>Your progress is saved on this device only. Export it to move it to another device.</p>
            <button className="go" onClick={exportIt}>Export progress</button>
            <button className="plain" onClick={() => file.current?.click()}>Import progress</button>
            <input ref={file} type="file" accept="application/json" hidden onChange={(e) => importIt(e.target.files?.[0])} />
          </>
        )}
      </main>

      <nav>
        <button className={view.at === 'back' || view.at === 'more' ? '' : 'on'} onClick={() => setView({ at: 'path' })}><Icon name="path" /><span>Path</span></button>
        <button className={view.at === 'back' ? 'on' : ''} onClick={() => setView({ at: 'back' })}><Icon name="back" /><span>Come back{flagged.length ? ` (${flagged.length})` : ''}</span></button>
        <button className={view.at === 'more' ? 'on' : ''} onClick={() => setView({ at: 'more' })}><Icon name="more" /><span>More</span></button>
      </nav>
    </div>
  )
}

function TeachSet({ prompts, onDone, onNotYet }: { prompts: { q: string; model: string; points: string[] }[]; onDone: (shaky: boolean) => void; onNotYet: () => void }) {
  const [i, setI] = useState(0)
  const [shaky, setShaky] = useState(false)
  const p = prompts[i]
  return (
    <>
      <p className="small-text">{i + 1} of {prompts.length}</p>
      <TeachBack
        key={i}
        {...p}
        onNotYet={onNotYet}
        onDone={(s) => {
          if (i + 1 === prompts.length) return onDone(shaky || s)
          setShaky(shaky || s)
          setI(i + 1)
        }}
      />
    </>
  )
}
