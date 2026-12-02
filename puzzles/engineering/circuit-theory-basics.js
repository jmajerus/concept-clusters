// Generated from content/puzzles/circuit-theory-basics.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "circuit-theory-basics",
  "title": "Circuit Theory Basics",
  "category": "engineering",
  "subcategories": {
    "engineering": "electronics"
  },
  "tags": [
    "electronics",
    "circuits"
  ],
  "info": {
    "text": "Basic circuit analysis relates electrical quantities to component behavior, then uses network laws and connection patterns to solve for unknown voltages and currents.",
    "links": [
      {
        "href": "wiki:Electrical network"
      }
    ]
  },
  "clusters": [
    {
      "id": "electrical-quantities",
      "name": "Electrical quantities",
      "color": "teal",
      "fact": "Voltage is energy per unit charge, current is charge flow per unit time, resistance relates voltage to current, and electric power measures the rate at which a circuit transfers energy.",
      "terms": [
        "voltage",
        "current",
        "resistance",
        "electric power"
      ],
      "seeds": [
        "voltage",
        "current"
      ],
      "termInfo": {
        "voltage": "Electric potential difference: the change in potential energy per unit charge between two points.",
        "current": "The rate at which electric charge passes through a surface or circuit element.",
        "resistance": "A measure of how strongly an element opposes electric current; for an ohmic element, R = V/I.",
        "electric power": {
          "text": "The rate of electrical energy transfer; for a circuit element, P = VI under the passive sign convention.",
          "links": [
            {
              "href": "wiki:Electric power"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Electricity"
          }
        ]
      }
    },
    {
      "id": "common-circuit-elements",
      "name": "Common circuit elements",
      "color": "blue",
      "fact": "A resistor dissipates energy, a capacitor stores energy in an electric field, an inductor stores energy in a magnetic field, and an ideal voltage source maintains a specified potential difference.",
      "terms": [
        "resistor",
        "capacitor",
        "inductor",
        "voltage source"
      ],
      "seeds": [
        "resistor",
        "capacitor"
      ],
      "termInfo": {
        "resistor": "A two-terminal element whose defining electrical quantity is resistance.",
        "capacitor": "An element that stores separated electric charge and energy in an electric field.",
        "inductor": "An element that stores energy in the magnetic field produced by its current.",
        "voltage source": "An active element that maintains a voltage between its terminals, ideally independent of the current drawn."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Electronic component"
          }
        ]
      }
    },
    {
      "id": "analysis-laws-and-conventions",
      "name": "Analysis laws and conventions",
      "color": "amber",
      "fact": "Ohm's law describes an ideal resistor, Kirchhoff's laws constrain currents at nodes and voltages around loops, and the passive sign convention keeps the direction of energy transfer consistent.",
      "terms": [
        "Ohm's law",
        "Kirchhoff's current law",
        "Kirchhoff's voltage law",
        "passive sign convention"
      ],
      "seeds": [
        "Ohm's law",
        "Kirchhoff's current law"
      ],
      "termInfo": {
        "Ohm's law": "For an ideal resistor, voltage equals current times resistance: V = IR.",
        "Kirchhoff's current law": "The algebraic sum of currents at a node is zero, expressing conservation of charge.",
        "Kirchhoff's voltage law": "The algebraic sum of voltage rises and drops around a closed loop is zero.",
        "passive sign convention": {
          "text": "A reference convention in which current entering an element's positive-voltage terminal gives positive absorbed power.",
          "links": [
            {
              "href": "wiki:Passive sign convention"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Kirchhoff's circuit laws"
          }
        ]
      }
    },
    {
      "id": "connections-and-reductions",
      "name": "Connections and reductions",
      "color": "magenta",
      "fact": "Series elements share one current path and parallel elements share the same two nodes; those patterns produce voltage dividers, current dividers, and simpler equivalent circuits.",
      "terms": [
        "series connection",
        "parallel connection",
        "voltage divider",
        "current divider"
      ],
      "seeds": [
        "series connection",
        "parallel connection"
      ],
      "termInfo": {
        "series connection": "A connection in which elements lie on a single unbranched path and therefore carry the same current.",
        "parallel connection": "A connection in which elements share the same pair of nodes and therefore have the same voltage.",
        "voltage divider": "A series network whose total voltage is divided among its elements in proportion to their resistances or impedances.",
        "current divider": "A parallel network whose total current splits among branches according to their conductances or admittances."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Series and parallel circuits"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "power-dissipation",
      "term": "power dissipation",
      "clusters": [
        0,
        1
      ],
      "fact": "Power dissipation connects circuit quantities to physical components: a resistor converts electrical energy into heat at a rate that can be written as VI, I²R, or V²/R.",
      "info": {
        "text": "The conversion of electrical energy into heat or another nonrecoverable form inside a component.",
        "links": [
          {
            "href": "wiki:Joule heating"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "electric power",
        "resistor"
      ]
    },
    {
      "id": "node",
      "term": "node",
      "clusters": [
        2,
        3
      ],
      "fact": "A node connects analysis laws to circuit topology: Kirchhoff's current law is written at a node, and elements in parallel are defined by sharing the same two nodes.",
      "info": {
        "text": "A set of directly connected points that all share the same electric potential in an ideal circuit model.",
        "links": [
          {
            "href": "wiki:Node (circuits)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "Kirchhoff's current law",
        "parallel connection"
      ]
    },
    {
      "id": "equivalent-resistance",
      "term": "equivalent resistance",
      "clusters": [
        1,
        3
      ],
      "fact": "Equivalent resistance replaces a resistor network with one resistor that presents the same terminal voltage-current relationship; series resistances add, while parallel conductances add.",
      "info": {
        "text": "The resistance of a single resistor that would behave like a larger network when viewed from the same two terminals.",
        "links": [
          {
            "href": "wiki:Series and parallel circuits"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "resistor",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "energy-path",
      "prompt": "Which concepts trace how a circuit supplies, transfers, stores, or dissipates energy?",
      "explanation": "A source can deliver electrical energy, power measures its transfer rate, capacitors and inductors store it in fields, and resistors irreversibly convert part of it to heat. This energy view cuts across the quantities and component clusters.",
      "targets": [
        "voltage source",
        "electric power",
        "resistor",
        "capacitor",
        "inductor",
        "power dissipation"
      ],
      "reasons": {
        "voltage source": "It can supply electrical energy by maintaining a potential difference that drives current.",
        "electric power": "It measures the rate at which energy is delivered to or absorbed by an element.",
        "resistor": "It converts electrical energy into heat rather than storing it for later return.",
        "capacitor": "It stores recoverable energy in an electric field.",
        "inductor": "It stores recoverable energy in a magnetic field.",
        "power dissipation": "It names the irreversible energy-conversion role most strongly associated with resistance."
      }
    },
    {
      "id": "topology-constrains-quantities",
      "prompt": "Which concepts show how circuit connections constrain voltages and currents before any arithmetic begins?",
      "explanation": "Topology creates equalities and conservation equations: series elements share current, parallel elements share voltage, current balances at nodes, and voltage balances around loops. Recognizing those constraints is the structural step in circuit analysis.",
      "targets": [
        "current",
        "voltage",
        "Kirchhoff's current law",
        "Kirchhoff's voltage law",
        "series connection",
        "parallel connection"
      ],
      "reasons": {
        "current": "A single unbranched series path forces the same current through each element on it.",
        "voltage": "Elements connected across the same two nodes must have the same voltage.",
        "Kirchhoff's current law": "It turns the way branches meet into an equation balancing their currents.",
        "Kirchhoff's voltage law": "It turns a closed path into an equation balancing voltage rises and drops.",
        "series connection": "Its unbranched topology creates a shared-current constraint.",
        "parallel connection": "Its shared-node topology creates a shared-voltage constraint."
      }
    },
    {
      "id": "reduce-a-resistor-network",
      "prompt": "Which concepts let you replace a resistor network with a simpler voltage-current relationship?",
      "explanation": "Ohm's law defines each resistor's voltage-current relationship, while series and parallel rules combine those relationships into one equivalent resistance. The reduced network preserves what the rest of the circuit sees at its terminals.",
      "targets": [
        "resistance",
        "Ohm's law",
        "series connection",
        "parallel connection",
        "equivalent resistance"
      ],
      "reasons": {
        "resistance": "It is the parameter retained when a resistor network is reduced to one element.",
        "Ohm's law": "It supplies the voltage-current relation that both the original and equivalent networks must obey.",
        "series connection": "Series resistances combine by direct addition.",
        "parallel connection": "Parallel resistances combine by adding their reciprocals, or equivalently their conductances.",
        "equivalent resistance": "It is the single value that reproduces the original network's terminal behavior."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "microcontroller-families",
        "reason": "Compare several major microcontroller families after reviewing the circuit quantities and laws that surround every MCU on a board."
      },
      {
        "id": "microcontroller-applications",
        "reason": "See how programmable devices use circuit inputs and outputs to measure, control, communicate, and interact with people."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Follow charge and energy through a divider",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Connect two equal resistors in series across an ideal 6 V source. The current has one path, so the same current passes through both resistors. Ohm's law relates a resistor's voltage drop to that current and its resistance. Equal resistances therefore have equal drops. Kirchhoff's voltage law requires the drops around the loop to balance the source, giving 3 V across each resistor.\n\nA node joins circuit elements at a common potential. Attach another resistor across the lower resistor and the two parallel branches share a voltage. Kirchhoff's current law balances the currents entering and leaving their junction. The parallel pair has a lower equivalent resistance than the original lower resistor, so the midpoint voltage falls. A voltage divider is sensitive to its load.\n\nCurrent measures charge per unit time and voltage measures energy per unit charge. Their product is power. Under the passive sign convention, current entering the positive terminal gives positive absorbed power. A resistor dissipates energy as heat. Capacitors and inductors can store energy in electric and magnetic fields, respectively, and return it later."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6.2 Astra)",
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
      "puzzleId": "circuit-theory-basics",
      "puzzleRevision": "fnv1a32:a445fde9",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:voltage": {
          "x": 201.9,
          "y": 315.82,
          "pinned": false
        },
        "term:current": {
          "x": 110.04,
          "y": 309.26,
          "pinned": false
        },
        "term:resistance": {
          "x": 162.4,
          "y": 222.26,
          "pinned": false
        },
        "term:electric power": {
          "x": 285.04,
          "y": 237.61,
          "pinned": false
        },
        "term:resistor": {
          "x": 355.56,
          "y": 491.19,
          "pinned": false
        },
        "term:capacitor": {
          "x": 388.44,
          "y": 587.26,
          "pinned": false
        },
        "term:inductor": {
          "x": 289.56,
          "y": 564.18,
          "pinned": false
        },
        "term:voltage source": {
          "x": 243.59,
          "y": 456.26,
          "pinned": false
        },
        "term:Ohm's law": {
          "x": 620.43,
          "y": 23,
          "pinned": false
        },
        "term:Kirchhoff's current law": {
          "x": 636.69,
          "y": 170.8,
          "pinned": false
        },
        "term:Kirchhoff's voltage law": {
          "x": 477.04,
          "y": 62.55,
          "pinned": false
        },
        "term:passive sign convention": {
          "x": 769.02,
          "y": 30.45,
          "pinned": false
        },
        "term:series connection": {
          "x": 653.58,
          "y": 546.79,
          "pinned": false
        },
        "term:parallel connection": {
          "x": 633.01,
          "y": 386.71,
          "pinned": false
        },
        "term:voltage divider": {
          "x": 793.64,
          "y": 597,
          "pinned": false
        },
        "term:current divider": {
          "x": 771.66,
          "y": 456.22,
          "pinned": false
        },
        "term:power dissipation": {
          "x": 356.65,
          "y": 364.45,
          "pinned": false
        },
        "term:node": {
          "x": 700.99,
          "y": 287.28,
          "pinned": false
        },
        "term:equivalent resistance": {
          "x": 494.9,
          "y": 492.54,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2866.91,
        "score": 2866.9110027110105
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:31.721Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "circuit-theory-basics",
      "puzzleRevision": "fnv1a32:a445fde9",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 810.19,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 572.09,
          "pinned": false
        },
        "cluster:2": {
          "x": 239.81,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 223.91,
          "pinned": false
        }
      },
      "bridges": {
        "term:power dissipation": {
          "x": 722.75,
          "y": 540.2,
          "pinned": false
        },
        "term:node": {
          "x": 362.51,
          "y": 262.91,
          "pinned": false
        },
        "term:equivalent resistance": {
          "x": 525,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "voltage",
          "current",
          "resistance",
          "electric power"
        ],
        "cluster:1": [
          "resistor",
          "capacitor",
          "inductor",
          "voltage source"
        ],
        "cluster:2": [
          "Ohm's law",
          "Kirchhoff's current law",
          "Kirchhoff's voltage law",
          "passive sign convention"
        ],
        "cluster:3": [
          "series connection",
          "parallel connection",
          "voltage divider",
          "current divider"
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
        "totalLength": 315.72997509665095
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:33.823Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "circuit-theory-basics",
      "puzzleRevision": "fnv1a32:a445fde9",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:voltage": {
          "x": 115.8,
          "y": 476.04
        },
        "term:current": {
          "x": 62.87,
          "y": 352.24
        },
        "term:resistance": {
          "x": 83.95,
          "y": 249.06
        },
        "term:electric power": {
          "x": 325.51,
          "y": 261.77
        },
        "term:resistor": {
          "x": 496.06,
          "y": 160.16
        },
        "term:capacitor": {
          "x": 227.17,
          "y": 22
        },
        "term:inductor": {
          "x": 480.83,
          "y": 22
        },
        "term:voltage source": {
          "x": 599.01,
          "y": 22
        },
        "term:Ohm's law": {
          "x": 721.95,
          "y": 22
        },
        "term:Kirchhoff's current law": {
          "x": 742.37,
          "y": 404.87
        },
        "term:Kirchhoff's voltage law": {
          "x": 867.55,
          "y": 58.46
        },
        "term:passive sign convention": {
          "x": 867.55,
          "y": 255.39
        },
        "term:series connection": {
          "x": 656.42,
          "y": 598
        },
        "term:parallel connection": {
          "x": 566.51,
          "y": 459.35
        },
        "term:voltage divider": {
          "x": 497.06,
          "y": 598
        },
        "term:current divider": {
          "x": 245.33,
          "y": 598
        },
        "term:power dissipation": {
          "x": 201.03,
          "y": 178.31
        },
        "term:node": {
          "x": 607.64,
          "y": 342.57
        },
        "term:equivalent resistance": {
          "x": 481.87,
          "y": 302.66
        },
        "cluster:0": {
          "x": 202.22,
          "y": 365.93
        },
        "cluster:1": {
          "x": 359.57,
          "y": 97.38
        },
        "cluster:2": {
          "x": 662.36,
          "y": 196.41
        },
        "cluster:3": {
          "x": 372.95,
          "y": 470.2
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:40:35.753Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:40:29.547Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
