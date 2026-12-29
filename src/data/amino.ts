import { makeNode } from './make'

export const amino = makeNode({
  id: 'amino',
  stage: 2,
  title: 'Amino Acids',
  plate: 'amino',
  branches: [{ id: 'one', name: 'One amino acid' }, { id: 'chain', name: 'The chain' }],
  words: [
    ['Amino acid', 'The building block of proteins'],
    ['Alpha carbon', 'The central carbon that holds four things'],
    ['Amino group', '–NH₂, a base that picks up H⁺'],
    ['Carboxyl group', '–COOH, an acid that releases H⁺'],
    ['R group', 'The side chain, the only part that differs'],
    ['Acidic R group', 'A side chain that turns negative'],
    ['Basic R group', 'A side chain that turns positive'],
    ['Peptide bond', 'The C–N bond between amino acids'],
    ['Polypeptide', 'A chain of amino acids'],
    ['Ribosome', 'The machine that builds proteins'],
    ['Codon', 'Three mRNA bases that code for one amino acid'],
    ['Primary structure', 'The order of amino acids'],
    ['N-terminus', 'The free amino end, where the sequence starts'],
    ['C-terminus', 'The free carboxyl end, where it finishes'],
  ],
  mystery: [
    'About 20 building blocks make tens of thousands of different proteins. How can so few make so many?',
    'The same way 26 letters make every word: order. And only one part of each block differs.',
  ],
  learns: [
    {
      id: 'parts',
      title: 'Anatomy of one',
      branch: 'one',
      link: 'Proteins are chains. Look at one link.',
      steps: [
        {
          title: 'Four things on a carbon',
          text: 'Every amino acid has a central alpha carbon holding an amino group (–NH₂, a base), a carboxyl group (–COOH, an acid), a hydrogen and an R group.',
          diagram: 'aminoacid',
        },
        {
          title: 'The one difference',
          story: 'Twenty people in the same uniform, each holding something different.',
          text: 'Only the R group changes from one amino acid to another. Names mostly end in -ine: glycine, valine, serine.',
          diagram: 'aminoacid',
        },
      ],
      ask: 'What four things are on the alpha carbon?',
      model: 'An amino group, a carboxyl group, a hydrogen and an R group; only the R group differs.',
      points: ['Amino', 'Carboxyl', 'H', 'R group'],
    },
    {
      id: 'kinds',
      title: 'Kinds of R group',
      branch: 'one',
      link: 'The R group is the personality.',
      steps: [
        {
          title: 'Water or not',
          text: 'Nonpolar R groups are hydrophobic. Polar R groups are hydrophilic.',
        },
        {
          title: 'Charged ones',
          text: 'An acidic R group has an extra carboxyl: it gives off H⁺ and becomes negative. A basic R group has an extra amino: it picks up H⁺ and becomes positive. Charged ones are very hydrophilic.',
          example: 'You do not need to memorize all twenty.',
        },
      ],
      ask: 'Name the four kinds of R group and how each treats water.',
      model: 'Nonpolar (hydrophobic), polar (hydrophilic), acidic (negative) and basic (positive), the last two very hydrophilic.',
      points: ['Nonpolar', 'Polar', 'Acidic is –', 'Basic is +'],
    },
    {
      id: 'link',
      title: 'Linking them',
      branch: 'chain',
      link: 'Now string them.',
      steps: [
        {
          title: 'Peptide bond',
          text: 'Dehydration joins the carboxyl of one amino acid to the amino group of the next: a peptide bond (C–N). The chain is a polypeptide. Any amino acid can follow any other.',
          diagram: 'dehydration',
        },
        {
          title: 'The builder',
          text: 'The ribosome builds the chain, using energy from ATP. It reads mRNA three bases at a time; each codon means one amino acid. 64 codons, 20 amino acids, so most have several. AUG means methionine and also START.',
        },
      ],
      ask: 'How are amino acids joined, and by what?',
      model: 'By dehydration, forming peptide bonds, on the ribosome using ATP energy, following mRNA codons.',
      points: ['Peptide bond', 'Ribosome', 'ATP', 'Codons'],
    },
    {
      id: 'primary',
      title: 'Sequence',
      branch: 'chain',
      link: 'Order is everything.',
      steps: [
        {
          title: 'Primary structure',
          text: 'Primary structure is the sequence of amino acids. It is written from the N-terminus (free amino end) to the C-terminus (free carboxyl end), the same way it is built. It will decide how the chain folds.',
        },
      ],
      ask: 'What is primary structure, and which way is it read?',
      model: 'The order of amino acids, written N-terminus to C-terminus.',
      points: ['Order', 'N to C'],
    },
  ],
  whole: {
    link: 'The four R group families.',
    map: {
      labels: ['Water', 'Charge', 'Trick'],
      columns: [
        { name: 'Nonpolar', cells: ['Hydrophobic', 'None', 'Hides inside'] },
        { name: 'Polar', cells: ['Hydrophilic', 'No full charge', 'Faces water'] },
        { name: 'Acidic', cells: ['Very hydrophilic', 'Negative', 'Gives away H⁺'] },
        { name: 'Basic', cells: ['Also very hydrophilic', 'Positive', 'Picks up H⁺'] },
      ],
    },
    story: [
      { title: 'One block', text: 'Alpha carbon, amino, carboxyl, H, and an R group that gives it character.', diagram: 'aminoacid' },
      { title: 'A sentence', text: 'Peptide bonds string them in an order, the primary structure, and that order is read from N to C.' },
    ],
    ask: 'From one amino acid to a polypeptide: tell it.',
    model: 'Each amino acid has an alpha carbon with amino, carboxyl, H and R. The ribosome joins them by dehydration into peptide bonds; their order is the primary structure.',
    points: ['Parts', 'Peptide bond', 'Ribosome', 'Sequence'],
  },
  order: [{ task: 'Adding an amino acid.', items: ['A codon is read', 'The matching amino acid arrives', 'Water is removed', 'A peptide bond forms'] }],
  label: [{ diagram: 'aminoacid', targets: [{ spot: 'amino', prompt: 'Tap the amino group' }, { spot: 'carboxyl', prompt: 'Tap the carboxyl group' }, { spot: 'rgroup', prompt: 'Tap the part that differs' }, { spot: 'carbon', prompt: 'Tap the alpha carbon' }] }],
  predict: [
    ['A side chain picks up H⁺. Its charge becomes…', 'Positive', ['Negative', 'Neutral'], 'That is a basic R group.'],
    ['A long stretch of nonpolar R groups is in watery cytoplasm. It will tend to…', 'Tuck inward, away from water', ['Face the water', 'Turn into sugar'], 'Hydrophobic.'],
  ],
  spot: [
    ['Every amino acid has the same R group.', 'Each has an alpha carbon.', 'Each has a carboxyl group.', 'The R group is the part that differs.'],
    ['Proteins are written from C to N.', 'The ribosome uses ATP energy.', 'AUG means START.', 'They are written N to C.'],
  ],
  quiz: [
    ['A protein’s building block is the…', 'Amino acid', ['Nucleotide', 'Monosaccharide'], 'About 20 kinds.'],
    ['A chain of amino acids is a…', 'Polypeptide', ['Polysaccharide', 'Ribosome'], 'Many peptide bonds.'],
    ['An acidic R group becomes…', 'Negative', ['Positive', 'Nonpolar'], 'It gives off H⁺.'],
    ['How many bases make a codon?', 'Three', ['One', 'Twenty'], 'Read on mRNA.'],
    ['Where does a sequence start?', 'N-terminus', ['C-terminus', 'The R group'], 'Free amino end.'],
    ['Where does it end?', 'C-terminus', ['N-terminus', 'The alpha carbon'], 'Free carboxyl end.'],
    ['Primary structure means…', 'The order of amino acids', ['A helix', 'Several chains'], 'The sequence.'],
    ['Which builds proteins?', 'The ribosome', ['The membrane', 'Cellulose'], 'Using ATP.'],
  ],
  teach: [
    ['Why can 20 amino acids make so many proteins?', 'Order and length can vary almost endlessly, and R groups differ.', ['Order', 'R groups']],
    ['Explain a peptide bond.', 'Carboxyl of one joins amino of the next, releasing water, giving a C–N bond.', ['Water released', 'C–N']],
  ],
  case: {
    title: 'Case file: the mystery side chain',
    story: 'A new amino acid has an extra –COOH on its side chain.',
    items: [
      ['At cell pH it is likely…', 'Negatively charged', ['Positively charged', 'Hydrophobic'], 'It is acidic.'],
      ['Where will it tend to sit in a folded protein?', 'On the outside, facing water', ['Buried with nonpolar ones', 'Outside the cell only'], 'Charged means hydrophilic.'],
    ],
  },
})
