/** Ink drawings for the later nodes. Each part with a `spot` can be tapped in "Label it". */
import { Hot, Frame, hex, Lipid, type Spots } from './Diagrams'

export type DrawingName = 'bilayerGate' | 'osmosis' | 'doors' | 'cotransport' | 'budding' | 'cells' | 'endo' | 'mito' | 'glyco' | 'punnett' | 'griffith' | 'phage' | 'chargaff' | 'redi' | 'swan' | 'strata' | 'bonds' | 'hbond' | 'saltwater' | 'ph' | 'skeletons' | 'hill' | 'atp' | 'lock' | 'dehydration' | 'storage' | 'aminoacid' | 'levels' | 'sickle' | 'inhibitors' | 'feedback' | 'nucleotide' | 'pairing' | 'flow'

const T = ({ x, y, t, small, end }: { x: number; y: number; t: string; small?: boolean; end?: boolean }) => (
  <text x={x} y={y} textAnchor={end ? 'end' : 'middle'} className={small ? 'small' : ''}>{t}</text>
)

/** A strip of membrane from x to x+w, centred on y. */
const Wall = ({ x, w, y }: { x: number; w: number; y: number }) => (
  <>
    {Array.from({ length: Math.floor(w / 15) }, (_, i) => (
      <g key={i}>
        <Lipid x={x + 8 + i * 15} y={y - 28} />
        <Lipid x={x + 8 + i * 15} y={y + 28} up />
      </g>
    ))}
  </>
)

const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const tip = (d: number) => `${x2 - 8 * Math.cos(a + d)},${y2 - 8 * Math.sin(a + d)}`
  return <path d={`M${x1} ${y1}L${x2} ${y2}M${tip(0.5)}L${x2},${y2}L${tip(-0.5)}`} className="line" />
}

