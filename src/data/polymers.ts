import { makeNode } from './make'

export const polymers = makeNode({
  id: 'polymers',
  stage: 2,
  title: 'Chains and Sugars',
  plate: 'polymer',
  branches: [{ id: 'chain', name: 'Building chains' }, { id: 'carb', name: 'Carbohydrates' }],
  words: [
    ['Macromolecule', 'One of the big molecules of life'],
    ['Polymer', 'A long chain of repeating building blocks'],
    ['Monomer', 'One building block of a chain'],
    ['Dehydration', 'Joining two pieces by removing water'],
    ['Hydrolysis', 'Splitting a bond by adding water'],
    ['Glycosidic linkage', 'The C–O–C bond between sugars'],
    ['Monosaccharide', 'A single sugar'],
    ['Disaccharide', 'Two sugars joined'],
    ['Polysaccharide', 'Many sugars joined'],
    ['Starch', 'How plants store glucose'],
    ['Glycogen', 'How animals store glucose'],
    ['Cellulose', 'Unbranched β-glucose in plant cell walls'],
    ['Chitin', 'Modified glucose in fungal walls and insect skeletons'],
  ],
  mystery: [
    'Bread is made of glucose chains. So is wood. You can live on bread but not on wood. What is different?',
    'How the glucose pieces are linked. Big molecules are beads on a string, and both the beads and the joints matter.',
  ],
  learns: [
    {
      id: 'four',
      title: 'Four families',
      branch: 'chain',
      link: 'You know carbon makes big molecules. Now meet the four kinds.',
      steps: [
        {
          title: 'Beads on a string',
          text: 'A macromolecule is one of the big molecules of life. Three are polymers, chains of monomers: carbohydrates (monosaccharides), proteins (amino acids) and nucleic acids (nucleotides). Lipids are not polymers.',
        },
        {
          title: 'Each has its joint',
          text: 'Sugars are joined by a glycosidic linkage (C–O–C), amino acids by a peptide bond (C–N), nucleotides by a phosphodiester bond.',
          diagram: 'dehydration',
        },
      ],
      ask: 'Name the three polymers, their monomers and bonds, and the odd one out.',
      model: 'Carbohydrates: monosaccharides, glycosidic. Proteins: amino acids, peptide. Nucleic acids: nucleotides, phosphodiester. Lipids are not polymers.',
      points: ['Three monomers', 'Three bonds', 'Lipids are not polymers'],
    },
    {
      id: 'water',
      title: 'Water out, water in',
      branch: 'chain',
      link: 'How are beads added and removed?',
      steps: [
        {
          title: 'Building',
          story: 'To clip two beads together, each gives up a little piece, and the pieces make water.',
          text: 'Dehydration (condensation) removes a water molecule to join two monomers: X–H + Y–OH → X–Y + H₂O. It is anabolic and usually endergonic.',
          diagram: 'dehydration',
        },
        {
          title: 'Breaking',
          text: 'Hydrolysis (“water splitting”) adds water to break the bond. It is catabolic and usually exergonic.',
          diagram: 'dehydration',
        },
      ],
      ask: 'Compare dehydration and hydrolysis.',
      model: 'Dehydration removes water to build, anabolic and usually endergonic. Hydrolysis adds water to split, catabolic and usually exergonic.',
      points: ['Water out builds', 'Water in breaks', 'Energy direction'],
    },
    {
      id: 'sugars',
      title: 'Sugars',
      branch: 'carb',
      link: 'First family: the fuel.',
      steps: [
        {
          title: 'One sugar',
          text: 'A monosaccharide has 3 to 7 carbons, several –OH groups and one C=O, about 1 C : 2 H : 1 O. In water it closes into a ring. Glucose, galactose and fructose are hexoses (6 carbons); ribose is a pentose (5). Names end in -ose.',
          example: 'Your slides say not to memorize the structures.',
        },
        {
          title: 'Fuel and chains',
          text: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy; plants run it in reverse. A disaccharide is two sugars (sucrose = glucose + fructose). A polysaccharide is many.',
        },
      ],
      ask: 'What is a monosaccharide, and what makes sucrose?',
      model: 'A single sugar of 3–7 carbons with OH groups and a C=O. Sucrose is glucose plus fructose, joined by dehydration with a glycosidic linkage.',
      points: ['3–7 carbons', 'Glucose + fructose', 'Glycosidic linkage'],
    },
    {
      id: 'poly',
      title: 'Storage and structure',
      branch: 'carb',
      link: 'Long sugar chains do two jobs.',
      steps: [
        {
          title: 'The pantry',
          text: 'Starch is how plants store glucose; glycogen is how animals do, mainly in liver and muscle. Both are chains of α-glucose, and glycogen is more branched: more ends, so glucose comes off quickly.',
          diagram: 'storage',
        },
        {
          title: 'The walls',
          story: 'Same bricks, laid straight, make a wall.',
          text: 'Cellulose is an unbranched chain of β-glucose that builds plant cell walls. Chitin is a polymer of modified glucose, in fungal walls and insect exoskeletons.',
          diagram: 'storage',
        },
      ],
      ask: 'Name two storage and two structural polysaccharides.',
      model: 'Storage: starch in plants, glycogen in animals. Structure: cellulose in plant walls, chitin in fungi and insects.',
      points: ['Starch', 'Glycogen', 'Cellulose', 'Chitin'],
    },
  ],
  whole: {
    link: 'Four sugar chains side by side.',
    map: {
      labels: ['Job', 'Found in', 'Shape or make-up'],
      columns: [
        { name: 'Starch', cells: ['Stores glucose', 'Plants', 'α-glucose, less branched'] },
        { name: 'Glycogen', cells: ['Stores glucose for animals', 'Animal liver and muscle', 'α-glucose, very branched'] },
        { name: 'Cellulose', cells: ['Builds walls', 'Plant cell walls', 'β-glucose, unbranched'] },
        { name: 'Chitin', cells: ['Builds armor', 'Fungi and insects', 'Modified glucose'] },
      ],
    },
    story: [
      { title: 'Build and break', text: 'Every polymer is built by dehydration and taken apart by hydrolysis.', diagram: 'dehydration' },
      { title: 'Sugar chains', text: 'Linked sugars store fuel or build structure, depending on how they are linked.', diagram: 'storage' },
    ],
    ask: 'Tell how a plant’s glucose can end up as food or as a wall.',
    model: 'Glucose monomers are joined by dehydration into glycosidic linkages. α-glucose chains make starch for storage; β-glucose chains make cellulose for walls. Hydrolysis breaks them.',
    points: ['Dehydration', 'Glycosidic linkage', 'Starch', 'Cellulose'],
  },
  order: [{ task: 'Your lunch of bread, used by your body.', items: ['Starch is eaten', 'Hydrolysis frees glucose', 'Spare glucose is linked up', 'It is stored as glycogen'] }],
  label: [
    { diagram: 'dehydration', targets: [{ spot: 'water', prompt: 'Tap what dehydration releases' }, { spot: 'bond', prompt: 'Tap the new linkage' }, { spot: 'monomers', prompt: 'Tap the separate monomers' }] },
    { diagram: 'storage', targets: [{ spot: 'glycogen', prompt: 'Tap glycogen' }, { spot: 'cellulose', prompt: 'Tap cellulose' }, { spot: 'starch', prompt: 'Tap starch' }] },
  ],
  predict: [
    ['You boil a polysaccharide with acid until every link has water added. You get…', 'Monosaccharides', ['Amino acids', 'Fatty acids'], 'That is hydrolysis.'],
    ['Ten glucoses are joined in one chain. Water molecules released?', '9', ['10', '1'], 'One per bond, and there are nine bonds.'],
  ],
  spot: [
    ['Lipids are polymers of fatty acid monomers.', 'Proteins are polymers of amino acids.', 'Nucleic acids have nucleotides.', 'Lipids are not polymers.'],
    ['Dehydration adds water to break a bond.', 'Hydrolysis is catabolic.', 'Dehydration is anabolic.', 'That is hydrolysis.'],
    ['Plants store glucose as glycogen.', 'Chitin is in insect skeletons.', 'Cellulose is unbranched.', 'Plants store starch.'],
  ],
  quiz: [
    ['What is a macromolecule?', 'One of the big molecules of life', ['A single sugar', 'Any ion'], 'Four classes.'],
    ['Which is a disaccharide?', 'Sucrose', ['Glucose', 'Starch'], 'Glucose plus fructose.'],
    ['The bond between two sugars is a…', 'Glycosidic linkage', ['Peptide bond', 'Phosphodiester bond'], 'C–O–C.'],
    ['Cell walls of fungi contain…', 'Chitin', ['Cellulose', 'Glycogen'], 'Also insect skeletons.'],
    ['Which is a monomer?', 'A nucleotide', ['Starch', 'Collagen'], 'One building block.'],
    ['What is a polymer?', 'A chain of monomers', ['A single bead', 'Any lipid'], 'Poly means many.'],
    ['Many sugars joined make a…', 'Polysaccharide', ['Monosaccharide', 'Disaccharide'], 'Poly = many.'],
    ['A hexose such as glucose on its own is a…', 'Monosaccharide', ['Polysaccharide', 'Polymer'], 'Mono = one.'],
  ],
  teach: [
    ['Explain dehydration and hydrolysis with beads.', 'Joining beads pops out a water; unclipping them needs a water added.', ['Water out to build', 'Water in to break']],
    ['Why are lipids the odd family?', 'They are not chains of one repeating monomer.', ['No monomers']],
  ],
  case: {
    title: 'Case file: the marathon',
    story: 'A runner’s muscles are low on fuel late in a race.',
    items: [
      ['Which store are they emptying?', 'Glycogen', ['Starch', 'Cellulose'], 'Animal storage in muscle and liver.'],
      ['How is glucose freed from it?', 'Hydrolysis', ['Dehydration', 'Denaturation'], 'Water splits each linkage.'],
    ],
  },
})
