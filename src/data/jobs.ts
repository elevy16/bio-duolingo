import { makeNode } from './make'

export const jobs = makeNode({
  id: 'jobs',
  stage: 2,
  title: 'Proteins at Work',
  plate: 'work',
  branches: [{ id: 'jobs', name: 'Four jobs' }, { id: 'control', name: 'Control' }],
  words: [
    ['Active site', 'Where an enzyme binds its substrate'],
    ['Optimal conditions', 'The temperature and pH where an enzyme works fastest'],
    ['Competitive inhibitor', 'Blocks the active site itself'],
    ['Allosteric inhibitor', 'Binds elsewhere and changes the shape'],
    ['Feedback inhibition', 'The end product shuts off an early step'],
    ['Homeostasis', 'Keeping levels steady'],
    ['Regulator', 'A protein that turns other molecules on or off'],
    ['Phosphate tag', 'A chemical group added to switch a protein'],
    ['Collagen', 'A triple helix rope that strengthens tissue'],
    ['Pump', 'A protein that moves ions across a membrane'],
    ['Motor', 'A protein that walks along other proteins'],
  ],
  mystery: [
    'Your cells make isoleucine step by step, but never pile up too much. No one is counting. How do they know when to stop?',
    'The product itself presses the off switch. That is one of many things proteins do by changing shape.',
  ],
  learns: [
    {
      id: 'enz',
      title: 'Enzymes and their comfort zone',
      branch: 'jobs',
      link: 'Job one. You met enzymes; now where and when they work.',
      steps: [
        {
          title: 'The active site',
          text: 'Almost all enzymes are proteins. The substrate fits the active site like lock and key, becomes products, and leaves. The enzyme works again.',
          diagram: 'lock',
          example: 'Sucrase splits sucrose into glucose and fructose.',
        },
        {
          title: 'Best conditions',
          text: 'Optimal conditions are the temperature and pH where an enzyme is fastest: about 37°C for human enzymes, about 75°C for heat-loving bacteria; pepsin near pH 2, trypsin near pH 8. Far from there, the shape changes and it slows.',
        },
      ],
      ask: 'Where does a substrate bind, and why do pH and temperature matter?',
      model: 'At the active site. Too far from the optimum the enzyme’s shape changes, so it works less well.',
      points: ['Active site', 'Optimum', 'Shape'],
    },
    {
      id: 'other',
      title: 'Regulators, structures, movers',
      branch: 'jobs',
      link: 'Three more jobs.',
      steps: [
        {
          title: 'Regulators',
          text: 'A regulator switches other molecules on or off: just by binding, by cutting them, or by adding or removing a phosphate tag. One switching the next makes pathways and networks that pass information.',
        },
        {
          title: 'Structures',
          text: 'Proteins build fibers, blobs and jellies. Collagen is three chains twisted into a rope, a triple helix, strengthening skin, tendons and bone: about 30% of your protein.',
        },
        {
          title: 'Pumps and motors',
          text: 'They work by changing shape. A pump, such as the Ca²⁺ pump, uses ATP to move ions across a membrane. A motor walks along other proteins to contract muscle and carry cargo.',
          example: 'By the numbers: 30,000+ kinds of protein, usually 300–700 amino acids. Titin has 34,350. Rubisco is the most abundant on Earth.',
        },
      ],
      ask: 'Name the four jobs of proteins with an example of each.',
      model: 'Enzymes (sucrase), regulators (phosphate tagging), structures (collagen), pumps and motors (Ca²⁺ pump).',
      points: ['Enzymes', 'Regulators', 'Structures', 'Pumps and motors'],
    },
    {
      id: 'inhib',
      title: 'Two ways to block',
      branch: 'control',
      link: 'A cell must also turn enzymes down.',
      steps: [
        {
          title: 'Block the door or bend the lock',
          story: 'Gum in the keyhole, or someone twisting the lock from the side.',
          text: 'A competitive inhibitor sits in the active site so the substrate cannot. An allosteric inhibitor (“other site”, noncompetitive) binds elsewhere and changes the shape so the active site no longer fits.',
          diagram: 'inhibitors',
        },
      ],
      ask: 'Compare the two inhibitors.',
      model: 'Competitive blocks the active site; allosteric binds somewhere else and reshapes it.',
      points: ['Active site', 'Other site', 'Shape change'],
    },
    {
      id: 'feedback',
      title: 'Feedback inhibition',
      branch: 'control',
      link: 'Now back to isoleucine.',
      steps: [
        {
          title: 'A thermostat',
          text: 'Five enzymes turn threonine into isoleucine. When isoleucine builds up, it binds the first enzyme allosterically and shuts the path. When it is used up, the enzyme restarts. This feedback inhibition keeps homeostasis.',
          diagram: 'feedback',
        },
      ],
      ask: 'How does the cell stop making too much isoleucine?',
      model: 'Isoleucine binds enzyme 1 at an allosteric site and switches it off until levels fall.',
      points: ['End product', 'First enzyme', 'Homeostasis'],
    },
  ],
  whole: {
    link: 'The four jobs.',
    map: {
      labels: ['Does what', 'Example'],
      columns: [
        { name: 'Enzymes', cells: ['Speed reactions', 'Sucrase'] },
        { name: 'Regulators', cells: ['Switch molecules', 'Adding a phosphate'] },
        { name: 'Structures', cells: ['Hold things together', 'Collagen'] },
        { name: 'Pumps and motors', cells: ['Move things', 'Ca²⁺ pump'] },
      ],
    },
    story: [
      { title: 'Shape does the work', text: 'Every job depends on a fitted shape that can change.', diagram: 'lock' },
      { title: 'And gets controlled', text: 'Inhibitors and feedback change that shape or block it, keeping levels steady.', diagram: 'feedback' },
    ],
    ask: 'Tell how proteins both do work and are controlled.',
    model: 'They act as enzymes, regulators, structures, pumps and motors. Competitive and allosteric inhibitors, and feedback from end products, turn enzymes off.',
    points: ['Four jobs', 'Two inhibitors', 'Feedback'],
  },
  order: [{ task: 'The isoleucine thermostat.', items: ['Threonine enters the pathway', 'Isoleucine builds up', 'It binds enzyme 1', 'The pathway stops', 'Isoleucine is used and it restarts'] }],
  label: [
    { diagram: 'inhibitors', targets: [{ spot: 'allosteric', prompt: 'Tap allosteric inhibition' }, { spot: 'competitive', prompt: 'Tap competitive inhibition' }] },
    { diagram: 'feedback', targets: [{ spot: 'first', prompt: 'Tap the enzyme that gets switched off' }, { spot: 'product', prompt: 'Tap the molecule that gives the signal' }] },
  ],
  predict: [
    ['You add lots more substrate. Which inhibitor can be outcompeted?', 'Competitive', ['Allosteric', 'Neither ever'], 'They fight for the same site.'],
    ['Pepsin is moved to pH 8. It will…', 'Work much worse', ['Work best', 'Turn into trypsin'], 'Its optimum is about 2.'],
  ],
  spot: [
    ['An allosteric inhibitor sits in the active site.', 'A competitive inhibitor blocks the substrate.', 'Allosteric means other site.', 'It binds somewhere else.'],
    ['Feedback inhibition speeds a pathway when product piles up.', 'Isoleucine acts on enzyme 1.', 'It keeps homeostasis.', 'It shuts the pathway off.'],
  ],
  quiz: [
    ['The place a substrate binds is the…', 'Active site', ['Allosteric site', 'R group'], 'Lock and key.'],
    ['Optimal conditions are…', 'Where the enzyme works fastest', ['Where it denatures', 'Always 37°C for all life'], 'Temperature and pH.'],
    ['Homeostasis is…', 'Keeping levels steady', ['Breaking polymers', 'Unfolding'], 'Often by negative feedback.'],
    ['A protein that switches another on is a…', 'Regulator', ['Structure', 'Motor'], 'Job two.'],
    ['Which is a chemical tag used to switch proteins?', 'Phosphate tag', ['Cellulose', 'Peptide tag'], 'Added or removed.'],
    ['Which strengthens tendons?', 'Collagen', ['Sucrase', 'Hemoglobin'], 'Triple helix.'],
    ['A protein that moves Ca²⁺ across a membrane is a…', 'Pump', ['Motor', 'Regulator'], 'Uses ATP.'],
    ['A protein that carries cargo along fibers is a…', 'Motor', ['Pump', 'Inhibitor'], 'It walks.'],
  ],
  teach: [
    ['Explain feedback inhibition like a thermostat.', 'Enough product turns the first step off; when it runs low the step turns on again.', ['Product is the signal', 'Reversible']],
    ['Competitive versus allosteric.', 'One blocks the door, the other bends the lock from elsewhere.', ['Same site', 'Other site']],
  ],
  case: {
    title: 'Case file: the stomach enzyme',
    story: 'A scientist puts pepsin and trypsin in the same neutral-to-basic tube at pH 8.',
    items: [
      ['Which works well?', 'Trypsin', ['Pepsin', 'Neither has a preference'], 'Its optimum is about pH 8.'],
      ['Why does the other struggle?', 'The pH changes its shape', ['Its sequence changed', 'It ran out of ATP'], 'Far from optimum.'],
    ],
  },
})
