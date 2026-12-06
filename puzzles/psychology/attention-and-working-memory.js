// Generated from content/puzzles/attention-and-working-memory.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "attention-and-working-memory",
  "title": "How attention selects and working memory holds",
  "category": "psychology",
  "subcategories": {
    "psychology": "cognitive-psychology"
  },
  "info": {
    "text": "Attention selects what working memory holds, and both are strictly limited: a control system plus stores, kinds of selection, debated capacity, and the demonstrations that prove the limits.",
    "links": [
      {
        "href": "https://en.wikipedia.org/wiki/Baddeley%27s_model_of_working_memory"
      }
    ],
    "citations": [
      {
        "title": "Working memory and language: an overview",
        "author": "Alan Baddeley",
        "year": "2003",
        "url": "https://pubmed.ncbi.nlm.nih.gov/12742667/"
      }
    ]
  },
  "clusters": [
    {
      "id": "architecture",
      "name": "Working memory architecture",
      "color": "teal",
      "fact": "Short-term memory is not one box: Baddeley splits it into a control executive, speech-based and visual stores, and a buffer that binds episodes together.",
      "terms": [
        "visuospatial sketchpad",
        "episodic buffer",
        "phonological store",
        "articulatory rehearsal"
      ],
      "seeds": [
        "visuospatial sketchpad",
        "episodic buffer"
      ],
      "termInfo": {
        "articulatory rehearsal": "Inner speech that refreshes the store — the voice in the loop.",
        "episodic buffer": "Added in 2000: binds loop, sketchpad, and long-term knowledge into unitary episodes.",
        "phonological store": "The loop's inner vault: speech-based traces that fade within seconds.",
        "visuospatial sketchpad": "Holds and manipulates visual and spatial information — the mind's sketch surface."
      },
      "info": {
        "text": "Baddeley and Hitch (1974): three components, plus the episodic buffer added in 2000.",
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Baddeley%27s_model_of_working_memory"
          }
        ]
      }
    },
    {
      "id": "kinds",
      "name": "Kinds of attention",
      "color": "blue",
      "fact": "Attention divides by resource question: how many streams at once, for how long — watched with the eyes or with the mind alone.",
      "terms": [
        "divided attention",
        "sustained attention",
        "overt attention",
        "covert attention"
      ],
      "seeds": [
        "divided attention",
        "sustained attention"
      ],
      "termInfo": {
        "covert attention": "The mind's spotlight without eye movement — Posner's orienting.",
        "divided attention": "Splitting resources across tasks; easier when tasks are practiced and dissimilar.",
        "overt attention": "Looking with the eyes: orienting plus movement.",
        "sustained attention": "Holding focus over time to catch rare signals — vigilance."
      },
      "info": {
        "text": "Which stream, how many, how long — and whether the eyes move with the mind.",
        "links": [
          {
            "href": "https://oercollective.caul.edu.au/neuroscience-psychology-conflict/chapter/2-3-attention/"
          }
        ]
      }
    },
    {
      "id": "capacity",
      "name": "Capacity and its signatures",
      "color": "amber",
      "fact": "About seven items by Miller's count, about four by Cowan's: chunking stretches the span while decay, displacement, and the recency edge reveal its shape.",
      "terms": [
        "Miller's magical number",
        "chunking",
        "Cowan's four",
        "decay",
        "displacement",
        "recency effect"
      ],
      "seeds": [
        "Miller's magical number",
        "chunking"
      ],
      "termInfo": {
        "Cowan's four": "About four chunks once rehearsal and grouping are prevented.",
        "Miller's magical number": "Seven plus-or-minus two: Miller's 1956 span of immediate memory.",
        "chunking": "Grouping items into meaningful units to stretch limited span.",
        "decay": "Traces fading with time unless refreshed.",
        "displacement": "New items pushing old ones out of the limited store.",
        "recency effect": "Last list items recalled best — the short-term signature in free recall."
      },
      "info": {
        "text": "Seven plus-or-minus two, revised to about four chunks once chunking is controlled.",
        "links": [
          {
            "href": "https://www.simplypsychology.org/short-term-memory.html"
          }
        ]
      }
    },
    {
      "id": "demonstrations",
      "name": "Classic demonstrations",
      "color": "magenta",
      "fact": "The landmark findings: a name heard across a noisy room, a color-word that slows naming, a gorilla missed in plain sight, a scene changed unnoticed.",
      "terms": [
        "cocktail party effect",
        "inattentional blindness",
        "dichotic listening",
        "Stroop effect",
        "change blindness"
      ],
      "seeds": [
        "cocktail party effect",
        "inattentional blindness"
      ],
      "termInfo": {
        "Stroop effect": "Naming ink color slows when the word names another color — automatic reading interferes.",
        "change blindness": "Missing big scene changes between views when attention is elsewhere.",
        "cocktail party effect": "Following one conversation in noise — and catching your name across the room. Cherry, 1953.",
        "dichotic listening": "Different messages to each ear; shadowing one reveals filtering. Broadbent.",
        "inattentional blindness": "Missing a fully visible gorilla while counting passes. Simons and Chabris, 1999."
      },
      "info": {
        "text": "Parties, ears, colors, blinks, and gorillas: the findings attention theories must explain.",
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Inattentional_blindness"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "central executive",
      "clusters": [
        0,
        1
      ],
      "fact": "The executive is attention inside working memory: it allocates the resource the attention kinds taxonomize.",
      "info": "The allocator both sides describe: control in the model, resource in the taxonomy.",
      "relationKind": "foundation"
    },
    {
      "term": "selective attention",
      "clusters": [
        1,
        3
      ],
      "fact": "The demonstrations are selective attention under the microscope: filtering tested with parties, ears, colors, and gorillas.",
      "info": "The kind the paradigms test: every demonstration here probes filtering.",
      "relationKind": "cross-cutting"
    },
    {
      "term": "phonological loop",
      "clusters": [
        0,
        2
      ],
      "fact": "The loop is where verbal capacity bites: span tasks measure it, and chunking stretches it.",
      "info": "The store span tasks measure and chunking stretches.",
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "chunking"
      ]
    },
    {
      "term": "attentional blink",
      "clusters": [
        2,
        3
      ],
      "fact": "The blink is a capacity limit measured in time: two targets too close together exceed what the moment holds.",
      "info": "A limit in time: the second target blinks out.",
      "relationKind": "cross-cutting"
    }
  ],
  "lenses": [
    {
      "id": "stores-by-content",
      "prompt": "Which components store verbal or visual content?",
      "explanation": "The loop and its store hold speech-based traces; the sketchpad holds visual-spatial content. The executive allocates rather than stores; the buffer binds episodes across stores.",
      "targets": [
        "phonological loop",
        "phonological store",
        "visuospatial sketchpad"
      ]
    },
    {
      "id": "fading-with-time",
      "prompt": "Which nodes describe performance fading with time?",
      "explanation": "Decay fades traces unless refreshed; sustained attention declines over time-on-task. Displacement loses items to interference, not time; selective and divided attention allocate rather than fade; the blink is a fixed window, not a decline.",
      "targets": [
        "decay",
        "sustained attention"
      ]
    },
    {
      "id": "selection-failures",
      "prompt": "Which demonstrations show selection failing?",
      "explanation": "Stroop shows irrelevant words intruding; the blindnesses and the blink show attended-away targets missed. The cocktail party and dichotic shadowing show selection succeeding — the contrast cases.",
      "targets": [
        "Stroop effect",
        "inattentional blindness",
        "change blindness",
        "attentional blink"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-memory-works",
        "reason": "Start with the memory architecture: the stages and systems whose short-term store this board fractionates."
      }
    ]
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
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
      "puzzleId": "attention-and-working-memory",
      "puzzleRevision": "fnv1a32:1887378f",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:visuospatial sketchpad": {
          "x": 838.06,
          "y": 373.69,
          "pinned": false
        },
        "term:episodic buffer": {
          "x": 994.96,
          "y": 423.3,
          "pinned": false
        },
        "term:phonological store": {
          "x": 895.31,
          "y": 538,
          "pinned": false
        },
        "term:articulatory rehearsal": {
          "x": 985.28,
          "y": 259.04,
          "pinned": false
        },
        "term:divided attention": {
          "x": 651.96,
          "y": 551.9,
          "pinned": false
        },
        "term:sustained attention": {
          "x": 508.94,
          "y": 626.69,
          "pinned": false
        },
        "term:overt attention": {
          "x": 645.31,
          "y": 700.56,
          "pinned": false
        },
        "term:covert attention": {
          "x": 776.96,
          "y": 638.26,
          "pinned": false
        },
        "term:Miller's magical number": {
          "x": 609.29,
          "y": 198.6,
          "pinned": false
        },
        "term:chunking": {
          "x": 726.62,
          "y": 284.88,
          "pinned": false
        },
        "term:Cowan's four": {
          "x": 454.23,
          "y": 166.99,
          "pinned": false
        },
        "term:decay": {
          "x": 523.55,
          "y": 92.78,
          "pinned": false
        },
        "term:displacement": {
          "x": 610.52,
          "y": 40.36,
          "pinned": false
        },
        "term:recency effect": {
          "x": 731.29,
          "y": 88.19,
          "pinned": false
        },
        "term:cocktail party effect": {
          "x": 350.1,
          "y": 420.61,
          "pinned": false
        },
        "term:inattentional blindness": {
          "x": 186.68,
          "y": 330.56,
          "pinned": false
        },
        "term:dichotic listening": {
          "x": 202.68,
          "y": 506.98,
          "pinned": false
        },
        "term:Stroop effect": {
          "x": 334.72,
          "y": 266.27,
          "pinned": false
        },
        "term:change blindness": {
          "x": 336.94,
          "y": 584.63,
          "pinned": false
        },
        "term:central executive": {
          "x": 668.91,
          "y": 397.73,
          "pinned": false
        },
        "term:selective attention": {
          "x": 519.73,
          "y": 459.35,
          "pinned": false
        },
        "term:phonological loop": {
          "x": 823.73,
          "y": 203.44,
          "pinned": false
        },
        "term:attentional blink": {
          "x": 471.79,
          "y": 305.23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4386.06,
        "score": 4386.063657799223
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T09:51:33.339Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "attention-and-working-memory",
      "puzzleRevision": "fnv1a32:1887378f",
      "board": {
        "width": 1150,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 575,
          "y": 213.89,
          "pinned": false
        },
        "cluster:1": {
          "x": 921.64,
          "y": 339.27,
          "pinned": true
        },
        "cluster:2": {
          "x": 210.48,
          "y": 417.72,
          "pinned": true
        },
        "cluster:3": {
          "x": 560.1,
          "y": 562.97,
          "pinned": true
        }
      },
      "bridges": {
        "term:central executive": {
          "x": 681.24,
          "y": 365.51,
          "pinned": true
        },
        "term:selective attention": {
          "x": 791.06,
          "y": 498.33,
          "pinned": true
        },
        "term:phonological loop": {
          "x": 332.58,
          "y": 205.82,
          "pinned": true
        },
        "term:attentional blink": {
          "x": 456.85,
          "y": 389.5,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "visuospatial sketchpad",
          "episodic buffer",
          "phonological store",
          "articulatory rehearsal"
        ],
        "cluster:1": [
          "divided attention",
          "sustained attention",
          "overt attention",
          "covert attention"
        ],
        "cluster:2": [
          "Miller's magical number",
          "chunking",
          "Cowan's four",
          "decay",
          "displacement",
          "recency effect"
        ],
        "cluster:3": [
          "cocktail party effect",
          "inattentional blindness",
          "dichotic listening",
          "Stroop effect",
          "change blindness"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "phonological store",
          "visuospatial sketchpad",
          "articulatory rehearsal",
          "episodic buffer"
        ],
        "cluster:1": [
          "covert attention",
          "sustained attention",
          "divided attention",
          "overt attention"
        ],
        "cluster:2": [
          "chunking",
          "Cowan's four",
          "Miller's magical number",
          "recency effect",
          "displacement",
          "decay"
        ],
        "cluster:3": [
          "Stroop effect",
          "dichotic listening",
          "inattentional blindness",
          "cocktail party effect",
          "change blindness"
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
        "totalLength": 829.1147985315408
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T09:51:28.854Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "attention-and-working-memory",
      "puzzleRevision": "fnv1a32:1887378f",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:visuospatial sketchpad": {
          "x": 1023.99,
          "y": 635.74
        },
        "term:episodic buffer": {
          "x": 745.26,
          "y": 643.74
        },
        "term:phonological store": {
          "x": 885.47,
          "y": 685.42
        },
        "term:articulatory rehearsal": {
          "x": 1001.12,
          "y": 464.92
        },
        "term:divided attention": {
          "x": 1016.59,
          "y": 313.85
        },
        "term:sustained attention": {
          "x": 1030.43,
          "y": 204.38
        },
        "term:overt attention": {
          "x": 835,
          "y": 310.92
        },
        "term:covert attention": {
          "x": 1019.75,
          "y": 93.07
        },
        "term:Miller's magical number": {
          "x": 416.61,
          "y": 691.19
        },
        "term:chunking": {
          "x": 519.71,
          "y": 535.86
        },
        "term:Cowan's four": {
          "x": 244.56,
          "y": 698.14
        },
        "term:decay": {
          "x": 109.67,
          "y": 534.56
        },
        "term:displacement": {
          "x": 124.06,
          "y": 644.8
        },
        "term:recency effect": {
          "x": 510.17,
          "y": 622.35
        },
        "term:cocktail party effect": {
          "x": 104.91,
          "y": 197.54
        },
        "term:inattentional blindness": {
          "x": 235.02,
          "y": 372.72
        },
        "term:dichotic listening": {
          "x": 354.77,
          "y": 74.29
        },
        "term:Stroop effect": {
          "x": 86.74,
          "y": 326.45
        },
        "term:change blindness": {
          "x": 182.3,
          "y": 69.79
        },
        "term:central executive": {
          "x": 628.51,
          "y": 294.5
        },
        "term:selective attention": {
          "x": 588.2,
          "y": 107.32
        },
        "term:phonological loop": {
          "x": 627.36,
          "y": 456.79
        },
        "term:attentional blink": {
          "x": 417.78,
          "y": 359.15
        },
        "cluster:0": {
          "x": 880.65,
          "y": 543.46
        },
        "cluster:1": {
          "x": 842.45,
          "y": 163.99
        },
        "cluster:2": {
          "x": 285.15,
          "y": 539.82
        },
        "cluster:3": {
          "x": 300.22,
          "y": 205.33
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T09:50:25.778Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "author",
    "savedAt": "2026-12-02T09:50:34.455Z",
    "lensFlowTrace": null
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
