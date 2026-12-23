export const SITE = {
  name: 'SPS Labs',
  fullName: 'Organic Synthesis & Catalysis Lab · CSIR–IICT',
  shortTitle: 'Organic Synthesis & Catalysis Lab',
  piName: 'Dr. Surya Prakash Singh, FRSC',
  url: 'https://spslabs.launchport.in',
  legacyAssetHost: 'https://spslabs.launchport.in/',
  scholar: 'https://scholar.google.com/citations?hl=en&user=no1psDEAAAAJ',
  orcid: 'https://orcid.org/0000-0001-5670-7329',
  iict: 'https://www.iict.res.in/',
  iictCareers: 'https://www.iict.res.in/CAREERS',
  mail: 'spsingh@iict.res.in',
  phone: '+91 40 2719 1700',
  addr: [
    'Department of Polymers & Functional Materials',
    'CSIR–Indian Institute of Chemical Technology',
    'Uppal Road, near Habsiguda Metro Station',
    'Hyderabad, Telangana 500007, India'
  ],
  metroNote: 'The nearest metro station is Habsiguda (Blue Line), a short walk from the IICT gate on Uppal Road.',
  tagline: 'Design, synthesis and application of functional π-conjugated materials for energy conversion, catalysis and imaging.',
  overviewParagraphs: [
    'Research in the Organic Synthesis & Catalysis Lab centres on the rational design of π-conjugated molecules whose optical, electronic and redox properties can be tuned at the molecular level. Structure–property relationships established through synthesis, spectroscopy and computation guide each new generation of materials.',
    'Over the past two decades, the group has developed metal-free and ruthenium sensitizers for dye-sensitized solar cells, fullerene and non-fullerene acceptors for organic photovoltaics, and dopant-free hole-transport materials that improve both the efficiency and the operational stability of perovskite solar cells. Recent work extends these materials to indoor photovoltaics for self-powered electronics.',
    'In parallel, the group develops visible-light photoredox and photocatalyst-free methodologies for C–H functionalisation and C–N bond formation, and BODIPY-based fluorophores for sensing and bioimaging. BODIPY probes for mitochondrial tracking developed in the laboratory have been licensed to Tokyo Chemical Industry (TCI), Japan.'
  ],
  stats: [
    { value: '255', label: 'Peer-reviewed publications' },
    { value: '11,000', label: 'Total citations (5,178 since 2021)' },
    { value: '49', label: 'h-index (35 since 2021)' },
    { value: '8', label: 'Patents (India, Japan & USA)' }
  ],
  atAGlance: [
    { value: '20+', label: 'Years of research in light-harvesting materials' },
    { value: '255', label: 'Peer-reviewed publications' },
    { value: '19', label: 'Sponsored research projects' },
    { value: '16', label: 'PhD graduates mentored' }
  ],
  metricsTable: {
    citations: { all: '11,000', recent: '5,178' },
    hIndex: { all: '49', recent: '35' },
    i10Index: { all: '281', recent: '161' },
    publications: { all: '255', recent: 'Oct 2026' }
  },
  topicTotals: [
    { name: 'Solar & energy', count: 173, color: 'var(--accent-solar)' },
    { name: 'Dyes & sensing', count: 102, color: 'var(--accent-cyan)' },
    { name: 'Catalysis & synthesis', count: 48, color: 'var(--accent-indigo)' },
    { name: 'Inks, dots & electronics', count: 9, color: 'var(--accent-rose)' },
    { name: 'Nanohoops & macrocycles', count: 3, color: 'var(--accent-violet)' }
  ],
  journals: [
    'Angewandte Chemie International Edition',
    'Advanced Functional Materials',
    'Small',
    'Chemical Communications',
    'Journal of Materials Chemistry A',
    'ACS Applied Materials & Interfaces',
    'The Journal of Physical Chemistry C',
    'RSC Advances',
    'Materials Chemistry Frontiers',
    'Organic Electronics',
    'Journal of Materials Chemistry C',
    'Physical Chemistry Chemical Physics',
    'The Chemical Record',
    'Advances in OptoElectronics',
    'Dyes and Pigments',
    'ACS Applied Nano Materials'
  ]
};

