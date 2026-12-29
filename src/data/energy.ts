import { makeNode } from './make'

export const energy = makeNode({
  id: 'energy',
  stage: 1,
  title: 'Energy',
  plate: 'energy',
  branches: [{ id: 'laws', name: 'The laws' }, { id: 'go', name: 'Will it go?' }],
  words: [
    ['Conservation of mass', 'Atoms in equals atoms out'],
    ['First law of thermodynamics', 'Energy changes form but is never made or destroyed'],
    ['Second law of thermodynamics', 'Disorder of the whole system tends to increase'],
    ['Entropy', 'Disorder'],
    ['Potential energy', 'Stored ability to cause motion'],
    ['Kinetic energy', 'Energy of motion'],
    ['Spontaneous', 'Able to happen without energy put in'],
    ['Gibbs free energy', 'The bookkeeping, ΔG, that says whether a reaction can go'],
    ['Exergonic', 'Releases free energy, negative ΔG'],
    ['Endergonic', 'Needs free energy, positive ΔG'],
    ['Anabolic', 'Building bigger molecules from small ones'],
    ['Catabolic', 'Breaking big molecules down'],
    ['Photosynthesis', 'Using light to build sugar from CO₂ and water'],
  ],
  mystery: [
    'A dropped glass shatters. You never see the pieces jump back into a glass. Yet your body builds beautifully ordered things all day. Are you breaking the rules?',
    'No. You pay for your order by making more disorder around you, mostly as heat. This node is the rulebook every reaction follows.',
  ],
  learns: [
    {
      id: 'laws',
      title: 'What is never lost',
      branch: 'laws',
      link: 'Cells transform matter and energy. Start with what cannot change.',
      steps: [
        {
          title: 'Atoms balance',
          text: 'Conservation of mass: atoms in = atoms out. In C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O there are 6 carbons, 12 hydrogens and 18 oxygens on each side. To balance, change only the numbers in front, never the small ones inside a formula: N₂ + 3 H₂ → 2 NH₃.',
        },
        {
          title: 'Two laws',
          text: 'First law of thermodynamics: energy is transformed, never created or destroyed. Second law of thermodynamics: the total entropy, or disorder, of the participating systems increases.',
          example: 'Perfume spreading through a room. A cell stays ordered only by raising disorder around it.',
        },
        {
          title: 'Stored and moving',
          story: 'A stretched rubber band, then the snap.',
          text: 'Potential energy is stored ability to cause motion, held in bonds and electrons. Kinetic energy is motion. Released bond energy can become heat, make or break another bond, or change a molecule’s shape.',
        },
      ],
      ask: 'State both laws, and the difference between potential and kinetic energy.',
      model: 'Energy is never created or destroyed; total entropy increases. Potential energy is stored, kinetic is motion.',
      points: ['First law', 'Second law', 'Stored vs motion'],
    },
    {
      id: 'spont',
      title: 'Which way will it go?',
      branch: 'go',
      link: 'Some reactions happen on their own. Which?',
      steps: [
        {
          title: 'Two pushes',
          text: 'A reaction is spontaneous when it releases bond energy and/or increases entropy. Gibbs free energy, ΔG, adds these up.',
        },
        {
          title: 'Down or up the hill',
          text: 'Exergonic: releases free energy, ΔG negative, spontaneous (a burning log, rusting, digestion). Endergonic: needs free energy, ΔG positive (photosynthesis, charging a battery).',
          diagram: 'hill',
          example: 'Spontaneous does not mean fast.',
        },
      ],
      ask: 'What makes a reaction spontaneous, and what are exergonic and endergonic?',
      model: 'Releasing energy and increasing disorder, summarized by ΔG. Exergonic has negative ΔG; endergonic positive and needs energy.',
      points: ['Energy release, entropy', 'Exergonic: −ΔG', 'Endergonic: +ΔG'],
    },
    {
      id: 'rules',
      title: 'Rules of thumb',
      branch: 'go',
      link: 'You can often guess without numbers.',
      steps: [
        {
          title: 'Build or break',
          text: 'Anabolic reactions build big from small: usually endergonic. Catabolic reactions break big into small: usually exergonic. C–H bonds hold more usable energy than C–O bonds.',
          diagram: 'hill',
        },
        {
          title: 'The pair that runs the world',
          text: 'Photosynthesis, 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, is endergonic and takes light. Respiration runs it backwards and is exergonic. An endergonic step can also be paid for by coupling it to an exergonic one.',
        },
      ],
      ask: 'Is photosynthesis exergonic or endergonic? Why?',
      model: 'Endergonic: it builds a big molecule from small ones, lowering entropy and storing energy, so it needs light.',
      points: ['Endergonic', 'Builds big from small', 'Needs light'],
    },
  ],
  whole: {
    link: 'Two kinds of reaction.',
    map: {
      labels: ['ΔG', 'Energy', 'Usually', 'Example'],
      columns: [
        { name: 'Exergonic', cells: ['Negative', 'Released', 'Catabolic: breaking down', 'Respiration'] },
        { name: 'Endergonic', cells: ['Positive', 'Must be supplied', 'Anabolic: building up', 'Photosynthesis'] },
      ],
    },
    story: [
      { title: 'Nothing from nothing', text: 'Atoms balance and energy only changes form, while total disorder rises.' },
      { title: 'So cells pay', text: 'Downhill reactions go on their own. Uphill ones need free energy, from light or from a coupled downhill reaction.', diagram: 'hill', example: 'Next: ATP, the coin they pay with.' },
    ],
    ask: 'Tell how energy rules apply to a living cell.',
    model: 'Mass and energy are conserved and entropy rises. Exergonic catabolic reactions release free energy; endergonic anabolic ones need it, so cells couple them.',
    points: ['Conservation', 'Entropy', 'Exergonic vs endergonic', 'Coupling'],
  },
  order: [{ task: 'Energy from the sun to your muscles.', items: ['Light arrives', 'Photosynthesis stores it in sugar', 'Respiration breaks the sugar down', 'Movement and heat'] }],
  label: [{ diagram: 'hill', targets: [{ spot: 'endergonic', prompt: 'Tap the reaction that needs energy' }, { spot: 'exergonic', prompt: 'Tap the spontaneous one' }] }],
  predict: [
    ['Amino acids are joined into a protein. ΔG is likely…', 'Positive', ['Negative', 'Exactly zero'], 'Building up is usually endergonic.'],
    ['A cell stops taking in any energy. Over time its order…', 'Breaks down', ['Increases', 'Stays forever'], 'Entropy wins without payment.'],
  ],
  spot: [
    ['Your body creates energy from food.', 'Energy changes form.', 'Some of it becomes heat.', 'The first law: energy is never created.'],
    ['Spontaneous means it happens instantly.', 'Exergonic reactions have negative ΔG.', 'Rusting is spontaneous.', 'Spontaneous says which way, not how fast.'],
    ['Catabolic reactions are usually endergonic.', 'Anabolic reactions build.', 'Entropy is disorder.', 'Breaking down is usually exergonic.'],
  ],
  quiz: [
    ['Which is the first law of thermodynamics?', 'Energy is transformed, never created or destroyed', ['Total entropy increases', 'Atoms are used up'], 'Energy only changes form.'],
    ['Which is the second law of thermodynamics?', 'Total entropy increases', ['Energy is conserved', 'Atoms are conserved'], 'Disorder rises overall.'],
    ['A rock at the top of a hill has…', 'Potential energy', ['Kinetic energy', 'Negative mass'], 'Stored.'],
    ['Heat is mostly…', 'Kinetic energy of molecules', ['Potential energy of bonds', 'Entropy of atoms only'], 'Molecular motion.'],
    ['What does Gibbs free energy tell you?', 'Whether a reaction can go on its own', ['How fast it goes', 'How many atoms there are'], 'The sign of ΔG.'],
    ['What does conservation of mass require of an equation?', 'Equal atoms of each kind on both sides', ['Equal numbers of molecules', 'Equal energy in bonds'], 'Atoms are only rearranged.'],
  ],
  teach: [
    ['How can a cell be ordered if disorder increases?', 'It uses energy to build order and releases heat and small molecules, raising disorder around it more.', ['Uses energy', 'Surroundings get messier']],
    ['Explain exergonic and endergonic with everyday examples.', 'A burning log releases energy; charging a battery needs it.', ['Releases', 'Needs']],
  ],
  case: {
    title: 'Case file: the compost heap',
    story: 'A compost pile steams on a cold morning while microbes break down leftovers.',
    items: [
      ['Why is it warm?', 'Catabolic reactions release energy, some as heat', ['Endergonic reactions give off heat', 'Energy is being created'], 'Exergonic breakdown.'],
      ['What happens to entropy?', 'It increases', ['It decreases', 'It is unaffected'], 'Big ordered molecules become many small ones.'],
    ],
  },
})
