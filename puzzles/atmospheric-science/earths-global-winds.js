// Generated from content/puzzles/earths-global-winds.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "earths-global-winds",
  "title": "Earth’s Global Winds",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "meteorology"
  },
  "info": {
    "text": "Follow air from the equator to the poles and from the ground to the jet streams. Explain how uneven heating and Earth’s rotation organize the winds, rainy belts, and dry subtropics.",
    "citations": [
      {
        "title": "Net Radiation",
        "author": "NASA Earth Observatory",
        "publisher": "NASA Science",
        "url": "https://science.nasa.gov/earth/earth-observatory/global-maps/net-radiation/"
      },
      {
        "title": "Pressure",
        "author": "National Weather Service",
        "url": "https://www.weather.gov/source/zhu/ZHU_Training_Page/winds/pressure_winds/Pressure.htm"
      },
      {
        "title": "Large-Scale Circulation and Climate Variability",
        "author": "J. Perlwitz, T. Knutson, J. P. Kossin, and A. N. LeGrande",
        "publisher": "U.S. Global Change Research Program",
        "year": "2017",
        "pages": "161–163, fig. 5.1",
        "url": "https://repository.library.noaa.gov/view/noaa/32293/noaa_32293_DS1.pdf#page=2"
      },
      {
        "title": "Global Circulation Patterns",
        "author": "Met Office",
        "url": "https://weather.metoffice.gov.uk/learn-about/weather/atmosphere/global-circulation-patterns"
      },
      {
        "title": "Inter-Tropical Convergence Zone",
        "author": "National Oceanic and Atmospheric Administration",
        "publisher": "NOAA JetStream",
        "url": "https://www.noaa.gov/jetstream/tropical/convergence-zone"
      },
      {
        "title": "Glossary of Climate-Related Terms",
        "author": "NOAA Physical Sciences Laboratory",
        "url": "https://psl.noaa.gov/enso/glossary.html"
      },
      {
        "title": "The Transition to a Subtropical Jet Regime and Its Maintenance",
        "author": "Orli Lachmy and Nili Harnik",
        "publisher": "Journal of the Atmospheric Sciences",
        "year": "2014",
        "pages": "1389–1409",
        "url": "https://cris.tau.ac.il/en/publications/the-transition-to-a-subtropical-jet-regime-and-its-maintenance/"
      },
      {
        "title": "What Is the Jet Stream?",
        "author": "NASA Jet Propulsion Laboratory and NOAA NESDIS",
        "publisher": "NOAA NESDIS",
        "year": "2025",
        "url": "https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/what-the-jet-stream"
      },
      {
        "title": "Longwaves and Shortwaves",
        "author": "National Oceanic and Atmospheric Administration",
        "publisher": "NOAA JetStream",
        "url": "https://www.noaa.gov/jetstream/upper-air-charts/longwaves-and-shortwaves"
      }
    ]
  },
  "clusters": [
    {
      "id": "wind-drivers",
      "name": "What Drives and Slows Air",
      "color": "teal",
      "fact": "Air accelerates horizontally toward lower pressure under the pressure-gradient force. A parcel that is less dense than its surroundings can rise under buoyancy, and drag near the ground slows horizontal wind.",
      "terms": [
        "Uneven solar heating",
        "Pressure-gradient force",
        "Buoyancy",
        "Surface friction"
      ],
      "seeds": [
        "Uneven solar heating",
        "Pressure-gradient force"
      ],
      "termInfo": {
        "Uneven solar heating": "The tropics receive more solar energy per unit area over a year than polar regions do.",
        "Pressure-gradient force": "The force caused by a change in pressure over distance. It points from higher toward lower pressure.",
        "Buoyancy": "The tendency of an air parcel less dense than its surroundings to accelerate upward.",
        "Surface friction": "Drag caused by interactions between moving air and the surface, acting mainly in the lowest part of the atmosphere."
      },
      "info": {
        "text": "Energy differences drive circulation. Pressure differences, density differences, and drag shape how individual air parcels move.",
        "links": [
          {
            "href": "https://science.nasa.gov/earth/earth-observatory/global-maps/net-radiation/",
            "label": "NASA’s maps of Earth’s radiation balance"
          },
          {
            "href": "https://www.weather.gov/source/zhu/ZHU_Training_Page/winds/pressure_winds/Pressure.htm",
            "label": "How pressure differences and surface drag affect wind"
          }
        ]
      }
    },
    {
      "id": "overturning-cells",
      "name": "Overturning Cells",
      "color": "blue",
      "fact": "The Hadley cell sinks at its subtropical edge and the Polar cell sinks at its polar edge. Between them, the Ferrel cell has the reverse sense of circulation and is maintained in part by midlatitude storms and waves.",
      "terms": [
        "Hadley cell",
        "Polar cell",
        "Ferrel cell"
      ],
      "seeds": [
        "Hadley cell",
        "Polar cell"
      ],
      "termInfo": {
        "Hadley cell": "Tropical overturning. Air rises near the equator, moves poleward aloft, and sinks in the subtropics.",
        "Polar cell": "High-latitude overturning. Air sinks near the pole and returns toward lower latitudes near the surface.",
        "Ferrel cell": "Mean midlatitude overturning. Air moves poleward near the surface, rises toward the poleward edge, and returns equatorward aloft."
      },
      "info": {
        "text": "One view of global circulation traces average vertical and north–south motion in each hemisphere.",
        "links": [
          {
            "href": "https://repository.library.noaa.gov/view/noaa/32293/noaa_32293_DS1.pdf#page=2",
            "label": "Three-cell model shown from above and in cross-section"
          }
        ]
      }
    },
    {
      "id": "surface-winds",
      "name": "Prevailing Surface Winds",
      "color": "amber",
      "fact": "The trade winds and polar easterlies generally flow toward lower latitudes and westward. The midlatitude westerlies generally have an eastward component.",
      "terms": [
        "Trade winds",
        "Prevailing westerlies",
        "Polar easterlies"
      ],
      "seeds": [
        "Trade winds",
        "Prevailing westerlies"
      ],
      "termInfo": {
        "Trade winds": "Tropical surface winds that generally approach the equator from the northeast in the Northern Hemisphere and from the southeast in the Southern Hemisphere.",
        "Prevailing westerlies": "The dominant winds in midlatitudes, generally blowing from west to east.",
        "Polar easterlies": "High-latitude surface winds with an east-to-west component as air flows away from polar high pressure."
      },
      "info": {
        "text": "A prevailing wind is the dominant wind over time in a region. Its name gives the direction it comes from.",
        "links": [
          {
            "href": "https://weather.metoffice.gov.uk/learn-about/weather/atmosphere/global-circulation-patterns",
            "label": "Met Office diagrams of winds and circulation cells"
          }
        ]
      }
    },
    {
      "id": "pressure-belts",
      "name": "Surface Pressure Belts",
      "color": "magenta",
      "fact": "The equatorial and subpolar low-pressure belts are associated with rising air and more frequent cloud or storms. Descending air is associated with the subtropical and polar high-pressure belts.",
      "terms": [
        "Intertropical Convergence Zone",
        "Subtropical highs",
        "Subpolar lows",
        "Polar highs"
      ],
      "seeds": [
        "Intertropical Convergence Zone",
        "Subtropical highs"
      ],
      "termInfo": {
        "Intertropical Convergence Zone": "The low-pressure belt near the equator where trade winds meet and moist air rises. Its position shifts with the seasons.",
        "Subtropical highs": "Broad high-pressure regions near 30° north and south, associated with descending air.",
        "Subpolar lows": "Belts of low average surface pressure around 50°–60° latitude, where traveling storms are common.",
        "Polar highs": "High surface pressure associated in the three-cell model with sinking air at the highest latitudes."
      },
      "info": {
        "text": "Averaging surface pressure across longitudes and over time reveals broad belts of relatively high and low pressure.",
        "links": [
          {
            "href": "https://repository.library.noaa.gov/view/noaa/32293/noaa_32293_DS1.pdf#page=2",
            "label": "Where the model places the four pressure belts"
          }
        ]
      }
    },
    {
      "id": "upper-level-winds",
      "name": "Jets and Upper-Level Flow",
      "color": "olive",
      "fact": "The subtropical jet typically forms near the poleward edge of the Hadley cell. The polar-front jet is sustained by momentum carried by midlatitude weather systems. The two may appear as separate bands or merge.",
      "terms": [
        "Subtropical jet",
        "Polar-front jet",
        "Tropopause",
        "Rossby waves"
      ],
      "seeds": [
        "Subtropical jet",
        "Polar-front jet"
      ],
      "termInfo": {
        "Subtropical jet": "A band of fast upper-level westerly wind near the poleward edge of the tropical overturning circulation.",
        "Polar-front jet": "An upper-level westerly jet typically farther poleward, sustained by midlatitude storms and waves.",
        "Tropopause": "The transition between the troposphere and stratosphere, near the altitude of the main weather-related jets.",
        "Rossby waves": "Large-scale waves visible as poleward and equatorward bends in the upper-level flow."
      },
      "info": {
        "text": "Weather maps can show two bands of fast upper-level wind in each hemisphere. Both change position over time.",
        "links": [
          {
            "href": "https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/what-the-jet-stream",
            "label": "NOAA’s jet stream illustrations"
          },
          {
            "href": "https://www.noaa.gov/jetstream/upper-air-charts/longwaves-and-shortwaves",
            "label": "An upper-air map of Rossby waves"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "coriolis-effect",
      "term": "Coriolis effect",
      "clusters": [
        0,
        2
      ],
      "fact": "Pressure differences can start air moving. Earth’s rotation then deflects the flow rightward in the Northern Hemisphere and leftward in the Southern Hemisphere. That turns equatorward motion westward in both hemispheres, shaping the trade winds and polar easterlies.",
      "info": "Earth’s rotation gives moving air a sideways deflection when viewed from the surface.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Pressure-gradient force",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "low-level-convergence",
      "term": "Low-level convergence",
      "clusters": [
        2,
        3
      ],
      "fact": "As the trade winds from both hemispheres converge near the equator, air rises and cools. This helps produce the cloud and rain belt that marks the Intertropical Convergence Zone.",
      "info": {
        "text": "Convergence occurs where more air flows horizontally into an area than flows out.",
        "links": [
          {
            "href": "https://www.noaa.gov/jetstream/tropical/convergence-zone",
            "label": "Satellite image and seasonal rainfall examples"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Trade winds",
        "Intertropical Convergence Zone"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    },
    {
      "id": "subtropical-subsidence",
      "term": "Subtropical subsidence",
      "clusters": [
        1,
        3
      ],
      "fact": "Air sinking in the poleward branch of the Hadley cell helps form the subtropical highs. As it sinks, compression warms it and lowers its relative humidity, so clouds are less likely to persist.",
      "info": "Subsidence is downward air motion over a broad region.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Hadley cell",
        "Subtropical highs"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "angular-momentum",
      "term": "Angular momentum",
      "clusters": [
        1,
        4
      ],
      "fact": "Poleward flow high in the Hadley cell carries angular momentum away from the tropics. As the air approaches Earth’s spin axis, approximate conservation of angular momentum increases its eastward speed relative to the ground, helping form the subtropical jet.",
      "info": {
        "text": "Angular momentum about Earth’s spin axis depends on both an air parcel’s east–west motion and its distance from that axis.",
        "links": [
          {
            "href": "https://psl.noaa.gov/enso/glossary.html",
            "label": "NOAA’s explanation of angular momentum"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Hadley cell",
        "Subtropical jet"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "westward-surface-winds",
      "prompt": "Which prevailing near-surface winds generally have a westward component in both hemispheres?",
      "explanation": "In both hemispheres the trades and polar easterlies generally blow toward lower latitudes and westward. The prevailing westerlies have an eastward component. Wind names tell you where the wind comes from.",
      "targets": [
        "Trade winds",
        "Polar easterlies"
      ],
      "reasons": {
        "Trade winds": "The northeast and southeast trades both carry air westward as they approach the equator.",
        "Polar easterlies": "The return flow near the surface turns west as it heads away from the poles."
      }
    },
    {
      "id": "poleward-side-sinking",
      "prompt": "In the three-cell model, which overturning cells have sinking air on their poleward side?",
      "explanation": "The Hadley cell sinks in the subtropics and the Polar cell sinks near the poles. The Ferrel cell rises on its poleward side and sinks on its equatorward side.",
      "targets": [
        "Hadley cell",
        "Polar cell"
      ],
      "reasons": {
        "Hadley cell": "Air moves away from the tropics aloft and descends near the subtropical highs.",
        "Polar cell": "Air descends at the highest latitudes and heads toward lower latitudes near the surface."
      }
    },
    {
      "id": "from-tropical-ascent-to-jet",
      "prompt": "Follow the upper flow that leaves the tropics and gains eastward speed near 30° latitude. Select the overturning cell, the physical quantity the air tends to conserve, and the jet this motion helps create.",
      "explanation": "Air rises in the tropics and moves poleward aloft in the Hadley cell. Conserving angular momentum about the spin axis as the air moves closer to that axis increases its eastward speed. This contributes to the subtropical jet. Midlatitude storms and waves help sustain the polar-front jet through a different mechanism.",
      "targets": [
        "Hadley cell",
        "Angular momentum",
        "Subtropical jet"
      ],
      "reasons": {
        "Hadley cell": "Its upper branch carries air from the tropics toward higher latitudes.",
        "Angular momentum": "As the distance to the axis decreases, approximately conserving this quantity increases the air’s eastward speed.",
        "Subtropical jet": "The fast eastward winds are concentrated near the poleward edge of the Hadley cell."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "earths-atmosphere",
        "reason": "See why a rising parcel cools and a sinking parcel warms. That pressure–temperature relationship explains what happens to moisture in the rising and sinking branches of atmospheric circulation."
      },
      {
        "id": "tropical-cyclone-threat",
        "reason": "Apply the idea of large-scale steering winds to a tropical cyclone, then see how forecasters account for uncertainty in where it will go."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From the trade winds to the jet streams",
    "summary": "Trace a tropical rain belt, explain the dry subtropics, and see why the fastest winds overhead can blow in the opposite direction from the trades.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "On a satellite image, a broken band of bright clouds often stretches across the tropical Atlantic. Look north toward the Sahara and the sky may be nearly clear. To explain the contrast, follow air as it rises, moves toward higher latitudes, and sinks. Then look at what Earth’s rotation does to that moving air.\n\n## Why air starts moving\n\nSunlight strikes low latitudes more directly. Near the poles, the same beam spreads across a larger area. This **uneven solar heating** contributes to an energy surplus in the tropics and a deficit near the poles over the course of a year. The atmosphere and oceans carry energy toward higher latitudes.\n\nWhen an air parcel is less dense than the air around it, **buoyancy** can make it rise. For horizontal motion, think about two places at the same height with different pressures. Air on the high-pressure side pushes harder. This difference produces the **pressure-gradient force**, which accelerates air toward lower pressure.\n\nOnce air moves, the **Coriolis effect** deflects it to the right of its motion north of the equator and to the left south of it. The horizontal deflection weakens toward the equator. For air heading toward the equator from either hemisphere, it points west. Winds are named for where they come from, so a wind blowing from east to west is an easterly.\n\nClose to the ground, **surface friction** slows the wind, weakening that sideways deflection. This lets the wind cross lines of equal pressure toward lower pressure. Farther aloft, it often blows roughly parallel to those lines.\n\n## Follow the air from the tropics to the poles\n\nThe three-cell model shows average air motion in each hemisphere. An **overturning cell** has a rising branch, horizontal flow aloft, a sinking branch, and a return flow near the surface. The belts in the model shift and break up with the seasons, land and ocean patterns, and passing weather systems.\n\nIn the **Hadley cell**, moist air rises near the equator. Air moves poleward high in the troposphere, sinks in the subtropics, and returns toward the equator near the ground as the **trade winds**. Where the trades meet, **low-level convergence** concentrates moisture and helps lift the air. Their meeting place and the band of rising air above it mark the **Intertropical Convergence Zone** (ITCZ). As the air rises it expands and cools, forming clouds and frequent showers. Around 30° north and south, **subtropical subsidence** warms descending air by compression and lowers its relative humidity. The **subtropical highs** are regions of relatively high surface pressure beneath this descending air, where clouds tend to be sparse.\n\nAcross the midlatitudes, the **Ferrel cell** has average motion toward the poles near the surface and toward the equator aloft. Passing storms and waves help maintain this circulation by moving heat and momentum. Near the surface the dominant winds are **prevailing westerlies**, which have an eastward component. The **Polar cell** has sinking air over the high latitudes, contributing to **polar highs**. Its near-surface return flow heads toward lower latitudes and turns west, forming the **polar easterlies**. Around 50°–60°, the model places **subpolar lows**, belts of lower average surface pressure where storms are common.\n\n::: {.sidebar .example}\nFollow rainfall northward through Nigeria. When the tropical rain belt shifts inland in Northern Hemisphere summer, the rains reach Kano in the north. Lagos, closer to the coast, has a longer rainy season. The timing changes because the rain belt migrates through the year.\n:::\n\n## Look for fast winds aloft\n\nJet streams are narrow bands of especially fast wind near the **tropopause**, the boundary between the troposphere and stratosphere. The **subtropical jet** forms near the poleward edge of the Hadley cell. Air moving poleward aloft gets closer to Earth’s spin axis. If it approximately conserves its **angular momentum** about that axis, it gains eastward speed relative to the ground. Think of a skater turning faster after drawing their arms in.\n\nThe **polar-front jet** is typically farther poleward. Storms and waves that grow where colder polar air lies next to warmer air help sustain this jet by moving momentum. The two jets can shift and sometimes merge. **Rossby waves** are large north–south bends in the upper-level flow. As these bends change, storm paths can shift too.\n\n::: {.note .insight}\nAn eastbound flight can get a tailwind from a jet stream, even while trade winds farther south carry air westward near the ocean. Before comparing two winds, ask where they are, how high they are, and whether you’re looking at a long-term average or today’s weather.\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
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
      "puzzleId": "earths-global-winds",
      "puzzleRevision": "fnv1a32:c8d1ba71",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:Uneven solar heating": {
          "x": 409.56,
          "y": 627,
          "pinned": false
        },
        "term:Pressure-gradient force": {
          "x": 506.32,
          "y": 471.28,
          "pinned": false
        },
        "term:Buoyancy": {
          "x": 275.29,
          "y": 604.29,
          "pinned": false
        },
        "term:Surface friction": {
          "x": 323.59,
          "y": 490.52,
          "pinned": false
        },
        "term:Hadley cell": {
          "x": 857.18,
          "y": 261.88,
          "pinned": false
        },
        "term:Polar cell": {
          "x": 956.5,
          "y": 205.72,
          "pinned": false
        },
        "term:Ferrel cell": {
          "x": 860.15,
          "y": 144.6,
          "pinned": false
        },
        "term:Trade winds": {
          "x": 304.79,
          "y": 253.9,
          "pinned": false
        },
        "term:Prevailing westerlies": {
          "x": 158.91,
          "y": 224.53,
          "pinned": false
        },
        "term:Polar easterlies": {
          "x": 237.86,
          "y": 368.9,
          "pinned": false
        },
        "term:Intertropical Convergence Zone": {
          "x": 482.35,
          "y": 195.86,
          "pinned": false
        },
        "term:Subtropical highs": {
          "x": 617.75,
          "y": 337.63,
          "pinned": false
        },
        "term:Subpolar lows": {
          "x": 545.58,
          "y": 23.66,
          "pinned": false
        },
        "term:Polar highs": {
          "x": 422.12,
          "y": 29.27,
          "pinned": false
        },
        "term:Subtropical jet": {
          "x": 676.85,
          "y": 474.2,
          "pinned": false
        },
        "term:Polar-front jet": {
          "x": 817.42,
          "y": 497.57,
          "pinned": false
        },
        "term:Tropopause": {
          "x": 612.19,
          "y": 583.21,
          "pinned": false
        },
        "term:Rossby waves": {
          "x": 728.71,
          "y": 596.72,
          "pinned": false
        },
        "term:Coriolis effect": {
          "x": 383.07,
          "y": 357.57,
          "pinned": false
        },
        "term:Low-level convergence": {
          "x": 294.31,
          "y": 105.47,
          "pinned": false
        },
        "term:Subtropical subsidence": {
          "x": 718.54,
          "y": 199.68,
          "pinned": false
        },
        "term:Angular momentum": {
          "x": 767.96,
          "y": 360.57,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3994.31,
        "score": 3994.3055024754317
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T06:43:48.344Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "earths-global-winds",
      "puzzleRevision": "fnv1a32:c8d1ba71",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 766.52,
          "y": 500.99,
          "pinned": false
        },
        "cluster:1": {
          "x": 147.3,
          "y": 289.56,
          "pinned": false
        },
        "cluster:2": {
          "x": 912.7,
          "y": 289.56,
          "pinned": false
        },
        "cluster:3": {
          "x": 530,
          "y": 158.89,
          "pinned": false
        },
        "cluster:4": {
          "x": 293.48,
          "y": 500.99,
          "pinned": false
        }
      },
      "bridges": {
        "term:Coriolis effect": {
          "x": 965.26,
          "y": 447.32,
          "pinned": false
        },
        "term:Low-level convergence": {
          "x": 761.15,
          "y": 128.14,
          "pinned": false
        },
        "term:Subtropical subsidence": {
          "x": 338.65,
          "y": 276.23,
          "pinned": false
        },
        "term:Angular momentum": {
          "x": 94.74,
          "y": 447.32,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Uneven solar heating",
          "Pressure-gradient force",
          "Buoyancy",
          "Surface friction"
        ],
        "cluster:1": [
          "Hadley cell",
          "Polar cell",
          "Ferrel cell"
        ],
        "cluster:2": [
          "Trade winds",
          "Prevailing westerlies",
          "Polar easterlies"
        ],
        "cluster:3": [
          "Intertropical Convergence Zone",
          "Subtropical highs",
          "Subpolar lows",
          "Polar highs"
        ],
        "cluster:4": [
          "Subtropical jet",
          "Polar-front jet",
          "Tropopause",
          "Rossby waves"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Surface friction",
          "Uneven solar heating",
          "Pressure-gradient force",
          "Buoyancy"
        ],
        "cluster:1": [
          "Polar cell",
          "Ferrel cell",
          "Hadley cell"
        ],
        "cluster:2": [
          "Trade winds",
          "Prevailing westerlies",
          "Polar easterlies"
        ],
        "cluster:3": [
          "Subpolar lows",
          "Intertropical Convergence Zone",
          "Subtropical highs",
          "Polar highs"
        ],
        "cluster:4": [
          "Rossby waves",
          "Polar-front jet",
          "Subtropical jet",
          "Tropopause"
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
        "totalLength": 1038.406593284577
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:54:36.490Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "earths-global-winds",
      "puzzleRevision": "fnv1a32:c8d1ba71",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Uneven solar heating": {
          "x": 108,
          "y": 286.77
        },
        "term:Pressure-gradient force": {
          "x": 389.71,
          "y": 312.11
        },
        "term:Buoyancy": {
          "x": 113.39,
          "y": 147.14
        },
        "term:Surface friction": {
          "x": 172.48,
          "y": 37
        },
        "term:Hadley cell": {
          "x": 473.31,
          "y": 163.53
        },
        "term:Polar cell": {
          "x": 340.3,
          "y": 37
        },
        "term:Ferrel cell": {
          "x": 615.24,
          "y": 37
        },
        "term:Trade winds": {
          "x": 449.1,
          "y": 490.1
        },
        "term:Prevailing westerlies": {
          "x": 129.92,
          "y": 643
        },
        "term:Polar easterlies": {
          "x": 118.96,
          "y": 475
        },
        "term:Intertropical Convergence Zone": {
          "x": 607.58,
          "y": 597.91
        },
        "term:Subtropical highs": {
          "x": 728.25,
          "y": 332.33
        },
        "term:Subpolar lows": {
          "x": 957.63,
          "y": 634.73
        },
        "term:Polar highs": {
          "x": 797.58,
          "y": 636.99
        },
        "term:Subtropical jet": {
          "x": 751.5,
          "y": 137.35
        },
        "term:Polar-front jet": {
          "x": 951.12,
          "y": 52.17
        },
        "term:Tropopause": {
          "x": 983.5,
          "y": 312.49
        },
        "term:Rossby waves": {
          "x": 873.7,
          "y": 374.26
        },
        "term:Coriolis effect": {
          "x": 222.4,
          "y": 391.9
        },
        "term:Low-level convergence": {
          "x": 595.95,
          "y": 424.74
        },
        "term:Subtropical subsidence": {
          "x": 573.04,
          "y": 252.38
        },
        "term:Angular momentum": {
          "x": 758.38,
          "y": 57.04
        },
        "cluster:0": {
          "x": 236.87,
          "y": 209.48
        },
        "cluster:1": {
          "x": 476.37,
          "y": 76.37
        },
        "cluster:2": {
          "x": 286.69,
          "y": 551.65
        },
        "cluster:3": {
          "x": 799.68,
          "y": 498.76
        },
        "cluster:4": {
          "x": 885.83,
          "y": 206.12
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:54:26.223Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-27T09:53:47.733Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
