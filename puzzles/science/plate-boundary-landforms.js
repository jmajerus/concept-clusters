// Generated from content/puzzles/plate-boundary-landforms.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "plate-boundary-landforms",
  "title": "Where Plates Meet",
  "category": "science",
  "info": {
    "citations": [
      {
        "title": "Understanding plate motions",
        "publisher": "U.S. Geological Survey",
        "url": "https://pubs.usgs.gov/gip/dynamic/understanding.html"
      },
      {
        "title": "This Dynamic Planet",
        "publisher": "U.S. Geological Survey",
        "url": "https://pubs.usgs.gov/pdf/planet.pdf"
      },
      {
        "title": "The Himalayas: Two continents collide",
        "publisher": "U.S. Geological Survey",
        "url": "https://pubs.usgs.gov/gip/dynamic/himalaya.html"
      },
      {
        "title": "Plate Tectonics",
        "author": "Neser, Laura, et al.",
        "publisher": "Introduction to Earth Science, Second Edition, Virginia Tech Publishing",
        "year": "2025",
        "url": "https://pressbooks.lib.vt.edu/introearthscience2e/chapter/plate-tectonics/"
      }
    ]
  },
  "clusters": [
    {
      "id": "divergent",
      "name": "Divergent boundaries",
      "color": "teal",
      "fact": "At divergent boundaries, plates move apart and rising mantle melts as pressure falls, supplying magma that forms new crust.",
      "terms": [
        "Mid-Atlantic Ridge",
        "rift valley",
        "seafloor spreading",
        "basaltic crust"
      ],
      "seeds": [
        "Mid-Atlantic Ridge",
        "rift valley"
      ],
      "termInfo": {
        "Mid-Atlantic Ridge": {
          "links": [
            {
              "href": "wiki:Mid-Atlantic Ridge"
            }
          ]
        },
        "rift valley": {
          "links": [
            {
              "href": "wiki:Rift valley"
            }
          ]
        },
        "seafloor spreading": {
          "links": [
            {
              "href": "wiki:Seafloor spreading"
            }
          ]
        },
        "basaltic crust": {
          "text": "The mafic oceanic crust produced as magma cools at a spreading center.",
          "links": [
            {
              "href": "wiki:Oceanic crust"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Divergent boundary"
          }
        ]
      }
    },
    {
      "id": "subduction",
      "name": "Subduction zones",
      "color": "blue",
      "fact": "At a subduction zone, dense oceanic lithosphere bends beneath another plate, forming a trench, an inclined earthquake zone, and commonly a volcanic arc.",
      "terms": [
        "Mariana Trench",
        "volcanic arc",
        "Wadati-Benioff zone",
        "accretionary wedge"
      ],
      "seeds": [
        "Mariana Trench",
        "volcanic arc"
      ],
      "termInfo": {
        "Mariana Trench": {
          "links": [
            {
              "href": "wiki:Mariana Trench"
            }
          ]
        },
        "volcanic arc": {
          "links": [
            {
              "href": "wiki:Volcanic arc"
            }
          ]
        },
        "Wadati-Benioff zone": {
          "text": "The dipping plane of earthquake foci that traces a descending slab.",
          "links": [
            {
              "href": "wiki:Wadati-Benioff zone"
            }
          ]
        },
        "accretionary wedge": {
          "text": "Sediment scraped from the descending plate and piled onto the overriding plate.",
          "links": [
            {
              "href": "wiki:Accretionary wedge"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Subduction"
          }
        ]
      }
    },
    {
      "id": "collision",
      "name": "Continental collision",
      "color": "amber",
      "fact": "When two buoyant continental plates converge, neither readily sinks; the crust shortens, thickens, and rises into mountain belts and high plateaus.",
      "terms": [
        "Himalayas",
        "Tibetan Plateau",
        "suture zone",
        "fold-and-thrust belt"
      ],
      "seeds": [
        "Himalayas",
        "Tibetan Plateau"
      ],
      "termInfo": {
        "Himalayas": {
          "links": [
            {
              "href": "wiki:Himalayas"
            }
          ]
        },
        "Tibetan Plateau": {
          "links": [
            {
              "href": "wiki:Tibetan Plateau"
            }
          ]
        },
        "suture zone": {
          "text": "The deformed belt marking where two formerly separate continental blocks joined.",
          "links": [
            {
              "href": "wiki:Suture (geology)"
            }
          ]
        },
        "fold-and-thrust belt": {
          "text": "A zone where compression folds rock layers and stacks them along thrust faults.",
          "links": [
            {
              "href": "wiki:Fold and thrust belt"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Continental collision"
          }
        ]
      }
    },
    {
      "id": "transform",
      "name": "Transform boundaries",
      "color": "magenta",
      "fact": "At transform boundaries, plates slide horizontally past one another, concentrating lateral displacement along strike-slip fault zones without creating or consuming crust.",
      "terms": [
        "San Andreas Fault",
        "strike-slip fault",
        "offset streams",
        "linear valleys"
      ],
      "seeds": [
        "San Andreas Fault",
        "strike-slip fault"
      ],
      "termInfo": {
        "San Andreas Fault": {
          "links": [
            {
              "href": "wiki:San Andreas Fault"
            }
          ]
        },
        "strike-slip fault": {
          "links": [
            {
              "href": "wiki:Strike-slip tectonics"
            }
          ]
        },
        "offset streams": {
          "text": "Channels displaced sideways where repeated fault motion cuts across their courses."
        },
        "linear valleys": {
          "text": "Straight valleys produced where erosion follows fractured and sheared rock along a fault zone."
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Transform fault"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "oceanic-lithosphere",
      "term": "oceanic lithosphere",
      "clusters": [
        0,
        1
      ],
      "fact": "Oceanic lithosphere links the two boundaries: it is created and carried away from spreading ridges, then bends downward and is recycled at subduction zones.",
      "info": {
        "links": [
          {
            "href": "wiki:Oceanic lithosphere"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "seafloor spreading",
        "Mariana Trench"
      ]
    }
  ],
  "lenses": [
    {
      "id": "volcanic-activity",
      "prompt": "Which concepts directly involve magma creating volcanic rock or landforms?",
      "explanation": "The Mid-Atlantic Ridge is a volcanic spreading center; seafloor spreading adds magma that cools into new crust; basaltic crust is that volcanic product; and volcanic arcs form where subduction promotes melting beneath the overriding plate.",
      "label": "Volcanic activity",
      "targets": [
        "Mid-Atlantic Ridge",
        "seafloor spreading",
        "basaltic crust",
        "volcanic arc"
      ]
    },
    {
      "id": "earthquake-activity",
      "prompt": "Which concepts explicitly identify a fault or a zone defined by earthquake activity?",
      "explanation": "The Wadati-Benioff zone is defined by its dipping plane of earthquake foci; the San Andreas Fault is an active plate-boundary fault; and strike-slip fault names the lateral fault type whose sudden slip produces earthquakes.",
      "label": "Earthquake activity",
      "targets": [
        "Wadati-Benioff zone",
        "San Andreas Fault",
        "strike-slip fault"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What the landscape reveals about plate motion",
    "summary": "Recognize the landforms and earthquake patterns associated with spreading, subduction, collision, and sliding.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Tectonic plates are pieces of **lithosphere**, the rigid outer shell made of the crust and the uppermost mantle. The direction in which neighboring plates move helps explain the landforms and earthquake patterns along their boundaries.\n\nAt a **divergent boundary**, plates move apart. Where continents stretch, the surface can sink into a **rift valley**. At the **Mid-Atlantic Ridge**, mantle rises and partially melts as pressure falls. The magma supplies basaltic ocean crust. **Seafloor spreading** carries that new crust away from the ridge. As the uppermost mantle cools beneath it, it becomes part of the rigid oceanic lithosphere.\n\nAt a **subduction zone**, oceanic lithosphere bends downward beneath another plate. The **Mariana Trench** marks such a bend. The inclined band of earthquakes that traces a descending slab is called a **Wadati–Benioff zone**. Above the slab, magma often feeds a **volcanic arc**. At some trenches, sediment is scraped from the descending plate and piled into an **accretionary wedge**.\n\nContinental crust resists sinking. Where continents converge, layers can buckle and slide over one another along thrust faults. The crust shortens and thickens, forming ranges and high plateaus such as the **Himalayas** and the **Tibetan Plateau**. A **suture zone** marks where landmasses joined after an intervening ocean closed.\n\nAt a **transform boundary**, plates slide past one another along **strike-slip faults**. The **San Andreas Fault** is an example. A stream crossing an active fault can be offset sideways, and erosion along the fault can help form a linear valley. These traces point to lateral displacement. A ridge or trench records a different relationship between the plates."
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
      "puzzleId": "plate-boundary-landforms",
      "puzzleRevision": "fnv1a32:6d614a03",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Mid-Atlantic Ridge": {
          "x": 195.23,
          "y": 302.85,
          "pinned": false
        },
        "term:rift valley": {
          "x": 56.65,
          "y": 288.75,
          "pinned": false
        },
        "term:seafloor spreading": {
          "x": 232.65,
          "y": 459.85,
          "pinned": false
        },
        "term:basaltic crust": {
          "x": 92.34,
          "y": 410.35,
          "pinned": false
        },
        "term:Mariana Trench": {
          "x": 444.1,
          "y": 226.17,
          "pinned": false
        },
        "term:volcanic arc": {
          "x": 417.92,
          "y": 98.92,
          "pinned": false
        },
        "term:Wadati-Benioff zone": {
          "x": 560.51,
          "y": 128.54,
          "pinned": false
        },
        "term:accretionary wedge": {
          "x": 302.05,
          "y": 181.86,
          "pinned": false
        },
        "term:Himalayas": {
          "x": 776.39,
          "y": 313.31,
          "pinned": false
        },
        "term:Tibetan Plateau": {
          "x": 889.29,
          "y": 363.59,
          "pinned": false
        },
        "term:suture zone": {
          "x": 857.58,
          "y": 237.62,
          "pinned": false
        },
        "term:fold-and-thrust belt": {
          "x": 721.72,
          "y": 185.15,
          "pinned": false
        },
        "term:San Andreas Fault": {
          "x": 648.22,
          "y": 334.35,
          "pinned": false
        },
        "term:strike-slip fault": {
          "x": 506.87,
          "y": 398.17,
          "pinned": false
        },
        "term:offset streams": {
          "x": 628.26,
          "y": 478.65,
          "pinned": false
        },
        "term:linear valleys": {
          "x": 756.23,
          "y": 432.06,
          "pinned": false
        },
        "term:oceanic lithosphere": {
          "x": 353.43,
          "y": 348.1,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2564.86,
        "score": 2564.8628272062815
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:38:16.446Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "plate-boundary-landforms",
      "puzzleRevision": "fnv1a32:6d614a03",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 771.36,
          "y": 245.36,
          "pinned": false
        },
        "cluster:1": {
          "x": 771.36,
          "y": 550.64,
          "pinned": false
        },
        "cluster:2": {
          "x": 278.64,
          "y": 550.64,
          "pinned": false
        },
        "cluster:3": {
          "x": 278.64,
          "y": 245.36,
          "pinned": false
        }
      },
      "bridges": {
        "term:oceanic lithosphere": {
          "x": 771.36,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Mid-Atlantic Ridge",
          "rift valley",
          "seafloor spreading",
          "basaltic crust"
        ],
        "cluster:1": [
          "Mariana Trench",
          "volcanic arc",
          "Wadati-Benioff zone",
          "accretionary wedge"
        ],
        "cluster:2": [
          "Himalayas",
          "Tibetan Plateau",
          "suture zone",
          "fold-and-thrust belt"
        ],
        "cluster:3": [
          "San Andreas Fault",
          "strike-slip fault",
          "offset streams",
          "linear valleys"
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
        "totalLength": 50.27233682807247
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:38:18.922Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "plate-boundary-landforms",
      "puzzleRevision": "fnv1a32:6d614a03",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Mid-Atlantic Ridge": {
          "x": 385.97,
          "y": 22
        },
        "term:rift valley": {
          "x": 334.24,
          "y": 155.44
        },
        "term:seafloor spreading": {
          "x": 555.08,
          "y": 22
        },
        "term:basaltic crust": {
          "x": 461.83,
          "y": 331.76
        },
        "term:Mariana Trench": {
          "x": 811.69,
          "y": 115.29
        },
        "term:volcanic arc": {
          "x": 902.2,
          "y": 214.03
        },
        "term:Wadati-Benioff zone": {
          "x": 719.37,
          "y": 416.92
        },
        "term:accretionary wedge": {
          "x": 883.3,
          "y": 374.86
        },
        "term:Himalayas": {
          "x": 318.85,
          "y": 598
        },
        "term:Tibetan Plateau": {
          "x": 460.78,
          "y": 598
        },
        "term:suture zone": {
          "x": 226.19,
          "y": 529.99
        },
        "term:fold-and-thrust belt": {
          "x": 551.82,
          "y": 464.44
        },
        "term:San Andreas Fault": {
          "x": 314.56,
          "y": 299.09
        },
        "term:strike-slip fault": {
          "x": 73.55,
          "y": 182.59
        },
        "term:offset streams": {
          "x": 214.91,
          "y": 188.88
        },
        "term:linear valleys": {
          "x": 97.78,
          "y": 491.48
        },
        "term:oceanic lithosphere": {
          "x": 653.43,
          "y": 153.69
        },
        "cluster:0": {
          "x": 478.35,
          "y": 171.05
        },
        "cluster:1": {
          "x": 776.4,
          "y": 262.43
        },
        "cluster:2": {
          "x": 368.31,
          "y": 465.2
        },
        "cluster:3": {
          "x": 146.76,
          "y": 335.23
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:38:21.544Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:38:13.891Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
