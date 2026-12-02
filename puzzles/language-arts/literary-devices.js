// Generated from content/puzzles/literary-devices.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "literary-devices",
  "title": "Literary devices",
  "category": "language-arts",
  "info": {
    "citations": [
      {
        "title": "Glossary of Poetic Terms",
        "author": "Academy of American Poets",
        "url": "https://poets.org/glossary"
      },
      {
        "title": "Glance at Genre: Print or Textual Analysis",
        "author": "OpenStax",
        "publisher": "Writing Guide with Handbook",
        "url": "https://openstax.org/books/writing-guide/pages/16-3-glance-at-genre-print-or-textual-analysis"
      }
    ]
  },
  "clusters": [
    {
      "id": "sound-devices",
      "name": "Sound devices",
      "color": "teal",
      "fact": "Sound devices use the way words sound, not just what they mean, to create rhythm and emphasis.",
      "terms": [
        "alliteration",
        "rhyme",
        "onomatopoeia",
        "assonance"
      ],
      "seeds": [
        "alliteration",
        "rhyme"
      ],
      "termInfo": {
        "alliteration": {
          "links": [
            {
              "href": "wiki:Alliteration"
            }
          ]
        },
        "rhyme": {
          "links": [
            {
              "href": "wiki:Rhyme"
            }
          ]
        },
        "onomatopoeia": {
          "links": [
            {
              "href": "wiki:Onomatopoeia"
            }
          ]
        },
        "assonance": {
          "text": "The repetition of vowel sounds in nearby words, without repeating the consonants around them.",
          "links": [
            {
              "href": "wiki:Assonance"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Literary technique"
          }
        ]
      }
    },
    {
      "id": "comparison-devices",
      "name": "Comparison devices",
      "color": "blue",
      "fact": "Comparison devices link two unlike things to reveal a shared quality.",
      "terms": [
        "simile",
        "metaphor",
        "analogy"
      ],
      "seeds": [
        "simile",
        "metaphor"
      ],
      "termInfo": {
        "simile": {
          "links": [
            {
              "href": "wiki:Simile"
            }
          ]
        },
        "metaphor": {
          "links": [
            {
              "href": "wiki:Metaphor"
            }
          ]
        },
        "analogy": {
          "links": [
            {
              "href": "wiki:Analogy"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Figure of speech"
          }
        ]
      }
    },
    {
      "id": "narrative-devices",
      "name": "Narrative devices",
      "color": "amber",
      "fact": "Narrative devices shape how a story reveals information over time.",
      "terms": [
        "foreshadowing",
        "irony",
        "symbolism",
        "flashback"
      ],
      "seeds": [
        "foreshadowing",
        "irony"
      ],
      "termInfo": {
        "foreshadowing": {
          "links": [
            {
              "href": "wiki:Foreshadowing"
            }
          ]
        },
        "irony": {
          "links": [
            {
              "href": "wiki:Irony"
            }
          ]
        },
        "symbolism": {
          "text": "Using a concrete object, image, or action to represent a deeper, non-literal meaning.",
          "links": [
            {
              "href": "wiki:Artistic symbol"
            }
          ]
        },
        "flashback": {
          "text": "A scene that interrupts the present story to show an earlier event.",
          "links": [
            {
              "href": "wiki:Flashback (narrative)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Literary technique"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "personification",
      "term": "personification",
      "clusters": [
        1,
        2
      ],
      "fact": "Personification bridges the two: it's a comparison device (giving human traits to a thing) that often carries symbolic, narrative weight.",
      "info": {
        "links": [
          {
            "href": "wiki:Personification"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "metaphor",
        "symbolism"
      ]
    },
    {
      "id": "repetition",
      "term": "repetition",
      "clusters": [
        0,
        2
      ],
      "fact": "Repetition bridges the two: a sound device that writers reuse narratively to build foreshadowing or theme.",
      "info": {
        "text": "Reusing a word or phrase deliberately, for emphasis or rhythm rather than by accident.",
        "links": [
          {
            "href": "wiki:Repetition (rhetorical device)"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "foreshadowing"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What a writer can do with sound, comparison, and timing",
    "summary": "Use a short scene to see how literary devices shape what readers hear, notice, and expect.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a story that begins, *Soft soles scuffed the stone. Click. The door begged her to turn back.* The sound of the words, the way the door is described, and the point where the story begins all do different work.\n\n**Alliteration** repeats an initial consonant sound, as in *soft soles scuffed the stone*, where the s sound recurs at the beginnings of several words. **Assonance** repeats a vowel sound, as in *the green leaves gleamed*. **Rhyme** echoes a larger part of a word’s sound, as in *stone* and *alone*. **Onomatopoeia** uses a word such as *click* to imitate or suggest a sound. **Repetition** can establish rhythm and also give a detail significance as it returns.\n\nA writer can describe a hallway *like a tunnel* in a **simile** or call it *a tunnel through the dark* in a **metaphor**. An **analogy** develops a comparison to explain a relationship. **Personification** gives a thing a human action or quality. The door that begs the character to turn back can make the building seem to share her fear.\n\nA **flashback** can reveal an earlier scene after a later event has already been shown. **Foreshadowing** gains force when an early detail prepares the reader for something that happens later. If readers know the door is locked while the character expects to get through it, that difference creates **dramatic irony**. If the door recurs at moments when the character has to choose whether to go on, it may develop **symbolic** meaning. The importance of a device comes from the work it does in the particular passage."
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
      "puzzleId": "literary-devices",
      "puzzleRevision": "fnv1a32:a21ef835",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:alliteration": {
          "x": 282.26,
          "y": 247.8,
          "pinned": false
        },
        "term:rhyme": {
          "x": 185,
          "y": 218.6,
          "pinned": false
        },
        "term:onomatopoeia": {
          "x": 182.02,
          "y": 320.1,
          "pinned": false
        },
        "term:assonance": {
          "x": 288.28,
          "y": 361.79,
          "pinned": false
        },
        "term:simile": {
          "x": 258.93,
          "y": 28.24,
          "pinned": false
        },
        "term:metaphor": {
          "x": 246.42,
          "y": 119.49,
          "pinned": false
        },
        "term:analogy": {
          "x": 174.7,
          "y": 56.81,
          "pinned": false
        },
        "term:foreshadowing": {
          "x": 499.67,
          "y": 336.16,
          "pinned": false
        },
        "term:irony": {
          "x": 602.25,
          "y": 315.43,
          "pinned": false
        },
        "term:symbolism": {
          "x": 453.77,
          "y": 228.21,
          "pinned": false
        },
        "term:flashback": {
          "x": 558.27,
          "y": 234.54,
          "pinned": false
        },
        "term:personification": {
          "x": 364.63,
          "y": 142.6,
          "pinned": false
        },
        "term:repetition": {
          "x": 382.32,
          "y": 309,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1639.69,
        "score": 1639.6903606867968
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:38.451Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "literary-devices",
      "puzzleRevision": "fnv1a32:a21ef835",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 700.29,
          "y": 380.28,
          "pinned": false
        },
        "cluster:1": {
          "x": 259.71,
          "y": 380.28,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 193.44,
          "pinned": false
        }
      },
      "bridges": {
        "term:personification": {
          "x": 297.79,
          "y": 257.01,
          "pinned": false
        },
        "term:repetition": {
          "x": 534.99,
          "y": 342.01,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "alliteration",
          "rhyme",
          "onomatopoeia",
          "assonance"
        ],
        "cluster:1": [
          "simile",
          "metaphor",
          "analogy"
        ],
        "cluster:2": [
          "foreshadowing",
          "irony",
          "symbolism",
          "flashback"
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
        "totalLength": 211.0754029758331
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:41.955Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "literary-devices",
      "puzzleRevision": "fnv1a32:a21ef835",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:alliteration": {
          "x": 567.49,
          "y": 22
        },
        "term:rhyme": {
          "x": 673.01,
          "y": 22
        },
        "term:onomatopoeia": {
          "x": 759.73,
          "y": 82.03
        },
        "term:assonance": {
          "x": 756.71,
          "y": 200.14
        },
        "term:simile": {
          "x": 797.07,
          "y": 430.81
        },
        "term:metaphor": {
          "x": 553.33,
          "y": 488.82
        },
        "term:analogy": {
          "x": 743.07,
          "y": 524.34
        },
        "term:foreshadowing": {
          "x": 382.28,
          "y": 315.43
        },
        "term:irony": {
          "x": 216.58,
          "y": 524.63
        },
        "term:symbolism": {
          "x": 413.14,
          "y": 454.2
        },
        "term:flashback": {
          "x": 149.29,
          "y": 431.46
        },
        "term:personification": {
          "x": 510.63,
          "y": 371.92
        },
        "term:repetition": {
          "x": 484.09,
          "y": 243.89
        },
        "cluster:0": {
          "x": 616.89,
          "y": 157.72
        },
        "cluster:1": {
          "x": 661.8,
          "y": 410.24
        },
        "cluster:2": {
          "x": 282.93,
          "y": 423.08
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:23:44.539Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:23:35.407Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
