/** Small ink drawings for the path and the bottom bar. */
const art = {
  lipid: <><circle cx={22} cy={31} r={7} /><path d="M29 31l7 6 7-6 7 6 7-6M26 37l4 9 8-4 7 6 7-4 6 6" /></>,
  border: <path d="M24 25v10M28 25v10M44 25v10M48 25v10M24 37v10M28 37v10M44 37v10M48 37v10M26 18a4 4 0 1 0 .1 0M46 18a4 4 0 1 0 .1 0M26 47a4 4 0 1 0 .1 0M46 47a4 4 0 1 0 .1 0" />,
  crossing: <path d="M20 30h32M20 42h32M36 14v40M29 46l7 8 7-8" />,
  pumps: <path d="M26 22c-6 8-6 20 0 28M46 22c6 8 6 20 0 28M36 52V20M30 27l6-8 6 8" />,
  vesicle: <path d="M16 24h10c0 24 20 24 20 0h10M36 48a8 8 0 1 0 .1 0" />,
  endo: <path d="M36 18c24 0 24 36 0 36s-24-36 0-36M29 36c0-7 16-7 16 0s-16 7-16 0M32 36l3-3 3 6 3-4" />,
  sugar: <path d="M36 18l15 9v18l-15 9-15-9V27zM36 27l7 4v10l-7 4-7-4V31z" />,
  gene: <path d="M28 18c0 18 16 18 16 36M44 18c0 18-16 18-16 36M31 24h10M31 48h10M36 36h.1" />,
  dna: <path d="M36 16l12 7v13l-12 7-12-7V23zM36 43v10M36 53l-9 6M36 53l9 6M30 30q6-8 12 0" />,
  life: <path d="M22 50c0-18 10-30 28-30-2 18-12 28-28 30zM22 50l18-18M50 46a5 5 0 1 0 .1 0" />,
  water: <path d="M36 16c8 12 14 19 14 27a14 14 0 0 1-28 0c0-8 6-15 14-27zM29 44a8 8 0 0 0 6 7" />,
  carbon: <path d="M36 36l-14-10M36 36l14-10M36 36v18M36 36V18M36 33a3 3 0 1 0 .1 0M22 26h.1M50 26h.1M36 54h.1M36 18h.1" />,
  energy: <path d="M40 14L24 40h11l-4 18 18-28H37z" />,
  enzyme: <path d="M24 24c14-10 34 2 30 18-2 10-12 14-20 12l4-9-10-3-7 6c-6-8-4-18 3-24z" />,
  polymer: <path d="M20 46a6 6 0 1 0 .1 0M32 36a6 6 0 1 0 .1 0M45 36a6 6 0 1 0 .1 0M54 24a5 5 0 1 0 .1 0M24 42l5-4M38 36h1M50 33l2-4" />,
  amino: <path d="M36 36V18M36 36L20 46M36 36l16 10M36 36h-18M36 36a5 5 0 1 0 .1 0" />,
  fold: <path d="M18 50c2-22 14-22 14-8s12 14 12-4-8-26 2-24 14 16 6 30" />,
  work: <path d="M36 26a10 10 0 1 0 .1 0M36 16v6M36 50v6M16 36h6M50 36h6M22 22l5 5M45 45l5 5M50 22l-5 5M27 45l-5 5" />,
  nucleic: <path d="M26 16c0 20 20 20 20 40M46 16c0 20-20 20-20 40M28 22h16M28 50h16M33 36h6" />,
}

export function Plate({ name, progress }: { name: keyof typeof art; progress?: number }) {
  const c = 2 * Math.PI * 33
  return (
    <svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" aria-hidden="true">
      <circle cx={36} cy={36} r={33} fill={progress === undefined ? 'var(--bg)' : '#e9dcae'} />
      {!!progress && <circle cx={36} cy={36} r={33} stroke="var(--green)" strokeWidth={5} strokeDasharray={`${c * progress} ${c}`} transform="rotate(-90 36 36)" />}
      {art[name]}
    </svg>
  )
}

const icons = {
  path: 'M5 20c0-5 14-3 14-8S5 9 5 4M5 4h.1M19 12h.1M5 20h.1',
  back: 'M9 6L4 11l5 5M4 11h10a6 6 0 0 1 6 6v2',
  more: 'M5 12h.1M12 12h.1M19 12h.1',
}

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}
