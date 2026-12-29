import { makeNode } from './make'

export const sugar = makeNode({
  id: 'sugar',
  title: 'Burning Sugar',
  plate: 'sugar',
  branches: [{ id: 'big', name: 'The big plan' }, { id: 'glyco', name: 'Glycolysis' }],
  words: [
    ['Cellular respiration', 'Breaking down glucose with O₂ to make ATP'],
    ['ADP', 'ATP with one phosphate fewer'],
    ['Exergonic', 'A reaction that releases energy'],
    ['Enzyme', 'A protein that speeds up one reaction step'],
    ['Glycolysis', 'Splitting one glucose into two smaller molecules'],
    ['Pyruvate', 'The 3-carbon product of the first stage'],
    ['NADH', 'A loaded electron carrier'],
    ['FADH₂', 'The other loaded electron carrier, from the Krebs cycle'],
    ['Citric acid cycle', 'The second stage, also called Krebs'],
    ['Oxidative phosphorylation', 'The third stage, where electrons’ energy makes most ATP'],
    ['Substrate-level phosphorylation', 'Making ATP by handing a phosphate straight from a substrate to ADP'],
    ['Electron transport', 'Passing electrons along the inner membrane to O₂'],
    ['Chemiosmosis', 'Using an ion gradient across a membrane to make ATP'],
    ['Matrix', 'The inner space of the mitochondrion'],
    ['Cristae', 'The folds of the inner membrane'],
  ],
  mystery: [
    'Sugar in a flame releases all its energy in one burst. Your cells burn the same sugar all day without catching fire. How?',
    'They take it apart one small step at a time, catching the energy in ATP and electron carriers as it comes out.',
  ],
  learns: [
    {
      id: 'goal',
      title: 'What respiration is',
      branch: 'big',
      link: 'You met the mitochondrion as a guest. Here is its job.',
      steps: [
        {
          title: 'Not breathing',
          story: 'Breathing is the delivery truck. Respiration is the kitchen.',
          text: 'Breathing moves air in and out of lungs. Cellular respiration is chemistry inside cells: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy.',
        },
        {
          title: 'The goal: ATP',
          text: 'The breakdown is exergonic, it releases energy. The cell uses that energy to join ADP + Pi into ATP, capturing as much as it can.',
          example: 'ATP is then spent on things like the calcium pump.',
        },
      ],
      ask: 'Write the overall equation and say what the cell is after.',
      model: 'Glucose plus 6 O₂ gives 6 CO₂, 6 water and energy. The cell captures the energy by making ATP from ADP and phosphate.',
      points: ['Glucose + O₂ → CO₂ + water', 'Make ATP', 'Not the same as breathing'],
    },
    {
      id: 'steps',
      title: 'Many small steps',
      branch: 'big',
      link: 'Why not just do it in one go?',
      steps: [
        {
          title: 'A staircase',
          story: 'Jump off a roof and the energy is a crash. Walk down stairs and you can use each step.',
          text: 'Glucose is broken down in many steps, each catalyzed by its own enzyme (names often end in -ase). Small releases can be captured; one big one would be lost as heat. Separate steps also let the cell control the process.',
        },
      ],
      ask: 'Why many enzyme steps?',
      model: 'Releasing energy a little at a time lets the cell capture it, avoids wasting it as damaging heat, and lets each enzyme step be controlled.',
      points: ['Capture energy', 'Less lost as heat', 'Control'],
    },
    {
      id: 'stages',
      title: 'Three stages, three places',
      branch: 'big',
      link: 'The staircase has three flights, and each has an address.',
      steps: [
        {
          title: 'Where it happens',
          text: '1: Glycolysis, in the cytoplasm. 2: the citric acid cycle (Krebs), in the mitochondrial matrix. 3: oxidative phosphorylation, across the inner mitochondrial membrane, whose folds are the cristae.',
          diagram: 'mito',
        },
        {
          title: 'The couriers',
          story: 'Delivery bags that fill up at the first two stages and empty at the third.',
          text: 'NADH and FADH₂ carry high-energy electrons. (NAD⁺ and FAD are the empty bags.) At the inner membrane, electron transport passes the electrons along to O₂, making water, and chemiosmosis uses the resulting gradient to make ATP.',
        },
        {
          title: 'Two ways to make ATP',
          text: 'Glycolysis and Krebs use substrate-level phosphorylation: an enzyme takes a phosphate off a high-energy substrate and gives it to ADP. Stage three is oxidative phosphorylation, powered by the electrons.',
          example: 'Stages 1 and 2 turn the 6 carbons into 6 CO₂. Stage 3 deals with the electrons.',
        },
      ],
      ask: 'Name the three stages, where each happens, and what NADH does.',
      model: 'Glycolysis in the cytoplasm, the citric acid cycle in the matrix, oxidative phosphorylation on the inner membrane. NADH carries electrons to the third stage.',
      points: ['Glycolysis: cytoplasm', 'Krebs: matrix', 'Oxidative: inner membrane', 'NADH carries electrons'],
    },
    {
      id: 'glyco',
      title: 'Glycolysis: know this one',
      branch: 'glyco',
      link: 'Your slides say: do not memorize the pathway, do know the totals.',
      steps: [
        {
          title: 'Spend to earn',
          story: 'A shop buys stock before it can sell anything.',
          text: 'Glycolysis means sugar splitting. First the cell spends 2 ATP, putting phosphates on glucose. That makes it reactive enough to split.',
          diagram: 'glyco',
        },
        {
          title: 'The payoff',
          text: 'Later steps make 4 ATP and load 2 NADH, and one 6-carbon glucose ends as two 3-carbon pyruvates. Net: 2 ATP and 2 NADH. No O₂ needed.',
          example: 'Makes 4, nets 2. That is the classic trap.',
        },
      ],
      ask: 'Give glycolysis in and out: ATP spent, made, net, NADH, product, place and oxygen.',
      model: 'In the cytoplasm one glucose becomes 2 pyruvate. 2 ATP spent, 4 made, net 2, plus 2 NADH. No oxygen needed.',
      points: ['Spend 2, make 4', 'Net 2 ATP', '2 NADH', '2 pyruvate', 'Cytoplasm, no O₂'],
    },
  ],
  whole: {
    link: 'The whole burn, on one page.',
    map: {
      labels: ['Where', 'Takes in', 'Gives off', 'How ATP is made'],
      columns: [
        { name: 'Glycolysis', cells: ['Cytoplasm', 'Glucose', 'Pyruvate and NADH', 'Substrate-level, net 2'] },
        { name: 'Citric acid cycle', cells: ['Matrix', 'What is left of pyruvate', 'CO₂, NADH and FADH₂', 'Substrate-level, in a loop'] },
        { name: 'Oxidative phosphorylation', cells: ['Inner membrane', 'Electrons and O₂', 'Water and most of the ATP', 'Oxidative, by chemiosmosis'] },
      ],
    },
    story: [
      { title: 'Split', text: 'In the cytoplasm, glycolysis spends 2 ATP and earns 4, splitting glucose into two pyruvates.', diagram: 'glyco' },
      { title: 'Strip', text: 'In the matrix the citric acid cycle finishes taking the carbons off as CO₂, loading NADH and FADH₂.', diagram: 'mito' },
      { title: 'Cash in', text: 'On the cristae, electron transport hands the electrons to O₂, making water, and chemiosmosis makes ATP.', example: 'So the O₂ you breathe is there to catch the electrons at the very end.' },
    ],
    ask: 'Follow one glucose all the way through respiration.',
    model: 'Glycolysis in the cytoplasm splits it into 2 pyruvate (net 2 ATP, 2 NADH). The citric acid cycle in the matrix releases CO₂ and loads NADH and FADH₂. At the inner membrane those electrons go to O₂, forming water and making much ATP.',
    points: ['Glycolysis first', 'Krebs in matrix, CO₂ out', 'Carriers bring electrons', 'O₂ becomes water', 'ATP is the goal'],
  },
  order: [
    { task: 'The journey of glucose.', items: ['Glycolysis splits glucose', 'The citric acid cycle releases CO₂', 'NADH delivers its electrons', 'O₂ accepts them and water forms'] },
    { task: 'Inside glycolysis.', items: ['Spend 2 ATP', 'Split into two 3-carbon pieces', 'Make 4 ATP and 2 NADH', 'End with 2 pyruvate'] },
  ],
  label: [
    { diagram: 'mito', targets: [{ spot: 'matrix', prompt: 'Tap where the citric acid cycle happens' }, { spot: 'inner', prompt: 'Tap where oxidative phosphorylation happens' }, { spot: 'outer', prompt: 'Tap the outer membrane' }] },
    { diagram: 'glyco', targets: [{ spot: 'invest', prompt: 'Tap the investment' }, { spot: 'pyruvate', prompt: 'Tap the pyruvate' }, { spot: 'payoff', prompt: 'Tap the payoff' }] },
  ],
  predict: [
    ['A cell has no oxygen. Which stage can still run?', 'Glycolysis', ['Oxidative phosphorylation', 'None of them'], 'Glycolysis needs no O₂.'],
    ['A red blood cell has no mitochondria. How can it make ATP?', 'Glycolysis in the cytoplasm', ['The citric acid cycle', 'It cannot make any'], 'Glycolysis does not need a mitochondrion.'],
    ['The inner membrane becomes full of holes. What suffers most?', 'ATP from chemiosmosis', ['Glycolysis', 'Splitting of glucose'], 'A gradient cannot build across a leaky membrane.'],
  ],
  spot: [
    ['Glycolysis nets 4 ATP.', 'Glycolysis makes 2 NADH.', 'It happens in the cytoplasm.', 'It makes 4 but spent 2, so the net is 2.'],
    ['NADH carries ATP to the mitochondrion.', 'FADH₂ is an electron carrier.', 'ADP plus Pi makes ATP.', 'NADH carries electrons, not ATP.'],
    ['Respiration is just breathing.', 'It releases CO₂.', 'It uses O₂.', 'Breathing moves air; respiration is chemistry inside cells.'],
  ],
  quiz: [
    ['Breaking down glucose is exergonic. What does that mean?', 'It releases energy', ['It needs a constant energy supply', 'It happens outside the cell'], 'The released energy is what makes ATP.'],
    ['What are cristae?', 'Folds of the inner mitochondrial membrane', ['Electron carriers', 'Enzymes of glycolysis'], 'More folds give more room for making ATP.'],
    ['Why does glycolysis start by spending 2 ATP?', 'To add phosphates and make glucose reactive enough to split', ['To build glucose', 'To carry electrons'], 'An investment.'],
    ['Where is the matrix?', 'Inside the inner membrane of the mitochondrion', ['In the cytoplasm', 'Outside the cell'], 'Home of the Krebs cycle.'],
    ['Transferring a phosphate from a substrate straight to ADP is…', 'Substrate-level phosphorylation', ['Chemiosmosis', 'Electron transport'], 'An enzyme holds both.'],
    ['What is the fate of the O₂?', 'It takes the electrons and becomes water', ['It becomes CO₂ in glycolysis', 'It is stored in ATP'], 'The end of electron transport.'],
    ['What does an enzyme do in this pathway?', 'Speeds up one particular step', ['Stores the energy', 'Carries glucose across the body'], 'Each step has its own.'],
  ],
  teach: [
    ['Why do you need to breathe? Answer with chemistry.', 'O₂ accepts the electrons at the end of electron transport, which lets cellular respiration keep making ATP; CO₂ is the waste.', ['O₂ takes electrons', 'ATP', 'CO₂ out']],
    ['Explain spend 2, make 4 to a friend.', 'Glycolysis puts two ATP into glucose to make it splittable, then harvests four, plus two NADH, leaving two pyruvate.', ['Invest', 'Harvest', 'Net 2']],
  ],
  case: {
    title: 'Case file: the tired runner',
    story: 'During a sprint, a muscle cell runs short of oxygen. It still needs ATP fast.',
    items: [
      ['Which stage keeps supplying ATP without O₂?', 'Glycolysis', ['Oxidative phosphorylation', 'Chemiosmosis'], 'It is oxygen-free.'],
      ['Why is that not enough for long?', 'Glycolysis nets only 2 ATP per glucose', ['It makes no ATP', 'It happens in the matrix'], 'Most ATP comes from the third stage.'],
    ],
  },
})
