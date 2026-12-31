// Generated from content/puzzles/architecture-moving-through-light.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-moving-through-light",
  "title": "Moving Through Light: Path and Proportion",
  "category": "architecture",
  "subcategories": {
    "architecture": "form-and-space"
  },
  "info": {
    "text": "How architects choreograph the walk through a building: threading paths that order movement and views, then tuning daylight and measure so each room feels its intended size.",
    "citations": [
      {
        "title": "Enfilade vs Corridor -- Design Encyclopedia on sequential rooms versus dedicated passageways",
        "url": "https://design-encyclopedia.com/?E=461243&I=E"
      },
      {
        "title": "The Pantheon, Rome -- Smarthistory on dome, oculus, and light",
        "url": "https://smarthistory.org/the-pantheon/"
      }
    ]
  },
  "clusters": [
    {
      "id": "circulation-and-sequence",
      "name": "Circulation and Sequence",
      "color": "teal",
      "fact": "Architects order movement and views by threading rooms along axes, corridors, stairs, ramps, enfilades, and promenades.",
      "terms": [
        "axis",
        "corridor",
        "enfilade",
        "promenade",
        "ramp",
        "stair"
      ],
      "seeds": [
        "corridor",
        "stair"
      ],
      "termInfo": {
        "axis": "An organizing straight line that rooms, walls, and vistas align to.",
        "corridor": "A dedicated passage serving rooms from the side, so movement stays out of the rooms themselves.",
        "enfilade": "Rooms strung door-to-door with aligned openings, so one vista runs through them all.",
        "promenade": "A choreographed route sequencing varied spatial events into one walk.",
        "ramp": "A sloped path joining levels without steps.",
        "stair": "Steps joining levels, pacing ascent into a measured rhythm."
      }
    },
    {
      "id": "light-and-proportion",
      "name": "Light and Proportion",
      "color": "blue",
      "fact": "Openings and measure tune how big a room feels: domes, vaults, bays, clerestories, and oculi meter daylight against proportion.",
      "terms": [
        "bay",
        "clerestory",
        "dome",
        "oculus",
        "proportion",
        "vault"
      ],
      "seeds": [
        "dome",
        "oculus"
      ],
      "termInfo": {
        "bay": "One measured module of a plan or elevation, repeated to order a building.",
        "clerestory": "High windows above the roofline bringing daylight deep into a room.",
        "dome": "A curved shell spanning a round room, gathering it under one crown.",
        "oculus": "A round eye open to the sky at a dome's crown.",
        "proportion": "The measured relationship of parts that sets a room's scale.",
        "vault": "An arched ceiling spanning between supports."
      }
    }
  ],
  "bridges": [
    {
      "term": "Pantheon oculus",
      "clusters": [
        0,
        1
      ],
      "fact": "The Pantheon's oculus crowns the rotunda's processional axis: a single eye of daylight that marks each step of the movement sequence through the room."
    }
  ],
  "lenses": [
    {
      "id": "straight-line-paths",
      "prompt": "Which two paths are defined by a single straight line of sight through the building?",
      "explanation": "An axis is the straight organizing line itself; an enfilade strings rooms so their doorways align on one axis, opening a single vista through them. A corridor serves rooms from the side and may turn, a promenade sequences varied spaces rather than one straight shot, and ramps and stairs change level instead of sighting distance.",
      "targets": [
        "axis",
        "enfilade"
      ],
      "reasons": {
        "axis": "The straight organizing line that vistas and rooms align to.",
        "enfilade": "Aligned doorways collapse several rooms onto one straight vista."
      }
    },
    {
      "id": "daylight-from-above",
      "prompt": "Which two openings admit daylight from above the eye line?",
      "explanation": "A clerestory is a band of high windows above the roofline; an oculus is an eye open to the sky. Domes and vaults are the solid shells around such openings, a bay is a measured module of plan, and proportion relates measures rather than admitting light.",
      "targets": [
        "clerestory",
        "oculus"
      ],
      "reasons": {
        "clerestory": "High windows that throw daylight deep into the room.",
        "oculus": "A sky-eye that drops one shaft of daylight from the crown."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-carving-enclosure",
        "reason": "Start with making enclosed space before moving through it: mass, void, and threshold."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Great buildings are experienced on foot. Long before a visitor names a style, the plan has already decided how they will arrive, what they will see first, and how daylight will meet them in each room.\r\n\r\nTwo ideas run side by side here: the paths that order movement and views, and the openings and measures that tune light and scale. Together they explain why some walks feel inevitable and some rooms feel larger than their footprint."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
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
      "puzzleId": "architecture-moving-through-light",
      "puzzleRevision": "fnv1a32:1dbc7558",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:axis": {
          "x": 424.61,
          "y": 246.01,
          "pinned": false
        },
        "term:corridor": {
          "x": 382.05,
          "y": 320.51,
          "pinned": false
        },
        "term:enfilade": {
          "x": 480.03,
          "y": 311.51,
          "pinned": false
        },
        "term:promenade": {
          "x": 439.17,
          "y": 404.47,
          "pinned": false
        },
        "term:ramp": {
          "x": 350.32,
          "y": 400.23,
          "pinned": false
        },
        "term:stair": {
          "x": 296.78,
          "y": 345.81,
          "pinned": false
        },
        "term:bay": {
          "x": 216.01,
          "y": 179.37,
          "pinned": false
        },
        "term:clerestory": {
          "x": 136.75,
          "y": 139,
          "pinned": false
        },
        "term:dome": {
          "x": 224.1,
          "y": 109.79,
          "pinned": false
        },
        "term:oculus": {
          "x": 165.11,
          "y": 44.78,
          "pinned": false
        },
        "term:proportion": {
          "x": 261.64,
          "y": 25.69,
          "pinned": false
        },
        "term:vault": {
          "x": 300.74,
          "y": 112.53,
          "pinned": false
        },
        "term:Pantheon oculus": {
          "x": 311.16,
          "y": 223.04,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1319.31,
        "score": 1319.3094487665844
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:49:16.608Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-moving-through-light",
      "puzzleRevision": "fnv1a32:1dbc7558",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 163.17,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 472.83,
          "pinned": false
        }
      },
      "bridges": {
        "term:Pantheon oculus": {
          "x": 480,
          "y": 318,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "axis",
          "corridor",
          "enfilade",
          "promenade",
          "ramp",
          "stair"
        ],
        "cluster:1": [
          "bay",
          "clerestory",
          "dome",
          "oculus",
          "proportion",
          "vault"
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
        "totalLength": 53.09817390084254
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:49:18.831Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-moving-through-light",
      "puzzleRevision": "fnv1a32:1dbc7558",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:axis": {
          "x": 746.64,
          "y": 285.28
        },
        "term:corridor": {
          "x": 805.74,
          "y": 352.86
        },
        "term:enfilade": {
          "x": 851.53,
          "y": 444.44
        },
        "term:promenade": {
          "x": 775.93,
          "y": 518.09
        },
        "term:ramp": {
          "x": 708.11,
          "y": 581.64
        },
        "term:stair": {
          "x": 634.31,
          "y": 549.89
        },
        "term:bay": {
          "x": 339.97,
          "y": 114.66
        },
        "term:clerestory": {
          "x": 345.38,
          "y": 22
        },
        "term:dome": {
          "x": 441.4,
          "y": 22
        },
        "term:oculus": {
          "x": 524.86,
          "y": 22.08
        },
        "term:proportion": {
          "x": 627.3,
          "y": 22
        },
        "term:vault": {
          "x": 592.55,
          "y": 114.77
        },
        "term:Pantheon oculus": {
          "x": 583.52,
          "y": 254.43
        },
        "cluster:0": {
          "x": 663.9,
          "y": 409.68
        },
        "cluster:1": {
          "x": 464.98,
          "y": 143.8
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:49:20.993Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:49:14.476Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