export const RESEARCH_THEMES = [
  {
    slug: 'organic-solar-cells',
    num: '01',
    title: 'Organic & indoor photovoltaics',
    category: 'Solar & energy',
    molId: 'dpa-sensitizer',
    metric: '34% Indoor PCE',
    wavelength: 'λ_abs 410–620 nm',
    summary: 'Design and synthesis of donor–π–acceptor sensitizers and non-fullerene small-molecule acceptors with tailored absorption profiles and frontier orbital energies for dye-sensitized and bulk-heterojunction solar cells under solar and indoor illumination.',
    overview: [
      'Dye-sensitized (DSSC) and bulk-heterojunction organic solar cells (OSC) convert light to electricity using molecular semiconductors rather than crystalline silicon. Because the absorption onset, molar absorptivity, HOMO/LUMO energies and solid-state packing of these molecules can be controlled synthetically, the active layer can be matched either to the AM 1.5G solar spectrum or to the narrow emission bands of white LEDs and fluorescent tubes (typically 200–1000 lux). Indoor photovoltaics of this kind are a practical power source for self-powered sensors and Internet-of-Things devices.',
      'The group designs sensitizers and electron acceptors, establishes structure–property relationships through optical, electrochemical and computational (DFT/TD-DFT) characterisation, and evaluates the materials in devices with national and international partners.'
    ],
    approach: [
      'Molecular engineering of donor units, π-spacers and anchoring groups to tune intramolecular charge transfer, light-harvesting efficiency, energy-level alignment and dye aggregation on TiO₂.',
      'Direct C–H arylation in place of Stille and Suzuki couplings, which shortens syntheses and avoids organotin and boronic-acid intermediates.',
      'Indoor photovoltaics: sensitizers matched to white-LED emission and paired with copper(I/II) redox electrolytes to minimise voltage losses.',
      'Processing from non-halogenated solvents, so that active layers can be manufactured using more environmentally friendly processes.'
    ],
    currentWork: 'Recent work reports arylamine-based D–π–A sensitizers that reach power-conversion efficiencies of around 34% under indoor illumination, and conformationally locked non-fused acceptors prepared by direct C–H arylation.',
    significance: 'Molecular photovoltaics with spectrally tunable absorption can be optimised for the narrow-band emission of indoor LEDs, providing autonomous power for low-consumption sensors and Internet-of-Things devices.',
    tags: ['Donor–π–acceptor sensitizers', 'Arylamines', 'Fused and non-fused acceptors', 'TiO₂', 'Copper(I/II) electrolytes', 'Direct C–H arylation', 'DFT / TD-DFT', 'Non-halogenated solvents'],
    keyResult: 'Arylamine sensitizers reach about 34% power-conversion efficiency under indoor illumination.',
    coauthors: 'Derangula Venkateswarlu, Andrew Simon George, Nagaraj Sabarinathan, Suraj Soman, Upendra Kumar Pandey, Kamatham Narayanaswamy, Ganesh Datt Sharma',
    paperDois: [
      '10.1002/adsu.70663',
      '10.1021/acsaem.6c00132',
      '10.1021/acsaem.5c02826',
      '10.1039/d5ta00443h',
      '10.1039/d5se00293a',
      '10.1039/d5se00325c',
      '10.1002/solr.202400749',
      '10.1039/d4se00998c'
    ]
  },
  {
    slug: 'perovskite-hole-transport',
    num: '02',
    title: 'Perovskite solar cells & hole-transport materials',
    category: 'Solar & energy',
    molId: 'dbc-pyrene',
    metric: '~25% Device PCE',
    wavelength: 'Dopant-free HTM',
    summary: 'Development of dopant-free small-molecule hole-transport materials with aligned HOMO levels and defect-passivating functional groups, designed to improve charge extraction and operational stability in metal-halide perovskite solar cells.',
    overview: [
      'Metal-halide perovskite solar cells combine low-temperature solution processing with power-conversion efficiencies comparable to those of crystalline silicon. Their long-term stability depends strongly on the charge-selective layers at the perovskite interfaces, in particular the hole-transport material (HTM), which must extract holes efficiently, block electrons and protect the absorber from moisture and ion migration.',
      'The benchmark HTM, spiro-OMeTAD, requires a multi-step synthesis and hygroscopic Li-TFSI/tBP dopants that accelerate device degradation. The group develops dopant-free alternatives with suitable HOMO energies, high hole mobility and good film-forming properties, incorporating Lewis-basic groups that coordinate under-coordinated Pb²⁺ at the perovskite surface and thereby passivate defects.'
    ],
    approach: [
      'Design and synthesis of small-molecule HTMs based on pyrene, dibenzo[g,p]chrysene (DBC), porphyrin, bifluorenylidene, carbazole and phenothiazine cores.',
      'Dopant-free HTMs with intrinsic hole mobility sufficient for efficient extraction without hygroscopic additives.',
      'Interfacial passivation: functional groups that simultaneously transport holes and passivate surface trap states, reducing non-radiative recombination.',
      'Surface chemistry of perovskite nanocrystals for photo-responsive devices.'
    ],
    currentWork: 'Recent HTMs from the group, including a DBC–pyrene design published in Small (2026) and bifluorenylidene-based materials (~25% PCE), give efficient perovskite solar cells with improved operational stability.',
    significance: 'The cost and dopant-induced degradation of spiro-OMeTAD remain obstacles to commercial perovskite photovoltaics; synthetically accessible, intrinsically stable hole-transport layers address both.',
    tags: ['Pyrene', 'Dibenzo[g,p]chrysene (DBC)', 'Porphyrin', 'Bifluorenylidene', 'Carbazole', 'Phenothiazine', 'Dopant-free layers', 'Lewis-basic passivation', 'Perovskite nanocrystals'],
    keyResult: 'DBC–pyrene and bifluorenylidene materials show improved stability; a bifluorenylidene-naph material enables about 25% efficient, stable devices.',
    coauthors: 'Birsen Sahin, Nagaraj Sabarinathan, Murat Ebiç, Phani Kumar Kodali, Vinay Kumar, Bommaramoni Yadagiri, Dinabandhu Patra',
    paperDois: [
      '10.1002/smll.202514809',
      '10.1039/d5el00203f',
      '10.1039/d6qm00698a',
      '10.1021/acsanm.5c02000',
      '10.1039/d5ta04837k',
      '10.1039/d5se00293a',
      '10.1039/d5se00078e',
      '10.1021/acsanm.4c02311'
    ]
  },
  {
    slug: 'photoredox-catalysis',
    num: '03',
    title: 'Photoredox catalysis',
    category: 'Catalysis & synthesis',
    molId: 'perovskite',
    metric: 'Visible-Light C–H / C–N',
    wavelength: '420–470 nm LED',
    summary: 'Development of metal-free organic and fullerene-based photoredox catalysts, and photocatalyst-free visible-light methods, for C–H functionalisation, C–N bond formation and the synthesis of heterocycles under ambient conditions.',
    overview: [
      'Photoredox catalysis uses visible light to generate open-shell intermediates — radicals and radical ions — through single-electron transfer or energy transfer from an excited photocatalyst. This enables bond constructions at room temperature that would otherwise require elevated temperatures, stoichiometric oxidants or precious-metal catalysts, and shortens synthetic routes to heterocycles and functional materials.',
      'The group designs organic and fullerene-based photocatalysts with tuned excited-state redox potentials as alternatives to iridium and ruthenium polypyridyl complexes. It also develops photocatalyst-free transformations that proceed through photoactive electron donor–acceptor (EDA) complexes or direct excitation of the substrate.'
    ],
    approach: [
      'Visible-light photoredox catalysis for C(sp²)–H and C(sp³)–H functionalisation and C–N bond formation.',
      'Organic photocatalysts: metal-free dyes designed in-house with tunable excited-state potentials, replacing Ir and Ru complexes.',
      'Transition-metal-catalysed C–H activation and cross-coupling (Ru, Pd, Ni, Co).',
      'Photoinduced borylation and radical cascade cyclisations for the construction of N- and O-heterocycles.'
    ],
    currentWork: 'The group is developing new organic photocatalysts and visible-light-mediated cascade reactions, including routes to heterocyclic scaffolds such as pyrazolidinones of interest in medicinal chemistry.',
    significance: 'Visible-light catalysis replaces stoichiometric oxidants, elevated temperatures and scarce iridium or ruthenium complexes, giving shorter and more sustainable routes to pharmaceutical and fine-chemical intermediates.',
    tags: ['Organic dyes', 'Fullerenes (C₇₀)', 'Electron donor–acceptor complexes', 'Direct substrate excitation', 'Photoredox C–H activation', 'Photoinduced borylation', 'Radical cascade cyclisation', 'Ru, Pd, Ni, Co coupling'],
    keyResult: 'Visible-light routes to heterocyclic scaffolds, including pyrazolidinones, oxazolidines and pyrrolo[2,1-a]isoquinolines.',
    coauthors: 'Venkatesh Murugesh, Ganesh Udari, A. Jansi Rani, Balasubramanian Sridhar, Vinay Kumar, Bommaramoni Yadagiri, Priksha Rana',
    paperDois: [
      '10.1039/d5cc00420a',
      '10.1039/d5ob00497g',
      '10.1002/cptc.202400069',
      '10.1002/ejoc.202301187',
      '10.1002/adsc.202300889',
      '10.1002/chem.202203354',
      '10.1039/d2cc05811a',
      '10.1016/j.ccr.2022.214698'
    ]
  },
  {
    slug: 'dyes-and-sensors',
    num: '04',
    title: 'Fluorescent dyes & chemical sensors',
    category: 'Dyes & sensing',
    molId: 'bodipy',
    metric: 'TCI-Licensed Probes',
    wavelength: 'λ_em 512–740 nm (NIR)',
    summary: 'Design of BODIPY, aza-BODIPY, azaborine and aggregation-induced-emission fluorophores whose emission is selectively quenched or enhanced by a target analyte, for chemosensing and organelle-targeted bioimaging.',
    overview: [
      'Fluorophores whose emission responds selectively to a target analyte form the basis of optical chemosensors and bioimaging agents. The boron-dipyrromethene (BODIPY) scaffold combines high fluorescence quantum yields, narrow emission bands and good photostability with versatile functionalisation at the meso, α and β positions; aza-substitution and π-extension shift absorption and emission into the near-infrared (NIR), where tissue penetration is greater.',
      'The group designs BODIPY, aza-BODIPY, azaborine and aggregation-induced-emission (AIE) chromophores for detecting nitroaromatic explosives and metal ions, for mechanochromic luminescent materials, and for organelle-targeted imaging. BODIPY probes for mitochondrial tracking developed in the group have been licensed to Tokyo Chemical Industry (TCI), Japan.'
    ],
    approach: [
      'BODIPY, aza-BODIPY and azaborine fluorophores with emission tunable from the visible into the NIR.',
      'Aggregation-induced emission: tetraphenylethylene-functionalised dyes that are emissive in the solid state, for sensing in films and aggregates.',
      'Turn-off and turn-on probes operating through photoinduced electron transfer (PET), intramolecular charge transfer (ICT) and analyte-induced quenching, for nitroaromatics, metal ions and biologically relevant analytes.',
      'Porphyrin and phthalocyanine chromophores for light-harvesting and photodynamic applications.'
    ],
    currentWork: 'Recent work includes tetraphenylethylene-functionalised azaborines for sensitive turn-off detection of nitroaromatics (Microchemical Journal, 2026) and new near-infrared emitters.',
    significance: 'Fluorescent chemosensors enable rapid, low-cost detection of nitroaromatic explosives and toxic metal ions, and photostable probes allow imaging of subcellular structures such as mitochondria in living cells.',
    tags: ['BODIPY', 'Aza-BODIPY', 'Azaborines', 'Tetraphenylethylene dyes', 'Porphyrins & phthalocyanines', 'Aggregation-induced emission', 'Photoinduced electron transfer', 'Intramolecular charge transfer', 'Turn-on / turn-off sensing'],
    keyResult: 'Tetraphenylethylene-functionalised azaborines give sensitive turn-off detection of nitroaromatics. Mitochondrial-tracking BODIPY probes were licensed to Tokyo Chemical Industry.',
    coauthors: 'Megha Singh, Lal Chand, Phani Kumar Kodali, Tumpa Gorai, B. Sridhar, Praveen Kumar Singh, Poulomi Majumdar',
    paperDois: [
      '10.1016/j.microc.2026.118538',
      '10.1016/j.jphotochem.2025.116653',
      '10.1002/asia.202400807',
      '10.1039/d3ma01045g',
      '10.1021/acsabm.3c00440',
      '10.1016/j.ccr.2022.214698',
      '10.1016/j.saa.2022.121131',
      '10.1016/j.ccr.2021.214193'
    ]
  },
  {
    slug: 'nanohoops',
    num: '05',
    title: 'Nanohoops & macrocycles',
    category: 'Nanohoops & macrocycles',
    molId: 'nanohoop',
    metric: 'Radial π-Conjugation',
    wavelength: 'Cyclic vs Linear',
    summary: 'Synthesis of strained cyclic π-conjugated systems and donor–acceptor macrocycles, and comparison with their linear analogues to establish how cyclisation, ring size and connectivity govern frontier orbital energies, photophysics and charge transport.',
    overview: [
      'Cyclic π-conjugated molecules — nanohoops such as cycloparaphenylenes, and shape-persistent macrocycles — have properties that their linear counterparts lack: size-dependent HOMO–LUMO gaps, strain-induced changes in frontier orbital energies, radially oriented π-surfaces and well-defined cavities for host–guest chemistry.',
      'The group synthesises donor–acceptor macrocycles and nanohoops and compares them directly with their linear analogues. These comparisons establish how cyclisation, connectivity and bridging affect excited-state behaviour, charge transport and supramolecular organisation.'
    ],
    approach: [
      'Synthesis of π-conjugated donor–acceptor macrocycles and nanohoops.',
      'Structure–property studies comparing cyclic and linear analogues: absorption and emission, excited-state dynamics, solid-state packing and intramolecular charge transfer.',
      'Ambipolar macrocycles (e.g. spiro-xanthene/carbazole systems) capable of transporting both holes and electrons.',
      'Effects of connectivity and dual bridging on electronic structure and conformational rigidity.'
    ],
    currentWork: 'Current work includes “Cyclization matters”, a 2026 comparison of a donor–acceptor macrocycle with its linear analogue, and studies of connectivity and dual bridging in nanohoops.',
    significance: 'Cyclic conjugation offers size-dependent optoelectronic properties, radially oriented π-systems and defined cavities for host–guest binding — design parameters not accessible in linear oligomers, with applications in organic electronics.',
    tags: ['Cycloparaphenylenes', 'Donor–acceptor macrocycles', 'Spiro-xanthene / carbazole macrocycles', 'Cyclic vs linear comparisons', 'Absorption & emission', 'Excited-state dynamics', 'Solid-state packing', 'Host–guest studies'],
    keyResult: 'An ambipolar macrocycle, plus systematic studies of cyclic versus linear structures and dual bridging.',
    coauthors: 'Deepak Kumar, Kirandeep Kaur, Phani Kumar Kodali, Sairathna Choppella, Tarun, Upendra Kumar Pandey',
    paperDois: [
      '10.1002/asia.70901',
      '10.1039/d6qm00200e',
      '10.1039/d4cc03440f',
      '10.1002/adsc.202300889',
      '10.1002/chem.202203354',
      '10.1039/c6qm00264a',
      '10.1039/c3cp53613k',
      '10.1155/2011/520848'
    ]
  }
];

