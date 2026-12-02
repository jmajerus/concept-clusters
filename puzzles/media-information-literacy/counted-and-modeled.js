// Generated from content/puzzles/counted-and-modeled.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "counted-and-modeled",
  "title": "Counted and modeled",
  "category": "public-health",
  "categories": [
    "public-health",
    "media-information-literacy"
  ],
  "subcategories": {
    "media-information-literacy": "verification-fact-checking",
    "public-health": "epidemiology"
  },
  "info": {
    "text": "Four ways of establishing how many — direct counts, estimates that correct for what counting missed, attribution from individual records, and projections of what would have happened otherwise. The distinctions are standard epidemiology; what is worth practising is the labelling, because each answers a different question and an accounting that blurs them discredits itself.",
    "links": [
      {
        "href": "https://blog.majerus.us/vectors-6-the-body-count/",
        "label": "Vectors 6: The Body Count"
      },
      {
        "href": "wiki:Statistical inference",
        "label": "Statistical inference"
      },
      {
        "href": "wiki:Scientific method",
        "label": "Scientific method"
      }
    ],
    "citations": [
      {
        "title": "Principles of Epidemiology in Public Health Practice",
        "author": "Centers for Disease Control and Prevention",
        "year": "2012",
        "pages": "3rd edition, Lessons 1 and 5",
        "url": "https://stacks.cdc.gov/view/cdc/6914"
      },
      {
        "title": "Global Excess Deaths Associated with the COVID-19 Pandemic",
        "author": "World Health Organization",
        "url": "https://www.who.int/news-room/questions-and-answers/item/global-excess-deaths-associated-with-the-COVID-19-pandemic/"
      },
      {
        "title": "Use and Misuse of Population Attributable Fractions",
        "author": "Rockhill, Beverly, Beth Newman, and Clarice Weinberg",
        "publisher": "American Journal of Public Health",
        "year": "1998",
        "pages": "15–19",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC1508384/"
      }
    ]
  },
  "clusters": [
    {
      "id": "directly-counted",
      "name": "Directly counted",
      "color": "teal",
      "fact": "A direct count tallies records that meet stated criteria within a period and population. It depends on which events are identified and recorded and how accurately they are classified.",
      "terms": [
        "death certificate",
        "laboratory-confirmed case",
        "notifiable disease report",
        "vital statistics"
      ],
      "seeds": [
        "death certificate",
        "laboratory-confirmed case"
      ],
      "termInfo": {
        "death certificate": "The official document recording a death and the cause assigned to it by a certifying clinician.",
        "laboratory-confirmed case": "An event established by a test result rather than by clinical judgment or self-report.",
        "notifiable disease report": "A case a clinician or laboratory is legally required to report to a public health authority.",
        "vital statistics": {
          "text": "Statistics compiled from records of vital events, such as births, deaths, and causes of death.",
          "links": [
            {
              "href": "wiki:Public records"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Primary source"
          }
        ]
      }
    },
    {
      "id": "estimated-from-incomplete-counts",
      "name": "Estimated from incomplete counts",
      "color": "blue",
      "fact": "Recording gaps such as underreporting can require estimating missing events. A modeled baseline answers a separate question about how many events would ordinarily be expected in a defined population and time.",
      "terms": [
        "expected baseline",
        "underreporting",
        "case ascertainment",
        "surveillance gap"
      ],
      "seeds": [
        "expected baseline",
        "underreporting"
      ],
      "termInfo": {
        "case ascertainment": "The proportion of true cases a surveillance system actually detects and records.",
        "expected baseline": "The number of events that would have been expected in a period absent the event under study, derived from historical trend.",
        "surveillance gap": "A population, region, or period a monitoring system does not effectively cover.",
        "underreporting": "The shortfall between events that occurred and events that entered the record."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Statistical inference"
          }
        ]
      }
    },
    {
      "id": "attributed-from-individual-records",
      "name": "Attributed from individual records",
      "color": "amber",
      "fact": "Linking individual records can show how often outcomes occurred in different exposure groups over a specified interval. A causal interpretation requires evidence and assumptions about how comparable those groups are.",
      "terms": [
        "cohort comparison",
        "record linkage",
        "confidence interval",
        "bounded time window"
      ],
      "seeds": [
        "cohort comparison",
        "confidence interval"
      ],
      "termInfo": {
        "bounded time window": "An explicitly stated start and end date, outside which the study makes no claim at all.",
        "cohort comparison": "Following two groups that differ in one exposure and comparing what happens to each.",
        "confidence interval": "The range within which a true value is expected to lie, reported alongside the estimate itself.",
        "record linkage": "Joining separate datasets about the same individuals so that exposure and outcome can be examined together."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Scientific control"
          }
        ]
      }
    },
    {
      "id": "projected-under-a-counterfactual",
      "name": "Projected under a counterfactual",
      "color": "magenta",
      "fact": "A counterfactual describes what would happen under a specified alternative. A scenario projection estimates outcomes under stated assumptions, and sensitivity analysis checks how results change when those assumptions change.",
      "terms": [
        "counterfactual scenario",
        "modeling assumption",
        "scenario projection",
        "sensitivity analysis"
      ],
      "seeds": [
        "counterfactual scenario",
        "modeling assumption"
      ],
      "termInfo": {
        "counterfactual scenario": "A specified alternative world used as the comparison against which an effect is measured.",
        "modeling assumption": "An input a model requires but cannot observe, chosen and stated by the people who built it.",
        "scenario projection": "An estimate of what a specified set of conditions would produce, as distinct from a record of what did happen.",
        "sensitivity analysis": "Systematically varying assumptions to show how much the result depends on each one."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Scientific method"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "excess-mortality",
      "term": "excess mortality",
      "clusters": [
        0,
        1
      ],
      "fact": "Excess mortality compares observed deaths with an estimate of expected deaths for the same population and period. The difference can be positive or negative and does not by itself assign individual causes of death.",
      "info": "The difference between deaths actually observed in a period and the deaths that would have been expected without the event under study.",
      "conceptId": "excess-mortality",
      "relationKind": "dynamic",
      "idealTerms": [
        "vital statistics",
        "expected baseline"
      ]
    },
    {
      "id": "attributable-fraction",
      "term": "attributable fraction",
      "clusters": [
        1,
        2
      ],
      "fact": "An attributable fraction estimates what share of cases would be absent under a specified alternative exposure or scenario if the causal assumptions hold. Individual records can inform the estimate, and the result still depends on the stated comparison.",
      "info": "The proportion of outcomes in a population that can be ascribed to a particular exposure rather than to background risk.",
      "conceptId": "attributable-fraction",
      "relationKind": "evaluation",
      "idealTerms": [
        "case ascertainment",
        "cohort comparison"
      ]
    },
    {
      "id": "declared-method",
      "term": "declared method",
      "clusters": [
        2,
        3
      ],
      "fact": "A declared method identifies the population, time period, data, comparison, and assumptions. It lets readers assess an attribution study or scenario projection and see where the result is sensitive to uncertainty.",
      "info": {
        "text": "The published account of how an estimate was produced, which is what makes it checkable by someone who did not produce it.",
        "links": [
          {
            "href": "wiki:Scientific method"
          }
        ]
      },
      "conceptId": "declared-method",
      "relationKind": "foundation",
      "idealTerms": [
        "bounded time window",
        "modeling assumption"
      ]
    }
  ],
  "lenses": [
    {
      "id": "where-the-assumption-enters",
      "prompt": "Which concepts depend on an assumption that can either be stated plainly or left unstated?",
      "explanation": "Every step away from a direct count introduces an assumption. The discipline is not avoiding assumptions — no useful account of a large event can be built from certificates alone — but declaring them, so a reader can locate where a figure is carrying weight it was not built to carry.",
      "targets": [
        "expected baseline",
        "case ascertainment",
        "counterfactual scenario",
        "modeling assumption",
        "attributable fraction"
      ],
      "reasons": {
        "attributable fraction": "Requires both an observed outcome and a specified alternative, so it inherits the assumptions of the alternative.",
        "case ascertainment": "How completely cases were captured must be estimated, and the estimate governs every correction built on it.",
        "counterfactual scenario": "The comparison world does not exist and cannot be measured, only specified.",
        "expected baseline": "What would have happened anyway is never observed; it is constructed from prior years and a choice about which ones.",
        "modeling assumption": "The stated inputs a projection runs on, and the place where a reader should look first."
      }
    },
    {
      "id": "what-a-floor-means",
      "prompt": "Which concepts describe a deliberate limit that makes an estimate smaller than the truth it points at?",
      "explanation": "A conservative estimate is not a cautious guess at the middle. It is a figure built so that the real value is very unlikely to be lower — by excluding periods, by excluding cases that could not be confirmed, by reporting the range rather than the point. Read as a best guess, a floor understates. Read as a floor, it is the strongest kind of number an argument can rest on.",
      "targets": [
        "bounded time window",
        "underreporting",
        "confidence interval",
        "excess mortality"
      ],
      "reasons": {
        "bounded time window": "Restricting the period excludes real events outside it, pushing the total down by design.",
        "confidence interval": "Reporting a range rather than a single value shows where the estimate is firm and where it is not.",
        "excess mortality": "Built to capture deaths that direct certification missed, and therefore usually larger than the official count.",
        "underreporting": "Cases that were never recorded cannot enter a count, so the count begins below the truth."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "evidence-and-inference-across-disciplines",
        "reason": "Move from how one discipline grades its own evidence to how science, history, law, and journalism grade theirs differently."
      },
      {
        "id": "data-probability",
        "reason": "Revisit the statistical machinery — sampling, distribution, likelihood — underneath every estimate on this map."
      },
      {
        "id": "when-correction-fails",
        "reason": "Follow what happens after a figure is well established and still not received."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What was recorded, estimated, or projected?",
    "summary": "Separate observed records, modeled baselines, comparisons between groups, and counterfactual estimates.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine a city records 100 deaths during an unusually hot week. There are different ways to ask what that number means, and they require different kinds of evidence.\n\n**Direct counts** come from records such as death certificates, confirmed test results, or notifiable disease reports. **Vital statistics** summarize records of events such as births and deaths. A count depends on what qualifies for recording and what gets recorded. **Case ascertainment** is the process of finding or identifying cases. Gaps in testing, access, or reporting can leave events out.\n\nTo estimate **excess mortality**, analysts compare recorded deaths with an **expected baseline** for the same time and population. If the expected count is 80, the estimated excess is 20. The baseline is itself an estimate, and the difference alone leaves the causes of the additional deaths open. In another week, recorded deaths could be below the baseline.\n\nResearchers can also **link records** for individuals and compare outcomes in groups with different exposures over a specified time. A **cohort comparison** can show whether an outcome is more frequent in one group. Interpreting the difference as causal requires examining other differences between the groups. A **confidence interval** expresses uncertainty under the analysis. It cannot correct an incomplete record or make groups comparable.\n\nA **counterfactual** describes what would happen under a specified alternative, such as lower exposure. A **scenario projection** estimates outcomes under stated assumptions. An **attributable fraction** estimates the share of cases that would be absent under a stated alternative if the causal assumptions hold. **Sensitivity analysis** asks how much the result changes when those assumptions change. A useful report tells you which inputs were observed, what had to be estimated, and which comparison the conclusion rests on."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)",
        "model": "Claude Sonnet 5"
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
      "puzzleId": "counted-and-modeled",
      "puzzleRevision": "fnv1a32:59a77c2c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:death certificate": {
          "x": 647.38,
          "y": 23,
          "pinned": false
        },
        "term:laboratory-confirmed case": {
          "x": 584.3,
          "y": 191.72,
          "pinned": false
        },
        "term:notifiable disease report": {
          "x": 467.07,
          "y": 23,
          "pinned": false
        },
        "term:vital statistics": {
          "x": 799.33,
          "y": 23.05,
          "pinned": false
        },
        "term:expected baseline": {
          "x": 719.34,
          "y": 313.07,
          "pinned": false
        },
        "term:underreporting": {
          "x": 829.05,
          "y": 408.89,
          "pinned": false
        },
        "term:case ascertainment": {
          "x": 693.01,
          "y": 469.13,
          "pinned": false
        },
        "term:surveillance gap": {
          "x": 865.39,
          "y": 271.11,
          "pinned": false
        },
        "term:cohort comparison": {
          "x": 395.01,
          "y": 452.4,
          "pinned": false
        },
        "term:record linkage": {
          "x": 379.89,
          "y": 597,
          "pinned": false
        },
        "term:confidence interval": {
          "x": 525.42,
          "y": 553.59,
          "pinned": false
        },
        "term:bounded time window": {
          "x": 248.72,
          "y": 520.57,
          "pinned": false
        },
        "term:counterfactual scenario": {
          "x": 311.11,
          "y": 299.97,
          "pinned": false
        },
        "term:modeling assumption": {
          "x": 151.54,
          "y": 383.9,
          "pinned": false
        },
        "term:scenario projection": {
          "x": 151.44,
          "y": 216.21,
          "pinned": false
        },
        "term:sensitivity analysis": {
          "x": 290.98,
          "y": 117.63,
          "pinned": false
        },
        "term:excess mortality": {
          "x": 759.63,
          "y": 166.45,
          "pinned": false
        },
        "term:attributable fraction": {
          "x": 546.7,
          "y": 380.9,
          "pinned": false
        },
        "term:declared method": {
          "x": 93.79,
          "y": 527.84,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3604.91,
        "score": 3604.912819013456
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:25.438Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "counted-and-modeled",
      "puzzleRevision": "fnv1a32:59a77c2c",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 250.66,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 223.55,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 572.45,
          "pinned": false
        },
        "cluster:3": {
          "x": 799.34,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:excess mortality": {
          "x": 291.67,
          "y": 214.61,
          "pinned": false
        },
        "term:attributable fraction": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:declared method": {
          "x": 735.71,
          "y": 558.76,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "death certificate",
          "laboratory-confirmed case",
          "notifiable disease report",
          "vital statistics"
        ],
        "cluster:1": [
          "expected baseline",
          "underreporting",
          "case ascertainment",
          "surveillance gap"
        ],
        "cluster:2": [
          "cohort comparison",
          "record linkage",
          "confidence interval",
          "bounded time window"
        ],
        "cluster:3": [
          "counterfactual scenario",
          "modeling assumption",
          "scenario projection",
          "sensitivity analysis"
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
        "totalLength": 343.6502416684164
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:28.213Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "counted-and-modeled",
      "puzzleRevision": "fnv1a32:59a77c2c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:death certificate": {
          "x": 421.15,
          "y": 107.4
        },
        "term:laboratory-confirmed case": {
          "x": 564.18,
          "y": 22
        },
        "term:notifiable disease report": {
          "x": 861.25,
          "y": 22
        },
        "term:vital statistics": {
          "x": 572.61,
          "y": 162.2
        },
        "term:expected baseline": {
          "x": 701.52,
          "y": 256.23
        },
        "term:underreporting": {
          "x": 895.9,
          "y": 253.28
        },
        "term:case ascertainment": {
          "x": 883.3,
          "y": 598
        },
        "term:surveillance gap": {
          "x": 577.18,
          "y": 312
        },
        "term:cohort comparison": {
          "x": 482.52,
          "y": 374.7
        },
        "term:record linkage": {
          "x": 404.35,
          "y": 595.17
        },
        "term:confidence interval": {
          "x": 307.49,
          "y": 549.35
        },
        "term:bounded time window": {
          "x": 329.5,
          "y": 381.73
        },
        "term:counterfactual scenario": {
          "x": 273.25,
          "y": 22
        },
        "term:modeling assumption": {
          "x": 270.64,
          "y": 311.4
        },
        "term:scenario projection": {
          "x": 85.76,
          "y": 26.87
        },
        "term:sensitivity analysis": {
          "x": 83,
          "y": 372.14
        },
        "term:excess mortality": {
          "x": 834.31,
          "y": 184.35
        },
        "term:attributable fraction": {
          "x": 631.22,
          "y": 460.55
        },
        "term:declared method": {
          "x": 459.98,
          "y": 246.48
        },
        "cluster:0": {
          "x": 700.94,
          "y": 98.4
        },
        "cluster:1": {
          "x": 839.2,
          "y": 408.15
        },
        "cluster:2": {
          "x": 411.24,
          "y": 455.34
        },
        "cluster:3": {
          "x": 253.4,
          "y": 243.56
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:42:31.117Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:42:22.993Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
