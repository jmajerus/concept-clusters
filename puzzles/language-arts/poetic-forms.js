// Generated from content/puzzles/poetic-forms.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "poetic-forms",
  "title": "Poetic forms",
  "category": "language-arts",
  "info": {
    "citations": [
      {
        "title": "Sonnet",
        "author": "Poetry Foundation",
        "url": "https://www.poetryfoundation.org/education/glossary/sonnet"
      },
      {
        "title": "Free Verse",
        "author": "Poetry Foundation",
        "url": "https://www.poetryfoundation.org/education/glossary/free-verse"
      },
      {
        "title": "Haiku Society of America Definitions",
        "author": "Haiku Society of America",
        "url": "https://hsa-haiku.org/hsa-definitions.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "sonnet",
      "name": "Sonnet",
      "color": "teal",
      "fact": "A sonnet is a 14-line poem, traditionally in iambic pentameter, often turning on a final couplet or volta.",
      "terms": [
        "14 lines",
        "volta",
        "iambic pentameter",
        "rhyme scheme"
      ],
      "seeds": [
        "14 lines",
        "volta"
      ],
      "termInfo": {
        "14 lines": {
          "text": "The defining structural feature of a sonnet — no other fixed poetic form is exactly this length.",
          "links": [
            {
              "href": "wiki:Sonnet"
            }
          ]
        },
        "volta": {
          "text": "The turn — a shift in argument, tone, or perspective partway through a sonnet, often right before the final couplet.",
          "links": [
            {
              "href": "wiki:Volta (literature)"
            }
          ]
        },
        "rhyme scheme": {
          "text": "The pattern of end rhymes across a poem's lines — a sonnet's varies by tradition (Shakespearean, Petrarchan, and so on).",
          "links": [
            {
              "href": "wiki:Rhyme scheme"
            }
          ]
        },
        "iambic pentameter": {
          "links": [
            {
              "href": "wiki:Iambic pentameter"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Sonnet"
          }
        ]
      }
    },
    {
      "id": "haiku",
      "name": "Haiku",
      "color": "blue",
      "fact": "A haiku is a three-line Japanese form built on a 5-7-5 syllable pattern, often capturing a single moment in nature.",
      "terms": [
        "5-7-5 syllables",
        "kigo",
        "single image"
      ],
      "seeds": [
        "5-7-5 syllables",
        "kigo"
      ],
      "termInfo": {
        "5-7-5 syllables": {
          "text": "The traditional syllable count across a haiku's three lines: five, then seven, then five.",
          "links": [
            {
              "href": "wiki:Haiku"
            }
          ]
        },
        "kigo": {
          "text": "A word or phrase that signals a specific season — a required element of traditional haiku.",
          "links": [
            {
              "href": "wiki:Kigo"
            }
          ]
        },
        "single image": {
          "text": "A haiku typically centers on one concrete image or moment, rather than developing an idea across several.",
          "links": [
            {
              "href": "wiki:Haiku"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Haiku"
          }
        ]
      }
    },
    {
      "id": "free-verse",
      "name": "Free verse",
      "color": "amber",
      "fact": "Free verse abandons fixed meter and rhyme, letting rhythm follow the natural cadence of the language.",
      "terms": [
        "no fixed meter",
        "line breaks",
        "natural cadence"
      ],
      "seeds": [
        "no fixed meter",
        "line breaks"
      ],
      "termInfo": {
        "no fixed meter": {
          "text": "Free verse's defining trait: it isn't built on a repeating pattern of stressed and unstressed syllables the way metered poetry is.",
          "links": [
            {
              "href": "wiki:Free verse"
            }
          ]
        },
        "line breaks": {
          "text": "Where a line of poetry ends — in free verse, a deliberate choice rather than one forced by meter or rhyme.",
          "links": [
            {
              "href": "wiki:Line (poetry)"
            }
          ]
        },
        "natural cadence": {
          "text": "The rhythm of ordinary spoken language — what free verse follows instead of a fixed metrical pattern.",
          "links": [
            {
              "href": "wiki:Prosody (linguistics)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Free verse"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "meter",
      "term": "meter",
      "clusters": [
        0,
        2
      ],
      "fact": "Meter bridges the two: the sonnet is built on strict meter, while free verse is defined by deliberately rejecting it.",
      "info": {
        "links": [
          {
            "href": "wiki:Metre (poetry)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "iambic pentameter",
        "no fixed meter"
      ]
    },
    {
      "id": "imagery",
      "term": "imagery",
      "clusters": [
        1,
        2
      ],
      "fact": "Imagery bridges the two: haiku relies on a single vivid image, and free verse borrowed that same concentrated imagery when it broke from fixed forms.",
      "info": {
        "links": [
          {
            "href": "wiki:Imagery"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "single image",
        null
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Three ways to shape a poem",
    "summary": "Compare how sonnets, haiku, and free verse organize a reader’s attention.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A poem can use recurring patterns, a compact juxtaposition, or a line break to shape how a reader moves through it. Sonnets, haiku, and free verse give different kinds of weight to those choices.\n\nA **sonnet** traditionally has fourteen lines. English sonnets often use **iambic pentameter**, a pattern of five feet with a tendency toward an unstressed syllable followed by a stressed one in each foot. The **rhyme scheme** marks how end sounds recur. A **volta** is a turn in thought or feeling. It might arrive when a poem moves from a question to an answer, or when a concluding couplet changes the force of the preceding lines. Sonnets can place that turn in different positions.\n\nA Japanese **haiku** often follows a 5–7–5 pattern of sound units. These units are called **morae**, and Japanese counts them differently from English syllables. English-language haiku frequently use a short three-line shape with a flexible syllable count. A **kigo** is a word or image associated with a season. A haiku can focus attention on one scene or set two details beside one another so their relationship emerges through the poem.\n\n**Free verse** uses flexible line lengths and rhythms. A **line break** can delay a word, emphasize an image, or let a sentence pull the reader forward before a pause. The **cadence** comes from the movement of speech, syntax, and sound. **Imagery** can be vivid in any of these forms. A sonnet can develop an image through a turn, a haiku can bring details into brief relation, and free verse can let an image change as the lines unfold."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
      },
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
      "puzzleId": "poetic-forms",
      "puzzleRevision": "fnv1a32:38c3c97a",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:14 lines": {
          "x": 191.76,
          "y": 23,
          "pinned": false
        },
        "term:volta": {
          "x": 280.7,
          "y": 24.01,
          "pinned": false
        },
        "term:iambic pentameter": {
          "x": 247.82,
          "y": 136.6,
          "pinned": false
        },
        "term:rhyme scheme": {
          "x": 113.05,
          "y": 101.19,
          "pinned": false
        },
        "term:5-7-5 syllables": {
          "x": 136.63,
          "y": 392.54,
          "pinned": false
        },
        "term:kigo": {
          "x": 38.38,
          "y": 437,
          "pinned": false
        },
        "term:single image": {
          "x": 267.55,
          "y": 368.84,
          "pinned": false
        },
        "term:no fixed meter": {
          "x": 353.78,
          "y": 236.55,
          "pinned": false
        },
        "term:line breaks": {
          "x": 457.22,
          "y": 163.3,
          "pinned": false
        },
        "term:natural cadence": {
          "x": 482.14,
          "y": 290.78,
          "pinned": false
        },
        "term:meter": {
          "x": 364.89,
          "y": 129.27,
          "pinned": false
        },
        "term:imagery": {
          "x": 373.55,
          "y": 348.97,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1604.24,
        "score": 1604.2357540903113
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:38.812Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "poetic-forms",
      "puzzleRevision": "fnv1a32:38c3c97a",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 698.53,
          "y": 376.25,
          "pinned": false
        },
        "cluster:1": {
          "x": 261.47,
          "y": 376.25,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 201.49,
          "pinned": false
        }
      },
      "bridges": {
        "term:meter": {
          "x": 534.11,
          "y": 344.03,
          "pinned": false
        },
        "term:imagery": {
          "x": 407.51,
          "y": 325.64,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "14 lines",
          "volta",
          "iambic pentameter",
          "rhyme scheme"
        ],
        "cluster:1": [
          "5-7-5 syllables",
          "kigo",
          "single image"
        ],
        "cluster:2": [
          "no fixed meter",
          "line breaks",
          "natural cadence"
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
        "totalLength": 173.12438495208596
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:41.407Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "poetic-forms",
      "puzzleRevision": "fnv1a32:38c3c97a",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:14 lines": {
          "x": 266.26,
          "y": 548.63
        },
        "term:volta": {
          "x": 180.53,
          "y": 482.94
        },
        "term:iambic pentameter": {
          "x": 403.17,
          "y": 403.25
        },
        "term:rhyme scheme": {
          "x": 166.5,
          "y": 375.85
        },
        "term:5-7-5 syllables": {
          "x": 215.29,
          "y": 97.6
        },
        "term:kigo": {
          "x": 298.49,
          "y": 22.85
        },
        "term:single image": {
          "x": 424.49,
          "y": 223.93
        },
        "term:no fixed meter": {
          "x": 552.78,
          "y": 400.93
        },
        "term:line breaks": {
          "x": 804.77,
          "y": 417.23
        },
        "term:natural cadence": {
          "x": 737.89,
          "y": 533.23
        },
        "term:meter": {
          "x": 486.75,
          "y": 491.19
        },
        "term:imagery": {
          "x": 515.6,
          "y": 288.79
        },
        "cluster:0": {
          "x": 279.23,
          "y": 414.44
        },
        "cluster:1": {
          "x": 342.68,
          "y": 157.24
        },
        "cluster:2": {
          "x": 679.64,
          "y": 414.65
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:23:44.054Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:23:36.084Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
