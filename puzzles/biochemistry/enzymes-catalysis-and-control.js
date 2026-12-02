// Generated from content/puzzles/enzymes-catalysis-and-control.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "enzymes-catalysis-and-control",
  "title": "Enzymes: Catalysis and Control",
  "category": "biochemistry",
  "info": {
    "text": "Explore how enzymes accelerate reactions, how nonprotein helpers contribute, and how conditions and regulatory molecules change activity.",
    "citations": [
      {
        "title": "Biology 2e: Enzymes",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/biology-2e/pages/6-5-enzymes"
      },
      {
        "title": "Microbiology: Energy, Matter, and Enzymes",
        "publisher": "OpenStax",
        "url": "https://openstax.org/books/microbiology/pages/8-1-energy-matter-and-enzymes"
      }
    ]
  },
  "clusters": [
    {
      "id": "reaction",
      "name": "The catalytic encounter",
      "color": "teal",
      "fact": "An enzyme binds a substrate and lowers the activation energy for its conversion to product by stabilizing the transition state.",
      "terms": [
        "substrate",
        "product",
        "active site",
        "enzyme–substrate complex",
        "transition state"
      ],
      "seeds": [
        "substrate",
        "product"
      ],
      "termInfo": {
        "substrate": "A reactant on which an enzyme acts.",
        "product": "A substance produced by the enzyme-catalyzed reaction.",
        "active site": "The region of an enzyme where substrate binds and catalysis occurs.",
        "enzyme–substrate complex": "The temporary association formed when substrate binds to an enzyme.",
        "transition state": "A fleeting high-energy arrangement along the reaction path; enzymes lower activation energy by stabilizing it."
      },
      "info": {
        "text": "The molecular encounter that makes a reaction faster.",
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/6-5-enzymes"
          }
        ]
      }
    },
    {
      "id": "helpers",
      "name": "Molecular helpers",
      "color": "blue",
      "fact": "Some enzymes require nonprotein helpers: metal ions or organic coenzymes; a prosthetic group is a tightly bound helper.",
      "terms": [
        "metal ion cofactor",
        "coenzyme",
        "prosthetic group"
      ],
      "seeds": [
        "metal ion cofactor",
        "coenzyme"
      ],
      "termInfo": {
        "metal ion cofactor": "An inorganic ion, such as Zn²⁺, that some enzymes need for activity.",
        "coenzyme": "An organic nonprotein helper that assists an enzyme, sometimes by carrying chemical groups or electrons.",
        "prosthetic group": "A nonprotein component tightly bound to a protein; a coenzyme or metal ion can serve in this role."
      },
      "info": {
        "text": "Some enzymes depend on an additional nonprotein component.",
        "links": [
          {
            "href": "https://openstax.org/books/microbiology/pages/8-1-energy-matter-and-enzymes"
          }
        ]
      }
    },
    {
      "id": "regulation",
      "name": "Changing enzyme activity",
      "color": "amber",
      "fact": "Activity responds to environmental conditions and to molecules that inhibit or activate enzymes.",
      "terms": [
        "temperature",
        "pH",
        "competitive inhibition",
        "allosteric activation",
        "feedback inhibition"
      ],
      "seeds": [
        "temperature",
        "pH"
      ],
      "termInfo": {
        "temperature": "A physical condition that affects molecular motion and enzyme structure; excessive heat can denature many enzymes.",
        "pH": "A measure of acidity that affects the charge and shape of an enzyme and thus its activity.",
        "competitive inhibition": "Inhibition in which inhibitor and substrate binding are mutually exclusive; increasing substrate can reduce the inhibitor's effect.",
        "allosteric activation": "An increase in activity when an activator binds at a regulatory site distinct from the active site.",
        "feedback inhibition": "Regulation in which a pathway's product inhibits an enzyme acting earlier in that pathway."
      },
      "info": {
        "text": "Conditions and regulatory molecules affect how fast an enzyme works.",
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/6-5-enzymes"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "conformational-change",
      "term": "conformational change",
      "clusters": [
        0,
        2
      ],
      "fact": "An allosteric activator can change an enzyme's conformation, affecting its active site and increasing catalytic activity.",
      "info": {
        "text": "A change in an enzyme's three-dimensional shape can connect a regulatory binding event to its catalytic activity.",
        "links": [
          {
            "href": "https://openstax.org/books/biology-2e/pages/6-5-enzymes"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "active site",
        "allosteric activation"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    }
  ],
  "lenses": [
    {
      "id": "reaction-path",
      "prompt": "Which terms name molecules or states directly involved as a substrate is converted into product?",
      "explanation": "Substrate enters the reaction, the enzyme–substrate complex and transition state occur along the way, and product emerges. The active site is a location, not a molecule or reaction state.",
      "targets": [
        "substrate",
        "enzyme–substrate complex",
        "transition state",
        "product"
      ],
      "reasons": {
        "substrate": "The reactant that the enzyme acts on.",
        "enzyme–substrate complex": "The enzyme bound to its substrate.",
        "transition state": "A transient high-energy arrangement along the reaction path.",
        "product": "The substance that emerges from the reaction."
      }
    },
    {
      "id": "environment",
      "prompt": "Which terms describe physical or chemical conditions of the surrounding environment rather than regulatory molecules or mechanisms?",
      "explanation": "Temperature and pH describe conditions that influence enzyme activity. Competitive and feedback inhibition and allosteric activation describe regulatory mechanisms.",
      "targets": [
        "temperature",
        "pH"
      ],
      "reasons": {
        "temperature": "Temperature is a condition affecting molecular motion and enzyme structure.",
        "pH": "pH describes acidity, which can change charges and enzyme shape."
      }
    },
    {
      "id": "binding",
      "prompt": "Which helper terms specify a chemical type—an inorganic ion or an organic molecule—rather than how tightly the helper is bound?",
      "explanation": "Metal ion cofactor specifies an inorganic ion; coenzyme specifies an organic helper. Prosthetic group describes tight binding and can include either chemical type.",
      "targets": [
        "metal ion cofactor",
        "coenzyme"
      ],
      "reasons": {
        "metal ion cofactor": "It specifies a metal ion as the helper.",
        "coenzyme": "It specifies an organic helper."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How enzymes work and respond",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Enzymes are biological catalysts: they speed reactions without being consumed overall. An enzyme lowers the activation energy required to reach the transition state, a fleeting high-energy arrangement on the way from reactants to products. It does not change the reaction’s overall equilibrium.\r\n\r\nA substrate binds at an enzyme’s active site to form an enzyme–substrate complex. Binding and catalysis help convert the substrate into product, which is released so the enzyme can act again. The active site is a region of the enzyme; the complex is the temporary association of enzyme and substrate.\r\n\r\nSome enzymes need a nonprotein helper. A metal ion cofactor can help stabilize a structure or participate in chemistry; a coenzyme is an organic helper, sometimes carrying electrons or chemical groups. A prosthetic group is a tightly bound nonprotein component. These descriptions overlap: an organic coenzyme or metal ion can be a prosthetic group when tightly bound.\r\n\r\nEnzyme activity depends on conditions. Temperature affects molecular motion, but excessive heat can disrupt enzyme structure; pH changes can alter the charges and shape needed for activity. Regulatory molecules also matter. In competitive inhibition, inhibitor binding excludes substrate binding, and more substrate can reduce the inhibitor’s effect. In allosteric activation, a molecule binds at a regulatory site distinct from the active site and increases activity. In feedback inhibition, a product of a pathway inhibits an enzyme acting earlier in that pathway, helping limit further production."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.1 Terra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "enzymes-catalysis-and-control",
      "puzzleRevision": "fnv1a32:ccafa0de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:substrate": {
          "x": 395.65,
          "y": 241.99,
          "pinned": false
        },
        "term:product": {
          "x": 297.7,
          "y": 251.24,
          "pinned": false
        },
        "term:active site": {
          "x": 486.3,
          "y": 306.01,
          "pinned": false
        },
        "term:enzyme–substrate complex": {
          "x": 350.37,
          "y": 387.02,
          "pinned": false
        },
        "term:transition state": {
          "x": 361.95,
          "y": 119.82,
          "pinned": false
        },
        "term:metal ion cofactor": {
          "x": 186.45,
          "y": 311.95,
          "pinned": false
        },
        "term:coenzyme": {
          "x": 211.13,
          "y": 439.48,
          "pinned": false
        },
        "term:prosthetic group": {
          "x": 218.76,
          "y": 160.26,
          "pinned": false
        },
        "term:temperature": {
          "x": 678.7,
          "y": 443.97,
          "pinned": false
        },
        "term:pH": {
          "x": 670.64,
          "y": 532.56,
          "pinned": false
        },
        "term:competitive inhibition": {
          "x": 807.71,
          "y": 363.69,
          "pinned": false
        },
        "term:allosteric activation": {
          "x": 635.05,
          "y": 301.73,
          "pinned": false
        },
        "term:feedback inhibition": {
          "x": 784.59,
          "y": 539.32,
          "pinned": false
        },
        "term:conformational change": {
          "x": 529.97,
          "y": 448.26,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1951.56,
        "score": 1951.5572879500671
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T03:35:16.485Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "enzymes-catalysis-and-control",
      "puzzleRevision": "fnv1a32:ccafa0de",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 713.82,
          "y": 379.4,
          "pinned": true
        },
        "cluster:1": {
          "x": 480,
          "y": 201.23,
          "pinned": false
        },
        "cluster:2": {
          "x": 247.18,
          "y": 383.4,
          "pinned": true
        }
      },
      "bridges": {
        "term:conformational change": {
          "x": 485.01,
          "y": 410.35,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "substrate",
          "product",
          "active site",
          "enzyme–substrate complex",
          "transition state"
        ],
        "cluster:1": [
          "metal ion cofactor",
          "coenzyme",
          "prosthetic group"
        ],
        "cluster:2": [
          "temperature",
          "pH",
          "competitive inhibition",
          "allosteric activation",
          "feedback inhibition"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "substrate",
          "transition state",
          "enzyme–substrate complex",
          "active site",
          "product"
        ],
        "cluster:1": [
          "coenzyme",
          "metal ion cofactor",
          "prosthetic group"
        ],
        "cluster:2": [
          "pH",
          "feedback inhibition",
          "competitive inhibition",
          "allosteric activation",
          "temperature"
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
        "edgeNodeIntersections": 0,
        "totalLength": 337.858243749155
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T03:45:24.340Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "enzymes-catalysis-and-control",
      "puzzleRevision": "fnv1a32:ccafa0de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:substrate": {
          "x": 286.2,
          "y": 48.64
        },
        "term:product": {
          "x": 384.54,
          "y": 22
        },
        "term:active site": {
          "x": 554.32,
          "y": 182.21
        },
        "term:enzyme–substrate complex": {
          "x": 534.18,
          "y": 22
        },
        "term:transition state": {
          "x": 710.27,
          "y": 47.35
        },
        "term:metal ion cofactor": {
          "x": 271.91,
          "y": 564.19
        },
        "term:coenzyme": {
          "x": 159.54,
          "y": 491.37
        },
        "term:prosthetic group": {
          "x": 159,
          "y": 363.77
        },
        "term:temperature": {
          "x": 814.52,
          "y": 335.7
        },
        "term:pH": {
          "x": 806.14,
          "y": 428.65
        },
        "term:competitive inhibition": {
          "x": 809.98,
          "y": 556.28
        },
        "term:allosteric activation": {
          "x": 501.14,
          "y": 325.45
        },
        "term:feedback inhibition": {
          "x": 610.55,
          "y": 532.86
        },
        "term:conformational change": {
          "x": 708.48,
          "y": 253.36
        },
        "cluster:0": {
          "x": 362.2,
          "y": 177.35
        },
        "cluster:1": {
          "x": 309.06,
          "y": 406.24
        },
        "cluster:2": {
          "x": 672.94,
          "y": 414.93
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T03:44:56.931Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-01T03:43:24.175Z",
    "lensFlowTrace": null
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
