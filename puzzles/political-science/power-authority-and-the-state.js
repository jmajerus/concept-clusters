// Generated from content/puzzles/power-authority-and-the-state.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "power-authority-and-the-state",
  "title": "Power, Authority, and the State",
  "category": "political-science",
  "info": {
    "text": "The concepts political scientists use to describe what a state is, why people obey it, and where its right to rule is said to come from.",
    "links": [
      {
        "href": "wiki:Political science"
      }
    ],
    "citations": [
      {
        "title": "Convention on Rights and Duties of States",
        "author": "International Conference of American States",
        "publisher": "United States Statutes at Large",
        "year": "1933",
        "pages": "Articles 1 and 3",
        "url": "https://www.govinfo.gov/content/pkg/STATUTE-49/pdf/STATUTE-49-Pg3097.pdf"
      },
      {
        "title": "Economy and Society: An Outline of Interpretive Sociology",
        "author": "Weber, Max",
        "publisher": "University of California Press",
        "year": "1978",
        "pages": "212–216"
      },
      {
        "title": "The Bases of Social Power",
        "author": "French, John R. P., Jr., and Bertram Raven",
        "publisher": "Studies in Social Power, University of Michigan",
        "year": "1959",
        "pages": "150–167"
      }
    ]
  },
  "clusters": [
    {
      "id": "elements-of-a-state",
      "name": "Elements of a State",
      "color": "teal",
      "fact": "Article 1 of the 1933 Montevideo Convention sets out four qualifications for statehood. Article 3 treats a state’s political existence as independent of recognition by other states.",
      "terms": [
        "defined territory",
        "permanent population",
        "effective government",
        "capacity for foreign relations"
      ],
      "seeds": [
        "defined territory",
        "permanent population"
      ],
      "info": {
        "text": "The traditional legal checklist for what counts as a state, first codified for the Americas in 1933 and now treated as customary international law.",
        "links": [
          {
            "href": "wiki:Montevideo Convention"
          }
        ]
      }
    },
    {
      "id": "webers-types-of-legitimate-authority",
      "name": "Weber's Types of Legitimate Authority",
      "color": "blue",
      "fact": "Max Weber argued that durable rule needs more than force -- it needs a claim that obedience is right -- and found three different grounds on which people accept a ruler's claim as legitimate.",
      "terms": [
        "traditional authority",
        "charismatic authority",
        "rational-legal authority"
      ],
      "seeds": [
        "traditional authority",
        "charismatic authority"
      ],
      "termInfo": {
        "charismatic authority": {
          "links": [
            {
              "href": "wiki:Charismatic authority"
            }
          ]
        },
        "rational-legal authority": {
          "links": [
            {
              "href": "wiki:Rational-legal authority"
            }
          ]
        },
        "traditional authority": {
          "links": [
            {
              "href": "wiki:Traditional authority"
            }
          ]
        }
      },
      "info": {
        "text": "Sociologist Max Weber's three-part answer to why people obey political authority at all, rather than simply submitting to superior force.",
        "links": [
          {
            "href": "wiki:Tripartite classification of authority"
          }
        ]
      }
    },
    {
      "id": "french-and-ravens-bases-of-power",
      "name": "French and Raven's Bases of Power",
      "color": "amber",
      "fact": "Social psychologists John French and Bertram Raven catalogued five distinct sources from which one person's power over another can come -- from the ability to punish to simple admiration.",
      "terms": [
        "coercive power",
        "reward power",
        "legitimate power",
        "expert power",
        "referent power"
      ],
      "seeds": [
        "coercive power",
        "reward power"
      ],
      "info": {
        "text": "A 1959 taxonomy from social psychology naming the different resources that let one person influence another, independent of whether that influence is legitimate.",
        "links": [
          {
            "href": "wiki:French and Raven's bases of power"
          }
        ]
      }
    },
    {
      "id": "sovereignty",
      "name": "Sovereignty",
      "color": "magenta",
      "fact": "Internal sovereignty concerns supreme public authority within a territory. External sovereignty concerns independence in relation to other states. Popular sovereignty locates the ultimate source of governing authority in the people.",
      "terms": [
        "internal sovereignty",
        "external sovereignty",
        "popular sovereignty"
      ],
      "seeds": [
        "internal sovereignty",
        "external sovereignty"
      ],
      "termInfo": {
        "popular sovereignty": {
          "links": [
            {
              "href": "wiki:Popular sovereignty"
            }
          ]
        }
      },
      "info": {
        "text": "Supreme, independent authority over a territory -- the core claim every state makes, both toward its own population and toward the rest of the world.",
        "links": [
          {
            "href": "wiki:Sovereignty"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-legitimacy",
      "term": "legitimacy",
      "clusters": [
        0,
        1
      ],
      "fact": "The treaty’s criterion of government concerns statehood. Weber’s account of legitimate rule asks a separate question: what grounds lead people to accept an authority’s claim to obedience?",
      "info": {
        "links": [
          {
            "href": "wiki:Political legitimacy"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "effective government",
        null
      ]
    },
    {
      "id": "bridge-recognition",
      "term": "recognition",
      "clusters": [
        0,
        3
      ],
      "fact": "Recognition can affect how a state exercises its capacity for foreign relations, such as by exchanging diplomats. It is distinct from the capacity itself and from the claim to external independence.",
      "info": {
        "links": [
          {
            "href": "wiki:Diplomatic recognition"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "capacity for foreign relations",
        "external sovereignty"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    },
    {
      "id": "bridge-obedience",
      "term": "obedience",
      "clusters": [
        1,
        2
      ],
      "fact": "Both frameworks classify why someone complies with another's power: Weber sorts the specific claims to legitimacy that make obedience feel right, while French and Raven catalogue power's sources more broadly, including ones -- like coercion -- that need no legitimacy at all.",
      "info": {
        "links": [
          {
            "href": "wiki:Obedience (human behavior)"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "legitimate power"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Statehood, sovereignty, and the reasons people comply",
    "summary": "Separate the standing of a state, the legitimacy of rule, and the sources of interpersonal influence.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A state can claim jurisdiction over a territory, an official can invoke the authority of an office, and a person can lead others to comply because they have expertise. These are different claims about political order and influence.\n\nThe 1933 **Montevideo Convention** gives four qualifications for statehood under the treaty: a permanent population, a defined territory, government, and the capacity to enter relations with other states. It treats the political existence of a state as independent of formal recognition. Recognition can still affect whether other states exchange diplomats or cooperate with it in practice.\n\n**Internal sovereignty** concerns supreme public authority within a territory. **External sovereignty** concerns independence in relation to other states. **Popular sovereignty** asks where governing authority is ultimately supposed to come from. Its answer is the people, even when authority is exercised through representatives or institutions.\n\nMax Weber identified three grounds on which people may regard rule as legitimate. **Traditional authority** rests on accepted custom. **Charismatic authority** rests on devotion to a person seen as exceptional. **Rational-legal authority** rests on belief in the validity of rules and the office they establish. An official’s authority can transfer to a successor because it is attached to the office.\n\nJohn French and Bertram Raven asked a broader question about influence between people. Someone may comply because another can give a **reward**, impose a penalty (**coercive power**), make a demand they are entitled to make (**legitimate power**), offer expertise (**expert power**), or inspire identification (**referent power**). Compliance can have several sources. Seeing someone obey tells us little by itself about whether they regard the rule as rightful."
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
      "puzzleId": "power-authority-and-the-state",
      "puzzleRevision": "fnv1a32:8b6126eb",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:defined territory": {
          "x": 499.2,
          "y": 23,
          "pinned": false
        },
        "term:permanent population": {
          "x": 639.18,
          "y": 109.35,
          "pinned": false
        },
        "term:effective government": {
          "x": 482.1,
          "y": 186.53,
          "pinned": false
        },
        "term:capacity for foreign relations": {
          "x": 310.01,
          "y": 74.24,
          "pinned": false
        },
        "term:traditional authority": {
          "x": 592.42,
          "y": 451.94,
          "pinned": false
        },
        "term:charismatic authority": {
          "x": 690.95,
          "y": 300.95,
          "pinned": false
        },
        "term:rational-legal authority": {
          "x": 781.5,
          "y": 467.7,
          "pinned": false
        },
        "term:coercive power": {
          "x": 436.34,
          "y": 478.23,
          "pinned": false
        },
        "term:reward power": {
          "x": 433.75,
          "y": 348.37,
          "pinned": false
        },
        "term:legitimate power": {
          "x": 514.92,
          "y": 597,
          "pinned": false
        },
        "term:expert power": {
          "x": 378.75,
          "y": 594.67,
          "pinned": false
        },
        "term:referent power": {
          "x": 300.73,
          "y": 490.81,
          "pinned": false
        },
        "term:internal sovereignty": {
          "x": 301.8,
          "y": 279.58,
          "pinned": false
        },
        "term:external sovereignty": {
          "x": 140.75,
          "y": 213.73,
          "pinned": false
        },
        "term:popular sovereignty": {
          "x": 165.62,
          "y": 382.75,
          "pinned": false
        },
        "term:legitimacy": {
          "x": 545.88,
          "y": 313.93,
          "pinned": false
        },
        "term:recognition": {
          "x": 132.95,
          "y": 68.29,
          "pinned": false
        },
        "term:obedience": {
          "x": 641.17,
          "y": 585.84,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3306.98,
        "score": 3306.9751923022013
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:15:59.693Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "power-authority-and-the-state",
      "puzzleRevision": "fnv1a32:8b6126eb",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 222.34,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 573.66,
          "pinned": false
        },
        "cluster:2": {
          "x": 832.13,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 217.87,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:legitimacy": {
          "x": 525,
          "y": 426,
          "pinned": false
        },
        "term:recognition": {
          "x": 297.9,
          "y": 236.63,
          "pinned": false
        },
        "term:obedience": {
          "x": 641.79,
          "y": 449.06,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "defined territory",
          "permanent population",
          "effective government",
          "capacity for foreign relations"
        ],
        "cluster:1": [
          "traditional authority",
          "charismatic authority",
          "rational-legal authority"
        ],
        "cluster:2": [
          "coercive power",
          "reward power",
          "legitimate power",
          "expert power",
          "referent power"
        ],
        "cluster:3": [
          "internal sovereignty",
          "external sovereignty",
          "popular sovereignty"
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
        "totalLength": 319.23126144191065
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:16:02.299Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "power-authority-and-the-state",
      "puzzleRevision": "fnv1a32:8b6126eb",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:defined territory": {
          "x": 886.45,
          "y": 174.56
        },
        "term:permanent population": {
          "x": 877,
          "y": 468.89
        },
        "term:effective government": {
          "x": 702.59,
          "y": 455.37
        },
        "term:capacity for foreign relations": {
          "x": 734.49,
          "y": 53.15
        },
        "term:traditional authority": {
          "x": 593.47,
          "y": 598
        },
        "term:charismatic authority": {
          "x": 394.79,
          "y": 598
        },
        "term:rational-legal authority": {
          "x": 201.9,
          "y": 597.94
        },
        "term:coercive power": {
          "x": 104.81,
          "y": 370.35
        },
        "term:reward power": {
          "x": 57.8,
          "y": 247.25
        },
        "term:legitimate power": {
          "x": 264.02,
          "y": 431.66
        },
        "term:expert power": {
          "x": 57.8,
          "y": 120.05
        },
        "term:referent power": {
          "x": 145.54,
          "y": 22
        },
        "term:internal sovereignty": {
          "x": 303.63,
          "y": 22
        },
        "term:external sovereignty": {
          "x": 567.72,
          "y": 179.7
        },
        "term:popular sovereignty": {
          "x": 533.6,
          "y": 22
        },
        "term:legitimacy": {
          "x": 753.92,
          "y": 592
        },
        "term:recognition": {
          "x": 657.24,
          "y": 298.94
        },
        "term:obedience": {
          "x": 425.99,
          "y": 210.74
        },
        "cluster:0": {
          "x": 802.91,
          "y": 311.88
        },
        "cluster:1": {
          "x": 479.68,
          "y": 394.94
        },
        "cluster:2": {
          "x": 243.62,
          "y": 226.3
        },
        "cluster:3": {
          "x": 422.38,
          "y": 100.76
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:16:05.122Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:15:57.026Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
