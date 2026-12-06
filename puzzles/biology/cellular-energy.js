// Generated from content/puzzles/cellular-energy.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "cellular-energy",
  "title": "How a cell captures and spends energy",
  "category": "biology",
  "subcategories": {
    "biology": "foundations"
  },
  "info": {
    "text": "The two processes at the centre of a cell's energy budget — building sugar from light, and taking it apart again — and the molecules that carry energy between them.",
    "citations": [
      {
        "title": "Biology 2e, 8.1: Overview of Photosynthesis",
        "publisher": "OpenStax, Rice University",
        "url": "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis"
      },
      {
        "title": "Biology 2e, Chapter 7: Cellular Respiration",
        "publisher": "OpenStax, Rice University",
        "url": "https://openstax.org/books/biology-2e/pages/7-chapter-summary"
      }
    ]
  },
  "clusters": [
    {
      "id": "capturing-light",
      "name": "Capturing light",
      "color": "teal",
      "fact": "Light energy is absorbed by a pigment and used to build sugar from air and water.",
      "terms": [
        "sunlight",
        "chlorophyll",
        "chloroplast",
        "thylakoid",
        "light-dependent reactions",
        "Calvin cycle",
        "stomata"
      ],
      "seeds": [
        "sunlight",
        "chlorophyll"
      ],
      "termInfo": {
        "sunlight": {
          "text": "The energy source for nearly all life on Earth, arriving as light that a pigment can absorb.",
          "links": [
            {
              "href": "wiki:Sunlight"
            }
          ]
        },
        "chlorophyll": {
          "text": "The green pigment that absorbs light energy and starts the whole process.",
          "links": [
            {
              "href": "wiki:Chlorophyll"
            }
          ]
        },
        "chloroplast": {
          "text": "The organelle this all happens inside, with its own folded internal membranes.",
          "links": [
            {
              "href": "wiki:Chloroplast"
            }
          ]
        },
        "thylakoid": {
          "text": "The stacked internal membrane where light is actually absorbed and the first energy captured.",
          "links": [
            {
              "href": "wiki:Thylakoid"
            }
          ]
        },
        "light-dependent reactions": "The first stage: light is absorbed and its energy loaded onto carrier molecules.",
        "Calvin cycle": {
          "text": "The second stage: that captured energy is spent building sugar, with no light needed directly.",
          "links": [
            {
              "href": "wiki:Calvin cycle"
            }
          ]
        },
        "stomata": {
          "text": "Adjustable pores on a leaf's surface that let gases pass in and out.",
          "links": [
            {
              "href": "wiki:Stoma"
            }
          ]
        }
      },
      "info": {
        "text": "Capture happens in two stages: one that needs light, and one that spends what the first stage stored.",
        "links": [
          {
            "href": "wiki:Photosynthesis"
          }
        ]
      }
    },
    {
      "id": "releasing-energy",
      "name": "Releasing stored energy",
      "color": "blue",
      "fact": "Food is dismantled in stages, and how much energy is recovered depends on whether oxygen is available.",
      "terms": [
        "mitochondria",
        "fermentation",
        "glycolysis",
        "citric acid cycle",
        "oxidative phosphorylation",
        "aerobic",
        "anaerobic"
      ],
      "seeds": [
        "mitochondria",
        "fermentation"
      ],
      "termInfo": {
        "mitochondria": {
          "text": "The organelle where the oxygen-using stages take place — often called the cell's powerhouse.",
          "links": [
            {
              "href": "wiki:Mitochondria"
            }
          ]
        },
        "fermentation": {
          "text": "Getting energy from food without oxygen, at a far lower yield — what makes bread rise and milk sour.",
          "links": [
            {
              "href": "wiki:Fermentation"
            }
          ]
        },
        "glycolysis": {
          "text": "The opening stage, splitting sugar out in the cell fluid; it needs no oxygen at all.",
          "links": [
            {
              "href": "wiki:Glycolysis"
            }
          ]
        },
        "citric acid cycle": {
          "text": "The stage that strips the remaining energy off what the first stage left, loading it onto carriers.",
          "links": [
            {
              "href": "wiki:Citric acid cycle"
            }
          ]
        },
        "oxidative phosphorylation": {
          "text": "The final stage, where those carriers are unloaded and most of the energy is actually captured.",
          "links": [
            {
              "href": "wiki:Oxidative phosphorylation"
            }
          ]
        },
        "aerobic": {
          "text": "Requiring oxygen — by far the higher-yield route, and the one most cells use when they can.",
          "links": [
            {
              "href": "wiki:Cellular respiration"
            }
          ]
        },
        "anaerobic": {
          "text": "Proceeding without oxygen — the fallback when none is available.",
          "links": [
            {
              "href": "wiki:Anaerobic respiration"
            }
          ]
        }
      },
      "info": "Release happens in steps rather than one burst, because letting a sugar's energy go all at once would lose most of it as heat."
    },
    {
      "id": "energy-carriers",
      "name": "What carries the energy",
      "color": "amber",
      "fact": "A cell does not move energy loose; it moves molecules that hold it and hand it on.",
      "terms": [
        "ADP",
        "redox reaction",
        "electron carrier"
      ],
      "seeds": [
        "ADP",
        "redox reaction"
      ],
      "termInfo": {
        "ADP": {
          "text": "The spent form, waiting to be recharged once its energy has been handed over.",
          "links": [
            {
              "href": "wiki:Adenosine diphosphate"
            }
          ]
        },
        "redox reaction": {
          "text": "A transfer of electrons from one molecule to another — how energy actually moves at this scale.",
          "links": [
            {
              "href": "wiki:Redox"
            }
          ]
        },
        "electron carrier": "A molecule that picks up high-energy electrons at one step and drops them off at another."
      },
      "info": "Energy never travels loose through a cell. It is always held by a molecule, handed on, and eventually spent."
    }
  ],
  "bridges": [
    {
      "id": "glucose",
      "term": "glucose",
      "clusters": [
        0,
        1
      ],
      "fact": "Photosynthesis locks energy into glucose, and respiration takes it apart to release that energy again.",
      "info": {
        "text": "A simple sugar that holds chemical energy in its bonds.",
        "links": [
          {
            "href": "wiki:Glucose"
          }
        ]
      },
      "relationKind": "dynamic"
    },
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
      "id": "carbon-dioxide",
      "term": "carbon dioxide",
      "clusters": [
        0,
        1
      ],
      "fact": "The return leg of the same trade: carbon dioxide is built into sugar by the Calvin cycle and released again when food is broken down.",
      "info": {
        "text": "A gas of one carbon atom bonded to two oxygen atoms, and the source of the carbon in every sugar a plant builds.",
        "links": [
          {
            "href": "wiki:Carbon dioxide"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Calvin cycle",
        null
      ]
    },
    {
      "id": "atp",
      "term": "ATP",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "Both processes end by loading energy onto the same molecule, and it is what every other part of the cell actually spends.",
      "info": {
        "text": "Adenosine triphosphate: the molecule cells use to store and spend usable energy.",
        "links": [
          {
            "href": "wiki:Adenosine triphosphate"
          }
        ]
      },
      "relationKind": "foundation"
    }
  ],
  "lenses": [
    {
      "id": "places-not-processes",
      "prompt": "Which terms name a physical structure you could point to, rather than a process that happens?",
      "explanation": "Three of these are structures inside a cell and one is a pore on a leaf's surface, but all four are things with a location. The rest name processes: the light-dependent reactions, the Calvin cycle, glycolysis, the citric acid cycle and oxidative phosphorylation are all sequences of events, and fermentation is a route rather than a place. Sorting structure from process first makes the stages much easier to keep straight, because each process then has somewhere to happen.",
      "targets": [
        "chloroplast",
        "thylakoid",
        "stomata",
        "mitochondria"
      ]
    },
    {
      "id": "no-oxygen-needed",
      "prompt": "Which terms name a stage or route that proceeds with no oxygen at all?",
      "explanation": "Glycolysis runs in the cell fluid and needs no oxygen, which is why every kind of cell can do it; fermentation is what follows when there is no oxygen to continue with, at a fraction of the energy yield. The citric acid cycle and oxidative phosphorylation both depend on oxygen at the end of the line. Anaerobic is excluded on purpose: it names the condition of having no oxygen rather than a stage or route that runs under it.",
      "targets": [
        "glycolysis",
        "fermentation"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "How a cell captures energy from light, how it releases energy from food, and why the two are near-opposites.",
    "content": {
      "mediaType": "text/markdown",
      "text": "Two processes sit at the centre of a cell's energy budget, and they are close to exact opposites. One uses light to build sugar out of air and water. The other takes sugar apart to get that energy back out.\r\n\r\nThat symmetry is easy to misread. Releasing energy from food is not the animal counterpart of capturing it from light — it is what nearly every living cell does, constantly, including every cell in a leaf. What differs between organisms is not whether they spend energy but whether they can also capture it. A plant does both at once; an animal only ever spends.\r\n\r\nBoth work in stages rather than in a single step. Letting a sugar's energy go all at once would lose most of it as heat, so each stage hands what it recovers to a molecule built to hold it, and those molecules hand it on again until the energy reaches a form the rest of the cell can actually spend."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude Code (Opus 5)",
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
      "puzzleId": "cellular-energy",
      "puzzleRevision": "fnv1a32:6ce1bb02",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:sunlight": {
          "x": 530.36,
          "y": 329.8,
          "pinned": false
        },
        "term:chlorophyll": {
          "x": 621.31,
          "y": 271.81,
          "pinned": false
        },
        "term:chloroplast": {
          "x": 735.33,
          "y": 299.31,
          "pinned": false
        },
        "term:thylakoid": {
          "x": 519.51,
          "y": 227.6,
          "pinned": false
        },
        "term:light-dependent reactions": {
          "x": 661.06,
          "y": 431.73,
          "pinned": false
        },
        "term:Calvin cycle": {
          "x": 506.47,
          "y": 523.48,
          "pinned": false
        },
        "term:stomata": {
          "x": 601.43,
          "y": 574.58,
          "pinned": false
        },
        "term:mitochondria": {
          "x": 369.89,
          "y": 368.93,
          "pinned": false
        },
        "term:fermentation": {
          "x": 307.03,
          "y": 475.36,
          "pinned": false
        },
        "term:glycolysis": {
          "x": 252.64,
          "y": 371.45,
          "pinned": false
        },
        "term:citric acid cycle": {
          "x": 138.89,
          "y": 302.44,
          "pinned": false
        },
        "term:oxidative phosphorylation": {
          "x": 299.38,
          "y": 220.27,
          "pinned": false
        },
        "term:aerobic": {
          "x": 432.56,
          "y": 467.08,
          "pinned": false
        },
        "term:anaerobic": {
          "x": 193.69,
          "y": 461.76,
          "pinned": false
        },
        "term:ADP": {
          "x": 535.09,
          "y": 143.23,
          "pinned": false
        },
        "term:redox reaction": {
          "x": 636.6,
          "y": 145.98,
          "pinned": false
        },
        "term:electron carrier": {
          "x": 546.06,
          "y": 35.95,
          "pinned": false
        },
        "term:glucose": {
          "x": 443.69,
          "y": 308.29,
          "pinned": false
        },
        "term:oxygen": {
          "x": 480.15,
          "y": 407,
          "pinned": false
        },
        "term:carbon dioxide": {
          "x": 386.89,
          "y": 577.82,
          "pinned": false
        },
        "term:ATP": {
          "x": 435.28,
          "y": 211.24,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3675.41,
        "score": 3675.406123675213
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:10:04.337Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "cellular-energy",
      "puzzleRevision": "fnv1a32:6ce1bb02",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 738.2,
          "y": 320.5,
          "pinned": false
        },
        "cluster:1": {
          "x": 311.8,
          "y": 320.5,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 553,
          "pinned": false
        }
      },
      "bridges": {
        "term:glucose": {
          "x": 525,
          "y": 320.5,
          "pinned": false
        },
        "term:oxygen": {
          "x": 525,
          "y": 269.5,
          "pinned": false
        },
        "term:carbon dioxide": {
          "x": 525,
          "y": 216.5,
          "pinned": false
        },
        "term:ATP": {
          "x": 525,
          "y": 426,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "sunlight",
          "chlorophyll",
          "chloroplast",
          "thylakoid",
          "light-dependent reactions",
          "Calvin cycle",
          "stomata"
        ],
        "cluster:1": [
          "mitochondria",
          "fermentation",
          "glycolysis",
          "citric acid cycle",
          "oxidative phosphorylation",
          "aerobic",
          "anaerobic"
        ],
        "cluster:2": [
          "ADP",
          "redox reaction",
          "electron carrier"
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
        "totalLength": 564.52375886387
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:10:06.683Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "cellular-energy",
      "puzzleRevision": "fnv1a32:6ce1bb02",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:sunlight": {
          "x": 746.56,
          "y": 285.38
        },
        "term:chlorophyll": {
          "x": 844.99,
          "y": 338.46
        },
        "term:chloroplast": {
          "x": 812.87,
          "y": 455.44
        },
        "term:thylakoid": {
          "x": 857.3,
          "y": 561.48
        },
        "term:light-dependent reactions": {
          "x": 698.8,
          "y": 575.24
        },
        "term:Calvin cycle": {
          "x": 555.83,
          "y": 408.95
        },
        "term:stomata": {
          "x": 556.03,
          "y": 520.79
        },
        "term:mitochondria": {
          "x": 226.17,
          "y": 429.19
        },
        "term:fermentation": {
          "x": 84.73,
          "y": 426.96
        },
        "term:glycolysis": {
          "x": 149.55,
          "y": 281.23
        },
        "term:citric acid cycle": {
          "x": 73.55,
          "y": 221.38
        },
        "term:oxidative phosphorylation": {
          "x": 196.36,
          "y": 84.44
        },
        "term:aerobic": {
          "x": 309.38,
          "y": 372.28
        },
        "term:anaerobic": {
          "x": 351.77,
          "y": 118.74
        },
        "term:ADP": {
          "x": 321.76,
          "y": 22
        },
        "term:redox reaction": {
          "x": 427.27,
          "y": 22
        },
        "term:electron carrier": {
          "x": 615.43,
          "y": 22
        },
        "term:glucose": {
          "x": 448.4,
          "y": 439.77
        },
        "term:oxygen": {
          "x": 367.79,
          "y": 485.93
        },
        "term:carbon dioxide": {
          "x": 454.23,
          "y": 321.87
        },
        "term:ATP": {
          "x": 555.49,
          "y": 291.89
        },
        "cluster:0": {
          "x": 657.31,
          "y": 457.96
        },
        "cluster:1": {
          "x": 296.92,
          "y": 261.36
        },
        "cluster:2": {
          "x": 514.44,
          "y": 164.44
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T02:10:09.329Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T02:10:02.080Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
