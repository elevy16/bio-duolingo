import { makeNode } from './make'

export const endo = makeNode({
  id: 'endo',
  title: 'The Guests Who Stayed',
  plate: 'endo',
  branches: [{ id: 'folds', name: 'Folded in' }, { id: 'guests', name: 'Taken in' }],
  words: [
    ['Endomembrane system', 'The connected inner membranes: ER and Golgi'],
    ['Endoplasmic reticulum', 'A folded membrane network inside the cell'],
    ['Golgi apparatus', 'Stacked membranes, part of the inner system'],
    ['Mitochondria', 'The organelles that break sugar down to make ATP'],
    ['Chloroplasts', 'The organelles that make sugar using light'],
    ['Semi-autonomous', 'Partly independent: own DNA, but still needing the cell'],
    ['Fission', 'Reproducing by splitting in two'],
    ['Symbiosis', 'Two kinds of organisms living in close contact'],
    ['Endosymbiont', 'A partner that lives inside the other'],
    ['Endosymbiont theory', 'The idea that some organelles were once free bacteria'],
    ['Cyanobacterium', 'A photosynthetic bacterium, ancestor of chloroplasts'],
    ['Rickettsia', 'Modern bacteria that live only inside eukaryotic cells'],
  ],
  mystery: [
    'Inside your cells are little bodies with their own DNA, their own ribosomes, and they split in two on their own. What are they doing in there?',
    'They were once free bacteria. A larger cell swallowed them and never digested them. Their descendants are your mitochondria.',
  ],
  learns: [
    {
      id: 'folds',
      title: 'Rooms from folding',
      branch: 'folds',
      link: 'You know membranes can pinch and fuse. Over a very long time, that shaped the eukaryote.',
      steps: [
        {
          title: 'A very old timeline',
          text: 'Prokaryotes appear about 3.4–4.3 billion years ago. Eukaryotes much later, about 1.3–2.7 billion years ago.',
          example: 'So for a very long time, there were only one-room cells.',
        },
        {
          title: 'Tucking the sheet in',
          story: 'Push a finger into a balloon and you make a pocket inside it.',
          text: 'The plasma membrane likely folded inward. Those folds made the nucleus and the endomembrane system: the endoplasmic reticulum and the Golgi apparatus.',
          diagram: 'cells',
        },
      ],
      ask: 'How did the nucleus and endomembrane system probably form?',
      model: 'The plasma membrane folded inward, surrounding the DNA to make the nucleus and forming the endoplasmic reticulum and Golgi apparatus.',
      points: ['Membrane folded in', 'Nucleus', 'ER and Golgi'],
    },
    {
      id: 'clues',
      title: 'Organelles that act like bacteria',
      branch: 'guests',
      link: 'Folding does not explain everything. Two organelles look suspiciously alive.',
      steps: [
        {
          title: 'Four clues',
          text: 'Mitochondria and chloroplasts are semi-autonomous. 1: they reproduce by fission, like bacteria. 2: they have their own DNA in small circular chromosomes. 3: they have bacteria-like ribosomes and make a few of their own proteins. 4: many of their molecules resemble bacteria more than eukaryotes.',
          diagram: 'mito',
          example: 'Your hook, DDRB: Divide, DNA, Ribosomes, Bacteria-like. They also have a double membrane: a clue they came from bacteria, though not one of the semi-autonomous reasons.',
        },
        {
          title: 'Why only “semi”',
          story: 'A grown child with their own room and hobbies who still eats at home.',
          text: 'They still depend on the cell for most of their proteins, so they cannot live on their own any more.',
        },
      ],
      ask: 'Give the four reasons these organelles are called semi-autonomous, and why only “semi”.',
      model: 'They divide by fission, have circular DNA, have bacteria-like ribosomes making some proteins, and resemble bacteria. Only semi because most of their proteins come from the cell.',
      points: ['Fission', 'Circular DNA', 'Own ribosomes', 'Bacteria-like', 'Still need the cell'],
    },
    {
      id: 'theory',
      title: 'The endosymbiont theory',
      branch: 'guests',
      link: 'Now put the clues together into one story.',
      steps: [
        {
          title: 'Words first',
          text: 'Symbiosis is organisms living together in direct, close contact. An endosymbiont is one living inside (endo) the other. The endosymbiont theory says mitochondria and chloroplasts began this way.',
        },
        {
          title: 'The order of events',
          text: 'First a host cell engulfed a purple bacterium, which became the mitochondrion: animals, fungi and protists carry these. Later some of those cells also took in a cyanobacterium, which became the chloroplast: plants and algae.',
          diagram: 'endo',
          example: 'That is why plants have both, and animals only mitochondria.',
        },
        {
          title: 'It still happens',
          text: 'Rickettsia bacteria live only inside eukaryotic cells and make energy much as mitochondria do. They cause diseases such as typhus and Rocky Mountain spotted fever.',
        },
      ],
      ask: 'Tell the endosymbiont theory in order.',
      model: 'A host engulfed an oxygen-using purple bacterium that became the mitochondrion. Later some of these cells engulfed a cyanobacterium that became the chloroplast.',
      points: ['Mitochondria first', 'From purple bacteria', 'Then chloroplasts', 'From cyanobacteria'],
    },
  ],
  whole: {
    link: 'Two different ways to get a new room.',
    map: {
      labels: ['Came from', 'Own DNA', 'Found in', 'Remember'],
      columns: [
        { name: 'Nucleus and ER', cells: ['Membrane folding inward', 'DNA only in the nucleus', 'All eukaryotes', 'Built at home'] },
        { name: 'Mitochondrion', cells: ['A purple bacterium', 'Yes, circular, taken in first', 'Animals, fungi, protists, plants', 'First guest'] },
        { name: 'Chloroplast', cells: ['A cyanobacterium', 'Yes, circular, taken in later', 'Plants and algae', 'Second guest'] },
      ],
    },
    story: [
      { title: 'Folded in', text: 'The nucleus, endoplasmic reticulum and Golgi apparatus came from the plasma membrane folding inward.', diagram: 'cells' },
      { title: 'Taken in', text: 'Mitochondria and chloroplasts came from swallowed bacteria. Fission, circular DNA and their own ribosomes are the fingerprints.', diagram: 'endo', example: 'Next: what the mitochondrion does all day.' },
    ],
    ask: 'Explain where the eukaryote’s rooms came from, with the evidence.',
    model: 'The nucleus and endomembrane system came from membrane folding in. Mitochondria came from a swallowed purple bacterium and chloroplasts later from a cyanobacterium; they still divide, have circular DNA and ribosomes, and resemble bacteria.',
    points: ['Folding: nucleus, ER, Golgi', 'Purple bacterium: mitochondria', 'Cyanobacterium: chloroplasts', 'Evidence: DNA, ribosomes, fission'],
  },
  order: [
    { task: 'The history of the eukaryotic cell.', items: ['Only prokaryotes exist', 'A purple bacterium is taken in', 'A cyanobacterium is taken in', 'Plants and algae arise'] },
  ],
  label: [
    { diagram: 'endo', targets: [{ spot: 'bacterium', prompt: 'Tap the future endosymbiont' }, { spot: 'host', prompt: 'Tap the host cell' }, { spot: 'mito', prompt: 'Tap what it became' }] },
    { diagram: 'cells', targets: [{ spot: 'er', prompt: 'Tap the endoplasmic reticulum' }, { spot: 'mito', prompt: 'Tap the semi-autonomous organelle' }] },
  ],
  predict: [
    ['A cell loses all its mitochondria. Can it build new ones from scratch?', 'No, they only come from dividing ones', ['Yes, the Golgi builds them', 'Yes, from the nucleus alone'], 'They reproduce by fission and carry their own DNA.'],
    ['You compare a mitochondrion’s ribosomes with others. They most resemble…', 'Bacterial ribosomes', ['The cell’s own cytoplasmic ribosomes', 'Virus parts'], 'A clue of their bacterial past.'],
  ],
  spot: [
    ['Chloroplasts were taken in before mitochondria.', 'Plants have both.', 'Mitochondria divide by fission.', 'Mitochondria came first; only some of those cells later took cyanobacteria.'],
    ['Symbiosis means one cell eating another.', 'An endosymbiont lives inside its partner.', 'Rickettsia live inside cells.', 'Symbiosis is the living together, not the swallowing.'],
    ['The Golgi apparatus was once a free bacterium.', 'The ER is part of the endomembrane system.', 'The nucleus formed by folding.', 'The Golgi came from folded membrane.'],
  ],
  quiz: [
    ['Which are semi-autonomous organelles?', 'Mitochondria and chloroplasts', ['ER and Golgi apparatus', 'Nucleus and ribosomes'], 'They have their own DNA.'],
    ['Which clue points to a bacterial past but is not a reason for “semi-autonomous”?', 'A double membrane', ['Their own circular DNA', 'Dividing on their own'], 'The outer layer fits a cell that was swallowed.'],
    ['What kind of chromosomes do mitochondria have?', 'Small circular ones', ['Long linear ones', 'None'], 'Like bacteria.'],
    ['Why do plant cells have both organelles?', 'They make sugar and also need to break it down for ATP', ['Plants swallow food', 'Chloroplasts make the ATP for animals'], 'Making food and using it are two jobs.'],
    ['Which is evidence for the endosymbiont theory?', 'Modern Rickettsia living only inside cells', ['The nucleus has linear DNA', 'Animals eat food'], 'It shows such a partnership is possible.'],
  ],
  teach: [
    ['Convince a skeptic that mitochondria were once bacteria.', 'They divide by fission, have circular DNA and bacteria-like ribosomes, and their molecules resemble bacteria.', ['Fission', 'Circular DNA', 'Ribosomes']],
    ['Define symbiosis, endosymbiont and semi-autonomous.', 'Symbiosis: living closely together. Endosymbiont: the partner living inside. Semi-autonomous: partly independent, still needing the cell.', ['Together', 'Inside', 'Partly independent']],
  ],
  case: {
    title: 'Case file: the green slug',
    story: 'Scientists find a cell that has swallowed a small green bacterium. Generations later, its offspring still carry green bodies that split in two and have their own circular DNA.',
    items: [
      ['What is the green body now?', 'An endosymbiont', ['A vesicle of digested food', 'A part of the endomembrane system'], 'It lives and divides inside its host.'],
      ['Which organelle’s history does this echo?', 'The chloroplast, from a cyanobacterium', ['The nucleus', 'The Golgi apparatus'], 'A photosynthetic guest.'],
    ],
  },
})