export const CITED_PUBS = [
  { y: 2011, t: 'Colloidal quantum dot solar cells', a: ['Saim Emin', 'Surya Prakash Singh', 'Liyuan Han', 'Norifusa Satoh', 'Ashraful Islam'], v: 'Solar Energy', c: 376, u: 'https://doi.org/10.1016/j.solener.2011.02.005', th: ['Solar & energy', 'Inks, dots & electronics'] },
  { y: 2015, t: 'Conductive silver inks and their applications in printed and flexible electronics', a: ['Venkata Krishna Rao R', 'Venkata Abhinav K', 'P. S. Karthik', 'Surya Prakash Singh'], v: 'RSC Advances', c: 279, u: 'https://doi.org/10.1039/c5ra12013f', th: ['Inks, dots & electronics'] },
  { y: 2015, t: 'Copper conductive inks: synthesis and utilization in flexible electronics', a: ['Venkata Abhinav K', 'Venkata Krishna Rao R', 'P. S. Karthik', 'Surya Prakash Singh'], v: 'RSC Advances', c: 243, u: 'https://doi.org/10.1039/c5ra08205f', th: ['Inks, dots & electronics'] },
  { y: 2014, t: 'Evolution of BODIPY Dyes as Potential Sensitizers for Dye-Sensitized Solar Cells', a: ['Surya Prakash Singh', 'Thumuganti Gayathri'], v: 'European Journal of Organic Chemistry', c: 218, u: 'https://doi.org/10.1002/ejoc.201400093', th: ['Solar & energy', 'Dyes & sensing'] },
  { y: 2014, t: 'Synthesis of Carbon Dots from Kitchen Waste: Conversion of Waste to Value Added Product', a: ['A. L. Himaja', 'P. S. Karthik', 'Bojja Sreedhar', 'Surya Prakash Singh'], v: 'Journal of Fluorescence', c: 166, u: 'https://doi.org/10.1007/s10895-014-1465-1', th: ['Catalysis & synthesis', 'Inks, dots & electronics'] }
];

