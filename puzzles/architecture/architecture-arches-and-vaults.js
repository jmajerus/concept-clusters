// Generated from content/puzzles/architecture-arches-and-vaults.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-arches-and-vaults",
  "title": "Stone Under Gravity — Post-and-Lintel, Arches, and Vaults",
  "category": "architecture",
  "subcategories": {
    "architecture": "structure-and-materials"
  },
  "info": {
    "text": "How stone and brick carry weight without steel: from short post-and-lintel spans to wedge-locked arches, rib vaults, dome transitions, and the buttresses and tie rods that catch their outward push.",
    "citations": [
      {
        "title": "Manmade Wonders of the World",
        "author": "DK Publishing",
        "publisher": "Dorling Kindersley",
        "year": "2019"
      },
      {
        "title": "Making Sense of World History",
        "author": "Rick Szostak",
        "publisher": "Taylor & Francis",
        "year": "2021"
      },
      {
        "title": "The Cambridge Medieval History Collection — Vol. III, Ch. 21: Byzantine and Romanesque Arts",
        "author": "Charles Diehl et al.",
        "publisher": "Mario Brito Publishing"
      },
      {
        "title": "Post and lintel — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Post_and_lintel"
      },
      {
        "title": "Arch — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Arch"
      },
      {
        "title": "Vault (architecture) — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Vault_(architecture)"
      },
      {
        "title": "Buttress — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Buttress"
      },
      {
        "title": "The Ten Books on Architecture",
        "author": "Vitruvius Pollio (trans. Morris Hicky Morgan)",
        "publisher": "Harvard University Press",
        "year": "1914"
      },
      {
        "title": "The Seven Lamps of Architecture",
        "author": "John Ruskin",
        "publisher": "Dana Estes & Company"
      },
      {
        "title": "Architecture 101: From Frank Gehry to Ziggurats, an Essential Guide to Building Styles and Materials",
        "author": "Nicole Bridge",
        "publisher": "Adams Media",
        "year": "2015"
      }
    ]
  },
  "clusters": [
    {
      "id": "post-and-lintel",
      "name": "Post-and-Lintel & Bearing Masonry",
      "color": "teal",
      "fact": "Early stone and brick builders carried roofs vertically through thick bearing walls and piers, but flat lintels and stepped corbels bend under gravity and limit how wide an opening can span.",
      "terms": [
        "lintel",
        "pier",
        "bearing wall",
        "corbel arch",
        "entablature"
      ],
      "seeds": [
        "lintel",
        "pier"
      ],
      "termInfo": {
        "bearing wall": {
          "text": "A continuous wall that carries roof and floor loads directly down to the foundation, limiting window openings so the wall stays solid.",
          "links": [
            {
              "href": "wiki:Load-bearing wall"
            }
          ]
        },
        "corbel arch": {
          "text": "A false arch built by stepping horizontal masonry courses inward until they meet at the apex, relying on counterweight rather than wedge compression.",
          "links": [
            {
              "href": "wiki:Corbel arch"
            }
          ]
        },
        "entablature": {
          "text": "The horizontal superstructure—architrave, frieze, and cornice—resting atop classical columns in post-and-lintel temples.",
          "links": [
            {
              "href": "wiki:Entablature"
            }
          ]
        },
        "lintel": {
          "text": "A horizontal block spanning between two vertical supports; stone resists crushing well but cracks on its stretched underside when a lintel grows wide.",
          "links": [
            {
              "href": "wiki:Lintel"
            }
          ]
        },
        "pier": {
          "text": "A broad vertical masonry mass supporting an arch, vault, or heavy beam—distinguished from a slender column by its solid cross-section.",
          "links": [
            {
              "href": "wiki:Pier (architecture)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Post and lintel"
          }
        ]
      }
    },
    {
      "id": "true-arch",
      "name": "Anatomy of the True Arch",
      "color": "blue",
      "fact": "A true arch turns downward weight into compression along a curve of wedge-shaped voussoirs, held on temporary centering until the keystone drops in and locks the ring.",
      "terms": [
        "voussoir",
        "keystone",
        "springing",
        "centering"
      ],
      "seeds": [
        "voussoir",
        "keystone"
      ],
      "termInfo": {
        "centering": {
          "text": "The temporary timber falsework supporting an arch's voussoirs during construction until the keystone is set and the scaffolding can be struck.",
          "links": [
            {
              "href": "wiki:Centring"
            }
          ]
        },
        "keystone": {
          "text": "The central wedge at an arch's crown, placed last to lock all the voussoirs into continuous compression.",
          "links": [
            {
              "href": "wiki:Keystone (architecture)"
            }
          ]
        },
        "springing": {
          "text": "The level where a vertical pier ends and an arch begins to curve outward—the joint where downward load starts pushing sideways.",
          "links": [
            {
              "href": "wiki:Springing"
            }
          ]
        },
        "voussoir": {
          "text": "A wedge-shaped stone or brick forming part of an arch ring, cut wider at its outer edge so gravity jams adjacent blocks tighter together.",
          "links": [
            {
              "href": "wiki:Voussoir"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Arch"
          }
        ]
      }
    },
    {
      "id": "vaults-and-domes",
      "name": "Vaults and Dome Transitions",
      "color": "amber",
      "fact": "Extending an arch turns a line into a roof—from continuous barrel vaults to intersecting groin and rib vaults, and pendentives or squinches that seat a round dome over a square room.",
      "terms": [
        "barrel vault",
        "groin vault",
        "rib vault",
        "pendentive",
        "squinch"
      ],
      "seeds": [
        "barrel vault",
        "groin vault"
      ],
      "termInfo": {
        "barrel vault": {
          "text": "A continuous semicircular masonry ceiling—essentially a deep arch extruded along a room—that demands thick side walls along its entire length.",
          "links": [
            {
              "href": "wiki:Barrel vault"
            }
          ]
        },
        "groin vault": {
          "text": "Two barrel vaults intersecting at right angles, channeling roof weight to four corner piers instead of continuous side walls.",
          "links": [
            {
              "href": "wiki:Groin vault"
            }
          ]
        },
        "pendentive": {
          "text": "A curved spherical-triangular masonry surface rising from four corner piers to form a continuous circular ring for a dome.",
          "links": [
            {
              "href": "wiki:Pendentive"
            }
          ]
        },
        "rib vault": {
          "text": "A vault framed by projecting stone arches (ribs) that carry the thin masonry webbing and concentrate loads onto piers.",
          "links": [
            {
              "href": "wiki:Rib vault"
            }
          ]
        },
        "squinch": {
          "text": "An arch or stepped corbelling built diagonally across each corner of a square bay to convert it into an octagon beneath a dome.",
          "links": [
            {
              "href": "wiki:Squinch"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Vault (architecture)"
          }
        ]
      }
    },
    {
      "id": "thrust-restraint",
      "name": "Catching Outward Thrust",
      "color": "magenta",
      "fact": "Because wedge-shaped arches push sideways as well as down, builders catch that outward kick with thick abutments and buttresses, leap across aisles with flyers weighted by pinnacles, or tie the springing in iron tension.",
      "terms": [
        "buttress",
        "flying buttress",
        "pinnacle",
        "tie rod",
        "abutment"
      ],
      "seeds": [
        "buttress",
        "flying buttress"
      ],
      "termInfo": {
        "abutment": {
          "text": "The massive masonry end-support of an arch or bridge—broadened, as Vitruvius advised for outer piers, to absorb both vertical weight and horizontal wedge thrust.",
          "links": [
            {
              "href": "wiki:Abutment"
            }
          ]
        },
        "buttress": {
          "text": "A masonry mass built against or projecting from a wall to absorb and redirect the lateral push of a vault or arch.",
          "links": [
            {
              "href": "wiki:Buttress"
            }
          ]
        },
        "flying buttress": {
          "text": "An inclined masonry arch (flyer) leaping from a high nave wall across open space to a heavy outer pier, carrying roof thrust outside the building.",
          "links": [
            {
              "href": "wiki:Flying buttress"
            }
          ]
        },
        "pinnacle": {
          "text": "A heavy stone turret atop a Gothic buttress pier whose vertical dead weight steepens the combined thrust line safely into the pier's base—when truly structural, as Ruskin noted at Beauvais, rather than merely decorative.",
          "links": [
            {
              "href": "wiki:Pinnacle"
            }
          ]
        },
        "tie rod": {
          "text": "An iron or timber bar anchored across an arch or vault's springing to hold supports together in tension—acting, in Ruskin's phrase, as a cement that prevents lateral separation rather than external stone mass.",
          "links": [
            {
              "href": "wiki:Tie (engineering)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Buttress"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "relieving-arch",
      "term": "relieving arch",
      "clusters": [
        1,
        0
      ],
      "fact": "Masons often build a hidden arch directly above a flat lintel so the arch intercepts overhead wall weight and routes it onto the jamb piers—a technique Vitruvius already recommended so beams do not sag and can even be replaced without shoring.",
      "info": {
        "text": "A masonry arch embedded above a flat lintel to divert overhead wall weight around the opening.",
        "links": [
          {
            "href": "wiki:Discharging arch"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "lintel"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "pointed-arch",
      "term": "pointed arch",
      "clusters": [
        1,
        2
      ],
      "fact": "Raising an arch into a pointed profile steepens its compression path toward the vertical and lets arches of different spans reach the same crown height—unlocking rectangular Gothic rib vaults.",
      "info": {
        "text": "An arch formed of two intersecting curves whose steeper force line reduces outward thrust and frees vault geometry.",
        "links": [
          {
            "href": "wiki:Pointed arch"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "rib vault"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "lateral-thrust",
      "term": "lateral thrust",
      "clusters": [
        1,
        3
      ],
      "fact": "Because wedge-shaped voussoirs press outward as well as downward at the springing, every true arch generates lateral thrust that will topple its walls unless caught by buttresses, abutments, pinnacles, or tie rods.",
      "info": "The outward horizontal push exerted by an arch or vault on its supports.",
      "relationKind": "dynamic",
      "idealTerms": [
        "springing",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "square-to-circle",
      "prompt": "When builders place a circular dome over a square room, which two elements bridge the four corners to create a supporting ring or octagon?",
      "explanation": "Pendentives curve smoothly as spherical triangles from four corner piers to a circular ring, whereas squinches bridge the corners diagonally to make an octagonal base. Barrel, groin, and rib vaults span rectangular bays rather than transitioning a square plan to a round dome.",
      "targets": [
        "pendentive",
        "squinch"
      ],
      "reasons": {
        "pendentive": "Spherical-triangular masonry surfaces sweeping from four piers up to a circular dome base.",
        "squinch": "Diagonal corner arches or corbels converting a square bay into an octagonal drum seat."
      }
    },
    {
      "id": "temporary-and-tensile",
      "prompt": "Which two elements support or stabilize an arch without adding permanent exterior masonry mass—one removed after the keystone locks, the other anchored across the springing in tension?",
      "explanation": "Centering is the temporary timber scaffolding removed once the keystone locks, and a tie rod is a slender bar resisting outward spread in tension. Buttresses, flying buttresses, pinnacles, and abutments all answer thrust with permanent masonry mass.",
      "targets": [
        "centering",
        "tie rod"
      ],
      "reasons": {
        "centering": "Temporary timber falsework supporting voussoirs only until the keystone is driven home.",
        "tie rod": "An iron or timber tension bar pulling the springing inward instead of bracing it from outside."
      }
    },
    {
      "id": "concentrate-not-continuous",
      "prompt": "Unlike a barrel vault that presses continuously along two thick side walls, which two vaulting systems gather roof loads onto corner piers?",
      "explanation": "Intersecting barrel vaults in a groin vault and projecting stone skeletons in a rib vault both route roof loads to corner piers, freeing side walls for openings; a barrel vault presses continuously along the entire wall length.",
      "targets": [
        "groin vault",
        "rib vault"
      ],
      "reasons": {
        "groin vault": "Two perpendicular barrel vaults whose intersection routes forces to four corner piers.",
        "rib vault": "A skeletal stone-rib framework channeling webbing loads directly onto corner piers."
      }
    },
    {
      "id": "gothic-height-kit",
      "prompt": "Which three elements work together in a high Gothic nave so walls can open into stained glass: one steepening the arch's force line, one framing the ceiling web onto piers, and one leaping across the aisle to catch outward thrust outside?",
      "explanation": "Pointed arches steepen the compression line and equalize crown heights, rib vaults gather vault weight onto skeletal piers, and flying buttresses leap across the aisle to ground the remaining lateral thrust outside—together opening the nave wall to glass.",
      "targets": [
        "pointed arch",
        "rib vault",
        "flying buttress"
      ],
      "reasons": {
        "flying buttress": "An exterior inclined flyer carrying high vault thrust clear of the aisle to an outer pier.",
        "pointed arch": "A steepened profile reducing lateral thrust and letting unequal spans meet one crown height.",
        "rib vault": "An articulated masonry rib frame concentrating vault weight onto piers rather than continuous walls."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-frames-and-shells",
        "reason": "Move from compression masonry to skeleton frames, cantilevers, thin shells, and tensile roofs that liberate the exterior wall."
      },
      {
        "id": "architecture-carving-enclosure",
        "reason": "Compare structural load paths with how architects compose mass, void, walls, and thresholds into rooms."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Stone Under Gravity",
    "summary": "How stone and brick overcome weakness in tension through true arches, vaults, dome transitions, and lateral thrust restraint.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "Stone and fired brick share an unforgiving asymmetry: they carry immense weight when pressed together, yet crack easily when stretched apart. Vitruvius placed *firmitas*—durability grounded in solid foundations and wisely chosen materials—at the head of his architectural triad, and every monumental masonry roof built before iron and steel is a negotiation with stone's weakness in tension.\r\n\r\n## Why flat stone stays narrow\r\n\r\nIn the simplest span, a horizontal **lintel** rests across two vertical **piers** or columns—a post-and-lintel system, crowned in classical temples by an **entablature**. When weight settles onto the middle of a stone lintel, its top edge squeezes while its bottom edge stretches. Because stone fails abruptly in tension, wide rooms filled with flat beams needed forests of interior columns, and thick **bearing walls** could afford only small windows. Even a **corbel arch**, built by stepping horizontal courses inward until they meet, only stacks cantilevered overhangs rather than turning load into pure compression. When Roman builders needed an opening below a heavy wall, Vitruvius advised springing a **relieving arch** of radiating voussoirs above the beam ends so the arch discharges the wall's weight onto the piers and lets a defective timber lintel be replaced without shoring.\r\n\r\n## How the true arch locks weight\r\n\r\nThe **true arch** solves bending by curving wedge-shaped blocks—**voussoirs**—so gravity jams every joint tighter instead of pulling it apart. During construction, masons stack the voussoirs atop temporary wooden **centering**, because the ring cannot hold itself until the central **keystone** drops into the crown and locks the whole curve into compression. Once the falsework is struck, weight flows downward and outward from the crown to the **springing**, where the curve meets its vertical pier.\r\n\r\n:::note.insight\r\nAn arch eliminates bending tension inside the span only by trading vertical weight for sideways push—every curved span tries to kick its supports apart at the springing.\r\n:::\r\n\r\n## From arches to vaults and domes\r\n\r\nExtrude a semicircular arch along a hall and you get a **barrel vault**, a continuous stone tunnel that pushes outward along the full length of its side walls. Intersect two barrel vaults at right angles and the load collects at four corners instead: a **groin vault** lets the wall between piers open up. Medieval masons refined that intersection with the **rib vault**, throwing the primary load into an articulated skeleton of stone ribs and filling lighter webbing between them—a visible honesty of structure that John Ruskin praised in *The Lamp of Truth*. Pairing it with the **pointed arch** steepened the outward force line and allowed ribs of unequal spans to rise to the same crown height. Raising a round dome above a square room posed a different geometric puzzle, solved either by bridging each corner with diagonal arches called **squinches** to form an octagon, or by sweeping curved spherical triangles—**pendentives**—up from four piers to meet the dome's circular base.\r\n\r\n## Catching the outward kick\r\n\r\nNo arch or vault stands alone; its **lateral thrust** must reach the ground inside the masonry. Vitruvius already warned builders to broaden outermost piers and **abutments** so the wedges cannot push them apart, and projecting wall **buttresses** thicken the path down to the earth. To raise high naves flooded with stained glass, Gothic builders moved that counter-mass outside the walls: a **flying buttress** leaps over the side aisle to carry vault thrust to an outer pier, often weighted by a stone **pinnacle** whose vertical mass bends the force line downward—when genuinely structural, as Ruskin noted at Beauvais choir, rather than merely ornamental. Where exterior mass was unwelcome—in Italian arcades or Brunelleschi's dome at Florence—builders anchored an iron **tie rod** or chain directly across the springing, using a sliver of tension (\"as a cement,\" in Ruskin's phrase) to cancel outward spread from within."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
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
      "puzzleId": "architecture-arches-and-vaults",
      "puzzleRevision": "fnv1a32:8de4ad95",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:lintel": {
          "x": 242.17,
          "y": 313.83,
          "pinned": false
        },
        "term:pier": {
          "x": 304.25,
          "y": 264.17,
          "pinned": false
        },
        "term:bearing wall": {
          "x": 194.22,
          "y": 406.9,
          "pinned": false
        },
        "term:corbel arch": {
          "x": 141.79,
          "y": 298.47,
          "pinned": false
        },
        "term:entablature": {
          "x": 223.24,
          "y": 214.07,
          "pinned": false
        },
        "term:voussoir": {
          "x": 432.48,
          "y": 432.02,
          "pinned": false
        },
        "term:keystone": {
          "x": 373.47,
          "y": 510.76,
          "pinned": false
        },
        "term:springing": {
          "x": 533.81,
          "y": 438.7,
          "pinned": false
        },
        "term:centering": {
          "x": 474.06,
          "y": 524.67,
          "pinned": false
        },
        "term:barrel vault": {
          "x": 532.94,
          "y": 213.1,
          "pinned": false
        },
        "term:groin vault": {
          "x": 451.7,
          "y": 124.17,
          "pinned": false
        },
        "term:rib vault": {
          "x": 420.14,
          "y": 230.59,
          "pinned": false
        },
        "term:pendentive": {
          "x": 563.2,
          "y": 99.77,
          "pinned": false
        },
        "term:squinch": {
          "x": 633.19,
          "y": 173.34,
          "pinned": false
        },
        "term:buttress": {
          "x": 747.4,
          "y": 445.95,
          "pinned": false
        },
        "term:flying buttress": {
          "x": 781.97,
          "y": 330.57,
          "pinned": false
        },
        "term:pinnacle": {
          "x": 846.76,
          "y": 432.11,
          "pinned": false
        },
        "term:tie rod": {
          "x": 808.25,
          "y": 519.22,
          "pinned": false
        },
        "term:abutment": {
          "x": 672.9,
          "y": 381.66,
          "pinned": false
        },
        "term:relieving arch": {
          "x": 323,
          "y": 389.91,
          "pinned": false
        },
        "term:pointed arch": {
          "x": 476.23,
          "y": 330.01,
          "pinned": false
        },
        "term:lateral thrust": {
          "x": 640.59,
          "y": 494.42,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2672.93,
        "score": 2672.92559992919
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-17T16:38:18.461Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-arches-and-vaults",
      "puzzleRevision": "fnv1a32:8de4ad95",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 172.52,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 176.16,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 459.84,
          "pinned": false
        },
        "cluster:3": {
          "x": 787.48,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:relieving arch": {
          "x": 381.41,
          "y": 302.23,
          "pinned": false
        },
        "term:pointed arch": {
          "x": 505.87,
          "y": 307.28,
          "pinned": false
        },
        "term:lateral thrust": {
          "x": 653.64,
          "y": 199.04,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "lintel",
          "pier",
          "bearing wall",
          "corbel arch",
          "entablature"
        ],
        "cluster:1": [
          "voussoir",
          "keystone",
          "springing",
          "centering"
        ],
        "cluster:2": [
          "barrel vault",
          "groin vault",
          "rib vault",
          "pendentive",
          "squinch"
        ],
        "cluster:3": [
          "buttress",
          "flying buttress",
          "pinnacle",
          "tie rod",
          "abutment"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "pier",
          "entablature",
          "bearing wall",
          "corbel arch",
          "lintel"
        ],
        "cluster:1": [
          "voussoir",
          "centering",
          "springing",
          "keystone"
        ],
        "cluster:2": [
          "rib vault",
          "groin vault",
          "barrel vault",
          "pendentive",
          "squinch"
        ],
        "cluster:3": [
          "tie rod",
          "pinnacle",
          "flying buttress",
          "buttress",
          "abutment"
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
        "totalLength": 530.8248453049272
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-17T16:38:18.482Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-arches-and-vaults",
      "puzzleRevision": "fnv1a32:8de4ad95",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:lintel": {
          "x": 384.84,
          "y": 199.13
        },
        "term:pier": {
          "x": 164.82,
          "y": 460.16
        },
        "term:bearing wall": {
          "x": 76.3,
          "y": 384.23
        },
        "term:corbel arch": {
          "x": 81.87,
          "y": 250.98
        },
        "term:entablature": {
          "x": 166,
          "y": 154.39
        },
        "term:voussoir": {
          "x": 236.68,
          "y": 22
        },
        "term:keystone": {
          "x": 360.37,
          "y": 22
        },
        "term:springing": {
          "x": 473.21,
          "y": 241.9
        },
        "term:centering": {
          "x": 638.26,
          "y": 22
        },
        "term:barrel vault": {
          "x": 790.28,
          "y": 149.64
        },
        "term:groin vault": {
          "x": 883.91,
          "y": 241.82
        },
        "term:rib vault": {
          "x": 580.07,
          "y": 220.07
        },
        "term:pendentive": {
          "x": 883.28,
          "y": 377.5
        },
        "term:squinch": {
          "x": 787.69,
          "y": 460.22
        },
        "term:buttress": {
          "x": 674.1,
          "y": 496.64
        },
        "term:flying buttress": {
          "x": 602.66,
          "y": 598
        },
        "term:pinnacle": {
          "x": 478.72,
          "y": 598
        },
        "term:tie rod": {
          "x": 375.05,
          "y": 598
        },
        "term:abutment": {
          "x": 302.06,
          "y": 530.84
        },
        "term:relieving arch": {
          "x": 298.28,
          "y": 124.41
        },
        "term:pointed arch": {
          "x": 663.37,
          "y": 136.78
        },
        "term:lateral thrust": {
          "x": 549.09,
          "y": 340.25
        },
        "cluster:0": {
          "x": 259.26,
          "y": 320.57
        },
        "cluster:1": {
          "x": 497.3,
          "y": 88.16
        },
        "cluster:2": {
          "x": 727.78,
          "y": 312.87
        },
        "cluster:3": {
          "x": 436.24,
          "y": 464.94
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-17T16:38:18.502Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-17T16:38:18.434Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
