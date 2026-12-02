// Generated from content/puzzles/climate-change-and-the-atmosphere.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "climate-change-and-the-atmosphere",
  "title": "A Changing Atmosphere",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "climatology"
  },
  "info": {
    "text": "How climate change reshapes atmospheric temperature, moisture, winds, and the conditions that produce weather extremes.",
    "citations": [
      {
        "title": "Atmospheric Temperature Trends, 1979–2005",
        "author": "NASA",
        "url": "https://science.nasa.gov/earth/earth-observatory/atmospheric-temperature-trends-1979-2005-7839/"
      },
      {
        "title": "NASA Satellites See Upper Atmosphere Cooling and Contracting Due to Climate Change",
        "author": "NASA",
        "url": "https://www.nasa.gov/general/nasa-satellites-see-upper-atmosphere-cooling-and-contracting-due-to-climate-change/"
      },
      {
        "title": "Steamy Relationships: How Atmospheric Water Vapor Amplifies Earth’s Greenhouse Effect",
        "author": "NASA",
        "url": "https://science.nasa.gov/earth/climate-change/steamy-relationships-how-atmospheric-water-vapor-amplifies-earths-greenhouse-effect/"
      },
      {
        "title": "Climate Change 2021: The Physical Science Basis, Chapter 11 — Weather and Climate Extreme Events in a Changing Climate",
        "author": "IPCC",
        "year": "2021",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-11/"
      },
      {
        "title": "Climate Change 2021: The Physical Science Basis, Chapter 4 — Future Global Climate",
        "author": "IPCC",
        "year": "2021",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-4/"
      },
      {
        "title": "Climate Change 2021: The Physical Science Basis, Chapter 8 — Water Cycle Changes",
        "author": "IPCC",
        "year": "2021",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-8/"
      }
    ]
  },
  "clusters": [
    {
      "id": "vertical",
      "name": "Changes with Height",
      "color": "teal",
      "fact": "The lower atmosphere warms while higher layers can cool. Cooling in the thin mesosphere also contracts the air, lowering the height of surfaces of a given pressure.",
      "terms": [
        "Tropospheric warming",
        "Stratospheric cooling",
        "Mesospheric contraction"
      ],
      "seeds": [
        "Tropospheric warming",
        "Stratospheric cooling"
      ],
      "termInfo": {
        "Tropospheric warming": "Long-term warming in the lowest atmospheric layer.",
        "Stratospheric cooling": "Long-term cooling above the troposphere, influenced by greenhouse gases and changes in ozone.",
        "Mesospheric contraction": "A reduction in the vertical thickness of the mesosphere as it cools."
      },
      "info": {
        "links": [
          {
            "href": "https://science.nasa.gov/earth/earth-observatory/atmospheric-temperature-trends-1979-2005-7839/",
            "label": "Atmospheric Temperature Trends, 1979–2005"
          },
          {
            "href": "https://www.nasa.gov/general/nasa-satellites-see-upper-atmosphere-cooling-and-contracting-due-to-climate-change/",
            "label": "NASA Satellites See Upper Atmosphere Cooling and Contracting Due to Climate Change"
          }
        ]
      }
    },
    {
      "id": "moisture",
      "name": "Moisture and Evaporation",
      "color": "blue",
      "fact": "A warmer atmosphere can contain more vapor before saturation. Rising demand for evaporation can dry soils even where actual evaporation becomes limited by the water available.",
      "terms": [
        "Specific humidity",
        "Relative humidity",
        "Saturation vapor pressure",
        "Evaporative demand"
      ],
      "seeds": [
        "Specific humidity",
        "Relative humidity"
      ],
      "termInfo": {
        "Specific humidity": "Mass of water vapor divided by the total mass of moist air.",
        "Relative humidity": "Water vapor pressure expressed as a fraction of saturation vapor pressure at the same temperature.",
        "Saturation vapor pressure": "The vapor pressure at equilibrium with liquid water or ice at a specified temperature.",
        "Evaporative demand": "The atmosphere’s potential to draw water from surfaces, shaped by temperature, humidity, radiation, and wind."
      },
      "info": {
        "links": [
          {
            "href": "https://science.nasa.gov/earth/climate-change/steamy-relationships-how-atmospheric-water-vapor-amplifies-earths-greenhouse-effect/",
            "label": "Steamy Relationships: How Atmospheric Water Vapor Amplifies Earth’s Greenhouse Effect"
          },
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-8/",
            "label": "Climate Change 2021: The Physical Science Basis, Chapter 8 — Water Cycle Changes"
          }
        ]
      }
    },
    {
      "id": "hazards",
      "name": "Weather and Water Extremes",
      "color": "amber",
      "fact": "Warming raises heat extremes and increases the moisture available for intense rainfall. Stronger evaporative demand can also worsen soil drying. Regional outcomes depend on circulation and water supply.",
      "terms": [
        "Heat extremes",
        "Heavy precipitation",
        "Humid heat",
        "Soil-moisture drought"
      ],
      "seeds": [
        "Heat extremes",
        "Heavy precipitation"
      ],
      "termInfo": {
        "Heat extremes": "Unusually high temperatures for a place and season.",
        "Heavy precipitation": "Rain or snow falling at unusually high intensity or in unusually large amounts.",
        "Humid heat": "Hot conditions combined with moisture that limits evaporative cooling.",
        "Soil-moisture drought": "An unusually low supply of water in the soil, affecting plants and surface energy exchange."
      },
      "info": {
        "links": [
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-11/",
            "label": "Climate Change 2021: The Physical Science Basis, Chapter 11 — Weather and Climate Extreme Events in a Changing Climate"
          }
        ]
      }
    },
    {
      "id": "circulation",
      "name": "Geographical Changes",
      "color": "magenta",
      "fact": "Uneven warming changes the temperature contrasts that influence global winds. Tropical circulation and preferred storm routes can shift, with responses that differ by region, height, and season.",
      "terms": [
        "Arctic amplification",
        "Hadley-cell expansion",
        "Storm-track shifts"
      ],
      "seeds": [
        "Arctic amplification",
        "Hadley-cell expansion"
      ],
      "termInfo": {
        "Arctic amplification": "The Arctic warming faster than the global average.",
        "Hadley-cell expansion": "A poleward widening of the tropical overturning circulation.",
        "Storm-track shifts": "Changes in the preferred geographical paths of traveling weather systems."
      },
      "info": {
        "links": [
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-4/",
            "label": "Climate Change 2021: The Physical Science Basis, Chapter 4 — Future Global Climate"
          },
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-8/",
            "label": "Climate Change 2021: The Physical Science Basis, Chapter 8 — Water Cycle Changes"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "Water vapor feedback",
      "clusters": [
        0,
        1
      ],
      "fact": "Tropospheric warming allows atmospheric water vapor to increase where moisture is available. The added vapor absorbs infrared radiation and amplifies warming.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Tropospheric warming",
        "Specific humidity"
      ],
      "direction": {
        "kind": "bidirectional"
      }
    },
    {
      "term": "Clausius–Clapeyron relation",
      "clusters": [
        1,
        2
      ],
      "fact": "Saturation vapor pressure rises by roughly 7% per degree Celsius around typical surface temperatures. This helps explain why a warmer, sufficiently moist atmosphere can supply heavier precipitation. Local rainfall also depends on circulation.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Saturation vapor pressure",
        "Heavy precipitation"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "term": "Soil-moisture feedback",
      "clusters": [
        1,
        2
      ],
      "fact": "Greater evaporative demand can dry soil. Once water supply limits evaporation, more surface energy heats the air, intensifying heat and potentially increasing evaporative demand further.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Evaporative demand",
        "Heat extremes"
      ],
      "direction": {
        "kind": "bidirectional"
      }
    },
    {
      "term": "Temperature gradients",
      "clusters": [
        0,
        3
      ],
      "fact": "Changes in warming with latitude and height alter the temperature gradients that influence jets and storm tracks. Arctic near-surface warming and tropical upper-tropospheric warming can favor competing circulation responses.",
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "cooling-aloft",
      "prompt": "Which named changes involve long-term cooling or the contraction that follows it in layers above the troposphere?",
      "explanation": "The stratosphere has cooled, and cooling can contract the mesosphere. The response to changing greenhouse gases depends on height and the local radiation balance.",
      "targets": [
        "Stratospheric cooling",
        "Mesospheric contraction"
      ],
      "reasons": {
        "Stratospheric cooling": "A cooling trend in the layer above the troposphere.",
        "Mesospheric contraction": "Cooling reduces the thickness of this higher layer."
      }
    },
    {
      "id": "humidity-measures",
      "prompt": "Select the humidity measure that reports water-vapor mass fraction and the measure that reports proximity to saturation.",
      "explanation": "Specific humidity measures how much vapor is present by mass. Relative humidity compares vapor pressure with its temperature-dependent saturation value.",
      "targets": [
        "Specific humidity",
        "Relative humidity"
      ],
      "reasons": {
        "Specific humidity": "Reports vapor mass per mass of moist air.",
        "Relative humidity": "Reports proximity to saturation at the current temperature."
      }
    },
    {
      "id": "drying-heat",
      "prompt": "When dry soil runs short of water for evaporation, select the named feedback and the temperature extreme that reduced evaporative cooling can intensify.",
      "explanation": "As evaporation becomes water-limited, more available energy heats the surface and air. This is one pathway through which soil drying can reinforce extreme heat.",
      "targets": [
        "Soil-moisture feedback",
        "Heat extremes"
      ],
      "reasons": {
        "Soil-moisture feedback": "Connects drying soil with reduced evaporative cooling and stronger heat.",
        "Heat extremes": "Can intensify when more surface energy heats the air."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "earths-atmosphere",
        "reason": "Revisit how pressure, clouds, and infrared radiation work before following their response to climate change."
      },
      {
        "id": "earths-global-winds",
        "reason": "Trace the circulation cells and jet streams whose behavior depends on temperature contrasts across Earth."
      },
      {
        "id": "climate-change-and-manufactured-doubt",
        "reason": "Examine the independent evidence for climate change and how organized doubt distorts its interpretation."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Climate change through the depth of the atmosphere",
    "summary": "Connect temperature changes aloft with moisture, intense rainfall, drying soils, and shifting circulation.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Climate change alters the air through which weather develops. Added greenhouse gases change radiation, warming the surface and lower atmosphere. That warming changes the amount of moisture available, the demand for evaporation, and the temperature differences that help organize winds. You can follow these connections from atmospheric physics to rain, drought, and heat.\r\n\r\n## A changing vertical profile\r\n\r\n**Tropospheric warming** is the long-term temperature increase in the lowest atmospheric layer. Higher up, **stratospheric cooling** appears in the temperature record. Increasing carbon dioxide changes the balance between absorption and emission of infrared radiation differently at different heights. Ozone depletion has also contributed to stratospheric cooling by reducing absorption of solar ultraviolet radiation.\r\n\r\nStill farther up, cooling can produce **mesospheric contraction**. NASA’s satellite analysis of the summer polar mesosphere found that surfaces of a given pressure moved downward as the air cooled and contracted. Carbon dioxide emits infrared radiation efficiently in this thin region, where much of that energy can escape to space. Measurements across several layers therefore reveal a changing vertical structure.\r\n\r\n## More moisture and stronger drying demand\r\n\r\n**Specific humidity** measures the mass of water vapor per mass of moist air. **Relative humidity** describes how close air is to saturation at its current temperature. The **saturation vapor pressure** increases as temperature rises. Around temperatures common near Earth’s surface, its increase is roughly 7% per degree Celsius.\r\n\r\nThat temperature dependence is described by the **Clausius–Clapeyron relation**. Where moisture is available, warmer conditions allow more vapor to accumulate before saturation. Globally, atmospheric moisture increases with warming, while relative humidity can behave differently across regions.\r\n\r\nMore vapor also changes radiation. Through **water vapor feedback**, warming increases atmospheric water vapor, which absorbs additional infrared radiation and amplifies warming. Evaporation and condensation continually adjust the vapor supply.\r\n\r\n**Evaporative demand** describes the atmosphere’s potential to draw water from soil, vegetation, and water surfaces. Temperature, humidity, sunlight, and wind all matter. Demand can rise while actual evaporation falls once the soil has become too dry to supply water.\r\n\r\n## How the changes reach everyday weather\r\n\r\nAn atmosphere with more water vapor provides more moisture for **heavy precipitation** when air rises and condenses. The increase in saturation vapor pressure gives a useful physical starting point for understanding intense rain. Local storm dynamics and moisture supply determine the actual rainfall response.\r\n\r\nMeanwhile, increased evaporative demand can contribute to **soil-moisture drought**. These changes can occur in the same region at different times. A brief downpour can produce rapid runoff, followed by a long dry interval with strong evaporative demand.\r\n\r\n::: {.sidebar .example}\r\nImagine two summers with similar total rainfall. In one, modest showers arrive regularly. In the other, much of the rain falls in a few intense storms separated by long hot intervals. Plants and soil can experience very different water supplies even though the seasonal rainfall totals match.\r\n:::\r\n\r\nWarming also makes **heat extremes** more frequent and intense. Dry soils can reinforce hot conditions through **soil-moisture feedback**. When less available energy goes into evaporating water, more can heat the surface and nearby air. **Humid heat** adds another challenge because high atmospheric moisture limits the evaporation of sweat. Its severity depends on both temperature and humidity.\r\n\r\n## Winds respond to differences in warming\r\n\r\nWarming has a geographical pattern. **Arctic amplification** describes the Arctic warming faster than the global average. It reduces the near-surface temperature contrast between the Arctic and lower latitudes. Higher in the troposphere, tropical warming can strengthen the equator-to-pole temperature contrast. Both changes matter for circulation.\r\n\r\nThe **Hadley-cell expansion** discussed in climate research is a widening of tropical overturning toward higher latitudes. **Storm-track shifts** describe changes in the preferred routes of traveling weather systems. These responses vary with hemisphere, season, and the forces affecting the atmosphere.\r\n\r\n**Temperature gradients** connect the pattern of warming with the winds. Changes at different heights can favor competing jet-stream responses. Regional circulation projections consequently have greater uncertainty than the broad expectation of warming and increasing atmospheric moisture. A particular cold spell or stalled weather pattern requires analysis of its location, season, and dynamics.\r\n\r\n::: {.note .insight}\r\nTo explain a changing weather hazard, ask both how temperature and moisture have changed and how the air is moving. The first tells you what conditions are available. The second helps explain where and when those conditions produce weather.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Codex (GPT-6 Astra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "star": {
      "schemaVersion": 1,
      "puzzleId": "climate-change-and-the-atmosphere",
      "puzzleRevision": "fnv1a32:77c46dd8",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Tropospheric warming": {
          "x": 752.01,
          "y": 150.73
        },
        "term:Stratospheric cooling": {
          "x": 691.33,
          "y": 61.89
        },
        "term:Mesospheric contraction": {
          "x": 481.92,
          "y": 80.05
        },
        "term:Specific humidity": {
          "x": 957.49,
          "y": 533.88
        },
        "term:Relative humidity": {
          "x": 688.2,
          "y": 388.95
        },
        "term:Saturation vapor pressure": {
          "x": 783.93,
          "y": 286.84
        },
        "term:Evaporative demand": {
          "x": 817.65,
          "y": 604.96
        },
        "term:Heat extremes": {
          "x": 470.34,
          "y": 628
        },
        "term:Heavy precipitation": {
          "x": 437.84,
          "y": 448.05
        },
        "term:Humid heat": {
          "x": 245.09,
          "y": 454.72
        },
        "term:Soil-moisture drought": {
          "x": 261.81,
          "y": 621.99
        },
        "term:Arctic amplification": {
          "x": 94.93,
          "y": 189.77
        },
        "term:Hadley-cell expansion": {
          "x": 244.06,
          "y": 113.57
        },
        "term:Storm-track shifts": {
          "x": 98.65,
          "y": 375.7
        },
        "term:Water vapor feedback": {
          "x": 950.04,
          "y": 225.85
        },
        "term:Clausius–Clapeyron relation": {
          "x": 483.24,
          "y": 353.66
        },
        "term:Soil-moisture feedback": {
          "x": 640.98,
          "y": 540.47
        },
        "term:Temperature gradients": {
          "x": 420.48,
          "y": 272.61
        },
        "cluster:0": {
          "x": 530.39,
          "y": 169.18
        },
        "cluster:1": {
          "x": 800.73,
          "y": 459.41
        },
        "cluster:2": {
          "x": 348.72,
          "y": 535.49
        },
        "cluster:3": {
          "x": 196.48,
          "y": 288.42
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T06:59:58.929Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "climate-change-and-the-atmosphere",
      "puzzleRevision": "fnv1a32:77c46dd8",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Tropospheric warming": {
          "x": 351.43,
          "y": 356.92,
          "pinned": false
        },
        "term:Stratospheric cooling": {
          "x": 174.34,
          "y": 352.76,
          "pinned": false
        },
        "term:Mesospheric contraction": {
          "x": 262.36,
          "y": 517.29,
          "pinned": false
        },
        "term:Specific humidity": {
          "x": 348.86,
          "y": 58.84,
          "pinned": false
        },
        "term:Relative humidity": {
          "x": 193.77,
          "y": 57.34,
          "pinned": false
        },
        "term:Saturation vapor pressure": {
          "x": 459.65,
          "y": 201.08,
          "pinned": false
        },
        "term:Evaporative demand": {
          "x": 502.93,
          "y": 23,
          "pinned": false
        },
        "term:Heat extremes": {
          "x": 782.06,
          "y": 200.46,
          "pinned": false
        },
        "term:Heavy precipitation": {
          "x": 833.53,
          "y": 340.07,
          "pinned": false
        },
        "term:Humid heat": {
          "x": 837.74,
          "y": 93.66,
          "pinned": false
        },
        "term:Soil-moisture drought": {
          "x": 937.15,
          "y": 200.14,
          "pinned": false
        },
        "term:Arctic amplification": {
          "x": 539.39,
          "y": 657,
          "pinned": false
        },
        "term:Hadley-cell expansion": {
          "x": 629.63,
          "y": 504.64,
          "pinned": false
        },
        "term:Storm-track shifts": {
          "x": 707.08,
          "y": 656.91,
          "pinned": false
        },
        "term:Water vapor feedback": {
          "x": 269.91,
          "y": 203.21,
          "pinned": false
        },
        "term:Clausius–Clapeyron relation": {
          "x": 643.68,
          "y": 305.93,
          "pinned": false
        },
        "term:Soil-moisture feedback": {
          "x": 657.23,
          "y": 103.23,
          "pinned": false
        },
        "term:Temperature gradients": {
          "x": 449.1,
          "y": 504.69,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3710.94,
        "score": 3710.935421432293
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-01T07:01:03.171Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "climate-change-and-the-atmosphere",
      "puzzleRevision": "fnv1a32:77c46dd8",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 682.72,
          "y": 518.96,
          "pinned": false
        },
        "cluster:1": {
          "x": 486.48,
          "y": 163.02,
          "pinned": true
        },
        "cluster:2": {
          "x": 161.29,
          "y": 418.81,
          "pinned": false
        },
        "cluster:3": {
          "x": 893.7,
          "y": 222.08,
          "pinned": true
        }
      },
      "bridges": {
        "term:Water vapor feedback": {
          "x": 540.72,
          "y": 373.87,
          "pinned": false
        },
        "term:Clausius–Clapeyron relation": {
          "x": 143.64,
          "y": 245.88,
          "pinned": false
        },
        "term:Soil-moisture feedback": {
          "x": 365.37,
          "y": 337.73,
          "pinned": false
        },
        "term:Temperature gradients": {
          "x": 723.66,
          "y": 354.2,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Tropospheric warming",
          "Stratospheric cooling",
          "Mesospheric contraction"
        ],
        "cluster:1": [
          "Specific humidity",
          "Relative humidity",
          "Saturation vapor pressure",
          "Evaporative demand"
        ],
        "cluster:2": [
          "Heat extremes",
          "Heavy precipitation",
          "Humid heat",
          "Soil-moisture drought"
        ],
        "cluster:3": [
          "Arctic amplification",
          "Hadley-cell expansion",
          "Storm-track shifts"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Tropospheric warming",
          "Mesospheric contraction",
          "Stratospheric cooling"
        ],
        "cluster:1": [
          "Relative humidity",
          "Saturation vapor pressure",
          "Evaporative demand",
          "Specific humidity"
        ],
        "cluster:2": [
          "Heat extremes",
          "Heavy precipitation",
          "Soil-moisture drought",
          "Humid heat"
        ],
        "cluster:3": [
          "Storm-track shifts",
          "Hadley-cell expansion",
          "Arctic amplification"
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
        "totalLength": 1166.6455192075116
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-01T07:01:30.607Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-01T07:00:03.699Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
