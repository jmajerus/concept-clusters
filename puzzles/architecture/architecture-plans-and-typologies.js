// Generated from content/puzzles/architecture-plans-and-typologies.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-plans-and-typologies",
  "title": "Organizing Space — Building Plans, Spatial Typologies, and Urban Edges",
  "category": "architecture",
  "subcategories": {
    "architecture": "form-and-space"
  },
  "info": {
    "text": "How architects organize entire buildings and stitch them into cities — from canonical plan typologies and programmatic diagrams to orthographic drawings and civic urban edges.",
    "citations": [
      {
        "title": "The Ten Books on Architecture",
        "author": "Vitruvius Pollio",
        "publisher": "Harvard University Press / Dover Publications (trans. Morris Hicky Morgan)",
        "year": "1914",
        "pages": "Book I Ch. II §2; Book III Ch. II; Book V"
      },
      {
        "title": "Architecture 101: From Frank Gehry to Ziggurats, an Essential Guide to Building Styles and Materials",
        "author": "Nicole Bridge",
        "publisher": "Adams Media",
        "year": "2015",
        "pages": "chaps. Ancient Egypt, Ancient Rome, Byzantine Churches, Romanesque, Andrea Palladio, Aldo Rossi"
      },
      {
        "title": "Light in Architecture: Tectonic Relations Between Light and Shadows",
        "author": "Tatjana Capuder Vidmar",
        "publisher": "transcript Verlag",
        "year": "2026",
        "pages": "pp. 46–49, 67–71"
      },
      {
        "title": "Typology (urban planning and architecture)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Typology_(urban_planning_and_architecture)"
      },
      {
        "title": "Architectural drawing",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Architectural_drawing"
      },
      {
        "title": "Urban morphology",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Urban_morphology"
      },
      {
        "title": "Design brief",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Design_brief"
      }
    ]
  },
  "clusters": [
    {
      "id": "plan-typologies",
      "name": "Canonical Spatial Typologies",
      "color": "teal",
      "fact": "Recurring spatial types answer enduring social needs: longitudinal basilicas channel processions, rotundas and Greek-cross plans gather crowds under a center, hypostyle halls order vast column forests, pavilions open to landscapes, and amphitheaters focus tiered sightlines.",
      "terms": [
        "basilica",
        "rotunda",
        "hypostyle hall",
        "Greek-cross plan",
        "pavilion",
        "amphitheater"
      ],
      "seeds": [
        "basilica",
        "rotunda"
      ],
      "termInfo": {
        "Greek-cross plan": {
          "text": "A centralized church plan with four arms of equal length radiating from a domed central crossing, characteristic of Byzantine architecture.",
          "links": [
            {
              "href": "wiki:Byzantine architecture"
            }
          ]
        },
        "amphitheater": {
          "text": "A curved, tiered seating enclosure focused on a central performance or gathering arena, from Roman monuments to Studio Aalto's hillside court.",
          "links": [
            {
              "href": "wiki:Amphitheatre"
            }
          ]
        },
        "basilica": {
          "text": "A longitudinal hall with a tall central nave flanked by lower side aisles and ending in a semicircular apse, adapted from Roman civic courts to churches.",
          "links": [
            {
              "href": "wiki:Basilica"
            }
          ]
        },
        "hypostyle hall": {
          "text": "A vast roofed hall whose ceiling rests on a dense regular grid of closely spaced columns, as in ancient Egyptian temple complexes like Karnak.",
          "links": [
            {
              "href": "wiki:Hypostyle"
            }
          ]
        },
        "pavilion": {
          "text": "A freestanding, lightly enclosed or open-sided building set in a garden or landscape, contrasting with dense urban fabric.",
          "links": [
            {
              "href": "wiki:Pavilion"
            }
          ]
        },
        "rotunda": {
          "text": "A circular or polygonal centralized hall, typically crowned by a dome, organizing space symmetrically around a single vertical center.",
          "links": [
            {
              "href": "wiki:Rotunda"
            }
          ]
        }
      },
      "info": {
        "text": "Canonical whole-building and hall spatial patterns recurring across cultures and centuries to organize collective use.",
        "links": [
          {
            "href": "wiki:Typology (urban planning and architecture)"
          }
        ]
      }
    },
    {
      "id": "program-and-organization",
      "name": "Program, Diagram & Spatial Hierarchy",
      "color": "blue",
      "fact": "Before walls are detailed, architects turn a functional program into a governing parti, carve regular rooms out of thickened poché, and separate primary served spaces from utilitarian servant spaces.",
      "terms": [
        "program",
        "parti",
        "poché",
        "served space",
        "servant space"
      ],
      "seeds": [
        "program",
        "parti"
      ],
      "termInfo": {
        "parti": "The overarching conceptual diagram that distills a complex building's spatial arrangement into one clear, governing organizing idea.",
        "poché": "Solid blackened wall mass drawn on a floor plan, thickened and sculpted to carve geometrically crisp primary rooms while absorbing structure and irregular edges.",
        "program": {
          "text": "The functional brief specifying the rooms, activities, areas, and adjacencies a building must accommodate.",
          "links": [
            {
              "href": "wiki:Design brief"
            }
          ]
        },
        "servant space": "Louis Kahn's term for support zones — stairs, mechanical shafts, ducts, storage, and service rooms — grouped cleanly apart from primary halls.",
        "served space": "Louis Kahn's term for primary occupiable rooms — galleries, reading halls, classrooms, and sanctuaries — where a building's main activities unfold."
      },
      "info": {
        "text": "Conceptual tools architects use to translate human needs and functional briefs into coherent spatial hierarchy.",
        "links": [
          {
            "href": "wiki:Design brief"
          }
        ]
      }
    },
    {
      "id": "orthographic-drawings",
      "name": "Orthographic Drawings & Projection",
      "color": "amber",
      "fact": "Architects communicate three-dimensional buildings through coordinated orthographic cuts and views: floor plans map room layout, sections slice vertically through heights and light, elevations show true-scale faces, and site plans anchor the building to ground and street.",
      "terms": [
        "floor plan",
        "section",
        "elevation",
        "site plan"
      ],
      "seeds": [
        "floor plan",
        "section"
      ],
      "termInfo": {
        "elevation": {
          "text": "A flat, orthographic head-on drawing of a building's exterior or interior face, drawn to true scale without perspective convergence.",
          "links": [
            {
              "href": "wiki:Multiview orthographic projection"
            }
          ]
        },
        "floor plan": {
          "text": "A horizontal orthographic cut sliced roughly one meter above the floor and viewed straight down to show room layout, wall thickness, and doors.",
          "links": [
            {
              "href": "wiki:Floor plan"
            }
          ]
        },
        "section": "A vertical orthographic cut slicing through a building to reveal ceiling heights, roof profiles, stairs, and how daylight enters rooms.",
        "site plan": {
          "text": "A top-down drawing situating a building's footprint within its lot boundaries, topography, solar orientation, planting, and adjacent streets.",
          "links": [
            {
              "href": "wiki:Site plan"
            }
          ]
        }
      },
      "info": {
        "text": "Scale-true orthographic projections used to cut through, measure, and read buildings without perspective distortion.",
        "links": [
          {
            "href": "wiki:Architectural drawing"
          }
        ]
      }
    },
    {
      "id": "urban-form",
      "name": "Urban Fabric & Civic Edges",
      "color": "magenta",
      "fact": "Buildings do not end at their front doors: aligned street walls, recessed setbacks, covered arcades, and continuous perimeter blocks shape sidewalks and frame outdoor piazzas as civic rooms.",
      "terms": [
        "piazza",
        "street wall",
        "arcade",
        "setback",
        "perimeter block"
      ],
      "seeds": [
        "piazza",
        "street wall"
      ],
      "termInfo": {
        "arcade": {
          "text": "A covered pedestrian walkway lined with arches along a building's ground story, sheltering passersby while keeping the street edge active.",
          "links": [
            {
              "href": "wiki:Arcade (architecture)"
            }
          ]
        },
        "perimeter block": {
          "text": "An urban block ringed continuously by buildings along its outer streets, forming a solid street wall outside and a quieter shared court inside.",
          "links": [
            {
              "href": "wiki:City block"
            }
          ]
        },
        "piazza": {
          "text": "A framed civic square whose surrounding building façades act as the walls of an open-air urban room.",
          "links": [
            {
              "href": "wiki:Town square"
            }
          ]
        },
        "setback": {
          "text": "Stepping a building's front plane or upper tiers back from the property line to preserve street daylight and air or frame a civic forecourt.",
          "links": [
            {
              "href": "wiki:Setback (architecture)"
            }
          ]
        },
        "street wall": "The continuous front alignment formed when adjacent buildings stand along the sidewalk edge, defining the street as an enclosed corridor rather than leftover space."
      },
      "info": {
        "text": "Architectural forms at the building-city interface that shape public streets, squares, and shared urban fabric.",
        "links": [
          {
            "href": "wiki:Urban morphology"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "ambulatory",
      "term": "ambulatory",
      "clusters": [
        0,
        1
      ],
      "fact": "An ambulatory extends a basilica's side aisles around the rear apse specifically to solve a programmatic problem — routing crowds of pilgrims past relics without disrupting monastic worship in the choir, as at Sainte-Foy in Conques.",
      "info": {
        "text": "A semicircular or polygonal walkway wrapping behind a church apse so circulation bypasses the central sanctuary.",
        "links": [
          {
            "href": "wiki:Ambulatory"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "basilica",
        "program"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "portico",
      "term": "portico",
      "clusters": [
        0,
        3
      ],
      "fact": "A portico projects a covered, columned entrance porch outward from a classical temple, villa, or civic rotunda toward the street or square, staging the public transition between an interior building type and the surrounding urban edge.",
      "info": {
        "text": "A roofed entrance porch carried on columns fronting a building, mediating between civic public space and the interior hall.",
        "links": [
          {
            "href": "wiki:Portico"
          }
        ]
      }
    },
    {
      "id": "figure-ground-plan",
      "term": "figure-ground plan",
      "clusters": [
        2,
        3
      ],
      "fact": "A figure-ground plan — famously pioneered in Giambattista Nolli's 1748 map of Rome — applies orthographic plan drawing in stark black and white to contrast solid building mass against open streets and piazzas, making a city's spatial fabric legible at a glance.",
      "info": {
        "text": "A monochrome top-down urban diagram rendering solid built mass in black and open public space in white.",
        "links": [
          {
            "href": "wiki:Figure-ground diagram"
          }
        ]
      },
      "relationKind": "evaluation",
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "centralized-hall-typologies",
      "prompt": "Which two roofed building typologies organize interior space symmetrically around a central vertical axis rather than stretching down a directional nave, uniform column grid, or open tiered bowl?",
      "explanation": "Both a rotunda (circular or polygonal domed hall) and a Greek-cross plan (four equal arms radiating from a central domed crossing) organize interior space symmetrically around a single central vertical axis. A basilica stretches along a directional longitudinal axis, a hypostyle hall repeats an even grid of columns, a pavilion opens to a landscape, and an amphitheater is an open tiered seating bowl around an arena.",
      "targets": [
        "rotunda",
        "Greek-cross plan"
      ],
      "reasons": {
        "Greek-cross plan": "Radiates four equal arms symmetrically from a central domed square crossing.",
        "rotunda": "Gathers space symmetrically inside a circular or polygonal hall beneath a central dome."
      }
    },
    {
      "id": "vertical-orthographic-views",
      "prompt": "Which two orthographic drawings look horizontally at a building — exposing vertical heights or unforeshortened façades — rather than viewing it straight down from above?",
      "explanation": "A section cuts vertically through a building to show floor-to-ceiling heights and roofs, and an elevation looks horizontally head-on at an exterior or interior face. Floor plans, site plans, and figure-ground plans all look straight down from above.",
      "targets": [
        "section",
        "elevation"
      ],
      "reasons": {
        "elevation": "Projects an exterior or interior wall face head-on at true scale without perspective convergence.",
        "section": "Slices vertically through a building to reveal ceiling heights, stairs, roofs, and daylight paths."
      }
    },
    {
      "id": "kahn-served-and-servant",
      "prompt": "Which two paired terms — coined by Louis Kahn — separate a building's primary human-activity rooms from its mechanical, stair, and utility support zones?",
      "explanation": "Louis Kahn formulated the paired distinction between served space (primary rooms for human activity) and servant space (support zones for stairs, ducts, shafts, and storage). Program names the overall functional brief, parti names the governing organizing diagram, and poché names solid blackened wall mass on a plan.",
      "targets": [
        "served space",
        "servant space"
      ],
      "reasons": {
        "servant space": "Support zones such as stairs, ducts, mechanical shafts, and storage grouped cleanly apart from main rooms.",
        "served space": "Primary occupiable rooms where a building's core human activities take place."
      }
    },
    {
      "id": "solid-mass-carving-space",
      "prompt": "Which four terms focus directly on how continuous solid wall or building mass carves, frames, or contrasts against enclosed rooms, interior courts, or public streets?",
      "explanation": "Poché sculpts thick solid wall mass inside a building to carve regular interior rooms; a street wall aligns solid building fronts along the sidewalk to frame the street corridor; a perimeter block rings a city block with solid building mass to enclose an inner court and define outer streets; and a figure-ground plan maps solid built mass in black against carved public voids in white. Piazzas are the open void itself, arcades and porticos are permeable covered walks, and setbacks step planes back from a property line.",
      "targets": [
        "poché",
        "street wall",
        "perimeter block",
        "figure-ground plan"
      ],
      "reasons": {
        "figure-ground plan": "Contrasts solid built mass in black against open streets and piazzas in white to make urban fabric legible.",
        "perimeter block": "Rings a city block with continuous solid buildings to frame outer streets and carve a quiet inner court.",
        "poché": "Uses thick, blackened solid wall mass on a plan to carve geometrically crisp primary rooms.",
        "street wall": "Aligns solid building fronts continuously along the sidewalk edge to define the street as an enclosed corridor."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-carving-enclosure",
        "reason": "Revisit the fundamental grammar of mass, void, walls, courtyards, and thresholds at the scale of a single room before expanding to whole plans and city blocks."
      },
      {
        "id": "architecture-proportion-and-orders",
        "reason": "See how classical proportion systems, orders, and elevation hierarchy organize the façades that line these streets and piazzas."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "How canonical plan typologies, programmatic hierarchy, orthographic drawings, and civic urban edges organize architecture from single halls to city blocks.",
    "content": {
      "mediaType": "text/markdown",
      "text": "Individual rooms only make sense once they are assembled into a coherent building — and buildings only make sense once they meet the ground, the street, and the city around them. Architects think across all three scales at once, moving back and forth between recurring spatial types, functional organization, scaled drawings, and urban edges.\r\n\r\n## Canonical Spatial Typologies\r\n\r\nOver millennia, recurring social uses crystallized into recognizable whole-building types. A **basilica** stretches longitudinally along a tall central nave flanked by lower aisles toward an apse — invented for Roman civic courts and adapted across centuries of church architecture (Bridge, *Architecture 101*). By contrast, a **rotunda** and a Byzantine **Greek-cross plan** gather people symmetrically under a central dome. Ancient Egyptian temple complexes like Karnak organized ceremonial halls as **hypostyle halls** — forests of closely spaced columns supporting stone roofs — while an **amphitheater** wraps tiered seating around a focal arena (an ancient form Alvar Aalto revived in miniature on the granite hillside of his Helsinki studio; Vidmar 2026, p. 69), and a **pavilion** stands lightly open to garden or landscape.\r\n\r\n## From Program to Parti\r\n\r\nEvery building begins with a **program** — the brief specifying what activities, rooms, and adjacencies must work together. Rather than piling rooms up ad hoc, architects search for a **parti**: one controlling conceptual diagram that locks the whole plan into place. Two classic studio distinctions give that diagram discipline. Thick, blackened wall mass called **poché** absorbs structure and irregular corners so primary rooms remain geometrically crisp. And twentieth-century architect Louis Kahn distinguished **served spaces** (the main galleries, reading rooms, or sanctuaries people inhabit) from **servant spaces** (stairs, ducts, shafts, and storage kept neatly separate so utilities never clutter civic rooms).\r\n\r\n::: {.sidebar .example}\r\n**Program Reshaping Typology at Sainte-Foy** — During the medieval pilgrimage boom, crowds pouring into Romanesque basilicas to view relics disrupted monastic services in the choir. Builders at the Abbey-Church of Sainte-Foy in Conques solved that programmatic clash by extending the side aisles around the rear apse into a curved **ambulatory**, letting lay visitors circulate past shrines without crossing the central altar (Bridge, *Architecture 101*, chap. Romanesque).\r\n:::\r\n\r\n## Reading Space Through Orthographic Drawings\r\n\r\nSince Vitruvius named *ichnographia* (groundplan) and *orthographia* (elevation) among architecture's foundational modes of expression (*The Ten Books on Architecture*, Book I Ch. II), architects have relied on coordinated scale-true drawings rather than perspective sketches alone. A **floor plan** slices horizontally roughly a meter above the floor to map rooms and doors; a **section** cuts vertically to expose heights, stairs, roofs, and daylight paths; an **elevation** shows an unforeshortened exterior or interior face; and a **site plan** anchors the footprint to topography, sun orientation, and surrounding streets.\r\n\r\n## Where Buildings Form the City\r\n\r\nAs Italian theorist Aldo Rossi argued in *The Architecture of the City*, buildings never stand in isolation from urban memory and collective form (Bridge, *Architecture 101*, chap. Aldo Rossi). When adjacent buildings align along the sidewalk, their fronts form a continuous **street wall**; wrapping buildings continuously around a city lot creates a **perimeter block** with an active street face outside and a calm shared court inside. Ground-floor **arcades** shelter pedestrians along the edge, upper-story **setbacks** preserve daylight down to the street, projecting **porticos** mediate between civic halls and public ground, and surrounding façades turn a **piazza** into an outdoor civic room.\r\n\r\n::: {.note .insight}\r\nA **figure-ground plan** — pioneered in Giambattista Nolli's 1748 map of Rome — exposes the deepest continuity across architectural scales: just as **poché** carves legible rooms inside a single building, solid **street walls** and **perimeter blocks** carve legible streets and **piazzas** across an entire city.\r\n:::"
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
      "puzzleId": "architecture-plans-and-typologies",
      "puzzleRevision": "fnv1a32:1552ba23",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:basilica": {
          "x": 546.98,
          "y": 112.27,
          "pinned": false
        },
        "term:rotunda": {
          "x": 641.64,
          "y": 101.78,
          "pinned": false
        },
        "term:hypostyle hall": {
          "x": 470.92,
          "y": 23,
          "pinned": false
        },
        "term:Greek-cross plan": {
          "x": 433.12,
          "y": 160.36,
          "pinned": false
        },
        "term:pavilion": {
          "x": 588.22,
          "y": 23,
          "pinned": false
        },
        "term:amphitheater": {
          "x": 566.53,
          "y": 221.53,
          "pinned": false
        },
        "term:program": {
          "x": 778.84,
          "y": 222.26,
          "pinned": false
        },
        "term:parti": {
          "x": 819.83,
          "y": 146.89,
          "pinned": false
        },
        "term:poché": {
          "x": 864.12,
          "y": 212.91,
          "pinned": false
        },
        "term:served space": {
          "x": 713.54,
          "y": 308.1,
          "pinned": false
        },
        "term:servant space": {
          "x": 840.11,
          "y": 314.81,
          "pinned": false
        },
        "term:floor plan": {
          "x": 219.91,
          "y": 244.47,
          "pinned": false
        },
        "term:section": {
          "x": 131.55,
          "y": 294.52,
          "pinned": false
        },
        "term:elevation": {
          "x": 211.42,
          "y": 351.99,
          "pinned": false
        },
        "term:site plan": {
          "x": 123.34,
          "y": 196.47,
          "pinned": false
        },
        "term:piazza": {
          "x": 451.8,
          "y": 360.74,
          "pinned": false
        },
        "term:street wall": {
          "x": 389.96,
          "y": 441.27,
          "pinned": false
        },
        "term:arcade": {
          "x": 534.51,
          "y": 337.92,
          "pinned": false
        },
        "term:setback": {
          "x": 438.27,
          "y": 534.15,
          "pinned": false
        },
        "term:perimeter block": {
          "x": 521.29,
          "y": 451.29,
          "pinned": false
        },
        "term:ambulatory": {
          "x": 680.89,
          "y": 195.43,
          "pinned": false
        },
        "term:portico": {
          "x": 472.43,
          "y": 274.21,
          "pinned": false
        },
        "term:figure-ground plan": {
          "x": 338.27,
          "y": 311.86,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2898.89,
        "score": 2898.886751005457
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:22:39.545Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-plans-and-typologies",
      "puzzleRevision": "fnv1a32:1552ba23",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 816.5,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 471.95,
          "pinned": false
        },
        "cluster:2": {
          "x": 143.5,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 480,
          "y": 164.05,
          "pinned": false
        }
      },
      "bridges": {
        "term:ambulatory": {
          "x": 648.25,
          "y": 422.98,
          "pinned": false
        },
        "term:portico": {
          "x": 637.53,
          "y": 215.16,
          "pinned": false
        },
        "term:figure-ground plan": {
          "x": 291.95,
          "y": 221.23,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "basilica",
          "rotunda",
          "hypostyle hall",
          "Greek-cross plan",
          "pavilion",
          "amphitheater"
        ],
        "cluster:1": [
          "program",
          "parti",
          "poché",
          "served space",
          "servant space"
        ],
        "cluster:2": [
          "floor plan",
          "section",
          "elevation",
          "site plan"
        ],
        "cluster:3": [
          "piazza",
          "street wall",
          "arcade",
          "setback",
          "perimeter block"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "rotunda",
          "amphitheater",
          "Greek-cross plan",
          "hypostyle hall",
          "pavilion",
          "basilica"
        ],
        "cluster:1": [
          "poché",
          "program",
          "servant space",
          "served space",
          "parti"
        ],
        "cluster:2": [
          "elevation",
          "floor plan",
          "site plan",
          "section"
        ],
        "cluster:3": [
          "piazza",
          "setback",
          "perimeter block",
          "street wall",
          "arcade"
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
        "totalLength": 538.494032858474
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:22:29.271Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-plans-and-typologies",
      "puzzleRevision": "fnv1a32:1552ba23",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:basilica": {
          "x": 632.8,
          "y": 147.84
        },
        "term:rotunda": {
          "x": 468.74,
          "y": 22
        },
        "term:hypostyle hall": {
          "x": 348.2,
          "y": 22
        },
        "term:Greek-cross plan": {
          "x": 595.33,
          "y": 22
        },
        "term:pavilion": {
          "x": 322.38,
          "y": 229.51
        },
        "term:amphitheater": {
          "x": 276.2,
          "y": 117.66
        },
        "term:program": {
          "x": 693.63,
          "y": 229.11
        },
        "term:parti": {
          "x": 811.19,
          "y": 177.1
        },
        "term:poché": {
          "x": 924.25,
          "y": 198.19
        },
        "term:served space": {
          "x": 846.31,
          "y": 435.12
        },
        "term:servant space": {
          "x": 611.42,
          "y": 411.55
        },
        "term:floor plan": {
          "x": 687.22,
          "y": 503.28
        },
        "term:section": {
          "x": 689.17,
          "y": 598
        },
        "term:elevation": {
          "x": 295.49,
          "y": 584.97
        },
        "term:site plan": {
          "x": 496.95,
          "y": 487.86
        },
        "term:piazza": {
          "x": 85.78,
          "y": 444.56
        },
        "term:street wall": {
          "x": 54.65,
          "y": 245.42
        },
        "term:arcade": {
          "x": 170.41,
          "y": 486.24
        },
        "term:setback": {
          "x": 42.05,
          "y": 358.88
        },
        "term:perimeter block": {
          "x": 148.02,
          "y": 177.58
        },
        "term:ambulatory": {
          "x": 550.87,
          "y": 286.36
        },
        "term:portico": {
          "x": 384.25,
          "y": 333.25
        },
        "term:figure-ground plan": {
          "x": 331.53,
          "y": 463.83
        },
        "cluster:0": {
          "x": 464.93,
          "y": 162.68
        },
        "cluster:1": {
          "x": 787.33,
          "y": 327.67
        },
        "cluster:2": {
          "x": 506.59,
          "y": 589.91
        },
        "cluster:3": {
          "x": 195.15,
          "y": 330.05
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:22:18.980Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-27T09:21:39.727Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
