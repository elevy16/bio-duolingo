import type { DiagramName, PartId } from '../types'

import { Drawing } from './Drawings'

export interface Spots { onSpot?: (spot: string) => void; lit?: string[] }

export function Hot({ spot, onSpot, lit, children }: Spots & { spot: string; children: React.ReactNode }) {
  return (
    <g
      className={`${onSpot ? 'hot' : ''} ${lit?.includes(spot) ? 'lit' : ''}`}
      onClick={onSpot ? () => onSpot(spot) : undefined}
      role={onSpot ? 'button' : undefined}
      tabIndex={onSpot ? 0 : undefined}
      aria-label={onSpot ? `diagram part ${spot}` : undefined}
      onKeyDown={onSpot ? (e) => e.key === 'Enter' && onSpot(spot) : undefined}
    >
      {children}
    </g>
  )
}

export const hex = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => `${x + r * Math.cos((i * Math.PI) / 3)},${y + r * Math.sin((i * Math.PI) / 3)}`).join(' ')

/** One small membrane lipid: a head with two short tails, pointing down or up. */
export function Lipid({ x, y, up, bent, angle = 0 }: { x: number; y: number; up?: boolean; bent?: boolean; angle?: number }) {
  const d = up ? -1 : 1
  return (
    <g transform={angle ? `rotate(${angle} ${x} ${y})` : undefined}>
      <path d={`M${x - 3} ${y}v${d * 26}M${x + 3} ${y}${bent ? `v${d * 12}l8 ${d * 13}` : `v${d * 26}`}`} className="thin" />
      <circle cx={x} cy={y} r={6} className="head" />
    </g>
  )
}

/** A zigzag tail starting at x,y. A kinked tail bends part way. */
export function Tail({ x, y, kinked }: { x: number; y: number; kinked?: boolean }) {
  const pts: string[] = []
  let cy = y
  for (let i = 0; i <= 9; i++) {
    const bend = kinked && i > 4 ? (i - 4) * 9 : 0
    cy = y + bend
    pts.push(`${x + i * 18},${cy + (i % 2 ? -7 : 7)}`)
  }
  return (
    <>
      <polyline points={pts.join(' ')} className="tail" />
      <polyline points={pts.join(' ')} className="hit" />
    </>
  )
}

export const Frame = ({ h, label, children }: { h: number; label: string; children: React.ReactNode }) => (
  <svg viewBox={`0 0 320 ${h}`} className="diagram" role="img" aria-label={label}>{children}</svg>
)

const Box = ({ x, y, w, t, on }: { x: number; y: number; w: number; t: string; on?: boolean }) => (
  <>
    <rect x={x} y={y} width={w} height={34} rx={8} className={on ? 'box on' : 'box'} />
    <text x={x + w / 2} y={y + 22} textAnchor="middle">{t}</text>
  </>
)

function Glycerol({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <>
      <rect x={x} y={y} width={30} height={h} rx={8} className="glycerol" />
      <text x={x + 15} y={y + h + 14} textAnchor="middle" className="small">glycerol</text>
    </>
  )
}

