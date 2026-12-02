// Generated from content/puzzles/why-atoms-bond.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "why-atoms-bond",
  "title": "Why atoms bond",
  "category": "chemistry",
  "tags": [
    "chemistry",
    "bonding",
    "molecules",
    "polarity"
  ],
  "info": {
    "text": "Bonding begins with valence electrons, but the resulting structures operate at several scales: bonds join atoms, geometry shapes molecules, and attractions between particles influence bulk properties.",
    "citations": [
      {
        "title": "Molecular Structure and Polarity",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
      },
      {
        "title": "Chemical Formulas",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas"
      },
      {
        "title": "Ionic Bonding",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
      },
      {
        "title": "Covalent Bonding",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
      },
      {
        "title": "Intermolecular Forces",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
      }
    ]
  },
  "clusters": [
    {
      "id": "ionic-compounds",
      "name": "Ionic compounds",
      "color": "teal",
      "fact": "Oppositely charged ions attract throughout an extended crystal lattice; a formula unit gives the simplest whole-number ratio of ions rather than naming an isolated molecule.",
      "terms": [
        "cation",
        "anion",
        "crystal lattice",
        "formula unit"
      ],
      "seeds": [
        "cation",
        "anion"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Ionic bonding"
          }
        ]
      }
    },
    {
      "id": "covalent-molecules",
      "name": "Covalent molecules",
      "color": "blue",
      "fact": "Covalent bonds concentrate shared electron pairs between atoms. Single and multiple bonds connect atoms within molecules, relationships a structural formula can display.",
      "terms": [
        "shared electron pair",
        "molecule",
        "single bond",
        "multiple bond",
        "structural formula"
      ],
      "seeds": [
        "shared electron pair",
        "molecule"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Covalent bond"
          }
        ]
      }
    },
    {
      "id": "shape-and-bond-polarity",
      "name": "Shape and bond polarity",
      "color": "amber",
      "fact": "Electronegativity affects how unevenly a bond shares electrons, while lone pairs and bonding regions determine molecular geometry and characteristic bond angles.",
      "terms": [
        "electronegativity",
        "molecular geometry",
        "lone pair",
        "bond angle"
      ],
      "seeds": [
        "electronegativity",
        "molecular geometry"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Molecular geometry"
          }
        ]
      }
    },
    {
      "id": "between-molecules",
      "name": "Between molecules",
      "color": "magenta",
      "fact": "Hydrogen bonding, dipole-dipole attraction, and London dispersion act between particles and strongly influence solubility, condensation, and boiling point.",
      "terms": [
        "hydrogen bond",
        "dipole-dipole attraction",
        "London dispersion",
        "boiling point",
        "solubility"
      ],
      "seeds": [
        "hydrogen bond",
        "boiling point"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Intermolecular force"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "valence-electron",
      "term": "valence electron",
      "clusters": [
        0,
        1
      ],
      "fact": "Ionic and covalent bonding are both consequences of interactions involving atoms' outermost, or valence, electrons.",
      "info": {
        "links": [
          {
            "href": "wiki:Valence electron"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "cation",
        "shared electron pair"
      ]
    },
    {
      "id": "polar-covalent-bond",
      "term": "polar covalent bond",
      "clusters": [
        1,
        2
      ],
      "fact": "A polar covalent bond remains a shared-electron bond, but electronegativity makes that sharing unequal and creates a bond dipole.",
      "info": {
        "links": [
          {
            "href": "wiki:Chemical polarity"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "shared electron pair",
        "electronegativity"
      ]
    },
    {
      "id": "molecular-polarity",
      "term": "molecular polarity",
      "clusters": [
        2,
        3
      ],
      "fact": "Molecular polarity depends on both bond dipoles and their three-dimensional arrangement, then influences the attractions between molecules.",
      "info": {
        "links": [
          {
            "href": "wiki:Chemical polarity"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "molecular geometry",
        "hydrogen bond"
      ]
    }
  ],
  "lenses": [
    {
      "id": "within-a-substance",
      "prompt": "Which concepts describe how atoms are joined or arranged within a substance rather than attractions between separate molecules?",
      "explanation": "Ionic lattices, covalent electron pairs, bond multiplicity, and molecular geometry describe internal structure. A polar covalent bond is still a bond within a molecule, even though it separates charge unevenly.",
      "targets": [
        "crystal lattice",
        "shared electron pair",
        "multiple bond",
        "molecular geometry",
        "polar covalent bond"
      ]
    },
    {
      "id": "uneven-charge",
      "prompt": "Which concepts express full or partial separation of electrical charge?",
      "explanation": "Cations and anions carry whole-number charges. Electronegativity differences can produce partial charges in a polar bond, and molecular geometry determines whether those bond dipoles combine into molecular polarity.",
      "targets": [
        "cation",
        "anion",
        "electronegativity",
        "polar covalent bond",
        "molecular polarity"
      ]
    },
    {
      "id": "from-structure-to-properties",
      "prompt": "Which concepts connect microscopic arrangement or attraction to observable material properties?",
      "explanation": "Molecular shape affects how particles orient toward one another. Hydrogen bonding, dipole-dipole attraction, and dispersion forces are the three intermolecular attractions that, together, influence how much energy is needed to separate particles -- observable as boiling point and solubility.",
      "targets": [
        "molecular geometry",
        "hydrogen bond",
        "dipole-dipole attraction",
        "London dispersion",
        "boiling point",
        "solubility"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Place bonding between atomic structure and full chemical equations."
    },
    "entries": [
      {
        "id": "building-atoms-and-ions",
        "reason": "Review the electrons and ions from which bonding starts."
      },
      {
        "id": "reading-chemical-reactions",
        "reason": "See how bonded substances are represented as reactants and products."
      },
      {
        "id": "energy-rate-and-equilibrium",
        "reason": "Connect bond rearrangement with energy change and reaction behavior."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "From electron arrangements to the properties of matter",
    "summary": "Distinguish ionic lattices, covalent molecules, and the attractions between separate particles.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A crystal of sodium chloride and a drop of water both hold together because of electric interactions. Their structure depends on where the electrons are and what particles are attracting one another.\n\nIn an **ionic compound**, positively charged **cations** and negatively charged **anions** attract across an extended **crystal lattice**. NaCl is a **formula unit**. It gives the ratio of sodium ions to chloride ions, one to one. The repeating lattice contains many ions. The formula expresses their proportion rather than the size of a discrete particle.\n\nA **covalent bond** involves a shared pair of valence electrons. In a molecule, one shared pair makes a **single bond**, and additional pairs make **multiple bonds**. A **structural formula** shows which atoms are connected. Some covalent substances form extended networks, so the presence of covalent bonds alone does not imply separate molecules.\n\nIn a **polar covalent bond**, the atom with higher **electronegativity** draws more of the shared electron density toward itself. This produces partial charges. A molecule’s shape then determines whether the individual polarities combine or cancel. In water, bonding regions and **lone pairs** around oxygen give a bent arrangement. The two O–H bond dipoles combine into a molecular dipole. In linear carbon dioxide, the two C=O bond dipoles cancel.\n\nMolecules also attract one another. **London dispersion**, **dipole–dipole attraction**, and **hydrogen bonding** help explain boiling points and which substances dissolve in a given solvent. When water boils, molecules separate from their neighbors and enter the gas. The covalent O–H bonds within the molecules remain intact."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.2 Sol)",
        "reasoning": "high"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "why-atoms-bond",
      "puzzleRevision": "fnv1a32:e5962a92",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cation": {
          "x": 583.01,
          "y": 497.27,
          "pinned": false
        },
        "term:anion": {
          "x": 612.82,
          "y": 420.2,
          "pinned": false
        },
        "term:crystal lattice": {
          "x": 697.06,
          "y": 492.47,
          "pinned": false
        },
        "term:formula unit": {
          "x": 614.78,
          "y": 597,
          "pinned": false
        },
        "term:shared electron pair": {
          "x": 310.39,
          "y": 454.44,
          "pinned": false
        },
        "term:molecule": {
          "x": 370.24,
          "y": 576.79,
          "pinned": false
        },
        "term:single bond": {
          "x": 174.2,
          "y": 506.1,
          "pinned": false
        },
        "term:multiple bond": {
          "x": 257.91,
          "y": 597,
          "pinned": false
        },
        "term:structural formula": {
          "x": 167.35,
          "y": 366.93,
          "pinned": false
        },
        "term:electronegativity": {
          "x": 166.3,
          "y": 208.68,
          "pinned": false
        },
        "term:molecular geometry": {
          "x": 297.03,
          "y": 119.51,
          "pinned": false
        },
        "term:lone pair": {
          "x": 170.36,
          "y": 78.83,
          "pinned": false
        },
        "term:bond angle": {
          "x": 69.6,
          "y": 117.3,
          "pinned": false
        },
        "term:hydrogen bond": {
          "x": 583.25,
          "y": 230.03,
          "pinned": false
        },
        "term:dipole-dipole attraction": {
          "x": 730.8,
          "y": 157.21,
          "pinned": false
        },
        "term:London dispersion": {
          "x": 686.13,
          "y": 328.62,
          "pinned": false
        },
        "term:boiling point": {
          "x": 576.41,
          "y": 100.32,
          "pinned": false
        },
        "term:solubility": {
          "x": 552.51,
          "y": 346.48,
          "pinned": false
        },
        "term:valence electron": {
          "x": 465.72,
          "y": 498.3,
          "pinned": false
        },
        "term:polar covalent bond": {
          "x": 309.25,
          "y": 283.6,
          "pinned": false
        },
        "term:molecular polarity": {
          "x": 449.64,
          "y": 172.04,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3306.44,
        "score": 3306.4410268307815
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:43:28.228Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "why-atoms-bond",
      "puzzleRevision": "fnv1a32:e5962a92",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 238.33,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 229.12,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 566.88,
          "pinned": false
        },
        "cluster:3": {
          "x": 811.67,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:valence electron": {
          "x": 308.12,
          "y": 240.02,
          "pinned": false
        },
        "term:polar covalent bond": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:molecular polarity": {
          "x": 764.5,
          "y": 578.61,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "cation",
          "anion",
          "crystal lattice",
          "formula unit"
        ],
        "cluster:1": [
          "shared electron pair",
          "molecule",
          "single bond",
          "multiple bond",
          "structural formula"
        ],
        "cluster:2": [
          "electronegativity",
          "molecular geometry",
          "lone pair",
          "bond angle"
        ],
        "cluster:3": [
          "hydrogen bond",
          "dipole-dipole attraction",
          "London dispersion",
          "boiling point",
          "solubility"
        ]
      },
      "metrics": {
        "hardOverlaps": 0,
        "circleOverlaps": 0,
        "headingOverlaps": 0,
        "bridgeCircleOverlaps": 0,
        "bridgeHeadingOverlaps": 0,
        "bridgeBridgeOverlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "lineHeadingIntersections": 0,
        "lineCircleIntersections": 0,
        "totalLength": 344.5361570034441
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:43:30.730Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "why-atoms-bond",
      "puzzleRevision": "fnv1a32:e5962a92",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cation": {
          "x": 715.06,
          "y": 22
        },
        "term:anion": {
          "x": 402.95,
          "y": 79.44
        },
        "term:crystal lattice": {
          "x": 476.72,
          "y": 172.15
        },
        "term:formula unit": {
          "x": 492.97,
          "y": 22
        },
        "term:shared electron pair": {
          "x": 760.2,
          "y": 160.79
        },
        "term:molecule": {
          "x": 903.82,
          "y": 342.34
        },
        "term:single bond": {
          "x": 730.11,
          "y": 515.56
        },
        "term:multiple bond": {
          "x": 899.05,
          "y": 224.3
        },
        "term:structural formula": {
          "x": 869.46,
          "y": 471.04
        },
        "term:electronegativity": {
          "x": 612.78,
          "y": 598
        },
        "term:molecular geometry": {
          "x": 469.18,
          "y": 328.38
        },
        "term:lone pair": {
          "x": 491.98,
          "y": 598
        },
        "term:bond angle": {
          "x": 385.65,
          "y": 598
        },
        "term:hydrogen bond": {
          "x": 73.78,
          "y": 455.23
        },
        "term:dipole-dipole attraction": {
          "x": 95.6,
          "y": 230.78
        },
        "term:London dispersion": {
          "x": 319.61,
          "y": 262.08
        },
        "term:boiling point": {
          "x": 60.95,
          "y": 401.27
        },
        "term:solubility": {
          "x": 234.42,
          "y": 150.1
        },
        "term:valence electron": {
          "x": 619.45,
          "y": 253.67
        },
        "term:polar covalent bond": {
          "x": 617.16,
          "y": 419.44
        },
        "term:molecular polarity": {
          "x": 270.77,
          "y": 527.09
        },
        "cluster:0": {
          "x": 606.51,
          "y": 98.61
        },
        "cluster:1": {
          "x": 765.4,
          "y": 336.73
        },
        "cluster:2": {
          "x": 454.82,
          "y": 511.79
        },
        "cluster:3": {
          "x": 205.65,
          "y": 373.77
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:43:33.109Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:43:25.399Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
