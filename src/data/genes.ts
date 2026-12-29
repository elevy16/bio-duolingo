import { makeNode } from './make'

export const genes = makeNode({
  id: 'genes',
  title: 'Inheritance',
  plate: 'gene',
  branches: [{ id: 'mendel', name: 'Mendel' }, { id: 'where', name: 'Where genes live' }],
  words: [
    ['Gene', 'A unit of inheritance that controls a trait'],
    ['Allele', 'One version of a gene'],
    ['Dominant', 'The version that shows even with only one copy'],
    ['Recessive', 'The version hidden unless both copies match it'],
    ['Genotype', 'The alleles an individual has, such as Pp'],
    ['Phenotype', 'The trait you can see, such as purple'],
    ['Homozygous', 'Two matching alleles, PP or pp'],
    ['Heterozygous', 'Two different alleles, Pp'],
    ['Fertilization', 'Sperm and egg fusing, giving two copies again'],
    ['F1', 'The first generation of offspring'],
    ['F2', 'The second generation of offspring'],
    ['Punnett square', 'A grid showing the possible offspring of a cross'],
    ['Meiosis', 'The special cell division that makes sperm and eggs'],
    ['Chromosome', 'A structure in the nucleus carrying genes'],
    ['Mutation', 'A change in a gene'],
    ['One gene–one enzyme', 'The idea that each gene is responsible for one enzyme'],
    ['Nucleotide', 'A building block of DNA: A, C, G or T'],
    ['Tetranucleotide', 'The old wrong model of DNA as a dull repeat of four'],
  ],
  mystery: [
    'Cross a purple flower with a white one and every child is purple. Cross those children, and white comes back. Where was it hiding?',
    'Inside every purple child was a silent copy of the white instruction. Mendel worked this out by counting plants, before anyone had seen a gene.',
  ],
  learns: [
    {
      id: 'cross',
      title: 'Mendel’s experiment',
      branch: 'mendel',
      link: 'You know how cells make energy. Now: how do they pass instructions on?',
      steps: [
        {
          title: 'Counting flowers',
          text: 'Mendel (his work dates to the 1860s; your slide says 1861, rediscovered early 1900s) crossed purple × white pea flowers. F1: all purple, white seemed to vanish. F2, from crossing F1 plants: 3 purple to 1 white.',
          diagram: 'punnett',
        },
      ],
      ask: 'What did the F1 and F2 look like?',
      model: 'F1 were all purple. F2 were about 3 purple to 1 white: white came back.',
      points: ['F1 all purple', 'F2 3:1'],
    },
    {
      id: 'rules',
      title: 'Mendel’s explanation',
      branch: 'mendel',
      link: 'Those numbers have a reason.',
      steps: [
        {
          title: 'Two copies',
          story: 'Each parent hands you one card, so you hold two.',
          text: 'A gene is a unit of inheritance that controls a trait. Each plant has two copies of each gene, one from each parent. Versions can differ; each version is an allele.',
        },
        {
          title: 'Top one wins, take one',
          text: 'A dominant allele (P, purple) hides a recessive one (p, white), so white shows only as pp. Each sperm or egg gets just 1 copy, and fertilization makes 2 again. A Punnett square shows the combinations.',
          diagram: 'punnett',
          example: 'Your hook, four Ts: Two, Types, Top, Take one.',
        },
        {
          title: 'Four words for it',
          text: 'Genotype is the alleles you have (Pp). Phenotype is what shows (purple). Homozygous means two matching alleles (PP or pp); heterozygous means two different ones (Pp).',
          diagram: 'punnett',
        },
      ],
      ask: 'State Mendel’s rules.',
      model: 'Genes control traits; each individual has two copies; versions are alleles; dominant hides recessive; each gamete gets one, and fertilization restores two.',
      points: ['Two copies', 'Alleles', 'Dominant hides recessive', 'One per sperm or egg'],
    },
    {
      id: 'chromosomes',
      title: 'Genes on chromosomes',
      branch: 'where',
      link: 'Mendel’s genes were invisible. Where are they physically?',
      steps: [
        {
          title: 'A matching dance',
          story: 'Someone behaving exactly like your suspect is a strong clue.',
          text: 'Meiosis, the division that makes sperm and eggs, showed chromosomes in the nucleus: two of each type, and only one of each pair goes into a sperm or egg. Just like genes. Later, mutant genes could even be mapped in a line along chromosomes.',
        },
      ],
      ask: 'What clue did meiosis give?',
      model: 'Chromosomes come in pairs and each sperm or egg gets one of each pair, exactly how Mendel’s genes behave, so genes are probably on chromosomes.',
      points: ['Pairs', 'One goes to each gamete', 'Behaves like genes'],
    },
    {
      id: 'enzyme',
      title: 'What does a gene do?',
      branch: 'where',
      link: 'We know where. Next: what it does, and what it is made of.',
      steps: [
        {
          title: 'One broken gene, one broken step',
          text: '1941, the “one gene–one enzyme” hypothesis: one mutation affected only one chemical reaction and one specific enzyme. So genes look like instructions for making proteins.',
          example: 'Extra, beyond the slide: this was Beadle and Tatum.',
        },
        {
          title: 'Protein or DNA?',
          text: 'Chromosomes contain DNA and protein. Most scientists bet on protein: proteins did everything, and DNA looked boring, apparently equal amounts of the four nucleotides A, C, G, T. That wrong picture was the tetranucleotide model.',
          example: 'Three sets of experiments in the 1940s–50s changed their minds. That is the next node.',
        },
      ],
      ask: 'What is one gene–one enzyme, and why did people think genes were protein?',
      model: 'Each gene controls one enzyme, so genes are instructions. Protein was favored because proteins did everything and DNA seemed a boring repeat of four nucleotides.',
      points: ['One gene, one enzyme', 'Proteins do everything', 'DNA looked boring'],
    },
  ],
  whole: {
    link: 'From flowers to chromosomes.',
    map: {
      labels: ['Looked at', 'Found', 'When', 'Left open'],
      columns: [
        { name: 'Mendel', cells: ['Pea flower crosses', 'Genes come in pairs', '1860s', 'What a gene physically is'] },
        { name: 'Meiosis', cells: ['Cells making sperm and eggs', 'Genes ride on chromosomes', 'Late 1800s to early 1900s', 'Which part of the chromosome'] },
        { name: 'One gene–one enzyme', cells: ['Mutants and their reactions', 'A gene is an instruction', '1941', 'Whether it is DNA or protein'] },
      ],
    },
    story: [
      { title: 'The rule', text: 'Each trait has a gene with alleles, two copies each, one passed on. Dominant hides recessive, which is how white can hide in F1 and return in F2.', diagram: 'punnett' },
      { title: 'The place and the job', text: 'Meiosis put genes on chromosomes. Mutations showed each gene is tied to one enzyme. The chemical was still unknown.' },
    ],
    ask: 'Tell the story from Mendel to the question of what genes are made of.',
    model: 'Mendel found genes come in pairs with dominant and recessive alleles. Meiosis suggested genes sit on chromosomes. One gene–one enzyme suggested genes are instructions. Chromosomes hold DNA and protein, and most bet on protein.',
    points: ['Pairs and alleles', 'Chromosomes', 'One gene one enzyme', 'DNA or protein?'],
  },
  order: [
    { task: 'How the idea of a gene grew.', items: ['Mendel counts flowers', 'Meiosis links genes to chromosomes', 'One gene, one enzyme (1941)', 'DNA experiments begin to win'] },
  ],
  label: [{ diagram: 'punnett', targets: [{ spot: 'rec', prompt: 'Tap the offspring that is white' }, { spot: 'dom', prompt: 'Tap the offspring with two dominant alleles' }, { spot: 'het', prompt: 'Tap a purple offspring still carrying white' }] }],
  predict: [
    ['Cross Pp × Pp. What fraction are white?', '1/4', ['1/2', '3/4'], 'Only pp is white.'],
    ['Cross Pp × pp. What fraction are purple?', '1/2', ['All', '1/4'], 'Offspring are half Pp and half pp.'],
    ['Cross Pp × Pp. What fraction carry at least one p?', '3/4', ['1/4', '1/2'], 'Pp, Pp and pp carry a p. Only PP does not.'],
    ['Cross PP × pp. What is the F1?', 'All purple', ['Half white', 'All white'], 'Every child is Pp.'],
  ],
  spot: [
    ['A sperm carries two copies of each gene.', 'Each parent gives one allele.', 'Fertilization restores two.', 'Sperm and egg carry one.'],
    ['Recessive alleles disappear in the F1.', 'F1 were all purple.', 'White came back in F2.', 'They are hidden, not gone.'],
    ['Chromosomes are made only of DNA.', 'Proteins were the favorite.', 'Meiosis makes sperm and eggs.', 'They contain DNA and proteins.'],
  ],
  quiz: [
    ['A purple flower is Pp. What is its genotype?', 'Pp', ['Purple', 'White'], 'Genotype is the alleles.'],
    ['A purple flower is Pp. What is its phenotype?', 'Purple', ['Pp', 'pp'], 'Phenotype is what you see.'],
    ['Which plant is heterozygous?', 'Pp', ['PP', 'pp'], 'Hetero means different.'],
    ['Which pair is homozygous?', 'PP and pp', ['Pp only', 'PP and Pp'], 'Homo means the same.'],
    ['What is an allele?', 'A version of a gene', ['A kind of enzyme', 'A whole chromosome'], 'P and p are alleles.'],
    ['What did a mutation in one gene affect, in the 1941 work?', 'One enzyme and one reaction', ['Every protein', 'Only flower color'], 'One gene–one enzyme.'],
    ['Why was DNA thought too dull to be genes?', 'It seemed to have equal amounts of four nucleotides', ['It was not in the nucleus', 'It was a protein'], 'The tetranucleotide model.'],
    ['What is a Punnett square for?', 'Showing the possible offspring of a cross', ['Counting chromosomes', 'Measuring enzymes'], 'Combine each parent’s alleles.'],
  ],
  teach: [
    ['Explain how white skipped a generation.', 'F1 were Pp: purple is dominant so the recessive white allele was hidden. In F2 some got two p alleles.', ['F1 are Pp', 'Dominant hides', 'pp in F2']],
    ['Why did scientists suspect chromosomes, and then protein?', 'Chromosomes behaved like genes in meiosis. They held DNA and protein, and protein seemed far more capable.', ['Meiosis', 'DNA and protein', 'Protein did everything']],
  ],
  case: {
    title: 'Case file: the brown puppies',
    story: 'Two black dogs have a litter. One puppy is brown. Black is dominant (B), brown recessive (b).',
    items: [
      ['What are the parents’ genes?', 'Both Bb', ['Both BB', 'One BB and one bb'], 'Each had to hand over a b.'],
      ['What was the chance of a brown puppy?', '1/4', ['1/2', '0'], 'Bb × Bb gives bb one time in four.'],
    ],
  },
})
