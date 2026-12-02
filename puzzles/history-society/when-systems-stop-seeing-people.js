// Generated from content/puzzles/when-systems-stop-seeing-people.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "when-systems-stop-seeing-people",
  "title": "When systems stop seeing people",
  "category": "history-society",
  "info": {
    "text": "How administrative representations, institutional roles, and procedural routines can obscure human consequences—and how corrective capacity restores judgment.",
    "links": [
      {
        "href": "wiki:Dehumanization"
      }
    ],
    "citations": [
      {
        "title": "The Struggle Against Dehumanization in the Age of AI",
        "author": "Majerus, John",
        "year": "2025",
        "pages": "257–259, 266"
      },
      {
        "title": "Administrative Burden: Policymaking by Other Means",
        "author": "Herd, Pamela, and Donald P. Moynihan",
        "publisher": "Russell Sage Foundation",
        "year": "2018",
        "url": "https://doi.org/10.7758/9781610448789"
      }
    ]
  },
  "clusters": [
    {
      "id": "administrative-abstraction",
      "name": "Administrative abstraction",
      "color": "teal",
      "fact": "Administrative representations make large systems manageable, but they become dehumanizing when the representation is mistaken for the person and omitted circumstances no longer matter.",
      "terms": [
        "case number",
        "eligibility category",
        "performance metric",
        "population aggregate"
      ],
      "seeds": [
        "case number",
        "performance metric"
      ],
      "termInfo": {
        "case number": {
          "text": "An identifier that lets an institution track a matter without repeatedly naming or describing the people involved.",
          "links": [
            {
              "href": "wiki:Unique identifier"
            }
          ]
        },
        "eligibility category": {
          "text": "A classification used to decide who qualifies for a benefit, service, status, or process.",
          "links": [
            {
              "href": "wiki:Administrative law"
            }
          ]
        },
        "performance metric": {
          "text": "A selected quantitative measure used to evaluate activity, output, or success.",
          "links": [
            {
              "href": "wiki:Performance indicator"
            }
          ]
        },
        "population aggregate": {
          "text": "A summary measure describing a group rather than the distinct circumstances of its members.",
          "links": [
            {
              "href": "wiki:Aggregate data"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Abstraction"
          }
        ]
      }
    },
    {
      "id": "role-insulation",
      "name": "Role insulation",
      "color": "blue",
      "fact": "Institutional roles coordinate complex work, but they can also insulate participants from the full consequences of what the organization does.",
      "terms": [
        "assigned duty",
        "chain of command",
        "divided responsibility",
        "professional detachment"
      ],
      "seeds": [
        "assigned duty",
        "chain of command"
      ],
      "termInfo": {
        "assigned duty": {
          "text": "A task understood primarily as an obligation attached to one's position.",
          "links": [
            {
              "href": "wiki:Role theory"
            }
          ]
        },
        "chain of command": {
          "text": "A hierarchy that assigns authority and channels instructions through successive levels.",
          "links": [
            {
              "href": "wiki:Chain of command"
            }
          ]
        },
        "divided responsibility": {
          "text": "A distribution of tasks in which each participant performs only part of the action producing the final outcome.",
          "links": [
            {
              "href": "wiki:Diffusion of responsibility"
            }
          ]
        },
        "professional detachment": {
          "text": "Emotional distance cultivated to support consistent performance, which can become moral distance when treated as indifference.",
          "links": [
            {
              "href": "wiki:Professional ethics"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Role theory"
          }
        ]
      }
    },
    {
      "id": "procedural-dominance",
      "name": "Procedural dominance",
      "color": "amber",
      "fact": "Procedure becomes dominant when completing the approved process substitutes for judging whether the result is humane, proportionate, and justified.",
      "terms": [
        "rule compliance",
        "checklist completion",
        "standardized treatment",
        "documentation requirement"
      ],
      "seeds": [
        "rule compliance",
        "checklist completion"
      ],
      "termInfo": {
        "rule compliance": {
          "text": "Conformity with an established instruction or requirement.",
          "links": [
            {
              "href": "wiki:Regulatory compliance"
            }
          ]
        },
        "checklist completion": {
          "text": "Verification that a predefined series of required steps or items has been addressed.",
          "links": [
            {
              "href": "wiki:Checklist"
            }
          ]
        },
        "standardized treatment": {
          "text": "A uniform response applied according to a common protocol rather than individually redesigned each time.",
          "links": [
            {
              "href": "wiki:Standardization"
            }
          ]
        },
        "documentation requirement": {
          "text": "A rule requiring actions, facts, or decisions to be recorded in a specified form.",
          "links": [
            {
              "href": "wiki:Documentation"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Bureaucracy"
          }
        ]
      }
    },
    {
      "id": "corrective-capacity",
      "name": "Corrective capacity",
      "color": "magenta",
      "fact": "A corrigible institution can receive evidence of harm, protect challenge, reconsider a decision, and change practice rather than defending the first result at all costs.",
      "terms": [
        "appeal process",
        "protected dissent",
        "discretionary review",
        "feedback loop"
      ],
      "seeds": [
        "appeal process",
        "feedback loop"
      ],
      "termInfo": {
        "appeal process": {
          "text": "A formal route for asking that a decision be reconsidered by another authority.",
          "links": [
            {
              "href": "wiki:Appeal"
            }
          ]
        },
        "protected dissent": {
          "text": "Safeguards that allow people to question policy, report wrongdoing, or disagree without retaliation.",
          "links": [
            {
              "href": "wiki:Dissent"
            }
          ]
        },
        "discretionary review": {
          "text": "Case-specific reconsideration that permits judgment rather than automatic application of a general rule.",
          "links": [
            {
              "href": "wiki:Discretion"
            }
          ]
        },
        "feedback loop": {
          "text": "A process in which information about consequences is returned to influence later decisions or behavior.",
          "links": [
            {
              "href": "wiki:Feedback"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Accountability"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "moral-distance",
      "term": "moral distance",
      "clusters": [
        0,
        1
      ],
      "fact": "Administrative abstraction and role insulation can jointly create moral distance: the person appears as a representation, while no participant remains close to the whole human consequence.",
      "info": {
        "text": "Distance from the people and consequences affected by one's decisions or actions.",
        "links": [
          {
            "href": "wiki:Moral disengagement"
          }
        ]
      },
      "conceptId": "moral-distance",
      "relationKind": "dynamic",
      "idealTerms": [
        "population aggregate",
        "professional detachment"
      ]
    },
    {
      "id": "proceduralized-moral-abdication",
      "term": "proceduralized moral abdication",
      "clusters": [
        1,
        2
      ],
      "fact": "Role insulation becomes proceduralized moral abdication when participants treat assigned duties and approved procedures as substitutes for their own responsibility to judge foreseeable harm.",
      "info": {
        "text": "The displacement of moral judgment onto roles, rules, or processes that still depend on human choices.",
        "links": [
          {
            "href": "wiki:Moral responsibility"
          }
        ]
      },
      "conceptId": "proceduralized-moral-abdication",
      "relationKind": "dynamic",
      "idealTerms": [
        "divided responsibility",
        "rule compliance"
      ]
    },
    {
      "id": "accountability",
      "term": "accountability",
      "clusters": [
        2,
        3
      ],
      "fact": "Accountability connects procedure with correction by asking both whether the process was followed and whether its outcome was justified, reviewable, and repaired when necessary.",
      "info": {
        "text": "An obligation to explain decisions, answer for consequences, and participate in correction.",
        "links": [
          {
            "href": "wiki:Accountability"
          }
        ]
      },
      "conceptId": "accountability",
      "relationKind": "evaluation",
      "idealTerms": [
        "documentation requirement",
        "discretionary review"
      ]
    }
  ],
  "lenses": [
    {
      "id": "standardization-and-abstraction",
      "prompt": "Which concepts can replace particular circumstances with standardized representations or responses?",
      "explanation": "Institutions need categories and standards, but those tools can hide relevant differences when the representation or routine is treated as the whole person or situation.",
      "label": "Standardization and abstraction",
      "definition": "Particular people or circumstances are represented through categories, measures, or uniform procedures.",
      "targets": [
        "eligibility category",
        "performance metric",
        "population aggregate",
        "checklist completion",
        "standardized treatment"
      ],
      "reasons": {
        "eligibility category": "A category sorts people according to predefined criteria rather than their full circumstances.",
        "performance metric": "A metric compresses complex activity into a selected measure.",
        "population aggregate": "An aggregate describes a group statistically while omitting individual variation.",
        "checklist completion": "A checklist standardizes attention around predetermined items.",
        "standardized treatment": "A common response can disregard circumstances that call for adaptation."
      }
    },
    {
      "id": "displaced-responsibility",
      "prompt": "Which concepts can distance an actor from personal responsibility for an outcome?",
      "explanation": "Responsibility becomes harder to locate when authority is layered, tasks are divided, detachment is valorized, and following procedure is treated as sufficient justification.",
      "label": "Displaced responsibility",
      "definition": "Personal judgment is distanced or shifted onto roles, rules, hierarchies, or divided tasks.",
      "targets": [
        "chain of command",
        "divided responsibility",
        "professional detachment",
        "rule compliance",
        "proceduralized moral abdication"
      ],
      "reasons": {
        "chain of command": "An actor may defer judgment upward to authorized superiors.",
        "divided responsibility": "No single participant experiences the whole outcome as their own action.",
        "professional detachment": "Emotional distance can become distance from moral consequence.",
        "rule compliance": "Following a rule may be offered as a complete defense of the result.",
        "proceduralized moral abdication": "The process itself is made to carry responsibility that still belongs to human agents."
      }
    },
    {
      "id": "institutional-corrigibility",
      "prompt": "Which concepts help an institution detect harm, reconsider a decision, and change course?",
      "explanation": "A corrigible institution needs channels for challenge, protected truth-telling, authority to reconsider exceptional cases, feedback about consequences, and responsibility for repair.",
      "label": "Institutional corrigibility",
      "definition": "An institution can receive challenge, reconsider decisions, and respond to harmful consequences.",
      "targets": [
        "appeal process",
        "protected dissent",
        "discretionary review",
        "feedback loop",
        "accountability"
      ],
      "reasons": {
        "appeal process": "An affected person can ask another decision-maker to review the original result.",
        "protected dissent": "People can report error or harm without retaliation.",
        "discretionary review": "A reviewer can examine whether a general rule fits a particular case.",
        "feedback loop": "Consequences return as information that can alter future action.",
        "accountability": "Decision-makers must answer for outcomes and participate in correction."
      }
    }
  ],
  "lensMode": "assignment",
  "relatedPuzzles": {
    "info": {
      "text": "Continue from institutional mechanisms to the broader diagnostic framework and its restorative alternatives."
    },
    "entries": [
      {
        "id": "distortion-and-magnification",
        "reason": "Place institutional blindness within a wider framework of distorted judgment and social magnification.",
        "via": [
          "institutional magnification",
          "moral distance"
        ]
      },
      {
        "id": "restorative-patterns",
        "reason": "Explore practices that preserve recognition, review, restraint, and repair.",
        "via": [
          "accountability",
          "corrective capacity"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Keeping people visible in administrative decisions",
    "summary": "Trace how one eligibility decision can lose sight of a person and how review can restore judgment.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a household applying for emergency housing. The office records an eligibility category, asks a worker to check documents, and measures how quickly cases are processed. Each practice helps manage a large caseload. A problem arises when a missing document is enough to close the case even though the reason it is missing could be essential to judging eligibility fairly.\n\n**Administrative abstraction** means representing people through records, categories, or statistics. It makes consistent decisions easier and leaves out details that someone must sometimes recover. **Role insulation** occurs when work is divided so that each person sees only their assigned step. The clerk checks the form, a supervisor tracks processing time, and nobody sees what the denial means for the household. Together, an incomplete record and divided responsibility can create **moral distance** from the consequences.\n\n**Procedural dominance** occurs when completing a checklist or documenting compliance substitutes for judging the result. John Majerus calls one form of this **proceduralized moral abdication**. People hand over their own responsibility for foreseeable harm to an approved procedure. The same rule can be applied consistently and still produce a result that deserves review.\n\n**Corrective capacity** is the ability to receive contrary evidence and act on it. A usable appeal lets the household explain the missing document. A reviewer with bounded discretion can consider alternate evidence and give reasons others can examine. Protected dissent lets staff report recurring problems, and a feedback loop carries those findings back to the people who can revise the rule. **Accountability** asks how the decision was made, what happened to the people affected, and who has authority to correct it."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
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
      "puzzleId": "when-systems-stop-seeing-people",
      "puzzleRevision": "fnv1a32:ffd2c7fb",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:case number": {
          "x": 509.73,
          "y": 468.86,
          "pinned": false
        },
        "term:eligibility category": {
          "x": 653.82,
          "y": 447.6,
          "pinned": false
        },
        "term:performance metric": {
          "x": 571.61,
          "y": 593.75,
          "pinned": false
        },
        "term:population aggregate": {
          "x": 405.53,
          "y": 570.61,
          "pinned": false
        },
        "term:assigned duty": {
          "x": 211.57,
          "y": 309.11,
          "pinned": false
        },
        "term:chain of command": {
          "x": 72.4,
          "y": 313.82,
          "pinned": false
        },
        "term:divided responsibility": {
          "x": 338.85,
          "y": 403.1,
          "pinned": false
        },
        "term:professional detachment": {
          "x": 158.31,
          "y": 461.46,
          "pinned": false
        },
        "term:rule compliance": {
          "x": 712.48,
          "y": 300.63,
          "pinned": false
        },
        "term:checklist completion": {
          "x": 847.64,
          "y": 218.33,
          "pinned": false
        },
        "term:standardized treatment": {
          "x": 844.66,
          "y": 398.61,
          "pinned": false
        },
        "term:documentation requirement": {
          "x": 679.86,
          "y": 129.73,
          "pinned": false
        },
        "term:appeal process": {
          "x": 300.65,
          "y": 210.32,
          "pinned": false
        },
        "term:protected dissent": {
          "x": 255.13,
          "y": 71.95,
          "pinned": false
        },
        "term:discretionary review": {
          "x": 415.98,
          "y": 106.62,
          "pinned": false
        },
        "term:feedback loop": {
          "x": 169.83,
          "y": 186.09,
          "pinned": false
        },
        "term:moral distance": {
          "x": 252.57,
          "y": 596.33,
          "pinned": false
        },
        "term:proceduralized moral abdication": {
          "x": 520.04,
          "y": 287.47,
          "pinned": false
        },
        "term:accountability": {
          "x": 546.54,
          "y": 23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3443.33,
        "score": 3443.3269597709887
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:38:33.032Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "when-systems-stop-seeing-people",
      "puzzleRevision": "fnv1a32:ffd2c7fb",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 254.45,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 227.43,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 568.57,
          "pinned": false
        },
        "cluster:3": {
          "x": 795.55,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:moral distance": {
          "x": 316.19,
          "y": 239.18,
          "pinned": false
        },
        "term:proceduralized moral abdication": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:accountability": {
          "x": 756.44,
          "y": 579.45,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "case number",
          "eligibility category",
          "performance metric",
          "population aggregate"
        ],
        "cluster:1": [
          "assigned duty",
          "chain of command",
          "divided responsibility",
          "professional detachment"
        ],
        "cluster:2": [
          "rule compliance",
          "checklist completion",
          "standardized treatment",
          "documentation requirement"
        ],
        "cluster:3": [
          "appeal process",
          "protected dissent",
          "discretionary review",
          "feedback loop"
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
        "totalLength": 297.2988258480634
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:38:35.037Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "when-systems-stop-seeing-people",
      "puzzleRevision": "fnv1a32:ffd2c7fb",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:case number": {
          "x": 481.86,
          "y": 159.65
        },
        "term:eligibility category": {
          "x": 831.06,
          "y": 22
        },
        "term:performance metric": {
          "x": 619.22,
          "y": 203.47
        },
        "term:population aggregate": {
          "x": 726.66,
          "y": 77
        },
        "term:assigned duty": {
          "x": 859.6,
          "y": 499.92
        },
        "term:chain of command": {
          "x": 726.5,
          "y": 315.33
        },
        "term:divided responsibility": {
          "x": 831.93,
          "y": 598
        },
        "term:professional detachment": {
          "x": 867.55,
          "y": 407.8
        },
        "term:rule compliance": {
          "x": 280.7,
          "y": 598
        },
        "term:checklist completion": {
          "x": 160.1,
          "y": 416.67
        },
        "term:standardized treatment": {
          "x": 207.29,
          "y": 505.78
        },
        "term:documentation requirement": {
          "x": 530.52,
          "y": 452.53
        },
        "term:appeal process": {
          "x": 235.71,
          "y": 280.18
        },
        "term:protected dissent": {
          "x": 164.47,
          "y": 105.02
        },
        "term:discretionary review": {
          "x": 83,
          "y": 252.68
        },
        "term:feedback loop": {
          "x": 277.67,
          "y": 22
        },
        "term:moral distance": {
          "x": 776.06,
          "y": 178.06
        },
        "term:proceduralized moral abdication": {
          "x": 577.98,
          "y": 598
        },
        "term:accountability": {
          "x": 333.55,
          "y": 396.1
        },
        "cluster:0": {
          "x": 631.4,
          "y": 22
        },
        "cluster:1": {
          "x": 722.33,
          "y": 472.41
        },
        "cluster:2": {
          "x": 336.77,
          "y": 452.53
        },
        "cluster:3": {
          "x": 328.04,
          "y": 150.98
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:38:37.490Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:38:30.846Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