export const JOURNAL_COVERS = [
  ['7aac19_a510a6c2916d438b8efc03a58a8da84a~mv2.jpg', 'ACS journal cover featuring SPS Labs research'],
  ['7aac19_3d0a66a1953647a784167fa30215dcf6~mv2.jpg', 'Nano journal cover featuring SPS Labs research'],
  ['7aac19_e1031fbc079a428382e53858e02280cd~mv2.jpg', 'Photochemistry & Photobiology cover featuring SPS Labs research']
];

export const PEOPLE = {
  groupPhoto: ['7aac19_c0c4b4a6376e4ccfa312fe543708028d~mv2.jpg', 'Members of the Organic Synthesis & Catalysis Lab at CSIR–IICT'],
  faculty: [
    ['Dr. Tumpa Gorai', 'DST-INSPIRE Faculty', 'a22d67_bed57e7f7c5d4dac9f5bb32303459bbe~mv2.webp'],
    ['Dr. Nirmala Niharika Bhuyan', 'National Postdoctoral Fellow (NPDF)', '7aac19_0ac081991a80482ab8ba528e988e1e76~mv2.jpg']
  ],
  phd: [
    ['Lal Chand Sahu', 'CSIR-SRF', 'a22d67_54b136fbb4ad432a8866d1a53f7c20fc~mv2.webp'],
    ['Deepak Kumar', 'DST-INSPIRE SRF', 'a22d67_0862eb71a4e74d7cb1eb336ba9be0656~mv2.webp'],
    ['Megha Singh', 'CSIR-SRF', '7aac19_83960ef9d9eb4730ac11cb1941896bec~mv2.jpg'],
    ['N. Sabarinathan', 'PhD scholar (PA-I)', '7aac19_7230d52ce62b496c9fc202f0c0dc7d7a~mv2.jpg'],
    ['Abinash Dalai', 'PhD scholar (PA-I)', '7aac19_e9188531ffc8445091ce1a091f1bfdd4~mv2.jpg'],
    ['Kirandeep Kaur', 'PhD scholar (PA-I)', '7aac19_c89379e0a61b4c66b6794f56493ba50d~mv2.jpg']
  ],
  staff: [
    ['Dr. Aayoosh Singh', 'Senior Project Associate', '7aac19_4b22419bee4d4d2784016122d1edec0a~mv2.jpeg'],
    ['Dr. Parnapalli Muni Mounika', 'Senior Project Associate', '7aac19_5a792a501c374082b375616817f17bfc~mv2.jpeg'],
    ['Dr. Shivani Tripathi', 'Senior Project Associate', '7aac19_320ecd11a3cd4f408e60e487bbb5e0a1~mv2.jpeg'],
    ['Vignesh Pawar', 'Project Associate-II', '7aac19_917f96a9da314caaa5dc2daf6ba87fe8~mv2.jpg'],
    ['Joymayai', 'Project Associate-I', '7aac19_e7c8872f0d504f23b6d2fcd9c180bc95~mv2.jpeg'],
    ['Ume Kulsoom Ch', 'Project Associate-I', '7aac19_0d8cb3cc8bb74f44b859b0599f830770~mv2.jpeg'],
    ['Sweata Bose', 'Project Associate-I', '7aac19_37da91344da9410a8c9fb33189e3021b~mv2.jpg'],
    ['Riya Kumari', 'Project Associate-I', '7aac19_26498c1db5344cefb5d735997bfaf1d8~mv2.jpeg']
  ],
  alumni: [
    ['Dr. D. Venkateswarlu', 'Senior Project Associate, CSIR-IICT, Hyderabad', 'a22d67_450116285cf948c0a2cbce9bfa4d0e28~mv2.webp'],
    ['Dr. Kodali Phani Kumar', 'Senior Project Associate, CSIR-IICT, Hyderabad', '7aac19_28546bbf3ab04b1c8b2c716838ad7384~mv2.jpg'],
    ['Dr. Vinay Kumar', 'Postdoctoral Fellow, Konkuk University, Seoul, South Korea', 'a22d67_55d03196129a47f496677ba76a6dae14~mv2.webp'],
    ['Dr. Praveen Kumar', 'Postdoctoral Fellow, Kyung Hee University, Seoul, South Korea', 'a22d67_97c6a213568446f5816c60af1ebe5609~mv2.webp'],
    ['Dr. Ganesh Udari', 'Assistant Professor, Arjune Engineering College & Science', 'a22d67_41990671ad174e2b847153c3659f1643~mv2.webp'],
    ['Dr. Suraj Shivaji Babar', 'Scientist, United States Pharmacopeia India, Hyderabad', 'a22d67_18623c610b744e8aaf7f905dd153a1cb~mv2.webp'],
    ['Dr. Afzal Siddiqui', 'PhD Alumnus', 'a22d67_f38d4eb89d8e4abfb0bcf554834415db~mv2.webp'],
    ['Dr. B. Yadagiri', 'Assistant Professor, Silesian University of Technology, Gliwice, Poland', 'a22d67_b79c9a544d6a4104a11da1ab1d1bec13~mv2.webp'],
    ['Dr. R. Srinivasarao', 'Assistant Manager, Shilpa Pharma Life Sciences, Raichur', 'a22d67_182328ace44d4f9bbd167f3f98c74b51~mv2.webp'],
    ['Dr. Suman', 'PhD Alumnus', 'a22d67_779fc1fd79b24167a7f02a512fd1d3c1~mv2.webp'],
    ['Dr. Sanchari Shome', 'Senior Research Scientist, Jubilant Biosys, Greater Noida', 'a22d67_0c8b653e61a84b69a9d383d3ff9b45a2~mv2.webp'],
    ['Dr. G. Hanumantha Rao', 'Postdoctoral Fellow, National Taiwan University, Taipei, Taiwan', 'a22d67_ec29ecadd1f94485b0fc3b2dc4a9194e~mv2.webp'],
    ['Dr. T. Swetha', 'Associate Professor & Director of Evaluations, Aurora Higher Education and Research Academy, Hyderabad', 'a22d67_d6aa7ed52ff8471d80ea56c1154d47ec~mv2.webp'],
    ['Dr. T. Gayathri', 'Degree Lecturer in Chemistry, TGSWR Degree College for Women, Medak', 'a22d67_8a1e5bb4ee7d4db9b8c8f4a562dbbd3e~mv2.webp'],
    ['Dr. K. Narayanaswamy', 'Assistant Professor, SRM University, Andhra Pradesh', 'a22d67_dab169c45854499b9d1280e41fd2e0c3~mv2.webp'],
    ['Dr. P. Nagarjuna', 'Postdoctoral Researcher, National Taiwan University, Taipei, Taiwan', 'a22d67_719c051799444f91b98dbc58f2e64d78~mv2.webp']
  ],
  alumniBreakdown: [
    '9 India',
    '2 South Korea',
    '2 Taiwan',
    '1 Poland',
    '9 in universities',
    '3 in industry',
    '2 in research institutes'
  ]
};

