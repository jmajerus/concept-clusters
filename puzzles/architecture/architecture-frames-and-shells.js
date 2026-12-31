// Generated from content/puzzles/architecture-frames-and-shells.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-frames-and-shells",
  "title": "Frames, Shells, and Tension — How Modern Structures Free the Plan",
  "category": "architecture",
  "subcategories": {
    "architecture": "structure-and-materials"
  },
  "info": {
    "text": "How modern structural skeletons, cantilevers, curved thin shells, and tensile roofs separate load-bearing structure from the building envelope and span wide column-free rooms.",
    "citations": [
      {
        "title": "Manmade Wonders of the World",
        "author": "DK Publishing",
        "publisher": "Dorling Kindersley",
        "year": "2019"
      },
      {
        "title": "The Architecture Lover's Guide to Paris",
        "author": "Ruby Boukabou",
        "publisher": "Pen & Sword Books",
        "year": "2021"
      },
      {
        "title": "Framing (construction) — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Framing_(construction)"
      },
      {
        "title": "Curtain wall (architecture) — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Curtain_wall_(architecture)"
      },
      {
        "title": "Tensile structure — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Tensile_structure"
      },
      {
        "title": "Shell (structure) — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Shell_(structure)"
      },
      {
        "title": "Structures and Architecture: REstructure REmaterialize REthink REuse",
        "author": "Mario Rinke and Marie Frier Hvejsel (eds.)",
        "publisher": "CRC Press / Balkema",
        "year": "2025"
      },
      {
        "title": "Architecture 101: From Frank Gehry to Ziggurats, an Essential Guide to Building Styles and Materials",
        "author": "Nicole Bridge",
        "publisher": "Adams Media",
        "year": "2015"
      },
      {
        "title": "The Seven Lamps of Architecture",
        "author": "John Ruskin",
        "publisher": "Dana Estes & Company"
      }
    ]
  },
  "clusters": [
    {
      "id": "skeleton-frames",
      "name": "Skeleton Frames & Lateral Bracing",
      "color": "teal",
      "fact": "When a rigid skeleton of columns and girders takes vertical weight off the walls, lateral wind and earthquake forces become the decisive structural challenge—met by braced bays, stiff moment joints, shear walls, central cores, or perimeter diagrids.",
      "terms": [
        "skeleton frame",
        "shear wall",
        "moment frame",
        "braced frame",
        "structural core",
        "diagrid"
      ],
      "seeds": [
        "skeleton frame",
        "shear wall"
      ],
      "termInfo": {
        "braced frame": {
          "text": "A frame stiffened against wind and seismic sway by diagonal steel or timber members forming rigid triangles inside bays.",
          "links": [
            {
              "href": "wiki:Braced frame"
            }
          ]
        },
        "diagrid": {
          "text": "A perimeter lattice of intersecting diagonal members carrying both gravity and lateral loads without conventional vertical corner columns.",
          "links": [
            {
              "href": "wiki:Diagrid"
            }
          ]
        },
        "moment frame": {
          "text": "A beam-and-column frame whose rigid joints resist bending, keeping bays open without diagonal braces or solid walls.",
          "links": [
            {
              "href": "wiki:Moment-resisting frame"
            }
          ]
        },
        "shear wall": {
          "text": "A stiff vertical wall plane—usually concrete or braced masonry—that resists horizontal wind or seismic racking across stories.",
          "links": [
            {
              "href": "wiki:Shear wall"
            }
          ]
        },
        "skeleton frame": {
          "text": "A three-dimensional grid of columns and girders carrying floor and roof loads down to the foundation, freeing walls from supporting the building.",
          "links": [
            {
              "href": "wiki:Steel frame"
            }
          ]
        },
        "structural core": {
          "text": "A central vertical shaft housing elevators and stairs whose thick concrete or braced walls anchor a tall building against twisting and sway.",
          "links": [
            {
              "href": "wiki:Core (architecture)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Framing (construction)"
          }
        ]
      }
    },
    {
      "id": "envelope-liberation",
      "name": "Liberating the Envelope & Plan",
      "color": "blue",
      "fact": "Once interior columns carry the floors instead of thick outer masonry, the exterior wall turns into a lightweight weather skin, windows run uninterrupted across facades, and interior rooms arrange freely.",
      "terms": [
        "curtain wall",
        "free plan",
        "pilotis",
        "ribbon window"
      ],
      "seeds": [
        "curtain wall",
        "free plan"
      ],
      "termInfo": {
        "curtain wall": {
          "text": "A non-load-bearing exterior skin hung from the structural frame solely to keep out weather and admit light—first clad in terra-cotta or brick on early steel skyscrapers, later in glass and metal mullions.",
          "links": [
            {
              "href": "wiki:Curtain wall (architecture)"
            }
          ]
        },
        "free plan": {
          "text": "Interior partitions placed wherever program needs them rather than stacked above thick load-bearing walls below.",
          "links": [
            {
              "href": "wiki:\"Five Points of a New Architecture\""
            }
          ]
        },
        "pilotis": {
          "text": "Slender ground-level columns raising a building's main volume clear of the earth so circulation and landscape flow underneath.",
          "links": [
            {
              "href": "wiki:Piloti"
            }
          ]
        },
        "ribbon window": {
          "text": "A continuous horizontal band of glass running unobstructed along a facade because columns are set back inside the floor slab.",
          "links": [
            {
              "href": "wiki:Ribbon window"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Curtain wall (architecture)"
          }
        ]
      }
    },
    {
      "id": "shells-and-tension",
      "name": "Shells, Space Grids & Tensile Roofs",
      "color": "amber",
      "fact": "Long-span roofs escape heavy bending by letting geometry do the work—either stiffening paper-thin curves and three-dimensional lattices, or suspending light canopies from masts and tensioned cables.",
      "terms": [
        "thin shell",
        "tensile membrane",
        "space frame",
        "hyperbolic paraboloid",
        "cable-stayed roof",
        "geodesic dome"
      ],
      "seeds": [
        "thin shell",
        "tensile membrane"
      ],
      "termInfo": {
        "cable-stayed roof": "A wide-span roof hung from inclined steel cables anchored to tall masts, keeping primary support above the enclosure.",
        "geodesic dome": {
          "text": "A spherical lattice of triangulated great-circle struts enclosing maximum volume with minimal surface material.",
          "links": [
            {
              "href": "wiki:Geodesic dome"
            }
          ]
        },
        "hyperbolic paraboloid": {
          "text": "A doubly curved saddle ruled by straight lines—one curvature acting as a compression arch and the perpendicular curvature as a tension catenary—so thin shells resist buckling with almost no bending.",
          "links": [
            {
              "href": "wiki:Paraboloid"
            }
          ]
        },
        "space frame": {
          "text": "A lightweight, three-dimensional lattice of struts and nodes spanning wide halls by sharing loads across many triangulated paths.",
          "links": [
            {
              "href": "wiki:Space frame"
            }
          ]
        },
        "tensile membrane": {
          "text": "A prestretched fabric or foil roof held taut between masts and anchor cables, carrying loads purely in tension.",
          "links": [
            {
              "href": "wiki:Tensile structure"
            }
          ]
        },
        "thin shell": {
          "text": "A curved single-shell (monocoque) roof surface so thin relative to its span that enclosure and structure reunite, carrying loads through in-plane membrane forces rather than heavy bending.",
          "links": [
            {
              "href": "wiki:Shell (structure)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Shell (structure)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "cantilever",
      "term": "cantilever",
      "clusters": [
        0,
        1
      ],
      "fact": "When a floor slab projects past its outer row of columns as a cantilever, the perimeter wall carries no vertical load at all—allowing continuous ribbon windows and non-structural curtain walls to wrap the edge.",
      "info": {
        "text": "A projecting beam or floor slab anchored at one end and unsupported at the outer tip.",
        "links": [
          {
            "href": "wiki:Cantilever"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "ribbon window"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "wind-uplift",
      "term": "wind uplift",
      "clusters": [
        0,
        2
      ],
      "fact": "Tall rigid frames resist wind by bracing against sideways sway and overturning, whereas lightweight tensile canopies and thin shells are so light that wind suction lifting the roof upward can govern their anchorage.",
      "info": {
        "text": "Upward suction exerted by wind flowing over a roof, critical for lightweight long-span canopies.",
        "links": [
          {
            "href": "wiki:Wind engineering"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "tensile membrane"
      ]
    },
    {
      "id": "clear-span",
      "term": "clear span",
      "clusters": [
        1,
        2
      ],
      "fact": "Both the modernist free plan and long-span shells chase uninterrupted interior space—a frame pushes columns into a sparse grid inside rooms, while shells, space frames, and tensile roofs push supports out to the hall's perimeter.",
      "info": "An interior space bridged without intermediate columns or load-bearing partitions.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        "free plan",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "pure-tension-roofs",
      "prompt": "Which two long-span roof systems carry primary loads by hanging or stretching in tension from masts and anchors, rather than relying on curved shell stiffness or triangulated lattices?",
      "explanation": "Both tensile membranes and cable-stayed roofs suspend lightweight enclosures in pure tension from masts and anchors; thin shells, hyperbolic paraboloids, space frames, and geodesic domes rely on curved membrane stiffness or triangulated compression-and-tension lattices.",
      "targets": [
        "tensile membrane",
        "cable-stayed roof"
      ],
      "reasons": {
        "cable-stayed roof": "Hangs the roof deck from inclined tensioned steel cables anchored back to tall masts.",
        "tensile membrane": "Stretches fabric or foil taut in pure tension between masts and perimeter anchors."
      }
    },
    {
      "id": "lateral-stability-no-diagonals",
      "prompt": "Which three lateral-stability strategies resist wind and seismic sway without diagonal struts across bays—one via rigid joints, one via solid wall planes, and one via a central elevator-and-stair shaft?",
      "explanation": "Moment frames rely on rigid beam-column joints, shear walls use solid vertical planes, and structural cores stiffen a central shaft—none of the three relies on diagonal cross-bracing across bays, unlike braced frames and diagrids.",
      "targets": [
        "moment frame",
        "shear wall",
        "structural core"
      ],
      "reasons": {
        "moment frame": "Resists lateral bending through rigid beam-column joints while keeping bays open.",
        "shear wall": "Provides a stiff vertical wall plane that resists horizontal racking across stories.",
        "structural core": "Uses a central shaft of thick walls around stairs and elevators as the tower's primary spine."
      }
    },
    {
      "id": "non-structural-glazing",
      "prompt": "Which two terms name non-load-bearing exterior glazing made possible once columns move inward—one a hung weather skin over a full frame, the other a continuous horizontal band along a slab edge?",
      "explanation": "Curtain walls and ribbon windows both turn the exterior facade into non-load-bearing glazing once columns step back; free plans govern interior partitions, and pilotis are structural ground-level columns.",
      "targets": [
        "curtain wall",
        "ribbon window"
      ],
      "reasons": {
        "curtain wall": "A lightweight exterior glass-and-mullion skin hung from the frame solely to enclose weather and light.",
        "ribbon window": "A continuous horizontal window band running uninterrupted past recessed perimeter columns."
      }
    },
    {
      "id": "erasing-the-corner",
      "prompt": "Which two terms describe structural moves that eliminate traditional perimeter corner columns—one by projecting a floor slab past its last support, the other by wrapping the perimeter in intersecting diagonals?",
      "explanation": "A cantilever projects an unsupported floor edge beyond the outer columns, and a diagrid replaces vertical corner columns with a triangulated perimeter lattice—both freeing corners from traditional vertical post stacking.",
      "targets": [
        "cantilever",
        "diagrid"
      ],
      "reasons": {
        "cantilever": "Extends a slab or beam past its final support with no column beneath the outer corner.",
        "diagrid": "Carries both gravity and wind loads through a triangulated perimeter lattice without vertical corner columns."
      }
    },
    {
      "id": "triangulation-across-scales",
      "prompt": "Which four structural systems achieve stiffness primarily by locking straight members into triangles—across frame bays, tower perimeters, roof grids, and spherical shells?",
      "explanation": "Triangulation keeps shapes rigid without relying on heavy bending joints: braced frames lock vertical bays with diagonals, diagrids wrap whole perimeters in diagonal lattices, space frames span roofs with three-dimensional strut lattices, and geodesic domes triangulate curved shells.",
      "targets": [
        "braced frame",
        "diagrid",
        "space frame",
        "geodesic dome"
      ],
      "reasons": {
        "braced frame": "Inserts diagonal struts into vertical frame bays to form rigid triangles against sway.",
        "diagrid": "Forms a triangulated diagonal perimeter lattice carrying both gravity and lateral loads.",
        "geodesic dome": "Subdivides a sphere into a network of triangulated great-circle struts.",
        "space frame": "Distributes roof loads across a three-dimensional triangulated lattice of struts and nodes."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-arches-and-vaults",
        "reason": "Step back to pre-industrial stone and brick masonry to see how arches, vaults, and buttresses carried weight before steel and reinforced concrete frames."
      },
      {
        "id": "architecture-building-materials",
        "reason": "Explore the material craft underneath these systems—stone, timber, cast concrete, structural steel, and float glass."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Frames, Shells, and Tension",
    "summary": "How skeleton frames, lateral bracing, cantilevers, thin shells, and tensile roofs separate structural support from architectural enclosure.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "For millennia, the exterior wall did two jobs at once: keeping out the weather and holding up the roof. Even while arguing for stone architecture in *The Seven Lamps of Architecture*, John Ruskin foresaw that a new system of architectural laws adapted entirely to metallic construction was close at hand. Once cast iron, structural steel, and reinforced concrete entered building practice, architects split enclosure from support—handing gravity and wind to a concentrated frame and turning the rest of the building loose.\r\n\r\n## Carrying weight and wind on a skeleton\r\n\r\nIn a **skeleton frame**, a three-dimensional grid of columns and girders collects floor loads and sends them down to the foundations. Once buildings climbed past a few stories, however, wind often pushed harder than gravity alone was heavy to resist. Designers stiffen frames against lateral sway in distinct ways: a **braced frame** inserts diagonal struts into wall bays to lock rectangles into rigid triangles; a **moment frame** welds or casts stiff beam-column joints so open bays resist bending without diagonals; a **shear wall** offers a solid vertical plane against sideways racking; and tall towers rely on a **structural core** around elevators and stairs—or wrap the entire perimeter in a **diagrid** of intersecting diagonals that carries both gravity and wind without vertical corner columns.\r\n\r\n## Freeing the facade and the plan\r\n\r\nWhen columns carry the floors, walls no longer have to stack one atop another. On early steel skyscrapers, the suspended **curtain wall** was often terra-cotta or brick hung from the frame; Bauhaus architects and Ludwig Mies van der Rohe later stripped that weather skin down to glass and metal mullions. Le Corbusier turned the same structural shift into a spatial manifesto: slender **pilotis** lift the building clear of the ground, interior partitions arrange into a **free plan** independent of structure below, and floor slabs **cantilever** past perimeter columns—a move Frank Lloyd Wright pushed to dramatic extremes in the reinforced-concrete terraces of Fallingwater. With the perimeter unloaded, elevations can open into a continuous **ribbon window** or disappear behind a fully glazed curtain wall engineered solely for weather, light, and wind pressure.\r\n\r\n:::note.insight\r\nWhen a building's structure pulls back from its skin, the facade stops proving how heavy the roof is and starts negotiating daylight, heat, and view.\r\n:::\r\n\r\n## Spanning without heavy beams\r\n\r\nEven a strong skeleton eventually grows clumsy across stadiums, exhibition halls, and terminals, where deep bending girders consume height and steel. Long-span structures trade raw thickness for **clear span** geometry—and in doing so often reunite the structure and skin that frame architecture pulled apart. A **space frame** networks short struts into a light three-dimensional roof lattice, while a **geodesic dome** triangulates a sphere to enclose huge volume with thin members. Continuous curved **thin shells** work like *monocoque* (\"single shell\") hulls in boat and aircraft engineering, transferring loads directly through their curved enclosure; in a doubly curved **hyperbolic paraboloid** saddle, one curvature acts as a compression arch while the perpendicular curvature acts as a tension catenary, carrying gravity with almost no bending. At the lightest extreme, a **cable-stayed roof** hangs from tall exterior masts, and a **tensile membrane** stretches coated fabric taut in pure tension—where the decisive design problem flips from holding weight up to anchoring the roof against **wind uplift**."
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
      "puzzleId": "architecture-frames-and-shells",
      "puzzleRevision": "fnv1a32:810536d6",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:skeleton frame": {
          "x": 626.42,
          "y": 292.8,
          "pinned": false
        },
        "term:shear wall": {
          "x": 683.34,
          "y": 402.51,
          "pinned": false
        },
        "term:moment frame": {
          "x": 800.62,
          "y": 404.7,
          "pinned": false
        },
        "term:braced frame": {
          "x": 726.27,
          "y": 209.71,
          "pinned": false
        },
        "term:structural core": {
          "x": 557.1,
          "y": 413.68,
          "pinned": false
        },
        "term:diagrid": {
          "x": 737.98,
          "y": 316.91,
          "pinned": false
        },
        "term:curtain wall": {
          "x": 439.34,
          "y": 23,
          "pinned": false
        },
        "term:free plan": {
          "x": 384.27,
          "y": 122.94,
          "pinned": false
        },
        "term:pilotis": {
          "x": 546.76,
          "y": 32.51,
          "pinned": false
        },
        "term:ribbon window": {
          "x": 501.07,
          "y": 133.67,
          "pinned": false
        },
        "term:thin shell": {
          "x": 246.45,
          "y": 263.71,
          "pinned": false
        },
        "term:tensile membrane": {
          "x": 375.55,
          "y": 249.39,
          "pinned": false
        },
        "term:space frame": {
          "x": 170.16,
          "y": 178.8,
          "pinned": false
        },
        "term:hyperbolic paraboloid": {
          "x": 110.12,
          "y": 314.95,
          "pinned": false
        },
        "term:cable-stayed roof": {
          "x": 304.23,
          "y": 383.56,
          "pinned": false
        },
        "term:geodesic dome": {
          "x": 180.02,
          "y": 453.4,
          "pinned": false
        },
        "term:cantilever": {
          "x": 616.02,
          "y": 169.63,
          "pinned": false
        },
        "term:wind uplift": {
          "x": 499.74,
          "y": 297.13,
          "pinned": false
        },
        "term:clear span": {
          "x": 282.53,
          "y": 158.73,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2876.72,
        "score": 2876.721663204339
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-17T16:39:09.747Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-frames-and-shells",
      "puzzleRevision": "fnv1a32:810536d6",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 187.44,
          "y": 202.59,
          "pinned": true
        },
        "cluster:1": {
          "x": 747.5,
          "y": 202.59,
          "pinned": true
        },
        "cluster:2": {
          "x": 489.02,
          "y": 439.59,
          "pinned": true
        }
      },
      "bridges": {
        "term:cantilever": {
          "x": 485.71,
          "y": 193.76,
          "pinned": true
        },
        "term:wind uplift": {
          "x": 431.81,
          "y": 255.07,
          "pinned": true
        },
        "term:clear span": {
          "x": 724.37,
          "y": 401.69,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "skeleton frame",
          "shear wall",
          "moment frame",
          "braced frame",
          "structural core",
          "diagrid"
        ],
        "cluster:1": [
          "curtain wall",
          "free plan",
          "pilotis",
          "ribbon window"
        ],
        "cluster:2": [
          "thin shell",
          "tensile membrane",
          "space frame",
          "hyperbolic paraboloid",
          "cable-stayed roof",
          "geodesic dome"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "shear wall",
          "braced frame",
          "structural core",
          "skeleton frame",
          "moment frame",
          "diagrid"
        ],
        "cluster:1": [
          "pilotis",
          "ribbon window",
          "curtain wall",
          "free plan"
        ],
        "cluster:2": [
          "space frame",
          "tensile membrane",
          "hyperbolic paraboloid",
          "cable-stayed roof",
          "geodesic dome",
          "thin shell"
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
        "totalLength": 822.104365931321
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-29T07:39:30.431Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-frames-and-shells",
      "puzzleRevision": "fnv1a32:810536d6",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:skeleton frame": {
          "x": 374.91,
          "y": 585.78
        },
        "term:shear wall": {
          "x": 248.2,
          "y": 598
        },
        "term:moment frame": {
          "x": 133.88,
          "y": 559.24
        },
        "term:braced frame": {
          "x": 79.41,
          "y": 443.85
        },
        "term:structural core": {
          "x": 97.21,
          "y": 307.93
        },
        "term:diagrid": {
          "x": 203.28,
          "y": 248.86
        },
        "term:curtain wall": {
          "x": 313.78,
          "y": 22
        },
        "term:free plan": {
          "x": 631.21,
          "y": 183.69
        },
        "term:pilotis": {
          "x": 643.45,
          "y": 22
        },
        "term:ribbon window": {
          "x": 317.31,
          "y": 164.37
        },
        "term:thin shell": {
          "x": 821.78,
          "y": 254.11
        },
        "term:tensile membrane": {
          "x": 471.05,
          "y": 365.34
        },
        "term:space frame": {
          "x": 876.78,
          "y": 358.69
        },
        "term:hyperbolic paraboloid": {
          "x": 873.85,
          "y": 511.47
        },
        "term:cable-stayed roof": {
          "x": 727,
          "y": 598
        },
        "term:geodesic dome": {
          "x": 583.51,
          "y": 569.81
        },
        "term:cantilever": {
          "x": 411.32,
          "y": 245.67
        },
        "term:wind uplift": {
          "x": 475.26,
          "y": 502.25
        },
        "term:clear span": {
          "x": 543.59,
          "y": 253.21
        },
        "cluster:0": {
          "x": 270.68,
          "y": 413.58
        },
        "cluster:1": {
          "x": 487.03,
          "y": 84.52
        },
        "cluster:2": {
          "x": 682.1,
          "y": 388.32
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-17T16:39:09.795Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-17T16:39:09.730Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
