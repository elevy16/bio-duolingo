import { makeNode } from './make'

export const water = makeNode({
  id: 'water',
  stage: 1,
  title: 'Water',
  plate: 'water',
  branches: [{ id: 'bond', name: 'Bonds' }, { id: 'gifts', name: 'What water does' }, { id: 'ions', name: 'Ions and pH' }],
  words: [
    ['Valence shell', 'An atom’s outermost electron shell'],
    ['Covalent bond', 'Two atoms sharing electrons'],
    ['Electronegativity', 'How strongly an atom pulls shared electrons'],
    ['Polar', 'Electrons shared unequally, giving partial charges'],
    ['Nonpolar', 'Electrons shared about equally'],
    ['Ionic bond', 'Attraction between opposite ions'],
    ['Hydrogen bond', 'A weak attraction between partial charges on molecules'],
    ['Solvent', 'The liquid that does the dissolving'],
    ['Solute', 'The stuff that gets dissolved'],
    ['Hydration shell', 'Water molecules surrounding a dissolved ion'],
    ['Cohesion', 'Water sticking to water'],
    ['Adhesion', 'Water sticking to other surfaces'],
    ['Capillary action', 'Water climbing narrow spaces'],
    ['Specific heat', 'Heat needed to raise a substance’s temperature'],
    ['Acidic', 'pH below 7, more H⁺'],
    ['Basic', 'pH above 7, less H⁺'],
    ['Buffer', 'A system that soaks up or releases H⁺ to hold pH steady'],
  ],
  mystery: [
    'Ice floats. Almost no other solid floats on its own liquid. If ice sank, what would happen to a lake in winter?',
    'It would freeze from the bottom up. Water’s odd habits come from one thing: it shares its electrons unfairly.',
  ],
  learns: [
    {
      id: 'atoms',
      title: 'Why atoms bond',
      branch: 'bond',
      link: 'Cells are about 70% water. To see why that matters, start with its atoms.',
      steps: [
        {
          title: 'A full outer shell',
          story: 'Atoms want their outer row of seats filled.',
          text: 'The atomic number is the number of protons. The outermost shell is the valence shell; atoms are stable when it is full (2 for the first shell, 8 after). H makes 1 bond, O makes 2, N makes 3, C makes 4.',
        },
        {
          title: 'Sharing',
          text: 'A covalent bond is two atoms sharing a pair of electrons, drawn as one line. Two pairs make a double bond.',
          diagram: 'bonds',
        },
      ],
      ask: 'What is a covalent bond, and how many bonds do H, O, N and C make?',
      model: 'Atoms share electrons to fill their valence shells. H 1, O 2, N 3, C 4.',
      points: ['Sharing electrons', 'Full valence shell', '1, 2, 3, 4'],
    },
    {
      id: 'polar',
      title: 'Unfair sharing',
      branch: 'bond',
      link: 'Sharing is not always fifty-fifty.',
      steps: [
        {
          title: 'Tug of war',
          text: 'Electronegativity is how hard an atom pulls shared electrons. It rises to the right and up the table. O and N pull much harder than H, C, P (and S), which are about equal.',
        },
        {
          title: 'Three kinds of bond',
          text: 'Equal pull: nonpolar covalent (C–C, C–H). Unequal: polar covalent (O–H, N–H), with partial charges δ+ and δ−. Taken completely: ions, and their attraction is an ionic bond, as in table salt.',
          diagram: 'bonds',
          example: 'Water is polar: both O–H bonds are polar and the molecule is bent, so the charges do not cancel.',
        },
        {
          title: 'Between molecules',
          text: 'A hydrogen bond is a weak attraction between a δ+ H and a δ− O or N nearby. One is weak; thousands are strong. They hold DNA pairs and protein shapes. Strength: covalent > ionic (in water it breaks easily) > hydrogen.',
          diagram: 'hbond',
        },
      ],
      ask: 'Why is water polar, and what is a hydrogen bond?',
      model: 'Oxygen is more electronegative than hydrogen and the molecule is bent, so it has a δ− side and δ+ side. A hydrogen bond is a weak attraction between those partial charges on neighboring molecules.',
      points: ['O pulls harder', 'Bent', 'Partial charges', 'Weak between molecules'],
    },
    {
      id: 'gifts',
      title: 'What water does for life',
      branch: 'gifts',
      link: 'Polar plus hydrogen bonds gives water its talents.',
      steps: [
        {
          title: 'Sticky',
          text: 'Cohesion: water sticks to water, giving drops and surface tension. Adhesion: water sticks to other polar or charged surfaces. Together they make capillary action, climbing a paper towel or a plant.',
          diagram: 'hbond',
        },
        {
          title: 'Steady and buoyant',
          text: 'Water has a high specific heat, so it warms and cools slowly. Ice is an open lattice, less dense than liquid, so it floats and insulates the life below. Water also carries things, joins reactions (hydrolysis), moderates temperature and supports cell shape.',
        },
      ],
      ask: 'Name water’s four special properties and why each matters.',
      model: 'Adhesion, cohesion, high specific heat, and ice less dense than water. They let water climb plants, steady temperatures, and keep life alive under ice.',
      points: ['Cohesion', 'Adhesion', 'High specific heat', 'Ice floats'],
    },
    {
      id: 'dissolve',
      title: 'Dissolving salt',
      branch: 'ions',
      link: 'Water is also a great solvent.',
      steps: [
        {
          title: 'Pulled apart',
          story: 'A crowd surrounds each celebrity and walks them away from their friends.',
          text: 'The solvent does the dissolving; the solute gets dissolved. In salt water, O ends (δ−) face Na⁺ and H ends (δ+) face Cl⁻. They pull ions off the crystal, and each gets a hydration shell. Like dissolves like: oil has no charges to grab, so it does not dissolve.',
          diagram: 'saltwater',
          example: 'Dissolved things can then diffuse, bump into each other and react.',
        },
      ],
      ask: 'Walk through how salt dissolves.',
      model: 'Water surrounds the crystal, O ends to Na⁺ and H ends to Cl⁻, pulls the ions away, and each is kept in a hydration shell.',
      points: ['O to Na⁺', 'H to Cl⁻', 'Hydration shell'],
    },
    {
      id: 'ph',
      title: 'pH and buffers',
      branch: 'ions',
      link: 'Water sometimes splits itself.',
      steps: [
        {
          title: 'Counting H⁺',
          text: 'Water ionizes into H⁺ and OH⁻. pH = −log10[H⁺]. 7 is neutral; below 7 is acidic (more H⁺); above 7 is basic (more OH⁻). More H⁺ means a LOWER pH.',
          diagram: 'ph',
        },
        {
          title: 'Holding steady',
          story: 'A sponge that soaks up spills and squeezes some back when things run dry.',
          text: 'A buffer absorbs H⁺ when there is too much and releases it when there is too little. Blood uses bicarbonate to stay near pH 7.4, because proteins lose their shape when pH swings.',
        },
      ],
      ask: 'What is pH, and what does a buffer do?',
      model: 'pH measures H⁺ concentration; low is acidic, high basic. A buffer absorbs or releases H⁺ to keep pH stable.',
      points: ['Low pH: more H⁺', '7 neutral', 'Buffer absorbs or releases'],
    },
  ],
  whole: {
    link: 'The bonds, side by side.',
    map: {
      labels: ['Electrons', 'Example', 'Strength', 'Remember'],
      columns: [
        { name: 'Covalent', cells: ['Shared', 'O–H inside water', 'Strongest', 'The backbone'] },
        { name: 'Ionic', cells: ['Given away', 'Na⁺ and Cl⁻', 'Breaks easily in water', 'Salt'] },
        { name: 'Hydrogen', cells: ['Not shared, just partial charges', 'Water to water', 'Weak alone', 'Strong in numbers'] },
      ],
    },
    story: [
      { title: 'From pull to polarity', text: 'Oxygen’s electronegativity makes water polar, and polar water hydrogen-bonds with itself and others.', diagram: 'hbond' },
      { title: 'From polarity to life', text: 'That gives cohesion, adhesion, high specific heat, floating ice and a great solvent for ions.', diagram: 'saltwater' },
    ],
    ask: 'Explain how one unfair bond leads to water’s properties.',
    model: 'O pulls electrons harder than H and water is bent, so it is polar and forms hydrogen bonds. These give cohesion, adhesion, high specific heat and floating ice, and its charges dissolve ions.',
    points: ['Electronegativity', 'Polar', 'Hydrogen bonds', 'Four properties', 'Solvent'],
  },
  order: [
    { task: 'Salt goes into water.', items: ['Solid NaCl sits in a crystal', 'Water molecules surround it', 'Ions are pulled away', 'Each ion gets a hydration shell'] },
    { task: 'Weakest bond to strongest.', items: ['Hydrogen', 'Ionic', 'Covalent'] },
  ],
  label: [
    { diagram: 'bonds', targets: [{ spot: 'polar', prompt: 'Tap the polar covalent bond' }, { spot: 'ionic', prompt: 'Tap the ionic bond' }, { spot: 'nonpolar', prompt: 'Tap the nonpolar bond' }] },
    { diagram: 'hbond', targets: [{ spot: 'hbond', prompt: 'Tap the hydrogen bond' }, { spot: 'oxygen', prompt: 'Tap the partly negative atom' }] },
    { diagram: 'ph', targets: [{ spot: 'acid', prompt: 'Tap the acidic side' }, { spot: 'base', prompt: 'Tap the basic side' }] },
  ],
  predict: [
    ['You add acid to a buffered solution. The buffer…', 'Absorbs extra H⁺', ['Releases more H⁺', 'Boils off the water'], 'So pH barely moves.'],
    ['H⁺ concentration goes up. pH…', 'Goes down', ['Goes up', 'Stays at 7'], 'pH is minus the log.'],
    ['A coastal city and a desert city get the same sun. Which swings more in temperature?', 'The desert', ['The coast', 'Both the same'], 'Water’s high specific heat steadies the coast.'],
  ],
  spot: [
    ['A hydrogen bond is a shared pair of electrons inside water.', 'Water is bent.', 'O–H bonds are polar.', 'The shared pair is covalent; hydrogen bonds are between molecules.'],
    ['C–H bonds are strongly polar.', 'N–H bonds are polar.', 'C–C bonds are nonpolar.', 'C and H pull about equally.'],
    ['Cohesion is water sticking to glass.', 'Adhesion starts capillary action.', 'Ice is less dense than water.', 'That is adhesion; cohesion is water to water.'],
  ],
  quiz: [
    ['Why can water climb a narrow tube?', 'Capillary action: adhesion plus cohesion', ['High specific heat', 'Ionic bonds'], 'It grips the wall and drags its neighbors.'],
    ['In salt water, which is the solvent and which the solute?', 'Water is the solvent, salt the solute', ['Salt is the solvent', 'Both are solutes'], 'The solvent does the dissolving.'],
    ['What is the valence shell?', 'The outermost electron shell', ['The nucleus', 'A water shell around an ion'], 'It decides bonding.'],
    ['Which solution is basic?', 'pH 9', ['pH 3', 'pH 7'], 'Above 7.'],
    ['Why does ice float?', 'Hydrogen bonds hold it in an open, less dense lattice', ['It traps air bubbles only', 'Its molecules are lighter'], 'Same molecules, more space.'],
  ],
  teach: [
    ['Why is water polar?', 'Oxygen is more electronegative and the molecule is bent, so charge is uneven.', ['Electronegativity', 'Bent']],
    ['Why does ice floating matter for life?', 'It forms an insulating lid, so water below stays liquid and life survives.', ['Less dense', 'Insulates']],
  ],
  case: {
    title: 'Case file: the holding breath',
    story: 'When CO₂ builds up in your blood, it makes more H⁺. Your blood normally sits near pH 7.4.',
    items: [
      ['Without any buffer, what would happen to pH?', 'It would fall, becoming more acidic', ['It would rise', 'It would turn exactly 7'], 'More H⁺ means lower pH.'],
      ['What protects you?', 'A bicarbonate buffer absorbing H⁺', ['Capillary action', 'Water’s specific heat'], 'It resists the change.'],
    ],
  },
})
