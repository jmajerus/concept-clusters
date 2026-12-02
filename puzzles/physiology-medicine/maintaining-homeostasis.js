// Generated from content/puzzles/maintaining-homeostasis.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "maintaining-homeostasis",
  "title": "Maintaining homeostasis",
  "category": "physiology-medicine",
  "info": {
    "text": "How the body monitors internal conditions, compares them with workable ranges, and coordinates responses that limit deviations.",
    "links": [
      {
        "href": "wiki:Homeostasis"
      },
      {
        "href": "https://my.clevelandclinic.org/health/articles/homeostasis"
      }
    ],
    "citations": [
      {
        "title": "Homeostasis",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
      },
      {
        "title": "Functions of the Integumentary System",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-3-functions-of-the-integumentary-system"
      }
    ]
  },
  "clusters": [
    {
      "id": "monitoring-conditions",
      "name": "Monitoring conditions",
      "color": "teal",
      "fact": "Homeostatic control begins when a receptor detects a stimulus—a change in a regulated variable—and converts information about it into a sensory signal.",
      "terms": [
        "regulated variable",
        "stimulus",
        "receptor",
        "sensory signal"
      ],
      "seeds": [
        "stimulus",
        "receptor"
      ],
      "termInfo": {
        "regulated variable": {
          "text": "A measurable internal condition, such as temperature, blood glucose or carbon dioxide, that regulatory mechanisms keep within workable limits.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "stimulus": {
          "text": "A detectable change in the internal or external environment that can begin a regulatory response.",
          "links": [
            {
              "href": "wiki:Stimulus (physiology)"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "receptor": {
          "text": "The sensing component that detects a relevant change and converts it into information the regulatory system can use.",
          "links": [
            {
              "href": "wiki:Sensory system"
            },
            {
              "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
            }
          ]
        },
        "sensory signal": {
          "text": "Information about the direction and size of a detected change, carried toward the system that coordinates a response.",
          "links": [
            {
              "href": "wiki:Afferent nerve fiber"
            },
            {
              "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Sensory system"
          },
          {
            "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
          }
        ]
      }
    },
    {
      "id": "comparing-with-a-target",
      "name": "Comparing with a target",
      "color": "blue",
      "fact": "A control center integrates incoming information, compares the regulated variable with a set point or acceptable range, and determines whether a corrective response is needed.",
      "terms": [
        "control center",
        "set point",
        "normal range",
        "integration"
      ],
      "seeds": [
        "control center",
        "set point"
      ],
      "termInfo": {
        "control center": {
          "text": "The coordinating part of a regulatory system that evaluates input and determines an appropriate response; the hypothalamus serves this role in many homeostatic processes.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/22566-hypothalamus"
            }
          ]
        },
        "set point": {
          "text": "A target or reference value around which a variable is regulated; some physiological set points can shift with time or circumstances.",
          "links": [
            {
              "href": "wiki:Setpoint (control system)"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "normal range": {
          "text": "An acceptable band of values rather than one perfectly fixed number; healthy regulation allows limited variation within that band.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "integration": {
          "text": "The combining and interpretation of incoming information so the regulatory system can choose the direction and strength of its response.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Homeostasis"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/22566-hypothalamus"
          }
        ]
      }
    },
    {
      "id": "producing-a-correction",
      "name": "Producing a correction",
      "color": "amber",
      "fact": "An output signal activates an effector, whose physiological response moves the regulated variable toward dynamic balance rather than holding it perfectly constant.",
      "terms": [
        "output signal",
        "effector",
        "physiological response",
        "dynamic equilibrium"
      ],
      "seeds": [
        "effector",
        "physiological response"
      ],
      "termInfo": {
        "output signal": {
          "text": "A neural or hormonal instruction sent from a control center toward the tissue that will carry out the response.",
          "links": [
            {
              "href": "wiki:Efferent nerve fiber"
            },
            {
              "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
            }
          ]
        },
        "effector": {
          "text": "A muscle, gland, organ or other target whose altered activity changes the regulated variable.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "physiological response": {
          "text": "The functional change produced by an effector, such as sweating, changing ventilation or altering hormone release.",
          "links": [
            {
              "href": "wiki:Physiology"
            },
            {
              "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
            }
          ]
        },
        "dynamic equilibrium": {
          "text": "In this homeostasis context, relative stability maintained by continual regulation. A physiological variable can fluctuate within a useful range while the body does work to maintain it, a condition often described as a dynamic steady state.",
          "links": [
            {
              "href": "wiki:Homeostasis"
            },
            {
              "href": "https://my.clevelandclinic.org/health/articles/homeostasis"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Homeostasis"
          },
          {
            "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "afferent-pathway",
      "term": "afferent pathway",
      "clusters": [
        0,
        1
      ],
      "fact": "An afferent pathway bridges monitoring and comparison by carrying sensory information from a receptor toward a control center.",
      "info": {
        "text": "A route that carries sensory information inward toward a coordinating part of the nervous or regulatory system.",
        "links": [
          {
            "href": "wiki:Afferent nerve fiber"
          },
          {
            "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "receptor",
        "control center"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "efferent-pathway",
      "term": "efferent pathway",
      "clusters": [
        1,
        2
      ],
      "fact": "An efferent pathway bridges comparison and correction by carrying an output command away from a control center toward an effector.",
      "info": {
        "text": "A route that carries instructions outward from a coordinating center to muscles, glands or other effectors.",
        "links": [
          {
            "href": "wiki:Efferent nerve fiber"
          },
          {
            "href": "https://www.ncbi.nlm.nih.gov/books/NBK559138/"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "control center",
        "effector"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "negative-feedback",
      "term": "negative feedback",
      "clusters": [
        2,
        0
      ],
      "fact": "Negative feedback closes the loop: an effector response opposes the original deviation, so receptors detect less need for continued correction as the regulated variable moves back toward its workable range.",
      "info": {
        "text": "A regulatory relationship in which a response reduces the change that triggered it, limiting deviation rather than reinforcing it.",
        "links": [
          {
            "href": "wiki:Negative feedback"
          },
          {
            "href": "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
          }
        ]
      },
      "conceptId": "negative-feedback",
      "relationKind": "dynamic",
      "idealTerms": [
        "physiological response",
        "regulated variable"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "See how homeostatic control appears in specific body systems."
    },
    "entries": [
      {
        "id": "integumentary-system",
        "reason": "Apply feedback control to sweating, skin blood flow and the regulation of body temperature.",
        "via": [
          "temperature regulation",
          "negative feedback"
        ]
      },
      {
        "id": "breathing-gas-exchange",
        "reason": "See how changes in breathing help keep oxygen, carbon dioxide and acid-base conditions within workable ranges.",
        "via": [
          "blood gases",
          "negative feedback"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How the body responds to a change",
    "summary": "Follow a feedback loop from the first signal to the response and back.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "When you walk from a cool room into a hot one, your body starts gaining heat. Temperature is a **regulated variable**, a condition the body helps keep within a workable range. **Homeostasis** is the ongoing regulation that makes this possible despite changes inside and outside the body.\n\nA change in temperature acts as a **stimulus**. Temperature-sensitive **receptors** in the skin and elsewhere provide information about the change. When sensory information travels toward the central nervous system, its route is called an **afferent pathway**. A **control center** integrates incoming information and coordinates a response. In temperature regulation, a region of the brain called the hypothalamus plays an important role. A **set point** is a target value in a simple model of regulation. A **normal range** recognizes that useful values can vary around a target and across circumstances.\n\nAn **efferent pathway** carries an output away from the central nervous system. An **effector** is a tissue that carries out the response. Sweat glands can increase secretion, and blood vessels near the skin can change how much blood flows through them. Sweat cools the body when it evaporates. If these responses reduce the original change, the signals driving them can diminish.\n\nThis is **negative feedback**. The response opposes the initial deviation, and its effect changes the next signal going through the loop. Homeostasis maintains a dynamic balance through continued activity and energy use. Temperature and other regulated variables can fluctuate even while they stay within a useful range."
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
      "puzzleId": "maintaining-homeostasis",
      "puzzleRevision": "fnv1a32:ad6568ee",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:regulated variable": {
          "x": 165.65,
          "y": 241.29,
          "pinned": false
        },
        "term:stimulus": {
          "x": 181.85,
          "y": 112.43,
          "pinned": false
        },
        "term:receptor": {
          "x": 222.25,
          "y": 23,
          "pinned": false
        },
        "term:sensory signal": {
          "x": 66.1,
          "y": 130.75,
          "pinned": false
        },
        "term:control center": {
          "x": 443.89,
          "y": 147.79,
          "pinned": false
        },
        "term:set point": {
          "x": 564.21,
          "y": 153.26,
          "pinned": false
        },
        "term:normal range": {
          "x": 524.76,
          "y": 46.14,
          "pinned": false
        },
        "term:integration": {
          "x": 405.87,
          "y": 26.87,
          "pinned": false
        },
        "term:output signal": {
          "x": 343.69,
          "y": 437,
          "pinned": false
        },
        "term:effector": {
          "x": 440.01,
          "y": 375.92,
          "pinned": false
        },
        "term:physiological response": {
          "x": 335.49,
          "y": 279.1,
          "pinned": false
        },
        "term:dynamic equilibrium": {
          "x": 558.15,
          "y": 437,
          "pinned": false
        },
        "term:afferent pathway": {
          "x": 305.43,
          "y": 114.12,
          "pinned": false
        },
        "term:efferent pathway": {
          "x": 509.98,
          "y": 274.03,
          "pinned": false
        },
        "term:negative feedback": {
          "x": 207.96,
          "y": 393.77,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2334.57,
        "score": 2334.574890454916
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:28:33.740Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "maintaining-homeostasis",
      "puzzleRevision": "fnv1a32:ad6568ee",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 239.95,
          "y": 253.11,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 447.78,
          "pinned": false
        },
        "cluster:2": {
          "x": 720.05,
          "y": 253.11,
          "pinned": false
        }
      },
      "bridges": {
        "term:afferent pathway": {
          "x": 286.43,
          "y": 423.98,
          "pinned": false
        },
        "term:efferent pathway": {
          "x": 673.57,
          "y": 423.98,
          "pinned": false
        },
        "term:negative feedback": {
          "x": 480,
          "y": 253.11,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "regulated variable",
          "stimulus",
          "receptor",
          "sensory signal"
        ],
        "cluster:1": [
          "control center",
          "set point",
          "normal range",
          "integration"
        ],
        "cluster:2": [
          "output signal",
          "effector",
          "physiological response",
          "dynamic equilibrium"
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
        "totalLength": 444.43365080366095
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:28:35.624Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "maintaining-homeostasis",
      "puzzleRevision": "fnv1a32:ad6568ee",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:regulated variable": {
          "x": 310.9,
          "y": 135.13
        },
        "term:stimulus": {
          "x": 369.96,
          "y": 22
        },
        "term:receptor": {
          "x": 549.94,
          "y": 223.91
        },
        "term:sensory signal": {
          "x": 634.11,
          "y": 22
        },
        "term:control center": {
          "x": 540.77,
          "y": 344.6
        },
        "term:set point": {
          "x": 816.62,
          "y": 364.54
        },
        "term:normal range": {
          "x": 828.03,
          "y": 506.92
        },
        "term:integration": {
          "x": 700.22,
          "y": 594.57
        },
        "term:output signal": {
          "x": 189.31,
          "y": 581.15
        },
        "term:effector": {
          "x": 426.03,
          "y": 383.73
        },
        "term:physiological response": {
          "x": 254.85,
          "y": 303.86
        },
        "term:dynamic equilibrium": {
          "x": 133.87,
          "y": 438.79
        },
        "term:afferent pathway": {
          "x": 671.71,
          "y": 262
        },
        "term:efferent pathway": {
          "x": 502.33,
          "y": 486.04
        },
        "term:negative feedback": {
          "x": 422.46,
          "y": 253.13
        },
        "cluster:0": {
          "x": 489.3,
          "y": 94.9
        },
        "cluster:1": {
          "x": 681.83,
          "y": 436.55
        },
        "cluster:2": {
          "x": 318.77,
          "y": 483.49
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:28:37.653Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:28:31.219Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
