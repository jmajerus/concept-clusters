// Generated from content/puzzles/economic-systems.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "economic-systems",
  "title": "Economic systems",
  "category": "history-society",
  "info": {
    "citations": [
      {
        "title": "How To Organize Economies: An Overview of Economic Systems",
        "author": "OpenStax",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/principles-economics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems"
      },
      {
        "title": "Socialism",
        "author": "Stanford Encyclopedia of Philosophy",
        "url": "https://plato.stanford.edu/entries/socialism/"
      }
    ]
  },
  "clusters": [
    {
      "id": "capitalism",
      "name": "Capitalism",
      "color": "teal",
      "fact": "Capitalism relies on private property and competitive markets to decide what gets produced.",
      "terms": [
        "private property",
        "competition",
        "profit",
        "supply and demand"
      ],
      "seeds": [
        "private property",
        "competition"
      ],
      "termInfo": {
        "private property": {
          "links": [
            {
              "href": "wiki:Private property"
            }
          ]
        },
        "competition": {
          "links": [
            {
              "href": "wiki:Competition"
            }
          ]
        },
        "profit": {
          "text": "The money left over after a business's costs are subtracted from its revenue.",
          "links": [
            {
              "href": "wiki:Profit (economics)"
            }
          ]
        },
        "supply and demand": {
          "text": "The market forces that set prices: how much of something is available, and how much people want it.",
          "links": [
            {
              "href": "wiki:Supply and demand"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Capitalism"
          }
        ]
      }
    },
    {
      "id": "socialism",
      "name": "Socialism",
      "color": "blue",
      "fact": "Socialism centers social ownership or control of productive assets. Socialist arrangements can coordinate production through planning, markets, or a combination of both.",
      "terms": [
        "collective ownership",
        "central planning",
        "public services",
        "means of production"
      ],
      "seeds": [
        "collective ownership",
        "central planning"
      ],
      "termInfo": {
        "collective ownership": {
          "links": [
            {
              "href": "wiki:Collective ownership"
            }
          ]
        },
        "central planning": {
          "links": [
            {
              "href": "wiki:Planned economy"
            }
          ]
        },
        "public services": {
          "links": [
            {
              "href": "wiki:Public service"
            }
          ]
        },
        "means of production": {
          "text": "The factories, land, and tools used to produce goods — socialism holds these should be collectively or state owned rather than privately.",
          "links": [
            {
              "href": "wiki:Means of production"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Socialism"
          }
        ]
      }
    },
    {
      "id": "mixed-economy",
      "name": "Mixed economy",
      "color": "amber",
      "fact": "A mixed economy combines private markets with government regulation and public programs.",
      "terms": [
        "regulation",
        "welfare state",
        "public-private"
      ],
      "seeds": [
        "regulation",
        "welfare state"
      ],
      "termInfo": {
        "regulation": {
          "links": [
            {
              "href": "wiki:Regulation"
            }
          ]
        },
        "welfare state": {
          "links": [
            {
              "href": "wiki:Welfare state"
            }
          ]
        },
        "public-private": {
          "links": [
            {
              "href": "wiki:Public–private partnership"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Mixed economy"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "markets",
      "term": "markets",
      "clusters": [
        0,
        2
      ],
      "fact": "Markets bridge the two: mixed economies keep capitalism's competitive markets but layer regulation on top.",
      "info": {
        "text": "A system where buyers and sellers exchange goods, coordinated through prices rather than central planning.",
        "links": [
          {
            "href": "wiki:Market (economics)"
          }
        ]
      },
      "idealTerms": [
        "competition",
        "regulation"
      ]
    },
    {
      "id": "taxation",
      "term": "taxation",
      "clusters": [
        1,
        2
      ],
      "fact": "Governments can use taxation to fund public services across different systems of ownership, including socialist and mixed economies.",
      "info": {
        "links": [
          {
            "href": "wiki:Tax"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "public services",
        "welfare state"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Who owns, who decides, who pays?",
    "summary": "Distinguish ownership, economic coordination, and public provision.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a town that needs more housing. Who owns the land and buildings? Who decides what to build, and how do people gain access to the homes? Ownership, the coordination of production, and the distribution of its benefits are three different questions.\n\nIn **capitalism**, productive assets are predominantly privately owned, and firms commonly respond to prices and the prospect of profit. Rising demand can draw more builders into the market, if they can obtain land and financing. **Competition** gives buyers alternatives when several firms can supply the same thing. The outcome still depends on who can afford the price and what rules govern building.\n\n**Socialism** puts social ownership or control of the **means of production** at the center. The term covers resources such as land, machinery, and factories. Some socialist systems have used **central planning**, in which public authorities set production priorities. Other proposals retain markets while placing firms under worker, cooperative, or public ownership. Asking who owns productive assets is therefore a different question from asking whether prices or plans coordinate production.\n\nA **mixed economy** combines private markets with public ownership, regulation, or provision in varying degrees. Private builders might sell homes while local government enforces safety rules and uses **taxation** to finance housing assistance. A **welfare state** makes public provision and social insurance part of how people gain access to goods or services. The presence of a public service tells you how that service is funded or delivered. To describe an economy as a whole, ask about the wider pattern of ownership and decision-making."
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
      "puzzleId": "economic-systems",
      "puzzleRevision": "fnv1a32:ed0365fa",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:private property": {
          "x": 356.19,
          "y": 23,
          "pinned": false
        },
        "term:competition": {
          "x": 315.32,
          "y": 149.47,
          "pinned": false
        },
        "term:profit": {
          "x": 473.48,
          "y": 23,
          "pinned": false
        },
        "term:supply and demand": {
          "x": 451.32,
          "y": 141.39,
          "pinned": false
        },
        "term:collective ownership": {
          "x": 284.67,
          "y": 291.86,
          "pinned": false
        },
        "term:central planning": {
          "x": 446.06,
          "y": 293.25,
          "pinned": false
        },
        "term:public services": {
          "x": 221.78,
          "y": 437,
          "pinned": false
        },
        "term:means of production": {
          "x": 377,
          "y": 435.63,
          "pinned": false
        },
        "term:regulation": {
          "x": 203.92,
          "y": 174.45,
          "pinned": false
        },
        "term:welfare state": {
          "x": 131.83,
          "y": 270.93,
          "pinned": false
        },
        "term:public-private": {
          "x": 83.4,
          "y": 147.02,
          "pinned": false
        },
        "term:markets": {
          "x": 238.06,
          "y": 78.81,
          "pinned": false
        },
        "term:taxation": {
          "x": 113.82,
          "y": 383.65,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1992.12,
        "score": 1992.1209291676284
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:04.910Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "economic-systems",
      "puzzleRevision": "fnv1a32:ed0365fa",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 729.62,
          "y": 247.3,
          "pinned": false
        },
        "cluster:1": {
          "x": 230.38,
          "y": 247.3,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 459.4,
          "pinned": false
        }
      },
      "bridges": {
        "term:markets": {
          "x": 578.94,
          "y": 342.64,
          "pinned": false
        },
        "term:taxation": {
          "x": 381.06,
          "y": 342.64,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "private property",
          "competition",
          "profit",
          "supply and demand"
        ],
        "cluster:1": [
          "collective ownership",
          "central planning",
          "public services",
          "means of production"
        ],
        "cluster:2": [
          "regulation",
          "welfare state",
          "public-private"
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
        "totalLength": 190.27455923454048
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:23:07.050Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "economic-systems",
      "puzzleRevision": "fnv1a32:ed0365fa",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:private property": {
          "x": 185.21,
          "y": 153.75
        },
        "term:competition": {
          "x": 394.76,
          "y": 242.2
        },
        "term:profit": {
          "x": 241.18,
          "y": 46.12
        },
        "term:supply and demand": {
          "x": 363.27,
          "y": 22
        },
        "term:collective ownership": {
          "x": 800.4,
          "y": 342.86
        },
        "term:central planning": {
          "x": 819.43,
          "y": 507.16
        },
        "term:public services": {
          "x": 552.02,
          "y": 432.39
        },
        "term:means of production": {
          "x": 665.46,
          "y": 558.34
        },
        "term:regulation": {
          "x": 282.74,
          "y": 280.39
        },
        "term:welfare state": {
          "x": 413.1,
          "y": 451.06
        },
        "term:public-private": {
          "x": 162.46,
          "y": 493.54
        },
        "term:markets": {
          "x": 364.89,
          "y": 346.61
        },
        "term:taxation": {
          "x": 464.06,
          "y": 344.4
        },
        "cluster:0": {
          "x": 319.04,
          "y": 151.57
        },
        "cluster:1": {
          "x": 678.87,
          "y": 418.78
        },
        "cluster:2": {
          "x": 281.57,
          "y": 425.83
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:23:09.247Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:23:02.572Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
