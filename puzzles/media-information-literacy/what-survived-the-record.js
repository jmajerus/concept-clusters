// Generated from content/puzzles/what-survived-the-record.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "what-survived-the-record",
  "title": "What survived the record",
  "category": "media-information-literacy",
  "categories": [
    "media-information-literacy",
    "public-health"
  ],
  "subcategories": {
    "media-information-literacy": "propaganda-disinformation"
  },
  "info": {
    "text": "How a false picture of a person can be assembled entirely out of true fragments — through pressure applied off the merits, a challenge to standing rather than to evidence, republication that looks like confirmation, and a record that keeps the accusation after the answer is gone. Each mechanism is established separately: strategic litigation in legal scholarship, circular reporting in source criticism, and the coordinated targeting of researchers that Peter Hotez named anti-science aggression.",
    "links": [
      {
        "href": "https://blog.majerus.us/vectors-4-the-ecosystem-strikes-back/",
        "label": "Vectors 4: The Ecosystem Strikes Back"
      },
      {
        "href": "wiki:Source criticism",
        "label": "Source criticism"
      },
      {
        "href": "wiki:Circular reporting",
        "label": "Circular reporting"
      },
      {
        "href": "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3001068",
        "label": "Hotez, \"Anti-science kills\" (PLOS Biology, 2021)"
      },
      {
        "href": "https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3001369",
        "label": "Hotez, \"Mounting antiscience aggression\" (PLOS Biology, 2021)"
      }
    ],
    "citations": [
      {
        "title": "Recommendation CM/Rec(2024)2 on Countering the Use of Strategic Lawsuits Against Public Participation",
        "author": "Council of Europe, Committee of Ministers",
        "publisher": "Council of Europe",
        "year": "2024",
        "url": "https://search.coe.int/cm?i=0900001680af2805"
      },
      {
        "title": "Journalism, Fake News & Disinformation: Handbook for Journalism Education and Training",
        "author": "UNESCO",
        "publisher": "UNESCO",
        "year": "2018",
        "pages": "Modules 5 and 6",
        "url": "https://www.unesco.org/sites/default/files/journalism_fake_news_disinformation_print_friendly_0.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "pressure-applied-off-the-merits",
      "name": "Pressure applied off the merits",
      "color": "teal",
      "fact": "A claim can be neutralized without ever being answered — by making the cost of continuing to make it higher than the person making it is able to bear.",
      "terms": [
        "strategic lawsuit",
        "chilling effect",
        "resource asymmetry",
        "coerced apology"
      ],
      "seeds": [
        "strategic lawsuit",
        "chilling effect"
      ],
      "termInfo": {
        "chilling effect": "The deterrence of lawful speech by the prospect of legal or professional consequences rather than by any ruling.",
        "coerced apology": "A statement issued to end pressure rather than to concede a point, whose wording may be negotiated as part of the settlement.",
        "resource asymmetry": "A mismatch in money, time, institutional backing, or legal support that determines who can afford to continue a dispute.",
        "strategic lawsuit": "Litigation brought less to win than to impose cost, consume time, and deter a critic from continuing."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Whistleblowing"
          }
        ]
      }
    },
    {
      "id": "discrediting-the-messenger",
      "name": "Discrediting the messenger",
      "color": "blue",
      "fact": "Where evidence cannot be answered, the person presenting it can be made the subject instead — and a standard applied to one person but not to others with the same record is the tell.",
      "terms": [
        "ad hominem",
        "credential challenge",
        "special pleading",
        "manufactured controversy"
      ],
      "seeds": [
        "ad hominem",
        "manufactured controversy"
      ],
      "termInfo": {
        "ad hominem": {
          "text": "An attempt to defeat a claim by attacking the character, motives, or standing of the person making it.",
          "links": [
            {
              "href": "wiki:Ad hominem"
            }
          ]
        },
        "credential challenge": "A dispute over whether someone is entitled to speak on a subject, raised in place of a dispute over what they said.",
        "manufactured controversy": "A dispute generated and sustained deliberately, whose appearance of live disagreement is the product rather than a by-product.",
        "special pleading": "Applying a standard to one case while exempting other cases that meet the same conditions, without giving a reason for the exemption."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Source credibility"
          }
        ]
      }
    },
    {
      "id": "manufactured-corroboration",
      "name": "Manufactured corroboration",
      "color": "amber",
      "fact": "A claim republished by a second outlet acquires the look of independent confirmation while adding no second source — the original claim, wearing a second byline.",
      "terms": [
        "circular reporting",
        "amplification network",
        "appearance of independence",
        "laundered claim"
      ],
      "seeds": [
        "circular reporting",
        "amplification network"
      ],
      "termInfo": {
        "amplification network": "A set of outlets or accounts that reliably reproduce each other's material, multiplying reach without multiplying sourcing.",
        "appearance of independence": "The impression that two accounts confirm each other, created by separate publication rather than by separate evidence.",
        "circular reporting": {
          "text": "A situation in which information appears to come from several independent sources but in fact traces back to only one.",
          "links": [
            {
              "href": "wiki:Circular reporting"
            }
          ]
        },
        "laundered claim": "An assertion that acquires credibility by passing through a more reputable venue than the one it started in."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Source criticism"
          }
        ]
      }
    },
    {
      "id": "persistence-in-the-record",
      "name": "Persistence in the record",
      "color": "magenta",
      "fact": "What persists is the accusation, not the answer — a rebuttal can be taken down while the charge stays indexed, and anything reading that record later inherits the asymmetry.",
      "terms": [
        "search indexing",
        "decontextualization",
        "removed rebuttal",
        "unanswered claim"
      ],
      "seeds": [
        "search indexing",
        "unanswered claim"
      ],
      "termInfo": {
        "decontextualization": {
          "text": "The separation of a statement or document from the circumstances that determine what it means.",
          "links": [
            {
              "href": "wiki:Quoting out of context"
            }
          ]
        },
        "removed rebuttal": "A reply that is no longer reachable at its original address, leaving the claim it answered in circulation alone.",
        "search indexing": "The process by which published material is catalogued and made retrievable, independently of whether it was ever contested.",
        "unanswered claim": "An assertion that stands in the record without a visible response, whether because none was made or because the response is gone."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Archive"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "weaponized-retraction",
      "term": "weaponized retraction",
      "clusters": [
        0,
        1
      ],
      "fact": "One document, two readings. As a settlement it records a decision to avoid a cost; as an exhibit it is presented as an admission of wrongdoing. Nothing about the document changes between the two — only what is placed around it.",
      "info": "A statement obtained through pressure and then presented as though it had been volunteered.",
      "conceptId": "weaponized-retraction",
      "relationKind": "contrast",
      "idealTerms": [
        "coerced apology",
        "manufactured controversy"
      ]
    },
    {
      "id": "corroboration",
      "term": "corroboration",
      "clusters": [
        1,
        2
      ],
      "fact": "Corroboration means a second source, not a second appearance. When a discrediting claim travels from one outlet to another, what has increased is its visibility; what has not increased is the evidence behind it.",
      "info": {
        "text": "Independent evidence that supports, qualifies, or contradicts a claim, as distinct from its repetition.",
        "links": [
          {
            "href": "wiki:Corroborating evidence"
          }
        ]
      },
      "conceptId": "corroboration",
      "relationKind": "evaluation",
      "idealTerms": [
        "credential challenge",
        "appearance of independence"
      ]
    },
    {
      "id": "provenance",
      "term": "provenance",
      "clusters": [
        2,
        3
      ],
      "fact": "Manufactured corroboration and durable indexing depend on the same absence: a record that carries a claim without carrying where the claim came from cannot be checked by anyone who arrives later.",
      "info": {
        "text": "The traceable origin and chain of custody of a claim, document, or image.",
        "links": [
          {
            "href": "wiki:Provenance"
          }
        ]
      },
      "conceptId": "provenance",
      "relationKind": "foundation",
      "idealTerms": [
        "laundered claim",
        "decontextualization"
      ]
    }
  ],
  "lenses": [
    {
      "id": "no-one-had-to-lie",
      "prompt": "Which of these steps can occur without anyone stating a falsehood?",
      "explanation": "The apology is issued. The credential gap is real. The second outlet does republish. The index does record it. The answer does come down. Every step can be individually accurate while the picture they assemble is false. Contaminating a record does not require anyone to lie — only that true fragments be moved away from the context that gave them their meaning.",
      "targets": [
        "coerced apology",
        "credential challenge",
        "circular reporting",
        "search indexing",
        "removed rebuttal"
      ],
      "reasons": {
        "circular reporting": "Republication is a real event. What it adds is visibility, not a second source.",
        "coerced apology": "The statement was genuinely made; what is omitted is that it settled a cost, not a question of fact.",
        "credential challenge": "The stated distinction can be accurate while the standard behind it is applied to one person and not another.",
        "removed rebuttal": "A page can be taken down for any reason. The accusation stays up either way.",
        "search indexing": "The index records accurately what was published; it does not record what was contested."
      }
    },
    {
      "id": "absence-as-a-finding",
      "prompt": "Which concepts describe something missing that a careful reader should nonetheless treat as evidence?",
      "explanation": "Absences are easy to read as neutral. They rarely are. A claim that no one has answered, a rebuttal that is no longer reachable, and confirmation that turns out to trace to one source are all findings — they tell you something about the conditions the record was made under, not merely that information is lacking.",
      "targets": [
        "appearance of independence",
        "unanswered claim",
        "removed rebuttal",
        "corroboration",
        "provenance"
      ],
      "reasons": {
        "appearance of independence": "Two outlets, one source: the second appearance is the thing that is missing, disguised as a thing that is present.",
        "corroboration": "Where genuine corroboration should be and is not, its absence bears on how much weight the claim can carry.",
        "provenance": "A claim circulating without its origin cannot be checked, and the missing origin is the reason.",
        "removed rebuttal": "The disappearance of one specific reply, while neighbouring material remains, is itself information.",
        "unanswered claim": "Silence can mean a claim is unanswerable, or that answering it has been made too costly."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "quotations-and-attribution",
        "reason": "Compare a quotation severed from its surrounding context with a document severed from the circumstances that produced it."
      },
      {
        "id": "images-out-of-context",
        "reason": "See the same decontextualization mechanism operating on an image rather than on a person's record."
      },
      {
        "id": "when-correction-fails",
        "reason": "Follow what happens inside an institution when the same discrediting tactics are turned on someone reporting harm."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What the record can still tell you",
    "summary": "Trace what happens when pressure, repetition, and missing context change the evidence a reader can find.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine finding three articles that repeat an accusation about a report. Two link to the first. A response is mentioned but the link to it has gone dead. The search results tell you what circulated and what remains easy to find. To judge the accusation, you need to reconstruct where it came from and what evidence accompanied it.\n\nPeople can face pressure over the cost of speaking. A **strategic lawsuit against public participation**, often called a SLAPP, can burden someone for taking part in public debate. A **chilling effect** is the deterrent effect that pressure can have on others who might speak. When a party apologizes or settles, the resulting document may say something about ending the dispute. Its wording and context determine what it actually concedes.\n\nA challenge to a messenger’s **credentials** can raise a legitimate question about expertise. An **ad hominem** substitutes an attack on the person for a response to their claim. Look at whether the same standards are applied across sources. **Corroboration** requires independent evidence. If several reports all trace back to the same article or document, they show wider circulation of one source. **Circular reporting** occurs when reports appear to confirm one another but ultimately draw on the same origin.\n\n**Provenance** is the history of where a claim or document came from and how it reached the record. **Search indexing** can preserve an accusation’s visibility after a rebuttal or surrounding material disappears. An excerpt can also lose context when it circulates alone. Check dates, versions, and links to original evidence. Look for responses as well as repetitions. The remaining record is evidence about what survived, and determining what happened can require more than that record supplies."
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
      "puzzleId": "what-survived-the-record",
      "puzzleRevision": "fnv1a32:d556bf77",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:strategic lawsuit": {
          "x": 239.87,
          "y": 321.97,
          "pinned": false
        },
        "term:chilling effect": {
          "x": 318.4,
          "y": 448.36,
          "pinned": false
        },
        "term:resource asymmetry": {
          "x": 167.11,
          "y": 462.5,
          "pinned": false
        },
        "term:coerced apology": {
          "x": 91.25,
          "y": 329.09,
          "pinned": false
        },
        "term:ad hominem": {
          "x": 359.14,
          "y": 23,
          "pinned": false
        },
        "term:credential challenge": {
          "x": 493.9,
          "y": 69,
          "pinned": false
        },
        "term:special pleading": {
          "x": 229.8,
          "y": 34.62,
          "pinned": false
        },
        "term:manufactured controversy": {
          "x": 341.32,
          "y": 176.76,
          "pinned": false
        },
        "term:circular reporting": {
          "x": 744.43,
          "y": 372.21,
          "pinned": false
        },
        "term:amplification network": {
          "x": 867.17,
          "y": 253.37,
          "pinned": false
        },
        "term:appearance of independence": {
          "x": 679.3,
          "y": 197.36,
          "pinned": false
        },
        "term:laundered claim": {
          "x": 890.75,
          "y": 413.02,
          "pinned": false
        },
        "term:search indexing": {
          "x": 592.95,
          "y": 384.01,
          "pinned": false
        },
        "term:decontextualization": {
          "x": 669.66,
          "y": 518.81,
          "pinned": false
        },
        "term:removed rebuttal": {
          "x": 512.02,
          "y": 505.11,
          "pinned": false
        },
        "term:unanswered claim": {
          "x": 447.9,
          "y": 370.83,
          "pinned": false
        },
        "term:weaponized retraction": {
          "x": 151.58,
          "y": 179.4,
          "pinned": false
        },
        "term:corroboration": {
          "x": 640.99,
          "y": 30.86,
          "pinned": false
        },
        "term:provenance": {
          "x": 808.71,
          "y": 509.61,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3398.74,
        "score": 3398.7370364627277
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:07.707Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "what-survived-the-record",
      "puzzleRevision": "fnv1a32:d556bf77",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 778.07,
          "y": 234.88,
          "pinned": false
        },
        "cluster:1": {
          "x": 778.07,
          "y": 561.12,
          "pinned": false
        },
        "cluster:2": {
          "x": 271.93,
          "y": 561.12,
          "pinned": false
        },
        "cluster:3": {
          "x": 271.93,
          "y": 234.88,
          "pinned": false
        }
      },
      "bridges": {
        "term:weaponized retraction": {
          "x": 752.2,
          "y": 387.28,
          "pinned": false
        },
        "term:corroboration": {
          "x": 525,
          "y": 561.12,
          "pinned": false
        },
        "term:provenance": {
          "x": 297.8,
          "y": 387.28,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "strategic lawsuit",
          "chilling effect",
          "resource asymmetry",
          "coerced apology"
        ],
        "cluster:1": [
          "ad hominem",
          "credential challenge",
          "special pleading",
          "manufactured controversy"
        ],
        "cluster:2": [
          "circular reporting",
          "amplification network",
          "appearance of independence",
          "laundered claim"
        ],
        "cluster:3": [
          "search indexing",
          "decontextualization",
          "removed rebuttal",
          "unanswered claim"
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
        "totalLength": 323.4677550390038
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:42:10.139Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "what-survived-the-record",
      "puzzleRevision": "fnv1a32:d556bf77",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:strategic lawsuit": {
          "x": 322.28,
          "y": 37.89
        },
        "term:chilling effect": {
          "x": 440.65,
          "y": 137.61
        },
        "term:resource asymmetry": {
          "x": 471.2,
          "y": 22
        },
        "term:coerced apology": {
          "x": 518.93,
          "y": 260.02
        },
        "term:ad hominem": {
          "x": 765.31,
          "y": 216.47
        },
        "term:credential challenge": {
          "x": 667.11,
          "y": 305.96
        },
        "term:special pleading": {
          "x": 889.6,
          "y": 598
        },
        "term:manufactured controversy": {
          "x": 864.4,
          "y": 302.85
        },
        "term:circular reporting": {
          "x": 438.05,
          "y": 572.98
        },
        "term:amplification network": {
          "x": 613.66,
          "y": 598
        },
        "term:appearance of independence": {
          "x": 520.02,
          "y": 365.02
        },
        "term:laundered claim": {
          "x": 384.14,
          "y": 260.39
        },
        "term:search indexing": {
          "x": 67.25,
          "y": 292.13
        },
        "term:decontextualization": {
          "x": 132.03,
          "y": 425.65
        },
        "term:removed rebuttal": {
          "x": 70.4,
          "y": 142.99
        },
        "term:unanswered claim": {
          "x": 176.19,
          "y": 44.71
        },
        "term:weaponized retraction": {
          "x": 861.29,
          "y": 112.64
        },
        "term:corroboration": {
          "x": 605.38,
          "y": 446.46
        },
        "term:provenance": {
          "x": 271.11,
          "y": 386.63
        },
        "cluster:0": {
          "x": 640.17,
          "y": 100.75
        },
        "cluster:1": {
          "x": 771.31,
          "y": 476.25
        },
        "cluster:2": {
          "x": 433.58,
          "y": 433.05
        },
        "cluster:3": {
          "x": 216.63,
          "y": 232.81
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:42:12.622Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:42:04.627Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
