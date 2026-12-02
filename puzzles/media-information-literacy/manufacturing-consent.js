// Generated from content/puzzles/manufacturing-consent.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "manufacturing-consent",
  "title": "Manufacturing Consent",
  "category": "media-information-literacy",
  "categories": [
    "media-information-literacy",
    "political-science"
  ],
  "subcategories": {
    "media-information-literacy": "propaganda-disinformation"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Herman and Chomsky's argument that a free press still filters the news it prints -- not through censorship, but through ownership, markets, sourcing, and fear.",
    "links": [
      {
        "href": "wiki:Manufacturing Consent"
      }
    ],
    "citations": [
      {
        "title": "Manufacturing Consent: The Political Economy of the Mass Media",
        "author": "Herman, Edward S.; Chomsky, Noam",
        "publisher": "Pantheon",
        "year": "1988"
      },
      {
        "title": "Public Opinion",
        "author": "Lippmann, Walter",
        "publisher": "Harcourt, Brace",
        "year": "1922"
      },
      {
        "title": "The Phantom Public",
        "author": "Lippmann, Walter",
        "publisher": "Harcourt, Brace",
        "year": "1925"
      },
      {
        "title": "The Engineering of Consent",
        "author": "Bernays, Edward L.",
        "publisher": "Annals of the American Academy of Political and Social Science 250",
        "year": "1947",
        "pages": "113–120"
      },
      {
        "title": "Necessary Illusions: Thought Control in Democratic Societies",
        "author": "Chomsky, Noam",
        "publisher": "South End Press",
        "year": "1989"
      }
    ]
  },
  "clusters": [
    {
      "id": "five-filters",
      "name": "The Five Filters",
      "color": "amber",
      "fact": "Herman and Chomsky's five filters -- ownership concentration, advertiser dependence, reliance on elite sourcing, organized flak, and a shifting fear ideology -- need no conspiracy to work; each pushes independently toward the same result, filtering out what powerful interests would find inconvenient before a story ever reaches print.",
      "terms": [
        "ownership concentration",
        "advertising dependence",
        "elite sourcing",
        "flak discipline",
        "fear ideology"
      ],
      "seeds": [
        "ownership concentration",
        "advertising dependence"
      ],
      "termInfo": {
        "elite sourcing": "Reliance on government and corporate spokespeople as the cheapest, most 'objective'-seeming source of daily quotes, which quietly hands those institutions the power to set a story's frame.",
        "flak discipline": "Organized complaints, lawsuits, and pressure campaigns -- from advertisers, press councils, or political operations -- that make publishing an inconvenient story costly enough to discourage doing it again."
      },
      "info": {
        "text": "Herman and Chomsky's account of how ownership, markets, and access to power quietly filter which stories become news at all.",
        "links": [
          {
            "href": "wiki:Propaganda model"
          }
        ]
      }
    },
    {
      "id": "worthy-and-unworthy-victims",
      "name": "Worthy and Unworthy Victims",
      "color": "brown",
      "fact": "The same murder reads as an atrocity or a footnote depending on who committed it: priests killed in Communist Poland became worthy victims commanding sustained outrage, while priests killed by US-backed forces in Latin America became unworthy ones -- an ally's bloodbath framed as constructive where an enemy's was nefarious.",
      "terms": [
        "worthy victims",
        "unworthy victims",
        "constructive bloodbaths",
        "nefarious bloodbaths"
      ],
      "seeds": [
        "worthy victims",
        "unworthy victims"
      ],
      "termInfo": {
        "constructive bloodbaths": {
          "text": "Mass killing that serves the interests of the reporting country's own government, and is accordingly minimized, justified, or left uninvestigated.",
          "links": [
            {
              "href": "wiki:Counter-Revolutionary Violence: Bloodbaths in Fact & Propaganda"
            }
          ]
        },
        "nefarious bloodbaths": {
          "text": "Mass killing carried out by an official enemy, reported with extensive documentation, moral outrage, and sustained follow-up coverage.",
          "links": [
            {
              "href": "wiki:Counter-Revolutionary Violence: Bloodbaths in Fact & Propaganda"
            }
          ]
        },
        "unworthy victims": {
          "text": "Victims of one's own government or its allies, whose suffering is reported briefly, without names, and without follow-up.",
          "links": [
            {
              "href": "wiki:Manufacturing Consent"
            }
          ]
        },
        "worthy victims": {
          "text": "Victims of officially designated enemies, whose suffering the press documents in named, humanized, sustained detail.",
          "links": [
            {
              "href": "wiki:Manufacturing Consent"
            }
          ]
        }
      },
      "info": {
        "text": "How the same act of violence reads as an atrocity or a footnote depending on whether it was committed by an enemy state or by one's own government and its allies.",
        "links": [
          {
            "href": "wiki:Manufacturing Consent"
          }
        ]
      }
    },
    {
      "id": "manufacturing-consent-the-idea",
      "name": "Manufacturing Consent, the Idea",
      "color": "blue",
      "fact": "Decades before Chomsky and Herman, Walter Lippmann named the manufacture of consent and Edward Bernays called it the engineering of consent: the shared premise was that a bewildered herd cannot govern itself directly, so a specialized class must manage public opinion on its behalf -- the arrangement Chomsky later called a spectator democracy.",
      "terms": [
        "manufacture of consent",
        "engineering of consent",
        "spectator democracy",
        "bewildered herd"
      ],
      "seeds": [
        "manufacture of consent",
        "engineering of consent"
      ],
      "termInfo": {
        "bewildered herd": {
          "text": "Lippmann's name, in The Phantom Public (1925), for the general public: too numerous, distracted, and locally focused to grasp common interests directly, and therefore requiring managers.",
          "links": [
            {
              "href": "wiki:The Phantom Public"
            }
          ]
        },
        "engineering of consent": {
          "text": "Edward Bernays's term for the professional, psychology-informed practice of manufacturing public support -- the discipline that became modern public relations.",
          "links": [
            {
              "href": "wiki:The Engineering of Consent"
            }
          ]
        },
        "manufacture of consent": {
          "text": "Walter Lippmann's 1922 phrase for the deliberate shaping of public opinion by a specialized class, offered as a necessary feature of modern democracy rather than a corruption of it.",
          "links": [
            {
              "href": "wiki:Public Opinion (book)"
            }
          ]
        },
        "spectator democracy": "Chomsky's name for the arrangement Lippmann and Bernays described: ordinary citizens periodically ratify decisions made elsewhere, rather than participating directly in making them."
      },
      "info": {
        "text": "The decades-older theory that mass democracy requires an elite class to manage public opinion on the public's behalf -- the premise Chomsky and Herman's filters mechanize.",
        "links": [
          {
            "href": "wiki:Public Opinion (book)"
          }
        ]
      }
    },
    {
      "id": "contesting-the-model",
      "name": "Contesting the Model",
      "color": "teal",
      "fact": "Critics press the propaganda model on two fronts: a structural analysis is not automatically a testable one, and treating audiences as passive filter-output ignores the audience agency real readers exercise -- but Chomsky and Herman's own answer is that the filters demonstrate their power precisely by adapting their target across eras rather than disappearing.",
      "terms": [
        "structural analysis",
        "audience agency",
        "testability critique",
        "filter adaptation"
      ],
      "seeds": [
        "structural analysis",
        "audience agency"
      ],
      "termInfo": {
        "audience agency": "The observation that the model traces what reaches an audience but says comparatively little about how skeptically, selectively, or resistantly that audience actually receives it.",
        "filter adaptation": "The claim that a filter's specific target changes with history -- anticommunism giving way to terrorism, for instance -- while its underlying function stays the same.",
        "structural analysis": "Chomsky and Herman's own description of their model: filters operate through ordinary market incentive, not through a secret editorial meeting or a coordinated plot.",
        "testability critique": "The objection that the model's predictions about coverage are often stated loosely enough that almost any outcome can be read as confirming it."
      },
      "info": {
        "text": "How later scholars have pushed back on, refined, and tested Herman and Chomsky's model in the decades since 1988.",
        "links": [
          {
            "href": "wiki:Propaganda model"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "selective indignation",
      "clusters": [
        0,
        1
      ],
      "fact": "The five filters do not operate in the abstract: applied to news about political killing, they consistently produce more sustained outrage for victims of enemy states than for victims of one's own government and its allies.",
      "relationKind": "dynamic",
      "idealTerms": [
        "fear ideology",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "term": "necessary illusions",
      "clusters": [
        2,
        0
      ],
      "fact": "Chomsky's own phrase for the fabricated beliefs a formally free society still needs names exactly what the five filters mechanically produce, decades after Lippmann first described their necessity.",
      "info": {
        "text": "Chomsky's 1989 book extending the propaganda model's five filters into detailed case studies.",
        "links": [
          {
            "href": "wiki:Necessary Illusions"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "manufacture of consent",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    },
    {
      "term": "the war on terror",
      "clusters": [
        0,
        3
      ],
      "fact": "When the Cold War ended, critics asked whether the fifth filter would disappear with it; instead the same fear-based mechanism reappeared with a new named enemy, exactly the adaptive persistence defenders of the model point to as evidence of a structural cause rather than an ideological one.",
      "info": {
        "text": "The post-9/11 U.S.-led campaign that many media scholars cite as the clearest post-Cold-War instance of the fifth filter's target updating.",
        "links": [
          {
            "href": "wiki:War on terror"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "fear ideology",
        "filter adaptation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "institutional-mechanisms",
      "prompt": "Which concepts describe a market or institutional structure that shapes what becomes news, rather than a symbolic or ideological control mechanism?",
      "explanation": "These four filters work through ordinary market incentive -- who owns the outlet, who pays for it, whose information is cheapest to use, and who can make dissent costly -- rather than through appeals to shared belief or fear.",
      "targets": [
        "ownership concentration",
        "advertising dependence",
        "elite sourcing",
        "flak discipline"
      ]
    },
    {
      "id": "worthy-and-unworthy",
      "prompt": "Which concepts function by sorting people, victims, or threats into two opposed camps of legitimacy?",
      "explanation": "The model's binaries are not limited to victims: naming a common enemy performs the identical sorting work, marking some suffering as worth outrage and other suffering as beneath notice.",
      "targets": [
        "worthy victims",
        "unworthy victims",
        "fear ideology",
        "the war on terror"
      ]
    },
    {
      "id": "elite-theory-to-mechanism",
      "prompt": "Which concepts trace a throughline from the original theory of elite-managed consent to its modern defense as an adaptive, structural mechanism?",
      "explanation": "Lippmann's claim that the public is a bewildered herd, needing what Chomsky later called a spectator democracy, is the same premise Chomsky renamed necessary illusions and that today's defenders describe as a structural analysis rather than a conspiracy -- one idea extended across sixty years and two authors.",
      "targets": [
        "bewildered herd",
        "spectator democracy",
        "necessary illusions",
        "structural analysis"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "hegemony-and-consent",
        "reason": "Compare Gramsci's theory of how consent to power is won through culture and common sense against the propaganda model's more mechanical, market-driven account of the same outcome."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "## A free press that filters\r\n\r\nEdward Herman and Noam Chomsky's *Manufacturing Consent* (1988) asks a specific question. Why do the news media of a country without state censorship tend to report the world in terms that suit its government and dominant corporations?\r\n\r\nTheir answer is the propaganda model. It explains coverage by the institutional conditions under which news is produced. It requires no conspiracy: reporters and editors can work in good faith and the pattern still emerges. News passes through five filters:\r\n\r\n1. **Ownership.** Major outlets are large, profit-seeking firms, often parts of larger conglomerates whose owners have interests of their own.\r\n2. **Advertising.** Commercial media earn their income by selling audiences to advertisers. Content that unsettles advertisers, or draws audiences with little buying power, is at a disadvantage.\r\n3. **Sourcing.** Newsrooms need a steady supply of credible material, and government agencies and corporations supply it cheaply through press offices and briefings. Reporters who depend on that access have reason not to lose it.\r\n4. **Flak.** Complaints, lawsuits, organized campaigns, and official pressure raise the cost of running stories that powerful parties dislike.\r\n5. **A unifying ideology of fear.** In 1988 this was anticommunism, which marked people and movements as enemies and made sympathy for them suspect. Herman and Chomsky later broadened the filter. After 2001, the war on terror filled the same role.\r\n\r\n## Worthy and unworthy victims\r\n\r\nThe model makes predictions about whose suffering gets covered. Herman and Chomsky compared American press coverage of two sets of killings:\r\n\r\n- the 1984 murder of the Polish priest Jerzy Popiełuszko by Poland's security police;\r\n- the killings of about a hundred religious figures in U.S.-allied Latin American states, among them Archbishop Óscar Romero and four American churchwomen murdered in El Salvador in 1980.\r\n\r\nThe single victim of an enemy state received more coverage than all of the others combined.\r\n\r\nThey call the first kind worthy victims: named, pictured, mourned at length, with sustained demands for accountability. Victims of one's own government or its allies are unworthy: reported briefly if at all, without names or follow-up. Earlier work by the same authors drew the same line for mass killing. They separated \"nefarious\" bloodbaths committed by enemies from \"constructive\" ones that served Western interests.\r\n\r\n## An older theory of consent\r\n\r\nThe book's title comes from Walter Lippmann's *Public Opinion* (1922). Lippmann argued that the modern world is too large and complex for citizens to grasp directly, so they act on simplified pictures in their heads. The manufacture of consent by a specialized class was therefore, in his view, a necessary part of democracy. In *The Phantom Public* (1925) he called the public a \"bewildered herd.\"\r\n\r\nEdward Bernays, a founder of public relations, named the professional practice the engineering of consent in 1947. Chomsky calls the arrangement they described a spectator democracy, in which citizens periodically ratify choices made elsewhere. His *Necessary Illusions* (1989) takes its title from the beliefs such a system needs its public to hold.\r\n\r\nLippmann and Bernays defended the manufacture of consent. Herman and Chomsky set out to show how it works and whom it serves.\r\n\r\n## Testing the model\r\n\r\nCritics raise two main objections:\r\n\r\n- **Testability.** Its predictions are often loose enough that almost any pattern of coverage can be read as confirming them.\r\n- **Audience agency.** Research on how people receive media shows readers interpreting, doubting, and resisting what they are given, which a model of filtered output says little about.\r\n\r\nHerman and Chomsky reply that the model is a structural analysis. It describes tendencies produced by ordinary incentives across a whole system, rather than a claim about every story. They also point to filter adaptation. When the Cold War ended, the fear filter did not disappear. It found a new enemy."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
      },
      {
        "name": "Claude (Opus 5.5)",
        "model": "Claude Opus 5.5"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "manufacturing-consent",
      "puzzleRevision": "fnv1a32:cab57adc",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ownership concentration": {
          "x": 679.63,
          "y": 436.79,
          "pinned": false
        },
        "term:advertising dependence": {
          "x": 868.7,
          "y": 452.57,
          "pinned": false
        },
        "term:elite sourcing": {
          "x": 768.32,
          "y": 578.93,
          "pinned": false
        },
        "term:flak discipline": {
          "x": 630.16,
          "y": 597,
          "pinned": false
        },
        "term:fear ideology": {
          "x": 536.9,
          "y": 361.47,
          "pinned": false
        },
        "term:worthy victims": {
          "x": 319.14,
          "y": 149.73,
          "pinned": false
        },
        "term:unworthy victims": {
          "x": 384.19,
          "y": 23,
          "pinned": false
        },
        "term:constructive bloodbaths": {
          "x": 190.77,
          "y": 252.65,
          "pinned": false
        },
        "term:nefarious bloodbaths": {
          "x": 186.56,
          "y": 69.26,
          "pinned": false
        },
        "term:manufacture of consent": {
          "x": 624.65,
          "y": 229.82,
          "pinned": false
        },
        "term:engineering of consent": {
          "x": 613.34,
          "y": 43.57,
          "pinned": false
        },
        "term:spectator democracy": {
          "x": 769.31,
          "y": 127.56,
          "pinned": false
        },
        "term:bewildered herd": {
          "x": 483.71,
          "y": 144.9,
          "pinned": false
        },
        "term:structural analysis": {
          "x": 337,
          "y": 445.57,
          "pinned": false
        },
        "term:audience agency": {
          "x": 246.09,
          "y": 571.27,
          "pinned": false
        },
        "term:testability critique": {
          "x": 166.51,
          "y": 434.49,
          "pinned": false
        },
        "term:filter adaptation": {
          "x": 392.62,
          "y": 597,
          "pinned": false
        },
        "term:selective indignation": {
          "x": 402.36,
          "y": 284.31,
          "pinned": false
        },
        "term:necessary illusions": {
          "x": 789.76,
          "y": 294.01,
          "pinned": false
        },
        "term:the war on terror": {
          "x": 515.41,
          "y": 502.32,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3806.22,
        "score": 3806.222116349687
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:30:16.891Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "manufacturing-consent",
      "puzzleRevision": "fnv1a32:cab57adc",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 498.04,
          "y": 140,
          "pinned": true
        },
        "cluster:1": {
          "x": 480,
          "y": 494,
          "pinned": false
        },
        "cluster:2": {
          "x": 782.17,
          "y": 365.1,
          "pinned": true
        },
        "cluster:3": {
          "x": 152.78,
          "y": 357.08,
          "pinned": true
        }
      },
      "bridges": {
        "term:selective indignation": {
          "x": 483.01,
          "y": 332.03,
          "pinned": true
        },
        "term:necessary illusions": {
          "x": 731.18,
          "y": 191.53,
          "pinned": true
        },
        "term:the war on terror": {
          "x": 223.81,
          "y": 159.47,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "ownership concentration",
          "advertising dependence",
          "elite sourcing",
          "flak discipline",
          "fear ideology"
        ],
        "cluster:1": [
          "worthy victims",
          "unworthy victims",
          "constructive bloodbaths",
          "nefarious bloodbaths"
        ],
        "cluster:2": [
          "manufacture of consent",
          "engineering of consent",
          "spectator democracy",
          "bewildered herd"
        ],
        "cluster:3": [
          "structural analysis",
          "audience agency",
          "testability critique",
          "filter adaptation"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "elite sourcing",
          "advertising dependence",
          "ownership concentration",
          "flak discipline",
          "fear ideology"
        ],
        "cluster:1": [
          "unworthy victims",
          "constructive bloodbaths",
          "nefarious bloodbaths",
          "worthy victims"
        ],
        "cluster:2": [
          "spectator democracy",
          "manufacture of consent",
          "engineering of consent",
          "bewildered herd"
        ],
        "cluster:3": [
          "filter adaptation",
          "testability critique",
          "structural analysis",
          "audience agency"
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
        "totalLength": 767.1527248772506
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-22T09:48:46.327Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "manufacturing-consent",
      "puzzleRevision": "fnv1a32:cab57adc",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ownership concentration": {
          "x": 190.87,
          "y": 22
        },
        "term:advertising dependence": {
          "x": 383.76,
          "y": 22
        },
        "term:elite sourcing": {
          "x": 610.51,
          "y": 22
        },
        "term:flak discipline": {
          "x": 803.35,
          "y": 22
        },
        "term:fear ideology": {
          "x": 537.14,
          "y": 252.9
        },
        "term:worthy victims": {
          "x": 895.9,
          "y": 89.97
        },
        "term:unworthy victims": {
          "x": 856.59,
          "y": 247.15
        },
        "term:constructive bloodbaths": {
          "x": 867.55,
          "y": 420.98
        },
        "term:nefarious bloodbaths": {
          "x": 874.06,
          "y": 564.93
        },
        "term:manufacture of consent": {
          "x": 335.79,
          "y": 266.87
        },
        "term:engineering of consent": {
          "x": 89.3,
          "y": 534.49
        },
        "term:spectator democracy": {
          "x": 79.85,
          "y": 296.84
        },
        "term:bewildered herd": {
          "x": 67.25,
          "y": 127.67
        },
        "term:structural analysis": {
          "x": 684.62,
          "y": 541.1
        },
        "term:audience agency": {
          "x": 547.97,
          "y": 598
        },
        "term:testability critique": {
          "x": 250.46,
          "y": 598
        },
        "term:filter adaptation": {
          "x": 568.72,
          "y": 478.77
        },
        "term:selective indignation": {
          "x": 697.52,
          "y": 133.21
        },
        "term:necessary illusions": {
          "x": 205.57,
          "y": 192.44
        },
        "term:the war on terror": {
          "x": 452.95,
          "y": 369.49
        },
        "cluster:0": {
          "x": 525.87,
          "y": 114.94
        },
        "cluster:1": {
          "x": 691.18,
          "y": 336.31
        },
        "cluster:2": {
          "x": 251.26,
          "y": 396.48
        },
        "cluster:3": {
          "x": 412.48,
          "y": 535.14
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-22T09:46:55.093Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-10-22T09:47:07.677Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
