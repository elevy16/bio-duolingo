import { makeNode } from './make'

export const pumps = makeNode({
  id: 'pumps',
  title: 'Helpers and Pumps',
  plate: 'pumps',
  branches: [{ id: 'down', name: 'Downhill, helped' }, { id: 'up', name: 'Uphill, paid' }],
  words: [
    ['Transmembrane protein', 'A protein that goes all the way across the membrane'],
    ['Facilitated diffusion', 'Downhill movement that needs a protein but no energy'],
    ['Channel protein', 'A tunnel through the membrane'],
    ['Aquaporin', 'A channel for water'],
    ['Carrier protein', 'A protein that binds something, changes shape and lets it go on the other side'],
    ['Active transport', 'Moving something against its gradient, using energy'],
    ['ATP', 'The cell’s common energy molecule'],
    ['Primary active transport', 'A pump spending energy directly'],
    ['Secondary active transport', 'One molecule’s downhill flow drags another uphill'],
    ['Sodium–potassium pump', 'Moves 3 Na⁺ out and 2 K⁺ in per ATP'],
    ['Calcium pump', 'Pushes Ca²⁺ out of the cytosol'],
    ['Proton pump', 'Pushes H⁺ out of the cell'],
    ['Cotransporter', 'A protein that moves two substances at once'],
    ['Symporter', 'Moves two things in the same direction'],
    ['Antiporter', 'Moves two things in opposite directions'],
  ],
  mystery: [
    'Your cells need glucose, but glucose cannot cross the bilayer. And some cells hold sugar at 50 times the level outside. How?',
    'Proteins set into the membrane. Some are doors that let things roll downhill. Others are pumps that push uphill and send the bill to ATP.',
  ],
  learns: [
    {
      id: 'fit',
      title: 'Proteins in the oil',
      branch: 'down',
      link: 'The blocked things need a door. The door is a protein, and first it has to sit in all that oil.',
      steps: [
        {
          title: 'Dressed for the neighborhood',
          story: 'A diver wears a wetsuit where the water is and keeps their face where the air is.',
          text: 'A transmembrane protein crosses the whole membrane. The stretch in the middle, often alpha helices, has hydrophobic R groups that sit happily against the lipid tails. Its water-loving parts stick out on both sides, so it stays put.',
          diagram: 'doors',
        },
      ],
      ask: 'Why can a transmembrane protein sit stably in the membrane?',
      model: 'The part inside the membrane has hydrophobic R groups that mix with the oily tails, while its water-loving parts stick out into the water on both sides.',
      points: ['Hydrophobic R groups in the middle', 'Water-loving parts outside'],
    },
    {
      id: 'facilitated',
      title: 'Facilitated diffusion',
      branch: 'down',
      link: 'First kind of help: a way through, but still only downhill.',
      steps: [
        {
          title: 'A tunnel',
          text: 'Facilitated diffusion means a protein helps something move from high to low concentration. No energy. A channel protein is a tunnel for ions or water; some have gates and most are picky. A water channel is an aquaporin.',
          diagram: 'doors',
        },
        {
          title: 'A revolving door',
          story: 'You step in on one side, the door turns, you step out on the other.',
          text: 'A carrier protein binds its molecule in a pocket, changes shape, and releases it on the other side. The glucose transporter works like this. Carriers are selective too.',
        },
      ],
      ask: 'Compare a channel and a carrier. Does facilitated diffusion use energy?',
      model: 'A channel is a tunnel for ions or water, such as an aquaporin. A carrier binds, changes shape and releases. Both move things down their gradient with no energy.',
      points: ['Channel: tunnel', 'Carrier: shape change', 'Downhill', 'No energy'],
    },
    {
      id: 'primary',
      title: 'Pumping uphill',
      branch: 'up',
      link: 'What if the cell wants more of something than there is outside?',
      steps: [
        {
          title: 'Paying to push',
          story: 'Water flows downhill alone. To get it upstairs you need a pump and an electricity bill.',
          text: 'Active transport moves molecules from LOW to HIGH concentration, against the gradient. It needs energy. When a pump spends it directly, usually from ATP, that is primary active transport. The pump changes shape as it works.',
        },
        {
          title: 'Two famous pumps',
          text: 'The calcium pump uses ATP to push Ca²⁺ out of the cytosol, where it is kept very low. The sodium–potassium pump moves 3 Na⁺ out and 2 K⁺ in for each ATP.',
          diagram: 'doors',
        },
      ],
      ask: 'What is primary active transport? Give two examples.',
      model: 'A pump spending energy, usually ATP, to move something against its gradient. The calcium pump pushes Ca²⁺ out of the cytosol; the sodium–potassium pump moves 3 Na⁺ out and 2 K⁺ in.',
      points: ['Against the gradient', 'ATP', 'Calcium pump', '3 Na⁺ out, 2 K⁺ in'],
    },
    {
      id: 'secondary',
      title: 'Riding someone else’s wave',
      branch: 'up',
      link: 'The clever one: uphill movement with no ATP at the door itself.',
      steps: [
        {
          title: 'A water wheel',
          story: 'First you carry water up to a tank. Then the water falling out turns a wheel that lifts something else.',
          text: 'A proton pump uses ATP to push H⁺ out, so H⁺ piles up outside. H⁺ then flows back in through a symporter that drags sucrose in with it, even uphill. That is secondary active transport, or cotransport.',
          diagram: 'cotransport',
        },
        {
          title: 'Two directions',
          text: 'A cotransporter moves two substances at once. A symporter moves them the same way. An antiporter moves them opposite ways.',
          example: 'Where did the energy come from in the end? ATP, spent earlier by the proton pump.',
        },
      ],
      ask: 'Explain how a cell gets sucrose uphill using H⁺.',
      model: 'A proton pump uses ATP to push H⁺ out. H⁺ flows back in down its gradient through a symporter, which carries sucrose in against its gradient.',
      points: ['Proton pump uses ATP', 'H⁺ flows back downhill', 'Symporter carries sucrose uphill'],
    },
  ],
  whole: {
    link: 'Three ways across. This is the table that shows up on tests.',
    map: {
      labels: ['Direction', 'Energy', 'Protein', 'Example'],
      columns: [
        { name: 'Simple diffusion', cells: ['Downhill, straight through', 'Free', 'None needed', 'O₂ into blood'] },
        { name: 'Facilitated diffusion', cells: ['Downhill, with help', 'Still free', 'Channel or carrier', 'Glucose into a cell'] },
        { name: 'Active transport', cells: ['Uphill', 'Costs ATP or a gradient', 'Pump or cotransporter', 'Sodium–potassium pump'] },
      ],
    },
    story: [
      { title: 'Downhill', text: 'Oily things just cross. Ions and sugars need a transmembrane protein: a channel or a carrier. Both are free, because they only go downhill.', diagram: 'doors' },
      { title: 'Uphill', text: 'Pumps pay with ATP (primary). Cotransporters spend a gradient that a pump built (secondary). Either way, energy made the uphill move possible.', diagram: 'cotransport' },
    ],
    ask: 'Walk through every way of getting across the membrane.',
    model: 'Simple diffusion for small nonpolar molecules; facilitated diffusion through channels or carriers, downhill and free; primary active transport by pumps using ATP; secondary active transport by cotransporters using a gradient.',
    points: ['Simple diffusion', 'Channels and carriers', 'Downhill is free', 'Pumps use ATP', 'Cotransport uses a gradient'],
  },
  order: [
    { task: 'Sucrose gets pulled into a cell.', items: ['Proton pump spends ATP', 'H⁺ builds up outside', 'H⁺ flows back through the symporter', 'Sucrose is carried in with it'] },
    { task: 'A carrier protein moves glucose.', items: ['Glucose binds the pocket', 'The protein changes shape', 'Glucose is released on the other side'] },
  ],
  label: [
    { diagram: 'doors', targets: [{ spot: 'carrier', prompt: 'Tap the carrier protein' }, { spot: 'pump', prompt: 'Tap the one doing active transport' }, { spot: 'channel', prompt: 'Tap where an aquaporin belongs' }] },
    { diagram: 'cotransport', targets: [{ spot: 'symporter', prompt: 'Tap the symporter' }, { spot: 'pump', prompt: 'Tap what spends the ATP' }] },
  ],
  predict: [
    ['A poison stops all ATP production. Which stops first?', 'The calcium pump', ['O₂ entering', 'Water through aquaporins'], 'Only the pump spends ATP directly.'],
    ['The proton pump is switched off. What happens to the H⁺/sucrose symporter?', 'It soon stops pulling sucrose uphill', ['It speeds up', 'Nothing, it uses no ATP'], 'Its gradient runs out.'],
    ['Glucose is higher outside than inside. A glucose carrier is added. What happens?', 'Glucose moves in, free', ['Glucose moves out', 'ATP is needed'], 'Downhill through a carrier is facilitated diffusion.'],
  ],
  spot: [
    ['A channel can push ions uphill.', 'An aquaporin is a channel for water.', 'A carrier changes shape.', 'A channel only lets things go downhill, so it is never active transport.'],
    ['Secondary active transport needs no energy at all.', 'An antiporter moves two things opposite ways.', 'ATP is a common energy source.', 'It spends a gradient that ATP built.'],
    ['The sodium–potassium pump moves 3 Na⁺ in.', 'The calcium pump uses ATP.', 'Active transport goes from low to high.', 'It moves 3 Na⁺ OUT and 2 K⁺ in.'],
  ],
  quiz: [
    ['Which describes a transmembrane protein that acts as a channel protein?', 'It spans the membrane and forms a tunnel', ['It floats in the cytoplasm', 'It sits only on the surface'], 'A channel protein must reach all the way through.'],
    ['Ca²⁺ is pumped out using ATP. What is this?', 'Primary active transport', ['Facilitated diffusion', 'Secondary active transport'], 'Energy is spent directly.'],
    ['Classify: O₂ entering a cell.', 'Simple diffusion', ['Facilitated diffusion', 'Primary active transport'], 'Small and nonpolar: straight through the lipids.'],
    ['Classify: glucose entering down its gradient through a transporter.', 'Facilitated diffusion', ['Simple diffusion', 'Secondary active transport'], 'Downhill, with a protein, no energy.'],
    ['Water moving through an aquaporin is…', 'Facilitated diffusion', ['Active transport', 'Endocytosis'], 'Downhill through a channel. It is also osmosis.'],
    ['What makes a symporter different from an antiporter?', 'A symporter moves both the same way', ['A symporter uses ATP', 'An antiporter is a channel'], 'Sym = together.'],
    ['Both are cotransporters. A cell holds sucrose 50× higher inside using one. Is this active transport?', 'Yes, sucrose moves against its gradient', ['No, the symporter uses no ATP', 'No, sucrose is a sugar'], 'Uphill is what makes it active.'],
  ],
  teach: [
    ['Facilitated diffusion versus active transport.', 'Both use membrane proteins. Facilitated diffusion goes down the gradient for free; active transport goes against it and costs energy such as ATP.', ['Both use proteins', 'Down and free', 'Up and costly']],
    ['Where does the energy for secondary active transport come from?', 'From a gradient, for example H⁺ built by a proton pump that used ATP.', ['A gradient', 'Built with ATP']],
  ],
  case: {
    title: 'Case file: the stubborn root',
    story: 'A plant root keeps taking in sugar even when the soil has far less of it than the root does. When a drug blocks its proton pump, uptake slowly stops.',
    items: [
      ['What kind of transport is the sugar uptake?', 'Secondary active transport', ['Simple diffusion', 'Facilitated diffusion'], 'Uphill, and dependent on the H⁺ gradient.'],
      ['Why does it stop slowly, not instantly?', 'The leftover H⁺ gradient runs down first', ['ATP refills the symporter', 'The channel closes over hours'], 'The symporter works while the gradient lasts.'],
    ],
  },
})
