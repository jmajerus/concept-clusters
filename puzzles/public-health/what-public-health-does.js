// Generated from content/puzzles/what-public-health-does.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "what-public-health-does",
  "title": "What Public Health Does",
  "category": "public-health",
  "info": {
    "text": "Public health protects communities by observing patterns, preventing harm, improving shared conditions, and coordinating responses when threats emerge.",
    "links": [
      {
        "href": "wiki:Public health"
      }
    ],
    "citations": [
      {
        "title": "The 10 Essential Public Health Services: An Overview",
        "author": "Centers for Disease Control and Prevention",
        "url": "https://www.cdc.gov/public-health-gateway/essential-phs.pdf"
      },
      {
        "title": "The Core Functions and Essential Services of Public Health",
        "author": "OpenStax",
        "publisher": "Population Health for Nurses",
        "year": "2024",
        "url": "https://openstax.org/books/population-health/pages/2-4-the-core-functions-and-essential-services-of-public-health"
      },
      {
        "title": "Introduction to Public Health",
        "author": "Centers for Disease Control and Prevention",
        "publisher": "Public Health 101 Series",
        "url": "https://www.cdc.gov/training-publichealth101/media/pdfs/introduction-to-public-health.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "understand-population-health",
      "name": "Understand population health",
      "color": "teal",
      "fact": "Public health combines reports, measurements, surveys, laboratory evidence, and vital records to identify patterns affecting communities rather than relying on isolated cases alone.",
      "terms": [
        "case reports",
        "disease rates",
        "health surveys",
        "laboratory results",
        "mortality records"
      ],
      "seeds": [
        "disease rates",
        "health surveys"
      ],
      "termInfo": {
        "case reports": {
          "text": "Reports describing identified cases of a disease or other health event.",
          "links": [
            {
              "href": "wiki:Case report"
            }
          ]
        },
        "disease rates": {
          "text": "Measures that relate the number of health events to the size of the population in which they occur.",
          "links": [
            {
              "href": "wiki:Incidence (epidemiology)"
            }
          ]
        },
        "health surveys": {
          "text": "Structured collection of health information from a sample or population.",
          "links": [
            {
              "href": "wiki:Health survey"
            }
          ]
        },
        "laboratory results": {
          "text": "Findings from tests used to detect pathogens, exposures, or other biological evidence.",
          "links": [
            {
              "href": "wiki:Medical laboratory"
            }
          ]
        },
        "mortality records": {
          "text": "Records of deaths and their reported causes, used to study population patterns over time.",
          "links": [
            {
              "href": "wiki:Mortality rate"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Public health surveillance"
          }
        ]
      }
    },
    {
      "id": "prevent-illness-and-injury",
      "name": "Prevent illness and injury",
      "color": "blue",
      "fact": "Prevention includes reducing the chance of illness or injury, detecting problems early, and limiting their consequences after a condition has occurred.",
      "terms": [
        "vaccination",
        "screening",
        "safer workplaces",
        "nutrition programs",
        "injury prevention"
      ],
      "seeds": [
        "vaccination",
        "screening"
      ],
      "termInfo": {
        "vaccination": {
          "text": "The administration of a vaccine to help the immune system prevent or reduce disease.",
          "links": [
            {
              "href": "wiki:Vaccination"
            }
          ]
        },
        "screening": {
          "text": "Testing people without recognized symptoms to identify possible disease or risk early.",
          "links": [
            {
              "href": "wiki:Screening (medicine)"
            }
          ]
        },
        "safer workplaces": {
          "text": "Policies, engineering controls, training, and standards that reduce occupational illness and injury.",
          "links": [
            {
              "href": "wiki:Occupational safety and health"
            }
          ]
        },
        "nutrition programs": {
          "text": "Organized efforts that improve access to adequate food or support healthier dietary patterns.",
          "links": [
            {
              "href": "wiki:Public health nutrition"
            }
          ]
        },
        "injury prevention": {
          "text": "Measures designed to reduce the likelihood or severity of injuries.",
          "links": [
            {
              "href": "wiki:Injury prevention"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Preventive healthcare"
          }
        ]
      }
    },
    {
      "id": "protect-shared-environments",
      "name": "Protect shared environments",
      "color": "amber",
      "fact": "Many public-health protections work upstream by making water, food, air, workplaces, and other shared surroundings safer for everyone who depends on them.",
      "terms": [
        "clean water",
        "food safety",
        "air quality",
        "sanitation",
        "hazard regulation"
      ],
      "seeds": [
        "clean water",
        "food safety"
      ],
      "termInfo": {
        "clean water": {
          "text": "Water protected from contaminants through source protection, treatment, testing, and safe distribution.",
          "links": [
            {
              "href": "wiki:Drinking water"
            }
          ]
        },
        "food safety": {
          "text": "Practices and controls that prevent foodborne illness and contamination.",
          "links": [
            {
              "href": "wiki:Food safety"
            }
          ]
        },
        "air quality": {
          "text": "The condition of outdoor or indoor air as shaped by pollutants and other exposures.",
          "links": [
            {
              "href": "wiki:Air quality"
            }
          ]
        },
        "sanitation": {
          "text": "Systems and practices for safely managing waste and maintaining hygienic conditions.",
          "links": [
            {
              "href": "wiki:Sanitation"
            }
          ]
        },
        "hazard regulation": {
          "text": "Rules and enforcement intended to limit exposure to conditions or substances that can cause harm.",
          "links": [
            {
              "href": "wiki:Environmental health"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Environmental health"
          }
        ]
      }
    },
    {
      "id": "prepare-and-respond",
      "name": "Prepare and respond",
      "color": "magenta",
      "fact": "Public-health response connects preparation, investigation, communication, logistics, and coordinated action so emerging threats can be contained and communities supported.",
      "terms": [
        "emergency planning",
        "outbreak investigation",
        "contact tracing",
        "public communication",
        "resource coordination"
      ],
      "seeds": [
        "emergency planning",
        "outbreak investigation"
      ],
      "termInfo": {
        "emergency planning": {
          "text": "Advance preparation for roles, resources, communication, and operations during a health emergency.",
          "links": [
            {
              "href": "wiki:Public health emergency preparedness"
            }
          ]
        },
        "outbreak investigation": {
          "text": "The systematic effort to determine whether an outbreak exists, identify its source and spread, and guide control measures.",
          "links": [
            {
              "href": "wiki:Disease outbreak"
            }
          ]
        },
        "contact tracing": {
          "text": "Identifying and notifying people who may have been exposed to an infectious disease.",
          "links": [
            {
              "href": "wiki:Contact tracing"
            }
          ]
        },
        "public communication": {
          "text": "Sharing timely, understandable information about risks, evidence, and recommended actions.",
          "links": [
            {
              "href": "wiki:Risk communication"
            }
          ]
        },
        "resource coordination": {
          "text": "Organizing personnel, supplies, facilities, and partnerships so a response can reach affected communities.",
          "links": [
            {
              "href": "wiki:Emergency management"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Public health emergency"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "surveillance",
      "term": "surveillance",
      "clusters": [
        0,
        3
      ],
      "fact": "Surveillance turns continuing observation into actionable knowledge: reports and measurements are collected and interpreted so emerging threats can be detected, responses directed, and results evaluated.",
      "info": {
        "text": "The ongoing, systematic collection, analysis, interpretation, and sharing of health data for public-health action.",
        "links": [
          {
            "href": "wiki:Public health surveillance"
          }
        ]
      },
      "conceptId": "public-health-surveillance",
      "relationKind": "dynamic",
      "idealTerms": [
        "disease rates",
        "outbreak investigation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "risk-reduction",
      "term": "risk reduction",
      "clusters": [
        1,
        2
      ],
      "fact": "Public health reduces risk through both targeted preventive services and changes to shared environments, recognizing that health depends on more than individual choices or medical treatment.",
      "info": {
        "text": "Measures that lower the probability or expected severity of harm.",
        "links": [
          {
            "href": "wiki:Risk reduction"
          }
        ]
      },
      "conceptId": "risk-reduction",
      "relationKind": "foundation",
      "idealTerms": [
        "injury prevention",
        "hazard regulation"
      ]
    },
    {
      "id": "evidence-based-action",
      "term": "evidence-based action",
      "clusters": [
        0,
        1
      ],
      "fact": "Evidence-based action uses population observations and research to choose preventive measures, while continuing to test whether those measures are effective, proportionate, and responsive to new evidence.",
      "info": {
        "text": "Using the best available evidence, together with context and professional judgment, to guide and evaluate public-health decisions.",
        "links": [
          {
            "href": "wiki:Evidence-based practice"
          }
        ]
      },
      "conceptId": "evidence-based-action",
      "relationKind": "dynamic",
      "idealTerms": [
        "laboratory results",
        "screening"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "population-wide-action",
      "prompt": "Which concepts operate mainly at the level of communities or populations rather than one patient at a time?",
      "explanation": "These concepts reveal population patterns or change the conditions, information, and protections shared by many people at once.",
      "targets": [
        "disease rates",
        "health surveys",
        "clean water",
        "air quality",
        "public communication"
      ],
      "reasons": {
        "disease rates": "They summarize how often illness occurs across a defined population.",
        "health surveys": "They gather information from groups to reveal needs and disparities that individual encounters may miss.",
        "clean water": "It protects everyone who depends on a shared water system.",
        "air quality": "It describes a shared environmental exposure rather than one person's diagnosis.",
        "public communication": "It gives a population timely information for coordinated protective action."
      }
    },
    {
      "id": "prevention-is-easy-to-miss",
      "prompt": "Which protections may become least visible when they are working well?",
      "explanation": "Successful prevention often appears as an event that never happens: an infection avoided, an injury prevented, an exposure removed, or a response made ready before a crisis.",
      "targets": [
        "vaccination",
        "safer workplaces",
        "clean water",
        "food safety",
        "emergency planning"
      ],
      "reasons": {
        "vaccination": "Its success includes infections and complications that never occur.",
        "safer workplaces": "Effective safeguards prevent injuries that would otherwise make the danger visible.",
        "clean water": "Reliable treatment makes waterborne disease unusual enough to be forgotten.",
        "food safety": "Routine inspection and controls prevent outbreaks before consumers notice a problem.",
        "emergency planning": "Preparation is most successful when a later response looks orderly rather than improvised."
      }
    },
    {
      "id": "information-for-action",
      "prompt": "Which concepts primarily produce or communicate information used to guide public-health decisions?",
      "explanation": "Public health depends on information moving in both directions: observations are assembled into population knowledge, and findings are communicated so institutions and communities can act.",
      "targets": [
        "case reports",
        "disease rates",
        "health surveys",
        "laboratory results",
        "mortality records",
        "public communication"
      ],
      "reasons": {
        "case reports": "They provide observations about identified illnesses or health events.",
        "disease rates": "They turn counts into comparable measures across populations and time.",
        "health surveys": "They reveal experiences, behaviors, and conditions that clinical records alone cannot show.",
        "laboratory results": "They help identify pathogens, exposures, and biological evidence.",
        "mortality records": "They reveal patterns in causes of death across places, groups, and time.",
        "public communication": "It translates findings and recommendations into information people can use."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How public health turns a pattern into action",
    "summary": "Follow a community problem through assessment, prevention, protection, and response.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "If several people fall ill after a community event, health workers may need to ask whether the cases share a cause and whether others are at risk. Public health connects observations about individuals to patterns in a population, then acts on what those patterns show.\n\n**Assessment** uses sources such as **case reports**, laboratory results, health surveys, and mortality records. A **disease rate** puts the number of events in relation to the population and time in which they occurred. **Surveillance** is the continuing collection, interpretation, and sharing of information for action. It can bring a possible problem to notice and help show whether actions are working.\n\n**Prevention** can take several forms. **Vaccination** and safer workplaces can reduce the chances of illness or injury. **Screening** can help detect a condition early. Other measures can limit harm after a condition occurs. These services are one part of **risk reduction**. Protecting shared environments is another. Safe drinking water, sanitation, food safety, air-quality protections, and regulation of hazards can reduce exposures across a community.\n\n**Preparedness** puts resources, communication channels, and responsibilities in place before an emergency. A response can bring investigators, laboratories, community organizations, and health services together. Depending on the situation, it can include **contact tracing**, updates about what is known, and coordination of resources. **Evidence-based action** means choosing measures using the available evidence and evaluating what happens next. Useful questions include whether the measure reduced harm, whom it reached, and which groups still face barriers."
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
      "puzzleId": "what-public-health-does",
      "puzzleRevision": "fnv1a32:58922f91",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:case reports": {
          "x": 789.54,
          "y": 23,
          "pinned": false
        },
        "term:disease rates": {
          "x": 758.42,
          "y": 145.75,
          "pinned": false
        },
        "term:health surveys": {
          "x": 886.41,
          "y": 109.48,
          "pinned": false
        },
        "term:laboratory results": {
          "x": 641.55,
          "y": 232.64,
          "pinned": false
        },
        "term:mortality records": {
          "x": 853.97,
          "y": 251.47,
          "pinned": false
        },
        "term:vaccination": {
          "x": 571.92,
          "y": 466.11,
          "pinned": false
        },
        "term:screening": {
          "x": 596.96,
          "y": 357.99,
          "pinned": false
        },
        "term:safer workplaces": {
          "x": 548.44,
          "y": 597,
          "pinned": false
        },
        "term:nutrition programs": {
          "x": 691.62,
          "y": 537.46,
          "pinned": false
        },
        "term:injury prevention": {
          "x": 438.29,
          "y": 492.41,
          "pinned": false
        },
        "term:clean water": {
          "x": 204.7,
          "y": 337.81,
          "pinned": false
        },
        "term:food safety": {
          "x": 87.4,
          "y": 337.53,
          "pinned": false
        },
        "term:air quality": {
          "x": 145.81,
          "y": 439.25,
          "pinned": false
        },
        "term:sanitation": {
          "x": 149.33,
          "y": 237.99,
          "pinned": false
        },
        "term:hazard regulation": {
          "x": 281.56,
          "y": 450.23,
          "pinned": false
        },
        "term:emergency planning": {
          "x": 484.28,
          "y": 196.34,
          "pinned": false
        },
        "term:outbreak investigation": {
          "x": 515.8,
          "y": 25.23,
          "pinned": false
        },
        "term:contact tracing": {
          "x": 473.77,
          "y": 347.91,
          "pinned": false
        },
        "term:public communication": {
          "x": 334.77,
          "y": 272.28,
          "pinned": false
        },
        "term:resource coordination": {
          "x": 346.35,
          "y": 95.52,
          "pinned": false
        },
        "term:surveillance": {
          "x": 667.53,
          "y": 57.4,
          "pinned": false
        },
        "term:risk reduction": {
          "x": 328.49,
          "y": 588.11,
          "pinned": false
        },
        "term:evidence-based action": {
          "x": 738.65,
          "y": 373.21,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3638.5,
        "score": 3638.4998546728034
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:41:28.498Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "what-public-health-does",
      "puzzleRevision": "fnv1a32:58922f91",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 497.94,
          "y": 166.61,
          "pinned": true
        },
        "cluster:1": {
          "x": 545.03,
          "y": 528.39,
          "pinned": true
        },
        "cluster:2": {
          "x": 874.58,
          "y": 343.99,
          "pinned": true
        },
        "cluster:3": {
          "x": 183.42,
          "y": 383.07,
          "pinned": true
        }
      },
      "bridges": {
        "term:surveillance": {
          "x": 409.82,
          "y": 374.04,
          "pinned": true
        },
        "term:risk reduction": {
          "x": 759.8,
          "y": 503.72,
          "pinned": true
        },
        "term:evidence-based action": {
          "x": 594.12,
          "y": 337.98,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "case reports",
          "disease rates",
          "health surveys",
          "laboratory results",
          "mortality records"
        ],
        "cluster:1": [
          "vaccination",
          "screening",
          "safer workplaces",
          "nutrition programs",
          "injury prevention"
        ],
        "cluster:2": [
          "clean water",
          "food safety",
          "air quality",
          "sanitation",
          "hazard regulation"
        ],
        "cluster:3": [
          "emergency planning",
          "outbreak investigation",
          "contact tracing",
          "public communication",
          "resource coordination"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "case reports",
          "health surveys",
          "mortality records",
          "laboratory results",
          "disease rates"
        ],
        "cluster:1": [
          "screening",
          "safer workplaces",
          "nutrition programs",
          "injury prevention",
          "vaccination"
        ],
        "cluster:2": [
          "sanitation",
          "air quality",
          "hazard regulation",
          "food safety",
          "clean water"
        ],
        "cluster:3": [
          "contact tracing",
          "public communication",
          "outbreak investigation",
          "resource coordination",
          "emergency planning"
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
        "totalLength": 867.3407917505377
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:20:57.455Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "what-public-health-does",
      "puzzleRevision": "fnv1a32:58922f91",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:case reports": {
          "x": 469.84,
          "y": 42.98
        },
        "term:disease rates": {
          "x": 407.17,
          "y": 214.2
        },
        "term:health surveys": {
          "x": 340.12,
          "y": 82.74
        },
        "term:laboratory results": {
          "x": 736.26,
          "y": 105.82
        },
        "term:mortality records": {
          "x": 626.56,
          "y": 52
        },
        "term:vaccination": {
          "x": 930.14,
          "y": 286.59
        },
        "term:screening": {
          "x": 746.25,
          "y": 290.48
        },
        "term:safer workplaces": {
          "x": 951.62,
          "y": 436.93
        },
        "term:nutrition programs": {
          "x": 869.08,
          "y": 207.82
        },
        "term:injury prevention": {
          "x": 696.01,
          "y": 437.31
        },
        "term:clean water": {
          "x": 729.63,
          "y": 583.2
        },
        "term:food safety": {
          "x": 452.31,
          "y": 511.21
        },
        "term:air quality": {
          "x": 331.62,
          "y": 578.66
        },
        "term:sanitation": {
          "x": 758.46,
          "y": 642.03
        },
        "term:hazard regulation": {
          "x": 584.99,
          "y": 550.32
        },
        "term:emergency planning": {
          "x": 294.69,
          "y": 471.24
        },
        "term:outbreak investigation": {
          "x": 432.9,
          "y": 394.24
        },
        "term:contact tracing": {
          "x": 203.02,
          "y": 154.82
        },
        "term:public communication": {
          "x": 133,
          "y": 434.04
        },
        "term:resource coordination": {
          "x": 117.11,
          "y": 248.77
        },
        "term:surveillance": {
          "x": 561.68,
          "y": 303.6
        },
        "term:risk reduction": {
          "x": 805.11,
          "y": 505.24
        },
        "term:evidence-based action": {
          "x": 676.79,
          "y": 218.77
        },
        "cluster:0": {
          "x": 491.59,
          "y": 142.14
        },
        "cluster:1": {
          "x": 847.93,
          "y": 369.86
        },
        "cluster:2": {
          "x": 450,
          "y": 640.02
        },
        "cluster:3": {
          "x": 271.79,
          "y": 331.67
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:20:28.743Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-02T06:21:02.390Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