export function Diagram({ name, onSpot, lit }: { name: DiagramName } & Spots) {
  const s = { onSpot, lit }
  const row = (from: number, n: number, gap: number) => Array.from({ length: n }, (_, i) => from + i * gap)
  const ring = (cx: number, cy: number, r: number, n: number, inward: boolean) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 360) / n
      const x = cx + r * Math.cos((a * Math.PI) / 180)
      const y = cy + r * Math.sin((a * Math.PI) / 180)
      return <Lipid key={`${r}-${i}`} x={x} y={y} angle={inward ? a + 90 : a - 90} />
    })
  switch (name) {
    case 'shapes':
      return (
        <Frame h={150} label="A micelle, a bilayer sheet and a liposome">
          <Hot spot="micelle" {...s}>
            <circle cx={52} cy={62} r={38} className="pad" />
            {ring(52, 62, 34, 12, true)}
          </Hot>
          <Hot spot="bilayer" {...s}>
            <rect x={100} y={22} width={100} height={82} className="pad" />
            {row(110, 6, 16).map((x) => <Lipid key={x} x={x} y={34} />)}
            {row(110, 6, 16).map((x) => <Lipid key={x} x={x} y={92} up />)}
          </Hot>
          <Hot spot="liposome" {...s}>
            <circle cx={260} cy={62} r={55} className="pad" />
            {ring(260, 62, 52, 22, true)}
            {ring(260, 62, 18, 8, false)}
          </Hot>
          {!onSpot && (
            <>
              <text x={52} y={138} textAnchor="middle" className="small">micelle</text>
              <text x={150} y={138} textAnchor="middle" className="small">bilayer sheet</text>
              <text x={260} y={138} textAnchor="middle" className="small">liposome</text>
            </>
          )}
        </Frame>
      )
    case 'mosaic':
      return (
        <Frame h={170} label="A membrane: two layers of phospholipids with proteins, cholesterol and sugar chains">
          <Hot spot="head" {...s}>
            {[14, 34, 54, 134, 154, 254, 274, 294].map((x) => <Lipid key={x} x={x} y={52} />)}
          </Hot>
          <Hot spot="tails" {...s}>
            <rect x={6} y={90} width={60} height={28} className="pad" />
            {[14, 34, 54, 134, 154, 214, 254, 274, 294].map((x) => <Lipid key={x} x={x} y={120} up />)}
          </Hot>
          <Hot spot="integral" {...s}><rect x={70} y={38} width={48} height={96} rx={20} className="protein" /></Hot>
          <Hot spot="peripheral" {...s}><ellipse cx={144} cy={141} rx={30} ry={13} className="protein" /></Hot>
          <Hot spot="cholesterol" {...s}>
            <rect x={164} y={52} width={28} height={50} className="pad" />
            <polygon points={hex(178, 68, 9)} className="chol" />
            <polygon points={hex(178, 84, 9)} className="chol" />
          </Hot>
          <Hot spot="sugar" {...s}>
            <Lipid x={214} y={52} />
            <polygon points={hex(214, 34, 9)} className="sugar" />
            <polygon points={hex(222, 17, 9)} className="sugar" />
          </Hot>
          {!onSpot && (
            <>
              <text x={300} y={20} textAnchor="end" className="small">outside</text>
              <text x={300} y={162} textAnchor="end" className="small">inside</text>
              <text x={8} y={162} className="small">proteins, cholesterol, sugar tags</text>
            </>
          )}
        </Frame>
      )
    case 'boundary':
      return (
        <Frame h={190} label="A cell: cytoplasm inside the plasma membrane, wall or matrix outside">
          <Hot spot="outside" {...s}><circle cx={160} cy={95} r={90} className="wall" /></Hot>
          <Hot spot="membrane" {...s}>
            <circle cx={160} cy={95} r={70} className="membrane" />
          </Hot>
          <Hot spot="cytoplasm" {...s}><circle cx={160} cy={95} r={55} className="cytosol" /></Hot>
          {!onSpot && (
            <>
              <text x={160} y={92} textAnchor="middle">cytoplasm</text>
              <text x={160} y={110} textAnchor="middle" className="small">intracellular</text>
              <text x={2} y={14} className="small">wall or matrix</text>
              <text x={318} y={182} textAnchor="end" className="small">plasma membrane</text>
              <path d="M270 172L218 138" className="line" />
              <path d="M58 20L90 46" className="line" />
            </>
          )}
        </Frame>
      )
    case 'packing':
      return (
        <Frame h={140} label="Straight tails pack tightly; kinked tails stay spread apart">
          {row(14, 9, 15).map((x) => <Lipid key={x} x={x} y={22} />)}
          {row(14, 9, 15).map((x) => <Lipid key={x} x={x} y={82} up />)}
          {row(184, 5, 30).map((x) => <Lipid key={x} x={x} y={22} bent />)}
          {row(184, 5, 30).map((x) => <Lipid key={x} x={x} y={82} up bent />)}
          <text x={74} y={115} textAnchor="middle" className="small">saturated: packed</text>
          <text x={244} y={115} textAnchor="middle" className="small">unsaturated: spread</text>
        </Frame>
      )
    case 'membraneLipids':
      return (
        <Frame h={140} label="A phospholipid, a glycolipid and cholesterol">
          <circle cx={50} cy={32} r={16} className="head" />
          <text x={50} y={37} textAnchor="middle">P</text>
          <path d="M44 48v52M56 48v26l12 26" className="thin" />
          <polygon points={hex(160, 32, 18)} className="sugar" />
          <path d="M154 50v50M166 50v26l12 24" className="thin" />
          <circle cx={270} cy={20} r={8} className="head" />
          <path d="M270 28v8" className="thin" />
          <polygon points={hex(270, 48, 12)} className="chol" />
          <polygon points={hex(270, 69, 12)} className="chol" />
          <path d="M270 81l-7 8 7 8-7 8" className="thin" />
          <text x={52} y={128} textAnchor="middle" className="small">phospholipid</text>
          <text x={162} y={128} textAnchor="middle" className="small">glycolipid</text>
          <text x={270} y={128} textAnchor="middle" className="small">cholesterol</text>
        </Frame>
      )
    case 'families':
      return (
        <Frame h={96} label="Four families of big molecules; lipids highlighted">
          <Box x={6} y={8} w={150} t="carbohydrates" />
          <Box x={164} y={8} w={150} t="proteins" />
          <Box x={6} y={52} w={150} t="nucleic acids" />
          <Box x={164} y={52} w={150} t="lipids" on />
        </Frame>
      )
    case 'tree':
      return (
        <Frame h={120} label="Lipids split into fats and oils, phospholipids and steroids">
          <Box x={110} y={6} w={100} t="lipids" on />
          <path d="M160 40V56 M52 70V56H268V70 M160 56V70" className="line" />
          <Box x={4} y={70} w={96} t="fats, oils" />
          <Box x={108} y={70} w={104} t="phospholipids" />
          <Box x={220} y={70} w={96} t="steroids" />
        </Frame>
      )
    case 'oilWater':
      return (
        <Frame h={120} label="Oil floating as a separate layer on water">
          <rect x={90} y={12} width={140} height={40} className="oil" />
          <rect x={90} y={52} width={140} height={56} className="water" />
          <text x={160} y={37} textAnchor="middle">oil</text>
          <text x={160} y={85} textAnchor="middle">water</text>
        </Frame>
      )
    case 'fattyAcid':
      return (
        <Frame h={90} label="Fatty acid: a carboxyl head and a long tail">
          <Hot spot="carboxyl" {...s}>
            <circle cx={42} cy={40} r={28} className="head" />
            <text x={42} y={45} textAnchor="middle">COOH</text>
          </Hot>
          <Hot spot="tail" {...s}><Tail x={72} y={40} /></Hot>
          {!onSpot && <text x={170} y={76} textAnchor="middle" className="small">polar head · long nonpolar tail</text>}
        </Frame>
      )
    case 'triglyceride':
      return (
        <Frame h={160} label="Triglyceride: glycerol with three fatty acid tails">
          <Hot spot="glycerol" {...s}>
            <rect x={40} y={16} width={30} height={116} rx={8} className="glycerol" />
          </Hot>
          {[34, 74, 114].map((y) => (
            <Hot key={y} spot="tail" {...s}><Tail x={74} y={y} /></Hot>
          ))}
          {!onSpot && <text x={55} y={150} textAnchor="middle" className="small">glycerol + 3 fatty acids</text>}
        </Frame>
      )
    case 'satUnsat':
      return (
        <Frame h={150} label="A straight saturated tail and a kinked unsaturated tail">
          <text x={10} y={20}>saturated: straight</text>
          <Tail x={20} y={42} />
          <text x={10} y={82}>unsaturated: kink</text>
          <Tail x={20} y={100} kinked />
        </Frame>
      )
    case 'energy':
      return (
        <Frame h={90} label="Fat 9 Calories per gram, carbohydrate 4">
          <text x={6} y={28}>fat</text>
          <rect x={60} y={14} width={225} height={22} rx={6} className="oil" />
          <text x={292} y={31}>9</text>
          <text x={6} y={66}>carb</text>
          <rect x={60} y={52} width={100} height={22} rx={6} className="water" />
          <text x={168} y={69}>4</text>
        </Frame>
      )
    case 'phospholipid':
      return (
        <Frame h={150} label="Phospholipid: phosphate head, glycerol and two tails">
          <Hot spot="phosphate" {...s}>
            <circle cx={38} cy={58} r={30} className="head" />
            <text x={38} y={63} textAnchor="middle">P</text>
          </Hot>
          <Hot spot="glycerol" {...s}>
            <rect x={72} y={22} width={28} height={74} rx={8} className="glycerol" />
          </Hot>
          <Hot spot="tail" {...s}><Tail x={104} y={38} /></Hot>
          <Hot spot="kink" {...s}><Tail x={104} y={80} kinked /></Hot>
          {!onSpot && <text x={38} y={112} textAnchor="middle" className="small">head</text>}
        </Frame>
      )
    case 'steroid':
      return (
        <Frame h={130} label="Cholesterol: four fused carbon rings, a small OH group and a short tail">
          <g className="ring">
            <polygon points="60,70 86,55 112,70 112,100 86,115 60,100" />
            <polygon points="112,70 138,55 164,70 164,100 138,115 112,100" />
            <polygon points="138,55 138,25 164,10 190,25 190,55 164,70" />
            <polygon points="190,25 218,16 236,40 218,64 190,55" />
          </g>
          <path d="M60 100L42 111" className="line" />
          <circle cx={32} cy={115} r={13} className="head" />
          <text x={32} y={119} textAnchor="middle" className="small">OH</text>
          <polyline points="218,16 236,6 254,18 272,8 290,20" className="tail" />
          <text x={270} y={40} textAnchor="middle" className="small">short tail</text>
          <text x={255} y={115} textAnchor="middle" className="small">4 rings</text>
        </Frame>
      )
    default:
      return <Drawing name={name} onSpot={onSpot} lit={lit} />
  }
}

