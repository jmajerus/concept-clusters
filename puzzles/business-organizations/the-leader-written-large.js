// Generated from content/puzzles/the-leader-written-large.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-leader-written-large",
  "title": "The Leader Written Large",
  "category": "business-organizations",
  "categories": [
    "business-organizations",
    "psychology"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Kets de Vries and Miller's claim that a company's whole structure and culture can come to mirror the neurotic style of the small group of executives, often just one person, running it -- four of the five styles they identified are on this board; the fifth, schizoid, is not.",
    "links": [
      {
        "href": "wiki:Manfred F.R. Kets de Vries"
      }
    ],
    "citations": [
      {
        "title": "The Neurotic Organization: Diagnosing and Changing Counterproductive Styles of Management",
        "author": "Manfred F. R. Kets de Vries and Danny Miller",
        "publisher": "Jossey-Bass",
        "year": "1984",
        "pages": "Ch. 1, especially pp. 23–38",
        "url": "https://www.wiley.com/en-gb/The%2BNeurotic%2BOrganization%3A%2BDiagnosing%2Band%2BChanging%2BCounterproductive%2BStyles%2Bof%2BManagement-p-9780875896069"
      },
      {
        "title": "Neurotic Style and Organizational Pathology",
        "author": "Manfred F. R. Kets de Vries and Danny Miller",
        "publisher": "Strategic Management Journal, 5(1)",
        "year": "1984",
        "pages": "35–55",
        "url": "https://sms.onlinelibrary.wiley.com/doi/10.1002/smj.4250050104"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-paranoid",
      "name": "The Paranoid Organization",
      "color": "teal",
      "fact": "In the paranoid organization, a suspicious, mistrustful leader who scans constantly for hidden threats and enemies shapes a whole culture in his image: power concentrates at the top so nothing can happen without the leader's awareness, and elaborate information systems exist less to inform strategy than to confirm the leader's hypervigilance was justified all along.",
      "terms": [
        "suspicion",
        "hypervigilance",
        "centralized control",
        "information systems"
      ],
      "seeds": [
        "suspicion",
        "centralized control"
      ],
      "termInfo": {
        "hypervigilance": "Constant scanning for hidden threats, whether or not real evidence of one exists -- the trait the paranoid leader's information systems exist to serve.",
        "information systems": "Elaborate monitoring and reporting structures that function less to inform decisions than to confirm the suspicions that motivated building them in the first place."
      },
      "info": {
        "text": "One of five neurotic organizational styles Kets de Vries and Miller identified, each traced to a corresponding personality pattern in the leader running the firm."
      }
    },
    {
      "id": "cluster-compulsive",
      "name": "The Compulsive Organization",
      "color": "amber",
      "fact": "The compulsive organization mirrors a leader's perfectionism and need for total control: elaborate formal procedures and ritualized evaluation exist to eliminate any outcome the leader hasn't already anticipated, hierarchy hardens into whatever the org chart literally says rather than how work actually gets done, and a fixation on internal order produces tunnel vision toward what's changing outside.",
      "terms": [
        "perfectionism",
        "ritualized procedure",
        "rigid hierarchy",
        "tunnel vision"
      ],
      "seeds": [
        "perfectionism",
        "rigid hierarchy"
      ],
      "termInfo": {
        "ritualized procedure": "Formal evaluation and process followed so exactly that adherence itself, not the outcome, becomes the measure of success.",
        "tunnel vision": "A fixation on internal order and control so consuming that changes in the world outside the organization go unnoticed until they can no longer be ignored."
      },
      "info": {
        "text": "One of five neurotic organizational styles Kets de Vries and Miller identified, each traced to a corresponding personality pattern in the leader running the firm."
      }
    },
    {
      "id": "cluster-dramatic",
      "name": "The Dramatic Organization",
      "color": "magenta",
      "fact": "The dramatic organization forms around a leader whose need for admiration and taste for bold, impulsive risk-taking becomes the organization's whole operating style: authority overcentralizes in a single charismatic figure, and the firm expands in dramatic, unplanned leaps driven more by the leader's appetite for the next big move than by careful analysis.",
      "terms": [
        "need for admiration",
        "impulsive risk-taking",
        "overcentralization",
        "unplanned expansion"
      ],
      "seeds": [
        "need for admiration",
        "impulsive risk-taking"
      ],
      "termInfo": {
        "overcentralization": "Authority collapsed almost entirely into one charismatic figure, leaving the organization structurally dependent on that person's continued presence and energy.",
        "unplanned expansion": "Growth pursued in dramatic leaps driven by a leader's appetite for the next bold move, ahead of the analysis that would normally justify it."
      },
      "info": {
        "text": "One of five neurotic organizational styles Kets de Vries and Miller identified, each traced to a corresponding personality pattern in the leader running the firm."
      }
    },
    {
      "id": "cluster-depressive",
      "name": "The Depressive Organization",
      "color": "blue",
      "fact": "The depressive organization, often left in the wake of a departed founder or dominant leader, settles into passivity and a pervasive loss of confidence: initiative gives way to bureaucratic inertia, and the firm turns insular, more concerned with avoiding further failure than pursuing anything new.",
      "terms": [
        "passivity",
        "loss of confidence",
        "bureaucratic inertia",
        "insularity"
      ],
      "seeds": [
        "passivity",
        "bureaucratic inertia"
      ],
      "termInfo": {
        "insularity": "A turn inward, away from customers, competitors, and any outside source of new direction, in favor of the organization's own familiar and unthreatening routines.",
        "loss of confidence": "A pervasive sense that initiative isn't worth the risk of further failure, which becomes self-fulfilling as it spreads from the leader through the rest of the firm."
      },
      "info": {
        "text": "One of five neurotic organizational styles Kets de Vries and Miller identified, each traced to a corresponding personality pattern in the leader running the firm."
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-control",
      "term": "control",
      "clusters": [
        0,
        1
      ],
      "fact": "Both styles produce elaborate control systems, but for different reasons: the paranoid leader needs to detect threats before they strike, while the compulsive leader needs to eliminate any outcome that deviates from a predetermined standard of perfection. Watching for danger and demanding perfection produce nearly identical org charts out of very different fears.",
      "info": {
        "text": "Heavy organizational control, built for two very different underlying reasons."
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "hypervigilance",
        "perfectionism"
      ]
    },
    {
      "id": "bridge-impulse",
      "term": "impulse",
      "clusters": [
        1,
        2
      ],
      "fact": "These two styles sit at opposite poles of the same axis: the compulsive organization exists to suppress and channel impulse into predictable procedure, while the dramatic organization exists to act on impulse immediately, with barely any procedure standing between the leader's appetite and the organization's next move.",
      "info": {
        "text": "What each style does with impulse -- suppress it into procedure, or act on it immediately."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "ritualized procedure",
        "impulsive risk-taking"
      ]
    },
    {
      "id": "bridge-energy",
      "term": "energy",
      "clusters": [
        2,
        3
      ],
      "fact": "The dramatic organization's hyperactive energy is rarely sustainable, and depends entirely on one person supplying it. When a dramatic founder leaves, burns out, or is finally removed, the vacuum left behind often settles into exactly the depressive organization's passivity and loss of confidence -- one style's excess becoming the precondition for the other's collapse.",
      "info": {
        "text": "How one style's unsustainable excess becomes the precondition for the next style's collapse."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "unplanned expansion",
        "loss of confidence"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "the-leaders-own-mind",
      "prompt": "Which concepts describe the leader's own personality, rather than a structural feature of the organization built around it?",
      "explanation": "Kets de Vries and Miller's whole argument depends on there being two levels here, not one: a personal trait in the person at the top, and a structural feature of the whole organization that mirrors it. These four are the personal traits; the rest of the board is what happens to a company once that trait sits at the top of it long enough.",
      "targets": [
        "suspicion",
        "perfectionism",
        "need for admiration",
        "passivity"
      ],
      "reasons": {
        "need for admiration": "The dramatic leader's own disposition, prior to any centralization of authority built around it.",
        "passivity": "The depressive leader's own disposition, prior to any bureaucratic inertia that comes to match it.",
        "perfectionism": "The compulsive leader's own disposition, prior to any procedure built to enforce it.",
        "suspicion": "The paranoid leader's own disposition, prior to any information system built to justify it."
      }
    },
    {
      "id": "structure-as-defense",
      "prompt": "Which concepts are structural features of the whole organization that channel the leader's personal trait, rather than the trait itself?",
      "explanation": "Each of these is the organizational-level answer to the personal trait in the previous round: centralized control channels the paranoid leader's need to know everything before it happens; ritualized procedure channels the compulsive leader's need to eliminate deviation; overcentralization channels the dramatic leader's need to be the one everyone looks to; and bureaucratic inertia is what's left once the depressive leader's own energy for initiative has already gone. The company builds a structure to carry what one person's psychology can't carry alone.",
      "targets": [
        "centralized control",
        "ritualized procedure",
        "overcentralization",
        "bureaucratic inertia"
      ],
      "reasons": {
        "bureaucratic inertia": "What continues operating once the depressive leader's own initiative is already gone.",
        "centralized control": "The paranoid leader's vigilance, built into the org chart so it doesn't rest on one person's attention alone.",
        "overcentralization": "The dramatic leader's need to be central, built into how authority is actually distributed.",
        "ritualized procedure": "The compulsive leader's perfectionism, built into procedure so deviation is caught structurally."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How a leader’s habits become company policy",
    "summary": "Four patterns from Kets de Vries and Miller that show how a leadership group’s preoccupations can become reporting systems, rules, and ways of making decisions.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Two firms require executives to approve every exception. In one, the request goes upstairs because senior managers suspect that people are concealing bad news. In the other, it goes upstairs because a departure from procedure feels intolerable. Their charts could look alike. The approval means something different to the people who insist on it.\n\nManfred Kets de Vries and Danny Miller looked for this connection between the preoccupations of executives and the way an organization does its work. A leader’s reaction to uncertainty can become a rule about what gets reported, whom the firm promotes, or whose permission is needed. Once executives recruit and reward people who share that reaction, it can shape decisions even when the leader is absent. The authors’ labels describe recurring patterns across leadership, strategy, and structure. A single demanding boss or one detailed procedure gives little evidence about the pattern.\n\n## What tighter control is meant to prevent\n\nIn the **paranoid organization**, suspicion becomes a reason to centralize control and build elaborate information systems. The firm scans competitors for signs of hostility and scrutinizes people inside for evidence that they are withholding something. The question every report must answer is where the next threat is coming from. The system can register danger well and give a hostile meaning to ordinary events.\n\nIn the **compulsive organization**, a manager’s need for predictability takes the form of rigid hierarchy, exact standards, and **ritualized procedure**. An exception passes through several approvals because it threatens a system meant to anticipate every move. This can produce **tunnel vision**. People inside know which form is overdue while missing that customers have moved on or that the procedure produces the wrong result.\n\n## Who is allowed to take the initiative?\n\nThe authors’ **dramatic organization** concentrates authority around leaders drawn to visibility and bold moves. An expansion can be announced on the strength of one executive’s conviction before anyone has adequately tested its cost or demand. The organization acts quickly, while information arriving from people closer to the work has little chance to change the decision. The power to depart from routine belongs to the person at the center.\n\nThe **depressive organization** keeps familiar operations going through routines and turns inward as confidence in new action ebbs. An organization that once relied on a founder for every significant initiative can find itself in this position after the founder leaves. People who were rewarded for anticipating someone else’s decisions may now hesitate to propose one of their own. The rules keep yesterday’s work moving, while questions about what the firm should do next go unanswered.\n\nThe pattern becomes visible over time in whose judgment is invited, which mistakes are feared, and how the firm responds when someone proposes an exception. The same formal chart can serve very different purposes, and a new chart can leave the old purpose intact."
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
      "puzzleId": "the-leader-written-large",
      "puzzleRevision": "fnv1a32:5d344aae",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:suspicion": {
          "x": 357.97,
          "y": 383.04,
          "pinned": false
        },
        "term:hypervigilance": {
          "x": 412.44,
          "y": 490.47,
          "pinned": false
        },
        "term:centralized control": {
          "x": 260.95,
          "y": 478.67,
          "pinned": false
        },
        "term:information systems": {
          "x": 241.72,
          "y": 312.08,
          "pinned": false
        },
        "term:perfectionism": {
          "x": 543.17,
          "y": 531.89,
          "pinned": false
        },
        "term:ritualized procedure": {
          "x": 522.65,
          "y": 381.34,
          "pinned": false
        },
        "term:rigid hierarchy": {
          "x": 659.43,
          "y": 460.91,
          "pinned": false
        },
        "term:tunnel vision": {
          "x": 655.54,
          "y": 597,
          "pinned": false
        },
        "term:need for admiration": {
          "x": 265.63,
          "y": 23,
          "pinned": false
        },
        "term:impulsive risk-taking": {
          "x": 349.44,
          "y": 175.43,
          "pinned": false
        },
        "term:overcentralization": {
          "x": 176.27,
          "y": 161.11,
          "pinned": false
        },
        "term:unplanned expansion": {
          "x": 433.33,
          "y": 23,
          "pinned": false
        },
        "term:passivity": {
          "x": 559.04,
          "y": 118.15,
          "pinned": false
        },
        "term:loss of confidence": {
          "x": 678.27,
          "y": 59.08,
          "pinned": false
        },
        "term:bureaucratic inertia": {
          "x": 649.37,
          "y": 224.26,
          "pinned": false
        },
        "term:insularity": {
          "x": 507.33,
          "y": 212.8,
          "pinned": false
        },
        "term:control": {
          "x": 453.3,
          "y": 597,
          "pinned": false
        },
        "term:impulse": {
          "x": 433.45,
          "y": 282.64,
          "pinned": false
        },
        "term:energy": {
          "x": 560.08,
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
        "totalLength": 3027.7,
        "score": 3027.700403456764
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:15:18.808Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-leader-written-large",
      "puzzleRevision": "fnv1a32:5d344aae",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 771.87,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 491.83,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 144.17,
          "pinned": false
        },
        "cluster:3": {
          "x": 188.13,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:control": {
          "x": 681.09,
          "y": 460.07,
          "pinned": false
        },
        "term:impulse": {
          "x": 480,
          "y": 318,
          "pinned": false
        },
        "term:energy": {
          "x": 353.96,
          "y": 279.12,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "suspicion",
          "hypervigilance",
          "centralized control",
          "information systems"
        ],
        "cluster:1": [
          "perfectionism",
          "ritualized procedure",
          "rigid hierarchy",
          "tunnel vision"
        ],
        "cluster:2": [
          "need for admiration",
          "impulsive risk-taking",
          "overcentralization",
          "unplanned expansion"
        ],
        "cluster:3": [
          "passivity",
          "loss of confidence",
          "bureaucratic inertia",
          "insularity"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "suspicion",
          "centralized control",
          "information systems",
          "hypervigilance"
        ],
        "cluster:1": [
          "tunnel vision",
          "ritualized procedure",
          "rigid hierarchy",
          "perfectionism"
        ],
        "cluster:2": [
          "overcentralization",
          "need for admiration",
          "impulsive risk-taking",
          "unplanned expansion"
        ],
        "cluster:3": [
          "insularity",
          "bureaucratic inertia",
          "loss of confidence",
          "passivity"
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
        "edgeNodeIntersections": 0,
        "totalLength": 834.6291920961203
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T10:05:26.863Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-leader-written-large",
      "puzzleRevision": "fnv1a32:5d344aae",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:suspicion": {
          "x": 281.82,
          "y": 22
        },
        "term:hypervigilance": {
          "x": 302.4,
          "y": 125.41
        },
        "term:centralized control": {
          "x": 640.24,
          "y": 22
        },
        "term:information systems": {
          "x": 476.92,
          "y": 117.01
        },
        "term:perfectionism": {
          "x": 896.87,
          "y": 234.76
        },
        "term:ritualized procedure": {
          "x": 596.47,
          "y": 270.66
        },
        "term:rigid hierarchy": {
          "x": 811.88,
          "y": 482.97
        },
        "term:tunnel vision": {
          "x": 859.41,
          "y": 365.83
        },
        "term:need for admiration": {
          "x": 704.4,
          "y": 598
        },
        "term:impulsive risk-taking": {
          "x": 639.89,
          "y": 555.19
        },
        "term:overcentralization": {
          "x": 567.91,
          "y": 418.31
        },
        "term:unplanned expansion": {
          "x": 397.6,
          "y": 449.06
        },
        "term:passivity": {
          "x": 93.53,
          "y": 291.01
        },
        "term:loss of confidence": {
          "x": 136.75,
          "y": 154.3
        },
        "term:bureaucratic inertia": {
          "x": 110.8,
          "y": 440.43
        },
        "term:insularity": {
          "x": 359.22,
          "y": 360.91
        },
        "term:control": {
          "x": 660.36,
          "y": 164.77
        },
        "term:impulse": {
          "x": 691.08,
          "y": 469.69
        },
        "term:energy": {
          "x": 467.61,
          "y": 334.75
        },
        "cluster:0": {
          "x": 445.08,
          "y": 22
        },
        "cluster:1": {
          "x": 730.38,
          "y": 311.49
        },
        "cluster:2": {
          "x": 510.91,
          "y": 598
        },
        "cluster:3": {
          "x": 264.09,
          "y": 305.68
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:15:24.000Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:15:16.129Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
