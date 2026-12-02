// Generated from content/puzzles/flood-drought-and-population.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "flood-drought-and-population",
  "title": "Flood, Drought, and the Choices People Have",
  "category": "human-geography",
  "subcategories": {
    "human-geography": "population-geography"
  },
  "info": {
    "text": "How climate-amplified water hazards affect livelihoods, services, mobility, and the resources people need to recover.",
    "citations": [
      {
        "title": "Exposure",
        "author": "UNDRR",
        "url": "https://www.undrr.org/terminology/exposure"
      },
      {
        "title": "Vulnerability",
        "author": "UNDRR",
        "url": "https://www.undrr.org/terminology/vulnerability"
      },
      {
        "title": "Pakistan: Flood Damages and Economic Losses Over USD 30 billion and Reconstruction Needs Over USD 16 billion — New Assessment",
        "author": "World Bank",
        "year": "2022",
        "url": "https://www.worldbank.org/en/news/press-release/2022/10/28/pakistan-flood-damages-and-economic-losses-over-usd-30-billion-and-reconstruction-needs-over-usd-16-billion-new-assessme"
      },
      {
        "title": "Human-induced climate change increased drought severity in Horn of Africa",
        "author": "World Weather Attribution",
        "year": "2023",
        "url": "https://www.worldweatherattribution.org/human-induced-climate-change-increased-drought-severity-in-southern-horn-of-africa/"
      },
      {
        "title": "Compounding natural hazards and high vulnerability led to severe impacts from Horn of Africa flooding exacerbated by climate change and Indian Ocean Dipole",
        "author": "World Weather Attribution",
        "year": "2023",
        "url": "https://www.worldweatherattribution.org/climate-change-indian-ocean-dipole-compounding-natural-hazards-and-high-vulnerability-increased-severity-of-flooding-in-the-horn-of-africa/"
      },
      {
        "title": "Module 7: Climate change and migration — Resources",
        "author": "International Organization for Migration",
        "url": "https://wmr-educatorstoolkit.iom.int/module-7-climate-change-and-migration-resources"
      },
      {
        "title": "Social development and disaster risk reduction",
        "author": "UNDRR",
        "url": "https://www.undrr.org/inclusion/social-development"
      }
    ]
  },
  "clusters": [
    {
      "id": "risk",
      "name": "Unequal Disaster Risk",
      "color": "teal",
      "fact": "People in the path of the same hazard can face different consequences. Housing, income, services, and access to assistance shape both susceptibility to harm and the ability to respond.",
      "terms": [
        "Exposure",
        "Vulnerability",
        "Coping capacity"
      ],
      "seeds": [
        "Exposure",
        "Vulnerability"
      ],
      "termInfo": {
        "Exposure": "People and assets located where hazards can affect them.",
        "Vulnerability": "Conditions that increase susceptibility to harm.",
        "Coping capacity": "Available skills, resources, and institutions that help people manage adverse conditions."
      },
      "info": {
        "links": [
          {
            "href": "https://www.undrr.org/terminology/exposure",
            "label": "Exposure"
          },
          {
            "href": "https://www.undrr.org/terminology/vulnerability",
            "label": "Vulnerability"
          }
        ]
      }
    },
    {
      "id": "losses",
      "name": "Livelihoods and Essential Services",
      "color": "blue",
      "fact": "Flood and drought losses spread through household income, food supplies, water systems, and public services. The consequences can persist long after the initial hazard.",
      "terms": [
        "Crop failure",
        "Livestock losses",
        "Food insecurity",
        "Safe-water access",
        "Service disruption"
      ],
      "seeds": [
        "Crop failure",
        "Livestock losses"
      ],
      "termInfo": {
        "Crop failure": "A harvest lost or severely reduced, affecting food and farm income.",
        "Livestock losses": "Deaths or losses of animals that provide food, income, transport, or savings.",
        "Food insecurity": "Unreliable access to sufficient, safe, nutritious food.",
        "Safe-water access": "The ability to obtain water suitable for essential household uses without harmful contamination.",
        "Service disruption": "Interruption of systems such as roads, schools, clinics, electricity, and communications."
      },
      "info": {
        "links": [
          {
            "href": "https://www.worldbank.org/en/news/press-release/2022/10/28/pakistan-flood-damages-and-economic-losses-over-usd-30-billion-and-reconstruction-needs-over-usd-16-billion-new-assessme",
            "label": "Pakistan: Flood Damages and Economic Losses Over USD 30 billion and Reconstruction Needs Over USD 16 billion — New Assessment"
          },
          {
            "href": "https://www.worldweatherattribution.org/climate-change-indian-ocean-dipole-compounding-natural-hazards-and-high-vulnerability-increased-severity-of-flooding-in-the-horn-of-africa/",
            "label": "Compounding natural hazards and high vulnerability led to severe impacts from Horn of Africa flooding exacerbated by climate change and Indian Ocean Dipole"
          }
        ]
      }
    },
    {
      "id": "mobility",
      "name": "Movement and Constraints",
      "color": "amber",
      "fact": "A water crisis can force flight, encourage a search for work, or erode the resources needed to leave. Household choices depend on opportunities and constraints as well as the hazard.",
      "terms": [
        "Disaster displacement",
        "Labor migration",
        "Involuntary immobility"
      ],
      "seeds": [
        "Disaster displacement",
        "Labor migration"
      ],
      "termInfo": {
        "Disaster displacement": "Forced movement away from home because of a disaster or its immediate threat.",
        "Labor migration": "Movement to obtain work, which can be temporary, seasonal, or longer term.",
        "Involuntary immobility": "Wanting or needing to move while lacking the resources or practical means to do so."
      },
      "info": {
        "links": [
          {
            "href": "https://wmr-educatorstoolkit.iom.int/module-7-climate-change-and-migration-resources",
            "label": "Module 7: Climate change and migration — Resources"
          }
        ]
      }
    },
    {
      "id": "responses",
      "name": "Support for Recovery and Adaptation",
      "color": "magenta",
      "fact": "Timely information, financial support, dependable services, and alternative sources of income can protect lives and preserve choices. Their value depends on who can access them and how well they fit local needs.",
      "terms": [
        "Early warning",
        "Cash assistance",
        "Resilient infrastructure",
        "Livelihood diversification"
      ],
      "seeds": [
        "Early warning",
        "Cash assistance"
      ],
      "termInfo": {
        "Early warning": "Monitoring, communication, and preparedness that enable people to act before hazardous impacts.",
        "Cash assistance": "Money provided to help households meet needs and manage shocks.",
        "Resilient infrastructure": "Systems designed and managed to withstand hazards and restore essential services.",
        "Livelihood diversification": "Developing multiple sources of income to reduce dependence on a single activity."
      },
      "info": {
        "links": [
          {
            "href": "https://www.undrr.org/inclusion/social-development",
            "label": "Social development and disaster risk reduction"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "Distress asset sales",
      "clusters": [
        1,
        2
      ],
      "fact": "Selling productive assets to meet urgent needs can weaken future income and leave households unable to afford a move, contributing to involuntary immobility.",
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "Involuntary immobility"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "term": "Anticipatory action",
      "clusters": [
        0,
        3
      ],
      "fact": "Forecast-triggered support delivered before impacts can strengthen coping capacity. Early warnings become more useful when households receive resources in time to protect lives and livelihoods.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Coping capacity",
        "Early warning"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    },
    {
      "term": "Planned relocation",
      "clusters": [
        2,
        3
      ],
      "fact": "An organized move to a safer location can be an adaptation response. Its success depends on participation, housing, services, and viable livelihoods at the destination.",
      "info": "A supported relocation process can involve individuals, households, or communities.",
      "relationKind": "cross-cutting"
    }
  ],
  "lenses": [
    {
      "id": "risk-distinction",
      "prompt": "A settlement lies on a floodplain, and its houses are poorly built. Select the risk concept describing its location and the concept describing its susceptibility to damage.",
      "explanation": "Location in the flood’s path establishes exposure. Fragile housing increases vulnerability. Coping capacity concerns the resources available to respond.",
      "targets": [
        "Exposure",
        "Vulnerability"
      ],
      "reasons": {
        "Exposure": "The settlement is present in a hazard-prone location.",
        "Vulnerability": "Weak construction increases the likelihood of damage."
      }
    },
    {
      "id": "resources-to-move",
      "prompt": "A family sells its last productive animals to buy food and then cannot afford transport out of a hazardous area. Select the coping behavior and the resulting mobility constraint.",
      "explanation": "Selling assets can meet immediate needs while reducing future income. If the family wants to leave but cannot finance or arrange a move, it faces involuntary immobility.",
      "targets": [
        "Distress asset sales",
        "Involuntary immobility"
      ],
      "reasons": {
        "Distress asset sales": "Productive assets are sold to meet urgent needs.",
        "Involuntary immobility": "The family wants to move but lacks the means."
      }
    },
    {
      "id": "forecast-support",
      "prompt": "A flood forecast activates payments before the water arrives. Select the household support provided and the broader approach that links its timing to the forecast.",
      "explanation": "The payments are cash assistance. Delivering them before expected impacts using forecast triggers makes this an example of anticipatory action.",
      "targets": [
        "Cash assistance",
        "Anticipatory action"
      ],
      "reasons": {
        "Cash assistance": "Households receive money they can use to meet needs.",
        "Anticipatory action": "The forecast triggers support before the predicted impacts."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "climate-change-and-the-atmosphere",
        "reason": "Trace the atmospheric changes that increase the moisture available for heavy rain and the demand for evaporation."
      },
      {
        "id": "climate-and-livelihoods",
        "reason": "Compare how climate and water availability shape livelihoods across regions before considering what happens when those conditions change."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Water hazards, livelihoods, and the ability to choose",
    "summary": "Follow flood and drought impacts through household resources, public services, movement, and adaptation, with examples from Pakistan and the Horn of Africa.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "A flood can destroy a home overnight. Drought can gradually exhaust a household’s crops, livestock, savings, and access to water. Both can change where people live and how they make a living. Human geography follows these effects through places, institutions, and unequal access to resources.\r\n\r\n## From a water hazard to human harm\r\n\r\nClimate change can intensify heavy rainfall and increase drying through greater evaporative demand. Local flooding also depends on drainage, land use, river management, and the amount of water already in the soil. Drought impacts depend on rainfall, temperature, water withdrawals, and the ability to store and distribute water. Event-attribution studies assess how human-caused warming changes a particular hazard’s likelihood or severity.\r\n\r\n**Exposure** means people, homes, farmland, or infrastructure are present where a hazard can reach them. **Vulnerability** describes conditions that make harm more likely, such as fragile housing, insecure income, or poor access to safe water. **Coping capacity** is the ability to use available resources and services to manage adverse conditions. A household with accessible transport, savings, and nearby relatives may have more options during a flood than another household on the same street.\r\n\r\nThese conditions are shaped by decisions about housing, public investment, land access, and social protection. They can change over time. The geography of a disaster includes both the reach of the water hazard and the distribution of resources for surviving it.\r\n\r\n## Losses continue after the water recedes\r\n\r\n**Crop failure** can remove both food and income. **Livestock losses** can take away milk, transport, savings, and a means of earning a living. When farms and markets are disrupted, **food insecurity** can spread to households that buy their food as well as those that grow it.\r\n\r\nFlooding can interrupt **safe-water access** by damaging pipes, wells, or sanitation systems. During drought, sources may dry up or become harder to reach. **Service disruption** extends the damage through roads, schools, clinics, electricity, and communications.\r\n\r\nAfter Pakistan’s 2022 floods, the joint damage and needs assessment described losses of housing, agriculture, and livestock alongside disease risks, rising food prices, and lost income. These connections help explain why recovery involves restoring livelihoods and services as well as repairing buildings.\r\n\r\n::: {.sidebar .example}\r\nIn the Horn of Africa, prolonged drought was followed by severe flooding in late 2023. World Weather Attribution found that warming worsened drought through increased evaporative demand. Its later analysis found that human-caused warming and the Indian Ocean Dipole contributed to the heavy rainfall. Floods then struck communities already weakened by livestock deaths, crop losses, and hunger. The sequence reduced their resources for responding to the next shock.\r\n:::\r\n\r\n## Moving, staying, and losing the ability to choose\r\n\r\n**Disaster displacement** is movement forced by a disaster or an immediate threat. It may be temporary or prolonged. **Labor migration** can help a household replace income lost from farming, sometimes through seasonal work. Movement depends on employment, transport, social networks, family responsibilities, and resources.\r\n\r\nSevere hardship can also produce **involuntary immobility**. People may want to leave but lack money, assistance, or a feasible destination. Staying can also be a deliberate choice grounded in community ties, land, culture, or a workable adaptation plan. Understanding a population’s situation requires asking about its options and preferences.\r\n\r\n**Distress asset sales** connect livelihood loss with reduced choices. Selling a productive animal or farming tool may pay for food today while reducing tomorrow’s income. Repeated losses can leave a household less able to recover or finance a move.\r\n\r\n## Protecting lives and preserving options\r\n\r\n**Early warning** combines hazard monitoring with timely, understandable information and preparations for action. **Cash assistance** can help households buy essentials, pay for transport, or retain productive assets. **Resilient infrastructure** aims to keep essential systems functioning through hazards and recover service quickly. **Livelihood diversification** spreads income across activities, reducing dependence on a single climate-sensitive source when realistic alternatives are available.\r\n\r\n**Anticipatory action** connects a warning to support delivered before the predicted impacts occur. Prearranged finance and clear triggers can turn a forecast into transport, supplies, or cash while there is still time to act. People need accessible warnings and practical means to use them.\r\n\r\n**Planned relocation** connects mobility with adaptation. It involves an organized move to a safer place and the rebuilding of lives there. Meaningful participation, viable livelihoods, housing, services, and cultural ties matter to its outcome. A destination can bring new risks or costs, so distance traveled alone tells us little about whether people are safer.\r\n\r\n::: {.note .insight}\r\nAsk three questions when comparing communities affected by a flood or drought. What has been lost? What resources and services remain? What choices do people have about rebuilding, changing livelihoods, or moving? These questions reveal how the same hazard can lead to very different futures.\r\n:::"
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
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "flood-drought-and-population",
      "puzzleRevision": "fnv1a32:f32e1438",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Exposure": {
          "x": 127.16,
          "y": 122.15,
          "pinned": false
        },
        "term:Vulnerability": {
          "x": 161.74,
          "y": 230.93,
          "pinned": false
        },
        "term:Coping capacity": {
          "x": 247.56,
          "y": 125.18,
          "pinned": false
        },
        "term:Crop failure": {
          "x": 804.96,
          "y": 445.39,
          "pinned": false
        },
        "term:Livestock losses": {
          "x": 716.24,
          "y": 548.71,
          "pinned": false
        },
        "term:Food insecurity": {
          "x": 810.26,
          "y": 312.46,
          "pinned": false
        },
        "term:Safe-water access": {
          "x": 934.45,
          "y": 394.23,
          "pinned": false
        },
        "term:Service disruption": {
          "x": 872,
          "y": 571.12,
          "pinned": false
        },
        "term:Disaster displacement": {
          "x": 514.18,
          "y": 131.4,
          "pinned": false
        },
        "term:Labor migration": {
          "x": 655.17,
          "y": 53,
          "pinned": false
        },
        "term:Involuntary immobility": {
          "x": 677.04,
          "y": 215.88,
          "pinned": false
        },
        "term:Early warning": {
          "x": 402.91,
          "y": 380.05,
          "pinned": false
        },
        "term:Cash assistance": {
          "x": 517.46,
          "y": 453.72,
          "pinned": false
        },
        "term:Resilient infrastructure": {
          "x": 238.51,
          "y": 386.61,
          "pinned": false
        },
        "term:Livelihood diversification": {
          "x": 366.91,
          "y": 547.06,
          "pinned": false
        },
        "term:Distress asset sales": {
          "x": 664.71,
          "y": 395.76,
          "pinned": false
        },
        "term:Anticipatory action": {
          "x": 351.26,
          "y": 240.51,
          "pinned": false
        },
        "term:Planned relocation": {
          "x": 525.77,
          "y": 301.85,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3099.17,
        "score": 3099.1665981707883
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:25:15.281Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "flood-drought-and-population",
      "puzzleRevision": "fnv1a32:f32e1438",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 861.3,
          "y": 348,
          "pinned": false
        },
        "cluster:1": {
          "x": 198.7,
          "y": 348,
          "pinned": false
        },
        "cluster:2": {
          "x": 530,
          "y": 185.56,
          "pinned": false
        },
        "cluster:3": {
          "x": 530,
          "y": 510.44,
          "pinned": false
        }
      },
      "bridges": {
        "term:Distress asset sales": {
          "x": 290.81,
          "y": 193.24,
          "pinned": false
        },
        "term:Anticipatory action": {
          "x": 675.75,
          "y": 381.18,
          "pinned": false
        },
        "term:Planned relocation": {
          "x": 513,
          "y": 348,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Exposure",
          "Vulnerability",
          "Coping capacity"
        ],
        "cluster:1": [
          "Crop failure",
          "Livestock losses",
          "Food insecurity",
          "Safe-water access",
          "Service disruption"
        ],
        "cluster:2": [
          "Disaster displacement",
          "Labor migration",
          "Involuntary immobility"
        ],
        "cluster:3": [
          "Early warning",
          "Cash assistance",
          "Resilient infrastructure",
          "Livelihood diversification"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Exposure",
          "Coping capacity",
          "Vulnerability"
        ],
        "cluster:1": [
          "Crop failure",
          "Livestock losses",
          "Service disruption",
          "Safe-water access",
          "Food insecurity"
        ],
        "cluster:2": [
          "Labor migration",
          "Involuntary immobility",
          "Disaster displacement"
        ],
        "cluster:3": [
          "Early warning",
          "Livelihood diversification",
          "Resilient infrastructure",
          "Cash assistance"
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
        "totalLength": 532.3499737106574
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T07:25:06.463Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "flood-drought-and-population",
      "puzzleRevision": "fnv1a32:f32e1438",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Exposure": {
          "x": 951.85,
          "y": 227.87
        },
        "term:Vulnerability": {
          "x": 948.6,
          "y": 446.69
        },
        "term:Coping capacity": {
          "x": 726.78,
          "y": 228.54
        },
        "term:Crop failure": {
          "x": 828.92,
          "y": 498.17
        },
        "term:Livestock losses": {
          "x": 779.38,
          "y": 628
        },
        "term:Food insecurity": {
          "x": 630.6,
          "y": 628
        },
        "term:Safe-water access": {
          "x": 478.54,
          "y": 628
        },
        "term:Service disruption": {
          "x": 314.06,
          "y": 621.1
        },
        "term:Disaster displacement": {
          "x": 136.15,
          "y": 536.03
        },
        "term:Labor migration": {
          "x": 117.25,
          "y": 350.24
        },
        "term:Involuntary immobility": {
          "x": 439.42,
          "y": 294.61
        },
        "term:Early warning": {
          "x": 569.08,
          "y": 197.02
        },
        "term:Cash assistance": {
          "x": 117.25,
          "y": 205.9
        },
        "term:Resilient infrastructure": {
          "x": 188.93,
          "y": 52
        },
        "term:Livelihood diversification": {
          "x": 670.89,
          "y": 52
        },
        "term:Distress asset sales": {
          "x": 432.58,
          "y": 480.88
        },
        "term:Anticipatory action": {
          "x": 839.59,
          "y": 146.96
        },
        "term:Planned relocation": {
          "x": 275.58,
          "y": 209.17
        },
        "cluster:0": {
          "x": 846.8,
          "y": 324.54
        },
        "cluster:1": {
          "x": 646.11,
          "y": 426.84
        },
        "cluster:2": {
          "x": 257.88,
          "y": 413.72
        },
        "cluster:3": {
          "x": 426.98,
          "y": 52
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T07:22:52.813Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-01T07:22:19.961Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
