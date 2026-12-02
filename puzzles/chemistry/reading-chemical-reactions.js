// Generated from content/puzzles/reading-chemical-reactions.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "reading-chemical-reactions",
  "title": "Reading and balancing chemical equations",
  "category": "chemistry",
  "tags": [
    "chemistry",
    "chemical equations",
    "stoichiometry",
    "conservation of mass"
  ],
  "info": {
    "text": "A balanced chemical equation preserves substance identities while recording the relative quantities in which reactants are consumed and products form.",
    "citations": [
      {
        "title": "Writing and Balancing Chemical Equations",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/chemistry/pages/4-1-writing-and-balancing-chemical-equations"
      },
      {
        "title": "Reaction Yields",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields"
      },
      {
        "title": "Reaction Stoichiometry",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry"
      }
    ]
  },
  "clusters": [
    {
      "id": "writing-the-change",
      "name": "Writing the change",
      "color": "teal",
      "fact": "A chemical equation places reactants before an arrow and products after it, using coefficients for relative amounts and state symbols for physical form.",
      "terms": [
        "reactant",
        "product",
        "coefficient",
        "state symbol"
      ],
      "seeds": [
        "reactant",
        "product"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Chemical equation"
          }
        ]
      }
    },
    {
      "id": "conserving-atoms",
      "name": "Conserving atoms",
      "color": "blue",
      "fact": "A balanced equation expresses conservation of mass by preserving the count of every kind of atom across the reaction arrow.",
      "terms": [
        "balanced equation",
        "atom count",
        "conservation of mass"
      ],
      "seeds": [
        "balanced equation",
        "conservation of mass"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Conservation of mass"
          }
        ]
      }
    },
    {
      "id": "stoichiometric-quantities",
      "name": "Stoichiometric quantities",
      "color": "amber",
      "fact": "Mole ratios identify limiting and excess reactants and predict theoretical yield; comparing actual with theoretical yield gives percent yield.",
      "terms": [
        "mole ratio",
        "limiting reactant",
        "excess reactant",
        "theoretical yield",
        "actual yield",
        "percent yield"
      ],
      "seeds": [
        "mole ratio",
        "limiting reactant"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Stoichiometry"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "chemical-formula",
      "term": "chemical formula",
      "clusters": [
        0,
        1
      ],
      "fact": "A chemical formula fixes which elements and how many atoms make up each substance; balancing preserves those formulas and changes only coefficients.",
      "info": {
        "links": [
          {
            "href": "wiki:Chemical formula"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "coefficient",
        "atom count"
      ]
    },
    {
      "id": "stoichiometry",
      "term": "stoichiometry",
      "clusters": [
        0,
        2
      ],
      "fact": "Stoichiometry turns the identities and coefficients in a balanced equation into quantitative relationships between reactants and products.",
      "info": {
        "links": [
          {
            "href": "wiki:Stoichiometry"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "coefficient",
        "mole ratio"
      ]
    }
  ],
  "lenses": [
    {
      "id": "reading-the-written-equation",
      "prompt": "Which concepts can be read from a properly written and balanced chemical equation before performing the reaction?",
      "explanation": "The equation identifies reactants and products, records physical states, and uses coefficients to show relative particle or mole amounts. Balance confirms that atom counts agree across the arrow.",
      "targets": [
        "reactant",
        "product",
        "coefficient",
        "state symbol",
        "balanced equation",
        "mole ratio"
      ]
    },
    {
      "id": "balancing-without-changing-identity",
      "prompt": "Which concepts balance quantities without changing the chemical identity written in each formula?",
      "explanation": "Balancing changes coefficients, not the subscripts within formulas. The resulting atom counts match across the arrow, and the coefficients supply mole ratios used in stoichiometry.",
      "targets": [
        "coefficient",
        "balanced equation",
        "atom count",
        "mole ratio",
        "stoichiometry"
      ]
    },
    {
      "id": "from-ratio-to-yield",
      "prompt": "Which concepts connect equation coefficients to the maximum quantity of product a given mixture can form?",
      "explanation": "Stoichiometry uses coefficient-derived mole ratios to compare available reactants. The reactant exhausted first is limiting and sets the theoretical yield; percent yield compares that maximum with the amount actually obtained.",
      "targets": [
        "coefficient",
        "mole ratio",
        "limiting reactant",
        "theoretical yield",
        "percent yield",
        "stoichiometry"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Place equation reading between the structure of substances and the conditions governing reaction behavior."
    },
    "entries": [
      {
        "id": "building-atoms-and-ions",
        "reason": "Review how atomic identity and charge are represented."
      },
      {
        "id": "why-atoms-bond",
        "reason": "Review the substances and bonds rearranged during reactions."
      },
      {
        "id": "energy-rate-and-equilibrium",
        "reason": "Continue from what an equation states to energy change, speed, and equilibrium."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Read the equation before doing the arithmetic",
    "summary": "Balance an equation by conserving atoms, then use its coefficients to reason about amounts and yield.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A chemical equation names what reacts, what forms, and the proportions in which the substances take part. Consider this equation for a precipitation reaction.\n\n**CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq)**\n\nThe substances to the left of the arrow are **reactants**. Those on the right are **products**. The state symbol **(aq)** means dissolved in water, and **(s)** means solid. The subscript ₂ in CaCl₂ belongs to its chemical formula. It says there are two chlorine atoms for each calcium atom in the formula unit. A **coefficient**, such as the 2 in front of NaCl, multiplies the entire formula.\n\nA **balanced equation** has the same number of atoms of each element on both sides. There are two chlorine atoms on the left in CaCl₂ and two on the right in 2 NaCl. There are also two sodium atoms on each side. Changing coefficients preserves the identities of the substances while accounting for the atoms. Changing a subscript would describe a different substance.\n\n**Stoichiometry** uses those balanced coefficients as ratios. One mole of CaCl₂ reacts with one mole of Na₂CO₃, forming one mole of CaCO₃. If 0.10 mole of CaCl₂ reacts with 0.15 mole of Na₂CO₃, the CaCl₂ is the **limiting reactant** and Na₂CO₃ is in **excess**. The **theoretical yield** of CaCO₃ is 0.10 mole. If 0.08 mole is collected, that is the **actual yield**. The **percent yield** is actual divided by theoretical, expressed as a percentage, here 80%."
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
      "puzzleId": "reading-chemical-reactions",
      "puzzleRevision": "fnv1a32:3440dbc0",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:reactant": {
          "x": 592.8,
          "y": 110.45,
          "pinned": false
        },
        "term:product": {
          "x": 525.4,
          "y": 43.2,
          "pinned": false
        },
        "term:coefficient": {
          "x": 489.6,
          "y": 141.58,
          "pinned": false
        },
        "term:state symbol": {
          "x": 580.2,
          "y": 220.74,
          "pinned": false
        },
        "term:balanced equation": {
          "x": 413.23,
          "y": 431.63,
          "pinned": false
        },
        "term:atom count": {
          "x": 335.25,
          "y": 323.85,
          "pinned": false
        },
        "term:conservation of mass": {
          "x": 248.75,
          "y": 437,
          "pinned": false
        },
        "term:mole ratio": {
          "x": 207.2,
          "y": 127.33,
          "pinned": false
        },
        "term:limiting reactant": {
          "x": 75.55,
          "y": 146.08,
          "pinned": false
        },
        "term:excess reactant": {
          "x": 147.06,
          "y": 276.54,
          "pinned": false
        },
        "term:theoretical yield": {
          "x": 289.66,
          "y": 23,
          "pinned": false
        },
        "term:actual yield": {
          "x": 270.22,
          "y": 226.25,
          "pinned": false
        },
        "term:percent yield": {
          "x": 147.17,
          "y": 23,
          "pinned": false
        },
        "term:chemical formula": {
          "x": 453.31,
          "y": 269.71,
          "pinned": false
        },
        "term:stoichiometry": {
          "x": 366.02,
          "y": 143.25,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2215.12,
        "score": 2215.1205170584476
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:44:03.757Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "reading-chemical-reactions",
      "puzzleRevision": "fnv1a32:3440dbc0",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 175.8,
          "pinned": false
        },
        "cluster:1": {
          "x": 750.26,
          "y": 389.1,
          "pinned": false
        },
        "cluster:2": {
          "x": 209.74,
          "y": 389.1,
          "pinned": false
        }
      },
      "bridges": {
        "term:chemical formula": {
          "x": 651.9,
          "y": 245.68,
          "pinned": false
        },
        "term:stoichiometry": {
          "x": 416.93,
          "y": 312.3,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "reactant",
          "product",
          "coefficient",
          "state symbol"
        ],
        "cluster:1": [
          "balanced equation",
          "atom count",
          "conservation of mass"
        ],
        "cluster:2": [
          "mole ratio",
          "limiting reactant",
          "excess reactant",
          "theoretical yield",
          "actual yield",
          "percent yield"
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
        "totalLength": 240.7212542465974
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:44:06.237Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "reading-chemical-reactions",
      "puzzleRevision": "fnv1a32:3440dbc0",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:reactant": {
          "x": 802.42,
          "y": 372.88
        },
        "term:product": {
          "x": 786.15,
          "y": 487.02
        },
        "term:coefficient": {
          "x": 544.21,
          "y": 360.5
        },
        "term:state symbol": {
          "x": 696.14,
          "y": 561.84
        },
        "term:balanced equation": {
          "x": 232.55,
          "y": 555.96
        },
        "term:atom count": {
          "x": 423.28,
          "y": 392.07
        },
        "term:conservation of mass": {
          "x": 126.04,
          "y": 425.33
        },
        "term:mole ratio": {
          "x": 456.2,
          "y": 282.08
        },
        "term:limiting reactant": {
          "x": 161.04,
          "y": 260.58
        },
        "term:excess reactant": {
          "x": 109.46,
          "y": 116.75
        },
        "term:theoretical yield": {
          "x": 229.22,
          "y": 22
        },
        "term:actual yield": {
          "x": 372.56,
          "y": 22
        },
        "term:percent yield": {
          "x": 493.24,
          "y": 70.47
        },
        "term:chemical formula": {
          "x": 510.71,
          "y": 493.36
        },
        "term:stoichiometry": {
          "x": 571.56,
          "y": 235.79
        },
        "cluster:0": {
          "x": 675.92,
          "y": 416.74
        },
        "cluster:1": {
          "x": 290.86,
          "y": 411.31
        },
        "cluster:2": {
          "x": 328.06,
          "y": 182.67
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:44:08.803Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:44:01.191Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
