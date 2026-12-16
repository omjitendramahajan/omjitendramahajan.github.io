// Both views use these entries. Their indices match the physical stations in each room.
export const profile = {
  name: 'Om Jitendra Mahajan',
  discipline: 'Biomedical engineer and computational neuroscience researcher',
  focus: 'I’m interested in how the brain processes information and regulates behaviour. I combine computational modelling, neuroimaging and experimental neuroscience to study these questions.',
  introduction: 'At A*STAR in Singapore, I study how signals between the gut and brain shape when a mouse starts a meal.',
  cv: 'assets/Om-Jitendra-Mahajan-CV.pdf',
  email: 'ommahajan001@gmail.com',
  github: 'https://github.com/omjitendramahajan',
  linkedin: 'https://www.linkedin.com/in/om-j-mahajan/',
  medium: 'https://medium.com/@ommahajan001'
};

export const sections = {
  education: {
    title: 'Education and teaching',
    location: 'School',
    items: [
      {
        name: 'Classroom',
        title: 'National Junior College',
        role: 'Singapore Cambridge GCE A-Levels',
        dates: '2018–2019',
        summary: 'I earned 85 out of 90 rank points and took on a research project at the National University of Singapore.',
        details: [
          ['A-Levels', 'I studied at National Junior College in Singapore and earned 85 out of 90 rank points.'],
          ['Early research', 'Through the college’s Science Training and Research Programme, I studied brain metabolites at the NUS Clinical Imaging Research Centre. I presented the work as a finalist at the 2019 Singapore Science and Engineering Fair.']
        ],
        tags: ['A-Levels', 'Singapore', 'Magnetic resonance spectroscopy']
      },
      {
        name: 'Lecture theatre',
        title: 'Imperial College London',
        role: 'MEng in Biomedical Engineering',
        dates: '2022–2026',
        summary: 'I specialised in computational bioengineering and graduated with First-Class Honours.',
        details: [
          ['Degree', 'I completed an integrated master’s in biomedical engineering with a specialisation in computational bioengineering. I earned 74.6% overall and 78.6% in my final year, and made the Dean’s List for 2025–2026.'],
          ['Thesis work', 'My BEng project explored how fluid shear affects cell viability. For my MEng thesis, I combined diffusion MRI and microscopy to map fibre pathways in the brain.']
        ],
        tags: ['Biomedical engineering', 'Computational bioengineering']
      },
      {
        name: 'Electronics lab',
        title: 'Teaching in the electronics lab',
        role: 'Undergraduate teaching assistant, Imperial College London',
        dates: '2025–2026',
        summary: 'I taught first-year students to solder, use oscilloscopes and troubleshoot circuits at the bench.',
        details: [
          ['Summer Engineering Laboratory Skills', 'In the summers of 2025 and 2026, I ran introductory soldering sessions for around 40 first-year students. I demonstrated safe bench practice and worked with students individually to identify and fix faulty joints.'],
          ['Foundations of Biomedical Engineering', 'From October to December 2025, I taught first-year electronics labs with roughly 20 students per demonstrator. Students used oscilloscopes to characterise resistor–inductor–capacitor circuits. When the measurements differed from the theory, we traced the discrepancy together.']
        ],
        tags: ['Teaching', 'Electronics', 'Soldering']
      },
      {
        name: 'Alleyn’s School',
        title: 'Teaching bioengineering at Alleyn’s School',
        role: 'Teaching placement, London',
        dates: 'January–March 2025',
        summary: 'I used cultivated meat as a case study to introduce a class of around 15 students to Western blotting.',
        details: [
          ['In the classroom', 'I designed and taught a module on the theory behind Western blotting and how researchers use it. A case study on cultivated meat gave students a practical reason to ask how to identify a protein.'],
          ['Learning to teach', 'I used formative assessments and Gibbs’ Reflective Cycle to review how I explained the material and managed the classroom.']
        ],
        tags: ['Science education', 'Western blotting', 'Curriculum design']
      },
      {
        name: '3D printer',
        title: 'Designing a microfluidics practical',
        role: 'StudentShapers intern, Imperial College London',
        dates: 'July–September 2025',
        summary: 'I worked with faculty to design a practical in which undergraduates could measure viscosity on a microfluidic chip.',
        details: [
          ['The instrument', 'I prototyped a Y-channel viscometer using stereolithography (SLA) 3D printing. The aim was to give students a more accessible alternative to soft photolithography.'],
          ['The teaching materials', 'I reviewed teaching approaches, helped design the experiment and wrote the student lab guide and learning outcomes.']
        ],
        tags: ['Microfluidics', 'SLA 3D printing', 'Curriculum design']
      },
      {
        name: 'Honours',
        title: 'Awards and training',
        role: 'London and Singapore',
        dates: '2019–2026',
        summary: 'My awards and further training include an A*STAR scholarship and courses in computational neuroscience and brain imaging.',
        details: [
          ['Dean’s List, 2025–2026', 'Imperial College London named me to the Dean’s List in my final year.'],
          ['StudentShapers Internship Bursary, 2025', 'Imperial College London awarded me £3,120 for my StudentShapers internship.'],
          ['Statistical Parametric Mapping, October 2024', 'I took the Statistical Parametric Mapping (SPM) course at University College London.'],
          ['Neuromatch Academy, 2024', 'I completed the Computational Neuroscience Summer Course.'],
          ['National Science Scholarship, 2022', 'Singapore’s Agency for Science, Technology and Research (A*STAR) awarded me the National Science Scholarship (BS-PhD).'],
          ['Science Training and Research Programme, 2019', 'I earned a Merit in National Junior College’s research programme.'],
          ['Singapore Science and Engineering Fair, 2019', 'As a finalist, I presented my magnetic resonance spectroscopy work from the NUS Clinical Imaging Research Centre.']
        ],
        tags: ['Scholarships', 'Research training'],
        url: 'https://portal.neuromatchacademy.org/certificate/c5e9ddb3-c772-41a9-8cd1-8d76b22cb7ed',
        linkLabel: 'View Neuromatch certificate'
      }
    ]
  },
  research: {
    title: 'Research experience',
    location: 'Research lab',
    items: [
      {
        name: 'Wet lab',
        title: 'Growth factors for cultivated meat',
        role: 'Research intern, A*STAR Bioprocessing Technology Institute',
        dates: 'July–September 2023',
        summary: 'I worked on producing growth factors in E. coli to address one of the main costs of cultivated meat.',
        details: [
          ['The question', 'Growth factors are a major expense in cultivated meat production. During my undergraduate internship with Dr Dave Ow in Singapore, I investigated how to produce them at high yield.'],
          ['My contribution', 'I developed a protocol for recombinant protein expression in E. coli. I also purified the protein and assessed it using Western blotting and the Bradford assay.']
        ],
        tags: ['Protein expression', 'Protein purification', 'Western blotting']
      },
      {
        name: 'NairLab',
        title: 'Neural states during visual processing',
        role: 'Research intern, Lee Kong Chian School of Medicine',
        dates: 'September 2025–January 2026',
        summary: 'I found three distinct states in a model of activity from 58 neural units in the hippocampus and visual cortex.',
        details: [
          ['Research question', 'At NairLab in Singapore, I worked with Dr Aditya Nair to study how visual processing interacts with neural activity associated with fear.'],
          ['Data and model', 'I analysed 58 units from Neuropixels recordings in the Allen Institute’s OpenScope dataset. I used recurrent switching linear dynamical models to study how patterns of activity changed across the population.'],
          ['What the model showed', 'The model recovered three distinct latent states. These describe patterns in the recordings and do not by themselves identify specific emotions.']
        ],
        tags: ['Neuropixels', 'Neural dynamics', 'rSLDS']
      },
      {
        name: 'Microscope',
        thesis: 'A Multimodal Tractography Approach to Structural Brain Mapping',
        title: 'Mapping brain pathways with MRI and microscopy',
        role: 'MEng thesis researcher, Imperial College London',
        dates: 'October 2025–June 2026',
        summary: 'I used microscopy to narrow down the possible paths of nerve fibres where diffusion MRI alone was ambiguous.',
        details: [
          ['The problem', 'When fibre bundles cross, diffusion MRI can suggest several possible directions. For my MEng thesis with Dr Amy Howard, I investigated whether microscopy could help a tracking algorithm choose which direction to follow.'],
          ['My approach', 'I developed a probabilistic tractography algorithm that combines diffusion MRI and polarisation-sensitive optical coherence tomography (OCT) at their native resolutions. At each step, the algorithm uses pixel-level microscopy information to constrain the choice of fibre population.'],
          ['What changed', 'I reconstructed the forceps major in a macaque brain from the NIH BRAIN CONNECTS release. Compared with a diffusion-only baseline similar to FSL’s probtrackx2, the microscopy constraint narrowed the reconstructed tract roughly fivefold. The largest differences appeared where fibres crossed.'],
          ['Validation', 'I checked the robustness of the result with sensitivity analyses and held-out data. The fivefold change describes the extent of the reconstruction in this dataset.']
        ],
        tags: ['Diffusion MRI', 'OCT microscopy', 'Tractography'],
        url: 'https://github.com/omjitendramahajan/TractographyAlgo',
        linkLabel: 'View thesis code on GitHub'
      },
      {
        name: 'Microfluidics',
        thesis: 'A Microfluidic System for Determining the Critical Shear Rate of Cells',
        title: 'How fluid shear affects cell survival',
        role: 'BEng thesis researcher, Imperial College London',
        dates: 'October 2024–June 2025',
        summary: 'I built a microfluidic system to study how cell viability changes with shear rate.',
        details: [
          ['Research question', 'For my BEng thesis with Professor James Moore Jr., I investigated how to measure the critical shear rate of cells. Understanding when flow damages cells matters for cell therapies.'],
          ['Device design', 'I combined numerical simulations with repeated tests of the device to improve how cells experienced shear and how clearly we could image them.'],
          ['What I found', 'Human umbilical vein endothelial cells showed a statistically significant drop in viability at high shear rates (p < 0.001). The result describes the cell type and conditions I tested.']
        ],
        tags: ['Microfluidics', 'Numerical simulation', 'Cell viability'],
        url: 'https://github.com/Jackinfire/Imperial_Instruments',
        linkLabel: 'View thesis repository on GitHub'
      },
      {
        name: 'MR scanner',
        title: 'Measuring brain metabolites with MR spectroscopy',
        role: 'Pre-university research intern, NUS Clinical Imaging Research Centre',
        dates: 'May 2018–March 2019',
        summary: 'I found that relaxation rates varied between resonances, which can affect estimates of brain metabolite concentrations.',
        details: [
          ['Research placement', 'I worked with Dr Mary Charlotte Stephenson in Singapore through National Junior College’s Science Training and Research Programme.'],
          ['Analysis', 'I measured T1 and T2 relaxation times of brain metabolites using point-resolved spectroscopy (PRESS) at 3 tesla. I analysed the data in MATLAB with a custom Fourier transform program and VESPA simulations.'],
          ['Why it matters', 'Relaxation rates differed significantly between resonances. Ignoring that variation can introduce errors when quantifying metabolites and complicate MR fingerprinting.']
        ],
        tags: ['MR spectroscopy', 'MATLAB', 'VESPA']
      },
      {
        name: 'Neural recording',
        title: 'What makes a meal start?',
        role: 'Research officer, A*STAR Institute of Molecular and Cell Biology',
        dates: 'August 2026–present',
        summary: 'I study how different branches of the vagus nerve influence when mice start eating.',
        details: [
          ['Feeding behaviour', 'In Dr Fu Yu’s lab in Singapore, I combine measurements of meal timing with fibre photometry of dopamine signals. I use survival analysis to study how the likelihood of starting a meal changes over time.'],
          ['Neural recordings', 'I’m building a Neuropixels recording arena to investigate how the zona incerta influences feeding and metabolism. One question is whether a computational model can identify stable patterns of neural activity called attractor states.'],
          ['Work in progress', 'I’m also developing a computational model of feeding regulation. These experiments and models are ongoing.']
        ],
        tags: ['Feeding behaviour', 'Fibre photometry', 'Survival analysis', 'Neuropixels']
      }
    ]
  },
  projects: {
    title: 'Projects',
    location: 'Projects studio',
    items: [
      {
        name: 'AAC wearable',
        title: 'A wearable communication aid',
        role: 'Assistive technology',
        dates: 'October 2023–June 2024',
        summary: 'I built a wearable that lets children with cerebral palsy choose speech output through eye movements or motion sensing.',
        details: [
          ['The idea', 'The device offers two ways to select spoken output for children who have difficulty speaking. It supports both eye tracking and motion sensing as forms of augmentative and alternative communication (AAC).'],
          ['What I built', 'I implemented data streaming from Android and iOS devices using Kotlin, Swift and Python.']
        ],
        tags: ['AAC', 'Eye tracking', 'Kotlin', 'Swift', 'Python'],
        url: 'https://github.com/Jackinfire/DAPP-12-AAC',
        linkLabel: 'View project on GitHub'
      },
      {
        name: 'CodeBud',
        title: 'CodeBud',
        role: 'IC Hack 2026',
        dates: 'January 2026',
        summary: 'My team built a VS Code extension that lets developers talk to an AI assistant about the code they’re writing.',
        details: [
          ['A 24-hour build', 'I worked in a team of three at IC Hack 2026 to build a voice interface for pair programming in VS Code.'],
          ['How it works', 'The extension tracks the active file and cursor in real time so the assistant can respond in context. We connected the ElevenLabs voice API to a TypeScript and Express backend.']
        ],
        tags: ['VS Code', 'TypeScript', 'Express', 'ElevenLabs'],
        url: 'https://github.com/anishmariathasan/codebud',
        linkLabel: 'View CodeBud on GitHub'
      },
      {
        name: 'fMRI study',
        title: 'Brain responses to reward and loss',
        role: 'Human Connectome Project data analysis',
        dates: 'July 2024',
        summary: 'I analysed fMRI scans from 100 participants to investigate sex differences in brain activity during a gambling task.',
        details: [
          ['Analysis', 'I used Python and Nilearn to analyse responses to rewards, losses and neutral outcomes. I tested for differences by sex using a mixed-design analysis of variance (ANOVA).'],
          ['Results in this sample', 'During reward trials, male participants showed higher activity in the ventromedial prefrontal cortex. Female participants showed higher activity in the anterior insula and dorsolateral prefrontal cortex. These are group-level observations from this task.']
        ],
        tags: ['fMRI', 'Python', 'Nilearn', 'ANOVA']
      },
      {
        name: 'MOPPU',
        title: 'MOPPU posture monitor',
        role: 'Health technology',
        dates: 'October 2024–January 2025',
        summary: 'I developed a posture monitoring system that alerts carers when a seated patient has stayed in one position for too long.',
        details: [
          ['The aim', 'I designed MOPPU to help carers manage pressure ulcer risk for people who spend long periods seated.'],
          ['What I built', 'The Java application displays real-time posture alerts. It switches to red after a 20-minute threshold drawn from the literature. A SQLite database stores patient records and interventions.']
        ],
        tags: ['Java', 'SQLite', 'Posture monitoring'],
        url: 'https://github.com/Jackinfire/Shallowmind.git',
        linkLabel: 'View MOPPU on GitHub'
      }
    ]
  }
};

