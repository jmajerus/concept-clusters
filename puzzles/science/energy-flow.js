// Generated from content/puzzles/energy-flow.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "energy-flow",
  "title": "Energy flow in living systems",
  "category": "science",
  "clusters": [
    {
      "id": "photosynthesis",
      "name": "Photosynthesis",
      "color": "teal",
      "fact": "Plants turn sunlight, water, and carbon dioxide into food.",
      "terms": [
        "sunlight",
        "chlorophyll",
        "carbon dioxide"
      ],
      "seeds": [
        "sunlight",
        "chlorophyll"
      ],
      "termInfo": {
        "sunlight": {
          "links": [
            {
              "href": "wiki:Sunlight"
            }
          ]
        },
        "chlorophyll": {
          "text": "The green pigment in plant cells that absorbs light energy to power photosynthesis.",
          "links": [
            {
              "href": "wiki:Chlorophyll"
            }
          ]
        },
        "carbon dioxide": {
          "links": [
            {
              "href": "wiki:Carbon dioxide"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Photosynthesis"
          }
        ]
      }
    },
    {
      "id": "cellular-respiration",
      "name": "Cellular respiration",
      "color": "blue",
      "fact": "Cells break down food to release usable energy as ATP.",
      "terms": [
        "mitochondria",
        "ATP",
        "aerobic"
      ],
      "seeds": [
        "mitochondria",
        "ATP"
      ],
      "termInfo": {
        "mitochondria": {
          "text": "The organelle where cellular respiration happens — often called the cell's powerhouse.",
          "links": [
            {
              "href": "wiki:Mitochondrion"
            }
          ]
        },
        "ATP": {
          "text": "Adenosine triphosphate: the molecule cells use to store and spend usable energy.",
          "links": [
            {
              "href": "wiki:Adenosine triphosphate"
            }
          ]
        },
        "aerobic": {
          "text": "Respiration that requires oxygen — most cellular respiration in animals and plants works this way.",
          "links": [
            {
              "href": "wiki:Cellular respiration"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Cellular respiration"
          }
        ]
      }
    },
    {
      "id": "ecosystems",
      "name": "Ecosystems",
      "color": "amber",
      "fact": "Energy flows through ecosystems along food chains.",
      "terms": [
        "food chain",
        "consumers",
        "decomposers",
        "trophic level"
      ],
      "seeds": [
        "food chain",
        "consumers"
      ],
      "termInfo": {
        "food chain": {
          "links": [
            {
              "href": "wiki:Food chain"
            }
          ]
        },
        "consumers": {
          "links": [
            {
              "href": "wiki:Consumer (food chain)"
            }
          ]
        },
        "decomposers": {
          "text": "Organisms such as fungi and bacteria that break down dead material and release its nutrients again.",
          "links": [
            {
              "href": "wiki:Decomposer"
            }
          ]
        },
        "trophic level": {
          "text": "An organism's position in a food chain — producers, then the consumers that eat them, and so on up the chain.",
          "links": [
            {
              "href": "wiki:Trophic level"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Ecosystem"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "oxygen",
      "term": "oxygen",
      "clusters": [
        0,
        1
      ],
      "fact": "Photosynthesis releases oxygen as a by-product, and aerobic respiration consumes it to get energy out of food.",
      "info": {
        "text": "A gas made of two bonded oxygen atoms (O2) — about a fifth of the air.",
        "links": [
          {
            "href": "wiki:Oxygen"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "aerobic"
      ]
    },
    {
      "id": "glucose",
      "term": "glucose",
      "clusters": [
        0,
        1
      ],
      "fact": "Photosynthesis locks energy into glucose, and respiration takes it apart to release that energy as ATP.",
      "info": {
        "text": "A simple sugar that holds chemical energy in its bonds.",
        "links": [
          {
            "href": "wiki:Glucose"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "ATP"
      ]
    },
    {
      "id": "producers",
      "term": "producers",
      "clusters": [
        0,
        2
      ],
      "fact": "Organisms that photosynthesize are producers — the base of the food chain every other organism feeds from.",
      "info": {
        "text": "An organism that makes its own food from light or chemical energy rather than by eating other organisms.",
        "links": [
          {
            "href": "wiki:Autotroph"
          }
        ]
      },
      "relationKind": "foundation"
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "Trace how energy is captured, transferred, and passed through living systems.",
    "content": {
      "mediaType": "text/markdown",
      "text": "Living systems transform energy rather than create it. Photosynthesis captures light energy in glucose; cellular respiration transfers that chemical energy to ATP, the immediately usable energy currency of cells.\r\n\r\nAt the ecosystem scale, feeding relationships carry stored energy from each level to the one above it, and whatever is never eaten is broken back down and returned to the soil. Energy flows through these levels and is ultimately dissipated as heat, while matter such as carbon is recycled."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
      },
      {
        "name": "Claude Code (Opus 5)",
        "reasoning": "high"
      },
      {
        "name": "Codex (GPT-5.6 Luna)",
        "reasoning": "max"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "energy-flow",
      "puzzleRevision": "fnv1a32:b3a652f3",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:sunlight": {
          "x": 247.77,
          "y": 255.55,
          "pinned": false
        },
        "term:chlorophyll": {
          "x": 195.86,
          "y": 350.08,
          "pinned": false
        },
        "term:carbon dioxide": {
          "x": 322.54,
          "y": 345.94,
          "pinned": false
        },
        "term:mitochondria": {
          "x": 176.9,
          "y": 107.7,
          "pinned": false
        },
        "term:ATP": {
          "x": 264.76,
          "y": 70.91,
          "pinned": false
        },
        "term:aerobic": {
          "x": 99.17,
          "y": 182.46,
          "pinned": false
        },
        "term:food chain": {
          "x": 383.54,
          "y": 126.8,
          "pinned": false
        },
        "term:consumers": {
          "x": 412.77,
          "y": 23,
          "pinned": false
        },
        "term:decomposers": {
          "x": 494.13,
          "y": 98.49,
          "pinned": false
        },
        "term:trophic level": {
          "x": 462.32,
          "y": 217.92,
          "pinned": false
        },
        "term:oxygen": {
          "x": 150.56,
          "y": 259.19,
          "pinned": false
        },
        "term:glucose": {
          "x": 269.59,
          "y": 162.83,
          "pinned": false
        },
        "term:producers": {
          "x": 345.43,
          "y": 227.69,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1667.96,
        "score": 1667.9630674866671
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:20:45.362Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "energy-flow",
      "puzzleRevision": "fnv1a32:b3a652f3",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 183.22,
          "pinned": false
        },
        "cluster:1": {
          "x": 700.18,
          "y": 385.39,
          "pinned": false
        },
        "cluster:2": {
          "x": 259.82,
          "y": 385.39,
          "pinned": false
        }
      },
      "bridges": {
        "term:oxygen": {
          "x": 553.32,
          "y": 321.07,
          "pinned": false
        },
        "term:glucose": {
          "x": 601.59,
          "y": 271.78,
          "pinned": false
        },
        "term:producers": {
          "x": 395.78,
          "y": 295.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "sunlight",
          "chlorophyll",
          "carbon dioxide"
        ],
        "cluster:1": [
          "mitochondria",
          "ATP",
          "aerobic"
        ],
        "cluster:2": [
          "food chain",
          "consumers",
          "decomposers",
          "trophic level"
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
        "totalLength": 325.05179340443834
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:20:48.027Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "energy-flow",
      "puzzleRevision": "fnv1a32:b3a652f3",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:sunlight": {
          "x": 199.94,
          "y": 157.35
        },
        "term:chlorophyll": {
          "x": 235.31,
          "y": 51.24
        },
        "term:carbon dioxide": {
          "x": 362.73,
          "y": 22
        },
        "term:mitochondria": {
          "x": 790.77,
          "y": 489.21
        },
        "term:ATP": {
          "x": 537.86,
          "y": 380.8
        },
        "term:aerobic": {
          "x": 573.96,
          "y": 305.48
        },
        "term:food chain": {
          "x": 312.49,
          "y": 555.29
        },
        "term:consumers": {
          "x": 201.23,
          "y": 543.93
        },
        "term:decomposers": {
          "x": 136.73,
          "y": 448.73
        },
        "term:trophic level": {
          "x": 183.85,
          "y": 330.15
        },
        "term:oxygen": {
          "x": 513.37,
          "y": 234.99
        },
        "term:glucose": {
          "x": 479.16,
          "y": 321.41
        },
        "term:producers": {
          "x": 322.69,
          "y": 284.99
        },
        "cluster:0": {
          "x": 342.66,
          "y": 160.71
        },
        "cluster:1": {
          "x": 657.85,
          "y": 413.85
        },
        "cluster:2": {
          "x": 302.71,
          "y": 412.65
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:20:50.855Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:20:42.127Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