export const PI_DATA = {
  education: [
    ['2005', 'Ph.D., Chemistry (Catalysis)', 'University of Allahabad'],
    ['2000', 'MSc, Organic Chemistry', 'Purvanchal University, Jaunpur'],
    ['1998', 'BSc, Organic Chemistry', 'Purvanchal University, Jaunpur']
  ],
  career: [
    ['Sept 2022 – Present', 'Senior Principal Scientist (Scientist-F)', 'CSIR-IICT, Hyderabad'],
    ['Sept 2018 – Sept 2022', 'Principal Scientist', 'CSIR-IICT, Hyderabad'],
    ['Aug 2015 – Jan 2016', 'Visiting Scientist (BASE Fellow)', 'Center for Polymers & Organic Solids, University of California, Santa Barbara, USA'],
    ['Sept 2014 – Sept 2018', 'Senior Scientist', 'CSIR-IICT, Hyderabad'],
    ['Sept 2011 – Sept 2014', 'Scientist', 'CSIR-IICT, Hyderabad'],
    ['Apr 2010 – Sept 2011', 'Researcher, Photovoltaic Materials Unit', 'National Institute for Materials Science (NIMS), Tsukuba, Japan'],
    ['Apr 2008 – Mar 2010', 'Assistant Professor, Department of Applied Chemistry', 'Osaka University, Japan'],
    ['Oct 2006 – Mar 2008', 'Postdoctoral Fellow', 'Nagoya Institute of Technology, Japan'],
    ['Sept 2005 – Sept 2006', 'Research Associate', 'CSIR-IICT, Hyderabad']
  ],
  honours: [
    ['2026', 'Elected Fellow (FNASc)', 'National Academy of Sciences, India'],
    ['2025', 'MRSI Medal', 'Materials Research Society of India'],
    ['2025', 'INSA Distinguished Lecture Fellowship', 'Indian National Science Academy — first awardee from CSIR-IICT'],
    ['2024', 'CRSI Bronze Medal', 'Chemical Research Society of India'],
    ['2024', 'Associate Fellow', 'Indian National Science Academy (INSA)'],
    ['2023', 'Fellow', 'Luminescence Society of India'],
    ['2022', 'Fellow', 'Telangana Academy of Sciences'],
    ['2022', 'Prof. N. B. Singh Endowment Award', 'Indian Association of Solid State Chemists and Allied Scientists (ISCAS)'],
    ['2021', 'Fellow of the Royal Society of Chemistry (FRSC)', 'Royal Society of Chemistry, UK'],
    ['2020', 'Certificate of Excellence', 'Power on Demand Company'],
    ['2017', 'Newton Prize (team award)', 'Newton-Bhabha Fund, UK'],
    ['2017', 'Best Publication Award', 'CSIR-IICT'],
    ['2016', 'Platinum Jubilee Innovation & Creativity Award', 'CSIR-IICT'],
    ['2015', 'AVRA Young Scientist Award', 'AVRA'],
    ['2015', 'Bhaskara Advanced Solar Energy (BASE) Fellowship', 'Indo-U.S. Science and Technology Forum — University of California, Santa Barbara'],
    ['2015', 'JSPS-DST Special Lecture Tour Programme', 'Japan Society for the Promotion of Science'],
    ['2014', 'Young Scientist Award', 'Council of Science & Technology, Government of Uttar Pradesh'],
    ['2014', 'CSIR-IICT Gaurav Samman', 'CSIR-IICT'],
    ['2014', 'Best Publication Award', 'CSIR-IICT'],
    ['2013', 'Associate Fellow', 'Andhra Pradesh Akademi of Sciences'],
    ['2013', 'Visiting Scientist', 'Kyushu Institute of Technology, Japan'],
    ['2013', 'Young Scientist Award', 'CSIR-IICT'],
    ['2012', 'NASI-Young Scientist Platinum Jubilee Award', 'National Academy of Sciences, India']
  ],
  service: [
    'Associate Editor, Indian Journal of Chemical Technology (2022–2024)',
    'Associate Editor, Indian Science Portal (2017–present)',
    'Lead Guest Editor, special issue “Intelligent Materials for Novel Generation of Solar Cells”, Advances in OptoElectronics (2015)',
    'Guest Editor, special issue “Advances in Solar Energy: Perovskite Solar Cells”, Solar Energy (2025)',
    'Doctoral committee member, SRM University, Andhra Pradesh (2019–present) and Universiti Kebangsaan Malaysia (2019)',
    'Publons Top Reviewer'
  ],
  memberships: [
    'Royal Society of Chemistry (RSC), London — Fellow',
    'American Chemical Society (ACS)',
    'Chemical Research Society of India (CRSI) — Life Member',
    'Materials Research Society of India (MRSI) — Life Member',
    'International Solar Energy Society (ISES) — Life Member',
    'Luminescence Society of India (LSI) — Life Member',
    'Society for Materials Chemistry (SMC) — Life Member'
  ],
  patents: [
    ['Efficient and stable π-extended metal-free organic sensitizer for dye-sensitized solar cells', 'L. Giribabu, S. P. Singh', 'India', '0184NF2015'],
    ['Novel borondipyrromethene fluorochromes tailored with phenoxymethylpyridine', 'S. P. Singh, T. Gayathri, S. Kotamraju, S. Karnewar', 'India', '201711018190'],
    ['Molecular engineered fullerene electron acceptors for optoelectronic applications', 'S. P. Singh, P. Nagarjuna', 'India', '201611034418'],
    ['One-pot synthesis of high-performance N-methyl fulleropyrrolidine derivatives for organic solar cell applications', 'S. P. Singh, P. Nagarjuna', 'India', '201611043425'],
    ['Novel generation of ruthenium sensitizers for dye-sensitized solar cells', 'L. Han, S. P. Singh, A. Islam', 'Japan', '2010-26442'],
    ['Dye-sensitized solar cell using a metal complex', 'L. Han, S. P. Singh, A. Islam', 'Japan', '2010-264260'],
    ['Soluble fullerene derivatives', 'T. Toru, Sukeguchi, S. P. Singh', 'United States', '12/292,886'],
    ['New organic thin-film photovoltaic cells', 'T. Toru, Sukeguchi, S. P. Singh', 'Japan', '2007-311524']
  ],
  books: [
    ['2015', 'Light Harvesting Nanomaterials', 'Editor · Bentham Science · ISBN 978-1-60805-959-1'],
    ['2023', 'Carbon Nanomaterials for Efficient Perovskite Solar Cells', 'Book chapter · Materials Research Foundations 135, Materials Research Forum LLC, pp. 178–199'],
    ['2012', 'Synthesis, Characterization and Self-Assembly of Colloidal Quantum Dots', 'Book chapter · Scrivener Publishing']
  ],
  projects: [
    ['BODIPY fluorophores for mitochondrial tracking', 'Technology transfer (non-exclusive licence) to Tokyo Chemical Industry (TCI), Japan', 'Project Leader'],
    ['Development of efficient photonic materials for indirect-sunlight / indoor solar cell devices', 'BRNS — ongoing', 'Project Leader'],
    ['Practical organic synthesis harnessing light', 'CSIR', 'Project Leader'],
    ['(Photo)catalytic reduction of CO₂ to methanol', 'CSIR', 'Work-package Leader'],
    ['Efficient Solar Cells based on Organic and hybrid Technology (ESCORT)', 'DST–EU consortium with EPFL, CNR, IIT Delhi and industry partners', 'Activity Leader'],
    ['SUNRISE — solar energy research', 'EPSRC (UK)–India', 'Co-Investigator'],
    ['APEX — advancing the efficiency and production potential of excitonic solar cells', 'DST–UK, with Imperial College London, IISc, IITs and national laboratories', 'Co-Investigator'],
    ['Functional π-conjugated peptide-based hybrid molecules for optoelectronics', 'DST', 'Project Leader'],
    ['Novel electron- and hole-transport materials for perovskite solar cells', 'DST', 'Project Leader'],
    ['Active-layer materials for flexible solar cells', 'Industry-sponsored (Manipal Technologies Ltd.)', 'Project Leader']
  ]
};

