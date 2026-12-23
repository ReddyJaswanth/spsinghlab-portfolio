/**
 * Scientifically structured 3D molecular coordinates (in Angstroms)
 * for SPS Labs' 5 signature research materials.
 * Atoms: [element, x, y, z, optionalRoleLabel]
 * Bonds: [atomIndexA, atomIndexB, bondOrder (1 | 1.5 | 2)]
 */

function buildNanohoop() {
  const atoms = [];
  const bonds = [];
  const rings = [];
  const N = 8; // [8]Cycloparaphenylene
  const R = 5.45;
  const bondCC = 1.39;
  const orthoDx = bondCC * 0.866;
  const orthoDy = bondCC * 0.5;

  const ringCenters = [];
  for (let i = 0; i < N; i++) {
    const theta = (i / N) * Math.PI * 2;
    const tilt = (i % 2 === 0 ? 1 : -1) * 0.46; // alternating phenylene twist ~26°
    const cx = R * Math.cos(theta);
    const cz = R * Math.sin(theta);

    // Local tangent vector along hoop & radial outward vector
    const tx = -Math.sin(theta);
    const tz = Math.cos(theta);
    const rx = Math.cos(theta);
    const rz = Math.sin(theta);

    const localPts = [
      [-bondCC, 0],          // 0: para-left (links to prev)
      [-orthoDy, orthoDx],   // 1: ortho-up-left
      [orthoDy, orthoDx],    // 2: ortho-up-right
      [bondCC, 0],           // 3: para-right (links to next)
      [orthoDy, -orthoDx],   // 4: ortho-down-right
      [-orthoDy, -orthoDx]   // 5: ortho-down-left
    ];

    const baseIdx = atoms.length;
    for (const [u, v] of localPts) {
      const y = v * Math.cos(tilt);
      const radialShift = v * Math.sin(tilt);
      const x = cx + u * tx + radialShift * rx;
      const z = cz + u * tz + radialShift * rz;
      atoms.push(['C', +x.toFixed(3), +y.toFixed(3), +z.toFixed(3), 'π-Phenylene']);
    }
    ringCenters.push([baseIdx, baseIdx + 1, baseIdx + 2, baseIdx + 3, baseIdx + 4, baseIdx + 5]);

    for (let k = 0; k < 6; k++) {
      bonds.push([baseIdx + k, baseIdx + ((k + 1) % 6), 1.5]);
    }
    if (i > 0) {
      bonds.push([baseIdx - 3, baseIdx, 1]); // para C-C bridge to previous ring
    }
  }
  // Close the macrocycle
  bonds.push([(N - 1) * 6 + 3, 0, 1]);
  rings.push(...ringCenters);

  return {
    id: 'nanohoop',
    name: '[8]Cycloparaphenylene',
    subtitle: 'Radial π-Conjugated Nanohoop',
    formula: 'C₄₈H₃₂',
    themeSlug: 'nanohoops',
    badge: 'HOMO–LUMO Radial Ring',
    atoms,
    bonds,
    rings
  };
}

