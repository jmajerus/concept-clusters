// Generated from content/puzzles/separation-of-powers-and-federalism.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "separation-of-powers-and-federalism",
  "title": "Separation of Powers and Federalism",
  "category": "political-science",
  "info": {
    "text": "How constitutional government divides authority twice over: horizontally among branches, and vertically between national and subnational levels.",
    "links": [
      {
        "href": "wiki:Separation of powers"
      }
    ],
    "citations": [
      {
        "title": "The Spirit of the Laws",
        "author": "Montesquieu",
        "year": "1748",
        "pages": "Book XI, chapter 6",
        "url": "https://en.wikisource.org/wiki/The_Spirit_of_Laws_%281758%29/Book_XI"
      },
      {
        "title": "Constitution of the United States",
        "author": "United States",
        "publisher": "National Archives",
        "year": "1787",
        "pages": "Articles I–III and Amendment X",
        "url": "https://www.archives.gov/founding-docs/constitution-transcript"
      },
      {
        "title": "Separation of Powers and Checks and Balances",
        "author": "Congressional Research Service",
        "publisher": "Constitution Annotated",
        "url": "https://www.law.cornell.edu/constitution-conan/article-1/section-1/separation-of-powers-and-checks-and-balances"
      }
    ]
  },
  "clusters": [
    {
      "id": "branches-of-government",
      "name": "Branches of Government",
      "color": "blue",
      "fact": "Montesquieu's 1748 argument in The Spirit of the Laws split lawmaking, law-enforcing, and law-interpreting into three distinct branches so that no single actor could do all three.",
      "terms": [
        "legislative branch",
        "executive branch",
        "judicial branch"
      ],
      "seeds": [
        "legislative branch",
        "executive branch"
      ],
      "termInfo": {
        "executive branch": {
          "links": [
            {
              "href": "wiki:Executive (government)"
            }
          ]
        },
        "judicial branch": {
          "links": [
            {
              "href": "wiki:Judiciary"
            }
          ]
        },
        "legislative branch": {
          "links": [
            {
              "href": "wiki:Legislature"
            }
          ]
        }
      },
      "info": {
        "text": "The horizontal division of a government's core functions -- lawmaking, enforcement, and interpretation -- among distinct bodies.",
        "links": [
          {
            "href": "wiki:Separation of powers"
          }
        ]
      }
    },
    {
      "id": "checks-and-balances",
      "name": "Checks and Balances",
      "color": "olive",
      "fact": "Separation alone doesn't prevent one branch from dominating the others; checks and balances give each branch specific tools to constrain the other two.",
      "terms": [
        "veto",
        "judicial review",
        "override",
        "impeachment"
      ],
      "seeds": [
        "veto",
        "judicial review"
      ],
      "termInfo": {
        "impeachment": {
          "links": [
            {
              "href": "wiki:Impeachment"
            }
          ]
        },
        "judicial review": {
          "links": [
            {
              "href": "wiki:Judicial review"
            }
          ]
        },
        "veto": {
          "links": [
            {
              "href": "wiki:Veto"
            }
          ]
        }
      },
      "info": {
        "text": "The mechanisms that let each branch of government limit the power of the other two, so separated powers stay genuinely balanced rather than merely divided.",
        "links": [
          {
            "href": "wiki:Separation of powers"
          }
        ]
      }
    },
    {
      "id": "federalism",
      "name": "Federalism",
      "color": "cyan",
      "fact": "Power can also be divided vertically, between a national government and its constituent parts, rather than just horizontally among branches -- and countries differ sharply in how much authority they push down to that level.",
      "terms": [
        "federal system",
        "unitary system",
        "confederation",
        "subsidiarity"
      ],
      "seeds": [
        "federal system",
        "unitary system"
      ],
      "termInfo": {
        "confederation": {
          "links": [
            {
              "href": "wiki:Confederation"
            }
          ]
        },
        "federal system": {
          "links": [
            {
              "href": "wiki:Federation"
            }
          ]
        },
        "subsidiarity": {
          "links": [
            {
              "href": "wiki:Subsidiarity"
            }
          ]
        },
        "unitary system": {
          "links": [
            {
              "href": "wiki:Unitary state"
            }
          ]
        }
      },
      "info": {
        "text": "How authority is divided territorially between a central government and its constituent parts, from tightly centralized to loosely joined.",
        "links": [
          {
            "href": "wiki:Federalism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-constitution",
      "term": "constitution",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "A federal constitution can assign functions to branches, provide checks among them, and divide authority between levels of government. Separation of powers and federalism address different dimensions of that design.",
      "info": {
        "links": [
          {
            "href": "wiki:Constitution"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "bridge-gridlock",
      "term": "gridlock",
      "clusters": [
        1,
        2
      ],
      "fact": "Multiple veto points create the same trade-off whether they sit between branches or between levels of government: the same structural feature that guards against one actor seizing power can also let any one actor block collective action.",
      "info": {
        "links": [
          {
            "href": "wiki:Gridlock (politics)"
          }
        ]
      },
      "relationKind": "cross-cutting"
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Dividing power within and across governments",
    "summary": "Distinguish the functions of government, the checks among branches, and the constitutional division of authority across levels.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "When a legislature passes a bill, an executive can sometimes veto it, and a court may later review the resulting law. A separate question is whether the national legislature has authority over the subject in the first place. One question concerns branches of government. The other concerns levels of government.\n\n**Separation of powers** assigns different functions to different institutions. The **legislative** branch makes laws, the **executive** carries them out, and the **judicial** branch decides cases under the law. Montesquieu’s concern was that concentrating these powers would endanger political liberty. Constitutions often give branches some shared responsibilities so that each can restrain the others.\n\nThose restraints are **checks and balances**. In the United States, a presidential **veto** can return a bill to Congress, and each house can vote by a two-thirds majority to **override** it. **Judicial review** lets courts decide, in cases before them, whether government action is consistent with the Constitution. **Impeachment** is a formal charge by the House. The Senate holds the trial and may convict and remove the official.\n\n**Federalism** distributes constitutionally protected powers between a national government and constituent governments. A **unitary system** can devolve substantial powers to regions, while the ultimate constitutional authority remains at the center. A **confederation** rests on an association of constituent polities that grant limited powers to common institutions. **Subsidiarity** is a principle for asking which decisions can be made effectively at a more local level and which need wider coordination.\n\nChecks and divisions can limit arbitrary action or make room for regional choices. They can also produce **gridlock** when agreement is needed and the institutions involved cannot reach it."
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
      "puzzleId": "separation-of-powers-and-federalism",
      "puzzleRevision": "fnv1a32:c26f7c0c",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:legislative branch": {
          "x": 218.98,
          "y": 402.62,
          "pinned": false
        },
        "term:executive branch": {
          "x": 72.4,
          "y": 352.01,
          "pinned": false
        },
        "term:judicial branch": {
          "x": 181.36,
          "y": 255.39,
          "pinned": false
        },
        "term:veto": {
          "x": 401.6,
          "y": 326.09,
          "pinned": false
        },
        "term:judicial review": {
          "x": 468.24,
          "y": 410.88,
          "pinned": false
        },
        "term:override": {
          "x": 348.72,
          "y": 396.03,
          "pinned": false
        },
        "term:impeachment": {
          "x": 504.97,
          "y": 286.29,
          "pinned": false
        },
        "term:federal system": {
          "x": 319.43,
          "y": 162.81,
          "pinned": false
        },
        "term:unitary system": {
          "x": 452.12,
          "y": 132.06,
          "pinned": false
        },
        "term:confederation": {
          "x": 235.62,
          "y": 59.49,
          "pinned": false
        },
        "term:subsidiarity": {
          "x": 360.81,
          "y": 39.67,
          "pinned": false
        },
        "term:constitution": {
          "x": 309.18,
          "y": 292.31,
          "pinned": false
        },
        "term:gridlock": {
          "x": 407.34,
          "y": 240.48,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1985.5,
        "score": 1985.502379720187
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:16:12.742Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "separation-of-powers-and-federalism",
      "puzzleRevision": "fnv1a32:c26f7c0c",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 263.25,
          "y": 252.7,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 448.61,
          "pinned": false
        },
        "cluster:2": {
          "x": 696.75,
          "y": 252.7,
          "pinned": false
        }
      },
      "bridges": {
        "term:constitution": {
          "x": 480,
          "y": 318,
          "pinned": false
        },
        "term:gridlock": {
          "x": 625.14,
          "y": 387.42,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "legislative branch",
          "executive branch",
          "judicial branch"
        ],
        "cluster:1": [
          "veto",
          "judicial review",
          "override",
          "impeachment"
        ],
        "cluster:2": [
          "federal system",
          "unitary system",
          "confederation",
          "subsidiarity"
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
        "totalLength": 364.63742041180063
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:16:15.649Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "separation-of-powers-and-federalism",
      "puzzleRevision": "fnv1a32:c26f7c0c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:legislative branch": {
          "x": 812.6,
          "y": 342
        },
        "term:executive branch": {
          "x": 799.43,
          "y": 500.55
        },
        "term:judicial branch": {
          "x": 670.92,
          "y": 577.25
        },
        "term:veto": {
          "x": 316.15,
          "y": 558.29
        },
        "term:judicial review": {
          "x": 206.52,
          "y": 536.13
        },
        "term:override": {
          "x": 131.07,
          "y": 437.17
        },
        "term:impeachment": {
          "x": 180.09,
          "y": 336.63
        },
        "term:federal system": {
          "x": 215,
          "y": 204.28
        },
        "term:unitary system": {
          "x": 164.06,
          "y": 73.66
        },
        "term:confederation": {
          "x": 290.95,
          "y": 22
        },
        "term:subsidiarity": {
          "x": 421.7,
          "y": 22
        },
        "term:constitution": {
          "x": 435.14,
          "y": 327.68
        },
        "term:gridlock": {
          "x": 324.27,
          "y": 276.02
        },
        "cluster:0": {
          "x": 648.18,
          "y": 410.24
        },
        "cluster:1": {
          "x": 305.83,
          "y": 411.82
        },
        "cluster:2": {
          "x": 343.28,
          "y": 157.55
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:16:18.085Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:16:09.845Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
