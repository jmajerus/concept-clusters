// Generated from content/puzzles/architecture-proportion-and-orders.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-proportion-and-orders",
  "title": "Measured Form — Proportion Systems, Classical Orders, and Optical Refinement",
  "category": "architecture",
  "subcategories": {
    "architecture": "form-and-space"
  },
  "info": {
    "text": "How architects govern visual harmony, elevation readability, and scale — from mathematical proportion systems and classical orders to optical corrections and façade hierarchy.",
    "citations": [
      {
        "title": "The Ten Books on Architecture",
        "author": "Vitruvius Pollio",
        "publisher": "Harvard University Press / Dover Publications (trans. Morris Hicky Morgan)",
        "year": "1914",
        "pages": "Book I Ch. II; Book III Ch. I, III–V"
      },
      {
        "title": "The Seven Lamps of Architecture",
        "author": "John Ruskin",
        "publisher": "Dana Estes & Company (orig. 1849)",
        "year": "1849",
        "pages": "Ch. III, The Lamp of Power"
      },
      {
        "title": "Architecture 101: From Frank Gehry to Ziggurats, an Essential Guide to Building Styles and Materials",
        "author": "Nicole Bridge",
        "publisher": "Adams Media",
        "year": "2015",
        "pages": "chaps. Classical Greece, Andrea Palladio, Louis Henry Sullivan"
      },
      {
        "title": "Proportion (architecture)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Proportion_(architecture)"
      },
      {
        "title": "Classical order",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Classical_order"
      },
      {
        "title": "Parthenon",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Parthenon"
      },
      {
        "title": "Façade",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Fa%C3%A7ade"
      }
    ]
  },
  "clusters": [
    {
      "id": "proportional-systems",
      "name": "Proportional Systems & Measure",
      "color": "teal",
      "fact": "Architects bind rooms and elevations together by deriving dimensions from a shared unit or geometric rule — a column module, whole-number harmonic ratios, the golden ratio, regulating diagonals, or a human-scaled grid.",
      "terms": [
        "module",
        "golden ratio",
        "harmonic ratio",
        "regulating lines",
        "Modulor"
      ],
      "seeds": [
        "module",
        "golden ratio"
      ],
      "termInfo": {
        "Modulor": {
          "text": "Le Corbusier's anthropometric proportion scale uniting human stature with the Fibonacci sequence and golden ratio to dimension modern buildings and furniture.",
          "links": [
            {
              "href": "wiki:Modulor"
            }
          ]
        },
        "golden ratio": {
          "text": "The irrational ratio (approximately 1.618:1) in which the whole relates to the larger part as the larger relates to the smaller, invoked across classical and modern proportion theories.",
          "links": [
            {
              "href": "wiki:Golden ratio"
            }
          ]
        },
        "harmonic ratio": "Whole-number musical intervals (such as 1:2, 2:3, and 3:4) applied by Renaissance theorists like Alberti and Palladio to room dimensions so visual space echoes musical consonance.",
        "module": "A base unit taken from a building's own fabric — in Vitruvius, a column's radius or diameter — multiplied or subdivided to proportion every other member.",
        "regulating lines": "Geometric diagonals drawn across an elevation to align openings, bays, and wall masses into similar proportional rectangles, championed by Le Corbusier."
      },
      "info": {
        "text": "Geometric and numerical systems that govern how parts of a building relate to one another and to the whole.",
        "links": [
          {
            "href": "wiki:Proportion (architecture)"
          }
        ]
      }
    },
    {
      "id": "classical-orders",
      "name": "The Classical Orders",
      "color": "blue",
      "fact": "The Doric, Ionic, and Corinthian orders pair prescribed shaft-to-height proportions with signature capitals and frieze details such as spiral volutes, grooved triglyphs, and carved metopes.",
      "terms": [
        "Doric order",
        "Ionic order",
        "Corinthian order",
        "volute",
        "triglyph",
        "metope"
      ],
      "seeds": [
        "Doric order",
        "Ionic order"
      ],
      "termInfo": {
        "Corinthian order": {
          "text": "The tallest and most ornate Greek-Roman order, distinguished by a bell-shaped capital carved with tiered acanthus leaves.",
          "links": [
            {
              "href": "wiki:Corinthian order"
            }
          ]
        },
        "Doric order": {
          "text": "The stockiest classical order, marked by baseless fluted shafts, plain cushion-like echinus capitals, and a frieze alternating triglyphs and metopes.",
          "links": [
            {
              "href": "wiki:Doric order"
            }
          ]
        },
        "Ionic order": {
          "text": "A slenderer classical order standing on molded bases and crowned by twin spiral volutes, mediating between Doric gravity and Corinthian delicacy.",
          "links": [
            {
              "href": "wiki:Ionic order"
            }
          ]
        },
        "metope": {
          "text": "The square recessed panel alternating with triglyphs along a Doric frieze, left plain or carved in relief sculpture.",
          "links": [
            {
              "href": "wiki:Metope"
            }
          ]
        },
        "triglyph": {
          "text": "A vertically three-channeled stone tablet repeating along a Doric frieze, traditionally recalling the ends of timber roof beams.",
          "links": [
            {
              "href": "wiki:Triglyph"
            }
          ]
        },
        "volute": {
          "text": "The coiled spiral scroll forming the defining twin curls of an Ionic capital.",
          "links": [
            {
              "href": "wiki:Volute"
            }
          ]
        }
      },
      "info": {
        "text": "Codified Greek and Roman column-and-entablature systems matching structural proportions to recognizable decorative grammar.",
        "links": [
          {
            "href": "wiki:Classical order"
          }
        ]
      }
    },
    {
      "id": "optical-refinements",
      "name": "Optical Refinements & Visual Corrections",
      "color": "amber",
      "fact": "Because bright sky and long horizontal sightlines make strictly straight stone geometry look warped, classical builders subtly swelled shafts, domed temple platforms, narrowed corner bays, and tilted outer columns inward.",
      "terms": [
        "entasis",
        "stylobate curvature",
        "corner contraction",
        "inward inclination"
      ],
      "seeds": [
        "entasis",
        "stylobate curvature"
      ],
      "termInfo": {
        "corner contraction": "Narrowing the bay spacing next to a Doric temple's corners to resolve the frieze triglyph offset and visually anchor the outer silhouette.",
        "entasis": {
          "text": "A subtle convex swelling along a column shaft's middle profile so it reads as straight and taut rather than pinched inward against bright light.",
          "links": [
            {
              "href": "wiki:Entasis"
            }
          ]
        },
        "inward inclination": "Tilting perimeter columns slightly toward the interior cella — about six centimeters on the Parthenon — so tall vertical shafts do not appear to splay outward.",
        "stylobate curvature": {
          "text": "A slight upward doming of a temple's stepped platform (Vitruvius's scamilli impares) so a long horizontal base does not appear to sag in the middle.",
          "links": [
            {
              "href": "wiki:Stylobate"
            }
          ]
        }
      },
      "info": {
        "text": "Deliberate geometric deviations built into classical temples to counteract optical illusions so lines appear straight, level, and taut to the human eye.",
        "links": [
          {
            "href": "wiki:Parthenon"
          }
        ]
      }
    },
    {
      "id": "facade-composition",
      "name": "Façade Articulation & Elevation Hierarchy",
      "color": "magenta",
      "fact": "Elevation hierarchy orders a building face from ground to roof: bold rustication anchors the base, stringcourses divide stories, fenestration paces openings, a taller piano nobile signals the main floor, and tripartite elevations adapt column logic to tall façades.",
      "terms": [
        "rustication",
        "fenestration",
        "piano nobile",
        "stringcourse",
        "tripartite elevation"
      ],
      "seeds": [
        "rustication",
        "fenestration"
      ],
      "termInfo": {
        "fenestration": {
          "text": "The deliberate arrangement, proportioning, and rhythm of windows and glazed openings across a building's exterior face.",
          "links": [
            {
              "href": "wiki:Window"
            }
          ]
        },
        "piano nobile": {
          "text": "The principal main story of a classical or Renaissance palazzo, raised above a rusticated ground floor and marked by taller ceilings and grander windows.",
          "links": [
            {
              "href": "wiki:Piano nobile"
            }
          ]
        },
        "rustication": {
          "text": "Heavily textured, deeply jointed stone masonry typically placed on the ground story to express grounded weight and strength, as on Florence's Palazzo Pitti.",
          "links": [
            {
              "href": "wiki:Rustication (architecture)"
            }
          ]
        },
        "stringcourse": {
          "text": "A continuous horizontal projecting band of stone or masonry running across a façade to mark floor levels and unify adjacent bays.",
          "links": [
            {
              "href": "wiki:Belt course"
            }
          ]
        },
        "tripartite elevation": "Dividing a tall façade into distinct base, shaft, and capital zones — famously used by Louis Sullivan on the Wainwright Building — so vertical height reads with clear beginning, middle, and crown."
      },
      "info": {
        "text": "Compositional devices that organize an exterior wall into legible stories, visual weight, and rhythmic openings.",
        "links": [
          {
            "href": "wiki:Façade"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "intercolumniation",
      "term": "intercolumniation",
      "clusters": [
        0,
        1
      ],
      "fact": "Intercolumniation measures the clear gap between adjacent columns in multiples of a shaft's base module (from tight pycnostyle to balanced eustyle), translating proportional rules directly into the spacing and shaft thickness of each classical order.",
      "info": {
        "text": "The proportional spacing between columns in a colonnade, calibrated in column-diameter modules (Vitruvius, Book III Ch. III).",
        "links": [
          {
            "href": "wiki:Intercolumniation"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "fluting",
      "term": "fluting",
      "clusters": [
        1,
        2
      ],
      "fact": "Fluting belongs to the canonical grammar of the classical orders — sharp arrises on Doric shafts, flat fillets on Ionic and Corinthian — while working optically with grazing sunlight and shadow to sharpen verticality and keep cylindrical shafts from reading flat.",
      "info": {
        "text": "Shallow vertical concave channels carved down a column shaft, identifying order character while sharpening light-and-shadow modeling.",
        "links": [
          {
            "href": "wiki:Fluting (architecture)"
          }
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "pilaster",
      "term": "pilaster",
      "clusters": [
        1,
        3
      ],
      "fact": "A pilaster adapts the classical column's base, shaft, and capital into a shallow flat projection engaged to a wall, carrying temple-order grammar onto Renaissance and neoclassical façades to divide bays and articulate elevation hierarchy.",
      "info": {
        "text": "A flattened rectangular column-like projection attached to a wall, importing classical order articulation onto flat masonry façades.",
        "links": [
          {
            "href": "wiki:Pilaster"
          }
        ]
      },
      "relationKind": "continuity",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "capital-and-frieze-details",
      "prompt": "Which three terms name specific carved architectural details of a classical capital or frieze rather than a whole order or column shaft?",
      "explanation": "Volute (the Ionic capital scroll), triglyph (the grooved Doric frieze tablet), and metope (the panel between triglyphs) are specific carved details of a capital or frieze. Doric, Ionic, and Corinthian name whole classical orders, fluting runs down the shaft rather than the capital or frieze, and a pilaster is an entire flattened column assembly engaged to a wall.",
      "targets": [
        "volute",
        "triglyph",
        "metope"
      ],
      "reasons": {
        "metope": "The square recessed panel alternating with triglyphs in a Doric frieze.",
        "triglyph": "The vertically grooved stone tablet repeating across a Doric frieze.",
        "volute": "The twin spiral scroll defining an Ionic capital."
      }
    },
    {
      "id": "modernist-proportion-tools",
      "prompt": "Which two proportional systems were formulated in twentieth-century modernist architectural theory rather than classical or Renaissance treatises?",
      "explanation": "Le Corbusier developed both regulating lines (geometric diagonals aligning façade elements in Vers une architecture) and the Modulor (an anthropometric Fibonacci-based scale) in the twentieth century. Module comes from Vitruvius, harmonic ratios were systematized by Alberti and Palladio in the Renaissance, and the golden ratio dates to classical geometry.",
      "targets": [
        "Modulor",
        "regulating lines"
      ],
      "reasons": {
        "Modulor": "Le Corbusier's mid-twentieth-century anthropometric scale combining human stature with the golden ratio.",
        "regulating lines": "Le Corbusier's twentieth-century graphic method of using elevation diagonals to lock openings into similar rectangles."
      }
    },
    {
      "id": "column-shaft-optics",
      "prompt": "Which three terms directly modify the profile, tilt, or surface channels of a column shaft itself to improve how it reads to the eye?",
      "explanation": "Entasis swells the shaft's profile, inward inclination tilts the shaft toward the cella, and fluting carves vertical light-catching channels along the shaft's cylinder. Stylobate curvature modifies the stepped base platform rather than the shaft, while corner contraction and intercolumniation govern spacing between shafts.",
      "targets": [
        "entasis",
        "inward inclination",
        "fluting"
      ],
      "reasons": {
        "entasis": "Adds a subtle convex swelling along the middle of the shaft so it does not look pinched.",
        "fluting": "Carves vertical concave channels whose shadow ribs prevent a cylindrical shaft from reading flat.",
        "inward inclination": "Tilts outer shafts slightly inward so they do not appear to splay outward against bright sky."
      }
    },
    {
      "id": "doric-system-specifics",
      "prompt": "Which four terms belong specifically to the Doric order — naming the order itself, its alternating frieze elements, or the corner-bay spacing adjustment required by its frieze geometry?",
      "explanation": "The Doric order pairs its distinctive frieze of alternating triglyphs and metopes with corner contraction — narrowing the outermost column bays to solve the Doric corner triglyph conflict. Ionic and Corinthian orders have continuous friezes without triglyphs, and entasis, stylobate curvature, inward inclination, fluting, and intercolumniation apply across multiple classical orders.",
      "targets": [
        "Doric order",
        "triglyph",
        "metope",
        "corner contraction"
      ],
      "reasons": {
        "Doric order": "The stockiest classical order whose frieze geometry creates the corner triglyph problem.",
        "corner contraction": "Tightens the outermost Doric bays so a triglyph can still land at the temple corner.",
        "metope": "The square panel alternating with triglyphs exclusively in a Doric frieze.",
        "triglyph": "The three-channeled tablet repeating along a Doric frieze above columns and bays."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-moving-through-light",
        "reason": "See how proportional bays and domes pair with circulation paths and overhead light in everyday movement through buildings."
      },
      {
        "id": "architecture-daylight-and-shadow",
        "reason": "Explore how daylighting devices, solar screens, and shadow geometry animate the articulated surfaces and openings introduced here."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "How proportion systems, the classical orders, optical refinements, and façade hierarchy make buildings visually coherent from ancient temples to early skyscrapers.",
    "content": {
      "mediaType": "text/markdown",
      "text": "A building rarely looks balanced by accident. Long before modern structural steel or glass curtain walls, architects worked out systematic ways to relate the width of a doorway to the height of a column, the height of a story to the span of a street front, and the raw geometry of stone to the quirks of human vision.\r\n\r\n## Proportion as Shared Measure\r\n\r\nIn *The Ten Books on Architecture* (Book I, Ch. II; Book III, Ch. I), Vitruvius defined architectural symmetry not as simple mirror-image reflection, but as commensurability: a precise correspondence among parts governed by a single standard unit called a **module** — often the radius or lower diameter of a column. Once chosen, the module generates column height, entablature depth, and **intercolumniation** (the spacing between columns, graded from tight *pycnostyle* to balanced *eustyle*).\r\n\r\n::: {.note .definition}\r\n**Symmetria and Module** — In classical theory, symmetry means that every member shares a common mathematical divisor. Renaissance theorists such as Leon Battista Alberti and Andrea Palladio extended this logic through **harmonic ratios** borrowed from musical intervals (1:2, 2:3, 3:4), while twentieth-century modernism reinvented it through Le Corbusier's **regulating lines** and anthropometric **Modulor** scale, alongside enduring appeals to the **golden ratio**.\r\n:::\r\n\r\n## The Classical Orders as Proportion and Grammar\r\n\r\nThe Greek and Roman **classical orders** turned proportional measure into a legible visual vocabulary. The **Doric order** carried sturdy, baseless shafts beneath a frieze alternating vertically grooved **triglyphs** and square **metopes**; the **Ionic order** rose more slenderly from molded bases to twin spiral **volutes**; and the **Corinthian order** crowned tall shafts with tiered acanthus capitals. Vitruvius (Book I, Ch. II) matched each order to civic or sacred character, from austere temples of Minerva and Mars to delicate shrines of Flora.\r\n\r\n## Bending Geometry for the Eye\r\n\r\nStrict mathematical straightness often deceives human perception. Standing against a bright Mediterranean sky, a long flat stone platform looks slightly hollowed in the middle, and a straight cylindrical shaft looks pinched at its waist. Classical builders answered these illusions with deliberate **optical refinements** (Vitruvius, Book III, Ch. III–V): **entasis** adds a faint convex swell to the shaft; **stylobate curvature** domes the stepped temple base upward; **inward inclination** tilts perimeter columns slightly toward the cella so they do not appear to splay outward; and **corner contraction** tightens the outer bays to visually anchor the temple's silhouette. Vertical **fluting** bridges order grammar and optics at once, carving concave channels whose light-and-shadow ribs keep round columns reading crisply from afar.\r\n\r\n::: {.note .insight}\r\nArchitectural proportion is never purely abstract geometry on paper: it lives in the negotiation between mathematical ratios, the structural character of the orders, and how the human eye actually reads stone in open daylight.\r\n:::\r\n\r\n## Reading the Façade\r\n\r\nWhen Renaissance palazzi and nineteenth-century commercial buildings moved away from freestanding temples to flat urban walls, architects carried classical discipline onto the exterior elevation. Flattened wall-engaged **pilasters** imported the orders' bay rhythm onto load-bearing masonry, while **rustication** — deeply jointed, bold stone blocks praised by John Ruskin in *The Lamp of Power* on Florence's Palazzo Pitti — anchored the ground story. Above it, continuous horizontal **stringcourses** marked floor divisions, disciplined **fenestration** paced window openings, and a taller **piano nobile** announced the principal reception floor. Even when steel frames launched tall office buildings in the 1890s, Louis Sullivan adapted the classical column's three-part logic into the **tripartite elevation** — base, shaft, and capital — so skyscrapers like the Wainwright Building read immediately from street to cornice."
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
      "puzzleId": "architecture-proportion-and-orders",
      "puzzleRevision": "fnv1a32:03ec2321",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:module": {
          "x": 523.87,
          "y": 169.66,
          "pinned": false
        },
        "term:golden ratio": {
          "x": 419.19,
          "y": 167.67,
          "pinned": false
        },
        "term:harmonic ratio": {
          "x": 494.72,
          "y": 61.99,
          "pinned": false
        },
        "term:regulating lines": {
          "x": 627.27,
          "y": 114.29,
          "pinned": false
        },
        "term:Modulor": {
          "x": 380.69,
          "y": 66.93,
          "pinned": false
        },
        "term:Doric order": {
          "x": 481.76,
          "y": 421.79,
          "pinned": false
        },
        "term:Ionic order": {
          "x": 465.47,
          "y": 537.95,
          "pinned": false
        },
        "term:Corinthian order": {
          "x": 591.88,
          "y": 496.45,
          "pinned": false
        },
        "term:volute": {
          "x": 399.49,
          "y": 362.26,
          "pinned": false
        },
        "term:triglyph": {
          "x": 357.66,
          "y": 534.98,
          "pinned": false
        },
        "term:metope": {
          "x": 383.28,
          "y": 446.51,
          "pinned": false
        },
        "term:entasis": {
          "x": 667.03,
          "y": 393.3,
          "pinned": false
        },
        "term:stylobate curvature": {
          "x": 750.84,
          "y": 492.53,
          "pinned": false
        },
        "term:corner contraction": {
          "x": 649.93,
          "y": 267.73,
          "pinned": false
        },
        "term:inward inclination": {
          "x": 796.84,
          "y": 334.55,
          "pinned": false
        },
        "term:rustication": {
          "x": 172.56,
          "y": 394.72,
          "pinned": true
        },
        "term:fenestration": {
          "x": 216.1,
          "y": 510.15,
          "pinned": false
        },
        "term:piano nobile": {
          "x": 102.74,
          "y": 460.9,
          "pinned": false
        },
        "term:stringcourse": {
          "x": 92.44,
          "y": 337.74,
          "pinned": false
        },
        "term:tripartite elevation": {
          "x": 209.05,
          "y": 245.32,
          "pinned": false
        },
        "term:intercolumniation": {
          "x": 492.74,
          "y": 286.02,
          "pinned": false
        },
        "term:fluting": {
          "x": 576.4,
          "y": 377.01,
          "pinned": false
        },
        "term:pilaster": {
          "x": 311.35,
          "y": 388.99,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3243.07,
        "score": 3243.0737948797378
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:30:39.348Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-proportion-and-orders",
      "puzzleRevision": "fnv1a32:03ec2321",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 781.49,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 178.51,
          "pinned": false
        },
        "cluster:2": {
          "x": 178.51,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 480,
          "y": 457.49,
          "pinned": false
        }
      },
      "bridges": {
        "term:intercolumniation": {
          "x": 704.29,
          "y": 174.71,
          "pinned": false
        },
        "term:fluting": {
          "x": 349.15,
          "y": 296.3,
          "pinned": false
        },
        "term:pilaster": {
          "x": 599.03,
          "y": 318,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "module",
          "golden ratio",
          "harmonic ratio",
          "regulating lines",
          "Modulor"
        ],
        "cluster:1": [
          "Doric order",
          "Ionic order",
          "Corinthian order",
          "volute",
          "triglyph",
          "metope"
        ],
        "cluster:2": [
          "entasis",
          "stylobate curvature",
          "corner contraction",
          "inward inclination"
        ],
        "cluster:3": [
          "rustication",
          "fenestration",
          "piano nobile",
          "stringcourse",
          "tripartite elevation"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "module",
          "golden ratio",
          "regulating lines",
          "harmonic ratio",
          "Modulor"
        ],
        "cluster:1": [
          "metope",
          "Ionic order",
          "Corinthian order",
          "Doric order",
          "triglyph",
          "volute"
        ],
        "cluster:2": [
          "corner contraction",
          "stylobate curvature",
          "inward inclination",
          "entasis"
        ],
        "cluster:3": [
          "rustication",
          "piano nobile",
          "tripartite elevation",
          "fenestration",
          "stringcourse"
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
        "totalLength": 350.24940349314755
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:31:39.539Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-proportion-and-orders",
      "puzzleRevision": "fnv1a32:03ec2321",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:module": {
          "x": 317.7,
          "y": 128.47
        },
        "term:golden ratio": {
          "x": 319.46,
          "y": 22
        },
        "term:harmonic ratio": {
          "x": 445.11,
          "y": 22
        },
        "term:regulating lines": {
          "x": 618.13,
          "y": 23
        },
        "term:Modulor": {
          "x": 682.57,
          "y": 109.02
        },
        "term:Doric order": {
          "x": 653.01,
          "y": 515.12
        },
        "term:Ionic order": {
          "x": 709.14,
          "y": 598
        },
        "term:Corinthian order": {
          "x": 554.29,
          "y": 598
        },
        "term:volute": {
          "x": 437.87,
          "y": 598
        },
        "term:triglyph": {
          "x": 321.96,
          "y": 598
        },
        "term:metope": {
          "x": 227.64,
          "y": 598
        },
        "term:entasis": {
          "x": 156.12,
          "y": 519.36
        },
        "term:stylobate curvature": {
          "x": 79.85,
          "y": 433.45
        },
        "term:corner contraction": {
          "x": 76.7,
          "y": 195.72
        },
        "term:inward inclination": {
          "x": 172.72,
          "y": 111.69
        },
        "term:rustication": {
          "x": 800.76,
          "y": 74.5
        },
        "term:fenestration": {
          "x": 889.11,
          "y": 144.76
        },
        "term:piano nobile": {
          "x": 902.2,
          "y": 254.68
        },
        "term:stringcourse": {
          "x": 902.2,
          "y": 398.42
        },
        "term:tripartite elevation": {
          "x": 844.43,
          "y": 498.25
        },
        "term:intercolumniation": {
          "x": 488.37,
          "y": 364.23
        },
        "term:fluting": {
          "x": 323.19,
          "y": 392.21
        },
        "term:pilaster": {
          "x": 641.38,
          "y": 408.97
        },
        "cluster:0": {
          "x": 502.23,
          "y": 171.21
        },
        "cluster:1": {
          "x": 404.11,
          "y": 484.89
        },
        "cluster:2": {
          "x": 217.27,
          "y": 310.69
        },
        "cluster:3": {
          "x": 714.95,
          "y": 308.68
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:31:26.463Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-27T09:31:42.255Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
