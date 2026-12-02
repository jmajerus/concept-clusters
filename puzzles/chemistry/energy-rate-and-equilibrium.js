// Generated from content/puzzles/energy-rate-and-equilibrium.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "energy-rate-and-equilibrium",
  "title": "Energy, rate, and equilibrium",
  "category": "chemistry",
  "tags": [
    "chemistry",
    "thermochemistry",
    "kinetics",
    "equilibrium"
  ],
  "info": {
    "text": "Energy change, reaction speed, and equilibrium answer different questions: whether heat is absorbed or released, how quickly change occurs, and what composition a reversible system approaches.",
    "citations": [
      {
        "title": "Energy Basics",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/5-1-energy-basics"
      },
      {
        "title": "Factors Affecting Reaction Rates",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates"
      },
      {
        "title": "Chemical Equilibria",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria"
      },
      {
        "title": "Equilibrium Constants",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants"
      },
      {
        "title": "Shifting Equilibria: Le Châtelier's Principle",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle"
      },
      {
        "title": "Collision Theory",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory"
      },
      {
        "title": "Catalysis",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis"
      }
    ]
  },
  "clusters": [
    {
      "id": "reaction-energy",
      "name": "Reaction energy",
      "color": "teal",
      "fact": "Reactions cross an activation barrier; the net enthalpy change may release heat to the surroundings or absorb heat from them.",
      "terms": [
        "activation energy",
        "exothermic",
        "endothermic",
        "enthalpy change"
      ],
      "seeds": [
        "exothermic",
        "endothermic"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Thermochemistry"
          }
        ]
      }
    },
    {
      "id": "reaction-kinetics",
      "name": "Reaction kinetics",
      "color": "blue",
      "fact": "Concentration and exposed surface area affect collision frequency, while catalysts provide a different pathway; all can change reaction speed.",
      "terms": [
        "concentration",
        "surface area",
        "collision frequency",
        "catalyst"
      ],
      "seeds": [
        "concentration",
        "catalyst"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Chemical kinetics"
          }
        ]
      }
    },
    {
      "id": "chemical-equilibrium",
      "name": "Chemical equilibrium",
      "color": "amber",
      "fact": "At dynamic equilibrium opposing rates are equal. The reaction quotient locates the current composition relative to equilibrium, and Le Châtelier's principle predicts responses to disturbances.",
      "terms": [
        "dynamic equilibrium",
        "equilibrium constant",
        "reaction quotient",
        "equilibrium position",
        "Le Châtelier's principle"
      ],
      "seeds": [
        "dynamic equilibrium",
        "equilibrium constant"
      ],
      "info": {
        "links": [
          {
            "href": "wiki:Chemical equilibrium"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "temperature",
      "term": "temperature",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "Temperature changes molecular energy and collision success, often changing reaction rate; it can also shift the equilibrium composition.",
      "info": {
        "links": [
          {
            "href": "wiki:Temperature"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "activation energy",
        "concentration",
        "equilibrium position"
      ]
    },
    {
      "id": "reaction-rate",
      "term": "reaction rate",
      "clusters": [
        0,
        1
      ],
      "fact": "Reaction rate measures how quickly reactants are consumed or products formed, reflecting both the activation barrier and conditions affecting successful collisions.",
      "info": {
        "links": [
          {
            "href": "wiki:Reaction rate"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "activation energy",
        "concentration"
      ]
    },
    {
      "id": "reversible-reaction",
      "term": "reversible reaction",
      "clusters": [
        0,
        2
      ],
      "fact": "A reversible reaction proceeds in both directions; dynamic equilibrium occurs when its forward and reverse rates match.",
      "info": {
        "links": [
          {
            "href": "wiki:Reversible reaction"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "enthalpy change",
        "dynamic equilibrium"
      ]
    }
  ],
  "lenses": [
    {
      "id": "changing-reaction-speed",
      "prompt": "Which concepts can describe or influence how quickly a reaction proceeds?",
      "explanation": "Reaction rate responds to collision frequency and to the fraction of collisions able to cross the activation barrier. Concentration, temperature, and catalysts can therefore change speed.",
      "targets": [
        "activation energy",
        "concentration",
        "catalyst",
        "temperature",
        "reaction rate"
      ]
    },
    {
      "id": "direction-and-energy",
      "prompt": "Which concepts distinguish energy change from the direction in which a reaction proceeds?",
      "explanation": "Exothermic and endothermic classify heat transfer. Reversibility and dynamic equilibrium concern opposing reaction directions; temperature can affect molecular energy and the equilibrium position.",
      "targets": [
        "exothermic",
        "endothermic",
        "dynamic equilibrium",
        "reversible reaction",
        "temperature"
      ]
    },
    {
      "id": "catalyst-does-not-move-equilibrium",
      "prompt": "Which concepts explain why a catalyst reaches equilibrium faster without changing the equilibrium composition?",
      "explanation": "A catalyst lowers the activation barrier and speeds both forward and reverse reactions. It shortens the time required to reach dynamic equilibrium but does not change the equilibrium constant or final equilibrium composition.",
      "targets": [
        "activation energy",
        "catalyst",
        "reaction rate",
        "dynamic equilibrium",
        "equilibrium constant"
      ]
    },
    {
      "id": "responding-to-an-equilibrium-disturbance",
      "prompt": "Which concepts help predict how an equilibrium mixture responds after conditions change?",
      "explanation": "A concentration or temperature change can disturb an equilibrium. The reaction quotient diagnoses the mixture's current state, and Le Châtelier's principle predicts the direction in which the equilibrium position responds.",
      "targets": [
        "concentration",
        "temperature",
        "reaction quotient",
        "equilibrium position",
        "Le Châtelier's principle"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Start with the equation itself, or return to the bonds whose rearrangement underlies its energy change."
    },
    "entries": [
      {
        "id": "reading-chemical-reactions",
        "reason": "Review what a balanced equation does and does not state."
      },
      {
        "id": "why-atoms-bond",
        "reason": "Connect reaction energy with the breaking and forming of bonds."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Three questions about the same reaction",
    "summary": "Separate heat transfer, reaction speed, and the composition reached at equilibrium.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A reaction can release heat and still proceed slowly. It can proceed quickly and still leave a mixture of reactants and products. Energy, rate, and equilibrium describe three different aspects of a chemical change.\n\nAt constant pressure, the **enthalpy change** tells us how much heat the reacting system releases or absorbs. An **exothermic** reaction releases heat to its surroundings. An **endothermic** reaction absorbs it. The **activation energy** concerns the barrier the reaction must cross along a particular pathway. Even an exothermic reaction can face a high barrier, so the direction of heat transfer alone tells us little about its speed.\n\n**Kinetics** studies that speed. Higher concentration can increase collision frequency in many reactions. Grinding a solid can expose more surface to a reacting substance. Raising temperature typically makes a greater fraction of collisions energetic enough to react. A **catalyst** provides a pathway with a lower barrier and can speed the approach to equilibrium.\n\nIn a **reversible reaction**, both forward and reverse changes can occur. At **dynamic equilibrium** their rates are equal, so the amounts stop changing overall while reactions continue. The **reaction quotient** Q describes the present mixture in the same form that the **equilibrium constant** K describes the equilibrium condition. If Q is below K, the forward reaction temporarily predominates. If Q is above K, the reverse reaction predominates.\n\n**Le Châtelier’s principle** predicts how an equilibrium responds to changes such as adding a reactant or changing temperature. Raising the temperature favors the endothermic direction and changes K. A catalyst can bring the system to that equilibrium sooner while leaving K unchanged."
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
      "puzzleId": "energy-rate-and-equilibrium",
      "puzzleRevision": "fnv1a32:bd05eed8",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:activation energy": {
          "x": 432.98,
          "y": 274.38,
          "pinned": false
        },
        "term:exothermic": {
          "x": 550.54,
          "y": 335.38,
          "pinned": false
        },
        "term:endothermic": {
          "x": 583.35,
          "y": 437,
          "pinned": false
        },
        "term:enthalpy change": {
          "x": 457.75,
          "y": 421.48,
          "pinned": false
        },
        "term:concentration": {
          "x": 478.96,
          "y": 136.11,
          "pinned": false
        },
        "term:surface area": {
          "x": 529.92,
          "y": 23,
          "pinned": false
        },
        "term:collision frequency": {
          "x": 384.56,
          "y": 23,
          "pinned": false
        },
        "term:catalyst": {
          "x": 592.8,
          "y": 106.61,
          "pinned": false
        },
        "term:dynamic equilibrium": {
          "x": 271.68,
          "y": 274.02,
          "pinned": false
        },
        "term:equilibrium constant": {
          "x": 136.08,
          "y": 404.84,
          "pinned": false
        },
        "term:reaction quotient": {
          "x": 75.55,
          "y": 37.29,
          "pinned": false
        },
        "term:equilibrium position": {
          "x": 229.43,
          "y": 92.65,
          "pinned": false
        },
        "term:Le Châtelier's principle": {
          "x": 97.6,
          "y": 222.68,
          "pinned": false
        },
        "term:temperature": {
          "x": 358.13,
          "y": 160.83,
          "pinned": false
        },
        "term:reaction rate": {
          "x": 577.05,
          "y": 219.23,
          "pinned": false
        },
        "term:reversible reaction": {
          "x": 303.6,
          "y": 437,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3039.98,
        "score": 3039.979451897486
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:44:23.945Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "energy-rate-and-equilibrium",
      "puzzleRevision": "fnv1a32:bd05eed8",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 438.54,
          "pinned": false
        },
        "cluster:1": {
          "x": 235.31,
          "y": 257.73,
          "pinned": false
        },
        "cluster:2": {
          "x": 724.69,
          "y": 257.73,
          "pinned": false
        }
      },
      "bridges": {
        "term:temperature": {
          "x": 516.77,
          "y": 281.23,
          "pinned": false
        },
        "term:reaction rate": {
          "x": 284.12,
          "y": 421.67,
          "pinned": false
        },
        "term:reversible reaction": {
          "x": 698.51,
          "y": 444.3,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "activation energy",
          "exothermic",
          "endothermic",
          "enthalpy change"
        ],
        "cluster:1": [
          "concentration",
          "surface area",
          "collision frequency",
          "catalyst"
        ],
        "cluster:2": [
          "dynamic equilibrium",
          "equilibrium constant",
          "reaction quotient",
          "equilibrium position",
          "Le Châtelier's principle"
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
        "totalLength": 507.96759031345573
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:44:26.177Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "energy-rate-and-equilibrium",
      "puzzleRevision": "fnv1a32:bd05eed8",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:activation energy": {
          "x": 567.45,
          "y": 215.69
        },
        "term:exothermic": {
          "x": 417.31,
          "y": 22
        },
        "term:endothermic": {
          "x": 667.03,
          "y": 22
        },
        "term:enthalpy change": {
          "x": 422.26,
          "y": 151.89
        },
        "term:concentration": {
          "x": 686.51,
          "y": 300.84
        },
        "term:surface area": {
          "x": 839.75,
          "y": 291.05
        },
        "term:collision frequency": {
          "x": 880.15,
          "y": 435.14
        },
        "term:catalyst": {
          "x": 798.4,
          "y": 545.17
        },
        "term:dynamic equilibrium": {
          "x": 271.94,
          "y": 248.83
        },
        "term:equilibrium constant": {
          "x": 319.6,
          "y": 598
        },
        "term:reaction quotient": {
          "x": 164.67,
          "y": 531.88
        },
        "term:equilibrium position": {
          "x": 464.74,
          "y": 482.44
        },
        "term:Le Châtelier's principle": {
          "x": 118.23,
          "y": 356.71
        },
        "term:temperature": {
          "x": 571.44,
          "y": 355.92
        },
        "term:reaction rate": {
          "x": 706.07,
          "y": 168.45
        },
        "term:reversible reaction": {
          "x": 432.17,
          "y": 310.6
        },
        "cluster:0": {
          "x": 540.43,
          "y": 65.42
        },
        "cluster:1": {
          "x": 715.02,
          "y": 444.46
        },
        "cluster:2": {
          "x": 297.3,
          "y": 421.88
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:44:29.527Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:44:21.059Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
