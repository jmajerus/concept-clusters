// Generated from content/puzzles/integumentary-system.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "integumentary-system",
  "title": "The integumentary system",
  "category": "physiology-medicine",
  "info": {
    "citations": [
      {
        "title": "Layers of the Skin",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin"
      },
      {
        "title": "Accessory Structures of the Skin",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin"
      },
      {
        "title": "Functions of the Integumentary System",
        "author": "OpenStax",
        "publisher": "Anatomy and Physiology 2e",
        "year": "2022",
        "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/5-3-functions-of-the-integumentary-system"
      }
    ]
  },
  "clusters": [
    {
      "id": "skin-layers",
      "name": "Skin layers",
      "color": "teal",
      "fact": "The skin proper has two main layers. The epidermis forms the outer barrier, and the dermis contains vessels, nerves, glands, and follicles. The hypodermis lies below the dermis and provides cushioning and insulation.",
      "terms": [
        "epidermis",
        "dermis",
        "hypodermis"
      ],
      "seeds": [
        "epidermis",
        "dermis"
      ],
      "termInfo": {
        "epidermis": {
          "text": "The outermost skin layer, made largely of keratin-producing cells that create a protective, water-resistant surface.",
          "links": [
            {
              "href": "wiki:Epidermis"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/21901-epidermis"
            }
          ]
        },
        "dermis": {
          "text": "The connective-tissue layer beneath the epidermis. It contains blood vessels, nerves, hair follicles, and glands.",
          "links": [
            {
              "href": "wiki:Dermis"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/22357-dermis"
            }
          ]
        },
        "hypodermis": {
          "text": "The subcutaneous layer beneath the skin. Its loose connective tissue and fat help anchor, cushion, and insulate.",
          "links": [
            {
              "href": "wiki:Subcutaneous tissue"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/21902-hypodermis-subcutaneous-tissue"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Skin"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/10978-skin"
          }
        ]
      }
    },
    {
      "id": "accessory-structures",
      "name": "Accessory structures",
      "color": "blue",
      "fact": "Hair, nails and skin glands are accessory structures of the integumentary system: they protect surfaces and release substances such as sweat and sebum.",
      "terms": [
        "hair",
        "nails",
        "sweat glands",
        "sebaceous glands"
      ],
      "seeds": [
        "hair",
        "nails"
      ],
      "termInfo": {
        "hair": {
          "text": "Keratin-based filaments that grow from follicles and help with protection, insulation and light-touch sensation.",
          "links": [
            {
              "href": "wiki:Hair"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/body-hair"
            }
          ]
        },
        "nails": {
          "text": "Hard keratin plates that protect the sensitive tips of the fingers and toes and assist with fine manipulation.",
          "links": [
            {
              "href": "wiki:Nail (anatomy)"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/nail-anatomy"
            }
          ]
        },
        "sweat glands": {
          "text": "Skin glands that release sweat; eccrine glands open onto the skin surface, while apocrine glands open into hair follicles.",
          "links": [
            {
              "href": "wiki:Sweat gland"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/eccrine-glands"
            }
          ]
        },
        "sebaceous glands": {
          "text": "Glands, usually connected to hair follicles, that secrete oily sebum to help lubricate skin and hair.",
          "links": [
            {
              "href": "wiki:Sebaceous gland"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/24538-sebaceous-glands"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Integumentary system"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/22827-integumentary-system"
          }
        ]
      }
    },
    {
      "id": "system-functions",
      "name": "System functions",
      "color": "amber",
      "fact": "The integumentary system protects the body, regulates temperature, detects sensations and uses sunlight to help synthesize vitamin D.",
      "terms": [
        "barrier protection",
        "temperature regulation",
        "sensation",
        "vitamin D synthesis"
      ],
      "seeds": [
        "barrier protection",
        "temperature regulation"
      ],
      "termInfo": {
        "barrier protection": {
          "text": "The skin's physical and chemical defenses against injury, microbes, ultraviolet radiation and excessive water loss.",
          "links": [
            {
              "href": "wiki:Skin"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/21901-epidermis"
            }
          ]
        },
        "temperature regulation": {
          "text": "Keeping internal temperature within a workable range through mechanisms including sweating, changes in skin blood flow and insulation.",
          "links": [
            {
              "href": "wiki:Thermoregulation"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/eccrine-glands"
            }
          ]
        },
        "sensation": {
          "text": "Skin receptors and nerve endings detect touch, pressure, pain, itch, heat and cold.",
          "links": [
            {
              "href": "wiki:Somatosensory system"
            },
            {
              "href": "https://my.clevelandclinic.org/health/body/22357-dermis"
            }
          ]
        },
        "vitamin D synthesis": {
          "text": "Ultraviolet B light initiates vitamin D synthesis in the epidermis. Later processing occurs elsewhere in the body.",
          "links": [
            {
              "href": "wiki:Vitamin D"
            },
            {
              "href": "https://www.mayoclinic.org/drugs-supplements-vitamin-d/art-20363792"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Integumentary system"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/22827-integumentary-system"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "keratin",
      "term": "keratin",
      "clusters": [
        0,
        1
      ],
      "fact": "Keratin bridges skin layers and accessory structures: keratin-producing cells strengthen the epidermis, and hardened keratin forms the main structural material of hair and nails.",
      "info": {
        "text": "A tough structural protein produced by skin cells and used throughout the epidermis, hair and nails.",
        "links": [
          {
            "href": "wiki:Keratin"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/21901-epidermis"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "epidermis",
        null
      ]
    },
    {
      "id": "sweating",
      "term": "sweating",
      "clusters": [
        1,
        2
      ],
      "fact": "Sweating bridges accessory structures and system functions: sweat glands release fluid onto the skin, and its evaporation removes heat to help regulate body temperature.",
      "info": {
        "text": "The release of sweat onto the skin, especially from eccrine glands, where evaporation can cool the body.",
        "links": [
          {
            "href": "wiki:Perspiration"
          },
          {
            "href": "https://my.clevelandclinic.org/health/body/eccrine-glands"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "sweat glands",
        "temperature regulation"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What skin does beyond covering the body",
    "summary": "Connect the layers of the skin and its accessory structures to protection, sensation, and temperature control.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Skin has to hold water in, limit what gets in from the environment, sense changes, and help regulate body temperature. Different layers and structures share those jobs.\n\nThe **epidermis** is the outer layer. Its cells make **keratin**, a protein that helps strengthen the barrier. The outermost cells and the lipids around them help limit water loss. Beneath the epidermis, the **dermis** is a layer of connective tissue that contains blood vessels, nerves, hair follicles, and glands. Sensory structures in and around the skin help detect touch, pressure, pain, and temperature. Beneath the dermis lies the **hypodermis**, a subcutaneous layer rich in loose connective tissue and fat. It anchors the skin to underlying structures and provides cushioning and insulation.\n\n**Hair** and **nails** are accessory structures rich in hardened keratin. Hair can protect certain areas and help detect movement at the skin. Nails protect the tips of fingers and toes and support delicate movements. **Sebaceous glands** release an oily secretion called **sebum**, which helps lubricate the skin and hair. **Sweat glands** release fluid onto the skin. Evaporation takes heat from the surface, which is how **sweating** helps cool the body. Changing blood flow near the skin can also change how much heat the body loses.\n\nThe skin also begins **vitamin D synthesis** when ultraviolet B light reaches a precursor in the epidermis. Later steps occur elsewhere in the body. Each function depends on how the surface, underlying tissues, and accessory structures are arranged."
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
      "puzzleId": "integumentary-system",
      "puzzleRevision": "fnv1a32:d5d322cd",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:epidermis": {
          "x": 295.27,
          "y": 162.7,
          "pinned": false
        },
        "term:dermis": {
          "x": 229.36,
          "y": 93.93,
          "pinned": false
        },
        "term:hypodermis": {
          "x": 320.94,
          "y": 57.95,
          "pinned": false
        },
        "term:hair": {
          "x": 417.6,
          "y": 211.76,
          "pinned": false
        },
        "term:nails": {
          "x": 471.4,
          "y": 157.59,
          "pinned": false
        },
        "term:sweat glands": {
          "x": 387.01,
          "y": 305.28,
          "pinned": false
        },
        "term:sebaceous glands": {
          "x": 516.31,
          "y": 262.52,
          "pinned": false
        },
        "term:barrier protection": {
          "x": 78.7,
          "y": 395.31,
          "pinned": false
        },
        "term:temperature regulation": {
          "x": 247.61,
          "y": 437,
          "pinned": false
        },
        "term:sensation": {
          "x": 50.35,
          "y": 265.34,
          "pinned": false
        },
        "term:vitamin D synthesis": {
          "x": 186.32,
          "y": 270.81,
          "pinned": false
        },
        "term:keratin": {
          "x": 389.14,
          "y": 133.19,
          "pinned": false
        },
        "term:sweating": {
          "x": 388.59,
          "y": 416.27,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1741.46,
        "score": 1741.4575539505722
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:28:31.803Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "integumentary-system",
      "puzzleRevision": "fnv1a32:d5d322cd",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 701.18,
          "y": 373.2,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 207.6,
          "pinned": false
        },
        "cluster:2": {
          "x": 258.82,
          "y": 373.2,
          "pinned": false
        }
      },
      "bridges": {
        "term:keratin": {
          "x": 560.74,
          "y": 362.46,
          "pinned": false
        },
        "term:sweating": {
          "x": 442.95,
          "y": 363.94,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "epidermis",
          "dermis",
          "hypodermis"
        ],
        "cluster:1": [
          "hair",
          "nails",
          "sweat glands",
          "sebaceous glands"
        ],
        "cluster:2": [
          "barrier protection",
          "temperature regulation",
          "sensation",
          "vitamin D synthesis"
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
        "totalLength": 200.37289822118083
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:28:34.266Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "integumentary-system",
      "puzzleRevision": "fnv1a32:d5d322cd",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:epidermis": {
          "x": 548,
          "y": 405.51
        },
        "term:dermis": {
          "x": 797.06,
          "y": 430.76
        },
        "term:hypodermis": {
          "x": 743.06,
          "y": 524.31
        },
        "term:hair": {
          "x": 262.04,
          "y": 561.5
        },
        "term:nails": {
          "x": 177.54,
          "y": 483.91
        },
        "term:sweat glands": {
          "x": 354.32,
          "y": 296.93
        },
        "term:sebaceous glands": {
          "x": 151.38,
          "y": 368.64
        },
        "term:barrier protection": {
          "x": 586.59,
          "y": 22
        },
        "term:temperature regulation": {
          "x": 489.48,
          "y": 213.11
        },
        "term:sensation": {
          "x": 721.45,
          "y": 46.35
        },
        "term:vitamin D synthesis": {
          "x": 815.94,
          "y": 150.02
        },
        "term:keratin": {
          "x": 457.95,
          "y": 454.28
        },
        "term:sweating": {
          "x": 453.65,
          "y": 355.12
        },
        "cluster:0": {
          "x": 662.77,
          "y": 412.74
        },
        "cluster:1": {
          "x": 300.65,
          "y": 439.89
        },
        "cluster:2": {
          "x": 654.45,
          "y": 165.73
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:28:37.486Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:28:29.033Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
