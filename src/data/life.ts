import { makeNode } from './make'

export const life = makeNode({
  id: 'life',
  stage: 1,
  title: 'Where Life Comes From',
  plate: 'life',
  branches: [{ id: 'stable', name: 'Cells from cells' }, { id: 'change', name: 'Species change' }, { id: 'cell', name: 'The cell' }],
  words: [
    ['Species', 'A distinct group that breeds true, and interbreeds in nature'],
    ['Linnaean hierarchy', 'Nested ranks from kingdom down to species'],
    ['Spontaneous generation', 'The idea that life can arise from nonliving matter'],
    ['Control group', 'The setup that gets no treatment, for comparison'],
    ['Independent variable', 'The thing the researcher changes'],
    ['Dependent variable', 'The thing the researcher measures'],
    ['Cell theory', 'All living things are cells, and cells come from cells'],
    ['Germ theory', 'Microorganisms cause disease and fermentation'],
    ['Extinction', 'A species vanishing for good'],
    ['Relative dating', 'Judging age by which layer is deeper'],
    ['Radiometric dating', 'Judging age by how much of an isotope has decayed'],
    ['Half-life', 'The time for half an isotope to decay'],
    ['Natural selection', 'Heritable traits that help survival become more common'],
    ['Variation', 'Differences in traits within a population'],
    ['Heritable', 'Able to be passed to offspring'],
    ['Genetic drift', 'Chance alone changing how common a trait is'],
    ['Virus', 'Not made of cells; needs a host to copy itself'],
  ],
  mystery: [
    'Leave meat out and maggots appear. For most of history people said the meat made them. How would you prove them wrong?',
    'Change one thing: let flies reach one piece and not another. That is what Redi did, and it started a two-hundred-year argument about where life comes from.',
  ],
  learns: [
    {
      id: 'species',
      title: 'What is a species?',
      branch: 'stable',
      link: 'Start at the widest view: what are the kinds of living things?',
      steps: [
        {
          title: 'Two definitions',
          text: 'A species is a group that looks alike and stays distinct from parent to child (Linnaeus, 1700s), or a group that can interbreed in nature (Mayr, 1940s; this only works for sexual reproducers).',
        },
        {
          title: 'Boxes inside boxes',
          story: 'Like an address: country, city, street, house.',
          text: 'The Linnaean hierarchy goes Kingdom → Phylum → Class → Order → Family → Genus → Species. Each species gets a two-part name, such as Homo sapiens.',
        },
      ],
      ask: 'Give two definitions of species and the ranks from broadest to narrowest.',
      model: 'A physically distinct group with stable descent, or a group that interbreeds in nature. Kingdom, phylum, class, order, family, genus, species.',
      points: ['Looks alike, breeds true', 'Interbreeds', 'Kingdom down to species'],
    },
    {
      id: 'spont',
      title: 'Redi and good experiments',
      branch: 'stable',
      link: 'Does new life need old life?',
      steps: [
        {
          title: 'Spontaneous generation',
          text: 'Spontaneous generation is the idea that life can arise from nonliving matter: maggots from meat, mice from rags and rice. Van Helmont’s “recipe” for mice (a dirty shirt and wheat) had no control, so mice could simply wander in. In 1668 Redi covered some jars of meat with cloth and left others open. Maggots appeared only where flies could get in.',
          diagram: 'redi',
        },
        {
          title: 'What made it good',
          text: 'He changed one thing, the independent variable (fly access), and watched the dependent variable (maggots). The covered jar is the control group. A good experiment tests one variable and is reproducible.',
          example: 'Your slide labels which jar is the control: the covered one.',
        },
      ],
      ask: 'Describe Redi’s experiment and name its variables and control.',
      model: 'Covered and open jars of meat. Independent variable: fly access. Dependent: maggots. Control: the covered jar. Maggots only where flies got in.',
      points: ['Covered vs open', 'Independent: fly access', 'Dependent: maggots', 'Control'],
    },
    {
      id: 'pasteur',
      title: 'Broth, necks and cell theory',
      branch: 'stable',
      link: 'Maggots were settled. Microbes were not.',
      steps: [
        {
          title: 'Needham and Spallanzani',
          text: 'Needham (1745) boiled broth, sealed it, and microbes still appeared. Spallanzani boiled longer and sealed tighter: nothing grew. Critics said he had only shut out the air life needs.',
        },
        {
          title: 'Pasteur’s neck (1862)',
          story: 'A door that lets the breeze in but catches the dirt.',
          text: 'Boiled broth in a swan-neck flask: air got in, dust and microbes stuck in the bend, nothing grew. Break the neck and it spoils. Life came from life. This backed germ theory, and gave us pasteurization.',
          diagram: 'swan',
        },
        {
          title: 'Cell theory',
          text: 'Robert Hooke (1665; your slide says 1655) named “cells” in cork; van Leeuwenhoek saw single-celled “animalcules”. Cell theory: all living things are made of cells, and all cells come from cells. Modern additions: the cell is the basic unit, and it carries DNA to daughter cells.',
          example: 'A virus is the awkward case: not made of cells, and it needs a host to reproduce.',
        },
      ],
      ask: 'Why did Pasteur convince people, and what does cell theory say?',
      model: 'His flask let air in but kept microbes out, so air was not enough to make life. All living things are made of cells, and cells come from other cells.',
      points: ['Air in, microbes trapped', 'Made of cells', 'Cells from cells', 'Germ theory'],
    },
    {
      id: 'fossils',
      title: 'Do species stay the same?',
      branch: 'change',
      link: 'If life only comes from life, are kinds fixed forever?',
      steps: [
        {
          title: 'The rocks say no',
          text: 'The Earth is about 4.6 billion years old, not a few thousand. Fossils show extinction (the bear-dog Amphicyon is gone) and newcomers (no Panthera before about 4 million years ago). New islands get new species, like the Galápagos finches.',
          diagram: 'strata',
        },
        {
          title: 'How old is it?',
          text: 'Relative dating: deeper layers are older. Radiometric dating (absolute): isotopes such as carbon-14 or uranium-238 decay at a known rate, their half-life, so what is left gives an age.',
        },
      ],
      ask: 'What evidence shows species change, and how are fossils dated?',
      model: 'Extinctions, new species appearing and new island species. Relative dating by layer depth; radiometric dating by isotope decay.',
      points: ['Extinction and new species', 'Deeper is older', 'Half-life'],
    },
    {
      id: 'selection',
      title: 'Natural selection',
      branch: 'change',
      link: 'Species change. What pushes them?',
      steps: [
        {
          title: 'Three ingredients',
          text: 'Darwin and Wallace found it independently (presented 1858; Origin of Species 1859). Variation in traits, heritable traits, and differential survival: some survive and reproduce more. That is natural selection.',
          example: 'Peppered moths darkened with the soot. Antibiotic-resistant bacteria survive and multiply. Selection makes existing traits more common; it does not create them.',
        },
        {
          title: 'What it cannot do',
          text: 'It favors reproduction, not perfection. Every gain has trade-offs. It tinkers with what exists. Chance also matters: genetic drift, strongest in small groups. It is weak after reproductive age, pathogens keep an arms race going, environments can change faster than evolution, and mutations never stop.',
        },
      ],
      ask: 'State the three requirements of natural selection and two of its limits.',
      model: 'Variation, heritability and differential survival. Limits: trade-offs, no planning ahead, genetic drift, weak after reproduction.',
      points: ['Variation', 'Heritable', 'Differential survival', 'Two limits'],
    },
    {
      id: 'what',
      title: 'What a cell does',
      branch: 'cell',
      link: 'So what is this thing that everything is made of?',
      steps: [
        {
          title: 'A machine that copies itself',
          text: 'A cell survives and builds more. It transforms matter, gets and uses energy, stays organized and coordinates, and stores information and passes it on.',
        },
        {
          title: 'Two designs',
          text: 'All cells have a plasma membrane, DNA and cytoplasm. Prokaryotes have no nucleus; eukaryotes keep DNA in one and have organelles.',
          diagram: 'cells',
        },
      ],
      ask: 'List what a cell has to do.',
      model: 'Transform matter, acquire and use energy, stay organized and coordinate, and keep and pass on information.',
      points: ['Matter', 'Energy', 'Organization', 'Information'],
    },
  ],
  whole: {
    link: 'Two big questions, side by side.',
    map: {
      labels: ['Question', 'Key people', 'Evidence', 'Answer'],
      columns: [
        { name: 'Origin of cells', cells: ['Can life arise from nonlife?', 'Redi, Spallanzani, Pasteur', 'Jars and flasks', 'Cells come from cells'] },
        { name: 'Origin of species', cells: ['Do kinds stay fixed?', 'Darwin and Wallace', 'Fossils and island finches', 'Species change by selection'] },
      ],
    },
    story: [
      { title: 'Life from life', text: 'Controlled experiments killed spontaneous generation and built cell theory.', diagram: 'swan' },
      { title: 'But not unchanging', text: 'Rocks and finches show species change; natural selection explains how. It needs traits to be heritable, so next we must look inside cells.', diagram: 'strata' },
    ],
    ask: 'Tell the story of Lecture 1.',
    model: 'Redi, Spallanzani and Pasteur showed life comes from life, giving cell theory. Fossils and finches showed species change, and Darwin and Wallace explained it with variation, heritability and differential survival.',
    points: ['Spontaneous generation disproved', 'Cell theory', 'Species change', 'Natural selection'],
  },
  order: [
    { task: 'The fight over spontaneous generation.', items: ['Redi’s jars', 'Needham’s broth', 'Spallanzani’s sealed flasks', 'Pasteur’s swan neck'] },
    { task: 'How a weed becomes resistant.', items: ['A few plants already resist', 'Spraying kills the rest', 'Survivors pass it on', 'Most are now resistant'] },
  ],
  label: [
    { diagram: 'redi', targets: [{ spot: 'covered', prompt: 'Tap the control group' }, { spot: 'open', prompt: 'Tap where maggots appear' }] },
    { diagram: 'swan', targets: [{ spot: 'dust', prompt: 'Tap where the microbes get stuck' }, { spot: 'broth', prompt: 'Tap the boiled broth' }] },
    { diagram: 'strata', targets: [{ spot: 'bottom', prompt: 'Tap the oldest layer' }, { spot: 'top', prompt: 'Tap the youngest layer' }] },
  ],
  predict: [
    ['You break the neck off Pasteur’s flask. Then?', 'Microbes grow', ['Nothing ever grows', 'The broth boils'], 'Dust carrying microbes can now reach the broth.'],
    ['Every moth in a population is identical and dark bark appears. Can selection change their color?', 'No, there is no variation', ['Yes, at once', 'Yes, moths will try to darken'], 'Selection needs differences to choose among.'],
    ['A trait harms only very old animals. Selection will…', 'Barely remove it', ['Remove it fastest', 'Make it help them'], 'It is weak after reproductive age.'],
  ],
  spot: [
    ['Antibiotics create resistance in each bacterium that meets them.', 'Resistant bacteria survive.', 'The trait is heritable.', 'Selection does not create traits; a few already resist.'],
    ['A fossil’s half-life is how long the animal lived.', 'Deeper layers are generally older.', 'Carbon-14 decays at a known rate.', 'Half-life is the decay time of an isotope.'],
    ['Cell theory says some cells form from broth.', 'All living things are made of cells.', 'A virus needs a host.', 'All cells come from other cells.'],
  ],
  quiz: [
    ['In an experiment, the thing you measure is the…', 'Dependent variable', ['Independent variable', 'Control group'], 'It depends on what you changed.'],
    ['What is germ theory?', 'Microorganisms cause disease and fermentation', ['Germs arise from broth', 'All cells are germs'], 'Pasteur’s work supported it.'],
    ['What is radiometric dating?', 'Estimating age from isotope decay', ['Counting rock layers', 'Comparing names'], 'Absolute dating.'],
    ['Which is genetic drift?', 'A trait spreading by chance in a small group', ['A trait spreading because it helps', 'A species moving to an island'], 'Chance, not selection.'],
    ['What makes a species, by Mayr?', 'Members can interbreed in nature', ['Members look alike', 'Members share a kingdom'], 'Only for sexual reproducers.'],
    ['In the Linnaean hierarchy, what sits just above species?', 'Genus', ['Family', 'Phylum'], 'Genus + species makes the name.'],
    ['Amphicyon no longer exists. That is…', 'Extinction', ['Relative dating', 'Heritability'], 'Old species vanish.'],
  ],
  teach: [
    ['Explain to a friend why life does not come from meat.', 'Redi covered one jar; maggots only came where flies could reach, so flies brought them.', ['Controlled jars', 'Flies brought them']],
    ['Explain natural selection with resistant bacteria.', 'There is variation, a few resist; the antibiotic kills the rest; resistance is heritable so it becomes common.', ['Variation', 'Survival', 'Heritable']],
  ],
  case: {
    title: 'Case file: the moldy bread',
    story: 'A friend says bread makes its own mold. You have two slices, two bags and a sink.',
    items: [
      ['What is the best test?', 'Seal one slice and leave one open, all else the same', ['Watch one slice for a month', 'Toast one and wet the other'], 'One variable, with a control group.'],
      ['Both mold anyway. What might you conclude?', 'Spores were probably already on the bread', ['Spontaneous generation is proven', 'The control group failed to exist'], 'Spallanzani’s lesson: check what was there to start with.'],
    ],
  },
})