export const historyItems = [
  {
    name: 'Ministry of Manpower',
    title: 'Ministry of Manpower',
    role: 'Customer operations officer, Singapore',
    dates: 'February–July 2022',
    summary: 'I supported the rollout of Singapore’s Progressive Wage Model in the retail sector.',
    details: [
      ['Customer operations', 'I made sure information reached the relevant organisations on time and tracked their questions in Microsoft Dynamics 365.']
    ],
    tags: ['Customer operations', 'Dynamics 365']
  },
  {
    name: 'National service',
    title: 'Singapore Armed Forces',
    role: 'Platoon commander, Singapore',
    dates: 'April 2020–February 2022',
    summary: 'I led a platoon of around 30 people and trained future commanders during national service.',
    details: [
      ['Leadership', 'I led my platoon through a readiness evaluation in which we received the highest grade. I also taught future commanders.']
    ],
    tags: ['Leadership', 'Instruction']
  }
];

export const skills = [
  ['Programming and tools', 'Python (NumPy, SciPy, Pandas, scikit-learn, Nilearn), MATLAB, Java, C, Git, LaTeX, SQLite'],
  ['Neuroimaging and neural data', 'Diffusion MRI and tractography (FSL), fMRI (Statistical Parametric Mapping), magnetic resonance spectroscopy, polarisation-sensitive OCT microscopy, high-density electrophysiology'],
  ['Modelling and statistics', 'Probabilistic and Bayesian modelling, reinforcement learning, hypothesis testing, ANOVA, held-out validation, sensitivity analysis'],
  ['Laboratory', 'Recombinant protein expression and purification, mammalian cell culture, microfluidic device design, SLA 3D printing']
];
