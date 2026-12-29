import { makeNode } from './make'

export const nucleic = makeNode({
  id: 'nucleic',
  stage: 2,
  title: 'DNA and RNA',
  plate: 'nucleic',
  branches: [{ id: 'parts', name: 'Parts and pairs' }, { id: 'info', name: 'Information' }],
  words: [
    ['Nucleotide', 'A base, a 5-carbon sugar and phosphate'],
    ['Nitrogenous base', 'The lettered part: A, C, G, T or U'],
    ['Deoxyribose', 'DNA’s sugar, ribose missing one –OH'],
    ['Ribose', 'RNA’s sugar'],
    ['Uracil', 'The base RNA uses in place of thymine'],
    ['Phosphodiester bond', 'The sugar–phosphate link in the backbone'],
    ['Complementary base pairing', 'A with T or U, C with G'],
    ['Replication', 'DNA copied into DNA'],
    ['Transcription', 'DNA copied into RNA'],
    ['Translation', 'RNA read to build a protein'],
    ['Hairpin', 'RNA folded back on itself, stem and loop'],
    ['Ribozyme', 'An RNA that acts as an enzyme'],
  ],
  mystery: [
    'You know one side of a DNA ladder reads ATTGC. Without looking, you can write the other side. How?',
    'Each letter has one partner. That single rule lets a cell copy all its instructions.',
  ],
  learns: [
    {
      id: 'nt',
      title: 'Nucleotides',
      branch: 'parts',
      link: 'The last polymer: the information one.',
      steps: [
        {
          title: 'Three parts',
          text: 'A nucleotide is a nitrogenous base, a 5-carbon sugar and 1 to 3 phosphates: NMP, NDP, NTP. ATP is a nucleotide.',
          diagram: 'nucleotide',
        },
        {
          title: 'The backbone',
          text: 'A phosphodiester bond links sugar–phosphate–sugar into a strand. Your longest DNA molecule is 245 million nucleotides, about 8.5 cm stretched out.',
          diagram: 'pairing',
        },
      ],
      ask: 'What are a nucleotide’s parts and how are they linked?',
      model: 'A base, a sugar and phosphates; phosphodiester bonds make the sugar–phosphate backbone.',
      points: ['Base', 'Sugar', 'Phosphate', 'Phosphodiester'],
    },
    {
      id: 'vs',
      title: 'DNA versus RNA',
      branch: 'parts',
      link: 'Two cousins.',
      steps: [
        {
          title: 'Three differences',
          text: 'DNA: deoxyribose (one –OH fewer), bases A C G T, usually two paired strands, stores information. RNA: ribose, uracil instead of thymine, mostly one strand that folds, carries information.',
        },
        {
          title: 'Partners',
          text: 'Complementary base pairing: A with T (or U), C with G, held by hydrogen bonds. One strand is a template for the other. ATTGC pairs with TAACG.',
          diagram: 'pairing',
        },
      ],
      ask: 'Give the DNA complement of ATTGC and three DNA–RNA differences.',
      model: 'TAACG. Sugar, base T versus U, and double versus usually single strand.',
      points: ['TAACG', 'Sugar', 'T vs U', 'Strands'],
    },
    {
      id: 'flow',
      title: 'Where the information goes',
      branch: 'info',
      link: 'What is the sequence for?',
      steps: [
        {
          title: 'Three copies',
          text: 'Replication copies DNA into DNA. Its four steps: the strands separate, each serves as a template, free nucleotides pair with it, and they are joined into a new strand. Transcription copies a stretch of DNA into RNA. Translation reads RNA to build a protein. DNA → RNA → protein. DNA holds the instructions for about 30,000 kinds of protein.',
          diagram: 'flow',
        },
      ],
      ask: 'Name the three information processes.',
      model: 'Replication: DNA to DNA. Transcription: DNA to RNA. Translation: RNA to protein.',
      points: ['Replication', 'Transcription', 'Translation'],
    },
    {
      id: 'rna',
      title: 'RNA folds too',
      branch: 'info',
      link: 'RNA has a hidden talent.',
      steps: [
        {
          title: 'Hairpins',
          text: 'RNA’s bases pair with others on the same strand (A–U, C–G), making a hairpin: paired stem, unpaired loop. A few complex shapes are enzymes, called ribozymes. Most RNAs are not enzymes, and most enzymes are not RNA.',
          diagram: 'pairing',
        },
      ],
      ask: 'What is a hairpin, and what is a ribozyme?',
      model: 'A hairpin is RNA paired with itself in a stem and loop. A ribozyme is an RNA enzyme.',
      points: ['Self-pairing', 'Stem and loop', 'RNA enzyme'],
    },
  ],
  whole: {
    link: 'DNA and RNA side by side.',
    map: {
      labels: ['Sugar', 'Bases', 'Strands', 'Job'],
      columns: [
        { name: 'DNA', cells: ['Deoxyribose', 'A C G T', 'Usually two', 'Stores information'] },
        { name: 'RNA', cells: ['Ribose', 'A C G U', 'Mostly one', 'Carries information'] },
      ],
    },
    story: [
      { title: 'A four-letter code', text: 'Nucleotides chain up, and base pairing lets a sequence be copied.', diagram: 'pairing' },
      { title: 'To action', text: 'DNA is transcribed to RNA, translated to protein, and the protein folds and works.', diagram: 'flow' },
    ],
    ask: 'Tell the path from DNA to a working protein.',
    model: 'DNA’s sequence is transcribed into RNA, which is translated on a ribosome into a chain of amino acids that folds into its shape.',
    points: ['Transcription', 'Translation', 'Folding'],
  },
  order: [{ task: 'From gene to working protein.', items: ['DNA holds the sequence', 'Transcription makes RNA', 'Translation builds the chain', 'The chain folds'] }],
  label: [
    { diagram: 'nucleotide', targets: [{ spot: 'sugar', prompt: 'Tap the sugar' }, { spot: 'base', prompt: 'Tap the base' }, { spot: 'phosphate', prompt: 'Tap the phosphate' }] },
    { diagram: 'pairing', targets: [{ spot: 'hairpin', prompt: 'Tap the hairpin' }, { spot: 'pairs', prompt: 'Tap the base pairs' }, { spot: 'backbone', prompt: 'Tap the backbone' }] },
    { diagram: 'flow', targets: [{ spot: 'transcription', prompt: 'Tap transcription' }, { spot: 'translation', prompt: 'Tap translation' }, { spot: 'replication', prompt: 'Tap replication' }] },
  ],
  predict: [
    ['RNA is built on the DNA template ATG. You get…', 'UAC', ['TAC', 'AUG'], 'A pairs with U in RNA.'],
    ['A DNA sample is heated until hydrogen bonds break. What stays intact?', 'Each strand’s backbone', ['The base pairs', 'The double strand'], 'Phosphodiester bonds are covalent.'],
  ],
  spot: [
    ['RNA uses thymine.', 'DNA has deoxyribose.', 'C pairs with G.', 'RNA uses uracil.'],
    ['Base pairs are held by peptide bonds.', 'A pairs with T in DNA.', 'One strand can template another.', 'They are hydrogen bonds.'],
    ['Most enzymes are ribozymes.', 'Some RNAs act as enzymes.', 'RNA can form hairpins.', 'Most enzymes are proteins.'],
  ],
  quiz: [
    ['ATP is a kind of…', 'Nucleotide', ['Amino acid', 'Polysaccharide'], 'Three phosphates.'],
    ['The lettered part of a nucleotide is the…', 'Nitrogenous base', ['Sugar', 'Phosphate'], 'A, C, G, T or U.'],
    ['Which sugar is in DNA?', 'Deoxyribose', ['Ribose', 'Glucose'], 'One –OH fewer.'],
    ['Which sugar is in RNA?', 'Ribose', ['Deoxyribose', 'Fructose'], 'It has the extra –OH.'],
    ['Which base replaces T in RNA?', 'Uracil', ['Guanine', 'Cytosine'], 'U pairs with A.'],
    ['The strand’s backbone is joined by…', 'Phosphodiester bond', ['Peptide bond', 'Glycosidic linkage'], 'Sugar–phosphate–sugar.'],
    ['A with T and C with G is…', 'Complementary base pairing', ['Feedback inhibition', 'Denaturation'], 'By hydrogen bonds.'],
    ['DNA copied into DNA is…', 'Replication', ['Transcription', 'Translation'], 'Same language.'],
    ['DNA copied into RNA is…', 'Transcription', ['Replication', 'Translation'], 'Like transcribing speech.'],
    ['RNA read to make protein is…', 'Translation', ['Transcription', 'Replication'], 'New language.'],
    ['An RNA stem and loop is a…', 'Hairpin', ['Helix sheet', 'Disulfide bridge'], 'Self-pairing.'],
    ['An RNA enzyme is a…', 'Ribozyme', ['Ribosome sugar', 'Protease'], 'Ribo plus enzyme.'],
  ],
  teach: [
    ['How does pairing let DNA be copied?', 'Each strand is a template; every base has one partner, so both copies match.', ['Template', 'One partner each']],
    ['Transcription versus translation.', 'Transcription rewrites DNA as RNA; translation turns RNA into amino acids.', ['DNA to RNA', 'RNA to protein']],
  ],
  case: {
    title: 'Case file: the mystery strand',
    story: 'A sample is single-stranded and contains U.',
    items: [
      ['What is it?', 'RNA', ['DNA', 'Protein'], 'U marks RNA.'],
      ['Parts of it pair with other parts of itself. You might see…', 'Hairpins', ['A second sample', 'Peptide bonds'], 'Stem and loop.'],
    ],
  },
})
