// Generated from content/puzzles/psychology-schools.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "psychology-schools",
  "title": "Schools of psychology",
  "category": "psychology",
  "info": {
    "citations": [
      {
        "title": "History of Psychology",
        "author": "OpenStax",
        "publisher": "Psychology 2e",
        "year": "2020",
        "url": "https://openstax.org/books/psychology-2e/pages/1-2-history-of-psychology"
      },
      {
        "title": "Operant Conditioning",
        "author": "OpenStax",
        "publisher": "Psychology 2e",
        "year": "2020",
        "url": "https://openstax.org/books/psychology-2e/pages/6-3-operant-conditioning"
      },
      {
        "title": "A Theory of Human Motivation",
        "author": "Maslow, Abraham H.",
        "publisher": "Psychological Review",
        "year": "1943",
        "pages": "370–396",
        "url": "https://doi.org/10.1037/h0054346"
      }
    ]
  },
  "clusters": [
    {
      "id": "behaviorism",
      "name": "Behaviorism",
      "color": "teal",
      "fact": "Behaviorist approaches explain learned behavior through links between stimuli and responses and through the consequences of actions. Behaviorists differed over how to treat private events such as thoughts and feelings.",
      "terms": [
        "conditioning",
        "reinforcement",
        "Pavlov",
        "operant conditioning"
      ],
      "seeds": [
        "conditioning",
        "reinforcement"
      ],
      "termInfo": {
        "conditioning": {
          "text": "Learning to associate a neutral stimulus with one that already triggers a response — Pavlov's dogs learning to salivate at a bell.",
          "links": [
            {
              "href": "wiki:Classical conditioning"
            }
          ]
        },
        "Pavlov": {
          "text": "The Russian physiologist whose experiments with dogs discovered classical conditioning.",
          "links": [
            {
              "href": "wiki:Ivan Pavlov"
            }
          ]
        },
        "operant conditioning": {
          "text": "Skinner's principle that behavior is shaped by its consequences — reinforced actions repeat, punished ones fade.",
          "links": [
            {
              "href": "wiki:Operant conditioning"
            }
          ]
        },
        "reinforcement": {
          "links": [
            {
              "href": "wiki:Reinforcement"
            }
          ]
        }
      },
      "info": {
        "text": "A school of psychology that explains behavior purely through its observable causes and effects, treating what can be measured from the outside as the proper subject of study — not inner thoughts or feelings.",
        "links": [
          {
            "href": "wiki:Behaviorism"
          }
        ]
      }
    },
    {
      "id": "psychoanalysis",
      "name": "Psychoanalysis",
      "color": "blue",
      "fact": "Psychoanalysis holds that unconscious drives and conflicts, often repressed, shape behavior without a person's awareness.",
      "terms": [
        "id",
        "repression",
        "Freud",
        "ego"
      ],
      "seeds": [
        "id",
        "repression"
      ],
      "termInfo": {
        "id": {
          "text": "In Freud's model, the primitive part of the mind driven by instinct and desire, with no regard for consequences.",
          "links": [
            {
              "href": "wiki:Id, ego and superego"
            }
          ]
        },
        "repression": {
          "text": "Freud's term for unconsciously pushing a distressing thought or desire out of awareness.",
          "links": [
            {
              "href": "wiki:Repression (psychoanalysis)"
            }
          ]
        },
        "ego": {
          "text": "In Freud's model, the rational part of the mind that mediates between the id's impulses and reality's demands.",
          "links": [
            {
              "href": "wiki:Id, ego and superego"
            }
          ]
        },
        "Freud": {
          "links": [
            {
              "href": "wiki:Sigmund Freud"
            }
          ]
        }
      },
      "info": {
        "text": "A school of psychology that treats behavior as shaped by hidden inner conflicts and drives a person isn't consciously aware of.",
        "links": [
          {
            "href": "wiki:Psychoanalysis"
          }
        ]
      }
    },
    {
      "id": "humanistic-psychology",
      "name": "Humanistic psychology",
      "color": "amber",
      "fact": "Humanistic psychology focuses on conscious growth toward self-actualization, treating people as active authors of their own development.",
      "terms": [
        "self-actualization",
        "hierarchy of needs",
        "Maslow"
      ],
      "seeds": [
        "self-actualization",
        "hierarchy of needs"
      ],
      "termInfo": {
        "self-actualization": {
          "links": [
            {
              "href": "wiki:Self-actualization"
            }
          ]
        },
        "hierarchy of needs": {
          "links": [
            {
              "href": "wiki:Maslow's hierarchy of needs"
            }
          ]
        },
        "Maslow": {
          "text": "The psychologist who proposed the hierarchy of needs and the concept of self-actualization.",
          "links": [
            {
              "href": "wiki:Abraham Maslow"
            }
          ]
        }
      },
      "info": {
        "text": "A school of psychology that emphasizes personal growth and each person's active role in shaping their own development, rather than being wholly shaped by outside forces.",
        "links": [
          {
            "href": "wiki:Humanistic psychology"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "determinism",
      "term": "determinism",
      "clusters": [
        0,
        1
      ],
      "fact": "Behaviorism and psychoanalysis both explain actions that may feel freely chosen by tracing influences on them. Behaviorists emphasize learning history, while psychoanalytic accounts emphasize unconscious wishes and conflicts.",
      "info": {
        "links": [
          {
            "href": "wiki:Determinism"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "conditioning",
        "id"
      ]
    },
    {
      "id": "the-unconscious",
      "term": "the unconscious",
      "clusters": [
        1,
        2
      ],
      "fact": "Freudian psychoanalysis puts unconscious processes at the center of explanation. Humanistic psychology gives more attention to lived experience, agency, and the conditions that support growth.",
      "info": {
        "links": [
          {
            "href": "wiki:Unconscious mind"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "id",
        null
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Three ways to ask why people act",
    "summary": "Compare the kinds of explanation behaviorism, psychoanalysis, and humanistic psychology look for.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose a student repeatedly avoids speaking in class, even when they have something to say. A behaviorist, a psychoanalyst, and a humanistic psychologist would notice different things and ask different questions about the pattern.\n\nA **behaviorist** would look at what the student has learned from experience. Ivan Pavlov’s experiments illustrate **classical conditioning**, in which a previously neutral cue comes to elicit a learned response after being paired with another stimulus. The setting itself could come to evoke anxiety after embarrassing experiences. **Operant conditioning** concerns how consequences change the frequency of a behavior. If staying silent brings immediate relief and makes silence more likely next time, that relief can function as **reinforcement**.\n\nA **psychoanalyst** in the Freudian tradition would ask whether unconscious wishes, fears, or conflicts help sustain the pattern. **Repression** is Freud’s proposed process by which disturbing material is kept out of awareness. In his later model, the **id** names the demands of the drives and the **ego** helps negotiate those demands, external reality, and other constraints. Much of the ego’s activity can also be unconscious. These are concepts from a historical theory of mind.\n\n**Humanistic psychology** would attend to the student’s experience and capacity for growth. Abraham Maslow used **self-actualization** for realizing one’s potential and placed it in a **hierarchy of needs** that also includes safety, belonging, and esteem. A student who feels secure and accepted may be better able to speak in a way they find meaningful. The three traditions emphasize different sources of explanation: learning history, unconscious conflict, and a person’s experience of growth and choice."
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
      "puzzleId": "psychology-schools",
      "puzzleRevision": "fnv1a32:46efda55",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:conditioning": {
          "x": 373.79,
          "y": 208.91,
          "pinned": false
        },
        "term:reinforcement": {
          "x": 280.99,
          "y": 122.57,
          "pinned": false
        },
        "term:Pavlov": {
          "x": 177.46,
          "y": 152.77,
          "pinned": false
        },
        "term:operant conditioning": {
          "x": 237.26,
          "y": 268.09,
          "pinned": false
        },
        "term:id": {
          "x": 467.67,
          "y": 376.19,
          "pinned": false
        },
        "term:repression": {
          "x": 407.16,
          "y": 437,
          "pinned": false
        },
        "term:Freud": {
          "x": 502.41,
          "y": 437,
          "pinned": false
        },
        "term:ego": {
          "x": 533.94,
          "y": 370.96,
          "pinned": false
        },
        "term:self-actualization": {
          "x": 561.3,
          "y": 143.54,
          "pinned": false
        },
        "term:hierarchy of needs": {
          "x": 417.19,
          "y": 70.93,
          "pinned": false
        },
        "term:Maslow": {
          "x": 531.37,
          "y": 23.62,
          "pinned": false
        },
        "term:determinism": {
          "x": 369.43,
          "y": 329.28,
          "pinned": false
        },
        "term:the unconscious": {
          "x": 488.24,
          "y": 276.76,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1843.72,
        "score": 1843.7172346986813
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:24:13.819Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "psychology-schools",
      "puzzleRevision": "fnv1a32:46efda55",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 276.81,
          "y": 375.07,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 203.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 683.19,
          "y": 375.07,
          "pinned": false
        }
      },
      "bridges": {
        "term:determinism": {
          "x": 304.87,
          "y": 215.93,
          "pinned": false
        },
        "term:the unconscious": {
          "x": 655.13,
          "y": 215.93,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "conditioning",
          "reinforcement",
          "Pavlov",
          "operant conditioning"
        ],
        "cluster:1": [
          "id",
          "repression",
          "Freud",
          "ego"
        ],
        "cluster:2": [
          "self-actualization",
          "hierarchy of needs",
          "Maslow"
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
        "totalLength": 228.3946390294538
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:24:16.391Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "psychology-schools",
      "puzzleRevision": "fnv1a32:46efda55",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:conditioning": {
          "x": 368.28,
          "y": 318.91
        },
        "term:reinforcement": {
          "x": 271.51,
          "y": 551.14
        },
        "term:Pavlov": {
          "x": 170.89,
          "y": 502.28
        },
        "term:operant conditioning": {
          "x": 162.75,
          "y": 368.62
        },
        "term:id": {
          "x": 410.84,
          "y": 232.76
        },
        "term:repression": {
          "x": 202.26,
          "y": 150.06
        },
        "term:Freud": {
          "x": 248.77,
          "y": 52.79
        },
        "term:ego": {
          "x": 350.69,
          "y": 22
        },
        "term:self-actualization": {
          "x": 808.45,
          "y": 346.01
        },
        "term:hierarchy of needs": {
          "x": 791.09,
          "y": 510.51
        },
        "term:Maslow": {
          "x": 672.17,
          "y": 556.78
        },
        "term:determinism": {
          "x": 261.05,
          "y": 255.74
        },
        "term:the unconscious": {
          "x": 502.17,
          "y": 285.64
        },
        "cluster:0": {
          "x": 301.75,
          "y": 424.08
        },
        "cluster:1": {
          "x": 344.3,
          "y": 154.92
        },
        "cluster:2": {
          "x": 646.54,
          "y": 412.13
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:24:18.912Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:24:11.435Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
