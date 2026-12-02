// Generated from content/puzzles/how-agencies-make-law.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-agencies-make-law",
  "title": "How Agencies Make Law",
  "category": "law-governance",
  "subcategories": {
    "law-governance": "constitutional-structure"
  },
  "info": {
    "text": "A federal agency may bind the public only inside a power Congress delegated, only through the procedure a legislative rule requires, and only if the decision survives the review standard that matches the proceeding.",
    "citations": [
      {
        "title": "LII Wex: nondelegation doctrine",
        "url": "https://www.law.cornell.edu/wex/nondelegation_doctrine"
      },
      {
        "title": "J.W. Hampton, Jr. & Co. v. United States, 276 U.S. 394 (1928)",
        "url": "https://www.law.cornell.edu/supremecourt/text/276/394"
      },
      {
        "title": "LII Wex: rulemaking",
        "url": "https://www.law.cornell.edu/wex/rulemaking"
      },
      {
        "title": "5 U.S.C. § 553 (notice-and-comment rulemaking)",
        "url": "https://www.law.cornell.edu/uscode/text/5/553"
      },
      {
        "title": "5 U.S.C. § 706 (scope of judicial review)",
        "url": "https://www.law.cornell.edu/uscode/text/5/706"
      },
      {
        "title": "Motor Vehicle Manufacturers Ass'n v. State Farm, 463 U.S. 29 (1983)",
        "url": "https://www.law.cornell.edu/supremecourt/text/463/29"
      },
      {
        "title": "LII Wex: substantial evidence",
        "url": "https://www.law.cornell.edu/wex/substantial_evidence"
      },
      {
        "title": "Loper Bright Enterprises v. Raimondo (2024)",
        "url": "https://www.law.cornell.edu/supremecourt/text/22-451"
      }
    ]
  },
  "clusters": [
    {
      "id": "delegated-power",
      "name": "Delegated Power",
      "color": "teal",
      "fact": "Congress may delegate regulatory power to an agency. The nondelegation doctrine requires an intelligible principle to guide that power. The Supreme Court has read the limit broadly, and it has rarely struck a statute down under it.",
      "terms": [
        "delegation",
        "intelligible principle",
        "nondelegation doctrine"
      ],
      "seeds": [
        "delegation",
        "intelligible principle"
      ],
      "termInfo": {
        "delegation": "Congress giving an agency authority to make rules with the force of law.",
        "intelligible principle": "The guide a statute must supply so the agency is applying Congress's choice, not inventing its own.",
        "nondelegation doctrine": "The constitutional limit on Congress handing legislative power away. Real, and rarely fatal."
      },
      "info": {
        "text": "Where an agency's power to make binding rules comes from, and the constitutional limit on handing that power over.",
        "links": [
          {
            "href": "https://www.law.cornell.edu/wex/nondelegation_doctrine",
            "label": "LII Wex: nondelegation doctrine"
          }
        ]
      }
    },
    {
      "id": "notice-and-comment",
      "name": "Notice and Comment",
      "color": "blue",
      "fact": "A legislative rule has future effect and binds the public. For that kind of rule, the Administrative Procedure Act generally requires the agency to publish a proposed rule, take public comment, and issue a final rule.",
      "terms": [
        "final rule",
        "legislative rule",
        "proposed rule",
        "public comment"
      ],
      "seeds": [
        "proposed rule",
        "final rule"
      ],
      "termInfo": {
        "final rule": "The rule the agency adopts after comments, with the statement of basis and purpose the statute requires.",
        "legislative rule": "A rule with future effect that binds the public. This is the kind that generally must go through notice and comment.",
        "proposed rule": "The draft the agency publishes so people can see what it means to require.",
        "public comment": "The response period. Affected people can object, suggest changes, and add facts before the rule is final."
      },
      "info": {
        "text": "The public procedure required before a legislative rule can bind people who are not yet in a dispute.",
        "links": [
          {
            "href": "https://www.law.cornell.edu/uscode/text/5/553",
            "label": "5 U.S.C. § 553"
          }
        ]
      }
    },
    {
      "id": "review-of-agency-action",
      "name": "Review of Agency Action",
      "color": "amber",
      "fact": "A court reviews what the agency did on the agency record. It does not take new evidence and redo the policy. Informal action, including most rulemaking, must not be arbitrary and capricious. Formal proceedings are reviewed for substantial evidence, which is relevant evidence a reasonable person could accept and is below a preponderance. The two standards are not synonyms.",
      "terms": [
        "agency record",
        "arbitrary and capricious",
        "substantial evidence"
      ],
      "seeds": [
        "arbitrary and capricious",
        "substantial evidence"
      ],
      "termInfo": {
        "agency record": "The materials the agency had when it decided. Review looks here, not at evidence offered for the first time in court.",
        "arbitrary and capricious": "The standard for most informal action. The agency must show a reasoned connection between the facts it found and the choice it made.",
        "substantial evidence": "The standard for formal proceedings. Enough relevant evidence that a reasonable person could accept the agency's factual finding."
      },
      "info": {
        "text": "How a court looks at an agency decision, and which standard matches the kind of proceeding.",
        "links": [
          {
            "href": "https://www.law.cornell.edu/uscode/text/5/706",
            "label": "5 U.S.C. § 706"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "statutory-authority",
      "term": "statutory authority",
      "clusters": [
        0,
        1
      ],
      "fact": "Publishing a final rule does not create power. A legislative rule is valid only inside the authority the statute delegated, and the comment period cannot supply a power the statute withheld.",
      "info": {
        "text": "The statute is the ceiling. Procedure is not a substitute for it.",
        "links": [
          {
            "href": "https://www.law.cornell.edu/wex/rulemaking",
            "label": "LII Wex: rulemaking"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "delegation",
        "legislative rule"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "administrative-procedure-act",
      "term": "Administrative Procedure Act",
      "clusters": [
        1,
        2
      ],
      "fact": "The Administrative Procedure Act requires notice and comment before a legislative rule binds the public, and it authorizes a court to set aside agency action that is arbitrary and capricious.",
      "info": {
        "text": "One statute supplies both the procedure for making a legislative rule and a standard for setting agency action aside.",
        "links": [
          {
            "href": "https://www.law.cornell.edu/wex/administrative_procedure_act",
            "label": "LII Wex: Administrative Procedure Act"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "legislative rule",
        "arbitrary and capricious"
      ],
      "direction": {
        "kind": "outward"
      }
    }
  ],
  "lenses": [
    {
      "id": "the-limit-on-the-grant",
      "prompt": "Which two terms are the constitutional limit on Congress handing lawmaking power to an agency, rather than the handoff itself?",
      "explanation": "The nondelegation doctrine is the limit, and an intelligible principle is what the statute must contain. Delegation is the handoff those two constrain. Rulemaking steps and review standards are later questions.",
      "targets": [
        "intelligible principle",
        "nondelegation doctrine"
      ],
      "reasons": {
        "intelligible principle": "The guide the statute must give the agency.",
        "nondelegation doctrine": "The constitutional rule that Congress may not hand legislative power over without that guide."
      }
    },
    {
      "id": "before-and-after",
      "prompt": "Which two terms are the agency's draft and the agency's adopted text in a notice-and-comment proceeding?",
      "explanation": "The proposed rule is the draft, and the final rule is what the agency adopts. Public comment is what people submit in between, not a text the agency issues. A legislative rule is the kind of rule that must take this path.",
      "targets": [
        "final rule",
        "proposed rule"
      ],
      "reasons": {
        "final rule": "The text adopted after comments.",
        "proposed rule": "The draft published for comment."
      }
    },
    {
      "id": "two-standards",
      "prompt": "Which two terms are different review standards for different proceedings, not two names for one test?",
      "explanation": "Arbitrary and capricious is the standard for most informal action, including ordinary rulemaking. Substantial evidence is the standard for formal proceedings. The agency record is where the court looks, not the standard it applies.",
      "targets": [
        "arbitrary and capricious",
        "substantial evidence"
      ],
      "reasons": {
        "arbitrary and capricious": "Reasoned decisionmaking, for informal action.",
        "substantial evidence": "Enough evidence a reasonable person could accept, for formal proceedings."
      }
    },
    {
      "id": "power-and-the-rule",
      "prompt": "Which two terms are the grant of power and the kind of rule that can bind the public only inside that grant?",
      "explanation": "Delegation is the grant, and a legislative rule is what binds the public inside it. An intelligible principle limits the grant. A proposed rule and a final rule are stages, and the review standards test the result rather than name the grant.",
      "targets": [
        "delegation",
        "legislative rule"
      ],
      "reasons": {
        "delegation": "The statutory grant of power.",
        "legislative rule": "The binding rule of future effect that the grant must authorize."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "separation-of-powers-and-federalism",
        "reason": "That lesson divides branches and levels of government. This one is the legal limit on the agencies that do the daily lawmaking."
      },
      {
        "id": "tiers-of-scrutiny",
        "reason": "That lesson is how hard a law that classifies people must work. This one is how agencies are allowed to make binding rules at all."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Most binding federal rules are not statutes. Congress delegates power to an agency. The nondelegation doctrine says that grant must contain an intelligible principle, a guide for the agency. The Supreme Court has enforced that limit rarely. The principle still marks the line between a statute and a blank check.\r\n\r\nA legislative rule is an agency statement with future effect that binds the public. For that kind of rule, the Administrative Procedure Act requires a sequence. The agency publishes a proposed rule, receives public comment, and then issues a final rule. A document that only interprets existing law, or that only announces policy, does not automatically take this path.\r\n\r\nA court does not remake the policy. It reviews the agency record. Most rulemaking must not be arbitrary and capricious: the agency has to show a reasoned connection between the facts and the choice. Formal proceedings are reviewed for substantial evidence, meaning evidence a reasonable person could accept as enough, a bar below a preponderance. Since 2024, a court does not accept an agency's reading of a statute merely because the statute is ambiguous. The court interprets the statute.\r\n\r\nThe power, the procedure, and the review are three different questions. A perfect comment period cannot supply authority the statute never gave."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Cursor (Grok 4.7)",
        "model": "Cursor Grok 4.7",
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
      "puzzleId": "how-agencies-make-law",
      "puzzleRevision": "fnv1a32:bf4da9df",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:delegation": {
          "x": 340.87,
          "y": 290.79,
          "pinned": false
        },
        "term:intelligible principle": {
          "x": 420.73,
          "y": 416.34,
          "pinned": false
        },
        "term:nondelegation doctrine": {
          "x": 235.28,
          "y": 395.64,
          "pinned": false
        },
        "term:final rule": {
          "x": 147.94,
          "y": 100.63,
          "pinned": false
        },
        "term:legislative rule": {
          "x": 369.87,
          "y": 164.19,
          "pinned": false
        },
        "term:proposed rule": {
          "x": 265.03,
          "y": 72.4,
          "pinned": false
        },
        "term:public comment": {
          "x": 388.54,
          "y": 23,
          "pinned": false
        },
        "term:agency record": {
          "x": 703.24,
          "y": 308.44,
          "pinned": false
        },
        "term:arbitrary and capricious": {
          "x": 611.67,
          "y": 445.19,
          "pinned": false
        },
        "term:substantial evidence": {
          "x": 797.44,
          "y": 427.68,
          "pinned": false
        },
        "term:statutory authority": {
          "x": 221.43,
          "y": 219.03,
          "pinned": false
        },
        "term:Administrative Procedure Act": {
          "x": 537.1,
          "y": 246.96,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2193.39,
        "score": 2193.3884640619813
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-19T10:48:56.487Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-agencies-make-law",
      "puzzleRevision": "fnv1a32:bf4da9df",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 731.66,
          "y": 250.77,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 452.47,
          "pinned": false
        },
        "cluster:2": {
          "x": 228.34,
          "y": 250.77,
          "pinned": false
        }
      },
      "bridges": {
        "term:statutory authority": {
          "x": 679.37,
          "y": 425.16,
          "pinned": false
        },
        "term:Administrative Procedure Act": {
          "x": 450.25,
          "y": 311.82,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "delegation",
          "intelligible principle",
          "nondelegation doctrine"
        ],
        "cluster:1": [
          "final rule",
          "legislative rule",
          "proposed rule",
          "public comment"
        ],
        "cluster:2": [
          "agency record",
          "arbitrary and capricious",
          "substantial evidence"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "intelligible principle",
          "nondelegation doctrine",
          "delegation"
        ],
        "cluster:1": [
          "proposed rule",
          "legislative rule",
          "public comment",
          "final rule"
        ],
        "cluster:2": [
          "agency record",
          "arbitrary and capricious",
          "substantial evidence"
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
        "totalLength": 532.104098052432
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-19T10:48:57.142Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-agencies-make-law",
      "puzzleRevision": "fnv1a32:bf4da9df",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:delegation": {
          "x": 549.61,
          "y": 444.21
        },
        "term:intelligible principle": {
          "x": 846.91,
          "y": 411.45
        },
        "term:nondelegation doctrine": {
          "x": 760.09,
          "y": 581.27
        },
        "term:final rule": {
          "x": 265.39,
          "y": 559.07
        },
        "term:legislative rule": {
          "x": 431.1,
          "y": 382.19
        },
        "term:proposed rule": {
          "x": 151.66,
          "y": 501.93
        },
        "term:public comment": {
          "x": 134.49,
          "y": 362.84
        },
        "term:agency record": {
          "x": 737.86,
          "y": 22
        },
        "term:arbitrary and capricious": {
          "x": 582.13,
          "y": 288.29
        },
        "term:substantial evidence": {
          "x": 762.53,
          "y": 175.05
        },
        "term:statutory authority": {
          "x": 446.6,
          "y": 543.68
        },
        "term:Administrative Procedure Act": {
          "x": 386.62,
          "y": 196.97
        },
        "cluster:0": {
          "x": 679.84,
          "y": 433.28
        },
        "cluster:1": {
          "x": 276.46,
          "y": 419.33
        },
        "cluster:2": {
          "x": 586.81,
          "y": 88.38
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-19T10:48:57.829Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-19T10:48:55.770Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
