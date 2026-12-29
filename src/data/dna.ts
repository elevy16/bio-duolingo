import { makeNode } from './make'

export const dna = makeNode({
  id: 'dna',
  title: 'Finding DNA',
  plate: 'dna',
  branches: [{ id: 'bact', name: 'Bacteria' }, { id: 'virus', name: 'Viruses' }, { id: 'count', name: 'Counting bases' }],
  words: [
    ['Transformation', 'A cell taking in DNA and gaining a new inherited trait'],
    ['Capsule', 'The sugar coat that hides bacteria from the immune system'],
    ['DNase', 'An enzyme that destroys DNA'],
    ['RNase', 'An enzyme that destroys RNA'],
    ['Proteinase', 'An enzyme that destroys protein'],
    ['Negative result', 'Finding that removing something changed nothing'],
    ['Virus', 'Not a cell: genetic material in a protein coat that needs a host'],
    ['Bacteriophage', 'A virus that infects bacteria'],
    ['Radioactive', 'Giving off radiation that can be traced'],
    ['Centrifuge', 'A spinning machine that sends heavy things to the bottom'],
    ['Pellet', 'The clump at the bottom of a spun tube'],
    ['Chargaff’s rule', 'A equals T and G equals C'],
    ['Testable', 'Able to be checked, and possibly proven wrong'],
    ['Occam’s razor', 'Use the simplest explanation that fits the facts'],
    ['Reproducible', 'Giving the same result when repeated'],
  ],
  mystery: [
    'Harmless bacteria are mixed with dead deadly ones. A mouse gets the mix and dies, and its blood is full of living deadly bacteria. Did the dead come back?',
    'No. The living harmless cells picked up instructions left behind by the dead ones. Finding out what those instructions are made of took three lines of evidence.',
  ],
  learns: [
    {
      id: 'griffith',
      title: 'Griffith’s mice (1928)',
      branch: 'bact',
      link: 'The question left open: is the gene DNA or protein? First clue.',
      steps: [
        {
          title: 'Two kinds of pneumonia bacteria',
          story: 'One germ wears an invisibility cloak.',
          text: 'S (smooth) has a sugar capsule, makes shiny colonies, hides from the immune system, and the mouse dies. R (rough) has no capsule, is destroyed, and the mouse lives. The capsule is made by a gene.',
          example: 'One slide drawing says R has “no cell wall”. That is a slip: what R lacks is the capsule.',
        },
        {
          title: 'Four tests',
          text: 'Live S: dies. Live R: lives. Heat-killed S: lives. Heat-killed S + live R: dies, with live S in its blood. Something from the dead cells changed R into S, and its offspring stayed S. This is transformation.',
          diagram: 'griffith',
        },
        {
          title: 'Step by step',
          text: 'Heat breaks S cells open, releasing DNA pieces. An R cell takes in the piece with the capsule gene. It joins the R cell’s chromosome. The cell now makes a capsule, and so do its offspring.',
        },
      ],
      ask: 'Give Griffith’s four tests and what transformation is.',
      model: 'Live S kills, live R does not, dead S does not, dead S plus live R kills. Living R cells took up genetic material from dead S cells: transformation, and it is inherited.',
      points: ['S dies, R lives', 'Dead S lives', 'Dead S + R dies', 'Inherited change'],
    },
    {
      id: 'avery',
      title: 'Avery, then DNase',
      branch: 'bact',
      link: 'Griffith found that something carries genes. What is it?',
      steps: [
        {
          title: 'Remove one suspect at a time (1944)',
          story: 'To find which key opens the door, take one off the ring at a time.',
          text: 'Avery took extract from S cells and removed proteins (with proteinase), or RNA (with RNase), or lipids, or carbohydrates. Every time it still transformed R into S. So: DNA?',
        },
        {
          title: 'The weak spot, fixed (1949)',
          text: 'That was a negative result: tiny leftovers of protein might still be doing it. In 1949, DNase was used to destroy DNA, and transformation was blocked. Now DNA was shown to be needed.',
        },
      ],
      ask: 'What did Avery find, why was it not enough, and what fixed it?',
      model: 'Removing protein, RNA, lipid or carbohydrate did not stop transformation. It was a negative result. In 1949 DNase blocked transformation, showing DNA is needed.',
      points: ['Removed one at a time', 'Negative result', 'DNase blocks it'],
    },
    {
      id: 'hershey',
      title: 'Hershey and Chase (1952)',
      branch: 'virus',
      link: 'Second clue, from a completely different creature.',
      steps: [
        {
          title: 'A very simple suspect',
          text: 'A virus is not a cell. It is protein and nucleic acid, and it needs a host’s machinery to copy itself. A bacteriophage infects bacteria. This one is only protein and DNA, so whatever goes in must carry the instructions.',
          diagram: 'phage',
        },
        {
          title: 'Two glowing tags',
          text: 'Protein has sulfur (in methionine and cysteine) and DNA has none, so ³⁵S marks protein. DNA is full of phosphorus and these proteins have almost none, so ³²P marks DNA. Both are radioactive.',
        },
        {
          title: 'Label, infect, blend, spin, look',
          text: 'Two batches. Phages infect bacteria; a blender shakes the empty coats off; a centrifuge sends the heavy bacteria into a pellet, leaving coats in the liquid. ³⁵S stayed in the liquid. ³²P was in the pellet. DNA went in.',
          diagram: 'phage',
        },
      ],
      ask: 'Describe the experiment and what it showed.',
      model: 'Phage protein was labeled with ³⁵S and DNA with ³²P. After infecting, blending and centrifuging, the protein stayed outside and the DNA was in the bacterial pellet, so DNA carries the instructions.',
      points: ['³⁵S protein', '³²P DNA', 'Blender and centrifuge', 'DNA went in'],
    },
    {
      id: 'chargaff',
      title: 'Chargaff counts (1947)',
      branch: 'count',
      link: 'Third clue: DNA was not boring after all.',
      steps: [
        {
          title: 'Not equal',
          text: 'With better chemistry, the four nucleotides turned out NOT to be equal, and the amounts differ from species to species. Yet in each species A = T and G = C: Chargaff’s rule.',
          diagram: 'chargaff',
        },
        {
          title: 'Use it',
          text: 'If A is 30%, T is 30%. That leaves 40% for G and C, so 20% each. Real measurements are a touch off (20% A, 19% T) from measurement error.',
          example: 'Because DNA varies, it can carry different information in different species.',
        },
      ],
      ask: 'State Chargaff’s discoveries and solve: 22% T.',
      model: 'Bases are not equal, they vary between species, and A = T, G = C. With 22% T: A 22%, G 28%, C 28%.',
      points: ['Not equal', 'Varies by species', 'A=T, G=C', '22, 28, 28'],
    },
    {
      id: 'rules',
      title: 'Rules of the game',
      branch: 'root',
      link: 'How do we decide a clue is good enough?',
      steps: [
        {
          title: 'Test, simple, repeat',
          text: 'A hypothesis has to be testable. Use the simplest explanation that fits the facts: Occam’s razor. Natural laws do not change, so results should be reproducible.',
        },
      ],
      ask: 'Give the three rules.',
      model: 'Testable, simplest explanation (Occam’s razor), and reproducible.',
      points: ['Testable', 'Simplest', 'Reproducible'],
    },
  ],
  whole: {
    link: 'Your DNA story in one breath: Good Ants Carry Honey.',
    map: {
      labels: ['Who', 'Used', 'Showed', 'Hook'],
      columns: [
        { name: '1928', cells: ['Griffith', 'Mice and two bacteria', 'Something transfers genes', 'Good: FOUND it'] },
        { name: '1944', cells: ['Avery', 'Extract minus one molecule', 'It is probably DNA', 'Ants: NAMED it'] },
        { name: '1947', cells: ['Chargaff', 'Base measurements', 'DNA varies; A=T, G=C', 'Carry: could CARRY messages'] },
        { name: '1952', cells: ['Hershey and Chase', 'Labeled viruses', 'DNA goes in', 'Honey: CAUGHT it going in'] },
      ],
    },
    story: [
      { title: 'Bacteria', text: 'Griffith saw transformation. Avery removed suspects one at a time. DNase in 1949 closed the gap.', diagram: 'griffith' },
      { title: 'Numbers and viruses', text: 'Chargaff showed DNA varies, so it could carry messages. Hershey and Chase watched it go into bacteria while protein stayed out.', diagram: 'phage' },
    ],
    ask: 'Tell how we learned that genes are made of DNA.',
    model: 'Griffith found transformation. Avery removed one molecule at a time and concluded DNA; DNase confirmed it. Chargaff showed DNA varies and A=T, G=C. Hershey and Chase showed DNA, not protein, enters bacteria.',
    points: ['Griffith', 'Avery', 'DNase 1949', 'Chargaff', 'Hershey and Chase'],
  },
  extra: [
    {
      kind: 'match',
      id: 'dna-scientists',
      title: 'Scientists: who did what',
      pairs: [
        { term: 'Mendel', meaning: 'Crossed pea plants: genes come in pairs' },
        { term: 'Beadle and Tatum', meaning: 'Studied mutants: one gene, one enzyme (names are extra)' },
        { term: 'Griffith', meaning: 'Mice and two bacteria: something transforms R into S' },
        { term: 'Avery', meaning: 'Removed one molecule at a time: it is DNA' },
        { term: 'Chargaff', meaning: 'Measured bases: A equals T, G equals C' },
        { term: 'Hershey and Chase', meaning: 'Labeled viruses and used a blender: DNA goes in' },
      ],
    },
  ],
  order: [
    { task: 'The DNA detectives, earliest first.', items: ['Griffith’s mice', 'Avery’s extracts', 'Chargaff’s counting', 'The DNase test', 'Hershey and Chase'] },
    { task: 'Hershey–Chase, step by step.', items: ['Label the phages', 'Let them infect bacteria', 'Blend to shake off the coats', 'Centrifuge', 'Look for the radioactivity'] },
  ],
  label: [
    { diagram: 'griffith', targets: [{ spot: 'd', prompt: 'Tap the test that showed transformation' }, { spot: 'c', prompt: 'Tap the heat-killed S alone' }, { spot: 'b', prompt: 'Tap the live R alone' }] },
    { diagram: 'phage', targets: [{ spot: 'coat', prompt: 'Tap what ³⁵S labels' }, { spot: 'dna', prompt: 'Tap what ³²P labels' }, { spot: 'pellet', prompt: 'Tap where the bacteria end up' }] },
    { diagram: 'chargaff', targets: [{ spot: 'T', prompt: 'Tap the base that matches A' }, { spot: 'C', prompt: 'Tap the base that matches G' }] },
  ],
  predict: [
    ['Dead S material is treated with DNase, then mixed with live R. The mouse…', 'Lives', ['Dies', 'Dies only if heated again'], 'No capsule gene survives, so R stays R.'],
    ['It is treated with proteinase instead. The mouse…', 'Dies', ['Lives', 'Stays sick forever but lives'], 'The DNA is untouched.'],
    ['If genes were protein, where would the labels be in Hershey–Chase?', '³⁵S in the pellet, ³²P in the liquid', ['Both in the liquid', '³²P in the pellet'], 'Protein would have gone in.'],
  ],
  spot: [
    ['Avery’s result alone proved DNA with no possible doubt.', 'Avery removed one kind of molecule at a time.', 'DNase blocked transformation.', 'It was a negative result; leftovers could not be ruled out.'],
    ['³²P labels the protein coat.', 'Sulfur is in some amino acids.', 'A centrifuge makes a pellet.', 'P is in DNA; S is in protein.'],
    ['A virus is a small cell.', 'A bacteriophage infects bacteria.', 'A virus needs a host to copy itself.', 'Viruses are not cells.'],
  ],
  quiz: [
    ['What does Chargaff’s rule say?', 'A equals T and G equals C', ['All four bases are equal', 'A equals G and T equals C'], 'Pairs match within each species.'],
    ['In Griffith’s fourth test, why did the mouse die?', 'Live R took up genes from dead S and made capsules', ['Dead S came back to life', 'R is deadly by itself'], 'Transformation.'],
    ['A sample is 30% A. How much G?', '20%', ['30%', '40%'], 'A+T = 60, leaving 40 to split.'],
    ['A sample is 15% G. How much T?', '35%', ['15%', '70%'], 'G+C = 30, leaving 70 to split.'],
    ['Bacillus DNA is 20% A and 19% T. Does this break Chargaff’s rule?', 'No, the small gap is measurement error', ['Yes, A and T must differ', 'Yes, so it is not DNA'], 'Real measurements are a touch off; A still pairs with T.'],
    ['What did the blender do?', 'Shook the empty coats off the bacteria', ['Broke the DNA', 'Labeled the protein'], 'Then spinning separated them.'],
    ['Which is Occam’s razor?', 'Prefer the simplest explanation that fits', ['Repeat every test twice', 'Only trust new results'], 'One of the three rules.'],
    ['Why must a hypothesis be testable and results reproducible?', 'So others can check it and get the same answer', ['So it sounds official', 'So it never changes'], 'Natural laws do not change.'],
    ['What do RNase and proteinase destroy?', 'RNA and protein', ['DNA and lipid', 'Sugar and fat'], 'The name says the target.'],
    ['A radioactive label is useful because…', 'You can follow where the molecule goes', ['It kills the bacteria', 'It makes DNA heavier than cells'], 'It is a tracer.'],
  ],
  teach: [
    ['Why did the capsule matter for Griffith’s mice?', 'The capsule hides S bacteria from the immune system, so they kill; R lacks it and is destroyed.', ['Hides from immune system', 'R lacks it']],
    ['Explain Hershey–Chase with Label, Infect, Blend, Spin, Look.', 'Label protein or DNA, infect bacteria, blend off coats, spin to pellet the bacteria, and find DNA’s label inside.', ['Label', 'Infect', 'Blend', 'Spin', 'Look']],
  ],
  case: {
    title: 'Case file: the new germ',
    story: 'A harmless microbe turns dangerous after being mixed with broken-up dangerous ones. You have tubes of DNase, RNase and proteinase.',
    items: [
      ['Treating the broken cells with which enzyme stops the change, if DNA carries the trait?', 'DNase', ['RNase', 'Proteinase'], 'It destroys the DNA.'],
      ['What is the change called?', 'Transformation', ['Fertilization', 'Exocytosis'], 'Taking in DNA and gaining an inherited trait.'],
    ],
  },
})
