// Generated from content/puzzles/philosophy-branches.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "philosophy-branches",
  "title": "Branches of philosophy",
  "category": "philosophy",
  "info": {
    "citations": [
      {
        "title": "Logic: A Complete Introduction",
        "author": "Lee, Siu-Fan",
        "publisher": "John Murray Press",
        "year": "2017",
        "pages": "17–23"
      },
      {
        "title": "An Overview of Contemporary Philosophy",
        "author": "OpenStax",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/introduction-philosophy/pages/1-4-an-overview-of-contemporary-philosophy"
      }
    ]
  },
  "clusters": [
    {
      "id": "epistemology",
      "name": "Epistemology",
      "color": "teal",
      "fact": "Epistemology studies what knowledge is and what justifies believing something is true.",
      "terms": [
        "justified belief",
        "skepticism",
        "knowledge",
        "evidence"
      ],
      "seeds": [
        "justified belief",
        "skepticism"
      ],
      "termInfo": {
        "evidence": {
          "links": [
            {
              "href": "wiki:Evidence"
            }
          ]
        },
        "justified belief": {
          "text": "The traditional core requirement for knowledge: a belief must not just be true, but backed by adequate reasons or evidence.",
          "links": [
            {
              "href": "wiki:Justification (epistemology)"
            }
          ]
        },
        "knowledge": {
          "links": [
            {
              "href": "wiki:Knowledge"
            }
          ]
        },
        "skepticism": {
          "links": [
            {
              "href": "wiki:Skepticism"
            }
          ]
        }
      },
      "info": {
        "text": "The branch of philosophy concerned with what separates a well-grounded claim from a mere opinion, and what it takes to be warranted in accepting something as true.",
        "links": [
          {
            "href": "wiki:Epistemology"
          }
        ]
      }
    },
    {
      "id": "ethics",
      "name": "Ethics",
      "color": "blue",
      "fact": "Ethics asks what makes an action right or wrong, and what we owe to one another.",
      "terms": [
        "virtue",
        "duty",
        "consequences",
        "moral agent"
      ],
      "seeds": [
        "virtue",
        "duty"
      ],
      "termInfo": {
        "consequences": {
          "text": "The ethical view that an action's rightness depends only on its outcomes, not the intentions or rules behind it.",
          "links": [
            {
              "href": "wiki:Consequentialism"
            }
          ]
        },
        "duty": {
          "links": [
            {
              "href": "wiki:Duty"
            }
          ]
        },
        "moral agent": {
          "links": [
            {
              "href": "wiki:Moral agency"
            }
          ]
        },
        "virtue": {
          "links": [
            {
              "href": "wiki:Virtue"
            }
          ]
        }
      },
      "info": {
        "text": "The branch of philosophy concerned with how to distinguish right conduct from wrong, and what standards should guide the choices people make.",
        "links": [
          {
            "href": "wiki:Ethics"
          }
        ]
      }
    },
    {
      "id": "metaphysics",
      "name": "Metaphysics",
      "color": "amber",
      "fact": "Metaphysics studies the fundamental nature of reality — what exists, and what it means for one thing to cause another.",
      "terms": [
        "being",
        "causation",
        "identity",
        "substance"
      ],
      "seeds": [
        "being",
        "causation"
      ],
      "termInfo": {
        "being": {
          "links": [
            {
              "href": "wiki:Existence"
            }
          ]
        },
        "causation": {
          "text": "The relationship between cause and effect — what it means for one event to bring about another.",
          "links": [
            {
              "href": "wiki:Causality"
            }
          ]
        },
        "identity": {
          "text": "What makes a thing the same thing over time, even as it changes.",
          "links": [
            {
              "href": "wiki:Identity (philosophy)"
            }
          ]
        },
        "substance": {
          "text": "The idea that beneath a thing's changing properties there's an underlying \"stuff\" that persists and bears them.",
          "links": [
            {
              "href": "wiki:Substance theory"
            }
          ]
        }
      },
      "info": {
        "text": "The branch of philosophy concerned with the ultimate nature of reality: what fundamentally exists, and how the world's most basic building blocks relate to and affect one another.",
        "links": [
          {
            "href": "wiki:Metaphysics"
          }
        ]
      }
    },
    {
      "id": "logic",
      "name": "Logic",
      "color": "magenta",
      "fact": "Logic studies what makes an argument valid — whether its conclusion truly follows from its premises.",
      "terms": [
        "validity",
        "syllogism",
        "inference",
        "soundness"
      ],
      "seeds": [
        "validity",
        "syllogism"
      ],
      "termInfo": {
        "inference": {
          "links": [
            {
              "href": "wiki:Inference"
            }
          ]
        },
        "soundness": {
          "links": [
            {
              "href": "wiki:Soundness"
            }
          ]
        },
        "syllogism": {
          "text": "A logical argument with two premises and a conclusion that necessarily follows — the classic form: \"All men are mortal; Socrates is a man; therefore Socrates is mortal.\"",
          "links": [
            {
              "href": "wiki:Syllogism"
            }
          ]
        },
        "validity": {
          "text": "An argument is valid when its conclusion truly follows from its premises — regardless of whether the premises are actually true.",
          "links": [
            {
              "href": "wiki:Validity (logic)"
            }
          ]
        }
      },
      "info": {
        "text": "The branch of philosophy concerned with the structure of good reasoning — what makes a conclusion genuinely follow from the statements that precede it.",
        "links": [
          {
            "href": "wiki:Logic"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "free-will",
      "term": "free will",
      "clusters": [
        1,
        2
      ],
      "fact": "Debates about free will link metaphysics and ethics by asking what kind of control a person must have over an action to be morally responsible for it.",
      "info": {
        "links": [
          {
            "href": "wiki:Free will"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "moral agent",
        "causation"
      ]
    },
    {
      "id": "truth",
      "term": "truth",
      "clusters": [
        0,
        3
      ],
      "fact": "Truth bridges the two: epistemology asks what justifies believing a claim is true, while logic studies what makes an argument's conclusion follow validly, regardless of whether its premises happen to be true.",
      "info": {
        "links": [
          {
            "href": "wiki:Truth"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "knowledge",
        "soundness"
      ]
    },
    {
      "id": "necessity",
      "term": "necessity",
      "clusters": [
        2,
        3
      ],
      "fact": "Necessity bridges the two: logic studies which conclusions must follow given their premises, while metaphysics asks which truths about reality itself could not have been otherwise.",
      "info": {
        "text": "A truth that couldn't have been otherwise, in any possible circumstance — as opposed to one that just happens to be true.",
        "links": [
          {
            "href": "wiki:Metaphysical necessity"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "validity"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Four kinds of philosophical question",
    "summary": "Use one everyday case to distinguish questions about knowledge, conduct, reality, and reasoning.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose a neighbor receives a notice that their water is unsafe. They wonder whether to trust it, what caused the problem, and whether to warn other people. Each question calls for a different kind of inquiry.\n\n**Epistemology** asks what makes a belief count as knowledge. Your neighbor might check who issued the notice, how the sample was collected, and whether the result applies to their building. These details matter because a belief can be true by luck. Philosophical **skepticism** asks whether the grounds for a claim are as strong as they first appear.\n\n**Ethics** asks what people should do and what they owe one another. A duty to warn others, the likely consequences of raising a false alarm, and virtues such as honesty and care can each matter to the decision. **Metaphysics** asks what reality must be like for claims about it to make sense. The water test may reveal a particular cause. The philosophical question is what it means for one event to *cause* another, or what it takes for something to remain the same thing as it changes. Questions about **free will** likewise connect what human agency is with when a person can fairly be held responsible.\n\n**Logic** asks what follows from what. If the notice applies to every apartment in the building, and your neighbor lives in that building, then the notice applies to their apartment. That inference is **valid** because the premises guarantee the conclusion. The argument is **sound** if those premises are also true. Logical necessity concerns what must follow from the stated premises. Metaphysical necessity concerns what could not have been otherwise in reality."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code"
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
      "puzzleId": "philosophy-branches",
      "puzzleRevision": "fnv1a32:3c14533f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:justified belief": {
          "x": 465.51,
          "y": 194.74,
          "pinned": false
        },
        "term:skepticism": {
          "x": 576.55,
          "y": 127.34,
          "pinned": false
        },
        "term:knowledge": {
          "x": 387.82,
          "y": 94.6,
          "pinned": false
        },
        "term:evidence": {
          "x": 487.05,
          "y": 73.02,
          "pinned": false
        },
        "term:virtue": {
          "x": 818.89,
          "y": 422.34,
          "pinned": false
        },
        "term:duty": {
          "x": 890.04,
          "y": 386.87,
          "pinned": false
        },
        "term:consequences": {
          "x": 820.12,
          "y": 317.64,
          "pinned": false
        },
        "term:moral agent": {
          "x": 723.01,
          "y": 388.89,
          "pinned": false
        },
        "term:being": {
          "x": 422.66,
          "y": 435.33,
          "pinned": false
        },
        "term:causation": {
          "x": 511.74,
          "y": 411.93,
          "pinned": false
        },
        "term:identity": {
          "x": 486.68,
          "y": 510.33,
          "pinned": false
        },
        "term:substance": {
          "x": 385.56,
          "y": 519.62,
          "pinned": false
        },
        "term:validity": {
          "x": 281.22,
          "y": 311.5,
          "pinned": false
        },
        "term:syllogism": {
          "x": 180.02,
          "y": 303.09,
          "pinned": false
        },
        "term:inference": {
          "x": 226.37,
          "y": 396.97,
          "pinned": false
        },
        "term:soundness": {
          "x": 241.23,
          "y": 218.16,
          "pinned": false
        },
        "term:free will": {
          "x": 616.19,
          "y": 419.08,
          "pinned": false
        },
        "term:truth": {
          "x": 302.31,
          "y": 144.67,
          "pinned": false
        },
        "term:necessity": {
          "x": 331.03,
          "y": 400,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2266.61,
        "score": 2266.6142694783966
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:25:27.876Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "philosophy-branches",
      "puzzleRevision": "fnv1a32:3c14533f",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 248.6,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 211.19,
          "pinned": false
        },
        "cluster:2": {
          "x": 801.4,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 584.81,
          "pinned": false
        }
      },
      "bridges": {
        "term:free will": {
          "x": 663.2,
          "y": 304.59,
          "pinned": false
        },
        "term:truth": {
          "x": 386.8,
          "y": 491.41,
          "pinned": false
        },
        "term:necessity": {
          "x": 663.2,
          "y": 491.41,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "justified belief",
          "skepticism",
          "knowledge",
          "evidence"
        ],
        "cluster:1": [
          "virtue",
          "duty",
          "consequences",
          "moral agent"
        ],
        "cluster:2": [
          "being",
          "causation",
          "identity",
          "substance"
        ],
        "cluster:3": [
          "validity",
          "syllogism",
          "inference",
          "soundness"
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
        "totalLength": 318.49561297495177
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:25:30.298Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "philosophy-branches",
      "puzzleRevision": "fnv1a32:3c14533f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:justified belief": {
          "x": 429.44,
          "y": 22
        },
        "term:skepticism": {
          "x": 336.85,
          "y": 124.25
        },
        "term:knowledge": {
          "x": 485.67,
          "y": 282.01
        },
        "term:evidence": {
          "x": 574.47,
          "y": 170.82
        },
        "term:virtue": {
          "x": 844.59,
          "y": 345.49
        },
        "term:duty": {
          "x": 782.13,
          "y": 284.32
        },
        "term:consequences": {
          "x": 813.2,
          "y": 453.71
        },
        "term:moral agent": {
          "x": 678.86,
          "y": 282.66
        },
        "term:being": {
          "x": 511.82,
          "y": 386.21
        },
        "term:causation": {
          "x": 567.51,
          "y": 545.86
        },
        "term:identity": {
          "x": 471.28,
          "y": 598
        },
        "term:substance": {
          "x": 371.23,
          "y": 553.46
        },
        "term:validity": {
          "x": 174.97,
          "y": 436.04
        },
        "term:syllogism": {
          "x": 89.32,
          "y": 367.81
        },
        "term:inference": {
          "x": 75.4,
          "y": 255.97
        },
        "term:soundness": {
          "x": 287.95,
          "y": 321.91
        },
        "term:free will": {
          "x": 606.54,
          "y": 440.17
        },
        "term:truth": {
          "x": 312.78,
          "y": 225
        },
        "term:necessity": {
          "x": 319.59,
          "y": 430.03
        },
        "cluster:0": {
          "x": 455.73,
          "y": 163.49
        },
        "cluster:1": {
          "x": 727.3,
          "y": 380.78
        },
        "cluster:2": {
          "x": 466.75,
          "y": 482.51
        },
        "cluster:3": {
          "x": 188.14,
          "y": 327.19
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:25:33.005Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:25:25.546Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
