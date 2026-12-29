import { makeNode } from './make'

export const folding = makeNode({
  id: 'folding',
  stage: 2,
  title: 'Folding',
  plate: 'fold',
  branches: [{ id: 'levels', name: 'Four levels' }, { id: 'lose', name: 'When shape fails' }],
  words: [
    ['Secondary structure', 'Local helices and sheets'],
    ['Alpha helix', 'A spring-like coil'],
    ['Beta-pleated sheet', 'A folded-fan arrangement'],
    ['Tertiary structure', 'The whole chain’s 3-D shape'],
    ['Quaternary structure', 'Two or more chains together'],
    ['Disulfide bridge', 'A covalent S–S bond between cysteines'],
    ['Hemoglobin', 'Four chains that carry oxygen'],
    ['Denaturation', 'Losing shape while keeping the sequence'],
    ['Sickle cell', 'One swapped amino acid that clumps hemoglobin'],
  ],
  mystery: [
    'Cook an egg white and it turns solid and white. Cool it and it never goes back. No amino acid changed order. So what broke?',
    'Its shape. A protein is only useful folded, and folding has levels.',
  ],
  learns: [
    {
      id: 'second',
      title: 'First and second levels',
      branch: 'levels',
      link: 'You have the sequence. Now it bends.',
      steps: [
        {
          title: 'Four levels',
          text: 'Primary is the order (held by peptide bonds). Then secondary, tertiary and, for some proteins, quaternary.',
          diagram: 'levels',
        },
        {
          title: 'Coils and fans',
          text: 'Secondary structure is local folding: the alpha helix, a spring, and the beta-pleated sheet, a folded fan. Both are held by hydrogen bonds between backbone N–H and C=O groups. R groups influence where they form.',
          diagram: 'levels',
        },
      ],
      ask: 'What holds primary and secondary structure?',
      model: 'Peptide bonds hold the sequence; backbone hydrogen bonds hold helices and sheets.',
      points: ['Peptide bonds', 'Helix and sheet', 'Backbone hydrogen bonds'],
    },
    {
      id: 'third',
      title: 'Third and fourth levels',
      branch: 'levels',
      link: 'Now the whole thing balls up.',
      steps: [
        {
          title: 'The 3-D shape',
          story: 'The shy ones hide in the middle of the huddle; the sociable ones stand outside.',
          text: 'Tertiary structure is the overall shape. Hydrophobic R groups hide inside, polar and charged ones face water. R groups bond: disulfide bridges (strong covalent S–S between cysteines), ionic bonds, hydrogen bonds, van der Waals forces and hydrophobic interactions.',
          diagram: 'levels',
        },
        {
          title: 'Team-ups',
          text: 'Quaternary structure is two or more chains held by non-peptide bonds. Hemoglobin is four chains that carry oxygen. Only some proteins have this level.',
          diagram: 'levels',
        },
      ],
      ask: 'What shapes tertiary structure, and what is quaternary?',
      model: 'R group interactions, with hydrophobic ones inside and disulfide, ionic and hydrogen bonds. Quaternary is several chains together, like hemoglobin.',
      points: ['R groups', 'Hydrophobic inside', 'Disulfide', 'Multiple chains'],
    },
    {
      id: 'denature',
      title: 'Losing the shape',
      branch: 'lose',
      link: 'Back to the egg.',
      steps: [
        {
          title: 'Unfolding',
          text: 'Denaturation is the loss of secondary, tertiary and quaternary structure. Heat, pH or salt break the weak non-peptide bonds. The primary structure stays. No shape, no function.',
          diagram: 'levels',
        },
      ],
      ask: 'What is denaturation, and what survives it?',
      model: 'Loss of folded shape from heat, pH or salt; the amino acid sequence stays.',
      points: ['Shape lost', 'Sequence stays', 'Heat, pH, salt'],
    },
    {
      id: 'sickle',
      title: 'One letter changes a life',
      branch: 'lose',
      link: 'Sequence decides shape. Change the sequence a little.',
      steps: [
        {
          title: 'Sickle cell',
          text: 'In hemoglobin’s β chain one glutamic acid (charged) becomes valine (hydrophobic). The sticky patch makes hemoglobins join into long fibers. Red cells bend into a sickle shape and carry less oxygen. That is sickle cell disease.',
          diagram: 'sickle',
        },
      ],
      ask: 'Explain how one amino acid causes sickle cell.',
      model: 'Glutamic acid is replaced by valine, exposing a hydrophobic patch; hemoglobins stick into fibers and cells sickle.',
      points: ['Glu to Val', 'Hydrophobic patch', 'Fibers', 'Less oxygen'],
    },
  ],
  whole: {
    link: 'The four levels side by side.',
    map: {
      labels: ['What it is', 'Held by', 'Picture'],
      columns: [
        { name: 'Primary', cells: ['Order of amino acids', 'Peptide bonds', 'Beads in a row'] },
        { name: 'Secondary', cells: ['Local folds', 'Backbone hydrogen bonds', 'Spring or fan'] },
        { name: 'Tertiary', cells: ['Whole chain’s shape', 'R group interactions', 'A crumpled ball'] },
        { name: 'Quaternary', cells: ['Several chains', 'Non-peptide bonds between chains', 'Hemoglobin’s four'] },
      ],
    },
    story: [
      { title: 'From string to shape', text: 'Sequence, then helices and sheets, then one 3-D shape, sometimes joined with partners.', diagram: 'levels' },
      { title: 'Shape is function', text: 'Break the weak bonds, or change one key amino acid, and the job fails.', diagram: 'sickle' },
    ],
    ask: 'Walk through the four levels and why they matter.',
    model: 'Primary sequence, secondary helices and sheets from backbone hydrogen bonds, tertiary shape from R groups, quaternary several chains. Shape decides function.',
    points: ['Four levels', 'What holds each', 'Shape is function'],
  },
  order: [{ task: 'The levels, in order.', items: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'] }],
  label: [
    { diagram: 'levels', targets: [{ spot: 'secondary', prompt: 'Tap secondary structure' }, { spot: 'quaternary', prompt: 'Tap quaternary structure' }, { spot: 'primary', prompt: 'Tap primary structure' }, { spot: 'tertiary', prompt: 'Tap tertiary structure' }] },
    { diagram: 'sickle', targets: [{ spot: 'sickled', prompt: 'Tap the cell that carries less oxygen' }, { spot: 'normal', prompt: 'Tap the normal cell' }] },
  ],
  predict: [
    ['You heat an enzyme past its limit. Which level survives?', 'Primary', ['Tertiary', 'Secondary'], 'Peptide bonds are covalent and hold.'],
    ['A chemical breaks S–S bonds. Which is disrupted?', 'Tertiary shape', ['The sequence', 'The codons'], 'Disulfide bridges join R groups.'],
  ],
  spot: [
    ['Alpha helices are held by R group disulfide bridges.', 'A beta sheet looks like a folded fan.', 'Secondary folding is local.', 'They are held by backbone hydrogen bonds.'],
    ['Every protein has quaternary structure.', 'Hemoglobin has four chains.', 'Tertiary is the whole chain’s shape.', 'Only proteins with two or more chains.'],
    ['Denaturation scrambles the amino acid order.', 'pH can denature.', 'A denatured enzyme stops working.', 'The sequence stays.'],
  ],
  quiz: [
    ['Which bond is covalent and links cysteines?', 'Disulfide bridge', ['Hydrogen bond', 'Ionic bond'], 'S–S.'],
    ['A spring-like coil is an…', 'Alpha helix', ['Beta-pleated sheet', 'Polypeptide end'], 'Secondary.'],
    ['A back-and-forth fold is a…', 'Beta-pleated sheet', ['Alpha helix', 'Disulfide bridge'], 'Secondary.'],
    ['Which level is the overall 3-D shape of one chain?', 'Tertiary structure', ['Primary structure', 'Quaternary structure'], 'One chain.'],
    ['Which level is local folds?', 'Secondary structure', ['Tertiary structure', 'Primary structure'], 'Helix and sheet.'],
    ['Hemoglobin’s four chains are its…', 'Quaternary structure', ['Secondary structure', 'Primary structure'], 'Chains working together.'],
    ['Which carries oxygen?', 'Hemoglobin', ['Collagen', 'Cellulose'], 'In red cells.'],
    ['Losing shape from heat is…', 'Denaturation', ['Dehydration', 'Translation'], 'No shape, no function.'],
    ['The β chain swap of glutamic acid for valine causes…', 'Sickle cell', ['Denaturation of all proteins', 'A missing ribosome'], 'One amino acid.'],
  ],
  teach: [
    ['Why can’t you uncook an egg?', 'Heat broke the weak bonds, proteins unfolded and tangled, and they do not refold correctly.', ['Weak bonds broke', 'Shape lost']],
    ['How can one amino acid matter so much?', 'It changes an R group, which changes how the protein behaves, as in sickle cell.', ['R group', 'Behavior']],
  ],
  case: {
    title: 'Case file: the high fever',
    story: 'A very high fever is dangerous even though no protein is cut apart.',
    items: [
      ['What happens to some proteins?', 'They start to denature', ['Their sequence changes', 'They become sugars'], 'Weak bonds break.'],
      ['Why does that matter?', 'Function depends on shape', ['They gain energy', 'They turn into DNA'], 'No shape, no function.'],
    ],
  },
})
