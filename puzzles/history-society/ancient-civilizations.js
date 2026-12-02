// Generated from content/puzzles/ancient-civilizations.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "ancient-civilizations",
  "title": "Ancient civilizations",
  "category": "history-society",
  "info": {
    "citations": [
      {
        "title": "Making Sense of World History",
        "author": "Szostak, Rick",
        "publisher": "Routledge",
        "year": "2021",
        "pages": "273–275, 324–327"
      },
      {
        "title": "British Museum Magazine, Autumn 2020",
        "author": "British Museum",
        "year": "2020",
        "url": "https://www.britishmuseum.org/sites/default/files/2020-11/British_Museum_Magazine_Autumn2020_reducedsize.pdf#page=25"
      }
    ]
  },
  "clusters": [
    {
      "id": "mesopotamia",
      "name": "Mesopotamia",
      "color": "teal",
      "fact": "Some of the earliest known cities and writing developed in Mesopotamia, in the region of the Tigris and Euphrates.",
      "terms": [
        "cuneiform",
        "ziggurat",
        "Tigris-Euphrates",
        "Hammurabi's Code"
      ],
      "seeds": [
        "cuneiform",
        "ziggurat"
      ],
      "termInfo": {
        "cuneiform": {
          "links": [
            {
              "href": "wiki:Cuneiform"
            }
          ]
        },
        "ziggurat": {
          "links": [
            {
              "href": "wiki:Ziggurat"
            }
          ]
        },
        "Tigris-Euphrates": {
          "links": [
            {
              "href": "wiki:Tigris–Euphrates river system"
            }
          ]
        },
        "Hammurabi's Code": {
          "text": "One of the earliest written law codes, carved in stone under the Babylonian king Hammurabi around 1750 BCE.",
          "links": [
            {
              "href": "wiki:Code of Hammurabi"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Mesopotamia"
          }
        ]
      }
    },
    {
      "id": "ancient-egypt",
      "name": "Ancient Egypt",
      "color": "blue",
      "fact": "Ancient Egypt built a civilization along the Nile, unified under pharaohs and famous for monumental architecture.",
      "terms": [
        "pharaoh",
        "Nile",
        "pyramid",
        "hieroglyphics"
      ],
      "seeds": [
        "pharaoh",
        "Nile"
      ],
      "termInfo": {
        "pharaoh": {
          "links": [
            {
              "href": "wiki:Pharaoh"
            }
          ]
        },
        "Nile": {
          "links": [
            {
              "href": "wiki:Nile"
            }
          ]
        },
        "pyramid": {
          "links": [
            {
              "href": "wiki:Pyramid"
            }
          ]
        },
        "hieroglyphics": {
          "text": "Ancient Egypt's writing system, combining pictorial and phonetic symbols.",
          "links": [
            {
              "href": "wiki:Egyptian hieroglyphs"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Ancient Egypt"
          }
        ]
      }
    },
    {
      "id": "indus-valley",
      "name": "Indus Valley",
      "color": "amber",
      "fact": "Indus cities such as Mohenjo-daro had planned streets and extensive drainage. Standardized weights are evidence of shared practices of measurement.",
      "terms": [
        "Mohenjo-daro",
        "standardized weights",
        "drainage",
        "Indus script"
      ],
      "seeds": [
        "Mohenjo-daro",
        "standardized weights"
      ],
      "termInfo": {
        "Mohenjo-daro": {
          "links": [
            {
              "href": "wiki:Mohenjo-daro"
            }
          ]
        },
        "standardized weights": {
          "text": "Uniform stone weights found across Indus Valley sites, suggesting a shared system of trade and measurement spanning the whole civilization.",
          "links": [
            {
              "href": "wiki:Indus Valley Civilisation"
            }
          ]
        },
        "drainage": {
          "links": [
            {
              "href": "wiki:Drainage"
            }
          ]
        },
        "Indus script": {
          "text": "The Indus Valley's system of symbols, found on seals and pottery — still undeciphered today.",
          "links": [
            {
              "href": "wiki:Indus script"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Indus Valley Civilisation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "writing-system",
      "term": "writing system",
      "clusters": [
        0,
        1
      ],
      "fact": "Scribes in Mesopotamia and Egypt used different writing systems to record matters such as transactions, administration, and royal authority.",
      "info": {
        "links": [
          {
            "href": "wiki:Writing system"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "cuneiform",
        null
      ]
    },
    {
      "id": "trade",
      "term": "trade",
      "clusters": [
        0,
        2
      ],
      "fact": "Indus seals found in Mesopotamia and Mesopotamian references to Meluhha, generally identified with the Indus region, give evidence of long-distance trade.",
      "info": {
        "links": [
          {
            "href": "wiki:Trade"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "standardized weights"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Rivers, cities, and what survives",
    "summary": "Compare three early urban civilizations and the different kinds of evidence they left.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "The Tigris and Euphrates, the Nile, and the rivers of the Indus region supported farming and helped connect settlements. The societies that grew along them organized labor, authority, and exchange in different ways. Their remains also give us different kinds of evidence.\n\nIn **Mesopotamia**, cities such as Uruk developed among the waterways of what is now Iraq. A **ziggurat** was a stepped platform associated with a temple. Scribes pressed wedge-shaped marks into clay to write **cuneiform**. Surviving tablets record transactions and other activities. The stone monument bearing **Hammurabi’s Code**, from a later Babylonian kingdom, shows how a king presented his authority to administer justice.\n\nIn **ancient Egypt**, the agricultural communities of the Nile valley came under rulers known as **pharaohs**. The pyramids at Giza were royal tombs. Egyptian **hieroglyphs** used signs for sounds and meanings and appear on monuments, including inscriptions that present claims about the ruler and the gods.\n\nAt **Mohenjo-daro**, in present-day Pakistan, excavated streets and drains reveal a planned urban settlement. Standardized stone weights suggest shared practices of measurement, and artifacts and records connect the Indus region to Mesopotamia through trade. Short inscriptions survive on Indus seals, but their signs have yet to be deciphered. Urban planning gives us evidence of coordination here, while surviving texts in Egypt and Mesopotamia let us ask different questions about authority and daily life."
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
      "puzzleId": "ancient-civilizations",
      "puzzleRevision": "fnv1a32:2bb8a533",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cuneiform": {
          "x": 563.77,
          "y": 317.5,
          "pinned": false
        },
        "term:ziggurat": {
          "x": 553.71,
          "y": 418.55,
          "pinned": false
        },
        "term:Tigris-Euphrates": {
          "x": 672.15,
          "y": 383.22,
          "pinned": false
        },
        "term:Hammurabi's Code": {
          "x": 659.93,
          "y": 234.93,
          "pinned": false
        },
        "term:pharaoh": {
          "x": 325.6,
          "y": 336.61,
          "pinned": false
        },
        "term:Nile": {
          "x": 258.64,
          "y": 408.04,
          "pinned": false
        },
        "term:pyramid": {
          "x": 233.8,
          "y": 329.21,
          "pinned": false
        },
        "term:hieroglyphics": {
          "x": 353.59,
          "y": 444.02,
          "pinned": false
        },
        "term:Mohenjo-daro": {
          "x": 221.14,
          "y": 93.72,
          "pinned": false
        },
        "term:standardized weights": {
          "x": 349.3,
          "y": 169.34,
          "pinned": false
        },
        "term:drainage": {
          "x": 217.76,
          "y": 204.66,
          "pinned": false
        },
        "term:Indus script": {
          "x": 322.5,
          "y": 23,
          "pinned": false
        },
        "term:writing system": {
          "x": 447.8,
          "y": 350.06,
          "pinned": false
        },
        "term:trade": {
          "x": 478.66,
          "y": 227.93,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1896.66,
        "score": 1896.660906186174
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:15:38.707Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "ancient-civilizations",
      "puzzleRevision": "fnv1a32:2bb8a533",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 265.66,
          "y": 254.16,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 445.69,
          "pinned": false
        },
        "cluster:2": {
          "x": 694.34,
          "y": 254.16,
          "pinned": false
        }
      },
      "bridges": {
        "term:writing system": {
          "x": 444.89,
          "y": 320.07,
          "pinned": false
        },
        "term:trade": {
          "x": 528.04,
          "y": 234.26,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "cuneiform",
          "ziggurat",
          "Tigris-Euphrates",
          "Hammurabi's Code"
        ],
        "cluster:1": [
          "pharaoh",
          "Nile",
          "pyramid",
          "hieroglyphics"
        ],
        "cluster:2": [
          "Mohenjo-daro",
          "standardized weights",
          "drainage",
          "Indus script"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "ziggurat",
          "Hammurabi's Code",
          "Tigris-Euphrates",
          "cuneiform"
        ],
        "cluster:1": [
          "pyramid",
          "hieroglyphics",
          "pharaoh",
          "Nile"
        ],
        "cluster:2": [
          "Indus script",
          "standardized weights",
          "Mohenjo-daro",
          "drainage"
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
        "totalLength": 412.5818201830738
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:15:46.472Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "ancient-civilizations",
      "puzzleRevision": "fnv1a32:2bb8a533",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cuneiform": {
          "x": 585.03,
          "y": 299.61
        },
        "term:ziggurat": {
          "x": 740.34,
          "y": 133.15
        },
        "term:Tigris-Euphrates": {
          "x": 832.54,
          "y": 221.36
        },
        "term:Hammurabi's Code": {
          "x": 791.78,
          "y": 368.62
        },
        "term:pharaoh": {
          "x": 291.88,
          "y": 554.04
        },
        "term:Nile": {
          "x": 210.35,
          "y": 524.76
        },
        "term:pyramid": {
          "x": 156.05,
          "y": 457.23
        },
        "term:hieroglyphics": {
          "x": 175.76,
          "y": 343.94
        },
        "term:Mohenjo-daro": {
          "x": 361.71,
          "y": 22
        },
        "term:standardized weights": {
          "x": 394.72,
          "y": 206.64
        },
        "term:drainage": {
          "x": 476.71,
          "y": 22
        },
        "term:Indus script": {
          "x": 598.07,
          "y": 22
        },
        "term:writing system": {
          "x": 473.62,
          "y": 354.96
        },
        "term:trade": {
          "x": 574.32,
          "y": 194.61
        },
        "cluster:0": {
          "x": 694.03,
          "y": 263.01
        },
        "cluster:1": {
          "x": 297.22,
          "y": 419.53
        },
        "cluster:2": {
          "x": 524.6,
          "y": 126.2
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:15:29.595Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T20:40:26.264Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