export const MOLECULES = {
  bodipy: {
    id: 'bodipy',
    name: 'BODIPY Fluorophore',
    subtitle: '4,4-Difluoro-4-bora-3a,4a-diaza-s-indacene',
    formula: 'C₁₅H₁₁BF₂N₂',
    themeSlug: 'dyes-and-sensors',
    badge: 'λ_em 512 nm · TCI Licensed',
    atoms: [
      // Boron & Fluorines (0..2)
      ['B', 0.00, 1.48, 0.00, 'Boron Chelate Center'],
      ['F', 0.00, 2.34, 1.12, 'Axial Fluorine'],
      ['F', 0.00, 2.34, -1.12, 'Axial Fluorine'],
      // Nitrogens (3..4)
      ['N', -1.28, 0.62, 0.00, 'Pyrrole Nitrogen'],
      ['N', 1.28, 0.62, 0.00, 'Imine Nitrogen'],
      // Left pyrrole (5..8)
      ['C', -2.52, 1.22, 0.00, 'α-Pyrrole'],
      ['C', -3.44, 0.14, 0.00, 'β-Pyrrole'],
      ['C', -2.74, -1.10, 0.00, 'β-Pyrrole'],
      ['C', -1.36, -0.80, 0.00, 'α-Bridge'],
      // Right pyrrole (9..12)
      ['C', 2.52, 1.22, 0.00, 'α-Pyrrole'],
      ['C', 3.44, 0.14, 0.00, 'β-Pyrrole'],
      ['C', 2.74, -1.10, 0.00, 'β-Pyrrole'],
      ['C', 1.36, -0.80, 0.00, 'α-Bridge'],
      // Meso Carbon (13)
      ['C', 0.00, -1.48, 0.00, 'Meso-Methine Bridge'],
      // Orthogonal Meso-Phenyl Ring tilted ~68° in Z (14..19)
      ['C', 0.00, -2.96, 0.00, 'Meso-Aryl ipso'],
      ['C', -0.48, -3.66, 1.12, 'Meso-Phenyl'],
      ['C', -0.48, -5.06, 1.12, 'Meso-Phenyl'],
      ['C', 0.00, -5.76, 0.00, 'Meso-Phenyl para'],
      ['C', 0.48, -5.06, -1.12, 'Meso-Phenyl'],
      ['C', 0.48, -3.66, -1.12, 'Meso-Phenyl']
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1],
      [3, 5, 1.5], [5, 6, 1.5], [6, 7, 1.5], [7, 8, 1.5], [8, 3, 1.5],
      [4, 9, 1.5], [9, 10, 1.5], [10, 11, 1.5], [11, 12, 1.5], [12, 4, 1.5],
      [8, 13, 1.5], [12, 13, 1.5],
      [13, 14, 1],
      [14, 15, 1.5], [15, 16, 1.5], [16, 17, 1.5], [17, 18, 1.5], [18, 19, 1.5], [19, 14, 1.5]
    ],
    rings: [
      [3, 5, 6, 7, 8],
      [4, 9, 10, 11, 12],
      [0, 3, 8, 13, 12, 4],
      [14, 15, 16, 17, 18, 19]
    ]
  },

  'dpa-sensitizer': {
    id: 'dpa-sensitizer',
    name: 'D–π–A Arylamine Sensitizer',
    subtitle: 'Triphenylamine–Thiophene–Cyanoacrylate Dye',
    formula: 'C₂₆H₁₈N₂O₂S',
    themeSlug: 'organic-solar-cells',
    badge: '34% Indoor DSSC PCE',
    atoms: [
      // Propeller Triphenylamine Donor Nitrogen (0)
      ['N', -3.60, 0.00, 0.00, 'Triarylamine Donor N'],
      // Blade 1 -> towards Thiophene (1..6)
      ['C', -2.18, 0.00, 0.00, 'Donor Phenyl'],
      ['C', -1.46, 1.18, 0.56, 'Donor Phenyl'],
      ['C', -0.08, 1.18, 0.56, 'Donor Phenyl'],
      ['C', 0.64, 0.00, 0.00, 'Donor-π Junction'],
      ['C', -0.08, -1.18, -0.56, 'Donor Phenyl'],
      ['C', -1.46, -1.18, -0.56, 'Donor Phenyl'],
      // Blade 2 (upper-left propeller, 7..12)
      ['C', -4.34, 1.22, -0.34, 'Donor Arm'],
      ['C', -3.96, 2.38, 0.36, 'Donor Arm'],
      ['C', -4.68, 3.56, 0.02, 'Donor Arm'],
      ['C', -5.78, 3.58, -0.84, 'Donor Arm'],
      ['C', -6.16, 2.42, -1.54, 'Donor Arm'],
      ['C', -5.44, 1.24, -1.28, 'Donor Arm'],
      // Blade 3 (lower-left propeller, 13..18)
      ['C', -4.34, -1.22, 0.34, 'Donor Arm'],
      ['C', -5.44, -1.24, 1.28, 'Donor Arm'],
      ['C', -6.16, -2.42, 1.54, 'Donor Arm'],
      ['C', -5.78, -3.58, 0.84, 'Donor Arm'],
      ['C', -4.68, -3.56, -0.02, 'Donor Arm'],
      ['C', -3.96, -2.38, -0.36, 'Donor Arm'],
      // Thiophene pi-Bridge (19..23)
      ['C', 2.10, 0.00, 0.00, 'Thiophene C2'],
      ['C', 2.88, 1.16, 0.14, 'Thiophene C3'],
      ['C', 4.24, 0.86, 0.10, 'Thiophene C4'],
      ['C', 4.54, -0.48, -0.06, 'Thiophene C5'],
      ['S', 3.04, -1.36, -0.16, 'Thiophene Sulfur'],
      // Cyanoacrylic Acid Acceptor (24..29)
      ['C', 5.88, -0.98, -0.14, 'Vinyl π-Link'],
      ['C', 6.98, -0.16, -0.06, 'Cyanoacrylate α-C'],
      ['C', 6.82, 1.24, 0.12, 'Nitrile Carbon'],
      ['N', 6.70, 2.38, 0.26, 'Cyano Acceptor N'],
      ['C', 8.34, -0.74, -0.16, 'Carboxyl Anchor C'],
      ['O', 8.54, -1.94, -0.32, 'Carbonyl O'],
      ['O', 9.38, 0.12, -0.06, 'TiO₂ Anchor OH']
    ],
    bonds: [
      [0, 1, 1], [1, 2, 1.5], [2, 3, 1.5], [3, 4, 1.5], [4, 5, 1.5], [5, 6, 1.5], [6, 1, 1.5],
      [0, 7, 1], [7, 8, 1.5], [8, 9, 1.5], [9, 10, 1.5], [10, 11, 1.5], [11, 12, 1.5], [12, 7, 1.5],
      [0, 13, 1], [13, 14, 1.5], [14, 15, 1.5], [15, 16, 1.5], [16, 17, 1.5], [17, 18, 1.5], [18, 13, 1.5],
      [4, 19, 1], [19, 20, 1.5], [20, 21, 1.5], [21, 22, 1.5], [22, 23, 1], [23, 19, 1],
      [22, 24, 1], [24, 25, 2], [25, 26, 1], [26, 27, 2], [25, 28, 1], [28, 29, 2], [28, 30, 1]
    ],
    rings: [
      [1, 2, 3, 4, 5, 6],
      [19, 20, 21, 22, 23]
    ]
  },

  'dbc-pyrene': {
    id: 'dbc-pyrene',
    name: 'DBC–Pyrene Hole-Transport Core',
    subtitle: 'Twisted Dibenzo[g,p]chrysene–Pyrene HTM',
    formula: 'C₄₂H₂₄',
    themeSlug: 'perovskite-hole-transport',
    badge: '~25% Perovskite Solar Cell',
    atoms: [
      // Pyrene 4-ring planar core on the left (0..15)
      ['C', -4.8, 0.7, 0.0, 'Pyrene Core'], ['C', -4.8, -0.7, 0.0, 'Pyrene Core'],
      ['C', -3.6, 1.4, 0.0, 'Pyrene Core'], ['C', -3.6, -1.4, 0.0, 'Pyrene Core'],
      ['C', -2.4, 0.7, 0.0, 'Pyrene Core'], ['C', -2.4, -0.7, 0.0, 'Pyrene Core'],
      ['C', -2.4, 2.1, 0.0, 'Pyrene Core'], ['C', -2.4, -2.1, 0.0, 'Pyrene Core'],
      ['C', -1.2, 1.4, 0.0, 'Pyrene Core'], ['C', -1.2, -1.4, 0.0, 'Pyrene Core'],
      ['C', -1.2, 0.0, 0.0, 'Pyrene Bridge'],
      ['C', 0.0, 0.7, 0.0, 'Pyrene-DBC Link'], ['C', 0.0, -0.7, 0.0, 'Pyrene Edge'],
      ['C', -3.6, 2.8, 0.0, 'Pyrene Core'], ['C', -3.6, -2.8, 0.0, 'Pyrene Core'],
      // Twisted DBC / Biphenyl-Phenanthrene wing on right (tilted ~48° in Z, 15..28)
      ['C', 1.45, 0.95, 0.15, 'DBC Core (48° Twist)'],
      ['C', 2.42, 0.02, 0.72, 'DBC Bay Carbon'],
      ['C', 3.78, 0.28, 0.98, 'DBC Core'],
      ['C', 4.16, 1.56, 0.64, 'DBC Core'],
      ['C', 3.22, 2.52, 0.06, 'DBC Core'],
      ['C', 1.86, 2.22, -0.18, 'DBC Core'],
      // Lower fused ring on DBC
      ['C', 2.04, -1.28, 1.06, 'DBC Wing'],
      ['C', 3.02, -2.22, 1.62, 'DBC Wing'],
      ['C', 4.38, -1.96, 1.88, 'DBC Wing'],
      ['C', 4.76, -0.68, 1.54, 'DBC Wing'],
      // Upper wing of DBC
      ['C', 3.62, 3.84, -0.28, 'DBC Outer Ring'],
      ['C', 4.94, 4.12, -0.02, 'DBC Outer Ring'],
      ['C', 5.88, 3.16, 0.56, 'DBC Outer Ring'],
      ['C', 5.50, 1.88, 0.90, 'DBC Outer Ring']
    ],
    bonds: [
      [0, 1, 1.5], [0, 2, 1.5], [1, 3, 1.5], [2, 4, 1.5], [3, 5, 1.5], [4, 5, 1.5],
      [2, 6, 1.5], [6, 8, 1.5], [8, 4, 1.5], [3, 7, 1.5], [7, 9, 1.5], [9, 5, 1.5],
      [4, 10, 1.5], [5, 10, 1.5], [8, 11, 1.5], [10, 11, 1.5], [10, 12, 1.5], [9, 12, 1.5], [11, 12, 1.5],
      [6, 13, 1.5], [13, 2, 1.5], [7, 14, 1.5], [14, 3, 1.5],
      [11, 15, 1],
      [15, 16, 1.5], [16, 17, 1.5], [17, 18, 1.5], [18, 19, 1.5], [19, 20, 1.5], [20, 15, 1.5],
      [16, 21, 1.5], [21, 22, 1.5], [22, 23, 1.5], [23, 24, 1.5], [24, 17, 1.5],
      [19, 25, 1.5], [25, 26, 1.5], [26, 27, 1.5], [27, 28, 1.5], [28, 18, 1.5]
    ],
    rings: [
      [0, 1, 3, 5, 4, 2],
      [4, 5, 10, 11, 8],
      [15, 16, 17, 18, 19, 20],
      [16, 21, 22, 23, 24, 17]
    ]
  },

  nanohoop: buildNanohoop(),

  perovskite: {
    id: 'perovskite',
    name: 'CsPbBr₃ Perovskite Unit Cell',
    subtitle: 'Corner-Sharing [PbBr₆]⁴⁻ Octahedral Lattice',
    formula: 'CsPbBr₃',
    themeSlug: 'photoredox-catalysis',
    badge: 'ABX₃ Optoelectronic Crystal',
    atoms: [
      // Central Pb2+ (0)
      ['Pb', 0.00, 0.00, 0.00, 'Pb²⁺ Octahedral Core'],
      // 6 Octahedral Bromide ligands (1..6)
      ['Br', 2.15, 0.00, 0.00, 'Equatorial Br⁻'],
      ['Br', -2.15, 0.00, 0.00, 'Equatorial Br⁻'],
      ['Br', 0.00, 2.15, 0.00, 'Axial Br⁻'],
      ['Br', 0.00, -2.15, 0.00, 'Axial Br⁻'],
      ['Br', 0.00, 0.00, 2.15, 'Equatorial Br⁻'],
      ['Br', 0.00, 0.00, -2.15, 'Equatorial Br⁻'],
      // 8 A-site Cs+ cations framing the cubic cage (7..14)
      ['Cs', 2.55, 2.55, 2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', -2.55, 2.55, 2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', 2.55, -2.55, 2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', -2.55, -2.55, 2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', 2.55, 2.55, -2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', -2.55, 2.55, -2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', 2.55, -2.55, -2.55, 'Cs⁺ A-Site Cation'],
      ['Cs', -2.55, -2.55, -2.55, 'Cs⁺ A-Site Cation']
    ],
    bonds: [
      [0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1],
      // Octahedral edges (rendered subtle)
      [1, 3, 0.5], [1, 4, 0.5], [1, 5, 0.5], [1, 6, 0.5],
      [2, 3, 0.5], [2, 4, 0.5], [2, 5, 0.5], [2, 6, 0.5],
      [3, 5, 0.5], [3, 6, 0.5], [4, 5, 0.5], [4, 6, 0.5],
      // Cubic Cs cage frame
      [7, 8, 0.3], [9, 10, 0.3], [7, 9, 0.3], [8, 10, 0.3],
      [11, 12, 0.3], [13, 14, 0.3], [11, 13, 0.3], [12, 14, 0.3],
      [7, 11, 0.3], [8, 12, 0.3], [9, 13, 0.3], [10, 14, 0.3]
    ],
    rings: [[1, 5, 2, 6], [1, 3, 2, 4]]
  }
};
