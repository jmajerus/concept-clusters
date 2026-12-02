// Generated from content/puzzles/what-gets-said-offstage.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "what-gets-said-offstage",
  "title": "What gets said offstage",
  "category": "sociology",
  "categories": [
    "sociology",
    "political-science"
  ],
  "subcategories": {
    "political-science": "political-behavior",
    "sociology": "social-stratification"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "James Scott's account of what happens to dissent under conditions where open confrontation is too costly to risk -- from small, deniable acts of everyday resistance to the disguised, half-public forms that let a hidden truth travel further than a name attached to it ever could.",
    "citations": [
      {
        "title": "Domination and the Arts of Resistance: Hidden Transcripts",
        "author": "James C. Scott",
        "publisher": "Yale University Press",
        "year": "1990"
      },
      {
        "title": "Weapons of the Weak: Everyday Forms of Peasant Resistance",
        "author": "James C. Scott",
        "publisher": "Yale University Press",
        "year": "1985",
        "pages": "p. xvi"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-public",
      "name": "Onstage",
      "color": "teal",
      "fact": "The public transcript is the open interaction between the powerful and the less powerful, performed where each can see the other. Scott's point is that almost nobody, on either side, mistakes it for the whole truth. It is a performance both parties know is a performance, kept up because the alternative -- open confrontation -- costs more than either usually wants to pay.",
      "terms": [
        "public transcript",
        "deference",
        "flattery"
      ],
      "seeds": [
        "public transcript",
        "deference"
      ],
      "termInfo": {
        "deference": "The outward performance of respect and submission -- a bow, a title used correctly, an argument not made. It costs little to give and buys a great deal of room underneath it.",
        "flattery": "Praise offered upward, whether or not it is felt. One of the cheapest currencies in an unequal relationship, and one of the most demanded.",
        "public transcript": "The open, official record of an interaction between the powerful and the less powerful -- what gets said where both can hear it and both know they are being watched."
      },
      "info": "The open, on-record interaction between the powerful and the less powerful, performed for each other rather than felt by either."
    },
    {
      "id": "cluster-hidden",
      "name": "Offstage",
      "color": "blue",
      "fact": "The hidden transcript is what gets said out of sight of power -- among servants in the kitchen, workers after the shift, a family behind a closed door. Scott's finding, against a long tradition that read quiet compliance as consent, was that the hidden transcript is usually sharply at odds with the performance given onstage, and that the gap between the two is not confusion. It is where people actually think.",
      "terms": [
        "hidden transcript",
        "grumbling",
        "fantasy of reversal"
      ],
      "seeds": [
        "hidden transcript",
        "grumbling"
      ],
      "termInfo": {
        "fantasy of reversal": "A story, joke, or daydream in which the current order is turned upside down -- the servant giving the orders, the master doing the fetching. Scott finds these recur across very different unequal relationships.",
        "grumbling": "Complaint shared only among trusted equals, safe precisely because the setting itself is what protects it, not anything about how it is phrased.",
        "hidden transcript": "What people say about power when the people with power cannot hear it. Often flatly contradicts the public transcript given only minutes before."
      },
      "info": "What gets said out of sight of power, among people who trust each other enough to drop the performance."
    },
    {
      "id": "cluster-weapons",
      "name": "The weapons of the weak",
      "color": "amber",
      "fact": "Scott spent two years in a Malaysian rice-farming village watching what peasants actually did between the revolts that history books record. What he found was a constant, low-grade struggle waged almost entirely below the threshold of anything anyone could be punished for: work done just badly enough, orders misheard just conveniently enough, small thefts that were never quite provable. None of it overturns anything by itself. All of it adds up.",
      "terms": [
        "foot-dragging",
        "false compliance",
        "feigned ignorance",
        "pilfering",
        "sabotage"
      ],
      "seeds": [
        "foot-dragging",
        "false compliance"
      ],
      "termInfo": {
        "false compliance": "Appearing to do what was ordered while quietly not doing it, or doing it in a way guaranteed to fail. Indistinguishable from incompetence unless it happens too consistently to be accidental.",
        "feigned ignorance": "Claiming not to have understood an order, a rule, or a consequence. Cheap to deploy and almost impossible to disprove.",
        "foot-dragging": "Working slowly enough to blunt an order without ever refusing it outright. The single most common weapon in Scott's account, because it requires no plan and no ally.",
        "pilfering": "Small, informal taking -- grain, tools, time -- kept below whatever amount would force an owner to respond directly.",
        "sabotage": "Damage disguised as accident: a gate left open, a machine run wrong. The most severe of these weapons, and the one requiring the most caution, because it invites the most severe response if traced."
      },
      "info": "The small, deniable, everyday acts Scott catalogued among Malaysian peasants -- resistance that never rises to the level of anything anyone could be charged with."
    },
    {
      "id": "cluster-disguise",
      "name": "Getting it said without saying it",
      "color": "magenta",
      "fact": "Between speaking freely offstage and confronting power directly onstage lies a wide middle ground: saying something true in a form that lets everyone involved deny it meant what it plainly meant. Scott calls this the arts of political disguise. It is how the hidden transcript gets some of the way into public view without ever fully leaving cover.",
      "terms": [
        "rumor",
        "folktale",
        "anonymity",
        "euphemism"
      ],
      "seeds": [
        "rumor",
        "folktale"
      ],
      "termInfo": {
        "anonymity": "An unsigned complaint, an unattributed threat, a message with no traceable author. Removes the one thing that would let power respond to the person rather than the point.",
        "euphemism": "Saying a milder thing that everyone present understands to mean the sharper thing underneath it. Deniable by design.",
        "folktale": "A story about animals, tricksters, or distant kings that everyone present can hear as being about their own situation, while nobody present has to say so.",
        "rumor": "A claim with no traceable origin, which is exactly what lets it travel into rooms a signed statement never could."
      },
      "info": "The forms that let something true about power be said where power can hear it, without anyone having to own having said it."
    }
  ],
  "bridges": [
    {
      "id": "bridge-registers",
      "term": "hidden transcript of practice",
      "clusters": [
        1,
        2
      ],
      "fact": "The hidden transcript is not only spoken. Where grumbling among trusted equals fails to relieve the pressure, or conditions keep worsening, the same refusal tends to migrate from words into small, deniable acts -- a field left half-weeded, a tool that breaks at a convenient moment. Nothing has changed except the register. Underneath, it is the same transcript that was already there.",
      "info": "Scott's observation that the hidden transcript exists in two forms -- as speech among trusted equals, and as practice, in acts too small and too deniable to answer for.",
      "relationKind": "dynamic",
      "idealTerms": [
        "grumbling",
        "foot-dragging"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-performed-obedience",
      "term": "performed obedience",
      "clusters": [
        0,
        2
      ],
      "fact": "From the vantage of power, false compliance and genuine deference look identical -- both present as someone doing what they were told. Read from underneath, they are opposites: one is the relationship working as intended, the other is refusal wearing the relationship's clothes. Neither party watching the performance from outside can tell which one they are seeing, which is exactly what makes it usable.",
      "info": "The point where the public transcript and its subversion become visually identical, and only the outcome tells them apart.",
      "relationKind": "contrast",
      "idealTerms": [
        "deference",
        "false compliance"
      ]
    },
    {
      "id": "bridge-disguise",
      "term": "political disguise",
      "clusters": [
        1,
        3
      ],
      "fact": "A fantasy of the tables turning, told straight, is dangerous. Told as a story about animals, or a joke, or a rumor with no author, it can be said in the open -- even within earshot of the people it is about -- because it can always be disowned. The content of the hidden transcript survives the trip into public view. What it loses is a name attached to whoever said it.",
      "info": "How the content of the hidden transcript gets smuggled into public view, in a form nobody can be made to answer for.",
      "relationKind": "dynamic",
      "idealTerms": [
        "fantasy of reversal",
        "folktale"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "deniable",
      "prompt": "Which of these could be said or done in a way that lets the person responsible credibly deny they meant it?",
      "explanation": "Everything targeted here has a built-in exit: if challenged, the person responsible can credibly claim it meant something else, or that no one in particular said it at all. That deniability is the whole design, not an accident of how these happen to work. Grumbling is the excluded case, and the contrast is exact: it is protected by where it happens rather than by any property of the thing said, which is why it disappears the moment the wrong person is in the room.",
      "targets": [
        "rumor",
        "folktale",
        "anonymity",
        "euphemism",
        "feigned ignorance"
      ],
      "reasons": {
        "anonymity": "Removes the one thing -- a name -- that resistance could be answered to.",
        "euphemism": "Says the sharp thing in words mild enough to disown.",
        "feigned ignorance": "A claim about your own understanding that nobody can climb inside and disprove.",
        "folktale": "Fiction is the disguise; everyone present can hear the target without anyone having said it.",
        "rumor": "No traceable author, so no one to hold to it."
      }
    },
    {
      "id": "acts-not-words",
      "prompt": "Which of these are things a person does, rather than things a person says?",
      "explanation": "Scott's larger claim is that resistance is not primarily a matter of what gets said -- most of it never gets put into words at all. These are things done with the body or the hands rather than argued. Flattery is the excluded case: it looks like behavior but its entire function is verbal, a form of speech that happens to be spoken upward.",
      "targets": [
        "foot-dragging",
        "pilfering",
        "sabotage",
        "deference",
        "false compliance"
      ],
      "reasons": {
        "deference": "A performance carried out physically -- a posture, a title used, an argument not raised -- more than a spoken claim.",
        "false compliance": "An act that looks like obedience and functions as its opposite.",
        "foot-dragging": "The pace of the work itself is the whole statement.",
        "pilfering": "Taking is a physical act with no verbal content at all.",
        "sabotage": "Damage, arranged to look accidental."
      }
    },
    {
      "id": "needs-an-audience",
      "prompt": "Which of these exist because power might be watching, rather than because it isn't?",
      "explanation": "Deference, flattery, false compliance, and feigned ignorance all exist only because someone with power might be watching -- take the watcher away and each of these has no reason to occur. The hidden transcript is the excluded case, and it names the exact opposite condition: it exists only in the watcher's absence, which is what makes it the one entry here that a powerful audience could never see performed, only ever be told about.",
      "targets": [
        "public transcript",
        "deference",
        "flattery",
        "false compliance",
        "feigned ignorance"
      ],
      "reasons": {
        "deference": "A performance with no point unless someone is present to receive it.",
        "false compliance": "Only functions as resistance if it is being observed as compliance.",
        "feigned ignorance": "A claim made to someone in particular, about what that person believes you understood.",
        "flattery": "Praise offered upward has no target if no one upward is listening.",
        "public transcript": "By definition the record kept where both parties can see each other."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Onstage, offstage, and in disguise",
    "summary": "James C. Scott's public and hidden transcripts: the performance the less powerful give in front of power, what they say and do out of its sight, and the disguises that carry dissent into the open without a name attached.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Where leaving isn't possible and speaking openly is dangerous, people still have plenty to say. They say it somewhere else. The political scientist and anthropologist James C. Scott spent much of his career on what the less powerful say and do out of sight of the powerful, and on why so much of history mistook their silence for agreement.\r\n\r\n## Onstage\r\n\r\nScott calls the open interaction between the powerful and the less powerful the **public transcript**: what gets said where both sides can hear and both know they are being watched. Its everyday currency is **deference**, the outward show of respect and submission: a bow, a title used correctly, an argument not made. Another is **flattery**, praise offered upward whether or not it is felt. Both cost little to give and buy a great deal of room underneath.\r\n\r\nScott's point is that hardly anyone on either side takes the public transcript for the whole truth. It is a performance both parties know to be one. It is kept up because open confrontation would cost more than either side usually wants to pay.\r\n\r\n## Offstage\r\n\r\nThe **hidden transcript** is what gets said about power where power can't hear it: among servants in the kitchen, workers after the shift, a family behind a closed door. Its plainest form is **grumbling**, complaint shared only among trusted equals. What makes it safe is the setting, not the wording. Its boldest form is the **fantasy of reversal**, a story, joke, or daydream in which the order is turned upside down and the servant gives the orders. Scott finds such fantasies recurring across very different kinds of domination.\r\n\r\n::: {.note .definition}\r\nAgainst a long tradition that read quiet compliance as consent, Scott argued that the hidden transcript usually contradicts the public one sharply. The gap between them is not confusion. It is where people actually think.\r\n:::\r\n\r\n## The weapons of the weak\r\n\r\nScott first worked this out in a rice-farming village in Malaysia in the late 1970s, watching what peasants did between the revolts that history books record. He found a constant, low-level struggle waged almost entirely below the threshold of anything that could be punished.\r\n\r\n**Foot-dragging** means working slowly enough to blunt an order without ever refusing it. It is the most common of these tactics because it needs no plan and no ally. **False compliance** means appearing to obey while quietly not doing so, or obeying in a way that is sure to fail. **Feigned ignorance** means claiming not to have understood. It is cheap and almost impossible to disprove. **Pilfering** is small, informal taking of grain, tools, or time, kept below whatever amount would force a direct response. **Sabotage** is damage dressed up as accident. It is the most severe of these, and the riskiest if anyone traces it.\r\n\r\nNone of these overturns anything on its own. Together they add up. They are also the **hidden transcript of practice**: when grumbling no longer relieves the pressure, the same refusal moves from words into small, deniable acts. Only the register changes.\r\n\r\nPower can rarely tell the difference. Seen from above, false compliance and real deference look identical: someone doing as they were told. Seen from below, they are opposites. **Performed obedience** is refusal dressed in the relationship's own clothes, and that is exactly what makes it usable.\r\n\r\n## Getting it said without saying it\r\n\r\nBetween speaking freely offstage and confronting power onstage lies a wide middle ground. Scott calls it the arts of **political disguise**: saying something true in a form that lets everyone deny it meant what it plainly meant.\r\n\r\nA **rumor** has no traceable origin, which is what lets it travel into rooms a signed statement never could. A **folktale** about animals, tricksters, or distant kings can be heard by everyone present as being about their own situation, while no one has to say so. **Euphemism** says a milder thing that everyone understands to mean the sharper one underneath. **Anonymity**, in an unsigned complaint or a message with no author, removes the one thing that would let power answer the person rather than the point. Told straight, a fantasy of reversal is dangerous. Disguised in one of these forms, it can be said within earshot of the people it is about. The content survives the trip. What it loses is the speaker's name.\r\n\r\n::: {.note .insight}\r\nSilence in front of power is not the same as agreement. When voice can't be spoken openly, it goes offstage, into practice, or into disguise, and it is still voice.\r\n:::"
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
        "name": "Claude (Opus 5.5)",
        "model": "Claude Opus 5.5",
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
      "puzzleId": "what-gets-said-offstage",
      "puzzleRevision": "fnv1a32:65e9212a",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:public transcript": {
          "x": 531.9,
          "y": 157.58,
          "pinned": false
        },
        "term:deference": {
          "x": 538.09,
          "y": 287.32,
          "pinned": false
        },
        "term:flattery": {
          "x": 650.57,
          "y": 113.07,
          "pinned": false
        },
        "term:hidden transcript": {
          "x": 382.47,
          "y": 514.14,
          "pinned": false
        },
        "term:grumbling": {
          "x": 410.94,
          "y": 387.39,
          "pinned": false
        },
        "term:fantasy of reversal": {
          "x": 274.9,
          "y": 393.82,
          "pinned": false
        },
        "term:foot-dragging": {
          "x": 731.28,
          "y": 523.36,
          "pinned": false
        },
        "term:false compliance": {
          "x": 742.38,
          "y": 384.47,
          "pinned": false
        },
        "term:feigned ignorance": {
          "x": 865.02,
          "y": 474.17,
          "pinned": false
        },
        "term:pilfering": {
          "x": 822.61,
          "y": 596.96,
          "pinned": false
        },
        "term:sabotage": {
          "x": 644.24,
          "y": 597,
          "pinned": false
        },
        "term:rumor": {
          "x": 213.89,
          "y": 173.45,
          "pinned": false
        },
        "term:folktale": {
          "x": 277.5,
          "y": 111.28,
          "pinned": false
        },
        "term:anonymity": {
          "x": 187.16,
          "y": 261.58,
          "pinned": false
        },
        "term:euphemism": {
          "x": 122,
          "y": 179.63,
          "pinned": false
        },
        "term:hidden transcript of practice": {
          "x": 565.36,
          "y": 452.79,
          "pinned": false
        },
        "term:performed obedience": {
          "x": 667.55,
          "y": 245.03,
          "pinned": false
        },
        "term:political disguise": {
          "x": 317.5,
          "y": 234.87,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2759.19,
        "score": 2759.1903571426787
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:12:04.106Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "what-gets-said-offstage",
      "puzzleRevision": "fnv1a32:65e9212a",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 799.73,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 231.67,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 564.33,
          "pinned": false
        },
        "cluster:3": {
          "x": 250.27,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:hidden transcript of practice": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:performed obedience": {
          "x": 788.01,
          "y": 533.21,
          "pinned": false
        },
        "term:political disguise": {
          "x": 314.1,
          "y": 241.3,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "public transcript",
          "deference",
          "flattery"
        ],
        "cluster:1": [
          "hidden transcript",
          "grumbling",
          "fantasy of reversal"
        ],
        "cluster:2": [
          "foot-dragging",
          "false compliance",
          "feigned ignorance",
          "pilfering",
          "sabotage"
        ],
        "cluster:3": [
          "rumor",
          "folktale",
          "anonymity",
          "euphemism"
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
        "totalLength": 367.1236792347169
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:12:07.120Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "what-gets-said-offstage",
      "puzzleRevision": "fnv1a32:65e9212a",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:public transcript": {
          "x": 552.87,
          "y": 598
        },
        "term:deference": {
          "x": 462.13,
          "y": 500.01
        },
        "term:flattery": {
          "x": 422.13,
          "y": 598
        },
        "term:hidden transcript": {
          "x": 414.48,
          "y": 22.55
        },
        "term:grumbling": {
          "x": 548.36,
          "y": 22
        },
        "term:fantasy of reversal": {
          "x": 403.56,
          "y": 189.77
        },
        "term:foot-dragging": {
          "x": 551,
          "y": 237.22
        },
        "term:false compliance": {
          "x": 671.13,
          "y": 496.83
        },
        "term:feigned ignorance": {
          "x": 860.22,
          "y": 216.33
        },
        "term:pilfering": {
          "x": 874.58,
          "y": 349.48
        },
        "term:sabotage": {
          "x": 815.74,
          "y": 447.32
        },
        "term:rumor": {
          "x": 123.77,
          "y": 457.59
        },
        "term:folktale": {
          "x": 428.73,
          "y": 324.27
        },
        "term:anonymity": {
          "x": 69.21,
          "y": 296.55
        },
        "term:euphemism": {
          "x": 130.51,
          "y": 197.87
        },
        "term:hidden transcript of practice": {
          "x": 690.53,
          "y": 116.58
        },
        "term:performed obedience": {
          "x": 548.88,
          "y": 390.07
        },
        "term:political disguise": {
          "x": 247.48,
          "y": 126.46
        },
        "cluster:0": {
          "x": 361.69,
          "y": 519.34
        },
        "cluster:1": {
          "x": 522.07,
          "y": 122.07
        },
        "cluster:2": {
          "x": 723.08,
          "y": 329.89
        },
        "cluster:3": {
          "x": 248.43,
          "y": 339.52
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:12:10.174Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:12:00.991Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
