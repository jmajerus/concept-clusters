// Generated from content/puzzles/when-correction-fails.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "when-correction-fails",
  "title": "When correction fails",
  "category": "history-society",
  "info": {
    "text": "How evidence of harm can be acknowledged yet not received, how challenge becomes blocked, and how institutions simulate correction without learning.",
    "links": [
      {
        "href": "wiki:Organizational learning"
      }
    ],
    "citations": [
      {
        "title": "The Struggle Against Dehumanization in the Age of AI",
        "author": "Majerus, John",
        "year": "2025",
        "pages": "239–241"
      },
      {
        "title": "Organizational Silence: A Barrier to Change and Development in a Pluralistic World",
        "author": "Morrison, Elizabeth Wolfe, and Frances J. Milliken",
        "publisher": "Academy of Management Review",
        "year": "2000",
        "pages": "706–725",
        "url": "https://journals.aom.org/doi/10.5465/AMR.2000.3707697"
      }
    ]
  },
  "clusters": [
    {
      "id": "evidence-of-harm",
      "name": "Evidence of harm",
      "color": "teal",
      "fact": "Correction begins with signals that expectations, policies, or explanations may be wrong: outcomes, contradictions, near misses, and recurring complaints all deserve proportionate inquiry.",
      "terms": [
        "adverse outcome",
        "contradictory evidence",
        "near miss",
        "recurring complaint"
      ],
      "seeds": [
        "adverse outcome",
        "near miss"
      ],
      "termInfo": {
        "adverse outcome": {
          "text": "A harmful or significantly unfavorable result associated with a decision, intervention, or process.",
          "links": [
            {
              "href": "wiki:Adverse event"
            }
          ]
        },
        "contradictory evidence": {
          "text": "Information inconsistent with a claim, expectation, or account currently guiding judgment.",
          "links": [
            {
              "href": "wiki:Evidence"
            }
          ]
        },
        "near miss": {
          "text": "An event that could have produced serious harm but did not, often because of chance or last-minute intervention.",
          "links": [
            {
              "href": "wiki:Near miss"
            }
          ]
        },
        "recurring complaint": {
          "text": "A concern reported repeatedly by one or more affected people, suggesting a possible pattern.",
          "links": [
            {
              "href": "wiki:Complaint"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Feedback"
          }
        ]
      }
    },
    {
      "id": "defensive-reception",
      "name": "Defensive reception",
      "color": "blue",
      "fact": "Evidence is defensively received when it is treated as an isolated anomaly, responsibility is shifted, the messenger is attacked, or standards are moved to keep the existing conclusion intact.",
      "terms": [
        "anomaly dismissal",
        "blame shifting",
        "messenger discrediting",
        "goalpost movement"
      ],
      "seeds": [
        "blame shifting",
        "messenger discrediting"
      ],
      "termInfo": {
        "anomaly dismissal": {
          "text": "Treatment of contrary evidence as an isolated exception without adequately testing whether it reveals a pattern.",
          "links": [
            {
              "href": "wiki:Anomaly"
            }
          ]
        },
        "blame shifting": {
          "text": "Redirection of responsibility from a decision, actor, or structure onto another target.",
          "links": [
            {
              "href": "wiki:Blame"
            }
          ]
        },
        "messenger discrediting": {
          "text": "An attempt to neutralize evidence by attacking the credibility, motives, character, or stability of the person presenting it.",
          "links": [
            {
              "href": "wiki:Ad hominem"
            }
          ]
        },
        "goalpost movement": {
          "text": "Changing the standard of proof or success after earlier requirements have been met.",
          "links": [
            {
              "href": "wiki:Moving the goalposts"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Denial"
          }
        ]
      }
    },
    {
      "id": "blocked-challenge",
      "name": "Blocked challenge",
      "color": "amber",
      "fact": "Challenge is blocked when dissent carries punishment, review is captured, loyalty is tested, or appeal exists only in forms that affected people cannot realistically use.",
      "terms": [
        "retaliation",
        "captured review",
        "loyalty test",
        "inaccessible appeal"
      ],
      "seeds": [
        "retaliation",
        "loyalty test"
      ],
      "termInfo": {
        "retaliation": {
          "text": "Punishment or adverse treatment directed at someone for reporting, opposing, or participating in review of alleged wrongdoing.",
          "links": [
            {
              "href": "wiki:Workplace revenge"
            }
          ]
        },
        "captured review": {
          "text": "Review shaped by the interests, assumptions, or authority of the body it is meant to scrutinize.",
          "links": [
            {
              "href": "wiki:Regulatory capture"
            }
          ]
        },
        "loyalty test": {
          "text": "A demand that agreement, silence, or allegiance be demonstrated as a condition of trust, belonging, or advancement.",
          "links": [
            {
              "href": "wiki:Loyalty oath"
            }
          ]
        },
        "inaccessible appeal": {
          "text": "A nominal route for reconsideration that affected people cannot realistically understand, reach, afford, or use.",
          "links": [
            {
              "href": "wiki:Appeal"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Whistleblowing"
          }
        ]
      }
    },
    {
      "id": "simulated-correction",
      "name": "Simulated correction",
      "color": "magenta",
      "fact": "Correction is simulated when investigation and reform remain ceremonial, policy is left intact, and recurring failure is absorbed without institutional learning.",
      "terms": [
        "ritual investigation",
        "symbolic reform",
        "unrevised policy",
        "recurrence without learning"
      ],
      "seeds": [
        "symbolic reform",
        "unrevised policy"
      ],
      "termInfo": {
        "ritual investigation": {
          "text": "An inquiry performed to demonstrate concern or procedural compliance without meaningful authority to alter the outcome.",
          "links": [
            {
              "href": "wiki:Investigation"
            }
          ]
        },
        "symbolic reform": {
          "text": "A visible change that signals response while leaving the underlying distribution of power, incentives, or practice substantially intact.",
          "links": [
            {
              "href": "wiki:Tokenism"
            }
          ]
        },
        "unrevised policy": {
          "text": "A governing rule or practice left materially unchanged despite evidence that it contributed to harm.",
          "links": [
            {
              "href": "wiki:Policy"
            }
          ]
        },
        "recurrence without learning": {
          "text": "Return of the same failure after prior warnings or responses, indicating that generating conditions were not corrected.",
          "links": [
            {
              "href": "wiki:Organizational learning"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Organizational learning"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "recognition-reception-gap",
      "term": "recognition–reception gap",
      "clusters": [
        0,
        1
      ],
      "fact": "The recognition–reception gap appears when evidence of harm is formally acknowledged but interpreted so defensively that it does not change the institution's operative account, judgment, or action.",
      "info": {
        "text": "A gap between formally recognizing evidence and meaningfully receiving it as a reason to reconsider.",
        "links": [
          {
            "href": "wiki:Denial"
          }
        ]
      },
      "conceptId": "recognition-reception-gap",
      "relationKind": "dynamic",
      "idealTerms": [
        "contradictory evidence",
        "anomaly dismissal"
      ]
    },
    {
      "id": "organizational-silence",
      "term": "organizational silence",
      "clusters": [
        1,
        2
      ],
      "fact": "Defensive reception and blocked challenge produce organizational silence when people expect that raising concerns will be futile, disloyal, or personally costly, so relevant knowledge no longer travels.",
      "info": {
        "text": "A condition in which people withhold concerns or information because speaking appears unsafe, futile, or unwelcome.",
        "links": [
          {
            "href": "wiki:Whistleblowing"
          }
        ]
      },
      "conceptId": "organizational-silence",
      "relationKind": "dynamic",
      "idealTerms": [
        "messenger discrediting",
        "retaliation"
      ]
    },
    {
      "id": "non-corrigibility",
      "term": "non-corrigibility",
      "clusters": [
        2,
        3
      ],
      "fact": "Non-corrigibility emerges when challenge cannot effectively reach decision-makers and institutional responses preserve the policies, explanations, or power arrangements that need revision.",
      "info": {
        "text": "A systemic inability or unwillingness to revise beliefs, decisions, or practices in response to relevant evidence of error or harm.",
        "links": [
          {
            "href": "wiki:Organizational learning"
          }
        ]
      },
      "conceptId": "non-corrigibility",
      "relationKind": "dynamic",
      "idealTerms": [
        "inaccessible appeal",
        "unrevised policy"
      ]
    }
  ],
  "lenses": [
    {
      "id": "signals-that-should-trigger-learning",
      "prompt": "Which concepts supply evidence that a policy, judgment, or process may need correction?",
      "explanation": "Learning should not depend on catastrophe alone: harmful outcomes, contradictions, narrowly avoided failures, repeated complaints, and the return of a known problem all provide reasons to reconsider.",
      "targets": [
        "adverse outcome",
        "contradictory evidence",
        "near miss",
        "recurring complaint",
        "recurrence without learning"
      ],
      "reasons": {
        "adverse outcome": "Actual harm reveals consequences that prior judgment may have missed.",
        "contradictory evidence": "New facts conflict with the explanation or expectation guiding action.",
        "near miss": "A narrowly avoided failure exposes vulnerability before the worst consequence occurs.",
        "recurring complaint": "Repeated reports suggest a pattern rather than an isolated dissatisfaction.",
        "recurrence without learning": "The same failure returning shows that prior responses did not alter the generating conditions."
      }
    },
    {
      "id": "protecting-authority-from-challenge",
      "prompt": "Which concepts protect an existing authority or decision by discrediting, deterring, or containing challenge?",
      "explanation": "Correction is blocked when responsibility is shifted, the source of evidence is attacked, dissent carries penalties, review serves the institution it should examine, and loyalty becomes a condition of being heard.",
      "targets": [
        "blame shifting",
        "messenger discrediting",
        "retaliation",
        "captured review",
        "loyalty test",
        "organizational silence"
      ],
      "reasons": {
        "blame shifting": "Responsibility is redirected away from the decision or structure under review.",
        "messenger discrediting": "Attention moves from the evidence to alleged defects in the person presenting it.",
        "retaliation": "Punishment raises the cost of reporting error or harm.",
        "captured review": "The reviewing body identifies with the authority or interest it is meant to scrutinize.",
        "loyalty test": "Acceptance of the institution's account becomes a condition of belonging or advancement.",
        "organizational silence": "Relevant knowledge fails to travel to people able or willing to act on it."
      }
    },
    {
      "id": "correction-in-appearance-only",
      "prompt": "Which concepts can create the appearance of response without changing the decision, policy, or conditions producing harm?",
      "explanation": "An institution may acknowledge an event, investigate ceremonially, or announce reform while preserving the interpretation, policy, and power arrangements that produced the original failure.",
      "targets": [
        "anomaly dismissal",
        "recognition–reception gap",
        "ritual investigation",
        "symbolic reform",
        "unrevised policy",
        "non-corrigibility"
      ],
      "reasons": {
        "anomaly dismissal": "The event is acknowledged but isolated from the policy or pattern that may explain it.",
        "recognition–reception gap": "Formal recognition does not alter the institution's operative understanding.",
        "ritual investigation": "The inquiry performs concern without being empowered to produce change.",
        "symbolic reform": "A visible gesture substitutes for alteration of the underlying practice.",
        "unrevised policy": "The governing rule remains intact despite evidence that it contributed to harm.",
        "non-corrigibility": "The system lacks effective means or willingness to revise itself in response to evidence."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect failed correction to institutional blindness, magnifying structures, and the practices that keep decisions genuinely reviewable."
    },
    "entries": [
      {
        "id": "when-systems-stop-seeing-people",
        "reason": "Examine the institutional safeguards whose absence allows evidence of harm to be absorbed without change.",
        "via": [
          "corrective capacity",
          "accountability"
        ]
      },
      {
        "id": "distortion-and-magnification",
        "reason": "Relate defensive reception and blocked challenge to the broader structures that magnify distorted judgment.",
        "via": [
          "barriers to correction",
          "legitimacy"
        ]
      },
      {
        "id": "restorative-patterns",
        "reason": "Turn from non-correction toward practices that protect challenge, accountability, and repair.",
        "via": [
          "protected dissent",
          "reviewable decisions"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What happens after someone points out a mistake?",
    "summary": "Follow a warning from its first acknowledgment to the point where institutional learning succeeds or stalls.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose a public office learns that several residents were wrongly told they had missed a filing deadline. One report may be a mistake. Repeated complaints, contradictory records, or a **near miss** in which a resident almost loses access to a service are reasons to ask whether the process itself is producing the problem.\n\nAn office can acknowledge a report and still explain it away. It might classify each case as an anomaly, blame another team, question the messenger’s credibility, or demand a new kind of proof after the original standard was met. The **recognition–reception gap** is the distance between recording the warning and letting it affect how the office understands and acts on the problem.\n\nWhen people expect speaking up to be futile or costly, information stops moving. That is **organizational silence**. Retaliation can produce it, as can a review controlled by the people whose work is under challenge, informal loyalty tests, or an appeal that exists on paper but is too hard to use. Low complaint numbers can then reflect inaccessible channels rather than improved service.\n\nA report or training session may show that something happened after the complaint. The stronger test is whether the office changes what generated the errors. It could revise how it calculates deadlines, reopen affected decisions, and check whether the same failures recur. **Non-corrigibility** develops when the people with power to make those changes are systematically shielded from challenges or able to absorb each warning without revisiting the policy."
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
      "puzzleId": "when-correction-fails",
      "puzzleRevision": "fnv1a32:d45af577",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:adverse outcome": {
          "x": 813.15,
          "y": 265.21,
          "pinned": false
        },
        "term:contradictory evidence": {
          "x": 702.16,
          "y": 386.69,
          "pinned": false
        },
        "term:near miss": {
          "x": 817.22,
          "y": 141.68,
          "pinned": false
        },
        "term:recurring complaint": {
          "x": 878.15,
          "y": 405.99,
          "pinned": false
        },
        "term:anomaly dismissal": {
          "x": 478.79,
          "y": 519.42,
          "pinned": false
        },
        "term:blame shifting": {
          "x": 355.61,
          "y": 597,
          "pinned": false
        },
        "term:messenger discrediting": {
          "x": 196.68,
          "y": 568.98,
          "pinned": false
        },
        "term:goalpost movement": {
          "x": 323.89,
          "y": 454.94,
          "pinned": false
        },
        "term:retaliation": {
          "x": 202.28,
          "y": 236.49,
          "pinned": false
        },
        "term:captured review": {
          "x": 73.12,
          "y": 250.28,
          "pinned": false
        },
        "term:loyalty test": {
          "x": 138.41,
          "y": 134.36,
          "pinned": false
        },
        "term:inaccessible appeal": {
          "x": 283.27,
          "y": 119.25,
          "pinned": false
        },
        "term:ritual investigation": {
          "x": 682.24,
          "y": 176.28,
          "pinned": false
        },
        "term:symbolic reform": {
          "x": 570.37,
          "y": 288.19,
          "pinned": false
        },
        "term:unrevised policy": {
          "x": 450.03,
          "y": 370.22,
          "pinned": false
        },
        "term:recurrence without learning": {
          "x": 492.9,
          "y": 125.39,
          "pinned": false
        },
        "term:recognition–reception gap": {
          "x": 650.08,
          "y": 575.69,
          "pinned": false
        },
        "term:organizational silence": {
          "x": 168.21,
          "y": 384.57,
          "pinned": false
        },
        "term:non-corrigibility": {
          "x": 333.6,
          "y": 272.59,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3352.03,
        "score": 3352.0258044802627
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:39:41.174Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "when-correction-fails",
      "puzzleRevision": "fnv1a32:d45af577",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 788.59,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 231.79,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 564.21,
          "pinned": false
        },
        "cluster:3": {
          "x": 261.41,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:recognition–reception gap": {
          "x": 775.59,
          "y": 196.1,
          "pinned": false
        },
        "term:organizational silence": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:non-corrigibility": {
          "x": 297.04,
          "y": 577.27,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "adverse outcome",
          "contradictory evidence",
          "near miss",
          "recurring complaint"
        ],
        "cluster:1": [
          "anomaly dismissal",
          "blame shifting",
          "messenger discrediting",
          "goalpost movement"
        ],
        "cluster:2": [
          "retaliation",
          "captured review",
          "loyalty test",
          "inaccessible appeal"
        ],
        "cluster:3": [
          "ritual investigation",
          "symbolic reform",
          "unrevised policy",
          "recurrence without learning"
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
        "totalLength": 368.44417455228745
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:39:43.126Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "when-correction-fails",
      "puzzleRevision": "fnv1a32:d45af577",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:adverse outcome": {
          "x": 839.05,
          "y": 256.59
        },
        "term:contradictory evidence": {
          "x": 687.51,
          "y": 327.06
        },
        "term:near miss": {
          "x": 911.65,
          "y": 342.94
        },
        "term:recurring complaint": {
          "x": 863.49,
          "y": 581.18
        },
        "term:anomaly dismissal": {
          "x": 695.66,
          "y": 501.04
        },
        "term:blame shifting": {
          "x": 589.63,
          "y": 598
        },
        "term:messenger discrediting": {
          "x": 324.08,
          "y": 466.78
        },
        "term:goalpost movement": {
          "x": 209.4,
          "y": 598
        },
        "term:retaliation": {
          "x": 190.21,
          "y": 389.93
        },
        "term:captured review": {
          "x": 67.25,
          "y": 411.98
        },
        "term:loyalty test": {
          "x": 57.8,
          "y": 138.24
        },
        "term:inaccessible appeal": {
          "x": 223.21,
          "y": 111.45
        },
        "term:ritual investigation": {
          "x": 502.37,
          "y": 22
        },
        "term:symbolic reform": {
          "x": 664.19,
          "y": 22
        },
        "term:unrevised policy": {
          "x": 384.45,
          "y": 131.58
        },
        "term:recurrence without learning": {
          "x": 838.76,
          "y": 72.75
        },
        "term:recognition–reception gap": {
          "x": 522.27,
          "y": 439.57
        },
        "term:organizational silence": {
          "x": 294.72,
          "y": 278.27
        },
        "term:non-corrigibility": {
          "x": 468.22,
          "y": 263.87
        },
        "cluster:0": {
          "x": 829.05,
          "y": 422.26
        },
        "cluster:1": {
          "x": 433.73,
          "y": 598
        },
        "cluster:2": {
          "x": 120.82,
          "y": 266.83
        },
        "cluster:3": {
          "x": 604,
          "y": 164
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:39:45.050Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:39:39.260Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
