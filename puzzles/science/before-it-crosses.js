// Generated from content/puzzles/before-it-crosses.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "before-it-crosses",
  "title": "Before it crosses",
  "category": "public-health",
  "info": {
    "text": "Pandemic prevention as one connected system: the conditions that bring species into contact, the steps by which a pathogen establishes itself in a new host, the means of noticing early, and the standing capacity that has to exist before any of the noticing can happen. The organising principle is One Health — the established position in the field that human, animal, and environmental health cannot usefully be assessed apart from one another.",
    "links": [
      {
        "href": "https://blog.majerus.us/vectors-7-the-next-one/",
        "label": "Vectors 7: The Next One"
      },
      {
        "href": "wiki:Public health",
        "label": "Public health"
      },
      {
        "href": "wiki:Epidemiology",
        "label": "Epidemiology"
      }
    ],
    "citations": [
      {
        "title": "One Health",
        "author": "World Health Organization",
        "url": "https://www.who.int/news-room/fact-sheets/detail/one-health"
      },
      {
        "title": "One Health Joint Plan of Action (2022–2026)",
        "author": "FAO, UNEP, WHO, and WOAH",
        "year": "2022",
        "url": "https://www.who.int/publications/b/66239"
      },
      {
        "title": "What Is Case Surveillance?",
        "author": "Centers for Disease Control and Prevention",
        "url": "https://www.cdc.gov/nndss/what-is-case-surveillance/"
      }
    ]
  },
  "clusters": [
    {
      "id": "conditions-that-create-contact",
      "name": "Conditions that create contact",
      "color": "teal",
      "fact": "Land use, farming, animal trade, and shifts in species ranges can change contact among people and animals. The effects on exposure depend on the conditions in each setting.",
      "terms": [
        "land-use change",
        "agricultural intensification",
        "wildlife trade",
        "range shift"
      ],
      "seeds": [
        "land-use change",
        "wildlife trade"
      ],
      "termInfo": {
        "land-use change": "Conversion of habitat for agriculture, settlement, or extraction, creating contact zones between people and wildlife that did not previously exist.",
        "agricultural intensification": "Concentrating animals at high density, which raises both transmission within a herd or flock and exposure among the people working with them.",
        "wildlife trade": "The capture, transport, and sale of live wild animals, bringing species into contact with each other and with humans outside their natural ranges.",
        "range shift": "Movement of animal populations into new territory as climate alters where they can live, producing novel encounters between species."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Ecosystem"
          }
        ]
      }
    },
    {
      "id": "how-a-pathogen-establishes-itself",
      "name": "How a pathogen establishes itself",
      "color": "blue",
      "fact": "An infection following spillover can stay isolated, produce limited onward spread, or lead to sustained transmission in the new population. Evidence from more than one case can help distinguish these patterns.",
      "terms": [
        "animal reservoir",
        "intermediate host",
        "reassortment",
        "sustained transmission"
      ],
      "seeds": [
        "animal reservoir",
        "sustained transmission"
      ],
      "termInfo": {
        "animal reservoir": "A species population in which a pathogen persists over time without causing the die-off that would end it.",
        "intermediate host": "A species in which a pathogen replicates on the way between reservoir and new host, sometimes acquiring the changes that make the next step possible.",
        "reassortment": "Exchange of genetic segments between two viruses infecting the same cell, capable of producing a novel combination in a single step.",
        "sustained transmission": "Continuing person-to-person spread without repeated reintroduction from an animal source."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Virus"
          }
        ]
      }
    },
    {
      "id": "noticing-early",
      "name": "Noticing early",
      "color": "amber",
      "fact": "Early recognition can give public-health teams more time to investigate and respond. Surveillance supports that recognition alongside prevention and preparedness.",
      "terms": [
        "field epidemiology",
        "genomic sequencing",
        "wastewater monitoring",
        "international reporting"
      ],
      "seeds": [
        "genomic sequencing",
        "field epidemiology"
      ],
      "termInfo": {
        "field epidemiology": "Investigation conducted where an outbreak is occurring, tracing cases and contacts on the ground rather than from aggregate data.",
        "genomic sequencing": "Reading a pathogen's genetic material to identify it, track its changes, and establish how samples relate to one another.",
        "wastewater monitoring": "Sampling sewage to detect pathogen presence across a whole population without requiring anyone to seek care first.",
        "international reporting": "The obligation and the channels by which a country notifies others of an event of potential international concern."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Epidemiology"
          }
        ]
      }
    },
    {
      "id": "capacity-that-must-exist-beforehand",
      "name": "Capacity that must exist beforehand",
      "color": "magenta",
      "fact": "Trained staff, functioning laboratory networks, reliable funding, and coordination agreements support ongoing surveillance. Existing capacity gives communities a base to build on during an emergency.",
      "terms": [
        "sustained funding",
        "trained workforce",
        "laboratory network",
        "coordination agreement"
      ],
      "seeds": [
        "sustained funding",
        "laboratory network"
      ],
      "termInfo": {
        "sustained funding": "Multi-year support that allows surveillance programmes to retain staff and maintain capability between emergencies.",
        "trained workforce": "Epidemiologists, veterinarians, and laboratory scientists whose training takes years and whose departure is not quickly reversed.",
        "laboratory network": "Distributed laboratories using compatible methods, so that results from different places can be compared rather than merely collected.",
        "coordination agreement": "Standing arrangements between countries and agencies governing how surveillance findings are shared and acted on."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Public health"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "spillover",
      "term": "spillover",
      "clusters": [
        0,
        1
      ],
      "fact": "Spillover is the transmission of an infectious agent from one species to another. Contact provides an opportunity for exposure. Evidence of infection in the new host establishes a crossing.",
      "info": {
        "text": "The transmission of a pathogen from an animal reservoir into a new host species, including humans.",
        "links": [
          {
            "href": "wiki:Spillover infection"
          }
        ]
      },
      "conceptId": "spillover",
      "relationKind": "dynamic",
      "idealTerms": [
        "wildlife trade",
        "animal reservoir"
      ]
    },
    {
      "id": "detection-window",
      "term": "detection window",
      "clusters": [
        1,
        2
      ],
      "fact": "The detection window is the interval between an event of interest and its recognition. Depending on the evidence available, surveillance can detect an isolated case or recognize a pattern of ongoing spread.",
      "info": "The time between a pathogen becoming transmissible in a population and its recognition by a surveillance system.",
      "conceptId": "detection-window",
      "relationKind": "dynamic",
      "idealTerms": [
        "sustained transmission",
        "genomic sequencing"
      ]
    },
    {
      "id": "primary-prevention",
      "term": "primary prevention",
      "clusters": [
        0,
        3
      ],
      "fact": "Primary prevention aims to reduce the chance of illness before it occurs. One Health brings together people who can address exposure risks and people who maintain surveillance and response capacity.",
      "info": {
        "text": "Intervening on the conditions that generate disease emergence, rather than on the outbreak once it has begun.",
        "links": [
          {
            "href": "wiki:Public health"
          }
        ]
      },
      "conceptId": "primary-prevention",
      "relationKind": "evaluation",
      "idealTerms": [
        "land-use change",
        "sustained funding"
      ]
    }
  ],
  "lenses": [
    {
      "id": "acting-before-human-infection",
      "prompt": "Which concepts describe action taken before any person is infected?",
      "explanation": "Most pandemic policy is response: treat, trace, vaccinate. Primary prevention acts upstream of all of it — at the point where the pathogen is still in the reservoir and the contact that would move it has not yet happened. It is the cheapest intervention available and the one most easily cut, because its successes are events that do not occur.",
      "targets": [
        "land-use change",
        "wildlife trade",
        "animal reservoir",
        "spillover",
        "primary prevention"
      ],
      "reasons": {
        "land-use change": "Clearing and converting habitat creates contact zones that did not previously exist.",
        "wildlife trade": "Moving and concentrating live animals manufactures encounters between species that would not otherwise meet.",
        "animal reservoir": "The population a pathogen persists in before any human is involved, and the place upstream monitoring looks.",
        "spillover": "The crossing itself — the moment prevention is trying to stop and detection is trying to catch.",
        "primary prevention": "Acting on the conditions that generate spillover rather than on the outbreak that follows it."
      }
    },
    {
      "id": "what-a-funding-decision-removes",
      "prompt": "Which concepts name capacity that must already exist before a novel pathogen appears, and cannot be assembled once it has?",
      "explanation": "Detection capacity is not a service that can be purchased during an emergency. Trained epidemiologists, working laboratories, sequencing capability, and the agreements that let findings cross borders all take years to build and can be dismantled in weeks. A decision to stop funding them is not a decision about a budget line; it is a decision about how long the next outbreak runs before anyone knows it has begun.",
      "targets": [
        "field epidemiology",
        "genomic sequencing",
        "laboratory network",
        "coordination agreement",
        "detection window"
      ],
      "reasons": {
        "field epidemiology": "Investigators have to be trained, placed, and trusted locally long before there is anything to investigate.",
        "genomic sequencing": "Sequencing capacity near the sample is what turns an unexplained illness into an identified pathogen.",
        "laboratory network": "Distributed laboratories with compatible methods are what allow results to be compared rather than merely collected.",
        "coordination agreement": "Standing agreements determine whether a finding in one country reaches the others in days or in months.",
        "detection window": "The interval between establishment and recognition — the thing all of the above exist to shorten."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "signals-and-regulation-in-the-body",
        "reason": "Look inside the host at the immune signalling a novel pathogen encounters once it has crossed."
      },
      {
        "id": "climate-and-livelihoods",
        "reason": "See the same land-use and climate drivers from the perspective of the people living in the affected regions."
      },
      {
        "id": "when-correction-fails",
        "reason": "Ask why a near miss so often produces a flurry of concern and then no durable change."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Spillover, early warning, and preparedness",
    "summary": "Distinguish a crossing between species from ongoing spread, and see why prevention and detection start before an emergency.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A report of an infection in a person can raise several different questions. How did the exposure happen? Is the case part of a pattern? What could reduce the chance of more cases? Public health can begin answering those questions before there is a large outbreak.\r\n\r\n**Spillover** occurs when an infectious agent passes from one species to another. An **animal reservoir** is an animal population in which the agent is maintained over time. In some situations, an **intermediate host** is another species that links the reservoir to the people who become exposed. Changes in land use, farming, animal trade, or where species live can change the kinds of contact among animals and people. How those changes affect risk depends on the setting. An isolated infection can occur without leading to **sustained transmission** in the new population.\r\n\r\n**Surveillance** helps distinguish isolated reports from a growing pattern. Field epidemiologists study who was affected, when, and where. Laboratory evidence, including **genomic sequencing**, can help relate findings across samples. **Wastewater monitoring** can offer a community-level signal for some infections. Different sources answer different questions. The **detection window** depends on which signs are visible and how quickly they can be recognized and reported. Reporting across regions and borders can connect observations that would otherwise remain separate.\r\n\r\n**Primary prevention** aims to reduce risk before illness occurs. The **One Health** approach connects human health, animal health, and the conditions they share. It calls for cooperation among people responsible for those different areas. Trained staff, functioning lab networks, reliable funding, and agreements about reporting give that cooperation a practical basis. Those capacities make it easier to recognize and investigate unusual findings early."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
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
      "puzzleId": "before-it-crosses",
      "puzzleRevision": "fnv1a32:c7c3e148",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:land-use change": {
          "x": 430.02,
          "y": 474.14,
          "pinned": false
        },
        "term:agricultural intensification": {
          "x": 574.41,
          "y": 587.27,
          "pinned": false
        },
        "term:wildlife trade": {
          "x": 552.8,
          "y": 408.28,
          "pinned": false
        },
        "term:range shift": {
          "x": 388.06,
          "y": 597,
          "pinned": false
        },
        "term:animal reservoir": {
          "x": 694.97,
          "y": 417.98,
          "pinned": false
        },
        "term:intermediate host": {
          "x": 846.86,
          "y": 413.55,
          "pinned": false
        },
        "term:reassortment": {
          "x": 771.4,
          "y": 530.7,
          "pinned": false
        },
        "term:sustained transmission": {
          "x": 763.02,
          "y": 264.7,
          "pinned": false
        },
        "term:field epidemiology": {
          "x": 445.52,
          "y": 301.4,
          "pinned": false
        },
        "term:genomic sequencing": {
          "x": 565.39,
          "y": 193.33,
          "pinned": false
        },
        "term:wastewater monitoring": {
          "x": 552.56,
          "y": 23,
          "pinned": false
        },
        "term:international reporting": {
          "x": 399.88,
          "y": 130.23,
          "pinned": false
        },
        "term:sustained funding": {
          "x": 259.39,
          "y": 233.81,
          "pinned": false
        },
        "term:trained workforce": {
          "x": 233,
          "y": 80.98,
          "pinned": false
        },
        "term:laboratory network": {
          "x": 110.26,
          "y": 180.86,
          "pinned": false
        },
        "term:coordination agreement": {
          "x": 136.17,
          "y": 352.91,
          "pinned": false
        },
        "term:spillover": {
          "x": 625.31,
          "y": 312.12,
          "pinned": false
        },
        "term:detection window": {
          "x": 696.65,
          "y": 110.69,
          "pinned": false
        },
        "term:primary prevention": {
          "x": 307.25,
          "y": 384.64,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3409.31,
        "score": 3409.3076213892186
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:47.887Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "before-it-crosses",
      "puzzleRevision": "fnv1a32:c7c3e148",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 573.65,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 222.35,
          "pinned": false
        },
        "cluster:2": {
          "x": 821.99,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 228.01,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:spillover": {
          "x": 499.13,
          "y": 387.28,
          "pinned": false
        },
        "term:detection window": {
          "x": 747.04,
          "y": 236.64,
          "pinned": false
        },
        "term:primary prevention": {
          "x": 280.34,
          "y": 581.99,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "land-use change",
          "agricultural intensification",
          "wildlife trade",
          "range shift"
        ],
        "cluster:1": [
          "animal reservoir",
          "intermediate host",
          "reassortment",
          "sustained transmission"
        ],
        "cluster:2": [
          "field epidemiology",
          "genomic sequencing",
          "wastewater monitoring",
          "international reporting"
        ],
        "cluster:3": [
          "sustained funding",
          "trained workforce",
          "laboratory network",
          "coordination agreement"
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
        "totalLength": 334.363159503896
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:50.372Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "before-it-crosses",
      "puzzleRevision": "fnv1a32:c7c3e148",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:land-use change": {
          "x": 500.68,
          "y": 22
        },
        "term:agricultural intensification": {
          "x": 546.9,
          "y": 152.72
        },
        "term:wildlife trade": {
          "x": 432.95,
          "y": 89.56
        },
        "term:range shift": {
          "x": 768.99,
          "y": 22
        },
        "term:animal reservoir": {
          "x": 611.94,
          "y": 239.28
        },
        "term:intermediate host": {
          "x": 886.45,
          "y": 324.75
        },
        "term:reassortment": {
          "x": 799.88,
          "y": 598
        },
        "term:sustained transmission": {
          "x": 704.71,
          "y": 429.67
        },
        "term:field epidemiology": {
          "x": 272.86,
          "y": 581.73
        },
        "term:genomic sequencing": {
          "x": 387.23,
          "y": 449.42
        },
        "term:wastewater monitoring": {
          "x": 443.59,
          "y": 598
        },
        "term:international reporting": {
          "x": 637,
          "y": 598
        },
        "term:sustained funding": {
          "x": 250.08,
          "y": 152.7
        },
        "term:trained workforce": {
          "x": 237.61,
          "y": 409.63
        },
        "term:laboratory network": {
          "x": 76.7,
          "y": 22
        },
        "term:coordination agreement": {
          "x": 106.85,
          "y": 526.9
        },
        "term:spillover": {
          "x": 384.79,
          "y": 356.49
        },
        "term:detection window": {
          "x": 635.95,
          "y": 351.69
        },
        "term:primary prevention": {
          "x": 301.87,
          "y": 22
        },
        "cluster:0": {
          "x": 650.95,
          "y": 65.57
        },
        "cluster:1": {
          "x": 830.84,
          "y": 372.49
        },
        "cluster:2": {
          "x": 538.07,
          "y": 481.24
        },
        "cluster:3": {
          "x": 192.58,
          "y": 201.94
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:42:52.915Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:42:45.074Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