export const NEWS = [
  {
    slug: '2026-09-nasi-fellow',
    date: '11 Sep 2026',
    kind: 'Award',
    title: 'Dr. Singh elected Fellow of the National Academy of Sciences, India',
    summary: 'The National Academy of Sciences, India (NASI) has elected Dr. Surya Prakash Singh a Fellow in recognition of his contributions to the chemical sciences.',
    body: [
      'The National Academy of Sciences, India (NASI) has elected Dr. Surya Prakash Singh, Senior Principal Scientist at CSIR-IICT, as a Fellow of the Academy. The fellowship recognises his contributions to the design of functional materials for energy and industrial chemistry.',
      'Dr. Singh will be formally inducted as a Fellow (FNASc) at the 96th Annual Session of the Academy at Banaras Hindu University, Varanasi, on 3 December 2026.',
      'Dr. Singh previously received the NASI–Young Scientist Platinum Jubilee Award in 2012.'
    ],
    links: [{ label: 'Telangana Today coverage', url: 'https://telanganatoday.com/surya-prakash-singh-elected-national-academy-of-sciences-fellow' }]
  },
  {
    slug: '2026-06-dbc-pyrene-small',
    date: '15 Jun 2026',
    kind: 'Paper',
    title: 'New hole-transport material for stable perovskite solar cells published in Small',
    summary: 'A DBC–pyrene hole-transport material that combines charge extraction with defect passivation yields efficient and robust perovskite solar cells.',
    body: [
      'Hole-transport materials in perovskite solar cells are typically costly and depend on hygroscopic dopants that compromise long-term stability.',
      'In a new paper in Small, the group reports a DBC–pyrene hole-transport material that both extracts holes from the perovskite absorber and passivates defects at its surface, delivering efficient and robust devices.',
      'Paper: Molecularly Engineered DBC-Pyrene Hole Transport Material Achieves Dual Passivation-Transport Functionality for Efficient and Robust Perovskite Solar Cells, Small (2026).'
    ],
    links: [{ label: 'Read paper (DOI)', url: 'https://doi.org/10.1002/smll.202514809' }]
  },
  {
    slug: '2025-mrsi-medal',
    date: '22 Dec 2025',
    kind: 'Award',
    title: 'MRSI Medal 2025',
    summary: 'The Materials Research Society of India has awarded Dr. Singh the MRSI Medal for 2025 for his contributions to advanced functional materials.',
    body: [
      'The Materials Research Society of India (MRSI) has conferred its 2025 MRSI Medal on Dr. Surya Prakash Singh in recognition of his work on advanced functional materials.',
      'The citation highlights the group’s molecularly engineered photosensitisers for solar cells and its stable, low-toxicity BODIPY fluorophores for mitochondrial tracking.'
    ],
    links: [
      { label: 'Telangana Today coverage', url: 'https://telanganatoday.com/hyderabad-iict-scientist-dr-surya-prakash-singh-receives-mrsi-medal-for-2025' },
      { label: 'Deccan Chronicle coverage', url: 'https://www.deccanchronicle.com/southern-states/telangana/csir-iict-scientist-bags-25-mrsi-medal-1925745' }
    ]
  },
  {
    slug: '2025-samyukth-posters',
    date: '12 Dec 2025',
    kind: 'Event',
    title: 'Group members present at Samyukth 2025',
    summary: 'Group members presented their latest work on solar-cell materials, catalysis and sensors at Samyukth 2025.',
    body: [
      'Several members of the group presented posters at Samyukth 2025 at CSIR-IICT, covering new dyes for indoor solar cells, hole-transport materials for perovskite cells, light-driven reactions and fluorescent sensors.'
    ],
    links: [{ label: 'View Samyukth photos in Gallery', url: '/gallery/', internal: true }]
  },
  {
    slug: '2025-05-insa-distinguished-lecture',
    date: '13 May 2025',
    kind: 'Award',
    title: 'INSA Distinguished Lecture Fellowship 2025',
    summary: 'Dr. Singh is the first researcher from CSIR-IICT and Hyderabad to receive the Indian National Science Academy’s Distinguished Lecture Fellowship.',
    body: [
      'The Indian National Science Academy (INSA) has awarded Dr. Surya Prakash Singh its Distinguished Lecture Fellowship for 2025. He is the first researcher from CSIR-IICT, and from Hyderabad, to receive the fellowship.',
      'The award recognises the group’s work on molecular photosensitisers for dye-sensitised, organic and perovskite solar cells, and on neutral, non-toxic and highly fluorescent BODIPY dyes for mitochondrial imaging.'
    ],
    links: [
      { label: 'The Hindu coverage', url: 'https://www.thehindu.com/news/national/telangana/surya-prakash-singh-is-first-researcher-from-csir-iict-to-receive-insa-distinguished-lecture-fellowship/article69570937.ece' },
      { label: 'Telangana Today coverage', url: 'https://telanganatoday.com/hyderabad-iict-scientist-awarded-prestigious-insa-distinguished-lecture-fellowship' }
    ]
  }
];