const Mouse = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 16} ${y}q2 -16 18 -14q14 2 18 14zM${x - 16} ${y}q-10 0 -8 8M${x + 6} ${y - 13}a5 5 0 1 1 8 4`} className="thin" />
)

export function Drawing({ name, onSpot, lit }: { name: DrawingName } & Spots) {
  const s = { onSpot, lit }
  const names = !onSpot
  switch (name) {
    case 'bilayerGate':
      return (
        <Frame h={170} label="Small nonpolar molecules cross a bilayer; ions and big polar molecules bounce off">
          <Wall x={0} w={320} y={85} />
          <Hot spot="gas" {...s}><circle cx={60} cy={22} r={14} className="sugar" /><T x={60} y={27} t="O₂" /><Arrow x1={60} y1={40} x2={60} y2={150} /></Hot>
          <Hot spot="water" {...s}><circle cx={130} cy={22} r={14} className="head" /><T x={130} y={27} t="H₂O" small /><path d="M130 40v100" className="line" strokeDasharray="4 6" /></Hot>
          <Hot spot="glucose" {...s}><polygon points={hex(205, 24, 18)} className="sugar" /><Arrow x1={212} y1={46} x2={230} y2={30} /></Hot>
          <Hot spot="ion" {...s}><circle cx={275} cy={24} r={13} className="chol" /><T x={275} y={29} t="Na⁺" small /><Arrow x1={278} y1={46} x2={300} y2={28} /></Hot>
          {names && <><T x={60} y={166} t="slips through" small /><T x={130} y={166} t="slowly" small /><T x={250} y={166} t="blocked" small /></>}
        </Frame>
      )
    case 'osmosis':
      return (
        <Frame h={140} label="A cell in hypotonic, isotonic and hypertonic surroundings">
          <Hot spot="hypotonic" {...s}><rect x={4} y={8} width={100} height={102} className="water" /><circle cx={54} cy={59} r={40} className="head" /><Arrow x1={8} y1={20} x2={30} y2={40} /></Hot>
          <Hot spot="isotonic" {...s}><rect x={110} y={8} width={100} height={102} className="water" /><circle cx={160} cy={59} r={28} className="head" /></Hot>
          <Hot spot="hypertonic" {...s}>
            <rect x={216} y={8} width={100} height={102} className="water" />
            <path d="M250 45l10 6 9-9 6 12 11 2-9 9 6 11-13-1-6 10-8-9-11 3 3-12-9-8 11-4z" className="head" />
            {[[226, 20], [300, 28], [232, 95], [296, 90], [268, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} className="chol" />)}
          </Hot>
          {names && <><T x={54} y={130} t="hypotonic: swells" small /><T x={160} y={130} t="isotonic" small /><T x={266} y={130} t="hypertonic: shrivels" small /></>}
        </Frame>
      )
    case 'doors':
      return (
        <Frame h={180} label="A channel, a carrier and a pump set in a membrane">
          <Wall x={0} w={30} y={90} /><Wall x={90} w={30} y={90} /><Wall x={180} w={30} y={90} /><Wall x={270} w={45} y={90} />
          <Hot spot="channel" {...s}><path d="M34 50h18v80H34zM68 50h18v80H68z" className="protein" /><Arrow x1={60} y1={30} x2={60} y2={150} /></Hot>
          <Hot spot="carrier" {...s}><path d="M124 50h50l-18 40 18 40h-50l18-40z" className="protein" /><circle cx={149} cy={66} r={8} className="sugar" /></Hot>
          <Hot spot="pump" {...s}><rect x={214} y={50} width={52} height={80} rx={14} className="protein" /><Arrow x1={240} y1={150} x2={240} y2={30} /><T x={240} y={95} t="ATP" /></Hot>
          {names && <><T x={60} y={172} t="channel" small /><T x={149} y={172} t="carrier" small /><T x={240} y={172} t="pump" small /></>}
        </Frame>
      )
    case 'cotransport':
      return (
        <Frame h={170} label="A proton pump builds a gradient that a symporter uses to pull sucrose in">
          <Wall x={0} w={60} y={85} /><Wall x={124} w={75} y={85} /><Wall x={264} w={45} y={85} />
          <Hot spot="pump" {...s}><rect x={64} y={48} width={54} height={74} rx={14} className="protein" /><Arrow x1={91} y1={145} x2={91} y2={28} /><T x={91} y={90} t="ATP" /></Hot>
          <Hot spot="symporter" {...s}><rect x={204} y={48} width={54} height={74} rx={14} className="protein" /><Arrow x1={218} y1={28} x2={218} y2={145} /><Arrow x1={244} y1={28} x2={244} y2={145} /></Hot>
          <T x={91} y={18} t="H⁺ out" small /><T x={232} y={18} t="H⁺ + sucrose" small /><T x={40} y={164} t="inside cell" small /><T x={312} y={14} t="outside" small end />
        </Frame>
      )
    case 'budding':
      return (
        <Frame h={150} label="Endocytosis pinches a vesicle inward; exocytosis fuses one outward">
          <Hot spot="endocytosis" {...s}>
            <rect x={6} y={20} width={140} height={100} className="pad" />
            <path d="M8 40H52C52 90 100 90 100 40H144" className="line" />
            <circle cx={76} cy={55} r={5} className="sugar" /><circle cx={66} cy={65} r={4} className="sugar" /><Arrow x1={76} y1={22} x2={76} y2={108} />
          </Hot>
          <Hot spot="vesicle" {...s}><circle cx={160} cy={98} r={22} className="head" /><circle cx={160} cy={98} r={5} className="sugar" /></Hot>
          <Hot spot="exocytosis" {...s}>
            <rect x={176} y={20} width={140} height={100} className="pad" />
            <path d="M178 40H224C224 58 214 66 214 76C214 104 276 104 276 76C276 66 266 58 266 40H314" className="line" />
            <circle cx={245} cy={70} r={5} className="sugar" /><Arrow x1={245} y1={58} x2={245} y2={16} />
          </Hot>
          {names && <><T x={60} y={140} t="endocytosis: in" small /><T x={160} y={140} t="vesicle" small /><T x={260} y={140} t="exocytosis: out" small /></>}
        </Frame>
      )
    case 'cells':
      return (
        <Frame h={180} label="A prokaryotic cell beside a eukaryotic cell">
          <Hot spot="wall" {...s}><rect x={8} y={30} width={120} height={100} rx={48} className="wall" /></Hot>
          <rect x={18} y={40} width={100} height={80} rx={38} className="cytosol" />
          <Hot spot="circular" {...s}><path d="M44 80c-6-24 30-28 34-10c18 4 6 30-10 22c-12 12-28 2-24-12z" className="thin" /></Hot>
          <Hot spot="ribosome" {...s}>{[[96, 62], [100, 96], [32, 100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} className="chol" />)}</Hot>
          <ellipse cx={232} cy={82} rx={84} ry={70} className="cytosol" />
          <Hot spot="nucleus" {...s}><circle cx={216} cy={68} r={30} className="protein" /><path d="M200 60q14 -8 18 4t16 2M202 78q10 8 26 0" className="thin" /></Hot>
          <Hot spot="er" {...s}><path d="M252 50q16 18 0 36q-12 14 4 26M264 46q18 22 2 42q-10 14 4 22" className="thin" /></Hot>
          <Hot spot="mito" {...s}><ellipse cx={200} cy={122} rx={26} ry={13} className="sugar" /><path d="M184 122l7-7 7 13 8-13 8 10" className="thin" /></Hot>
          {names && <><T x={68} y={172} t="prokaryote" small /><T x={232} y={172} t="eukaryote" small /></>}
        </Frame>
      )
    case 'endo':
      return (
        <Frame h={130} label="A host cell engulfs a bacterium, which becomes a mitochondrion">
          <Hot spot="host" {...s}><path d="M70 20c40 0 62 28 56 52c-8 0-20-18-30-4s6 24 18 28c-20 22-92 20-100-20c-6-34 20-56 56-56z" className="cytosol" /><circle cx={52} cy={54} r={17} className="protein" /></Hot>
          <Hot spot="bacterium" {...s}><ellipse cx={124} cy={76} rx={18} ry={10} className="sugar" /></Hot>
          <Arrow x1={150} y1={62} x2={186} y2={62} />
          <circle cx={250} cy={62} r={56} className="cytosol" /><circle cx={232} cy={46} r={17} className="protein" />
          <Hot spot="mito" {...s}><ellipse cx={258} cy={86} rx={24} ry={13} className="sugar" /><path d="M244 86l6-7 7 13 8-13 7 9" className="thin" /></Hot>
          {names && <><T x={72} y={126} t="engulfs" small /><T x={250} y={128} t="keeps it: mitochondrion" small /></>}
        </Frame>
      )
    case 'mito':
      return (
        <Frame h={170} label="A mitochondrion: outer membrane, inner membrane folded into cristae, matrix">
          <Hot spot="outer" {...s}><rect x={16} y={14} width={288} height={132} rx={66} className="wall" /></Hot>
          <Hot spot="space" {...s}><rect x={28} y={24} width={264} height={112} rx={56} className="chol" /></Hot>
          <Hot spot="matrix" {...s}><rect x={42} y={38} width={236} height={84} rx={42} className="cytosol" /></Hot>
          <Hot spot="inner" {...s}>
            {[90, 140, 190, 240].map((x, i) => (
              <path key={x} d={i % 2 ? `M${x - 10} 122v-52q10 -12 20 0v52` : `M${x - 10} 38v52q10 12 20 0v-52`} className="sugar" />
            ))}
          </Hot>
          {names && <><T x={160} y={164} t="outer membrane · inner folds (cristae) · matrix" small /></>}
        </Frame>
      )
    case 'glyco':
      return (
        <Frame h={190} label="Glycolysis: one six-carbon glucose becomes two three-carbon pyruvates">
          <Hot spot="glucose" {...s}>{Array.from({ length: 6 }, (_, i) => <circle key={i} cx={110 + i * 20} cy={22} r={9} className="sugar" />)}</Hot>
          <Hot spot="invest" {...s}><T x={46} y={62} t="− 2 ATP" /><Arrow x1={160} y1={36} x2={160} y2={84} /></Hot>
          <Arrow x1={160} y1={84} x2={86} y2={130} /><Arrow x1={160} y1={84} x2={234} y2={130} />
          <Hot spot="payoff" {...s}><T x={46} y={108} t="+ 4 ATP" /><T x={274} y={108} t="+ 2 NADH" /></Hot>
          <Hot spot="pyruvate" {...s}>
            {[66, 86, 106, 214, 234, 254].map((x) => <circle key={x} cx={x} cy={148} r={9} className="chol" />)}
          </Hot>
          {names && <><T x={160} y={182} t="2 pyruvates, 3 carbons each" small /></>}
        </Frame>
      )
    case 'punnett':
      return (
        <Frame h={170} label="Punnett square for Pp crossed with Pp">
          <T x={135} y={22} t="P" /><T x={205} y={22} t="p" /><T x={80} y={66} t="P" /><T x={80} y={130} t="p" />
          {([['PP', 100, 32, 'dom'], ['Pp', 170, 32, 'het'], ['Pp', 100, 96, 'het'], ['pp', 170, 96, 'rec']] as const).map(([g, x, y, spot], i) => (
            <Hot key={i} spot={spot} {...s}>
              <rect x={x} y={y} width={70} height={64} className={spot === 'rec' || !names ? 'box' : 'protein'} />
              <T x={x + 35} y={y + 30} t={g} />{names && <T x={x + 35} y={y + 50} t={spot === 'rec' ? 'white' : 'purple'} small />}
            </Hot>
          ))}
        </Frame>
      )
    case 'griffith':
      return (
        <Frame h={150} label="Griffith's four mice: live S dies, live R lives, dead S lives, dead S with live R dies">
          {([['live S', 'dies', 'a'], ['live R', 'lives', 'b'], ['dead S', 'lives', 'c'], ['dead S + R', 'dies', 'd']] as const).map(([what, end, spot], i) => (
            <Hot key={spot} spot={spot} {...s}>
              <rect x={4 + i * 80} y={8} width={72} height={134} className="box" />
              <T x={40 + i * 80} y={32} t={what} small /><Arrow x1={40 + i * 80} y1={44} x2={40 + i * 80} y2={66} />
              <Mouse x={40 + i * 80} y={96} /><T x={40 + i * 80} y={128} t={names ? end : '?'} />
            </Hot>
          ))}
        </Frame>
      )
    case 'phage':
      return (
        <Frame h={180} label="A bacteriophage and the Hershey-Chase tube: coats in the liquid, bacteria in the pellet">
          <Hot spot="coat" {...s}><polygon points={hex(64, 46, 36)} className="protein" /><path d="M58 78v52h12V78M58 130l-24 26M70 130l24 26M64 130v30" className="thin" /></Hot>
          <Hot spot="dna" {...s}><path d="M44 46q8 -16 16 0t16 0t8 -6" className="tail" /></Hot>
          <path d="M200 16v128a30 30 0 0 0 60 0V16" className="line" />
          <Hot spot="liquid" {...s}><rect x={204} y={40} width={52} height={80} className="water" />{[[218, 60], [240, 84], [222, 104]].map(([x, y]) => <polygon key={y} points={hex(x, y, 7)} className="protein" />)}</Hot>
          <Hot spot="pellet" {...s}><path d="M204 134h52v10a26 26 0 0 1 -52 0z" className="sugar" /></Hot>
          {names && <><T x={64} y={176} t="phage" small /><T x={292} y={84} t="liquid" small /><T x={292} y={152} t="pellet" small /></>}
        </Frame>
      )
    case 'redi':
      return (
        <Frame h={160} label="Redi's jars: maggots appear in the open jar, not the covered one">
          <Hot spot="open" {...s}><path d="M50 30v100h80V30" className="line" /><ellipse cx={90} cy={116} rx={28} ry={12} className="protein" />{[78, 92, 104].map((x) => <path key={x} d={`M${x} 108q4 -8 8 0`} className="thin" />)}<circle cx={96} cy={20} r={4} className="chol" /></Hot>
          <Hot spot="covered" {...s}><path d="M190 30v100h80V30" className="line" /><path d="M186 30q44 -16 88 0" className="tail" /><ellipse cx={230} cy={116} rx={28} ry={12} className="protein" /><circle cx={240} cy={12} r={4} className="chol" /></Hot>
          {names && <><T x={90} y={152} t="open: maggots" small /><T x={230} y={152} t="covered: none" small /></>}
        </Frame>
      )
    case 'swan':
      return (
        <Frame h={170} label="Pasteur's swan-neck flask">
          <Hot spot="broth" {...s}><path d="M70 110a50 36 0 1 0 100 0z" className="sugar" /></Hot>
          <path d="M108 66v12c-30 8-40 20-40 40a52 38 0 0 0 104 0c0-20-10-32-40-40V66" className="line" />
          <Hot spot="neck" {...s}><path d="M108 66c0-44 34-46 52-20s28 52 52 36s20-36 38-46M132 66c0-24 12-20 20-8s34 68 70 44s18-34 38-44" className="line" /></Hot>
          <Hot spot="dust" {...s}>{[[196, 94], [204, 90], [190, 86], [200, 98]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} className="chol" />)}</Hot>
          {names && <><T x={120} y={166} t="boiled broth" small /><T x={240} y={130} t="dust trapped here" small /></>}
        </Frame>
      )
    case 'strata':
      return (
        <Frame h={150} label="Rock layers: deeper layers are older">
          <Hot spot="top" {...s}><rect x={20} y={10} width={220} height={40} className="sugar" /><T x={130} y={35} t={names ? 'younger' : ''} small /></Hot>
          <Hot spot="middle" {...s}><rect x={20} y={50} width={220} height={45} className="chol" /><path d="M60 72q12-14 30 0q-18 14-30 0l-8-8v16z" className="thin" /></Hot>
          <Hot spot="bottom" {...s}><rect x={20} y={95} width={220} height={45} className="wall" /><T x={130} y={123} t={names ? 'older' : ''} small /></Hot>
          {names && <><Arrow x1={270} y1={20} x2={270} y2={130} /><T x={296} y={80} t="older" small /></>}
        </Frame>
      )
    case 'bonds':
      return (
        <Frame h={130} label="Nonpolar covalent, polar covalent and ionic bonds">
          <Hot spot="nonpolar" {...s}><circle cx={38} cy={55} r={20} className="chol" /><circle cx={70} cy={55} r={20} className="chol" /><circle cx={50} cy={55} r={3} className="box" /><circle cx={58} cy={55} r={3} className="box" /></Hot>
          <Hot spot="polar" {...s}><circle cx={140} cy={55} r={26} className="protein" /><circle cx={176} cy={55} r={14} className="head" /><circle cx={158} cy={50} r={3} className="box" /><circle cx={158} cy={60} r={3} className="box" /></Hot>
          <Hot spot="ionic" {...s}><circle cx={240} cy={55} r={17} className="sugar" /><circle cx={286} cy={55} r={24} className="head" /><T x={240} y={60} t="+" /><T x={286} y={60} t="−" /></Hot>
          {names && <><T x={54} y={112} t="shared equally" small /><T x={154} y={112} t="shared unequally" small /><T x={264} y={112} t="given away" small /></>}
        </Frame>
      )
    case 'hbond':
      return (
        <Frame h={150} label="Two water molecules joined by a hydrogen bond">
          <Hot spot="oxygen" {...s}><circle cx={90} cy={70} r={26} className="protein" /><T x={90} y={75} t={names ? 'O δ−' : 'O'} small /></Hot>
          <Hot spot="hydrogen" {...s}><circle cx={60} cy={108} r={15} className="head" /><circle cx={130} cy={70} r={15} className="head" /><T x={60} y={112} t="H δ+" small /><T x={130} y={74} t="H δ+" small /></Hot>
          <Hot spot="hbond" {...s}><rect x={146} y={55} width={60} height={30} className="pad" /><path d="M146 70h58" className="line" strokeDasharray="4 6" /></Hot>
          <circle cx={230} cy={70} r={26} className="protein" /><circle cx={258} cy={38} r={15} className="head" /><circle cx={258} cy={104} r={15} className="head" />
          {names && <><T x={176} y={132} t="dashed = hydrogen bond" small /></>}
        </Frame>
      )
    case 'saltwater':
      return (
        <Frame h={160} label="Water surrounds sodium with oxygen inward and chloride with hydrogen inward">
          {([['Na⁺', 80, 'na'], ['Cl⁻', 240, 'cl']] as const).map(([ion, cx, spot]) => (
            <Hot key={spot} spot={spot} {...s}>
              <circle cx={cx} cy={75} r={22} className="sugar" /><T x={cx} y={80} t={ion} />
              {[0, 90, 180, 270].map((a) => (
                <g key={a} transform={`rotate(${a} ${cx} 75)`}>
                  <circle cx={cx} cy={spot === 'na' ? 36 : 20} r={11} className="protein" />
                  {[-10, 10].map((d) => <circle key={d} cx={cx + d} cy={spot === 'na' ? 24 : 34} r={6} className="head" />)}
                </g>
              ))}
            </Hot>
          ))}
          {names && <><T x={80} y={156} t="O faces in" small /><T x={240} y={156} t="H faces in" small /></>}
        </Frame>
      )
    case 'ph':
      return (
        <Frame h={100} label="The pH scale: acidic below 7, neutral at 7, basic above">
          <Hot spot="acid" {...s}><rect x={10} y={30} width={130} height={34} className="protein" /><T x={75} y={52} t={names ? 'acidic' : ''} /></Hot>
          <Hot spot="neutral" {...s}><rect x={140} y={30} width={40} height={34} className="box" /><T x={160} y={52} t="7" /></Hot>
          <Hot spot="base" {...s}><rect x={180} y={30} width={130} height={34} className="head" /><T x={245} y={52} t={names ? 'basic' : ''} /></Hot>
          <T x={16} y={22} t="0" small /><T x={304} y={22} t="14" small />
          <T x={75} y={90} t="more H⁺" small /><T x={245} y={90} t="less H⁺" small />
        </Frame>
      )
    case 'skeletons':
      return (
        <Frame h={120} label="Carbon skeletons: a chain, a double bond and a ring">
          <Hot spot="chain" {...s}><rect x={6} y={20} width={96} height={70} className="pad" /><path d="M14 66l20-20 20 20 20-20 20 20" className="tail" /></Hot>
          <Hot spot="double" {...s}><rect x={112} y={20} width={90} height={70} className="pad" /><path d="M118 66l26-20h30l22 20M146 53h26" className="tail" /></Hot>
          <Hot spot="ring" {...s}><polygon points={hex(262, 55, 32)} className="chol" /></Hot>
          {names && <><T x={54} y={112} t="chain" small /><T x={158} y={112} t="double bond" small /><T x={262} y={112} t="ring" small /></>}
        </Frame>
      )
    case 'hill':
      return (
        <Frame h={150} label="An exergonic reaction runs downhill, an endergonic one uphill">
          <Hot spot="exergonic" {...s}><rect x={6} y={10} width={144} height={110} className="pad" /><path d="M14 30h36q30 0 40 40t30 40h26" className="line" /><circle cx={30} cy={22} r={8} className="sugar" /><Arrow x1={60} y1={24} x2={130} y2={84} /></Hot>
          <Hot spot="endergonic" {...s}><rect x={170} y={10} width={144} height={110} className="pad" /><path d="M176 110h26q20 0 30-40t40-40h36" className="line" /><circle cx={190} cy={102} r={8} className="sugar" /><Arrow x1={190} y1={84} x2={250} y2={28} /></Hot>
          {names && <><T x={76} y={142} t="exergonic: −ΔG" small /><T x={242} y={142} t="endergonic: +ΔG" small /></>}
        </Frame>
      )
    case 'atp':
      return (
        <Frame h={130} label="ATP: adenine, a sugar and three phosphates">
          <Hot spot="adenine" {...s}><polygon points={hex(48, 60, 30)} className="protein" /><T x={48} y={65} t="A" /></Hot>
          <Hot spot="ribose" {...s}><path d="M96 46l24 14-9 26H81l-9-26z" className="sugar" /></Hot>
          <Hot spot="phosphates" {...s}>{[158, 204].map((x) => <g key={x}><circle cx={x} cy={60} r={18} className="head" /><T x={x} y={65} t="P" /></g>)}<path d="M120 60h20M176 60h10M222 60h24" className="line" /></Hot>
          <Hot spot="last" {...s}><circle cx={266} cy={60} r={20} className="chol" /><T x={266} y={65} t="P" /><path d="M234 36l8 14M250 34l-4 14" className="line" /></Hot>
          {names && <><T x={70} y={118} t="adenine + sugar" small /><T x={220} y={118} t="3 phosphates" small /></>}
        </Frame>
      )
    case 'lock':
      return (
        <Frame h={140} label="A substrate fitting an enzyme's active site">
          <Hot spot="enzyme" {...s}><path d="M20 30h50l15 30 20-18 15 28h30v50H20z" className="protein" /></Hot>
          <Hot spot="site" {...s}><path d="M70 30l15 30 20-18 15 28" className="tail" /></Hot>
          <Hot spot="substrate" {...s}><path d="M202 10l15 30 20-18 15 28V10z" className="sugar" /></Hot>
          <Arrow x1={192} y1={50} x2={132} y2={50} />
          {names && <><T x={84} y={136} t="enzyme" small /><T x={228} y={82} t="substrate" small /></>}
        </Frame>
      )
    case 'dehydration':
      return (
        <Frame h={180} label="Dehydration joins two monomers and releases water; hydrolysis uses water to split them">
          <Hot spot="monomers" {...s}><polygon points={hex(40, 40, 24)} className="sugar" /><polygon points={hex(105, 40, 24)} className="sugar" /></Hot>
          <Arrow x1={140} y1={40} x2={185} y2={40} />
          <Hot spot="bond" {...s}><polygon points={hex(220, 40, 24)} className="sugar" /><polygon points={hex(286, 40, 24)} className="sugar" /><path d="M244 40h18" className="line" /></Hot>
          <Hot spot="water" {...s}><circle cx={164} cy={72} r={11} className="head" /><T x={164} y={76} t={names ? 'H₂O' : ''} small /></Hot>
          <Arrow x1={185} y1={120} x2={140} y2={120} />
          <polygon points={hex(40, 120, 24)} className="sugar" /><polygon points={hex(105, 120, 24)} className="sugar" />
          <polygon points={hex(220, 120, 24)} className="sugar" /><polygon points={hex(286, 120, 24)} className="sugar" /><path d="M244 120h18" className="line" />
          {names && <><T x={160} y={11} t="dehydration: water out" small /><T x={160} y={168} t="hydrolysis: water in" small /></>}
        </Frame>
      )
    case 'storage':
      return (
        <Frame h={170} label="Starch is lightly branched, glycogen highly branched, cellulose straight">
          <Hot spot="starch" {...s}><rect x={4} y={10} width={100} height={120} className="pad" /><path d="M14 100q20-30 40-10t40-30M54 90l14-36" className="tail" /></Hot>
          <Hot spot="glycogen" {...s}><rect x={110} y={10} width={100} height={120} className="pad" /><path d="M120 110l80-80M140 90l-14-30M140 90l34 14M162 68l-22-32M162 68l36 12M180 50l-6-30M180 50l24 4" className="tail" /></Hot>
          <Hot spot="cellulose" {...s}><rect x={216} y={10} width={100} height={120} className="pad" /><path d="M226 40h80M226 70h80M226 100h80" className="tail" /><path d="M246 40v30M286 70v30" className="thin" /></Hot>
          {names && <><T x={54} y={156} t="starch" small /><T x={160} y={156} t="glycogen" small /><T x={266} y={156} t="cellulose" small /></>}
        </Frame>
      )
    case 'aminoacid':
      return (
        <Frame h={180} label="An amino acid: a central carbon with an amino group, a carboxyl group, a hydrogen and an R group">
          <path d="M160 90H75M160 90h85M160 90V30M160 90v60" className="line" />
          <Hot spot="carbon" {...s}><circle cx={160} cy={90} r={20} className="box" /><T x={160} y={95} t="C" /></Hot>
          <Hot spot="amino" {...s}><circle cx={62} cy={90} r={30} className="head" /><T x={62} y={95} t="NH₂" /></Hot>
          <Hot spot="carboxyl" {...s}><circle cx={258} cy={90} r={30} className="protein" /><T x={258} y={95} t="COOH" small /></Hot>
          <Hot spot="hydrogen" {...s}><circle cx={160} cy={28} r={18} className="chol" /><T x={160} y={33} t="H" /></Hot>
          <Hot spot="rgroup" {...s}><rect x={138} y={132} width={44} height={38} className="sugar" /><T x={160} y={156} t="R" /></Hot>
        </Frame>
      )
    case 'levels':
      return (
        <Frame h={130} label="The four levels of protein structure">
          <Hot spot="primary" {...s}><rect x={2} y={10} width={76} height={90} className="pad" />{[16, 28, 40, 52, 64].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 62 : 50} r={7} className="sugar" />)}</Hot>
          <Hot spot="secondary" {...s}><rect x={82} y={10} width={76} height={90} className="pad" /><path d="M96 92c34-6 34-22 4-20s-26-20 8-20 30-20 0-20-26-12 10-16" className="tail" /></Hot>
          <Hot spot="tertiary" {...s}><rect x={162} y={10} width={76} height={90} className="pad" /><path d="M176 74c-8-30 14-52 34-38s-4 30-16 18 10-30 28-12-2 50-24 36" className="tail" /></Hot>
          <Hot spot="quaternary" {...s}><rect x={242} y={10} width={76} height={90} className="pad" />{[[264, 40, 'protein'], [296, 40, 'head'], [264, 72, 'head'], [296, 72, 'protein']].map(([x, y, c]) => <circle key={`${x}${y}`} cx={x as number} cy={y as number} r={17} className={c as string} />)}</Hot>
          {names && <><T x={40} y={122} t="primary" small /><T x={120} y={122} t="secondary" small /><T x={200} y={122} t="tertiary" small /><T x={280} y={122} t="quaternary" small /></>}
        </Frame>
      )
    case 'sickle':
      return (
        <Frame h={130} label="A round red blood cell and a sickle-shaped one">
          <Hot spot="normal" {...s}><circle cx={80} cy={55} r={42} className="protein" /><circle cx={80} cy={55} r={17} className="box" /></Hot>
          <Hot spot="sickled" {...s}><path d="M190 90c10-60 70-80 112-58-44-2-68 24-70 64-18 8-34 6-42-6z" className="protein" /></Hot>
          {names && <><T x={80} y={122} t="glutamic acid: normal" small /><T x={246} y={122} t="valine: sickled" small /></>}
        </Frame>
      )
    case 'inhibitors':
      return (
        <Frame h={150} label="A competitive inhibitor sits in the active site; an allosteric one binds elsewhere and bends it">
          <Hot spot="competitive" {...s}><path d="M20 40h40l20 34 20-34h40v70H20z" className="protein" /><path d="M60 40l20 34 20-34z" className="wall" /></Hot>
          <Hot spot="allosteric" {...s}><path d="M180 40h52l8 14 8-14h52v70h-50l-10-18-10 18h-50z" className="protein" /><path d="M250 110l10-18 10 18-10 14z" className="chol" /></Hot>
          <Hot spot="site" {...s}><path d="M232 40l8 14 8-14" className="tail" /></Hot>
          {names && <><T x={80} y={142} t="competitive" small /><T x={240} y={142} t="allosteric" small /></>}
        </Frame>
      )
    case 'feedback':
      return (
        <Frame h={130} label="The end product switches off the first enzyme of its pathway">
          <Hot spot="start" {...s}><circle cx={30} cy={80} r={20} className="sugar" /></Hot>
          <Hot spot="first" {...s}><rect x={66} y={64} width={46} height={32} className="protein" /><T x={89} y={85} t="1" /></Hot>
          <rect x={140} y={64} width={46} height={32} className="protein" /><T x={163} y={85} t="2" /><rect x={214} y={64} width={34} height={32} className="protein" /><T x={231} y={85} t="3" />
          <path d="M50 80h16M112 80h28M186 80h28M248 80h24" className="line" />
          <Hot spot="product" {...s}><circle cx={292} cy={80} r={22} className="chol" /></Hot>
          <Hot spot="stop" {...s}><path d="M292 56C270 8 110 8 89 58M76 58h26" className="line" strokeDasharray="6 5" /></Hot>
          {names && <><T x={34} y={122} t="threonine" small /><T x={270} y={122} t="isoleucine" small /></>}
        </Frame>
      )
    case 'nucleotide':
      return (
        <Frame h={140} label="A nucleotide: phosphate, sugar and base">
          <path d="M70 70h55M175 62l40-16" className="line" />
          <Hot spot="phosphate" {...s}><circle cx={50} cy={70} r={26} className="head" /><T x={50} y={75} t="P" /></Hot>
          <Hot spot="sugar" {...s}><path d="M150 40l34 24-13 40h-42l-13-40z" className="sugar" /></Hot>
          <Hot spot="base" {...s}><polygon points={hex(246, 44, 32)} className="protein" /></Hot>
          {names && <><T x={50} y={122} t="phosphate" small /><T x={150} y={128} t="5-carbon sugar" small /><T x={246} y={100} t="base" small /></>}
        </Frame>
      )
    case 'pairing':
      return (
        <Frame h={180} label="Two DNA strands joined by base pairs, and an RNA hairpin">
          <Hot spot="backbone" {...s}><path d="M20 10v150M180 10v150" className="tail" /></Hot>
          <Hot spot="pairs" {...s}>{[['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G']].map(([a, b], i) => <g key={i}><path d={`M20 ${30 + i * 36}h60M120 ${30 + i * 36}h60`} className="line" /><path d={`M80 ${30 + i * 36}h40`} className="line" strokeDasharray="3 5" /><T x={66} y={24 + i * 36} t={a} small /><T x={134} y={24 + i * 36} t={b} small /></g>)}</Hot>
          <Hot spot="hairpin" {...s}><path d="M244 160V76a26 26 0 1 1 30 0v84" className="tail" /><path d="M244 92h30M244 112h30M244 132h30" className="line" /></Hot>
          {names && <><T x={100} y={176} t="DNA" small /><T x={260} y={176} t="RNA hairpin" small /></>}
        </Frame>
      )
    case 'flow':
      return (
        <Frame h={110} label="DNA is copied, transcribed into RNA, then translated into protein">
          <Hot spot="dna" {...s}><rect x={10} y={46} width={62} height={34} className="head" /><T x={41} y={68} t="DNA" /></Hot>
          <Hot spot="rna" {...s}><rect x={130} y={46} width={62} height={34} className="sugar" /><T x={161} y={68} t="RNA" /></Hot>
          <Hot spot="protein" {...s}><rect x={244} y={46} width={72} height={34} className="protein" /><T x={280} y={68} t="protein" small /></Hot>
          <Hot spot="transcription" {...s}><rect x={76} y={50} width={50} height={26} className="pad" /><Arrow x1={78} y1={63} x2={124} y2={63} /></Hot>
          <Hot spot="translation" {...s}><rect x={194} y={50} width={48} height={26} className="pad" /><Arrow x1={196} y1={63} x2={240} y2={63} /></Hot>
          <Hot spot="replication" {...s}><path d="M26 44c-10-36 40-36 30-2M50 34l6 8 4-10" className="line" /></Hot>
          {names && <><T x={100} y={100} t="transcription" small /><T x={220} y={100} t="translation" small /></>}
        </Frame>
      )
    case 'chargaff':
      return (
        <Frame h={150} label="In a sample, A equals T and G equals C">
          {([['A', 30], ['T', 30], ['G', 20], ['C', 20]] as const).map(([b, v], i) => (
            <Hot key={b} spot={b} {...s}>
              <rect x={30 + i * 70} y={120 - v * 3} width={46} height={v * 3} className={i < 2 ? 'sugar' : 'head'} />
              <T x={53 + i * 70} y={112 - v * 3} t={`${v}%`} small /><T x={53 + i * 70} y={140} t={b} />
            </Hot>
          ))}
        </Frame>
      )
  }
}
