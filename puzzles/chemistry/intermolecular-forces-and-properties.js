// Generated from content/puzzles/intermolecular-forces-and-properties.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "intermolecular-forces-and-properties",
  "title": "Intermolecular forces and physical properties",
  "category": "chemistry",
  "tags": [
    "chemistry",
    "intermolecular forces",
    "molecular polarity",
    "liquid properties"
  ],
  "info": {
    "text": "Molecular structure determines which attractions act between particles, and the strength of those attractions helps explain boiling point, vapor pressure, viscosity, and surface tension.",
    "links": [
      {
        "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
      }
    ],
    "citations": [
      {
        "title": "Intermolecular Forces",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
      },
      {
        "title": "Properties of Liquids",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids"
      },
      {
        "title": "Phase Transitions",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions"
      },
      {
        "title": "Definition of the Hydrogen Bond (IUPAC Recommendations 2011)",
        "author": "Arunan, E., et al.",
        "publisher": "Pure and Applied Chemistry",
        "year": "2011",
        "pages": "1637–1641",
        "url": "https://publications.iupac.org/pac/83/8/1637/index.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-temporary-dipoles",
      "name": "Temporary dipoles",
      "color": "teal",
      "fact": "Momentary asymmetry in an electron cloud creates a temporary dipole that can distort a neighboring cloud; larger, more easily distorted clouds are more polarizable.",
      "terms": [
        "electron cloud",
        "temporary dipole",
        "induced dipole",
        "polarizability",
        "molecular size"
      ],
      "seeds": [
        "electron cloud",
        "temporary dipole"
      ],
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
          }
        ]
      }
    },
    {
      "id": "cluster-permanent-dipoles",
      "name": "Permanent molecular dipoles",
      "color": "blue",
      "fact": "Electronegativity creates polar bonds with partial charges, but molecular geometry determines whether the bond dipoles cancel or combine into a polar molecule.",
      "terms": [
        "polar molecule",
        "electronegativity",
        "bond dipole",
        "partial charge",
        "molecular geometry"
      ],
      "seeds": [
        "polar molecule",
        "electronegativity"
      ],
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
          }
        ]
      }
    },
    {
      "id": "cluster-hydrogen-bonding-requirements",
      "name": "Hydrogen-bonding requirements",
      "color": "amber",
      "fact": "Common hydrogen-bond donors contain an O–H, N–H, or H–F bond. An acceptor is an electron-rich site, often an atom with a lone pair that attracts the partially positive hydrogen.",
      "terms": [
        "hydrogen-bond donor",
        "hydrogen-bond acceptor",
        "O–H bond",
        "N–H bond",
        "lone pair"
      ],
      "seeds": [
        "hydrogen-bond donor",
        "hydrogen-bond acceptor"
      ],
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
          }
        ]
      }
    },
    {
      "id": "cluster-bulk-liquid-properties",
      "name": "Bulk liquid properties",
      "color": "magenta",
      "fact": "Stronger attractions between particles generally raise boiling point, viscosity, and surface tension while lowering equilibrium vapor pressure at a given temperature.",
      "terms": [
        "boiling point",
        "vapor pressure",
        "viscosity",
        "surface tension"
      ],
      "seeds": [
        "boiling point",
        "vapor pressure"
      ],
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-london-dispersion-force",
      "term": "London dispersion force",
      "clusters": [
        0,
        3
      ],
      "fact": "Temporary and induced dipoles produce London dispersion forces; greater polarizability strengthens them and can raise boiling point and lower vapor pressure.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "polarizability",
        "boiling point"
      ]
    },
    {
      "id": "bridge-dipole-dipole-attraction",
      "term": "dipole–dipole attraction",
      "clusters": [
        1,
        3
      ],
      "fact": "Opposite partial charges on neighboring polar molecules attract; compared with similarly sized nonpolar molecules, this attraction can increase boiling point.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "partial charge",
        "boiling point"
      ]
    },
    {
      "id": "bridge-hydrogen-bond",
      "term": "hydrogen bond",
      "clusters": [
        2,
        3
      ],
      "fact": "A hydrogen bond is a directional attraction between a donor’s bound hydrogen and an acceptor. Networks of hydrogen bonds help explain properties such as water’s high surface tension and boiling point.",
      "info": {
        "links": [
          {
            "href": "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "hydrogen-bond donor",
        "surface tension"
      ]
    }
  ],
  "lenses": [
    {
      "id": "charge-separation",
      "prompt": "Which concepts directly describe a separation of electric charge within a particle or molecule?",
      "explanation": "Temporary dipoles and induced dipoles are fleeting charge separations. Bond dipoles and partial charges arise from unequal electron sharing, and a polar molecule has a net molecular dipole.",
      "targets": [
        "temporary dipole",
        "induced dipole",
        "bond dipole",
        "partial charge",
        "polar molecule"
      ]
    },
    {
      "id": "intermolecular-attractions",
      "prompt": "Which terms name an attraction between separate particles rather than a cause or a bulk effect?",
      "explanation": "London dispersion forces, dipole–dipole attractions, and hydrogen bonds are intermolecular attractions. The surrounding cluster terms describe what produces them or what they help explain.",
      "targets": [
        "London dispersion force",
        "dipole–dipole attraction",
        "hydrogen bond"
      ]
    },
    {
      "id": "properties-that-rise",
      "prompt": "At a fixed pressure and comparable conditions, which listed bulk properties generally increase as intermolecular attractions strengthen?",
      "explanation": "Stronger attractions generally raise boiling point, viscosity, and surface tension. Vapor pressure moves in the opposite direction at a fixed temperature.",
      "targets": [
        "boiling point",
        "viscosity",
        "surface tension"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect these intermolecular attractions to the intramolecular bonds and molecular shapes that make them possible."
    },
    "entries": [
      {
        "id": "why-atoms-bond",
        "reason": "Review the bonds and electronegativity differences that create molecular polarity."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How attractions give a liquid its properties",
    "summary": "Connect temporary dipoles, permanent polarity, and hydrogen bonding to the behavior of liquids.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Water forms droplets and flows differently from syrup. To explain properties like these, look at what happens between neighboring molecules. Their attractions depend on how charge is distributed and how readily that distribution can change.\n\nAn **electron cloud** can become uneven for a moment, giving it a **temporary dipole**. This uneven charge can distort a neighboring cloud, creating an **induced dipole**. Their attraction is called a **London dispersion force**. All atoms and molecules experience dispersion. **Polarizability** is how easily a cloud distorts. Larger electron clouds are often more polarizable, although molecular shape can also affect how strongly molecules attract.\n\nSome molecules have a **permanent dipole**. When bonded atoms attract electrons unequally, the resulting **bond dipole** has a partially negative end and a partially positive end. **Molecular geometry** determines whether these effects cancel. The two bond dipoles in straight carbon dioxide cancel, while those in bent water do not. Neighboring polar molecules can attract through their opposite partial charges.\n\nA **hydrogen bond** is a directional attraction involving a hydrogen attached to a donor atom and an acceptor, often an atom with a lone pair. In familiar examples, the donor contains an O–H, N–H, or H–F bond. Water can make hydrogen bonds through its O–H bonds and accept them through lone pairs on oxygen.\n\nIn otherwise comparable liquids, stronger attractions generally make molecules harder to separate. They tend to lower **vapor pressure** at a fixed temperature and raise the **boiling point** at a fixed external pressure. They also influence **viscosity**, resistance to flow, and **surface tension**, the resistance of a liquid surface to being stretched."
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
      "puzzleId": "intermolecular-forces-and-properties",
      "puzzleRevision": "fnv1a32:8d148f7d",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:electron cloud": {
          "x": 270.74,
          "y": 460.26,
          "pinned": false
        },
        "term:temporary dipole": {
          "x": 285.52,
          "y": 318.54,
          "pinned": false
        },
        "term:induced dipole": {
          "x": 147.81,
          "y": 518.89,
          "pinned": false
        },
        "term:polarizability": {
          "x": 260.61,
          "y": 596.08,
          "pinned": false
        },
        "term:molecular size": {
          "x": 158.5,
          "y": 383.11,
          "pinned": false
        },
        "term:polar molecule": {
          "x": 682.25,
          "y": 147.9,
          "pinned": false
        },
        "term:electronegativity": {
          "x": 818.11,
          "y": 95.38,
          "pinned": false
        },
        "term:bond dipole": {
          "x": 702.84,
          "y": 23,
          "pinned": false
        },
        "term:partial charge": {
          "x": 642.94,
          "y": 278.28,
          "pinned": false
        },
        "term:molecular geometry": {
          "x": 789.52,
          "y": 251.01,
          "pinned": false
        },
        "term:hydrogen-bond donor": {
          "x": 506.61,
          "y": 155.91,
          "pinned": false
        },
        "term:hydrogen-bond acceptor": {
          "x": 329.83,
          "y": 144.15,
          "pinned": false
        },
        "term:O–H bond": {
          "x": 602.36,
          "y": 62.03,
          "pinned": false
        },
        "term:N–H bond": {
          "x": 512.06,
          "y": 23,
          "pinned": false
        },
        "term:lone pair": {
          "x": 410.51,
          "y": 23,
          "pinned": false
        },
        "term:boiling point": {
          "x": 577.88,
          "y": 483.01,
          "pinned": false
        },
        "term:vapor pressure": {
          "x": 670.92,
          "y": 578.13,
          "pinned": false
        },
        "term:viscosity": {
          "x": 552.04,
          "y": 597,
          "pinned": false
        },
        "term:surface tension": {
          "x": 527.6,
          "y": 356.46,
          "pinned": false
        },
        "term:London dispersion force": {
          "x": 415.05,
          "y": 539.3,
          "pinned": false
        },
        "term:dipole–dipole attraction": {
          "x": 730.43,
          "y": 421.35,
          "pinned": false
        },
        "term:hydrogen bond": {
          "x": 418.06,
          "y": 275.51,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3655.17,
        "score": 3655.169630887848
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:38:56.020Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "intermolecular-forces-and-properties",
      "puzzleRevision": "fnv1a32:8d148f7d",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 799.67,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 560.01,
          "pinned": false
        },
        "cluster:2": {
          "x": 250.33,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 235.99,
          "pinned": false
        }
      },
      "bridges": {
        "term:London dispersion force": {
          "x": 758.5,
          "y": 220.83,
          "pinned": false
        },
        "term:dipole–dipole attraction": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:hydrogen bond": {
          "x": 291.5,
          "y": 220.83,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "electron cloud",
          "temporary dipole",
          "induced dipole",
          "polarizability",
          "molecular size"
        ],
        "cluster:1": [
          "polar molecule",
          "electronegativity",
          "bond dipole",
          "partial charge",
          "molecular geometry"
        ],
        "cluster:2": [
          "hydrogen-bond donor",
          "hydrogen-bond acceptor",
          "O–H bond",
          "N–H bond",
          "lone pair"
        ],
        "cluster:3": [
          "boiling point",
          "vapor pressure",
          "viscosity",
          "surface tension"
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
        "totalLength": 371.7754433934458
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:38:58.459Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "intermolecular-forces-and-properties",
      "puzzleRevision": "fnv1a32:8d148f7d",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:electron cloud": {
          "x": 853.99,
          "y": 304.94
        },
        "term:temporary dipole": {
          "x": 889.6,
          "y": 445.9
        },
        "term:induced dipole": {
          "x": 823.49,
          "y": 572.22
        },
        "term:polarizability": {
          "x": 715.95,
          "y": 282.24
        },
        "term:molecular size": {
          "x": 612.16,
          "y": 482.35
        },
        "term:polar molecule": {
          "x": 686.14,
          "y": 598
        },
        "term:electronegativity": {
          "x": 534.92,
          "y": 598
        },
        "term:bond dipole": {
          "x": 395.7,
          "y": 598
        },
        "term:partial charge": {
          "x": 591.22,
          "y": 343.53
        },
        "term:molecular geometry": {
          "x": 253.3,
          "y": 598
        },
        "term:hydrogen-bond donor": {
          "x": 152.1,
          "y": 142.2
        },
        "term:hydrogen-bond acceptor": {
          "x": 111.6,
          "y": 492.66
        },
        "term:O–H bond": {
          "x": 45.2,
          "y": 366.66
        },
        "term:N–H bond": {
          "x": 82.89,
          "y": 275.57
        },
        "term:lone pair": {
          "x": 48.35,
          "y": 191.9
        },
        "term:boiling point": {
          "x": 623.89,
          "y": 182.71
        },
        "term:vapor pressure": {
          "x": 373.45,
          "y": 22
        },
        "term:viscosity": {
          "x": 680.37,
          "y": 22
        },
        "term:surface tension": {
          "x": 310.2,
          "y": 145.29
        },
        "term:London dispersion force": {
          "x": 783.93,
          "y": 128.39
        },
        "term:dipole–dipole attraction": {
          "x": 462.67,
          "y": 230.79
        },
        "term:hydrogen bond": {
          "x": 237.42,
          "y": 22
        },
        "cluster:0": {
          "x": 748.73,
          "y": 425.61
        },
        "cluster:1": {
          "x": 438.18,
          "y": 442.26
        },
        "cluster:2": {
          "x": 242.84,
          "y": 323.92
        },
        "cluster:3": {
          "x": 534.38,
          "y": 47.56
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:39:00.736Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:38:53.285Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
