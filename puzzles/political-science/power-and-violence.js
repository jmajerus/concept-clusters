// Generated from content/puzzles/power-and-violence.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "power-and-violence",
  "title": "Power and Violence",
  "category": "political-science",
  "categories": [
    "political-science",
    "philosophy"
  ],
  "subcategories": {
    "philosophy": "political-philosophy"
  },
  "info": {
    "text": "Hannah Arendt's argument that power and violence are not degrees of the same thing but opposites -- and that ordinary political language collapses five genuinely distinct concepts into one blurry word.",
    "links": [
      {
        "href": "wiki:Hannah Arendt"
      }
    ],
    "citations": [
      {
        "title": "On Violence",
        "author": "Hannah Arendt",
        "publisher": "Harcourt, Brace & World",
        "year": "1970",
        "pages": "Part II"
      },
      {
        "title": "The Human Condition",
        "author": "Arendt, Hannah",
        "publisher": "University of Chicago Press",
        "year": "1958",
        "pages": "Chapter V"
      }
    ]
  },
  "clusters": [
    {
      "id": "power-as-acting-in-concert",
      "name": "Power as Acting in Concert",
      "color": "teal",
      "fact": "For Arendt, power arises when people act together and lasts while their association and support sustain it. It belongs to the group acting in concert.",
      "terms": [
        "acting in concert",
        "plurality",
        "space of appearance",
        "the promise"
      ],
      "seeds": [
        "acting in concert",
        "plurality"
      ],
      "info": {
        "text": "Arendt's account, from The Human Condition, of power as a capacity that exists only in the actuality of people acting together -- never a fixed possession waiting to be seized.",
        "links": [
          {
            "href": "wiki:The Human Condition (Arendt book)"
          }
        ]
      }
    },
    {
      "id": "violence",
      "name": "Violence",
      "color": "brown",
      "fact": "Violence, unlike power, is instrumental: it needs implements, one person can wield it without anyone else's cooperation, and it always needs a stated justification for the end it serves -- while remaining fundamentally speechless, unable to generate the shared meaning that action and speech create together.",
      "terms": [
        "implements",
        "single-handed action",
        "justification",
        "muteness"
      ],
      "seeds": [
        "implements",
        "single-handed action"
      ],
      "info": "Arendt's portrait, from her 1970 essay, of violence as a tool-using, single-actor phenomenon that can destroy power but can never bring it into being."
    },
    {
      "id": "authority-strength-and-force",
      "name": "Authority, Strength, and Force",
      "color": "magenta",
      "fact": "Arendt uses strength for an individual capacity, force for impersonal processes such as forces of nature or circumstances, and authority for standing that people recognize without persuasion or coercion.",
      "terms": [
        "authority",
        "strength",
        "force"
      ],
      "seeds": [
        "authority",
        "strength"
      ],
      "info": "The three further terms Arendt insisted be kept separate from both power and violence, each naming a genuinely different kind of political or physical capacity."
    }
  ],
  "bridges": [
    {
      "id": "bridge-power-s-disappearance",
      "term": "power's disappearance",
      "clusters": [
        0,
        1
      ],
      "fact": "Arendt argues that violence often appears when power is in jeopardy. It can destroy the capacity to act together, while coercion alone cannot produce the mutual support on which power depends.",
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "bridge-without-coercion",
      "term": "without coercion",
      "clusters": [
        0,
        2
      ],
      "fact": "Arendt distinguishes the power people generate by acting together from the authority they recognize in a person or office. Both can secure cooperation without coercion.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "authority"
      ]
    },
    {
      "id": "bridge-amplification",
      "term": "amplification",
      "clusters": [
        1,
        2
      ],
      "fact": "Violence is phenomenologically close to strength for Arendt because its implements are tools built for exactly one purpose: multiplying a single body's natural strength far beyond what that body could do alone -- which is also what lets one person wield violence without needing anyone else's cooperation.",
      "relationKind": "dynamic",
      "idealTerms": [
        "implements",
        "strength"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "solitary-capacities",
      "prompt": "Which of these can belong to, or be exercised by, one person entirely alone?",
      "explanation": "Among Arendt's five ordinary-language synonyms for political strength, these three don't need anyone else at all: strength is a single body's own property, force names an impersonal energy that needs no human actor whatsoever, and violence's implements let one person compel obedience single-handedly. Power and authority, by contrast, both require someone else -- power a whole group acting together, authority someone else's recognition.",
      "targets": [
        "strength",
        "force",
        "single-handed action"
      ],
      "reasons": {
        "force": "The impersonal energy of nature or circumstance, requiring no human actor at all.",
        "single-handed action": "The defining feature Arendt gives violence: one person with the right implements needs no group at all.",
        "strength": "A property of one body or entity, tested against others but not created by them."
      }
    },
    {
      "id": "renewed-not-possessed",
      "prompt": "Which of these survive only through continuous exercise or recognition, rather than functioning as something secured once and then simply held?",
      "explanation": "Power exists only in the actuality of people acting together and evaporates the moment they disperse; a promise binds the future only for as long as it keeps being kept; and authority survives only as long as it goes unquestioned, since the instant it needs an argument or a weapon behind it, it has already stopped being authority. None of the three can be banked like a possession -- they all have to keep happening.",
      "targets": [
        "acting in concert",
        "the promise",
        "authority"
      ],
      "reasons": {
        "acting in concert": "Power exists only in the actuality of people acting together, and disappears the moment they disperse.",
        "authority": "Authority's whole basis is unquestioning recognition -- the moment it must be argued for or enforced, it has already stopped being authority.",
        "the promise": "A promise binds the future only for as long as it continues to be kept; nothing about making it guarantees its own renewal."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What makes collective power possible?",
    "summary": "Distinguish Arendt’s account of collective action from strength, authority, force, and violence.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Picture a group of residents who meet, speak, and agree to keep a public service open. Their capacity to act comes from their ability to make and sustain a common undertaking. Hannah Arendt calls this **power**. It arises when people act in concert and lasts as long as their association and support can sustain it.\n\nPower depends on **plurality**. People can begin something together while remaining distinct, with different views. The **space of appearance** is the public space that takes shape when they appear to one another through speech and action. A **promise** can make a shared undertaking more durable by giving participants something they can count on from one another.\n\nArendt uses **violence** for means that compel or destroy through implements. Such means can multiply an individual’s **strength**, the capacity that belongs to an individual. In this vocabulary, **force** is best reserved for impersonal processes, such as forces of nature or circumstances. **Authority** is recognized standing attached to a person or office. While people recognize it, compliance requires neither persuasion nor coercion.\n\nPower and violence often occur together in political life. In Arendt’s analysis, however, they do different work. Coercion may secure immediate compliance or break up an association. It cannot by itself produce the mutual support on which a continuing common undertaking depends. Arendt distinguishes the **justification** of a violent means by the end it claims to serve from the **legitimacy** of power, which rests on people coming together."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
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
      "puzzleId": "power-and-violence",
      "puzzleRevision": "fnv1a32:989d7093",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:acting in concert": {
          "x": 369.56,
          "y": 289.03,
          "pinned": false
        },
        "term:plurality": {
          "x": 476.29,
          "y": 214.98,
          "pinned": false
        },
        "term:space of appearance": {
          "x": 521.51,
          "y": 343.44,
          "pinned": false
        },
        "term:the promise": {
          "x": 402.15,
          "y": 421.28,
          "pinned": false
        },
        "term:implements": {
          "x": 160.74,
          "y": 298.26,
          "pinned": false
        },
        "term:single-handed action": {
          "x": 103.34,
          "y": 167.85,
          "pinned": false
        },
        "term:justification": {
          "x": 98.69,
          "y": 401.49,
          "pinned": false
        },
        "term:muteness": {
          "x": 56.08,
          "y": 295.59,
          "pinned": false
        },
        "term:authority": {
          "x": 321.42,
          "y": 23,
          "pinned": false
        },
        "term:strength": {
          "x": 256.74,
          "y": 101.21,
          "pinned": false
        },
        "term:force": {
          "x": 413.3,
          "y": 29.28,
          "pinned": false
        },
        "term:power's disappearance": {
          "x": 253.76,
          "y": 410.33,
          "pinned": false
        },
        "term:without coercion": {
          "x": 376.19,
          "y": 137.23,
          "pinned": false
        },
        "term:amplification": {
          "x": 247.79,
          "y": 215.01,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2189.16,
        "score": 2189.1620200303933
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:19:45.153Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "power-and-violence",
      "puzzleRevision": "fnv1a32:989d7093",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 688.54,
          "y": 375.07,
          "pinned": false
        },
        "cluster:1": {
          "x": 271.46,
          "y": 375.07,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 203.87,
          "pinned": false
        }
      },
      "bridges": {
        "term:power's disappearance": {
          "x": 490.72,
          "y": 400.93,
          "pinned": false
        },
        "term:without coercion": {
          "x": 488.18,
          "y": 329.27,
          "pinned": false
        },
        "term:amplification": {
          "x": 302.19,
          "y": 215.93,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "acting in concert",
          "plurality",
          "space of appearance",
          "the promise"
        ],
        "cluster:1": [
          "implements",
          "single-handed action",
          "justification",
          "muteness"
        ],
        "cluster:2": [
          "authority",
          "strength",
          "force"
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
        "totalLength": 416.8755464250733
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:19:47.764Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "power-and-violence",
      "puzzleRevision": "fnv1a32:989d7093",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:acting in concert": {
          "x": 807.82,
          "y": 309.03
        },
        "term:plurality": {
          "x": 824.73,
          "y": 441.85
        },
        "term:space of appearance": {
          "x": 787.12,
          "y": 576.94
        },
        "term:the promise": {
          "x": 641.69,
          "y": 595.31
        },
        "term:implements": {
          "x": 392.48,
          "y": 187.12
        },
        "term:single-handed action": {
          "x": 361.4,
          "y": 22
        },
        "term:justification": {
          "x": 517.41,
          "y": 22
        },
        "term:muteness": {
          "x": 635.38,
          "y": 26.55
        },
        "term:authority": {
          "x": 439.54,
          "y": 515.39
        },
        "term:strength": {
          "x": 398.75,
          "y": 295.48
        },
        "term:force": {
          "x": 145.17,
          "y": 503.08
        },
        "term:power's disappearance": {
          "x": 573.02,
          "y": 249.62
        },
        "term:without coercion": {
          "x": 482.38,
          "y": 391.85
        },
        "term:amplification": {
          "x": 280.14,
          "y": 239.91
        },
        "cluster:0": {
          "x": 663.07,
          "y": 428.16
        },
        "cluster:1": {
          "x": 487.31,
          "y": 134.8
        },
        "cluster:2": {
          "x": 288.57,
          "y": 427.18
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:19:50.813Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:19:42.689Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
