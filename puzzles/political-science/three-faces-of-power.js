// Generated from content/puzzles/three-faces-of-power.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "three-faces-of-power",
  "title": "Three Faces of Power",
  "category": "political-science",
  "categories": [
    "political-science",
    "sociology",
    "critical-theory-cultural-studies"
  ],
  "info": {
    "text": "Steven Lukes' argument that power operates in three progressively less visible ways -- through decisions actually made, through control of which issues ever reach a decision, and through the shaping of what people want in the first place.",
    "links": [
      {
        "href": "wiki:Steven Lukes"
      }
    ],
    "citations": [
      {
        "title": "Power and Poverty: Theory and Practice",
        "author": "Peter Bachrach and Morton S. Baratz",
        "publisher": "Oxford University Press",
        "year": "1970"
      },
      {
        "title": "Power: A Radical View",
        "author": "Steven Lukes",
        "publisher": "Palgrave Macmillan",
        "year": "2005",
        "pages": "Chapter 1",
        "url": "https://stevenlukes.net/political-sociology-power/"
      },
      {
        "title": "Who Governs? Democracy and Power in an American City",
        "author": "Dahl, Robert A.",
        "publisher": "Yale University Press",
        "year": "1961"
      },
      {
        "title": "Two Faces of Power",
        "author": "Peter Bachrach and Morton S. Baratz",
        "publisher": "American Political Science Review",
        "year": "1962",
        "pages": "947–952",
        "url": "https://www.cambridge.org/core/journals/american-political-science-review/article/abs/two-faces-of-power1/0642CFB6AFD6EBF4312DF34CF1556671"
      }
    ]
  },
  "clusters": [
    {
      "id": "decision-making-power",
      "name": "The First Face: Decision-Making",
      "color": "teal",
      "fact": "Dahl used concrete decisions with conflicting policy preferences to study influence. He asked which actors prevail and whether the same actors prevail across different issues.",
      "terms": [
        "decision-making",
        "observable conflict",
        "who prevails",
        "policy preferences"
      ],
      "seeds": [
        "decision-making",
        "observable conflict"
      ],
      "info": {
        "text": "The pluralist, behavioral starting point for studying power: watch actual decisions, and infer power from who gets their way when preferences visibly conflict.",
        "links": [
          {
            "href": "wiki:Robert Dahl"
          }
        ]
      }
    },
    {
      "id": "non-decision-making-power",
      "name": "The Second Face: Non-Decision-Making",
      "color": "brown",
      "fact": "Bachrach and Baratz argued Dahl missed an entire second face: power exercised before any decision is ever made, by controlling which issues even reach the agenda. A community's whole set of institutional norms and procedures -- its mobilization of bias -- can keep a grievance from ever becoming a visible decision at all.",
      "terms": [
        "agenda-setting",
        "non-decision-making",
        "mobilization of bias"
      ],
      "seeds": [
        "agenda-setting",
        "non-decision-making"
      ],
      "info": "The second face of power: controlling which grievances ever reach the point of decision, rather than winning once they get there."
    },
    {
      "id": "shaping-wants",
      "name": "The Third Face: Shaping Wants",
      "color": "magenta",
      "fact": "Lukes argues that power can shape beliefs, wants, and perceived possibilities. This can keep a clash between people’s interests and the arrangements governing them from becoming an open dispute.",
      "terms": [
        "shaping preferences",
        "latent conflict",
        "real interests"
      ],
      "seeds": [
        "shaping preferences",
        "latent conflict"
      ],
      "info": "Lukes' third and most radical face of power: shaping people's own wants and beliefs so thoroughly that no conflict, latent or otherwise, is left for anyone to notice."
    }
  ],
  "bridges": [
    {
      "id": "bridge-which-issues-arrive",
      "term": "which issues arrive",
      "clusters": [
        1,
        0
      ],
      "fact": "Dahl looks at conflicts that reach a decision. Bachrach and Baratz also examine how rules and norms keep challenges off the agenda. Lukes argues that their approach still relies on conflict that researchers can in principle observe.",
      "relationKind": "dynamic",
      "idealTerms": [
        "non-decision-making",
        "decision-making"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "bridge-ideology",
      "term": "ideology",
      "clusters": [
        1,
        2
      ],
      "fact": "Values and procedures can keep an issue off the agenda. In Lukes’s account, prevailing ideas can also shape what people regard as possible or worth asking for, leaving a conflict of interests latent.",
      "relationKind": "dynamic",
      "idealTerms": [
        "mobilization of bias",
        "shaping preferences"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-invisibility",
      "term": "invisibility",
      "clusters": [
        0,
        2
      ],
      "fact": "Dahl uses observable conflict to study decision-making power. Lukes argues that power may also shape preferences in circumstances where people express no opposition.",
      "relationKind": "contrast"
    }
  ],
  "lenses": [
    {
      "id": "still-needs-a-conflict",
      "prompt": "Which of these still require some form of an actual or potential conflict of interest -- even a hidden one -- rather than being compatible with harmony and consent all the way down?",
      "explanation": "The one- and two-dimensional views never actually let go of conflict: Dahl's decision-making needs conflict to be observable, and Bachrach and Baratz's non-decision-making and mobilization of bias still presuppose a real, if suppressed, grievance sitting underneath the surface. Only Lukes' third dimension breaks with this entirely, allowing power to operate so completely that no conflict -- observable or latent -- exists to find.",
      "targets": [
        "observable conflict",
        "non-decision-making",
        "mobilization of bias"
      ],
      "reasons": {
        "mobilization of bias": "A community's norms may suppress a grievance, but the grievance is still there, underneath, to be suppressed.",
        "non-decision-making": "Still presupposes a real grievance that power works to keep off the agenda.",
        "observable conflict": "The first face's entire method depends on conflict being visible enough to study."
      }
    },
    {
      "id": "power-without-a-grievance",
      "prompt": "Which of these describe power operating so completely that the dominated party may not experience anything they would recognize as a grievance at all?",
      "explanation": "This is the heart of Lukes' radical claim, and its biggest controversy: real interests names something a person can be argued to have even if they do not recognize or want it, and shaping preferences and ideology both name mechanisms sophisticated enough to make sure the gap between those real interests and what someone actually wants never even registers as a grievance to begin with.",
      "targets": [
        "shaping preferences",
        "real interests",
        "ideology"
      ],
      "reasons": {
        "ideology": "The same mechanism Gramsci described: a worldview so thoroughly absorbed it no longer feels like anyone's particular interest.",
        "real interests": "A standard for judging domination that does not depend on the dominated party's own felt preferences.",
        "shaping preferences": "The mechanism itself: power exercised by forming what someone wants, rather than overriding what they already want."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Three places to look for power",
    "summary": "Follow a local dispute from the visible decision to the agenda and the expectations that shape what people ask for.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a city considering whether to remove a bus route. At a council meeting, neighborhood residents ask to save it, while other groups call for the money to be spent elsewhere. You can learn something about power from the vote. You can learn more by asking how the question reached the council and whether residents came to see any alternatives as possible.\n\n**Robert Dahl’s decision-making approach** looks for cases in which participants have conflicting policy preferences. Who wanted what, who prevailed, and through whose intervention? Comparing several decisions can show whether influence is concentrated or varies by issue. Visible disagreement gives researchers something they can investigate.\n\n**Peter Bachrach and Morton Baratz** ask how issues get kept off the agenda. A proposal to expand the bus network might never receive a hearing because the procedures permit only cuts within a fixed budget. They call the pattern of rules and values that favors certain issues the **mobilization of bias**. A **non-decision** can preserve a policy by preventing a challenge from reaching the point of a vote.\n\n**Steven Lukes** asks how power can shape the beliefs and expectations people bring to politics. If residents have learned to regard frequent public transit as something they could never reasonably ask for, opposition may remain unexpressed. Lukes calls the underlying clash of interests a **latent conflict**. His language of **real interests** raises a difficult question: what evidence would let an observer say that people’s expressed wishes diverge from what would benefit them? Silence alone cannot settle it.\n\nThe three approaches direct attention to different evidence: a decision and its participants, an issue excluded by rules or norms, and the formation of preferences themselves."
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
      "puzzleId": "three-faces-of-power",
      "puzzleRevision": "fnv1a32:b01847b8",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:decision-making": {
          "x": 288.25,
          "y": 317.8,
          "pinned": false
        },
        "term:observable conflict": {
          "x": 387.35,
          "y": 437,
          "pinned": false
        },
        "term:who prevails": {
          "x": 156.45,
          "y": 299.58,
          "pinned": false
        },
        "term:policy preferences": {
          "x": 194.07,
          "y": 437,
          "pinned": false
        },
        "term:agenda-setting": {
          "x": 214.48,
          "y": 23,
          "pinned": false
        },
        "term:non-decision-making": {
          "x": 81.85,
          "y": 96.7,
          "pinned": false
        },
        "term:mobilization of bias": {
          "x": 364.62,
          "y": 61.61,
          "pinned": false
        },
        "term:shaping preferences": {
          "x": 495.82,
          "y": 171.06,
          "pinned": false
        },
        "term:latent conflict": {
          "x": 570.75,
          "y": 35.28,
          "pinned": false
        },
        "term:real interests": {
          "x": 573.9,
          "y": 301.41,
          "pinned": false
        },
        "term:which issues arrive": {
          "x": 230.64,
          "y": 173.84,
          "pinned": false
        },
        "term:ideology": {
          "x": 365.48,
          "y": 197.81,
          "pinned": false
        },
        "term:invisibility": {
          "x": 419.33,
          "y": 295.01,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2386.21,
        "score": 2386.2122706285763
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:20:25.735Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "three-faces-of-power",
      "puzzleRevision": "fnv1a32:b01847b8",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 695.46,
          "y": 378.87,
          "pinned": false
        },
        "cluster:1": {
          "x": 264.54,
          "y": 378.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 196.25,
          "pinned": false
        }
      },
      "bridges": {
        "term:which issues arrive": {
          "x": 480,
          "y": 378.87,
          "pinned": false
        },
        "term:ideology": {
          "x": 317.12,
          "y": 232.41,
          "pinned": false
        },
        "term:invisibility": {
          "x": 661.27,
          "y": 214.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "decision-making",
          "observable conflict",
          "who prevails",
          "policy preferences"
        ],
        "cluster:1": [
          "agenda-setting",
          "non-decision-making",
          "mobilization of bias"
        ],
        "cluster:2": [
          "shaping preferences",
          "latent conflict",
          "real interests"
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
        "totalLength": 367.22937170959665
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:20:28.711Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "three-faces-of-power",
      "puzzleRevision": "fnv1a32:b01847b8",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:decision-making": {
          "x": 558.95,
          "y": 554.18
        },
        "term:observable conflict": {
          "x": 880.15,
          "y": 339.87
        },
        "term:who prevails": {
          "x": 836.32,
          "y": 501.44
        },
        "term:policy preferences": {
          "x": 726.93,
          "y": 598
        },
        "term:agenda-setting": {
          "x": 98.44,
          "y": 563.18
        },
        "term:non-decision-making": {
          "x": 401.64,
          "y": 578.01
        },
        "term:mobilization of bias": {
          "x": 312.12,
          "y": 195.81
        },
        "term:shaping preferences": {
          "x": 528.04,
          "y": 254.31
        },
        "term:latent conflict": {
          "x": 783.5,
          "y": 22
        },
        "term:real interests": {
          "x": 823.31,
          "y": 159.13
        },
        "term:which issues arrive": {
          "x": 471.41,
          "y": 421.24
        },
        "term:ideology": {
          "x": 401.04,
          "y": 303.63
        },
        "term:invisibility": {
          "x": 700.63,
          "y": 212.52
        },
        "cluster:0": {
          "x": 679.65,
          "y": 398.69
        },
        "cluster:1": {
          "x": 246.25,
          "y": 414.84
        },
        "cluster:2": {
          "x": 597.62,
          "y": 63.64
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:20:31.872Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:20:22.499Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