export const MEDIA = [
  ['11 Sep 2026', 'Telangana Today', 'Surya Prakash Singh elected National Academy of Sciences fellow', 'Elected Fellow of the National Academy of Sciences, India (NASI) for contributions to the chemical sciences; to be inducted at the 96th Annual Session at Banaras Hindu University.', 'https://telanganatoday.com/surya-prakash-singh-elected-national-academy-of-sciences-fellow'],
  ['23 Dec 2025', 'Deccan Chronicle', 'CSIR-IICT scientist bags 2025 MRSI medal', 'The Materials Research Society of India selects Dr. Singh for its 2025 medal, citing photosensitisers for solar cells and BODIPY dyes for mitochondrial tracking.', 'https://www.deccanchronicle.com/southern-states/telangana/csir-iict-scientist-bags-25-mrsi-medal-1925745'],
  ['22 Dec 2025', 'Telangana Today', 'IICT scientist Dr Surya Prakash Singh receives MRSI Medal for 2025', 'Recognition for work on functional materials, including custom-designed light-sensitive dyes for solar cells and low-toxicity fluorescent dyes for imaging mitochondria.', 'https://telanganatoday.com/hyderabad-iict-scientist-dr-surya-prakash-singh-receives-mrsi-medal-for-2025'],
  ['13 May 2025', 'The Hindu', 'Surya Prakash Singh is first researcher from CSIR-IICT to receive INSA Distinguished Lecture Fellowship', 'The Indian National Science Academy awards its Distinguished Lecture Fellowship for 2025 — a first for CSIR-IICT and for Hyderabad.', 'https://www.thehindu.com/news/national/telangana/surya-prakash-singh-is-first-researcher-from-csir-iict-to-receive-insa-distinguished-lecture-fellowship/article69570937.ece'],
  ['13 May 2025', 'Telangana Today', 'IICT scientist awarded prestigious INSA Distinguished Lecture Fellowship', 'Highlights the group’s molecular photosensitisers for next-generation solar cells and non-toxic BODIPY dyes for mitochondrial imaging.', 'https://telanganatoday.com/hyderabad-iict-scientist-awarded-prestigious-insa-distinguished-lecture-fellowship'],
  ['5 Jul 2014', 'Pharmabiz', 'Dr Surya Prakash Singh of CSIR-IICT Hyderabad conferred Young Scientist award by UP govt', 'The Council of Science & Technology, Government of Uttar Pradesh, recognises contributions to chemical sciences and solar-energy research.', 'https://pharmabiz.com/NewsDetails.aspx?aid=82771&sid=1'],
  ['Jul 2014', 'The Times of India', 'UP govt honours CSIR-IICT scientist with Young Scientist award', 'Coverage of the Uttar Pradesh Council of Science & Technology Young Scientist Award.', 'https://timesofindia.indiatimes.com/city/hyderabad/up-govt-honours-csir-iict-scientist-with-young-scientist-award/articleshow/37387795.cms']
];

