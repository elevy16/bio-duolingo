import { makeNode } from './make'

export const carbon = makeNode({
  id: 'carbon',
  stage: 1,
  title: 'Carbon',
  plate: 'carbon',
  branches: [{ id: 'build', name: 'Building' }, { id: 'water', name: 'Water or not' }],
  words: [
    ['Organic molecule', 'A carbon-containing molecule with C–H bonds'],
    ['Hydrocarbon', 'Made only of carbon and hydrogen'],
    ['Isomer', 'Same formula, different arrangement'],
    ['Structural isomer', 'Atoms connected in a different order'],
    ['Functional group', 'A cluster of atoms that gives a molecule its behavior'],
    ['Hydroxyl', 'The –OH group'],
    ['Carboxyl', 'The –COOH group'],
    ['Amino', 'The –NH₂ group'],
    ['Phosphate', 'The –PO₄ group'],
    ['Hydrophilic', 'Water-loving: polar or charged'],
    ['Hydrophobic', 'Water-fearing: nonpolar'],
    ['Hydrophobic interaction', 'Water pushing nonpolar things together'],
    ['Amphipathic', 'Having both kinds of region'],
    ['Micelle', 'A single-layer ball, tails inside'],
    ['Bilayer', 'Two layers, tails in the middle'],
  ],
  mystery: [
    'Glucose and fructose have exactly the same formula, C₆H₁₂O₆. Yet they taste different and your body treats them differently. How?',
    'Same atoms, joined differently. In biology the shape is the meaning, and carbon can make endless shapes.',
  ],
  learns: [
    {
      id: 'carbon',
      title: 'Why carbon?',
      branch: 'build',
      link: 'Besides water, ions and gases, what fills a cell is carbon-based.',
      steps: [
        {
          title: 'Four hands',
          story: 'A building brick with four studs.',
          text: 'Carbon makes four covalent bonds, so it builds long chains, branches and rings, with single or double bonds. An organic molecule contains carbon with C–H bonds. A hydrocarbon has only C and H.',
          diagram: 'skeletons',
        },
        {
          title: 'What they are for',
          text: 'Organic molecules give structure and movement, serve as building blocks and reactants, store energy, and control reactions.',
        },
      ],
      ask: 'Why is carbon so useful?',
      model: 'It makes four bonds, so it can build chains, rings and branches with single or double bonds, giving many shapes and jobs.',
      points: ['Four bonds', 'Chains and rings', 'Many jobs'],
    },
    {
      id: 'isomer',
      title: 'Isomers and groups',
      branch: 'build',
      link: 'Because carbon is so flexible, a formula does not tell the whole story.',
      steps: [
        {
          title: 'Same parts, new model',
          text: 'An isomer has the same molecular formula but a different arrangement. A structural isomer connects the atoms in a different order. Structure decides function.',
          diagram: 'skeletons',
        },
        {
          title: 'Attachments',
          story: 'The same drill with different bits does different work.',
          text: 'A functional group is a cluster on the carbon skeleton that sets how it behaves: hydroxyl (–OH), carboxyl (–COOH), amino (–NH₂), phosphate (–PO₄). You will use these for all the big molecules.',
        },
      ],
      ask: 'What is an isomer, and name four functional groups.',
      model: 'Same formula, different arrangement. Hydroxyl, carboxyl, amino and phosphate.',
      points: ['Same formula', 'Different structure', 'OH, COOH, NH₂, PO₄'],
    },
    {
      id: 'philic',
      title: 'Will it dissolve?',
      branch: 'water',
      link: 'The most testable question in this unit.',
      steps: [
        {
          title: 'Look for O and N',
          text: 'Polar bonds or charges make a molecule hydrophilic: it dissolves. Only nonpolar bonds make it hydrophobic. O and N pull harder than H, C and P, so spot them.',
          diagram: 'bonds',
        },
        {
          title: 'Water’s preference',
          story: 'At a party, old friends keep finding each other and the stranger ends up in a corner with the other strangers.',
          text: 'Water would rather bond with water. To touch as little oil as possible, it pushes nonpolar things together: a hydrophobic interaction. It acts like a kind of bond.',
          diagram: 'oilWater',
        },
      ],
      ask: 'How do you predict if a molecule dissolves, and why does oil clump?',
      model: 'Polar or charged means hydrophilic; nonpolar means hydrophobic. Water prefers itself and squeezes nonpolar molecules together.',
      points: ['Polar or charged dissolves', 'Nonpolar does not', 'Water pushes oil together'],
    },
    {
      id: 'amphi',
      title: 'Both at once',
      branch: 'water',
      link: 'What if one molecule has both?',
      steps: [
        {
          title: 'Two-faced molecules',
          text: 'An amphipathic molecule has a hydrophilic part and a hydrophobic part. A phospholipid has a phosphate head and two fatty acid tails.',
          diagram: 'phospholipid',
        },
        {
          title: 'Balls and sheets',
          text: 'In water they arrange themselves. A micelle is one layer curled into a ball, as soap does, trapping grease among the tails so it rinses away. A bilayer is two layers with tails inside: the basis of the plasma membrane.',
          diagram: 'shapes',
        },
      ],
      ask: 'What is amphipathic, and how does soap remove grease?',
      model: 'Having water-loving and water-fearing parts. Soap forms micelles that hold grease in the middle while the heads face water, so it rinses off.',
      points: ['Both parts', 'Micelle traps grease', 'Bilayer makes membranes'],
    },
  ],
  whole: {
    link: 'Three relationships with water.',
    map: {
      labels: ['Bonds', 'In water', 'Example', 'Remember'],
      columns: [
        { name: 'Hydrophilic', cells: ['Polar or charged', 'Dissolves', 'Salt, sugar', 'Water-loving'] },
        { name: 'Hydrophobic', cells: ['Nonpolar', 'Gets pushed together', 'Oil', 'Water-fearing'] },
        { name: 'Amphipathic', cells: ['Both kinds', 'Builds micelles or bilayers', 'Soap, phospholipid', 'Two-faced'] },
      ],
    },
    story: [
      { title: 'Shapes', text: 'Carbon’s four bonds make skeletons; isomers and functional groups vary what they do.', diagram: 'skeletons' },
      { title: 'Water decides', text: 'Where polar bonds sit decides what dissolves, what clumps and what builds itself into layers.', diagram: 'shapes' },
    ],
    ask: 'Tell how structure decides behavior in carbon molecules.',
    model: 'Carbon makes four bonds, so molecules vary in shape and functional groups. Polar parts are hydrophilic, nonpolar hydrophobic, and amphipathic molecules form micelles and bilayers.',
    points: ['Four bonds', 'Functional groups', 'Philic and phobic', 'Self-assembly'],
  },
  order: [{ task: 'Soap washes grease.', items: ['Soap meets greasy water', 'Tails poke into the grease', 'A micelle closes around it', 'The heads let water rinse it away'] }],
  label: [
    { diagram: 'skeletons', targets: [{ spot: 'ring', prompt: 'Tap the ring' }, { spot: 'double', prompt: 'Tap the double bond' }, { spot: 'chain', prompt: 'Tap the single-bonded chain' }] },
    { diagram: 'shapes', targets: [{ spot: 'micelle', prompt: 'Tap the micelle' }, { spot: 'bilayer', prompt: 'Tap the bilayer' }] },
  ],
  predict: [
    ['A molecule is a long chain of only C and H. In water it…', 'Is pushed together with others like it', ['Dissolves readily', 'Ionizes'], 'It is a hydrocarbon: nonpolar.'],
    ['You add several hydroxyl groups to a small molecule. It becomes…', 'More water-soluble', ['More water-fearing', 'A hydrocarbon'], 'O–H bonds are polar.'],
  ],
  spot: [
    ['Isomers have different molecular formulas.', 'Structure decides function.', 'Carbon makes four bonds.', 'Same formula, different arrangement.'],
    ['A micelle has two layers.', 'Soap forms micelles.', 'A bilayer hides its tails.', 'A micelle is a single layer in a ball.'],
  ],
  quiz: [
    ['Which is an organic molecule?', 'Methane, CH₄', ['Water', 'Table salt'], 'Carbon with C–H bonds.'],
    ['Which group is –COOH?', 'Carboxyl', ['Hydroxyl', 'Amino'], 'Head of a fatty acid.'],
    ['Which group contains nitrogen?', 'Amino', ['Phosphate', 'Carboxyl'], '–NH₂.'],
    ['Two sugars share C₆H₁₂O₆ but are joined differently. They are…', 'Structural isomers', ['The same molecule', 'Functional groups'], 'Order of connections differs.'],
    ['A hydrophobic interaction is…', 'Water pushing nonpolar things together', ['A covalent bond between oils', 'Water dissolving salt'], 'It acts like a weak bond.'],
    ['Which is –PO₄?', 'Phosphate', ['Hydroxyl', 'Hydrocarbon'], 'On phospholipid heads and ATP.'],
  ],
  teach: [
    ['How can you predict whether something dissolves in water?', 'Look for polar bonds (O or N) or charges: hydrophilic. Only C–C and C–H: hydrophobic.', ['O and N', 'Nonpolar does not dissolve']],
    ['What is amphipathic, with an example.', 'A molecule with a water-loving and a water-fearing part, such as a phospholipid or soap.', ['Both parts', 'An example']],
  ],
  case: {
    title: 'Case file: the greasy pan',
    story: 'Water alone will not clean a greasy pan. A drop of soap does.',
    items: [
      ['Why does water alone fail?', 'Grease is nonpolar, so water cannot surround it', ['Grease is charged', 'Water is nonpolar'], 'Like dissolves like.'],
      ['Why does soap work?', 'It is amphipathic and forms micelles', ['It is a pure hydrocarbon', 'It breaks water’s bonds for good'], 'Tails hold grease, heads face water.'],
    ],
  },
})
