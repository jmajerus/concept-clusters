// Generated from content/puzzles/from-person-to-object.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "from-person-to-object",
  "title": "From person to object",
  "category": "humanities",
  "info": {
    "text": "How a person can be compressed into a function, category, or threat—and how voice, particularity, recognition, and moral imagination resist that reduction.",
    "links": [
      {
        "href": "wiki:Objectification"
      }
    ],
    "citations": [
      {
        "title": "Objectification",
        "author": "Nussbaum, Martha C.",
        "publisher": "Philosophy & Public Affairs",
        "year": "1995",
        "pages": "249–291",
        "url": "https://www.mit.edu/~shaslang/mprg/nussbaumO.pdf"
      },
      {
        "title": "I and Thou",
        "author": "Buber, Martin",
        "publisher": "Free Press",
        "year": "1971",
        "pages": "Part One",
        "url": "https://www.simonandschuster.com/books/I-And-Thou/Martin-Buber/9780684717258"
      },
      {
        "title": "The Struggle Against Dehumanization in the Age of AI",
        "author": "Majerus, John",
        "year": "2025",
        "pages": "264–265"
      }
    ]
  },
  "clusters": [
    {
      "id": "functional-reduction",
      "name": "Functional reduction",
      "color": "teal",
      "fact": "Functional categories help organize work and knowledge, but they become objectifying when the role, market profile, case, or risk designation is allowed to stand in for the whole person.",
      "terms": [
        "labor unit",
        "case type",
        "market segment",
        "security risk"
      ],
      "seeds": [
        "labor unit",
        "market segment"
      ],
      "termInfo": {
        "labor unit": {
          "text": "A representation of a worker chiefly in terms of available or productive labor.",
          "links": [
            {
              "href": "wiki:Workforce"
            }
          ]
        },
        "case type": {
          "text": "A predefined class used to group matters that share administrative or procedural features.",
          "links": [
            {
              "href": "wiki:Classification"
            }
          ]
        },
        "market segment": {
          "text": "A group of potential consumers treated as sharing characteristics relevant to marketing.",
          "links": [
            {
              "href": "wiki:Market segmentation"
            }
          ]
        },
        "security risk": {
          "text": "A person, condition, or event evaluated primarily by the danger it may pose.",
          "links": [
            {
              "href": "wiki:Risk assessment"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Objectification"
          }
        ]
      }
    },
    {
      "id": "erasure-of-subjectivity",
      "name": "Erasure of subjectivity",
      "color": "blue",
      "fact": "Subjectivity is erased when a person's testimony, agency, emotional experience, identity, or distinctiveness is treated as irrelevant to how they may be understood or treated.",
      "terms": [
        "silenced testimony",
        "denied agency",
        "emotional dismissal",
        "presumed interchangeability"
      ],
      "seeds": [
        "denied agency",
        "emotional dismissal"
      ],
      "termInfo": {
        "silenced testimony": {
          "text": "A person's account is prevented, ignored, or made unable to influence judgment.",
          "links": [
            {
              "href": "wiki:Testimony"
            }
          ]
        },
        "denied agency": {
          "text": "Failure to regard a person as capable of intention, choice, and meaningful action.",
          "links": [
            {
              "href": "wiki:Agency (philosophy)"
            }
          ]
        },
        "emotional dismissal": {
          "text": "Rejection or minimization of another person's reported emotional experience.",
          "links": [
            {
              "href": "wiki:Emotional validation"
            }
          ]
        },
        "presumed interchangeability": {
          "text": "The assumption that one person can replace another without loss of morally relevant individuality.",
          "links": [
            {
              "href": "wiki:Fungibility"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Subjectivity"
          }
        ]
      }
    },
    {
      "id": "withdrawal-of-moral-regard",
      "name": "Withdrawal of moral regard",
      "color": "amber",
      "fact": "Moral regard is withdrawn when dignity becomes conditional, people are placed outside ordinary protection, blame is assigned by group membership, or cruelty becomes familiar enough to escape notice.",
      "terms": [
        "conditional dignity",
        "moral exclusion",
        "collective blame",
        "normalized cruelty"
      ],
      "seeds": [
        "moral exclusion",
        "collective blame"
      ],
      "termInfo": {
        "conditional dignity": {
          "text": "The treatment of human worth as something that can be earned, forfeited, or withheld.",
          "links": [
            {
              "href": "wiki:Dignity"
            }
          ]
        },
        "moral exclusion": {
          "text": "Placement of people outside the boundary within which ordinary moral rules and protections are understood to apply.",
          "links": [
            {
              "href": "wiki:Moral exclusion"
            }
          ]
        },
        "collective blame": {
          "text": "Assignment of responsibility to members of a group for acts they did not individually commit.",
          "links": [
            {
              "href": "wiki:Collective responsibility"
            }
          ]
        },
        "normalized cruelty": {
          "text": "Cruel treatment made familiar, expected, or socially ordinary through repetition and acceptance.",
          "links": [
            {
              "href": "wiki:Cruelty"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Moral exclusion"
          }
        ]
      }
    },
    {
      "id": "restoring-personhood",
      "name": "Restoring personhood",
      "color": "magenta",
      "fact": "Personhood is restored through attention to biography, first-person voice, reciprocal recognition, and moral imagination that makes the other's experience relevant to judgment.",
      "terms": [
        "particular biography",
        "first-person voice",
        "reciprocal recognition",
        "moral imagination"
      ],
      "seeds": [
        "first-person voice",
        "moral imagination"
      ],
      "termInfo": {
        "particular biography": {
          "text": "The concrete history and circumstances that make a person's life irreducible to a general category.",
          "links": [
            {
              "href": "wiki:Biography"
            }
          ]
        },
        "first-person voice": {
          "text": "A person's account of experience expressed from their own standpoint.",
          "links": [
            {
              "href": "wiki:First-person narrative"
            }
          ]
        },
        "reciprocal recognition": {
          "text": "Mutual acknowledgment of each participant as a subject with standing, agency, and claims upon the other.",
          "links": [
            {
              "href": "wiki:Recognition (sociology)"
            }
          ]
        },
        "moral imagination": {
          "text": "The capacity to envision the human meaning and possible consequences of action beyond one's immediate standpoint.",
          "links": [
            {
              "href": "wiki:Imagination"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Recognition (sociology)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "i-it-relation",
      "term": "I–It relation",
      "clusters": [
        0,
        1
      ],
      "fact": "An I–It relation connects functional reduction with erased subjectivity by approaching the other chiefly as an object to use, classify, manage, or experience rather than as a participant in mutual relation.",
      "info": {
        "text": "Martin Buber's term for relating to something or someone as an object of use or experience rather than as a Thou encountered in mutual relation.",
        "links": [
          {
            "href": "wiki:I and Thou"
          }
        ]
      },
      "conceptId": "i-it-relation",
      "relationKind": "dynamic",
      "idealTerms": [
        "labor unit",
        "presumed interchangeability"
      ]
    },
    {
      "id": "dehumanization",
      "term": "dehumanization",
      "clusters": [
        1,
        2
      ],
      "fact": "Dehumanization connects erased subjectivity with withdrawn moral regard: when people are denied agency, feeling, individuality, or full humanness, exclusion and cruelty become easier to justify.",
      "info": {
        "text": "The denial or diminishment of human qualities, individuality, or moral standing.",
        "links": [
          {
            "href": "wiki:Dehumanization"
          }
        ]
      },
      "conceptId": "dehumanization",
      "relationKind": "dynamic",
      "idealTerms": [
        "denied agency",
        "moral exclusion"
      ]
    },
    {
      "id": "recognition",
      "term": "recognition",
      "clusters": [
        2,
        3
      ],
      "fact": "Recognition marks the boundary between withdrawal and restoration: exclusion denies a person's standing within the moral community, while reciprocal recognition receives the other as a particular subject with dignity and voice.",
      "info": {
        "text": "Acknowledgment of another person's standing, identity, claims, or achievements within a social relationship.",
        "links": [
          {
            "href": "wiki:Recognition (sociology)"
          }
        ]
      },
      "conceptId": "recognition",
      "relationKind": "contrast",
      "idealTerms": [
        "conditional dignity",
        "reciprocal recognition"
      ]
    }
  ],
  "lenses": [
    {
      "id": "compressing-the-person",
      "prompt": "Which concepts compress a person into a function, category, risk, or replaceable instance?",
      "explanation": "Reduction can occur through administrative, economic, or security categories and through assumptions that individual identity or experience makes no meaningful difference.",
      "targets": [
        "labor unit",
        "case type",
        "market segment",
        "security risk",
        "presumed interchangeability"
      ],
      "reasons": {
        "labor unit": "The person is represented primarily by productive capacity.",
        "case type": "Particular circumstances are absorbed into a predefined administrative class.",
        "market segment": "A person becomes an instance of a consumer profile.",
        "security risk": "A person is interpreted chiefly through a projected danger.",
        "presumed interchangeability": "One person is treated as substitutable for another without morally relevant loss."
      }
    },
    {
      "id": "denying-subjectivity",
      "prompt": "Which concepts deny or disregard a person's voice, agency, experience, or individual responsibility?",
      "explanation": "Subjectivity is denied when testimony is not heard, agency and feeling are discounted, responsibility is assigned by group identity, or the other is approached as an object rather than a participant in relationship.",
      "targets": [
        "silenced testimony",
        "denied agency",
        "emotional dismissal",
        "collective blame",
        "I–It relation",
        "dehumanization"
      ],
      "reasons": {
        "silenced testimony": "The person's own account is prevented from entering judgment.",
        "denied agency": "The person is not treated as capable of intention, choice, or self-direction.",
        "emotional dismissal": "The person's lived experience is rejected as irrelevant or irrational.",
        "collective blame": "Responsibility is assigned through membership rather than individual action.",
        "I–It relation": "The other is approached as an object to use, classify, or experience.",
        "dehumanization": "Human qualities and moral standing are denied or diminished."
      }
    },
    {
      "id": "restoring-personhood",
      "prompt": "Which concepts restore attention to a person as a particular subject with voice, history, dignity, and agency?",
      "explanation": "Restoring personhood requires more than avoiding insults: it means receiving a person's own voice, attending to biography and circumstance, recognizing mutual standing, and imagining consequences from beyond one's immediate viewpoint.",
      "targets": [
        "particular biography",
        "first-person voice",
        "reciprocal recognition",
        "moral imagination",
        "recognition"
      ],
      "reasons": {
        "particular biography": "A concrete life history resists reduction to a generic type.",
        "first-person voice": "The person can describe experience in their own terms.",
        "reciprocal recognition": "Each participant acknowledges the other as a subject with standing.",
        "moral imagination": "Another person's experience and possible future become morally vivid.",
        "recognition": "The other's status as a person within the moral community is affirmed."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Follow objectification into broader diagnostic pathways, then examine practices that restore recognition and human regard."
    },
    "entries": [
      {
        "id": "distortion-and-magnification",
        "reason": "Place reduction of the person within a wider framework of epistemic and moral distortion.",
        "via": [
          "abstraction",
          "moral exclusion"
        ]
      },
      {
        "id": "moral-disengagement-and-moral-inversion",
        "reason": "Distinguish treating people as less morally relevant from the mechanisms that excuse or celebrate harmful conduct.",
        "via": [
          "dehumanization",
          "moral orientation"
        ]
      },
      {
        "id": "restorative-patterns",
        "reason": "Move from reduction and exclusion toward practices that preserve dignity, voice, particularity, and relationship.",
        "via": [
          "recognition",
          "moral imagination"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "When a category takes the place of a person",
    "summary": "Trace how a useful description can erase someone’s voice and narrow the concern they receive.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A clinic needs case numbers to match patients with records. The number serves the patient when it helps staff find the right information. It starts to stand in for the patient when a staff member treats everything that fails to fit the file as irrelevant. **Functional reduction** happens when a useful description, such as a role, case type, or risk category, becomes the whole account of the person.\n\n**Objectification** can take several forms. Someone may be treated chiefly as a tool for a purpose, as interchangeable with anyone in the same role, or as having experiences that carry no weight. **Subjectivity** names a person’s standpoint and lived experience. A decision can erase it even after the person has spoken, if their testimony counts for nothing and they have no meaningful say. Martin Buber’s **I–It relation** names a way of encountering another through use, classification, or experience. Trouble grows when that way of relating leaves no room for the other to answer back as a participant.\n\nThe loss of voice can change who receives ordinary moral concern. **Moral exclusion** places some people outside the protections or fairness usually extended to others. Collective blame makes that move easier by assigning people guilt through group membership. Cruel treatment can then come to seem routine.\n\n**Recognition** begins by letting someone’s account and particular circumstances matter to what happens. In the clinic, asking what the record leaves out can reveal why the prescribed arrangement is unworkable. **Moral imagination** means thinking through the consequences from the patient’s position, then checking that picture with them."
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
      "puzzleId": "from-person-to-object",
      "puzzleRevision": "fnv1a32:b43cfab2",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:labor unit": {
          "x": 157.24,
          "y": 554.38,
          "pinned": false
        },
        "term:case type": {
          "x": 50.35,
          "y": 540.99,
          "pinned": false
        },
        "term:market segment": {
          "x": 113.78,
          "y": 438.67,
          "pinned": false
        },
        "term:security risk": {
          "x": 243.11,
          "y": 469.91,
          "pinned": false
        },
        "term:silenced testimony": {
          "x": 624.54,
          "y": 539.53,
          "pinned": false
        },
        "term:denied agency": {
          "x": 552.09,
          "y": 413.17,
          "pinned": false
        },
        "term:emotional dismissal": {
          "x": 699.51,
          "y": 393.06,
          "pinned": false
        },
        "term:presumed interchangeability": {
          "x": 434.8,
          "y": 541.66,
          "pinned": false
        },
        "term:conditional dignity": {
          "x": 688.12,
          "y": 88.51,
          "pinned": false
        },
        "term:moral exclusion": {
          "x": 722.7,
          "y": 239.7,
          "pinned": false
        },
        "term:collective blame": {
          "x": 835.55,
          "y": 147.64,
          "pinned": false
        },
        "term:normalized cruelty": {
          "x": 861.96,
          "y": 300.47,
          "pinned": false
        },
        "term:particular biography": {
          "x": 338.45,
          "y": 190.81,
          "pinned": false
        },
        "term:first-person voice": {
          "x": 504.23,
          "y": 165.38,
          "pinned": false
        },
        "term:reciprocal recognition": {
          "x": 404.29,
          "y": 23,
          "pinned": false
        },
        "term:moral imagination": {
          "x": 448.23,
          "y": 313.38,
          "pinned": false
        },
        "term:I–It relation": {
          "x": 269.85,
          "y": 597,
          "pinned": false
        },
        "term:dehumanization": {
          "x": 591.3,
          "y": 286.05,
          "pinned": false
        },
        "term:recognition": {
          "x": 555.7,
          "y": 35.88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3210.26,
        "score": 3210.255952264743
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:39:23.826Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "from-person-to-object",
      "puzzleRevision": "fnv1a32:b43cfab2",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 791.68,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 568.67,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 227.33,
          "pinned": false
        },
        "cluster:3": {
          "x": 258.32,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:I–It relation": {
          "x": 754.51,
          "y": 579.5,
          "pinned": false
        },
        "term:dehumanization": {
          "x": 499.13,
          "y": 387.28,
          "pinned": false
        },
        "term:recognition": {
          "x": 318.12,
          "y": 239.13,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "labor unit",
          "case type",
          "market segment",
          "security risk"
        ],
        "cluster:1": [
          "silenced testimony",
          "denied agency",
          "emotional dismissal",
          "presumed interchangeability"
        ],
        "cluster:2": [
          "conditional dignity",
          "moral exclusion",
          "collective blame",
          "normalized cruelty"
        ],
        "cluster:3": [
          "particular biography",
          "first-person voice",
          "reciprocal recognition",
          "moral imagination"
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
        "totalLength": 312.7968309629845
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:39:25.794Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "from-person-to-object",
      "puzzleRevision": "fnv1a32:b43cfab2",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:labor unit": {
          "x": 609.32,
          "y": 119.25
        },
        "term:case type": {
          "x": 297.49,
          "y": 22
        },
        "term:market segment": {
          "x": 562.21,
          "y": 22
        },
        "term:security risk": {
          "x": 421.41,
          "y": 26.77
        },
        "term:silenced testimony": {
          "x": 732.25,
          "y": 441.82
        },
        "term:denied agency": {
          "x": 899.05,
          "y": 534.89
        },
        "term:emotional dismissal": {
          "x": 880.15,
          "y": 185.53
        },
        "term:presumed interchangeability": {
          "x": 692.54,
          "y": 268.84
        },
        "term:conditional dignity": {
          "x": 347.26,
          "y": 452.99
        },
        "term:moral exclusion": {
          "x": 703.6,
          "y": 530.95
        },
        "term:collective blame": {
          "x": 450.55,
          "y": 595.29
        },
        "term:normalized cruelty": {
          "x": 612.33,
          "y": 598
        },
        "term:particular biography": {
          "x": 319.21,
          "y": 154.48
        },
        "term:first-person voice": {
          "x": 144.82,
          "y": 170.13
        },
        "term:reciprocal recognition": {
          "x": 160.73,
          "y": 485.35
        },
        "term:moral imagination": {
          "x": 73.55,
          "y": 325.74
        },
        "term:I–It relation": {
          "x": 755.36,
          "y": 98.87
        },
        "term:dehumanization": {
          "x": 792.06,
          "y": 598
        },
        "term:recognition": {
          "x": 410.62,
          "y": 313.48
        },
        "cluster:0": {
          "x": 498.61,
          "y": 169.16
        },
        "cluster:1": {
          "x": 867.55,
          "y": 373.85
        },
        "cluster:2": {
          "x": 540.82,
          "y": 427.05
        },
        "cluster:3": {
          "x": 244.23,
          "y": 315.18
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:39:27.709Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:39:21.913Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
