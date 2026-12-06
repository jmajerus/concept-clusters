// Generated from content/puzzles/building-atoms-and-ions.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "building-atoms-and-ions",
  "title": "Building atoms and ions",
  "category": "chemistry",
  "tags": [
    "chemistry",
    "atoms",
    "elements",
    "ions",
    "periodic table"
  ],
  "info": {
    "text": "Atomic structure separates three questions that are often blurred together: what fixes an element's identity, what contributes most of its mass, and what gives an atom a net charge.",
    "citations": [
      {
        "title": "Atomic Structure and Symbolism",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
      },
      {
        "title": "Electronic Structure of Atoms (Electron Configurations)",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
      }
    ]
  },
  "clusters": [
    {
      "id": "inside-the-nucleus",
      "name": "Inside the nucleus",
      "color": "teal",
      "fact": "A tiny nucleus contains positively charged protons and, in most atoms, uncharged neutrons. The nucleus accounts for nearly all of an atom’s mass, and its charge is set by the number of protons.",
      "terms": [
        "proton",
        "neutron",
        "mass number",
        "nuclear charge"
      ],
      "seeds": [
        "proton",
        "neutron"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Atomic nucleus"
          }
        ]
      }
    },
    {
      "id": "arranging-electrons",
      "name": "Arranging electrons",
      "color": "blue",
      "fact": "Electron configuration describes how negatively charged electrons occupy shells around the nucleus, with the outermost valence electrons most directly involved in bonding.",
      "terms": [
        "electron",
        "electron shell",
        "valence electron",
        "electron configuration"
      ],
      "seeds": [
        "electron",
        "valence electron"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Electron configuration"
          }
        ]
      }
    },
    {
      "id": "identifying-an-element",
      "name": "Identifying an element",
      "color": "amber",
      "fact": "Atomic number counts protons and uniquely identifies an element; symbols and periodic groups organize those identities and recurring properties.",
      "terms": [
        "atomic number",
        "element symbol",
        "periodic group"
      ],
      "seeds": [
        "atomic number",
        "element symbol"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Chemical element"
          }
        ]
      }
    },
    {
      "id": "isotopes-and-atomic-mass",
      "name": "Isotopes and atomic mass",
      "color": "magenta",
      "fact": "Isotopes of one element vary in neutron number; their natural abundances determine the weighted average atomic mass reported on a periodic table.",
      "terms": [
        "isotope",
        "isotopic abundance",
        "average atomic mass"
      ],
      "seeds": [
        "isotope",
        "average atomic mass"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Isotope"
          }
        ]
      }
    },
    {
      "id": "ions-and-charge",
      "name": "Ions and charge",
      "color": "olive",
      "fact": "A single-atom ion has a different electron count from the neutral atom of the same element. Losing electrons gives a positive cation, and gaining electrons gives a negative anion.",
      "terms": [
        "ion",
        "cation",
        "anion",
        "net charge"
      ],
      "seeds": [
        "cation",
        "anion"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Ion"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "atom",
      "term": "atom",
      "clusters": [
        0,
        1
      ],
      "fact": "An atom joins a compact nucleus to a much larger electron cloud; these parts jointly determine its mass, charge, and interactions.",
      "info": {
        "links": [
          {
            "href": "wiki:Atom"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "proton",
        "electron"
      ]
    },
    {
      "id": "element",
      "term": "element",
      "clusters": [
        0,
        2
      ],
      "fact": "An element is defined by its proton count, the same quantity recorded as atomic number in the periodic table.",
      "info": {
        "links": [
          {
            "href": "wiki:Chemical element"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "proton",
        "atomic number"
      ]
    },
    {
      "id": "electron-count",
      "term": "electron count",
      "clusters": [
        1,
        4
      ],
      "fact": "Gaining or losing electrons changes electron count and therefore net charge, producing an ion without changing the element.",
      "info": {
        "text": "The number of electrons associated with an atom or ion; compared with proton count, it determines net charge."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "electron",
        "ion"
      ]
    },
    {
      "id": "isotopic-composition",
      "term": "isotopic composition",
      "clusters": [
        0,
        3
      ],
      "fact": "Isotopic composition connects neutron-level differences to a sample's average atomic mass by recording the relative abundance of each isotope.",
      "info": {
        "links": [
          {
            "href": "wiki:Isotopic signature"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "neutron",
        "isotopic abundance"
      ]
    }
  ],
  "lenses": [
    {
      "id": "fixing-element-identity",
      "prompt": "Which concepts determine or communicate which element an atom belongs to?",
      "explanation": "The number of protons is the atomic number, which fixes the element's identity; an element symbol communicates that identity. Changing neutrons or electrons does not create a different element.",
      "targets": [
        "proton",
        "atomic number",
        "element symbol",
        "element"
      ]
    },
    {
      "id": "accounting-for-mass",
      "prompt": "Which concepts help account for the mass and nuclear variants of an atom?",
      "explanation": "Protons and neutrons supply nearly all atomic mass. Their total is the mass number, while isotopes of one element differ in neutron count.",
      "targets": [
        "proton",
        "neutron",
        "mass number",
        "isotope",
        "atom"
      ]
    },
    {
      "id": "charge-and-chemical-behavior",
      "prompt": "Which concepts connect electron arrangement with charge or recurring chemical behavior?",
      "explanation": "Valence electrons strongly influence chemical behavior, which recurs within periodic groups. A mismatch between proton and electron counts gives an ion its net charge.",
      "targets": [
        "valence electron",
        "periodic group",
        "ion",
        "net charge",
        "electron count"
      ]
    },
    {
      "id": "same-element-different-particles",
      "prompt": "Which concepts explain how atoms can remain the same element while differing in neutrons or electrons?",
      "explanation": "Atomic number fixes elemental identity. Changing neutron count creates an isotope, while changing electron count creates an ion; neither change by itself creates a different element.",
      "targets": [
        "atomic number",
        "element",
        "neutron",
        "isotope",
        "ion",
        "electron count"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Continue from atomic structure to bonding and then to transformations of substances."
    },
    "entries": [
      {
        "id": "why-atoms-bond",
        "reason": "Use valence electrons to explain how atoms form compounds."
      },
      {
        "id": "reading-chemical-reactions",
        "reason": "Track atoms and quantities through chemical change."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What can change while magnesium stays magnesium?",
    "summary": "Use the counts of protons, neutrons, and electrons to distinguish elements, isotopes, and ions.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "An atom has a small **nucleus** surrounded by an electron cloud. The nucleus contains positively charged **protons**. It also contains uncharged **neutrons**, except in the most common isotope of hydrogen, hydrogen-1. Together these particles account for nearly all of an atom’s mass. Negatively charged **electrons** occupy states organized into shells. The **electron configuration** describes which states are occupied. The outer electrons most involved in bonding are called **valence electrons**.\n\nAn element’s identity depends on the number of protons. Magnesium has 12 protons, so its **atomic number** is 12 and its symbol is **Mg**. A **periodic group** is a column in the periodic table. Main-group elements in the same column often have similar valence electron arrangements and chemical behavior.\n\nTwo magnesium atoms can have different numbers of neutrons. Magnesium-24 has 12 neutrons, whereas magnesium-26 has 14. The **mass number** is the whole-number count of protons plus neutrons. These atoms are **isotopes** of the same element. The **average atomic mass** takes the mass of each isotope and weights it by its **isotopic abundance**, the fraction of atoms of that isotope in the sample. Common isotopes contribute more to the result.\n\nA neutral magnesium atom has 12 electrons, so its charges cancel. If it loses two electrons, it has a net charge of +2 and is written Mg²⁺. This positive **ion** is a **cation**. An atom that gains electrons becomes a negative ion, an **anion**. The proton count stays the same during ion formation. Changing neutrons changes the isotope, and changing electrons changes the charge."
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
      "puzzleId": "building-atoms-and-ions",
      "puzzleRevision": "fnv1a32:8d6287a5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:proton": {
          "x": 647.37,
          "y": 406.52,
          "pinned": false
        },
        "term:neutron": {
          "x": 679.43,
          "y": 323.56,
          "pinned": false
        },
        "term:mass number": {
          "x": 749.65,
          "y": 401.22,
          "pinned": false
        },
        "term:nuclear charge": {
          "x": 685.75,
          "y": 510.67,
          "pinned": false
        },
        "term:electron": {
          "x": 440.76,
          "y": 370.74,
          "pinned": false
        },
        "term:electron shell": {
          "x": 236.31,
          "y": 302.63,
          "pinned": false
        },
        "term:valence electron": {
          "x": 374.18,
          "y": 266.62,
          "pinned": false
        },
        "term:electron configuration": {
          "x": 317.46,
          "y": 442.14,
          "pinned": false
        },
        "term:atomic number": {
          "x": 470.92,
          "y": 480.8,
          "pinned": false
        },
        "term:element symbol": {
          "x": 535.69,
          "y": 597,
          "pinned": false
        },
        "term:periodic group": {
          "x": 389.94,
          "y": 586.36,
          "pinned": false
        },
        "term:isotope": {
          "x": 520.8,
          "y": 166.71,
          "pinned": false
        },
        "term:isotopic abundance": {
          "x": 642.45,
          "y": 202.32,
          "pinned": false
        },
        "term:average atomic mass": {
          "x": 578.91,
          "y": 50.54,
          "pinned": false
        },
        "term:ion": {
          "x": 443.14,
          "y": 183.69,
          "pinned": false
        },
        "term:cation": {
          "x": 374.96,
          "y": 149.32,
          "pinned": false
        },
        "term:anion": {
          "x": 292.67,
          "y": 141.71,
          "pinned": false
        },
        "term:net charge": {
          "x": 338.2,
          "y": 58.05,
          "pinned": false
        },
        "term:atom": {
          "x": 538.99,
          "y": 393.66,
          "pinned": false
        },
        "term:element": {
          "x": 580.88,
          "y": 465.6,
          "pinned": false
        },
        "term:electron count": {
          "x": 515.99,
          "y": 280.74,
          "pinned": false
        },
        "term:isotopic composition": {
          "x": 798.4,
          "y": 263.97,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3071.49,
        "score": 3071.4894171040096
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:43:39.919Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "building-atoms-and-ions",
      "puzzleRevision": "fnv1a32:8d6287a5",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 716.07,
          "y": 562.25,
          "pinned": false
        },
        "cluster:1": {
          "x": 333.93,
          "y": 562.25,
          "pinned": false
        },
        "cluster:2": {
          "x": 834.16,
          "y": 335.26,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 194.97,
          "pinned": false
        },
        "cluster:4": {
          "x": 215.84,
          "y": 335.26,
          "pinned": false
        }
      },
      "bridges": {
        "term:atom": {
          "x": 525,
          "y": 562.25,
          "pinned": false
        },
        "term:element": {
          "x": 871.2,
          "y": 488.56,
          "pinned": false
        },
        "term:electron count": {
          "x": 370.97,
          "y": 408.96,
          "pinned": false
        },
        "term:isotopic composition": {
          "x": 620.54,
          "y": 378.61,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "proton",
          "neutron",
          "mass number",
          "nuclear charge"
        ],
        "cluster:1": [
          "electron",
          "electron shell",
          "valence electron",
          "electron configuration"
        ],
        "cluster:2": [
          "atomic number",
          "element symbol",
          "periodic group"
        ],
        "cluster:3": [
          "isotope",
          "isotopic abundance",
          "average atomic mass"
        ],
        "cluster:4": [
          "ion",
          "cation",
          "anion",
          "net charge"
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
        "totalLength": 514.4002782630265
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:43:42.414Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "building-atoms-and-ions",
      "puzzleRevision": "fnv1a32:8d6287a5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:proton": {
          "x": 599.87,
          "y": 60.89
        },
        "term:neutron": {
          "x": 532.37,
          "y": 158.6
        },
        "term:mass number": {
          "x": 494.87,
          "y": 62.79
        },
        "term:nuclear charge": {
          "x": 376.11,
          "y": 89.63
        },
        "term:electron": {
          "x": 777.68,
          "y": 22
        },
        "term:electron shell": {
          "x": 681.61,
          "y": 291.45
        },
        "term:valence electron": {
          "x": 881.46,
          "y": 95.47
        },
        "term:electron configuration": {
          "x": 850.54,
          "y": 269.49
        },
        "term:atomic number": {
          "x": 519.83,
          "y": 455
        },
        "term:element symbol": {
          "x": 847.09,
          "y": 492.31
        },
        "term:periodic group": {
          "x": 518.9,
          "y": 497.72
        },
        "term:isotope": {
          "x": 260.13,
          "y": 595.95
        },
        "term:isotopic abundance": {
          "x": 401.06,
          "y": 598
        },
        "term:average atomic mass": {
          "x": 131.13,
          "y": 543.93
        },
        "term:ion": {
          "x": 179.81,
          "y": 155.1
        },
        "term:cation": {
          "x": 203.7,
          "y": 325.15
        },
        "term:anion": {
          "x": 267.27,
          "y": 141.34
        },
        "term:net charge": {
          "x": 137.14,
          "y": 241.91
        },
        "term:atom": {
          "x": 703.44,
          "y": 78.71
        },
        "term:element": {
          "x": 579.87,
          "y": 352.32
        },
        "term:electron count": {
          "x": 341.35,
          "y": 22
        },
        "term:isotopic composition": {
          "x": 444.02,
          "y": 324.61
        },
        "cluster:0": {
          "x": 403.56,
          "y": 174.44
        },
        "cluster:1": {
          "x": 721.39,
          "y": 140.02
        },
        "cluster:2": {
          "x": 682.08,
          "y": 455
        },
        "cluster:3": {
          "x": 293.95,
          "y": 445.82
        },
        "cluster:4": {
          "x": 270.34,
          "y": 223.13
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:43:45.315Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:43:37.401Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