export const partName: Record<PartId, string> = {
  glycerol: 'Glycerol',
  saturated: 'Straight tail',
  unsaturated: 'Kinked tail',
  phosphate: 'Phosphate head',
  sugar: 'Sugar head',
}

/** Live picture of the molecule being built. */
export function Molecule({ parts }: { parts: PartId[] }) {
  const tails = parts.filter((p) => p === 'saturated' || p === 'unsaturated')
  const phos = parts.includes('phosphate')
  const sugar = parts.includes('sugar')
  const slots = tails.length + (phos || sugar ? 1 : 0)
  return (
    <svg viewBox="0 0 320 180" className="diagram" role="img" aria-label="Your molecule">
      {parts.includes('glycerol') && <Glycerol x={70} y={14} h={140} />}
      {tails.map((t, i) => <Tail key={i} x={104} y={30 + i * 45} kinked={t === 'unsaturated'} />)}
      {phos && (
        <>
          <circle cx={36} cy={40 + Math.min(slots - 1, 2) * 45} r={24} className="head" />
          <text x={36} y={45 + Math.min(slots - 1, 2) * 45} textAnchor="middle">P</text>
        </>
      )}
      {sugar && <polygon points={hex(36, (phos ? 130 : 40 + Math.min(slots - 1, 2) * 45), 24)} className="sugar" />}
      {parts.length === 0 && <text x={160} y={90} textAnchor="middle" className="small">Tap parts below to build</text>}
    </svg>
  )
}
