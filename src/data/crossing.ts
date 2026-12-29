import { makeNode } from './make'

export const crossing = makeNode({
  id: 'crossing',
  title: 'Crossing Over',
  plate: 'crossing',
  branches: [{ id: 'gate', name: 'What gets through' }, { id: 'water', name: 'Water' }],
  words: [
    ['Semi-permeable', 'Lets some things through and blocks others'],
    ['Solute', 'The stuff dissolved in the water'],
    ['Concentration gradient', 'A difference in how crowded something is from one place to another'],
    ['Diffusion', 'Net movement from more crowded to less crowded'],
    ['Passive', 'Needs no energy from the cell'],
    ['Osmosis', 'Diffusion of water across a membrane'],
    ['Hypotonic', 'Less solute outside the cell than inside'],
    ['Isotonic', 'The same solute concentration outside as inside'],
    ['Hypertonic', 'More solute outside the cell than inside'],
    ['Turgor pressure', 'The push of a swollen cell against its stiff wall'],
    ['Contractile vacuole', 'A little bag that collects extra water and squeezes it out'],
  ],
  mystery: [
    'A red blood cell is dropped into pure water. A plant cell is dropped into the same water. One bursts, the other just gets firm. Why?',
    'Water rushes into both. The plant cell has a stiff wall that pushes back; the red blood cell has nothing to stop it. This node is about what crosses the border and which way it goes.',
  ],
  learns: [
    {
      id: 'gate',
      title: 'Who gets through',
      branch: 'gate',
      link: 'You built the wall. Its middle is all oily tails. So what can get past them?',
      steps: [
        {
          title: 'An oily doorman',
          story: 'The middle of the membrane is a layer of oil. Oily things mingle and walk through. Water-loving things stay at the door.',
          text: 'A lipid bilayer is semi-permeable. Small nonpolar gases (O₂, CO₂, N₂) and other nonpolar molecules cross easily. Very small polar molecules (water, glycerol) cross slowly.',
          diagram: 'bilayerGate',
        },
        {
          title: 'Who is blocked',
          text: 'Larger polar molecules such as glucose and sucrose are largely blocked. So are all ions, even tiny ones: H⁺, Na⁺, K⁺, Cl⁻, Ca²⁺.',
          example: 'Rule of thumb: small and nonpolar passes; big, polar or charged needs help. Estrogen is medium-sized but oily, so it gets through.',
        },
      ],
      ask: 'What crosses a bilayer easily, what crosses slowly, and what is blocked? Why?',
      model: 'Small nonpolar gases and oily molecules cross easily, water and glycerol slowly, and large polar molecules and all ions are blocked, because the middle of the membrane is oily.',
      points: ['Nonpolar passes', 'Water slowly', 'Glucose and ions blocked', 'The middle is oily'],
    },
    {
      id: 'diffusion',
      title: 'Diffusion',
      branch: 'gate',
      link: 'You know who can cross. Now which way do they go?',
      steps: [
        {
          title: 'A drop of dye',
          story: 'Perfume sprayed in a corner reaches the whole room without anyone pushing it.',
          text: 'A solute is the stuff dissolved. Molecules move randomly all the time, so overall they spread from high concentration to low. That net movement is diffusion, “down the concentration gradient”.',
        },
        {
          title: 'Free of charge',
          text: 'A concentration gradient is that difference between crowded and empty. Going down it is like biking downhill: stored energy turns into movement, and the cell pays nothing. That is why diffusion is called passive.',
          example: 'O₂ diffuses from your lungs into your blood.',
        },
      ],
      ask: 'Define diffusion. Does the cell pay energy for it, and why?',
      model: 'Diffusion is the net movement of a solute from high to low concentration, down its gradient. It is passive: random motion does it, using the energy already stored in the gradient.',
      points: ['High to low', 'Random motion', 'Passive'],
    },
    {
      id: 'osmosis',
      title: 'Osmosis',
      branch: 'water',
      link: 'Water moves too, and its direction is where people trip.',
      steps: [
        {
          title: 'Water is crowded out',
          story: 'A room packed with furniture has less floor left for people.',
          text: 'More solute means less free water: the solute takes up room and water clings to it. Osmosis is the diffusion of water across a semi-permeable membrane, from more water to less water. In other words, toward the side with more solute.',
        },
        {
          title: 'Three surroundings',
          text: 'These words describe the outside. Hypotonic: less solute outside, water rushes in, the cell swells. Isotonic: equal, no net change. Hypertonic: more solute outside, water leaves, the cell shrivels.',
          diagram: 'osmosis',
          example: 'Lecture examples: fresh water, sea water, evaporated sea water. Careful: sea water is isotonic for many sea creatures, but for your cells it is hypertonic.',
        },
      ],
      ask: 'What is osmosis, and what happens to a cell in hypotonic, isotonic and hypertonic solutions?',
      model: 'Osmosis is water diffusing across a membrane toward more solute. Hypotonic outside: water enters and the cell swells. Isotonic: no net change. Hypertonic: water leaves and the cell shrivels.',
      points: ['Water toward more solute', 'Hypotonic: swells', 'Isotonic: no change', 'Hypertonic: shrivels'],
    },
    {
      id: 'survive',
      title: 'Surviving fresh water',
      branch: 'water',
      link: 'So why doesn’t every pond creature burst?',
      steps: [
        {
          title: 'A wall or a bailer',
          story: 'A balloon inside a box cannot keep swelling. A leaky boat needs someone bailing.',
          text: 'A cell wall pushes back as the cell swells. That turgor pressure stops more net water from coming in. A cell with no wall can use a contractile vacuole, which collects extra water and pumps it out.',
        },
        {
          title: 'Will a child in a bathtub explode?',
          text: 'No. Skin is a tough water-resistant barrier, and your cells are not touching the bath. They sit in body fluid that is isotonic to them.',
        },
      ],
      ask: 'Give two ways cells survive fresh water.',
      model: 'A stiff cell wall creates turgor pressure that pushes back, or a contractile vacuole collects the water and squeezes it out.',
      points: ['Cell wall: turgor pressure', 'Contractile vacuole'],
    },
  ],
  whole: {
    link: 'Put the whole crossing story together.',
    map: {
      labels: ['Solute outside', 'Water goes', 'Animal cell', 'Lecture example'],
      columns: [
        { name: 'Hypotonic', cells: ['Less than inside', 'Into the cell', 'Swells, may burst', 'Fresh water'] },
        { name: 'Isotonic', cells: ['Same as inside', 'Both ways equally', 'Stays normal', 'Sea water'] },
        { name: 'Hypertonic', cells: ['More than inside', 'Out of the cell', 'Shrivels', 'Evaporated sea water'] },
      ],
    },
    story: [
      { title: 'The wall sorts', text: 'The oily middle makes the bilayer semi-permeable. Nonpolar things pass, water slowly, ions and big polar molecules not at all.', diagram: 'bilayerGate' },
      { title: 'Downhill is free', text: 'Whatever can cross spreads from high to low concentration. That is diffusion, and it is passive. When the thing moving is water, we call it osmosis.', diagram: 'osmosis' },
      { title: 'Cells cope', text: 'Water entering is a danger. Walls push back with turgor pressure; a contractile vacuole bails.', example: 'Next: how the blocked things get across anyway.' },
    ],
    ask: 'Tell the story: what crosses, which way, and what water does to cells.',
    model: 'The bilayer is semi-permeable: small nonpolar molecules pass, ions and large polar ones do not. Things diffuse down their gradient for free. Water diffuses toward more solute (osmosis), so cells swell in hypotonic and shrivel in hypertonic solutions, and use walls or contractile vacuoles to cope.',
    points: ['Semi-permeable', 'Diffusion is downhill and passive', 'Osmosis toward more solute', 'Three tonicity outcomes', 'Wall or contractile vacuole'],
  },
  order: [
    { task: 'A red blood cell goes into distilled water.', items: ['The outside is hypotonic', 'Water enters by osmosis', 'The cell swells', 'With no wall, the membrane bursts'] },
    { task: 'Easiest to hardest to get through a bilayer.', items: ['Oxygen gas', 'Water', 'A sodium ion'] },
  ],
  label: [
    { diagram: 'bilayerGate', targets: [{ spot: 'ion', prompt: 'Tap the charged particle the membrane blocks' }, { spot: 'gas', prompt: 'Tap what slips straight through' }, { spot: 'glucose', prompt: 'Tap the big polar molecule' }] },
    { diagram: 'osmosis', targets: [{ spot: 'hypertonic', prompt: 'Tap the hypertonic surroundings' }, { spot: 'isotonic', prompt: 'Tap the isotonic one' }, { spot: 'hypotonic', prompt: 'Tap where water is rushing in' }] },
  ],
  predict: [
    ['You salt a slug. What happens to its cells?', 'Water leaves them', ['Water floods in', 'Nothing, salt cannot cross'], 'Outside is now hypertonic, so osmosis pulls water out.'],
    ['A plant cell sits in fresh water. What happens?', 'It gets firm with turgor pressure', ['It bursts', 'It shrivels'], 'The wall pushes back.'],
    ['A pond creature with no wall loses its contractile vacuole. Then?', 'It swells and may burst', ['It dries out', 'Nothing changes'], 'Water keeps entering and nothing removes it.'],
  ],
  spot: [
    ['Ions cross a bilayer easily because they are tiny.', 'Oxygen crosses easily.', 'Water crosses, but slowly.', 'Charge matters more than size: all ions are blocked.'],
    ['Diffusion needs ATP.', 'Diffusion goes from high to low.', 'Diffusion happens because molecules move randomly.', 'It is passive.'],
    ['In osmosis water moves toward less solute.', 'Osmosis is a kind of diffusion.', 'A hypertonic solution shrivels a cell.', 'Water moves toward MORE solute, where water is less concentrated.'],
  ],
  quiz: [
    ['Name the pair that crosses a pure bilayer most easily.', 'O₂ and CO₂', ['Na⁺ and K⁺', 'Glucose and sucrose'], 'Small nonpolar gases mix with the oily middle.'],
    ['Why does a solution with more solute have less water?', 'Solute takes up room and water clings to it', ['Solute destroys water', 'Solute pushes water out through the air'], 'So there is less free water.'],
    ['Which solution is hypotonic to a human cell?', 'Distilled water', ['Very salty water', 'Body fluid'], 'It has no solute at all.'],
    ['What is a concentration gradient?', 'A difference in concentration between two places', ['A kind of membrane protein', 'The energy in ATP'], 'Diffusion runs down it.'],
  ],
  teach: [
    ['Why is the membrane called semi-permeable?', 'Its oily middle lets nonpolar molecules through but blocks ions and large polar ones.', ['Oily middle', 'Some pass, some blocked']],
    ['Explain osmosis to a friend using a raisin in water.', 'The raisin has more solute inside, so water diffuses in across its membranes and it plumps up. Around it the water is hypotonic.', ['Water toward more solute', 'Hypotonic outside']],
  ],
  case: {
    title: 'Case file: the drip bag',
    story: 'A nurse must run fluid straight into a patient’s vein. The cupboard holds distilled water, 0.9% salt water and 10% salt water.',
    items: [
      ['Which bag is safe?', '0.9% salt water, isotonic to blood cells', ['Distilled water, because it is pure', '10% salt, to give extra minerals'], 'Isotonic means no net water movement.'],
      ['What would distilled water do?', 'Red cells would swell and burst', ['Red cells would shrivel', 'Nothing'], 'It is hypotonic, and red cells have no wall.'],
    ],
  },
})
