// Generated from content/puzzles/lymphatic-system.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "lymphatic-system",
  "title": "The Lymphatic System: Drainage, Surveillance, and Return",
  "category": "physiology-medicine",
  "info": {
    "text": "Tissue fluid constantly leaks from blood, and intestinal lacteals absorb dietary fats. The lymphatic system collects both as lymph, screens them in lymphoid organs, and returns them to venous blood.",
    "citations": [
      {
        "title": "OpenStax Anatomy and Physiology — 21.1 Anatomy of the Lymphatic and Immune Systems",
        "url": "https://openstax.org/books/anatomy-and-physiology/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems"
      },
      {
        "title": "Frontiers in Physiology — The Role of Lymphatic Vascular Function in Metabolic Disorders",
        "url": "https://frontiersin.org/journals/physiology/articles/10.3389/fphys.2020.00404/full"
      },
      {
        "title": "OpenStax Anatomy and Physiology — 21.3 The Adaptive Immune Response",
        "url": "https://openstax.org/books/anatomy-and-physiology/pages/21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types"
      }
    ]
  },
  "clusters": [
    {
      "id": "lymphoid-organs",
      "name": "Lymphoid organs",
      "color": "teal",
      "fact": "Lymphoid organs and tissues house lymphocytes and filter lymph, so immune responses start where lymph is screened.",
      "terms": [
        "lymph nodes",
        "spleen",
        "thymus",
        "tonsils",
        "Peyer's patches",
        "bone marrow"
      ],
      "seeds": [
        "lymph nodes",
        "spleen"
      ],
      "termInfo": {
        "lymph nodes": {
          "text": "Small encapsulated filters along lymphatic vessels where macrophages and lymphocytes screen passing lymph for antigen.",
          "links": [
            {
              "href": "wiki:Lymph node"
            }
          ]
        },
        "spleen": {
          "text": "Lymphoid organ that screens blood rather than lymph, mounting responses to blood-borne antigen.",
          "links": [
            {
              "href": "wiki:Spleen"
            }
          ]
        },
        "thymus": {
          "text": "Primary lymphoid organ where T cells mature; largest and most active in childhood.",
          "links": [
            {
              "href": "wiki:Thymus"
            }
          ]
        },
        "tonsils": {
          "text": "Mucosa-associated lymphoid tissue guarding the throat, screening inhaled and swallowed material.",
          "links": [
            {
              "href": "wiki:Tonsil"
            }
          ]
        },
        "Peyer's patches": "Lymphoid follicles in the small-intestine wall that sample antigen from the gut lumen.",
        "bone marrow": {
          "text": "Primary lymphoid organ where lymphocytes are generated and B cells mature.",
          "links": [
            {
              "href": "wiki:Bone marrow"
            }
          ]
        }
      }
    },
    {
      "id": "lymph-return-route",
      "name": "Lymph return route",
      "color": "blue",
      "fact": "Lymphatic capillaries collect leaked fluid and intestinal chyle into vessels and two ducts that empty into the subclavian veins.",
      "terms": [
        "thoracic duct",
        "lymphatic vessels",
        "right lymphatic duct",
        "lymphatic capillaries"
      ],
      "seeds": [
        "thoracic duct",
        "lymphatic vessels"
      ],
      "termInfo": {
        "thoracic duct": {
          "text": "The body's largest lymphatic vessel, draining most of the body into the left subclavian vein.",
          "links": [
            {
              "href": "wiki:Thoracic duct"
            }
          ]
        },
        "lymphatic vessels": {
          "text": "Valved vessels with muscular walls that propel collected lymph toward the lymphatic ducts.",
          "links": [
            {
              "href": "wiki:Lymphatic vessel"
            }
          ]
        },
        "right lymphatic duct": {
          "text": "Short duct draining lymph from the upper-right quadrant of the body into the right subclavian vein.",
          "links": [
            {
              "href": "wiki:Right lymphatic duct"
            }
          ]
        },
        "lymphatic capillaries": "Blind-ended, highly permeable vessels that admit interstitial fluid, solutes, and immune cells."
      }
    },
    {
      "id": "fluid-and-lipid-cargo",
      "name": "Fluid and lipid cargo",
      "color": "amber",
      "fact": "Tissue fluid constantly leaks from blood and intestinal lacteals absorb fats as chylomicrons; without lymphatic return that fluid stays trapped as edema.",
      "terms": [
        "lymph",
        "interstitial fluid",
        "edema",
        "lacteals",
        "chylomicrons"
      ],
      "seeds": [
        "lymph",
        "edema"
      ],
      "termInfo": {
        "lymph": {
          "text": "The fluid inside lymphatic vessels: recovered interstitial fluid plus immune cells and, after meals, absorbed fats.",
          "links": [
            {
              "href": "wiki:Lymph"
            }
          ]
        },
        "interstitial fluid": {
          "text": "Fluid bathing tissue cells, formed from blood plasma leaking across capillary walls.",
          "links": [
            {
              "href": "wiki:Interstitial fluid"
            }
          ]
        },
        "edema": {
          "text": "Swelling from interstitial fluid that lymphatic return failed to recover.",
          "links": [
            {
              "href": "wiki:Edema"
            }
          ]
        },
        "lacteals": {
          "text": "Lymphatic capillaries in intestinal villi that absorb dietary fats into lymph.",
          "links": [
            {
              "href": "wiki:Lacteal"
            }
          ]
        },
        "chylomicrons": {
          "text": "Lipoprotein particles that carry absorbed dietary fat through lymph toward the blood.",
          "links": [
            {
              "href": "wiki:Chylomicron"
            }
          ]
        }
      }
    },
    {
      "id": "surveillance-cells",
      "name": "Surveillance cells",
      "color": "magenta",
      "fact": "Lymphocytes, macrophages, and dendritic cells patrol lymph and present what they find, turning drainage into immune surveillance.",
      "terms": [
        "lymphocytes",
        "macrophages",
        "dendritic cells"
      ],
      "seeds": [
        "lymphocytes",
        "macrophages"
      ],
      "termInfo": {
        "lymphocytes": {
          "text": "Immune cells that recognize specific antigen and mount responses inside lymphoid organs.",
          "links": [
            {
              "href": "wiki:Lymphocyte"
            }
          ]
        },
        "macrophages": {
          "text": "Phagocytes stationed in tissues and nodes that engulf debris and present antigen.",
          "links": [
            {
              "href": "wiki:Macrophage"
            }
          ]
        },
        "dendritic cells": {
          "text": "Migratory antigen-presenting cells that carry cargo from tissues to lymph nodes.",
          "links": [
            {
              "href": "wiki:Dendritic cell"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "subclavian-veins",
      "term": "subclavian veins",
      "clusters": [
        1,
        2
      ],
      "fact": "Both lymphatic ducts return collected lymph — watery interstitial fluid and fatty chyle from lacteals — to blood at the subclavian veins; that return is what prevents edema.",
      "info": "The venous endpoint where the lymphatic return route delivers its fluid and lipid cargo back to blood.",
      "idealTerms": [
        "thoracic duct",
        "lymph"
      ]
    },
    {
      "id": "antigen-presentation",
      "term": "antigen presentation",
      "clusters": [
        0,
        3
      ],
      "fact": "Dendritic cells and macrophages present lymph-borne antigen to lymphocytes inside lymphoid organs such as lymph nodes.",
      "info": "The handoff where cargo carried into lymphoid tissue becomes a signal lymphocytes can respond to.",
      "idealTerms": [
        "lymph nodes",
        "dendritic cells"
      ]
    }
  ],
  "lenses": [
    {
      "id": "where-lymph-is-screened",
      "prompt": "Which organs screen lymph or blood for antigen?",
      "explanation": "Nodes, spleen, tonsils, and Peyer's patches all screen what flows through them; thymus and bone marrow generate and mature cells rather than screening flow.",
      "targets": [
        "lymph nodes",
        "spleen",
        "tonsils",
        "Peyer's patches"
      ],
      "reasons": {
        "lymph nodes": "They filter lymph passing along lymphatic vessels.",
        "spleen": "It screens blood rather than lymph, as the blood-side counterpart.",
        "tonsils": "They screen material entering through the throat.",
        "Peyer's patches": "They sample antigen from the gut lumen."
      }
    },
    {
      "id": "fat-from-gut-to-blood",
      "prompt": "Which concepts handle dietary fat at its uptake, packaging, and delivery to blood?",
      "explanation": "Lacteals take up fats from the gut wall, chylomicrons package them for transport, and the thoracic duct delivers that fatty lymph to venous blood; lymph itself is the general medium, not a fat-specific stage.",
      "targets": [
        "lacteals",
        "chylomicrons",
        "thoracic duct"
      ],
      "reasons": {
        "lacteals": "They take up dietary fats from intestinal villi into lymph.",
        "chylomicrons": "They are the particles that package absorbed fat for transport through lymph.",
        "thoracic duct": "It delivers chyle-rich lymph into the subclavian vein."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Lymph: the body's return line and its checkpoint",
    "content": {
      "mediaType": "text/markdown",
      "text": "Blood capillaries leak. Every day, roughly 20 liters of plasma filter out into the spaces between cells; blood vessels reabsorb most of it, but about three liters are left behind. The lymphatic system is the second drain that collects that surplus, which is why it is best understood as plumbing before it is immunity. When the drain fails, the fluid stays and tissue swells as edema.\r\n\r\nThe same network does a second job. Dietary fat takes a different route from other nutrients: after a meal, it enters lymphatic vessels in the intestinal wall and travels as particles called chylomicrons. Everything collected, tissue fluid and dietary fat alike, is called lymph. It flows one way through ever larger valved vessels into two ducts, which empty into the veins beneath the collarbones and return it to the blood.\r\n\r\nBecause all of that fluid passes through a few chokepoints on its way back, the body uses the route as a checkpoint. Lymph filters through nodes, and blood through the spleen. Other lymphoid tissues guard the throat and gut, while the thymus and bone marrow produce and train the cells that do the screening. Immune cells such as dendritic cells and macrophages carry samples of what they have found into these organs, where lymphocytes decide whether to respond.\r\n\r\nThe result is one system with three linked purposes: draining leaked fluid, carrying dietary fat, and screening everything that passes through for threats."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)"
      },
      {
        "name": "Claude Code (Sonnet 5.5)",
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
      "puzzleId": "lymphatic-system",
      "puzzleRevision": "fnv1a32:3745b877",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:lymph nodes": {
          "x": 400.6,
          "y": 124.61,
          "pinned": false
        },
        "term:spleen": {
          "x": 308.68,
          "y": 81.43,
          "pinned": false
        },
        "term:thymus": {
          "x": 430.52,
          "y": 221.65,
          "pinned": false
        },
        "term:tonsils": {
          "x": 375.67,
          "y": 23,
          "pinned": false
        },
        "term:Peyer's patches": {
          "x": 525.88,
          "y": 158.91,
          "pinned": false
        },
        "term:bone marrow": {
          "x": 479.33,
          "y": 37.65,
          "pinned": false
        },
        "term:thoracic duct": {
          "x": 649.46,
          "y": 304.09,
          "pinned": false
        },
        "term:lymphatic vessels": {
          "x": 790.76,
          "y": 285.57,
          "pinned": false
        },
        "term:right lymphatic duct": {
          "x": 724.53,
          "y": 436.19,
          "pinned": false
        },
        "term:lymphatic capillaries": {
          "x": 687.2,
          "y": 153.67,
          "pinned": false
        },
        "term:lymph": {
          "x": 518.5,
          "y": 519.03,
          "pinned": false
        },
        "term:interstitial fluid": {
          "x": 414.64,
          "y": 580.02,
          "pinned": false
        },
        "term:edema": {
          "x": 533.88,
          "y": 597,
          "pinned": false
        },
        "term:lacteals": {
          "x": 447.55,
          "y": 454.36,
          "pinned": false
        },
        "term:chylomicrons": {
          "x": 617.86,
          "y": 539.95,
          "pinned": false
        },
        "term:lymphocytes": {
          "x": 254.73,
          "y": 363.93,
          "pinned": false
        },
        "term:macrophages": {
          "x": 152.44,
          "y": 421.35,
          "pinned": false
        },
        "term:dendritic cells": {
          "x": 146.84,
          "y": 291.57,
          "pinned": false
        },
        "term:subclavian veins": {
          "x": 564.58,
          "y": 414.6,
          "pinned": false
        },
        "term:antigen presentation": {
          "x": 281.51,
          "y": 208.45,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2647.35,
        "score": 2647.352827713049
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:51:05.447Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "lymphatic-system",
      "puzzleRevision": "fnv1a32:3745b877",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 796.27,
          "y": 557.6,
          "pinned": false
        },
        "cluster:1": {
          "x": 253.73,
          "y": 238.4,
          "pinned": false
        },
        "cluster:2": {
          "x": 253.73,
          "y": 557.6,
          "pinned": false
        },
        "cluster:3": {
          "x": 796.27,
          "y": 238.4,
          "pinned": false
        }
      },
      "bridges": {
        "term:subclavian veins": {
          "x": 253.73,
          "y": 398,
          "pinned": false
        },
        "term:antigen presentation": {
          "x": 796.27,
          "y": 370,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "lymph nodes",
          "spleen",
          "thymus",
          "tonsils",
          "Peyer's patches",
          "bone marrow"
        ],
        "cluster:1": [
          "thoracic duct",
          "lymphatic vessels",
          "right lymphatic duct",
          "lymphatic capillaries"
        ],
        "cluster:2": [
          "lymph",
          "interstitial fluid",
          "edema",
          "lacteals",
          "chylomicrons"
        ],
        "cluster:3": [
          "lymphocytes",
          "macrophages",
          "dendritic cells"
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
        "totalLength": 134.14024403346576
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:51:07.749Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "lymphatic-system",
      "puzzleRevision": "fnv1a32:3745b877",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:lymph nodes": {
          "x": 412.14,
          "y": 124.59
        },
        "term:spleen": {
          "x": 395.57,
          "y": 22
        },
        "term:thymus": {
          "x": 484.68,
          "y": 31.27
        },
        "term:tonsils": {
          "x": 577.08,
          "y": 22
        },
        "term:Peyer's patches": {
          "x": 698.38,
          "y": 22
        },
        "term:bone marrow": {
          "x": 678.02,
          "y": 154.13
        },
        "term:thoracic duct": {
          "x": 667.53,
          "y": 445.05
        },
        "term:lymphatic vessels": {
          "x": 816.43,
          "y": 175.67
        },
        "term:right lymphatic duct": {
          "x": 877,
          "y": 332.94
        },
        "term:lymphatic capillaries": {
          "x": 815.49,
          "y": 503.32
        },
        "term:lymph": {
          "x": 498.98,
          "y": 465.85
        },
        "term:interstitial fluid": {
          "x": 657.96,
          "y": 598
        },
        "term:edema": {
          "x": 574.86,
          "y": 501.13
        },
        "term:lacteals": {
          "x": 382.08,
          "y": 496.84
        },
        "term:chylomicrons": {
          "x": 327.14,
          "y": 598
        },
        "term:lymphocytes": {
          "x": 54.65,
          "y": 303.72
        },
        "term:macrophages": {
          "x": 87.5,
          "y": 186.95
        },
        "term:dendritic cells": {
          "x": 282.35,
          "y": 157.13
        },
        "term:subclavian veins": {
          "x": 552.01,
          "y": 360.27
        },
        "term:antigen presentation": {
          "x": 395.77,
          "y": 273.3
        },
        "cluster:0": {
          "x": 545.14,
          "y": 138.56
        },
        "cluster:1": {
          "x": 704.8,
          "y": 300.23
        },
        "cluster:2": {
          "x": 483.09,
          "y": 598
        },
        "cluster:3": {
          "x": 197.02,
          "y": 287.66
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:51:10.325Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:51:03.092Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