export const GALLERY = [
  ['2025', [
    ['7aac19_147c46857c674f66b26c70dbd5a025d2~mv2.jpg', 'Samyukth 2025 — the group at the poster session'],
    ['7aac19_40f146994c1b4d8bb60f3312343e1f84~mv2.jpg', 'Presenting at Samyukth 2025'],
    ['7aac19_597bb2dcb86345b6b5dbc632d8723147~mv2.jpg', 'Samyukth 2025 poster session'],
    ['7aac19_c29261ad024d4164ae3c2a939cf5b48f~mv2.jpg', 'Group photo, October 2025'],
    ['7aac19_6afd3bc308e243409bde2c9dcc4b4ad8~mv2.jpg', 'Dussehra celebrations in the lab'],
    ['7aac19_5b4def80ce9b4e4f96298d3d70f1a10a~mv2.jpg', 'Diwali evening with the group']
  ]],
  ['2024', [
    ['a22d67_2e497e4f4f884122aadd90210554880d~mv2.webp', 'Alumni Dr. Yadagiri, Dr. Swamy and Dr. Swetha visit IICT'],
    ['a22d67_b52bf3c65e6c45fcb2af2b8ce312378f~mv2.webp', 'Dr. Singh receives the Best Project Proposal Award'],
    ['a22d67_4ef1f287235c43c395a0885950aaf273~mv2.webp', 'Dr. Singh receives the Best Performing Scientist Award'],
    ['7aac19_960b6cf4a2a8418ab3a38daa103f10d9~mv2.jpg', 'Samyukth poster presentation'],
    ['7aac19_335b9fc5842b4fde93975932292df349~mv2.jpg', 'Explaining a poster at Samyukth'],
    ['7aac19_2370676c6cf24383974f2fc6fa6b5664~mv2.jpg', 'Dr. R. Srinivasarao after successfully defending his thesis'],
    ['7aac19_5b557ada1068496789abaaebb4e3a5ca~mv2.jpg', 'Celebrating a thesis defence'],
    ['7aac19_45d977c5739a46cc88d35d9f2b8b917e~mv2.jpeg', 'Group photo on campus'],
    ['a22d67_ab1af12a979243febc6ab745a5f44744~mv2.webp', 'The group with visiting alumni']
  ]],
  ['Earlier years', [
    ['a22d67_46ad1356e1d54ef38832705fdf482825~mv2.webp', 'The group, with former members'],
    ['a22d67_78fcb7ade1054b929607dce5b614cb68~mv2.webp', 'Lab group photo'],
    ['7aac19_195663f285044a56be0e15d2d6e63415~mv2.jpg', 'Samyukth rangoli competition'],
    ['7aac19_b36e802f8a304824ba56eefb57722e04~mv2.jpg', 'Our rangoli entry at Samyukth'],
    ['7aac19_33068dd5f21d400a9d24ed4f95ac4f88~mv2.jpg', 'A chemistry-themed rangoli — molecules in colour']
  ]]
];

export const COLLABORATORS = {
  areas: [
    ['01', 'Custom synthesis', 'Design and synthesis of dyes and π-conjugated molecules to specification.'],
    ['02', 'Photovoltaic materials', 'Sensitizers, non-fullerene acceptors and hole-transport materials, with device partners.'],
    ['03', 'Photoredox chemistry', 'Visible-light routes to C–H functionalisation and C–N bond formation.'],
    ['04', 'Fluorescent probes', 'BODIPY and aza-BODIPY dyes for imaging and turn-on / turn-off sensing.'],
    ['05', 'Sponsored research', 'Industry and academic projects through CSIR-IICT’s collaboration framework.'],
    ['06', 'Research training', 'PhD (via AcSIR), postdoctoral and project positions.']
  ],
  national: [
    'CSIR–National Physical Laboratory, New Delhi',
    'CSIR–National Institute for Interdisciplinary Science and Technology, Thiruvananthapuram',
    'CSIR–Central Mechanical Engineering Research Institute, Durgapur',
    'Bhabha Atomic Research Centre, Mumbai',
    'Defence Laboratory, Jodhpur',
    'Indian Institute of Technology Kanpur',
    'Indian Institute of Technology Mandi',
    'Indian Institute of Technology Roorkee',
    'LNM Institute of Information Technology, Jaipur',
    'SRM University-AP, Amaravati',
    'Pandit Deendayal Energy University, Gandhinagar',
    'Maulana Azad National Institute of Technology, Bhopal',
    'University of Allahabad, Prayagraj',
    'Jai Narain Vyas University, Jodhpur'
  ],
  international: [
    'National Institute for Materials Science (NIMS), Japan',
    'Osaka University, Japan',
    'Kyoto University, Japan',
    'Kyushu Institute of Technology, Japan',
    'Nagoya Institute of Technology, Japan',
    'King Saud University, Saudi Arabia',
    'Institute of Physical Chemistry, Polish Academy of Sciences, Poland',
    'University of Patras, Greece',
    'University of Crete, Greece',
    'Florida Institute of Technology, USA',
    'Khalifa University, UAE',
    'Necmettin Erbakan University, Türkiye',
    'National University of Malaysia (UKM), Malaysia'
  ],
  industry: [
    'Tokyo Chemical Industry (TCI), Japan'
  ]
};
