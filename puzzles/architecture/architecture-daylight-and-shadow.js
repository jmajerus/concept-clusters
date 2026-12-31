// Generated from content/puzzles/architecture-daylight-and-shadow.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-daylight-and-shadow",
  "title": "Shaping Daylight — Apertures, Sun Control, and Tectonic Shadow",
  "category": "architecture",
  "subcategories": {
    "architecture": "form-and-space"
  },
  "info": {
    "text": "How architecture treats natural light and shadow as paired building materials — gathering daylight from above, shading harsh sun at the envelope, sculpting interior atmosphere, and tuning rooms to solar geometry.",
    "citations": [
      {
        "title": "Light in Architecture: Tectonic Relations Between Light and Shadows",
        "author": "Tatjana Capuder Vidmar",
        "publisher": "transcript Verlag",
        "year": "2026",
        "pages": "pp. 15–17, 37–41, 45–52, 59–76"
      },
      {
        "title": "The Seven Lamps of Architecture",
        "author": "John Ruskin",
        "publisher": "Dana Estes & Company (orig. 1849)",
        "year": "1849",
        "pages": "Ch. III, The Lamp of Power"
      },
      {
        "title": "The Ten Books on Architecture",
        "author": "Vitruvius Pollio",
        "publisher": "Harvard University Press / Dover Publications (trans. Morris Hicky Morgan)",
        "year": "1914",
        "pages": "Book I Ch. II §7; Book VI Ch. IV"
      },
      {
        "title": "Architecture 101: From Frank Gehry to Ziggurats, an Essential Guide to Building Styles and Materials",
        "author": "Nicole Bridge",
        "publisher": "Adams Media",
        "year": "2015",
        "pages": "chaps. Early Gothic, Toward a New Architecture"
      },
      {
        "title": "Brise soleil",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Brise_soleil"
      },
      {
        "title": "Shadow",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Shadow"
      },
      {
        "title": "Sun path",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Sun_path"
      },
      {
        "title": "Daylighting (architecture)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Daylighting_(architecture)"
      }
    ]
  },
  "clusters": [
    {
      "id": "overhead-daylight",
      "name": "Overhead & Zenithal Daylight",
      "color": "teal",
      "fact": "When side windows cannot reach the center of a deep building, architects open the roof plane with skylights, lightwells, monitor roofs, and roof lanterns to pull daylight down from the sky dome.",
      "terms": [
        "skylight",
        "lightwell",
        "monitor roof",
        "roof lantern"
      ],
      "seeds": [
        "skylight",
        "lightwell"
      ],
      "termInfo": {
        "lightwell": {
          "text": "An unroofed or top-glazed vertical shaft cut through a multistory building to bring daylight and ventilation down into interior rooms.",
          "links": [
            {
              "href": "wiki:Lightwell"
            }
          ]
        },
        "monitor roof": {
          "text": "A raised structure running along a roof ridge with vertical glazed walls on its sides to admit daylight and exhaust warm air across wide halls.",
          "links": [
            {
              "href": "wiki:Monitor (architecture)"
            }
          ]
        },
        "roof lantern": {
          "text": "A raised, multi-sided glazed cupola crowning a roof or dome to gather sky illumination from every compass direction.",
          "links": [
            {
              "href": "wiki:Roof lantern"
            }
          ]
        },
        "skylight": {
          "text": "A glazed opening set into a roof or ceiling — such as Alvar Aalto's fifty-seven deep conical apertures at Viipuri Library — admitting daylight directly from the sky.",
          "links": [
            {
              "href": "wiki:Skylight"
            }
          ]
        }
      },
      "info": {
        "text": "Roof-level and vertical-core openings that draw natural illumination downward from above into deep interior volumes.",
        "links": [
          {
            "href": "wiki:Daylighting (architecture)"
          }
        ]
      }
    },
    {
      "id": "solar-screens",
      "name": "Shading & Filtering Devices",
      "color": "blue",
      "fact": "Uncontrolled sunlight brings overheating and glare, so envelopes filter, shade, and grade incoming rays through brise-soleil, louvers, mashrabiyas, deep overhangs, and splayed reveals.",
      "terms": [
        "brise-soleil",
        "louver",
        "mashrabiya",
        "overhang",
        "splayed reveal"
      ],
      "seeds": [
        "brise-soleil",
        "louver"
      ],
      "termInfo": {
        "brise-soleil": {
          "text": "A fixed architectural sun-breaker of projecting fins, blades, or deep concrete grids mounted outside glazing to block high-angle summer sun.",
          "links": [
            {
              "href": "wiki:Brise soleil"
            }
          ]
        },
        "louver": {
          "text": "Parallel angled slats or blinds arranged across an opening to block direct solar rays and rain while still passing airflow and reflected light.",
          "links": [
            {
              "href": "wiki:Louver"
            }
          ]
        },
        "mashrabiya": {
          "text": "A projecting carved timber or stone lattice screen in Islamic architecture that filters blinding sunlight, cools breezes, and maintains visual privacy.",
          "links": [
            {
              "href": "wiki:Mashrabiya"
            }
          ]
        },
        "overhang": {
          "text": "A projecting eave or upper floor slab proportioned to shield windows from high summer sun while welcoming low winter rays.",
          "links": [
            {
              "href": "wiki:Overhang (architecture)"
            }
          ]
        },
        "splayed reveal": "A deeply recessed, beveled window jamb cut through a thick wall so bright sky grades gradually across the masonry, softening contrast and reducing glare."
      },
      "info": {
        "text": "Envelope and aperture devices that intercept, scatter, or temper direct solar radiation before it overwhelms an interior.",
        "links": [
          {
            "href": "wiki:Brise soleil"
          }
        ]
      }
    },
    {
      "id": "luminous-atmosphere",
      "name": "Shadow, Contrast & Luminous Atmosphere",
      "color": "amber",
      "fact": "Architectural atmosphere arises from the interaction of light and darkness: diffuse light calms reading rooms, grazing light activates stone texture, dappled light animates floors, silhouettes sharpen screens, and glare signals broken contrast.",
      "terms": [
        "glare",
        "diffuse light",
        "grazing light",
        "dappled light",
        "silhouette"
      ],
      "seeds": [
        "glare",
        "diffuse light"
      ],
      "termInfo": {
        "dappled light": "Broken, shifting patterns of sun flecks and shadow cast across walls and floors through foliage, pergolas, or pierced lattice screens.",
        "diffuse light": "Soft, multidirectional illumination scattered by an overcast sky or matte reflecting surfaces, lighting rooms evenly without harsh shadows.",
        "glare": {
          "text": "Excessive brightness or extreme luminance contrast within the field of view that causes visual discomfort and obscures architectural detail.",
          "links": [
            {
              "href": "wiki:Glare (vision)"
            }
          ]
        },
        "grazing light": "Directional light raking nearly parallel across a wall or floor, exaggerating masonry texture, formwork grain, and carved relief.",
        "silhouette": {
          "text": "Reading an architectural element, column, or screen as a dark outline against a brighter illuminated backdrop or opening.",
          "links": [
            {
              "href": "wiki:Silhouette"
            }
          ]
        }
      },
      "info": {
        "text": "How light and shadow interact with surfaces and human vision to create spatial legibility, mood, or visual discomfort.",
        "links": [
          {
            "href": "wiki:Shadow"
          }
        ]
      }
    },
    {
      "id": "solar-orientation",
      "name": "Solar Geometry & Environmental Orientation",
      "color": "magenta",
      "fact": "Because the sun's path shifts continuously with latitude, season, and hour, architects calibrate apertures to solar altitude, solar azimuth, steady north light, and even calendar solstice alignments.",
      "terms": [
        "solar altitude",
        "north light",
        "solar azimuth",
        "solstice alignment"
      ],
      "seeds": [
        "solar altitude",
        "north light"
      ],
      "termInfo": {
        "north light": "Poleward sky illumination (from the north in the Northern Hemisphere), valued since Vitruvius for remaining cool, steady, and free of direct sun all day.",
        "solar altitude": "The sun's vertical angle above the horizon, varying with season and latitude and governing the depth of overhangs and conical skylights.",
        "solar azimuth": {
          "text": "The sun's compass direction along the horizon through the day, determining when low eastern or hot western rays strike each façade.",
          "links": [
            {
              "href": "wiki:Solar azimuth angle"
            }
          ]
        },
        "solstice alignment": "Orienting a building's axis and hidden apertures to channel sunrise or sunset rays into an interior chamber on fixed calendar dates, as at Queen Hatshepsut's mortuary temple."
      },
      "info": {
        "text": "Astronomical geometry and compass exposure rules that govern where sunlight falls across a site and through a building over the year.",
        "links": [
          {
            "href": "wiki:Sun path"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "sawtooth-roof",
      "term": "sawtooth roof",
      "clusters": [
        0,
        3
      ],
      "fact": "A sawtooth roof pitches its repeating ridges so the steeply glazed faces look toward the poleward sky, turning solar orientation into steady zenithal north light across deep workshops and galleries while blocking harsh direct sun.",
      "info": {
        "text": "A series of parallel asymmetric roof ridges with vertical or steep glazing facing away from the equator to admit steady indirect daylight.",
        "links": [
          {
            "href": "wiki:Saw-tooth roof"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "north light"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    },
    {
      "id": "light-shelf",
      "term": "light shelf",
      "clusters": [
        1,
        2
      ],
      "fact": "A horizontal light shelf divides a window so its projecting plane shades the perimeter from direct sun while bouncing daylight across the ceiling as deep, glare-free diffuse light.",
      "info": {
        "text": "A horizontal reflecting plane set within a window opening that simultaneously shades occupants below and redirects daylight onto the ceiling above.",
        "links": [
          {
            "href": "wiki:Architectural light shelf"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "diffuse light"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "ceiling-baffle",
      "term": "ceiling baffle",
      "clusters": [
        0,
        2
      ],
      "fact": "A ceiling baffle mounted inside an overhead roof aperture intercepts direct solar beams before they enter the room, transforming harsh zenithal sunlight into even ambient illumination free of glare.",
      "info": "An interior blade, cone, or louver set inside a roof opening to shield direct views of the sun and scatter overhead daylight evenly across a room.",
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "glare"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "shaped-roof-daylighters",
      "prompt": "Which three terms name distinctive raised roof constructions — rather than a flat roof pane or a vertical shaft — that rise above the roofline to gather daylight?",
      "explanation": "Monitor roofs, roof lanterns, and sawtooth roofs are all raised, shaped roof constructions rising above the roofline to bring in daylight. A skylight is a glazed opening set in a roof plane rather than a raised roof profile, a lightwell is a vertical shaft cut down through the plan, and a ceiling baffle sits inside an opening rather than forming a roofline.",
      "targets": [
        "monitor roof",
        "roof lantern",
        "sawtooth roof"
      ],
      "reasons": {
        "monitor roof": "Raises a glazed ridge structure above the roof plane to admit daylight along its vertical sides.",
        "roof lantern": "Rises as a multi-sided glazed cupola crowning a roof to collect sky light from all directions.",
        "sawtooth roof": "Shapes the roof into repeating asymmetric ridges with steep poleward-facing glazing."
      }
    },
    {
      "id": "solar-sky-angles",
      "prompt": "Which two terms measure the sun's exact angular coordinates in the sky rather than naming a compass exposure quality or calendar alignment?",
      "explanation": "Solar altitude measures the sun's vertical angle above the horizon and solar azimuth measures its compass bearing along the horizon. North light names a steady compass exposure quality, and solstice alignment names an architectural axis tuned to a calendar date.",
      "targets": [
        "solar altitude",
        "solar azimuth"
      ],
      "reasons": {
        "solar altitude": "Measures the sun's vertical angle above the horizon across hours and seasons.",
        "solar azimuth": "Measures the sun's compass direction along the horizon through the day."
      }
    },
    {
      "id": "expressive-shadow-effects",
      "prompt": "Which three lighting effects intentionally use shadow, surface relief, or dark outlines as expressive architectural qualities rather than naming visual discomfort or uniform shadowless glow?",
      "explanation": "Grazing light, dappled light, and silhouette all intentionally use shadow, relief, or dark outlines to give architectural surfaces visual drama and legibility. Glare names an unwanted optical discomfort that washes out detail, while diffuse light minimizes shadows for uniform clarity.",
      "targets": [
        "grazing light",
        "dappled light",
        "silhouette"
      ],
      "reasons": {
        "dappled light": "Casts shifting patterns of sun flecks and shadow through screens or foliage across interior surfaces.",
        "grazing light": "Rakes nearly parallel across a wall or floor to heighten surface relief through crisp shadow edges.",
        "silhouette": "Reads an architectural screen, column, or figure as a dark outline against a brighter void."
      }
    },
    {
      "id": "steady-indirect-zenithal-daylight",
      "prompt": "Which four terms name either the steady poleward sky illumination prized for studios, the shadowless illumination it yields, or the roof-level devices specifically designed to harvest poleward sky light or intercept direct overhead sun?",
      "explanation": "North light supplies the steady poleward sky illumination prized for studios and galleries; diffuse light is the resulting soft, shadowless illumination; a sawtooth roof pitches overhead glazing toward that poleward sky; and a ceiling baffle intercepts direct zenithal rays inside a roof aperture so overhead light enters softly without glare. Light shelves act at wall windows rather than roofs, and general openings or wall shades are not dedicated poleward-sky or overhead-intercept devices.",
      "targets": [
        "north light",
        "diffuse light",
        "sawtooth roof",
        "ceiling baffle"
      ],
      "reasons": {
        "ceiling baffle": "Intercepts direct solar beams inside an overhead roof aperture to prevent zenithal glare.",
        "diffuse light": "The soft, multidirectional, shadowless illumination sought in studios, libraries, and galleries.",
        "north light": "Poleward sky illumination that remains cool, steady, and free of direct sun throughout the day.",
        "sawtooth roof": "Pitches overhead roof ridges toward the poleward sky to admit steady north light without direct sun."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-moving-through-light",
        "reason": "See how classical domes, oculi, and clerestories pair overhead light with choreographed movement through buildings."
      },
      {
        "id": "architecture-plans-and-typologies",
        "reason": "Move from shaping daylight inside a room to organizing whole building plans, drawings, and urban street edges."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "summary": "How architects shape natural light and shadow through overhead apertures, solar shading devices, atmospheric lighting effects, and solar orientation.",
    "content": {
      "mediaType": "text/markdown",
      "text": "Light does not exist in architecture as an abstract brightness floating in empty air; as Tatjana Capuder Vidmar emphasizes in *Light in Architecture* (2026), daylight only manifests when it strikes walls, ceilings, screens, and floors — and becomes legible only through the shadows those surfaces cast. Architects therefore design darkness and light together.\r\n\r\n## Turning to the Sky: Solar Orientation\r\n\r\nEvery daylight strategy begins with the geometry of the sun's daily and seasonal path: **solar altitude** (its height above the horizon) and **solar azimuth** (its compass bearing). Two thousand years ago, Vitruvius (*The Ten Books on Architecture*, Book I Ch. II; Book VI Ch. IV) assigned rooms by compass exposure — eastern morning light for libraries and bedrooms, western warmth for winter baths, and steady **north light** for picture galleries and studios, because the poleward quarter of the sky never suffers shifting direct sun. At the monumental extreme, ancient builders like Senenmut at Queen Hatshepsut's mortuary temple used **solstice alignment** and stacked hidden apertures to send a precise blade of winter sunrise deep into a dark cliffside sanctuary.\r\n\r\n## Gathering Overhead Daylight\r\n\r\nWhen side windows cannot penetrate the core of a deep building, roofs become a fifth façade. Architects cut **lightwells** down through dense multistory blocks, crown spaces with glazed **roof lanterns** or raised **monitor roofs**, and perforate ceilings with **skylights**. A **sawtooth roof** ties overhead openings directly to solar geometry by pitching repeating roof ridges so their glazed faces gather steady poleward sky light without admitting direct midday beams.\r\n\r\n::: {.sidebar .example}\r\n**Alvar Aalto's Viipuri Library (1933–35)** — Rather than flooding the reading room with harsh direct sun, Aalto pierced the roof with fifty-seven deep white-painted concrete conical skylights, each sized to Finland's maximum 52° solar altitude. Direct rays never reach the desks; instead, sunlight bounces around the matte cone walls to shower every reader in shadowless **diffuse light** while protecting books from solar damage (Vidmar 2026, pp. 64–66).\r\n:::\r\n\r\n## Filtering and Redirecting Harsh Sun\r\n\r\nRaw sunlight through unshaded glass produces heat gain and blinding **glare**. Building envelopes intercept and sculpt those rays with fixed **brise-soleil**, angled **louvers**, projecting **overhangs**, and carved **mashrabiya** lattice screens. Thick masonry walls soften the shock between exterior brilliance and interior gloom through **splayed reveals** — beveled window jambs famously dramatized in Le Corbusier's chapel at Ronchamp. Two devices bridge aperture and atmosphere directly: a **light shelf** blocks harsh sun near the window while bouncing rays across the ceiling as deep diffuse illumination, and a **ceiling baffle** intercepts direct zenithal rays inside roof openings before they can strike the eye.\r\n\r\n::: {.note .insight}\r\nIn *The Seven Lamps of Architecture* (Ch. III, \"The Lamp of Power\"), John Ruskin urged young architects to cultivate the habit of \"thinking in shadow.\" A room's architectural power depends less on how much light enters than on how deliberately shadow, reflection, and glare are controlled.\r\n:::\r\n\r\n## Sculpting Luminous Atmosphere\r\n\r\nOnce daylight enters, its direction and contrast shape how a room feels. **Diffuse light** calms libraries and galleries; **grazing light** rakes across rough stone or concrete formwork to reveal surface craft; **dappled light** animates quiet floors through leaves or latticework; and **silhouette** turns columns and screens into crisp dark figures against bright voids. Where contrast fails, **glare** blinds the eye — proving that daylighting is always an act of editing darkness as carefully as light."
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
      "puzzleId": "architecture-daylight-and-shadow",
      "puzzleRevision": "fnv1a32:df97a62f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:skylight": {
          "x": 686.81,
          "y": 233.86,
          "pinned": true
        },
        "term:lightwell": {
          "x": 645.3,
          "y": 131.82,
          "pinned": false
        },
        "term:monitor roof": {
          "x": 753.56,
          "y": 167.99,
          "pinned": false
        },
        "term:roof lantern": {
          "x": 788.4,
          "y": 294.57,
          "pinned": true
        },
        "term:brise-soleil": {
          "x": 268.51,
          "y": 431.69,
          "pinned": true
        },
        "term:louver": {
          "x": 345.61,
          "y": 523.14,
          "pinned": true
        },
        "term:mashrabiya": {
          "x": 224.44,
          "y": 546.32,
          "pinned": true
        },
        "term:overhang": {
          "x": 136.64,
          "y": 479.27,
          "pinned": true
        },
        "term:splayed reveal": {
          "x": 199.13,
          "y": 352.13,
          "pinned": false
        },
        "term:glare": {
          "x": 698.77,
          "y": 479.5,
          "pinned": true
        },
        "term:diffuse light": {
          "x": 584.56,
          "y": 454.57,
          "pinned": true
        },
        "term:grazing light": {
          "x": 756.28,
          "y": 550.18,
          "pinned": true
        },
        "term:dappled light": {
          "x": 820.43,
          "y": 443.15,
          "pinned": true
        },
        "term:silhouette": {
          "x": 608.16,
          "y": 549.62,
          "pinned": true
        },
        "term:solar altitude": {
          "x": 328.42,
          "y": 309.27,
          "pinned": false
        },
        "term:north light": {
          "x": 438.55,
          "y": 254.01,
          "pinned": true
        },
        "term:solar azimuth": {
          "x": 227.81,
          "y": 222.2,
          "pinned": false
        },
        "term:solstice alignment": {
          "x": 361.39,
          "y": 164.16,
          "pinned": false
        },
        "term:sawtooth roof": {
          "x": 552.25,
          "y": 203.25,
          "pinned": false
        },
        "term:light shelf": {
          "x": 423.91,
          "y": 419.1,
          "pinned": true
        },
        "term:ceiling baffle": {
          "x": 638.7,
          "y": 346.66,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2986.37,
        "score": 2986.3729887544946
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:28:23.696Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-daylight-and-shadow",
      "puzzleRevision": "fnv1a32:df97a62f",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 173.29,
          "pinned": false
        },
        "cluster:1": {
          "x": 180.18,
          "y": 318,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 462.71,
          "pinned": false
        },
        "cluster:3": {
          "x": 779.82,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:sawtooth roof": {
          "x": 600.06,
          "y": 317.71,
          "pinned": false
        },
        "term:light shelf": {
          "x": 256.55,
          "y": 463.9,
          "pinned": false
        },
        "term:ceiling baffle": {
          "x": 454.13,
          "y": 307.28,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "skylight",
          "lightwell",
          "monitor roof",
          "roof lantern"
        ],
        "cluster:1": [
          "brise-soleil",
          "louver",
          "mashrabiya",
          "overhang",
          "splayed reveal"
        ],
        "cluster:2": [
          "glare",
          "diffuse light",
          "grazing light",
          "dappled light",
          "silhouette"
        ],
        "cluster:3": [
          "solar altitude",
          "north light",
          "solar azimuth",
          "solstice alignment"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "lightwell",
          "roof lantern",
          "monitor roof",
          "skylight"
        ],
        "cluster:1": [
          "louver",
          "mashrabiya",
          "splayed reveal",
          "brise-soleil",
          "overhang"
        ],
        "cluster:2": [
          "glare",
          "grazing light",
          "diffuse light",
          "dappled light",
          "silhouette"
        ],
        "cluster:3": [
          "north light",
          "solstice alignment",
          "solar altitude",
          "solar azimuth"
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
        "totalLength": 539.1416044074504
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-26T12:20:13.137Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-daylight-and-shadow",
      "puzzleRevision": "fnv1a32:df97a62f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:skylight": {
          "x": 837.93,
          "y": 152.94
        },
        "term:lightwell": {
          "x": 896.4,
          "y": 229.72
        },
        "term:monitor roof": {
          "x": 902.2,
          "y": 381.28
        },
        "term:roof lantern": {
          "x": 768.94,
          "y": 411.35
        },
        "term:brise-soleil": {
          "x": 151.3,
          "y": 496.63
        },
        "term:louver": {
          "x": 83.97,
          "y": 405.29
        },
        "term:mashrabiya": {
          "x": 63.7,
          "y": 320.02
        },
        "term:overhang": {
          "x": 46.49,
          "y": 212.8
        },
        "term:splayed reveal": {
          "x": 151.54,
          "y": 152.29
        },
        "term:glare": {
          "x": 613.36,
          "y": 436.85
        },
        "term:diffuse light": {
          "x": 453.04,
          "y": 435.37
        },
        "term:grazing light": {
          "x": 715,
          "y": 513.42
        },
        "term:dappled light": {
          "x": 670.98,
          "y": 598
        },
        "term:silhouette": {
          "x": 274.71,
          "y": 591.99
        },
        "term:solar altitude": {
          "x": 263.14,
          "y": 30.02
        },
        "term:north light": {
          "x": 471.34,
          "y": 215.2
        },
        "term:solar azimuth": {
          "x": 449.8,
          "y": 28.01
        },
        "term:solstice alignment": {
          "x": 643.93,
          "y": 30.02
        },
        "term:sawtooth roof": {
          "x": 684.43,
          "y": 165.71
        },
        "term:light shelf": {
          "x": 283.71,
          "y": 454.1
        },
        "term:ceiling baffle": {
          "x": 543.67,
          "y": 350.52
        },
        "cluster:0": {
          "x": 745.4,
          "y": 303.73
        },
        "cluster:1": {
          "x": 232.1,
          "y": 314.27
        },
        "cluster:2": {
          "x": 466.42,
          "y": 539.6
        },
        "cluster:3": {
          "x": 424.53,
          "y": 124.92
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:30:06.957Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-27T09:29:14.498Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
