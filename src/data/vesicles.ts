import { makeNode } from './make'

export const vesicles = makeNode({
  id: 'vesicles',
  title: 'Swallowing and Rooms',
  plate: 'vesicle',
  branches: [{ id: 'bulk', name: 'Bulk transport' }, { id: 'kinds', name: 'Kinds of cells' }],
  words: [
    ['Vesicle', 'A small membrane-bound sac inside a cell'],
    ['Vacuole', 'A large membrane-bound sac'],
    ['Endocytosis', 'Bringing material in by pinching off membrane'],
    ['Exocytosis', 'Releasing material by fusing a sac with the membrane'],
    ['Pinocytosis', 'Taking in fluid and small dissolved things'],
    ['Phagocytosis', 'Taking in large particles'],
    ['Organelle', 'A specialized membrane compartment in the cytoplasm'],
    ['Nucleus', 'The membrane-wrapped home of a eukaryote’s DNA'],
    ['Ribosome', 'Where proteins are made'],
    ['Prokaryote', 'A cell with no nucleus'],
    ['Eukaryote', 'A cell with a nucleus and organelles'],
    ['Bacteria', 'One of the two domains without a nucleus, the familiar one'],
    ['Archaea', 'The other domain without a nucleus'],
    ['Chromosome', 'A packaged length of DNA'],
  ],
  mystery: [
    'A white blood cell meets a whole bacterium. No channel or pump is big enough. How does it get it inside?',
    'It wraps its own membrane around the bacterium and pinches it off. Membranes bend, pinch and fuse, and in some cells that built a whole house of rooms.',
  ],
  learns: [
    {
      id: 'endo',
      title: 'In and out in bulk',
      branch: 'bulk',
      link: 'Channels and pumps move one little thing at a time. For big loads the membrane itself moves.',
      steps: [
        {
          title: 'A soap bubble',
          story: 'Two soap bubbles can merge into one, and one can pinch into two.',
          text: 'Eukaryotic cells can deform and pinch off bits of membrane. A small sac is a vesicle; a larger one is a vacuole. Both can pinch off from or fuse with the cell membrane.',
          diagram: 'budding',
        },
        {
          title: 'Endo and exo',
          text: 'Endocytosis: outside to inside, by pinching off. Exocytosis: inside to outside, by fusing and releasing. Pinocytosis takes in small things (“cell drinking”); phagocytosis takes in large things (“cell eating”).',
          example: 'Many proteins are needed to bend the membrane. The one to know is clathrin.',
        },
      ],
      ask: 'What are endocytosis and exocytosis, and how do pinocytosis and phagocytosis differ?',
      model: 'Endocytosis pinches membrane inward to bring things in; exocytosis fuses a vesicle to push things out. Pinocytosis takes in fluid and small things, phagocytosis large particles. Proteins such as clathrin help bend the membrane.',
      points: ['Endo: in, by pinching', 'Exo: out, by fusing', 'Pino: small', 'Phago: large', 'Clathrin bends membrane'],
    },
    {
      id: 'rooms',
      title: 'A cell with rooms',
      branch: 'kinds',
      link: 'A cell that can fold membrane can also divide itself into rooms.',
      steps: [
        {
          title: 'A house',
          story: 'A one-room cabin against a house with a kitchen, an office and a boiler room.',
          text: 'A eukaryote has organelles: membrane compartments, each specialized for certain reactions. The nucleus holds its DNA in linear chromosomes. Eukaryotes are generally bigger and more complex.',
          diagram: 'cells',
        },
        {
          title: 'The one-room cell',
          text: 'A prokaryote has no nucleus and no membranes inside. It does have DNA in a circular chromosome, ribosomes that make proteins, cytoplasm, a cell membrane and a cell wall.',
          example: 'Ribosomes are in both kinds of cell: everyone makes proteins.',
        },
      ],
      ask: 'Give three differences between prokaryotes and eukaryotes.',
      model: 'Eukaryotes have a nucleus, organelles and linear chromosomes. Prokaryotes have no nucleus, no internal membranes and usually a circular chromosome. Both have ribosomes.',
      points: ['Nucleus or none', 'Organelles or none', 'Linear vs circular DNA'],
    },
    {
      id: 'domains',
      title: 'Three domains',
      branch: 'kinds',
      link: 'Zoom all the way out: every living thing is one of three.',
      steps: [
        {
          title: 'Three family trees',
          text: 'The three domains of life are Bacteria, Archaea and Eukarya. Bacteria and Archaea are prokaryotes. Eukarya holds all protists, plants, fungi and animals. They differ in many ways, including their membranes.',
          diagram: 'cells',
        },
      ],
      ask: 'Name the three domains and say which are prokaryotes.',
      model: 'Bacteria, Archaea and Eukarya. Bacteria and Archaea are prokaryotes; Eukarya are eukaryotes.',
      points: ['Bacteria', 'Archaea', 'Eukarya', 'First two are prokaryotes'],
    },
  ],
  whole: {
    link: 'Two kinds of cell and one trick that separates them.',
    map: {
      labels: ['DNA', 'Inside membranes', 'Domains', 'Bulk transport'],
      columns: [
        { name: 'Prokaryote', cells: ['Circular chromosome, no nucleus', 'None', 'Bacteria and Archaea', 'No pinching off'] },
        { name: 'Eukaryote', cells: ['Linear chromosomes in a nucleus', 'Organelles', 'Eukarya', 'Endocytosis and exocytosis'] },
      ],
    },
    story: [
      { title: 'Membranes move', text: 'Because the bilayer is fluid, it can pinch off a vesicle (endocytosis) or merge one back (exocytosis).', diagram: 'budding' },
      { title: 'Rooms follow', text: 'Eukaryotes use membrane to make organelles and a nucleus. Prokaryotes keep one room, yet still have ribosomes and DNA.', diagram: 'cells', example: 'Next: where some of those organelles came from.' },
    ],
    ask: 'Tell how bulk transport works and how the two kinds of cell differ.',
    model: 'Eukaryotes pinch in vesicles (endocytosis) and fuse them out (exocytosis). They have a nucleus, organelles and linear chromosomes. Prokaryotes (Bacteria and Archaea) have none of those inside, with a circular chromosome. Both have ribosomes.',
    points: ['Vesicles in and out', 'Nucleus and organelles', 'Prokaryotes: circular DNA', 'Three domains', 'Ribosomes in both'],
  },
  order: [
    { task: 'A white blood cell eats a bacterium.', items: ['The membrane touches the bacterium', 'The membrane wraps around it', 'The pocket pinches off', 'The bacterium is inside a vacuole'] },
  ],
  label: [
    { diagram: 'budding', targets: [{ spot: 'exocytosis', prompt: 'Tap exocytosis' }, { spot: 'vesicle', prompt: 'Tap the vesicle' }, { spot: 'endocytosis', prompt: 'Tap endocytosis' }] },
    { diagram: 'cells', targets: [{ spot: 'nucleus', prompt: 'Tap the nucleus' }, { spot: 'circular', prompt: 'Tap the circular chromosome' }, { spot: 'ribosome', prompt: 'Tap a ribosome' }, { spot: 'wall', prompt: 'Tap the prokaryote’s cell wall' }] },
  ],
  predict: [
    ['A gland cell needs to release a packet of hormone-like protein. Which process?', 'Exocytosis', ['Endocytosis', 'Osmosis'], 'Fusing a vesicle releases its contents outside.'],
    ['You find a cell with ribosomes, a circular chromosome and no inside membranes. It is…', 'A prokaryote', ['A eukaryote', 'A virus'], 'No nucleus or organelles.'],
  ],
  spot: [
    ['Phagocytosis is “cell drinking”.', 'Pinocytosis takes in small things.', 'Vacuoles are bigger than vesicles.', 'Phagocytosis is cell eating.'],
    ['Prokaryotes have a small nucleus.', 'Eukaryotes have organelles.', 'Archaea are prokaryotes.', 'Pro = before; they have no nucleus at all.'],
    ['Only eukaryotes have ribosomes.', 'Bacteria have cytoplasm.', 'Eukaryotic DNA is linear.', 'Every cell makes proteins on ribosomes.'],
  ],
  quiz: [
    ['Which protein helps bend the membrane into a vesicle?', 'Clathrin', ['Aquaporin', 'Collagen'], 'On your review sheet with vesicles and vacuoles.'],
    ['Which brings material into the cell?', 'Endocytosis', ['Exocytosis', 'The calcium pump'], 'Endo = inside.'],
    ['What is an organelle?', 'A membrane compartment with a special job', ['Any protein in the membrane', 'A small bacterium'], 'Organelles divide the work.'],
    ['Which two domains are prokaryotes?', 'Bacteria and Archaea', ['Bacteria and Eukarya', 'Archaea and fungi'], 'Eukarya have nuclei.'],
    ['Why can’t a pump take in a whole bacterium?', 'It is far too big; the membrane has to wrap it', ['Pumps only move water', 'Bacteria are nonpolar'], 'Bulk loads need vesicles.'],
  ],
  teach: [
    ['Describe how a vesicle is made and where it can go.', 'Membrane bends and pinches off into a vesicle. It can carry things in, or fuse with the membrane to release them.', ['Pinch off', 'Fuse']],
    ['Prokaryote versus eukaryote, as if to a friend.', 'A prokaryote is one room with a circular chromosome; a eukaryote has a nucleus and organelles. Both have membranes and ribosomes.', ['One room', 'Nucleus and organelles', 'Ribosomes in both']],
  ],
  case: {
    title: 'Case file: the mystery microbe',
    story: 'Under the microscope you find a single cell. It has a cell wall, ribosomes and one loop of DNA floating in the cytoplasm.',
    items: [
      ['Could it be an animal cell?', 'No, animal cells have a nucleus and no wall', ['Yes, all single cells are animal cells', 'Yes, if it is young'], 'It is prokaryotic.'],
      ['Can it swallow food by phagocytosis?', 'No, pinching off membrane is a eukaryote trick', ['Yes, through its ribosomes', 'Yes, through its wall'], 'Your slides give deforming membrane to eukaryotes.'],
    ],
  },
})
