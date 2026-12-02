// Generated from content/puzzles/climate-and-livelihoods.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "climate-and-livelihoods",
  "title": "Climate and livelihoods across regions",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "climatology"
  },
  "info": {
    "text": "Regional patterns emerge from relationships among climate, ecosystems, livelihoods, and human adaptations; no single feature defines an entire region.",
    "links": [
      {
        "href": "wiki:Regional geography"
      }
    ],
    "citations": [
      {
        "title": "Mediterranean Region",
        "author": "Intergovernmental Panel on Climate Change",
        "publisher": "Climate Change 2022: Impacts, Adaptation and Vulnerability",
        "year": "2022",
        "pages": "Cross-Chapter Paper 4",
        "url": "https://www.ipcc.ch/report/ar6/wg2/chapter/ccp4/"
      },
      {
        "title": "Africa",
        "author": "Intergovernmental Panel on Climate Change",
        "publisher": "Climate Change 2022: Impacts, Adaptation and Vulnerability",
        "year": "2022",
        "pages": "Chapter 9",
        "url": "https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-9/"
      },
      {
        "title": "Basin Irrigation",
        "author": "Food and Agriculture Organization",
        "publisher": "Irrigation Water Management: Irrigation Methods",
        "pages": "Chapter 2",
        "url": "https://www.fao.org/4/s8684e/s8684e03.htm"
      },
      {
        "title": "Permafrost: A Building Problem in Alaska",
        "author": "University of Alaska Fairbanks Cooperative Extension Service",
        "url": "https://www.uaf.edu/ces/publications/database/housing/permafrost-building-problem.php"
      },
      {
        "title": "Polar Regions",
        "author": "Intergovernmental Panel on Climate Change",
        "publisher": "Climate Change 2022: Impacts, Adaptation and Vulnerability",
        "year": "2022",
        "pages": "Cross-Chapter Paper 6",
        "url": "https://www.ipcc.ch/report/ar6/wg2/chapter/ccp6/"
      }
    ]
  },
  "clusters": [
    {
      "id": "climate-and-ground-conditions",
      "name": "Climate and ground conditions",
      "color": "teal",
      "fact": "Regional climate and ground conditions differ in average temperature and precipitation, in when water arrives, how variable it is, and whether the ground remains frozen.",
      "terms": [
        "dry-summer climate",
        "seasonal monsoon",
        "variable semiarid rainfall",
        "permafrost"
      ],
      "seeds": [
        "seasonal monsoon",
        "permafrost"
      ],
      "termInfo": {
        "dry-summer climate": {
          "text": "A climate with dry summers and wetter cool seasons, characteristic of much of the Mediterranean Basin and several comparable regions elsewhere.",
          "links": [
            {
              "href": "wiki:Mediterranean climate"
            }
          ]
        },
        "seasonal monsoon": {
          "text": "A seasonal circulation pattern whose shifting winds produce strongly contrasting wet and dry periods.",
          "links": [
            {
              "href": "wiki:Monsoon of South Asia"
            }
          ]
        },
        "variable semiarid rainfall": {
          "text": "Limited rainfall concentrated in a short season and varying substantially from year to year and place to place.",
          "links": [
            {
              "href": "wiki:Sahel"
            }
          ]
        },
        "permafrost": {
          "text": "Ground that remains at or below freezing for at least two consecutive years.",
          "links": [
            {
              "href": "wiki:Permafrost"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Climate classification"
          }
        ]
      }
    },
    {
      "id": "vegetation-and-ecosystems",
      "name": "Vegetation and ecosystems",
      "color": "blue",
      "fact": "Vegetation reflects regional combinations of heat, water, soils, disturbance, and seasonality rather than climate alone.",
      "terms": [
        "sclerophyll vegetation",
        "monsoon forest",
        "Sahelian savanna",
        "Arctic tundra"
      ],
      "seeds": [
        "monsoon forest",
        "Arctic tundra"
      ],
      "termInfo": {
        "sclerophyll vegetation": {
          "text": "Evergreen vegetation with small, hard, often thick leaves that reduce water loss during seasonal drought.",
          "links": [
            {
              "href": "wiki:Sclerophyll"
            }
          ]
        },
        "monsoon forest": {
          "text": "A seasonal tropical forest in which many trees lose leaves during the dry part of the monsoon cycle.",
          "links": [
            {
              "href": "wiki:Seasonal tropical forest"
            }
          ]
        },
        "Sahelian savanna": {
          "text": "The semiarid transition of grasses, shrubs, and drought-tolerant trees between the Sahara and wetter savannas to the south.",
          "links": [
            {
              "href": "wiki:Sahel"
            }
          ]
        },
        "Arctic tundra": {
          "text": "A cold, largely treeless biome of low-growing plants across northern continental lands and islands.",
          "links": [
            {
              "href": "wiki:Tundra"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Biome"
          }
        ]
      }
    },
    {
      "id": "livelihoods",
      "name": "Livelihoods",
      "color": "amber",
      "fact": "Livelihoods respond to environmental opportunities and constraints, but they are also shaped by culture, history, technology, markets, and political institutions.",
      "terms": [
        "olive cultivation",
        "wet-rice agriculture",
        "mobile pastoralism",
        "reindeer herding"
      ],
      "seeds": [
        "wet-rice agriculture",
        "reindeer herding"
      ],
      "termInfo": {
        "olive cultivation": {
          "text": "The growing of olive trees for fruit and oil, a practice deeply embedded in Mediterranean landscapes and foodways.",
          "links": [
            {
              "href": "wiki:Olive"
            }
          ]
        },
        "wet-rice agriculture": {
          "text": "Rice cultivation in bunded, irrigated, rain-fed, or seasonally flooded fields where water is managed around the crop.",
          "links": [
            {
              "href": "wiki:Paddy field"
            }
          ]
        },
        "mobile pastoralism": {
          "text": "Livestock keeping in which herds move to make use of changing pasture and water resources.",
          "links": [
            {
              "href": "wiki:Pastoralism"
            }
          ]
        },
        "reindeer herding": {
          "text": "The management of semi-domesticated reindeer by several Indigenous and other northern communities across the circumpolar North.",
          "links": [
            {
              "href": "wiki:Reindeer herding"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Livelihood"
          }
        ]
      }
    },
    {
      "id": "adaptations-and-practices",
      "name": "Adaptations and practices",
      "color": "magenta",
      "fact": "People reshape and move through environments using accumulated knowledge, infrastructure, and institutions—from terraces and irrigation networks to seasonal routes and cold-region engineering.",
      "terms": [
        "terraced farming",
        "irrigation",
        "transhumance",
        "elevated foundations"
      ],
      "seeds": [
        "terraced farming",
        "irrigation"
      ],
      "termInfo": {
        "terraced farming": {
          "text": "Cultivation on level steps constructed across slopes to retain soil, manage runoff, and create workable fields.",
          "links": [
            {
              "href": "wiki:Terrace (earthworks)"
            }
          ]
        },
        "irrigation": {
          "text": "The managed application of water to crops through channels, pipes, pumps, reservoirs, or other systems.",
          "links": [
            {
              "href": "wiki:Irrigation"
            }
          ]
        },
        "transhumance": {
          "text": "The recurring seasonal movement of livestock between complementary grazing areas.",
          "links": [
            {
              "href": "wiki:Transhumance"
            }
          ]
        },
        "elevated foundations": {
          "text": "Building supports that raise a structure above frozen ground so outside air can circulate and reduce heat transfer into permafrost.",
          "links": [
            {
              "href": "wiki:Permafrost"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Human ecology"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "seasonality",
      "term": "seasonality",
      "clusters": [
        0,
        1
      ],
      "fact": "Seasonality links climate and ecosystems because recurring annual changes in rain, temperature, snow, and daylight structure plant growth and ecological activity.",
      "info": {
        "text": "Regular variation over the year in environmental conditions and biological or human activity.",
        "links": [
          {
            "href": "wiki:Seasonality"
          }
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "water-management",
      "term": "water management",
      "clusters": [
        0,
        3
      ],
      "fact": "Water management connects climate with adaptation by storing, redirecting, draining, or sharing water whose natural supply may be seasonal, scarce, or variable.",
      "info": {
        "text": "The planning and operation of systems that allocate, store, move, drain, or protect water.",
        "links": [
          {
            "href": "wiki:Water resource management"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "irrigation"
      ]
    },
    {
      "id": "land-use",
      "term": "land use",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "Land use links ecosystems, livelihoods, and adaptation because farming, grazing, settlement, and infrastructure both depend upon and transform regional landscapes.",
      "info": {
        "text": "The purposes and practices through which people occupy, manage, and transform land.",
        "links": [
          {
            "href": "wiki:Land use"
          }
        ]
      },
      "relationKind": "dynamic"
    }
  ],
  "lenses": [
    {
      "id": "mediterranean-dry-summer-landscapes",
      "prompt": "Which concepts on this board combine to characterize Mediterranean dry-summer agro-pastoral landscapes?",
      "explanation": "Many Mediterranean landscapes combine dry summers, drought-adapted vegetation, olive cultivation, terraced and irrigated fields, and seasonal livestock movement. These are representative relationships, not a claim that every place or livelihood around the basin is alike.",
      "targets": [
        "dry-summer climate",
        "sclerophyll vegetation",
        "olive cultivation",
        "terraced farming",
        "irrigation",
        "transhumance"
      ],
      "reasons": {
        "dry-summer climate": "Dry summers and wetter winters create a distinctive seasonal water regime around much of the basin.",
        "sclerophyll vegetation": "Small, hard evergreen leaves help many characteristic plants limit summer water loss.",
        "olive cultivation": "Olive growing has shaped Mediterranean landscapes, economies, and foodways for millennia.",
        "terraced farming": "Terraces make steep slopes cultivable and help manage soil and runoff.",
        "irrigation": "Managed water supplements rainfall during the long dry growing season.",
        "transhumance": "Seasonal movement between pastures is a longstanding part of Mediterranean agro-pastoral landscapes."
      }
    },
    {
      "id": "south-asian-monsoon-rice-landscapes",
      "prompt": "Which concepts on this board combine to characterize monsoon environments and rice-growing landscapes in South Asia?",
      "explanation": "Across parts of South Asia, monsoon seasonality shapes forests and farming calendars, while terraces, irrigation, and other forms of water management support rice cultivation across varied terrain and rainfall conditions. Like Mediterranean farming landscapes, these systems may use terraces and irrigation, but within a very different seasonal rainfall regime.",
      "targets": [
        "seasonal monsoon",
        "monsoon forest",
        "wet-rice agriculture",
        "terraced farming",
        "irrigation"
      ],
      "reasons": {
        "seasonal monsoon": "A strongly seasonal circulation supplies much of the region's annual rainfall.",
        "monsoon forest": "Seasonal tropical forests reflect alternating wet and dry periods associated with monsoon climates.",
        "wet-rice agriculture": "Bundled or flooded fields are a prominent agricultural landscape in South Asian plains and valleys.",
        "terraced farming": "Terraces extend cultivation onto slopes and can retain soil and water.",
        "irrigation": "Irrigation supplements variable rainfall and supports crop timing beyond a single rain event."
      }
    },
    {
      "id": "sahelian-mobile-pastoralism",
      "prompt": "Which concepts combine to characterize mobile livestock livelihoods in the Sahel's semiarid environment?",
      "explanation": "In the Sahel, rainfall and pasture vary strongly by season and location. Mobile pastoralism and transhumance allow some herding communities to follow changing water and forage resources across savanna and steppe landscapes.",
      "targets": [
        "variable semiarid rainfall",
        "Sahelian savanna",
        "mobile pastoralism",
        "transhumance",
        "seasonality"
      ],
      "reasons": {
        "variable semiarid rainfall": "Rain is limited, highly seasonal, and uneven across both years and locations.",
        "Sahelian savanna": "Grass, shrubs, and scattered drought-tolerant trees provide spatially and seasonally changing forage.",
        "mobile pastoralism": "Moving livestock helps herders use resources that are too variable for continuous grazing in one place.",
        "transhumance": "Herds follow recurring seasonal routes between complementary pasture and water sources.",
        "seasonality": "The timing of rain, vegetation growth, and dry periods structures movement and grazing decisions."
      }
    },
    {
      "id": "arctic-tundra-livelihoods",
      "prompt": "Which concepts combine to characterize tundra livelihoods and construction in Arctic permafrost regions?",
      "explanation": "Across parts of the Arctic, permafrost and tundra shape construction, while extreme seasonality structures ecological cycles and land-based livelihoods such as reindeer herding. Like Sahelian pastoral livelihoods, these systems respond to strong seasonality, but under very different thermal, ecological, and cultural conditions. These practices belong to particular northern peoples and places, not to every Arctic community.",
      "targets": [
        "permafrost",
        "Arctic tundra",
        "reindeer herding",
        "elevated foundations",
        "seasonality"
      ],
      "reasons": {
        "permafrost": "Permanently frozen ground affects drainage, vegetation, travel, and the stability of infrastructure.",
        "Arctic tundra": "Treeless tundra vegetation provides the regional ecological setting for many northern land-based activities.",
        "reindeer herding": "Several Indigenous and other northern communities maintain livelihoods and cultures centered on managed reindeer herds.",
        "elevated foundations": "Raising a heated building above frozen ground can reduce heat transfer and allow cold air to circulate underneath.",
        "seasonality": "Large annual changes in light, temperature, snow, and vegetation organize travel, grazing, and other activities."
      }
    },
    {
      "id": "shared-regional-features",
      "prompt": "Which concepts appeared in more than one of the preceding regional profiles?",
      "explanation": "These features recur across different regional profiles. Their shared appearance does not make the regions alike; it shows that similar practices or seasonal patterns can arise within different environmental and cultural systems.",
      "targets": [
        "terraced farming",
        "irrigation",
        "transhumance",
        "seasonality"
      ],
      "reasons": {
        "terraced farming": "Terracing appeared in both the Mediterranean and South Asian profiles.",
        "irrigation": "Managed crop water appeared in both dry-summer Mediterranean and monsoon-linked South Asian farming systems.",
        "transhumance": "Seasonal livestock movement appeared in both Mediterranean and Sahelian agro-pastoral settings.",
        "seasonality": "Strong annual cycles appeared in both Sahelian pastoral life and Arctic ecological and livelihood patterns."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "ancient-civilizations",
        "reason": "Examine how water, farming, and settlement supported early societies in particular regional environments.",
        "via": [
          "water management",
          "land use"
        ]
      },
      {
        "id": "economic-systems",
        "reason": "Contrast geographically situated livelihoods with systems that organize ownership, exchange, and public provision.",
        "via": [
          "livelihoods",
          "land use"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How people live with regional climates",
    "summary": "Compare the roles of rainfall timing, ecosystems, and local decisions in four regions.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "An annual rainfall total tells you how much water arrived. It leaves open when it arrived, how reliably it returns, and who can use it. Those questions help explain why similar amounts of rain can support different ecosystems and livelihoods.\n\nIn a **dry-summer climate** around the Mediterranean, much rain falls outside the hottest months. Some plants have tough leaves, a trait of **sclerophyll vegetation** that can help them endure dry periods. **Olive cultivation** is one established livelihood. **Terraced farming** can make steep slopes workable, while choices about irrigation depend on water supply, labor, and local institutions.\n\nA **seasonal monsoon** brings much of the annual rain during part of the year in many places. In parts of Asia, that timing supports **wet-rice agriculture**, while terraces, canals, and rules for sharing water can help farmers manage uneven supply. **Monsoon forest** refers to forest shaped in part by that seasonal cycle. Clearing or cultivating land can change the vegetation that remains.\n\nIn the **Sahel**, rainfall varies considerably between places and years. Where pasture is seasonal, **mobile pastoralism** can let herders move animals toward available water and grazing. **Transhumance** is regular seasonal movement between grazing areas. Access to routes and pasture depends on agreements and land rights as well as rain.\n\nIn some northern regions, **permafrost** is ground that remains at or below freezing for at least two consecutive years. **Arctic tundra** has a short growing season, and some communities practice **reindeer herding** across seasonal ranges. Where buildings stand on frozen ground, elevated foundations can help limit the heat they transfer into it. In every region, **land use** and **water management** depend on both the opportunities an environment offers and the choices people can make within it."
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
      "puzzleId": "climate-and-livelihoods",
      "puzzleRevision": "fnv1a32:5265913e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dry-summer climate": {
          "x": 164.67,
          "y": 561.97,
          "pinned": false
        },
        "term:seasonal monsoon": {
          "x": 241.83,
          "y": 427.43,
          "pinned": false
        },
        "term:variable semiarid rainfall": {
          "x": 141.57,
          "y": 277.58,
          "pinned": false
        },
        "term:permafrost": {
          "x": 112.22,
          "y": 436.29,
          "pinned": false
        },
        "term:sclerophyll vegetation": {
          "x": 544.56,
          "y": 132.05,
          "pinned": false
        },
        "term:monsoon forest": {
          "x": 421.51,
          "y": 236.5,
          "pinned": false
        },
        "term:Sahelian savanna": {
          "x": 381.78,
          "y": 91.79,
          "pinned": false
        },
        "term:Arctic tundra": {
          "x": 293.65,
          "y": 199.73,
          "pinned": false
        },
        "term:olive cultivation": {
          "x": 810.71,
          "y": 317.77,
          "pinned": false
        },
        "term:wet-rice agriculture": {
          "x": 648.53,
          "y": 345.57,
          "pinned": false
        },
        "term:mobile pastoralism": {
          "x": 715.11,
          "y": 191.66,
          "pinned": false
        },
        "term:reindeer herding": {
          "x": 760.95,
          "y": 461.35,
          "pinned": false
        },
        "term:terraced farming": {
          "x": 493.76,
          "y": 391.37,
          "pinned": false
        },
        "term:irrigation": {
          "x": 371.49,
          "y": 435.22,
          "pinned": false
        },
        "term:transhumance": {
          "x": 451.61,
          "y": 520.89,
          "pinned": false
        },
        "term:elevated foundations": {
          "x": 600.17,
          "y": 512.71,
          "pinned": false
        },
        "term:seasonality": {
          "x": 322.33,
          "y": 319.96,
          "pinned": false
        },
        "term:water management": {
          "x": 319.57,
          "y": 554.31,
          "pinned": false
        },
        "term:land use": {
          "x": 532.62,
          "y": 274.04,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3304.85,
        "score": 3304.853902335454
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:30:16.233Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "climate-and-livelihoods",
      "puzzleRevision": "fnv1a32:5265913e",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 801.4,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 211.19,
          "pinned": false
        },
        "cluster:2": {
          "x": 248.6,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 584.81,
          "pinned": false
        }
      },
      "bridges": {
        "term:seasonality": {
          "x": 626.43,
          "y": 341.36,
          "pinned": false
        },
        "term:water management": {
          "x": 608.05,
          "y": 436.25,
          "pinned": false
        },
        "term:land use": {
          "x": 432.87,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "dry-summer climate",
          "seasonal monsoon",
          "variable semiarid rainfall",
          "permafrost"
        ],
        "cluster:1": [
          "sclerophyll vegetation",
          "monsoon forest",
          "Sahelian savanna",
          "Arctic tundra"
        ],
        "cluster:2": [
          "olive cultivation",
          "wet-rice agriculture",
          "mobile pastoralism",
          "reindeer herding"
        ],
        "cluster:3": [
          "terraced farming",
          "irrigation",
          "transhumance",
          "elevated foundations"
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
        "totalLength": 483.7065462669283
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:30:18.802Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "climate-and-livelihoods",
      "puzzleRevision": "fnv1a32:5265913e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:dry-summer climate": {
          "x": 300,
          "y": 22
        },
        "term:seasonal monsoon": {
          "x": 188.23,
          "y": 135.09
        },
        "term:variable semiarid rainfall": {
          "x": 503.69,
          "y": 22
        },
        "term:permafrost": {
          "x": 155.85,
          "y": 22
        },
        "term:sclerophyll vegetation": {
          "x": 860.93,
          "y": 420.85
        },
        "term:monsoon forest": {
          "x": 546.49,
          "y": 248.46
        },
        "term:Sahelian savanna": {
          "x": 889.6,
          "y": 240.97
        },
        "term:Arctic tundra": {
          "x": 799.11,
          "y": 126.87
        },
        "term:olive cultivation": {
          "x": 502.26,
          "y": 474.25
        },
        "term:wet-rice agriculture": {
          "x": 670.81,
          "y": 469.95
        },
        "term:mobile pastoralism": {
          "x": 778.51,
          "y": 598
        },
        "term:reindeer herding": {
          "x": 447.45,
          "y": 598
        },
        "term:terraced farming": {
          "x": 294.51,
          "y": 598
        },
        "term:irrigation": {
          "x": 469.67,
          "y": 349.52
        },
        "term:transhumance": {
          "x": 154.38,
          "y": 574.41
        },
        "term:elevated foundations": {
          "x": 102.3,
          "y": 428.28
        },
        "term:seasonality": {
          "x": 623.48,
          "y": 138.24
        },
        "term:water management": {
          "x": 188.66,
          "y": 284.77
        },
        "term:land use": {
          "x": 576.4,
          "y": 364.49
        },
        "cluster:0": {
          "x": 370.52,
          "y": 199.44
        },
        "cluster:1": {
          "x": 715.14,
          "y": 280.8
        },
        "cluster:2": {
          "x": 583.34,
          "y": 594.36
        },
        "cluster:3": {
          "x": 317.02,
          "y": 419.33
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:30:21.255Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:30:13.678Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
