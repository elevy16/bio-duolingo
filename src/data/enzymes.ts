import { makeNode } from './make'

export const enzymes = makeNode({
  id: 'enzymes',
  stage: 1,
  title: 'ATP and Enzymes',
  plate: 'enzyme',
  branches: [{ id: 'atp', name: 'ATP' }, { id: 'enz', name: 'Enzymes' }],
  words: [
    ['ATP', 'The cell’s energy carrier, with three phosphates'],
    ['ADP', 'What is left after one phosphate comes off'],
    ['Inorganic phosphate', 'The free phosphate released, Pi'],
    ['Nucleotide', 'A base, a sugar and phosphate'],
    ['Coupling', 'Using a downhill reaction to drive an uphill one'],
    ['Enzyme', 'A biological catalyst'],
    ['Catalyst', 'Something that speeds a reaction without being used up'],
    ['Activation energy', 'The hump a reaction must get over to start'],
    ['Substrate', 'The reactant an enzyme works on'],
    ['Specificity', 'Fitting one thing and not others'],
    ['Lock and key', 'The picture of a substrate fitting an enzyme exactly'],
    ['Induced fit', 'The enzyme flexing to fit as it binds'],
  ],
  mystery: [
    'Sugar can sit in a jar for years, although burning it releases lots of energy. In your body it is used within minutes. What changed?',
    'A reaction that can go still needs a push to get started. Enzymes lower that hump, and ATP pays for the uphill jobs.',
  ],
  learns: [
    {
      id: 'atp',
      title: 'ATP',
      branch: 'atp',
      link: 'Endergonic reactions need payment. Here is the coin.',
      steps: [
        {
          title: 'Three phosphates',
          text: 'ATP, adenosine triphosphate, is a nucleotide: adenine, a 5-carbon sugar and three phosphates.',
          diagram: 'atp',
        },
        {
          title: 'Spend it',
          story: 'A compressed spring you can release where you need it.',
          text: 'ATP + H₂O → ADP + Pi (inorganic phosphate) + energy, ΔG about −7.3 kcal/mol. Breaking the phosphate–phosphate bond link releases free energy overall. Cells rebuild ATP from ADP using food or sunlight.',
          diagram: 'atp',
          example: 'Precisely: breaking a bond costs energy; the release comes because the products are more stable.',
        },
      ],
      ask: 'What is ATP made of, and what happens when it is used?',
      model: 'Adenine, a sugar and three phosphates. Hydrolysis gives ADP, Pi and energy, which powers cell work.',
      points: ['Nucleotide', 'Three phosphates', 'ADP + Pi + energy'],
    },
    {
      id: 'couple',
      title: 'Coupling',
      branch: 'atp',
      link: 'How does the energy reach the job?',
      steps: [
        {
          title: 'Sharing a step',
          text: 'Coupling joins an exergonic reaction to an endergonic one through a shared piece, often the phosphate. −7.3 plus +3.3 gives −4 kcal/mol: the pair goes forward.',
          example: 'Hexokinase uses ATP to put a phosphate on glucose. (Your notes mark some coupling slides “skip”.)',
        },
      ],
      ask: 'How can an uphill reaction happen in a cell?',
      model: 'It is coupled to ATP hydrolysis so the total ΔG is negative.',
      points: ['Couple to ATP', 'Total ΔG negative'],
    },
    {
      id: 'enz',
      title: 'Enzymes',
      branch: 'enz',
      link: 'Downhill is not the same as quick.',
      steps: [
        {
          title: 'The hump',
          story: 'A ball in a dip on a hilltop needs a nudge before it can roll.',
          text: 'Reactions must pass through an activated in-between state. The energy needed is the activation energy. A catalyst lowers it and is not used up. An enzyme is a biological catalyst; it does not change ΔG.',
          diagram: 'hill',
          example: 'Your notes mark the activation energy slide “skip”, so treat this as background.',
        },
        {
          title: 'A short history',
          text: 'Diastase, which speeds starch into sugar, was found in barley in 1833. Pasteur spoke of “ferments” in living cells. Buchner showed enzymes work outside cells (Nobel prize 1907). Names usually end in -ase.',
          example: 'Lactase breaks down lactose.',
        },
        {
          title: 'Fit',
          text: 'Most enzymes work on one reaction. That specificity comes from binding the substrate, mostly with many weak bonds such as hydrogen bonds. Lock and key pictures an exact fit; induced fit means a flexible enzyme molds as it binds.',
          diagram: 'lock',
        },
      ],
      ask: 'What does an enzyme do, and why is it specific?',
      model: 'It lowers activation energy to speed a reaction. Its binding site fits its substrate through many weak bonds, like lock and key or induced fit.',
      points: ['Lowers activation energy', 'Fits its substrate', 'Weak bonds', 'Not used up'],
    },
  ],
  whole: {
    link: 'Two helpers, two different jobs.',
    map: {
      labels: ['Problem', 'Does', 'Changes ΔG?', 'Afterwards'],
      columns: [
        { name: 'ATP', cells: ['The reaction is uphill', 'Supplies free energy', 'Yes, for the coupled pair', 'Becomes ADP and must be recharged'] },
        { name: 'Enzyme', cells: ['The reaction is too slow', 'Lowers activation energy', 'No', 'Unchanged, ready again'] },
      ],
    },
    story: [
      { title: 'Which way', text: 'ATP hydrolysis is strongly exergonic, so coupling it can drive an uphill job.', diagram: 'atp' },
      { title: 'How fast', text: 'Enzymes make chosen reactions fast, so the cell controls its chemistry by controlling enzymes.', diagram: 'lock' },
    ],
    ask: 'Explain how ATP and enzymes solve different problems.',
    model: 'ATP provides energy for uphill reactions through coupling. Enzymes lower activation energy so reactions go fast, specifically, without being used up.',
    points: ['ATP: energy', 'Coupling', 'Enzyme: speed', 'Specificity'],
  },
  order: [
    { task: 'An enzyme at work.', items: ['Substrate arrives', 'It binds the enzyme', 'The activation hump is lowered', 'Product leaves and the enzyme is free'] },
    { task: 'The ATP cycle.', items: ['ATP is used', 'ADP and Pi are left', 'Food energy rejoins them', 'ATP is ready again'] },
  ],
  label: [
    { diagram: 'atp', targets: [{ spot: 'last', prompt: 'Tap the phosphate that usually comes off' }, { spot: 'ribose', prompt: 'Tap the sugar' }, { spot: 'adenine', prompt: 'Tap the adenine' }] },
    { diagram: 'lock', targets: [{ spot: 'substrate', prompt: 'Tap the substrate' }, { spot: 'site', prompt: 'Tap where it binds' }, { spot: 'enzyme', prompt: 'Tap the enzyme' }] },
  ],
  predict: [
    ['You add an enzyme to an endergonic reaction with no energy source. Then?', 'It still will not go forward overall', ['It goes quickly', 'ΔG turns negative'], 'Enzymes do not change ΔG.'],
    ['An enzyme’s binding site changes shape. It will likely…', 'Stop binding its substrate', ['Bind everything', 'Make more ATP'], 'Specificity is shape.'],
  ],
  spot: [
    ['Enzymes are used up in each reaction.', 'Lactase works on lactose.', 'Enzymes lower activation energy.', 'A catalyst comes out unchanged.'],
    ['ATP has two phosphates.', 'ADP has two phosphates.', 'Pi stands for inorganic phosphate.', 'Tri means three.'],
  ],
  quiz: [
    ['ATP belongs to which kind of molecule?', 'Nucleotide', ['Lipid', 'Polysaccharide'], 'Base, sugar, phosphate.'],
    ['What are the products of ATP hydrolysis?', 'ADP and inorganic phosphate', ['AMP and water', 'Glucose and O₂'], 'Plus energy.'],
    ['What is coupling?', 'Using an exergonic reaction to drive an endergonic one', ['Joining two enzymes', 'Binding water to salt'], 'They share a piece.'],
    ['What is a catalyst?', 'Something that speeds a reaction without being used up', ['A source of energy', 'A reactant'], 'Enzymes are catalysts.'],
    ['What is induced fit?', 'The enzyme changes shape a bit as it binds', ['The substrate is forced in by ATP', 'Any molecule can bind'], 'Flexible molecules mold together.'],
    ['Which picture shows an exact preformed fit?', 'Lock and key', ['Induced fit', 'Coupling'], 'One key, one lock.'],
  ],
  teach: [
    ['Why is ATP called the energy currency?', 'It is made using energy from food or light and spent wherever a job needs it.', ['Made then spent', 'Powers uphill work']],
    ['Explain enzyme specificity to a friend.', 'The active part’s shape and charges fit one substrate, held by many weak bonds.', ['Shape fit', 'Weak bonds']],
  ],
  case: {
    title: 'Case file: the milk problem',
    story: 'Someone who makes little lactase feels ill after drinking milk.',
    items: [
      ['What goes wrong?', 'Lactose is broken down too slowly', ['Milk has no energy', 'Lactose becomes endergonic'], 'The catalyst is missing.'],
      ['Why can’t another enzyme do it?', 'Enzymes are specific to their substrate', ['Enzymes are all used up', 'Only ATP can break sugar'], 'Shape must match.'],
    ],
  },
})
