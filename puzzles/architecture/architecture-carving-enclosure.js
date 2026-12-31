// Generated from content/puzzles/architecture-carving-enclosure.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-carving-enclosure",
  "title": "Carving and Enclosing: Mass, Void, and Threshold",
  "category": "architecture",
  "subcategories": {
    "architecture": "form-and-space"
  },
  "info": {
    "text": "How architects make rooms from raw matter: adding and subtracting mass to carve voids, then drawing walls, gates, and thresholds that divide space into inside and outside.",
    "citations": [
      {
        "title": "Space (architecture) -- Wikipedia on space as the void of enclosed interior volume",
        "url": "https://en.wikipedia.org/wiki/Space_(architecture)"
      },
      {
        "title": "Designing the Threshold: A Close Reading of Olafur Eliasson's Approach to 'Inside' and 'Outside'",
        "url": "https://scholarhub.ui.ac.id/interiority/vol2/iss1/4/"
      }
    ]
  },
  "clusters": [
    {
      "id": "mass-and-void",
      "name": "Mass and Void",
      "color": "teal",
      "fact": "Architects treat solid matter and empty void as two building materials, adding mass or subtracting openings to shape occupiable emptiness.",
      "terms": [
        "addition",
        "extrusion",
        "mass",
        "solid",
        "subtraction",
        "void"
      ],
      "seeds": [
        "mass",
        "void"
      ],
      "termInfo": {
        "addition": "Placing volumes together so their massing composes the whole.",
        "extrusion": "Stretching one profile along a path to generate walls, vaults, and bars of space.",
        "mass": "The solid material of a building, shaped and arranged to enclose space.",
        "solid": "Matter that is full rather than hollow; the positive to void's negative.",
        "subtraction": "Removing matter to make occupiable emptiness: cutting courts, niches, and openings.",
        "void": "Emptiness treated as a building material: rooms, courts, and openings carved from mass."
      }
    },
    {
      "id": "enclosure-and-threshold",
      "name": "Enclosure and Threshold",
      "color": "blue",
      "fact": "A wall divides space into an inside and an outside, and gates, colonnades, facades, and courtyards stage the act of crossing between them.",
      "terms": [
        "colonnade",
        "courtyard",
        "facade",
        "gate",
        "threshold",
        "wall"
      ],
      "seeds": [
        "threshold",
        "wall"
      ],
      "termInfo": {
        "colonnade": "A row of columns carrying a roof, edging open space with a permeable boundary.",
        "courtyard": "An outdoor room walled by building, open only to the sky.",
        "facade": "A building's outer face, announcing the boundary between street and interior.",
        "gate": "A controlled opening that admits entry and marks arrival.",
        "threshold": "The charged line of crossing between inside and outside, often thickened into steps, gates, or porches.",
        "wall": "The plane that divides inside from outside and carries a building's openings."
      }
    }
  ],
  "bridges": [
    {
      "term": "cloister",
      "clusters": [
        0,
        1
      ],
      "fact": "A cloister is a void subtracted from a monastery's mass that works as a walled outdoor room, open to the sky yet fully enclosed."
    },
    {
      "term": "portal",
      "clusters": [
        0,
        1
      ],
      "fact": "A portal is a void cut through solid wall mass that frames the moment of crossing from outside to inside."
    }
  ],
  "lenses": [
    {
      "id": "matter-not-operation",
      "prompt": "Which two terms name the solid stuff of building rather than something done to it?",
      "explanation": "Mass and solid name matter as material. Subtraction, addition, and extrusion are operations performed on it, and void is the resulting emptiness.",
      "targets": [
        "mass",
        "solid"
      ],
      "reasons": {
        "mass": "The material itself, arranged to enclose space.",
        "solid": "Matter that is full, the positive to void's negative."
      }
    },
    {
      "id": "boundary-places",
      "prompt": "Which two terms name boundary-places you can stand inside, not just pass through?",
      "explanation": "A courtyard is an outdoor room and a colonnade a roofed walk you occupy along an edge. Gates and thresholds are passed through rather than inhabited, and walls and facades are surfaces, not places.",
      "targets": [
        "colonnade",
        "courtyard"
      ],
      "reasons": {
        "colonnade": "A roofed edge-walk that holds people along open space.",
        "courtyard": "A walled outdoor room open to the sky."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-moving-through-light",
        "reason": "Continue from making enclosed space to moving through it: paths, sequences, light, and measure."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Every room begins as a decision about matter: how much to pile up, and exactly which parts to leave empty. Walls, courts, and openings are all answers to that one question, tuned over centuries of building.\r\n\r\nThe other decision is the boundary. A wall does more than hold up a roof -- it declares an inside and an outside, then softens that verdict with gates, shaded walks, and courts that belong to both. Carving emptiness and drawing the line is where architecture starts."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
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
      "puzzleId": "architecture-carving-enclosure",
      "puzzleRevision": "fnv1a32:c2688e1e",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:addition": {
          "x": 192.91,
          "y": 251.18,
          "pinned": false
        },
        "term:extrusion": {
          "x": 149.93,
          "y": 159.17,
          "pinned": false
        },
        "term:mass": {
          "x": 278.25,
          "y": 242.35,
          "pinned": false
        },
        "term:solid": {
          "x": 240.47,
          "y": 176.01,
          "pinned": false
        },
        "term:subtraction": {
          "x": 303.42,
          "y": 100.39,
          "pinned": false
        },
        "term:void": {
          "x": 330.96,
          "y": 191.56,
          "pinned": false
        },
        "term:colonnade": {
          "x": 447.93,
          "y": 254.79,
          "pinned": false
        },
        "term:courtyard": {
          "x": 507.22,
          "y": 341.08,
          "pinned": false
        },
        "term:facade": {
          "x": 467.84,
          "y": 427.81,
          "pinned": false
        },
        "term:gate": {
          "x": 388.89,
          "y": 437,
          "pinned": false
        },
        "term:threshold": {
          "x": 402.85,
          "y": 349.29,
          "pinned": false
        },
        "term:wall": {
          "x": 327.38,
          "y": 397.46,
          "pinned": false
        },
        "term:cloister": {
          "x": 276.81,
          "y": 328.14,
          "pinned": false
        },
        "term:portal": {
          "x": 353.57,
          "y": 267.78,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1573.18,
        "score": 1573.181356404056
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:48:42.550Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-carving-enclosure",
      "puzzleRevision": "fnv1a32:c2688e1e",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 169.19,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 466.81,
          "pinned": false
        }
      },
      "bridges": {
        "term:cloister": {
          "x": 558,
          "y": 318,
          "pinned": false
        },
        "term:portal": {
          "x": 402,
          "y": 318,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "addition",
          "extrusion",
          "mass",
          "solid",
          "subtraction",
          "void"
        ],
        "cluster:1": [
          "colonnade",
          "courtyard",
          "facade",
          "gate",
          "threshold",
          "wall"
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
        "totalLength": 158.9183511871747
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:48:44.699Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-carving-enclosure",
      "puzzleRevision": "fnv1a32:c2688e1e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:addition": {
          "x": 358.74,
          "y": 122.69
        },
        "term:extrusion": {
          "x": 389.16,
          "y": 22
        },
        "term:mass": {
          "x": 472.19,
          "y": 63.13
        },
        "term:solid": {
          "x": 540.95,
          "y": 22
        },
        "term:subtraction": {
          "x": 642.01,
          "y": 38.16
        },
        "term:void": {
          "x": 631.77,
          "y": 136.88
        },
        "term:colonnade": {
          "x": 638.74,
          "y": 463.56
        },
        "term:courtyard": {
          "x": 641.11,
          "y": 572.24
        },
        "term:facade": {
          "x": 541.95,
          "y": 570.33
        },
        "term:gate": {
          "x": 463.32,
          "y": 598
        },
        "term:threshold": {
          "x": 380.41,
          "y": 556.31
        },
        "term:wall": {
          "x": 353.15,
          "y": 467.45
        },
        "term:cloister": {
          "x": 537.7,
          "y": 292.26
        },
        "term:portal": {
          "x": 441.61,
          "y": 292.92
        },
        "cluster:0": {
          "x": 505.29,
          "y": 163.34
        },
        "cluster:1": {
          "x": 488.19,
          "y": 437.44
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:48:46.827Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:48:40.290Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
