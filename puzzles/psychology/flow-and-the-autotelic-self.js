// Generated from content/puzzles/flow-and-the-autotelic-self.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "flow-and-the-autotelic-self",
  "title": "Flow and the Autotelic Self",
  "category": "psychology",
  "tags": [
    "book"
  ],
  "info": {
    "text": "Mihaly Csikszentmihalyi's model of the mental state people enter when a task's demands and their own skill are closely matched, and attention becomes fully absorbed by the activity itself.",
    "links": [
      {
        "href": "wiki:Flow (psychology)"
      }
    ],
    "citations": [
      {
        "title": "Flow: The Psychology of Optimal Experience",
        "author": "Csikszentmihalyi, Mihaly",
        "publisher": "Harper & Row",
        "year": "1990",
        "pages": "Chapters 2–4",
        "url": "https://creativetech.mat.ucsb.edu/readings/Csikszentmihalyi-Flow-Ch4.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "conditions-for-flow",
      "name": "Conditions for Flow",
      "color": "magenta",
      "fact": "A challenge suited to the person’s skills, clear goals, and immediate feedback can support flow. The merging of action and awareness describes the absorption that people report during flow.",
      "terms": [
        "challenge-skill balance",
        "clear goals",
        "immediate feedback",
        "merging of action and awareness"
      ],
      "seeds": [
        "challenge-skill balance",
        "clear goals"
      ],
      "info": {
        "text": "The specific circumstances Csikszentmihalyi identified as reliably producing a flow state.",
        "links": [
          {
            "href": "wiki:Flow (psychology)"
          }
        ]
      }
    },
    {
      "id": "the-flow-experience",
      "name": "The Flow Experience",
      "color": "olive",
      "fact": "People in flow often report less self-consciousness, an altered sense of time, and intense concentration. A sense of control concerns their ability to respond to what happens during the activity.",
      "terms": [
        "loss of self-consciousness",
        "transformation of time",
        "sense of control",
        "effortless concentration"
      ],
      "seeds": [
        "loss of self-consciousness",
        "transformation of time"
      ],
      "info": {
        "text": "What flow actually feels like from the inside, as distinct from the conditions that produce it.",
        "links": [
          {
            "href": "wiki:Flow (psychology)"
          }
        ]
      }
    },
    {
      "id": "psychic-energy-and-the-autotelic-self",
      "name": "Psychic Energy and the Autotelic Self",
      "color": "cyan",
      "fact": "Csikszentmihalyi describes attention as psychic energy. Competing information or demands can disrupt it, a state he calls psychic entropy. In his account, the autotelic personality tends to find rewarding challenges across a range of activities.",
      "terms": [
        "psychic entropy",
        "attention as psychic energy",
        "negentropy",
        "autotelic personality"
      ],
      "seeds": [
        "psychic entropy",
        "attention as psychic energy"
      ],
      "info": {
        "text": "Csikszentmihalyi's broader theoretical claim about attention as a finite resource, underlying the flow model itself.",
        "links": [
          {
            "href": "wiki:Flow (psychology)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-autotelic-activity",
      "term": "autotelic activity",
      "clusters": [
        0,
        2
      ],
      "fact": "Clear goals and feedback can help a person engage deeply in an activity. An activity is autotelic when doing it is rewarding in itself, even when it also serves a later goal.",
      "relationKind": "dynamic",
      "idealTerms": [
        "challenge-skill balance",
        "autotelic personality"
      ]
    },
    {
      "id": "bridge-ordered-attention",
      "term": "ordered attention",
      "clusters": [
        1,
        2
      ],
      "fact": "Csikszentmihalyi describes flow as a state of ordered attention. Absorption can leave less room for self-monitoring and change how time feels.",
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "psychic entropy"
      ]
    }
  ],
  "lenses": [
    {
      "id": "producing-the-autotelic-quality",
      "prompt": "Which concepts describe what makes an activity self-rewarding -- whether the conditions that set it up or the trait it eventually produces -- rather than what the experience feels like once you're already absorbed in it?",
      "explanation": "These six concepts trace one causal line: the four conditions on the left of the model set up the possibility of an autotelic activity, and repeated practice at creating those conditions is what Csikszentmihalyi calls an autotelic personality. The four terms in 'The Flow Experience' cluster describe something different -- not what produces the reward, but what it feels like once you're already inside it.",
      "targets": [
        "challenge-skill balance",
        "clear goals",
        "immediate feedback",
        "merging of action and awareness",
        "autotelic activity",
        "autotelic personality"
      ],
      "reasons": {
        "autotelic activity": "This bridge concept names the causal link directly: well-structured conditions turn ordinary effort into something rewarding for its own sake.",
        "autotelic personality": "This is what happens when a person learns to produce autotelic conditions deliberately and repeatedly, not a one-time feeling."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "When attention settles into an activity",
    "summary": "Distinguish what supports flow, what it feels like, and why an activity can become its own reward.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A pianist is working through a passage just beyond what they can play comfortably. Each attempt has a clear aim, and the sound reveals where the timing slips. After a while, the pianist stops monitoring how they look and becomes absorbed in the passage itself. Mihaly Csikszentmihalyi called this kind of absorption **flow**.\n\nA workable **challenge–skill balance** helps. A task that exceeds someone’s current skill by too much can produce anxiety, while a task that asks too little can produce boredom. **Clear goals** tell the pianist what to try next, and **immediate feedback** helps them adjust. These features can support flow. The **merging of action and awareness** describes the resulting experience of being absorbed in what one is doing.\n\nDuring flow, attention stays with the activity. Concern about how one appears may recede, and time may seem to speed up or slow down. A **sense of control** comes from feeling able to respond to what happens. The passage can remain difficult even when concentration feels unforced.\n\nCsikszentmihalyi used **psychic energy** as a name for the attention a person can invest. He called the disruption that occurs when information or competing demands interfere with an intention **psychic entropy**. He used **negentropy** for the order that emerges when attention and action line up. An **autotelic activity** is rewarding in its doing. An **autotelic personality**, in his account, describes a person’s tendency to find worthwhile challenges and involvement in a range of circumstances. The pianist may want to perform well someday and still find today’s practice rewarding in itself."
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
      "puzzleId": "flow-and-the-autotelic-self",
      "puzzleRevision": "fnv1a32:0a85866a",
      "board": {
        "width": 670,
        "height": 480
      },
      "nodes": {
        "term:challenge-skill balance": {
          "x": 575.55,
          "y": 233.85,
          "pinned": false
        },
        "term:clear goals": {
          "x": 438.46,
          "y": 178.39,
          "pinned": false
        },
        "term:immediate feedback": {
          "x": 356.23,
          "y": 23,
          "pinned": false
        },
        "term:merging of action and awareness": {
          "x": 550.35,
          "y": 23,
          "pinned": false
        },
        "term:loss of self-consciousness": {
          "x": 103.9,
          "y": 209.65,
          "pinned": false
        },
        "term:transformation of time": {
          "x": 282.69,
          "y": 263.61,
          "pinned": false
        },
        "term:sense of control": {
          "x": 237.86,
          "y": 103.03,
          "pinned": false
        },
        "term:effortless concentration": {
          "x": 97.6,
          "y": 23,
          "pinned": false
        },
        "term:psychic entropy": {
          "x": 440.37,
          "y": 308.55,
          "pinned": false
        },
        "term:attention as psychic energy": {
          "x": 237.95,
          "y": 457,
          "pinned": false
        },
        "term:negentropy": {
          "x": 80.7,
          "y": 457,
          "pinned": false
        },
        "term:autotelic personality": {
          "x": 436.86,
          "y": 457,
          "pinned": false
        },
        "term:autotelic activity": {
          "x": 591.3,
          "y": 410.42,
          "pinned": false
        },
        "term:ordered attention": {
          "x": 75.55,
          "y": 387.5,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3475.41,
        "score": 3475.406633596401
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:17:53.075Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "flow-and-the-autotelic-self",
      "puzzleRevision": "fnv1a32:0a85866a",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 216.22,
          "y": 256.4,
          "pinned": false
        },
        "cluster:1": {
          "x": 793.78,
          "y": 256.4,
          "pinned": false
        },
        "cluster:2": {
          "x": 505,
          "y": 486.2,
          "pinned": false
        }
      },
      "bridges": {
        "term:autotelic activity": {
          "x": 434.15,
          "y": 297.76,
          "pinned": false
        },
        "term:ordered attention": {
          "x": 745.47,
          "y": 411.1,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "challenge-skill balance",
          "clear goals",
          "immediate feedback",
          "merging of action and awareness"
        ],
        "cluster:1": [
          "loss of self-consciousness",
          "transformation of time",
          "sense of control",
          "effortless concentration"
        ],
        "cluster:2": [
          "psychic entropy",
          "attention as psychic energy",
          "negentropy",
          "autotelic personality"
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
        "totalLength": 263.4644011048057
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:17:55.666Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "flow-and-the-autotelic-self",
      "puzzleRevision": "fnv1a32:0a85866a",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:challenge-skill balance": {
          "x": 386.03,
          "y": 176.59
        },
        "term:clear goals": {
          "x": 335.72,
          "y": 22.04
        },
        "term:immediate feedback": {
          "x": 479.03,
          "y": 22
        },
        "term:merging of action and awareness": {
          "x": 723.85,
          "y": 22
        },
        "term:loss of self-consciousness": {
          "x": 817.33,
          "y": 273.87
        },
        "term:transformation of time": {
          "x": 887.47,
          "y": 464.55
        },
        "term:sense of control": {
          "x": 836.06,
          "y": 628
        },
        "term:effortless concentration": {
          "x": 659.07,
          "y": 609.8
        },
        "term:psychic entropy": {
          "x": 464.62,
          "y": 607.17
        },
        "term:attention as psychic energy": {
          "x": 140.25,
          "y": 628
        },
        "term:negentropy": {
          "x": 118.87,
          "y": 454.06
        },
        "term:autotelic personality": {
          "x": 206.93,
          "y": 241.71
        },
        "term:autotelic activity": {
          "x": 501.25,
          "y": 316.5
        },
        "term:ordered attention": {
          "x": 539.34,
          "y": 474
        },
        "cluster:0": {
          "x": 569.72,
          "y": 162.82
        },
        "cluster:1": {
          "x": 697.72,
          "y": 426.32
        },
        "cluster:2": {
          "x": 318.77,
          "y": 448.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:17:58.611Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "auto",
    "savedAt": "2026-10-08T01:17:50.258Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
