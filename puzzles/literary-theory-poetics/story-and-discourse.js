// Generated from content/puzzles/story-and-discourse.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "story-and-discourse",
  "title": "Story and discourse",
  "category": "literary-theory-poetics",
  "info": {
    "text": "Narratology studies how telling is organized, not only what happens: Russian Formalists named the split between chronological events and arranged plot, and Genette mapped the temporal and perspectival operations that make that split visible.",
    "links": [
      {
        "href": "wiki:Narratology"
      },
      {
        "href": "https://www.lhn.uni-hamburg.de/",
        "label": "Living Handbook of Narratology"
      },
      {
        "href": "https://www.signosemio.com/pages/genette/narratology.php",
        "label": "Signo: Genette's narratology"
      }
    ],
    "citations": [
      {
        "title": "Narrative Discourse: An Essay in Method",
        "author": "Gérard Genette",
        "publisher": "Cornell University Press",
        "year": "1980"
      },
      {
        "title": "Art as Technique",
        "author": "Viktor Shklovsky",
        "year": "1917"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-fabula-and-syuzhet",
      "name": "Fabula and syuzhet",
      "color": "teal",
      "fact": "Russian Formalists split a narrative's chronological events (fabula) from the arranged sequence that presents them (syuzhet), treating that rearrangement as a device that slows automatic recognition.",
      "terms": [
        "fabula",
        "syuzhet",
        "defamiliarization",
        "automatization"
      ],
      "seeds": [
        "fabula",
        "syuzhet"
      ],
      "termInfo": {
        "fabula": {
          "text": "The chronological 'story stuff': events in the order they would have happened, independent of how the telling presents them."
        },
        "syuzhet": {
          "text": "The plotted presentation of those events: the order, delays, and disruptions through which the reader actually encounters the story."
        },
        "defamiliarization": {
          "text": "Shklovsky's ostranenie: making the familiar perceptible again by slowing recognition—for narrative, the work syuzhet does to fabula.",
          "links": [
            {
              "href": "wiki:Defamiliarization"
            }
          ]
        },
        "automatization": {
          "text": "Habitual perception that lets things be recognized without being seen; the condition art interrupts by making form difficult."
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Fabula and syuzhet"
          },
          {
            "href": "wiki:Russian formalism"
          }
        ]
      }
    },
    {
      "id": "cluster-narrative-time",
      "name": "Narrative time",
      "color": "blue",
      "fact": "Genette describes narrative time as the relation between the order, span, and repetition of events in the story and the order, span, and repetition of their telling.",
      "terms": [
        "analepsis",
        "prolepsis",
        "ellipsis",
        "iterative narrative"
      ],
      "seeds": [
        "analepsis",
        "prolepsis"
      ],
      "termInfo": {
        "analepsis": {
          "text": "A telling that evokes an earlier event than the narrative's current moment: a flashback in story time.",
          "links": [
            {
              "href": "wiki:Flashback (narrative)"
            }
          ]
        },
        "prolepsis": {
          "text": "A telling that evokes an event that will occur later than the narrative's current moment: a flash-forward in story time.",
          "links": [
            {
              "href": "wiki:Flashforward"
            }
          ]
        },
        "ellipsis": {
          "text": "A skip in the telling: some span of story time is omitted, so discourse time is zero while story time advances.",
          "links": [
            {
              "href": "wiki:Ellipsis (narrative device)"
            }
          ]
        },
        "iterative narrative": {
          "text": "Recounting once what happened many times ('every Sunday he would...'), a frequency relation rather than a jump in order."
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Gérard Genette"
          }
        ]
      }
    },
    {
      "id": "cluster-focalization",
      "name": "Focalization",
      "color": "amber",
      "fact": "Genette's focalization names a restriction of narrative information: who perceives, as distinct from who speaks, and how fully the telling can enter a mind.",
      "terms": [
        "internal focalization",
        "zero focalization",
        "external focalization",
        "free indirect discourse"
      ],
      "seeds": [
        "internal focalization",
        "zero focalization"
      ],
      "termInfo": {
        "internal focalization": {
          "text": "The telling is restricted to what one character perceives, knows, or thinks; the narrator may speak, but the field is that character's."
        },
        "zero focalization": {
          "text": "An unrestricted, traditionally 'omniscient' field: the narrator knows more than any character and can move among minds."
        },
        "external focalization": {
          "text": "A camera-eye restriction: the narrator reports only observable action and speech, knowing less than the characters think."
        },
        "free indirect discourse": {
          "text": "A character's thought or speech rendered in the narrator's grammar without attribution tags, often the texture of internal focalization.",
          "links": [
            {
              "href": "wiki:Free indirect speech"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Focalisation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-anachrony",
      "term": "anachrony",
      "clusters": [
        0,
        1
      ],
      "fact": "Anachrony is Genette's name for any mismatch between story order and telling order—the same rearrangement Formalists called syuzhet working on fabula, typically as analepsis or prolepsis.",
      "info": {
        "text": "A discordance between the chronological order of events and the order in which a narrative recounts them.",
        "links": [
          {
            "href": "wiki:Glossary of narratology"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "syuzhet",
        "analepsis"
      ]
    }
  ],
  "lenses": [
    {
      "id": "through-one-mind",
      "prompt": "Which concepts belong to knowing a story only from inside one character's mind?",
      "explanation": "Internal focalization is the character-bound field. Free indirect discourse is how that field often appears: thought in the narrator's grammar, without \"she thought.\" Zero focalization is unrestricted omniscience, not one mind. External focalization withholds interiority entirely—a camera, not a consciousness.",
      "targets": [
        "internal focalization",
        "free indirect discourse"
      ],
      "reasons": {
        "internal focalization": "The telling is restricted to what one character perceives, knows, or thinks.",
        "free indirect discourse": "The character's thought is rendered in the narrator's sentences without attribution tags."
      }
    },
    {
      "id": "telling-out-of-time",
      "prompt": "Which concepts name a jump backward or forward in story time, a skip over some span of story time, or the general discordance between story order and telling order?",
      "explanation": "Analepsis and prolepsis are order anachronies; ellipsis is a duration skip (story time advances while telling time is zero); anachrony names the mismatch itself. Syuzhet is the whole plotted presentation and may be chronological, so it is not itself a jump or skip. Iterative narrative changes frequency, not order.",
      "targets": [
        "analepsis",
        "prolepsis",
        "ellipsis",
        "anachrony"
      ],
      "reasons": {
        "analepsis": "A telling that evokes an earlier event than the current narrative moment.",
        "prolepsis": "A telling that evokes a later event than the current narrative moment.",
        "ellipsis": "A skip: some span of story time is omitted from the telling.",
        "anachrony": "Genette's cover term for discordance between story order and telling order."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Classical plots name what a story does; narratology names how the telling is organized."
    },
    "entries": [
      {
        "id": "classical-narrative-architecture",
        "reason": "That puzzle maps tragic engines, epic openings, and hero arcs—shapes of what happens. This one maps how the same events can be delayed, skipped, or known only through one mind."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Story is not the telling",
    "summary": "Separate chronological events from arranged telling, then distinguish narrative time from whose perception filters what we know.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "# Story is not the telling\n\nA narrative can be summarized as a list of events in the order they would have occurred. The telling can delay those events, skip them, repeat them, or let us know them only as one character could. Twentieth-century narrative theory treated that gap as something to study, not as a defect in storytelling.\n\n## Two names for the gap\n\nRussian Formalists called the chronological events **fabula** and their arranged presentation **syuzhet**. Plot, on this view, is a device: it slows the automatic recognition of familiar happenings so that they can be perceived again.\n\n## Time and perception\n\nGérard Genette described the telling more finely as a set of relations. **Order**, **duration**, and **frequency** compare story time with discourse time. **Focalization** asks whose perceiving field the information is restricted to—which is not the same question as who is speaking. A narrator may tell in the third person what only one character could have seen.\n\nThis puzzle is about those operations of telling."
    },
    "links": [
      {
        "href": "https://www.lhn.uni-hamburg.de/",
        "label": "Living Handbook of Narratology"
      },
      {
        "href": "https://www.signosemio.com/pages/genette/narratology.php",
        "label": "Signo: Genette's narratology"
      }
    ]
  },
  "provenance": {
    "collaboration": "humanPrimary",
    "contributors": [
      {
        "name": "Cursor"
      },
      {
        "name": "John Majerus",
        "kind": "human"
      }
    ]
  },
  "language": "en"
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "story-and-discourse",
      "puzzleRevision": "fnv1a32:8d979610",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:fabula": {
          "x": 428.52,
          "y": 191.08,
          "pinned": false
        },
        "term:syuzhet": {
          "x": 364.37,
          "y": 129.48,
          "pinned": false
        },
        "term:defamiliarization": {
          "x": 548.48,
          "y": 201.87,
          "pinned": false
        },
        "term:automatization": {
          "x": 467.59,
          "y": 80.75,
          "pinned": false
        },
        "term:analepsis": {
          "x": 228.68,
          "y": 126.31,
          "pinned": false
        },
        "term:prolepsis": {
          "x": 212.79,
          "y": 23,
          "pinned": false
        },
        "term:ellipsis": {
          "x": 166.63,
          "y": 206.68,
          "pinned": false
        },
        "term:iterative narrative": {
          "x": 96.45,
          "y": 93.65,
          "pinned": false
        },
        "term:internal focalization": {
          "x": 300.11,
          "y": 249.58,
          "pinned": false
        },
        "term:zero focalization": {
          "x": 154.55,
          "y": 332.85,
          "pinned": false
        },
        "term:external focalization": {
          "x": 455.32,
          "y": 341.32,
          "pinned": false
        },
        "term:free indirect discourse": {
          "x": 294.6,
          "y": 436.1,
          "pinned": false
        },
        "term:anachrony": {
          "x": 315.3,
          "y": 44.18,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1782.21,
        "score": 1782.2111635902454
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:37:39.895Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "story-and-discourse",
      "puzzleRevision": "fnv1a32:8d979610",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 721.94,
          "y": 251.2,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 451.59,
          "pinned": false
        },
        "cluster:2": {
          "x": 238.06,
          "y": 251.2,
          "pinned": false
        }
      },
      "bridges": {
        "term:anachrony": {
          "x": 633.5,
          "y": 390.68,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "fabula",
          "syuzhet",
          "defamiliarization",
          "automatization"
        ],
        "cluster:1": [
          "analepsis",
          "prolepsis",
          "ellipsis",
          "iterative narrative"
        ],
        "cluster:2": [
          "internal focalization",
          "zero focalization",
          "external focalization",
          "free indirect discourse"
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
        "totalLength": 97.07510120046567
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:37:42.387Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "story-and-discourse",
      "puzzleRevision": "fnv1a32:8d979610",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:fabula": {
          "x": 791.97,
          "y": 358.93
        },
        "term:syuzhet": {
          "x": 533.47,
          "y": 447.96
        },
        "term:defamiliarization": {
          "x": 802.26,
          "y": 482.95
        },
        "term:automatization": {
          "x": 674.21,
          "y": 560.4
        },
        "term:analepsis": {
          "x": 423.76,
          "y": 443.55
        },
        "term:prolepsis": {
          "x": 271,
          "y": 551.1
        },
        "term:ellipsis": {
          "x": 178.62,
          "y": 500.03
        },
        "term:iterative narrative": {
          "x": 154.74,
          "y": 365.08
        },
        "term:internal focalization": {
          "x": 506.51,
          "y": 22
        },
        "term:zero focalization": {
          "x": 678.17,
          "y": 22
        },
        "term:external focalization": {
          "x": 845.88,
          "y": 58.75
        },
        "term:free indirect discourse": {
          "x": 743.46,
          "y": 219.5
        },
        "term:anachrony": {
          "x": 488.26,
          "y": 356.06
        },
        "cluster:0": {
          "x": 658.11,
          "y": 408.45
        },
        "cluster:1": {
          "x": 303.08,
          "y": 413.2
        },
        "cluster:2": {
          "x": 597.45,
          "y": 148.74
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:37:44.814Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:37:37.579Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
