// Generated from content/puzzles/freedom-from-freedom-to.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "freedom-from-freedom-to",
  "title": "Freedom From, Freedom To",
  "category": "political-science",
  "categories": [
    "political-science",
    "philosophy"
  ],
  "subcategories": {
    "philosophy": "political-philosophy"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Isaiah Berlin's argument that 'freedom' names two entirely legitimate but incompatible things -- and his warning that one of them, positive liberty, is far more easily turned into an alibi for coercion than the other.",
    "citations": [
      {
        "title": "Two Concepts of Liberty, in Four Essays on Liberty",
        "author": "Isaiah Berlin",
        "publisher": "Oxford University Press",
        "year": "1969"
      }
    ]
  },
  "clusters": [
    {
      "id": "negative-liberty",
      "name": "Negative Liberty",
      "color": "teal",
      "fact": "Negative liberty asks a single question: within what area can a person act without other people getting in the way? Berlin traced it to Hobbes's idea that liberty lives in the silence of the law -- wherever no rule or person obstructs you, you are free, regardless of whether you have the means, talent, or luck to actually achieve anything with that freedom.",
      "terms": [
        "non-interference",
        "coercion by others",
        "silence of the law",
        "area of unobstructed action"
      ],
      "seeds": [
        "non-interference",
        "coercion by others"
      ],
      "termInfo": {
        "area of unobstructed action": "Berlin's own phrasing: the region within which a person is left to do or be what they are able to do or be, without others interfering.",
        "coercion by others": "The only thing negative liberty counts as a genuine threat to freedom -- deliberate interference by another person, not misfortune, poverty, or a lack of ability.",
        "silence of the law": "Hobbes's phrase, from Leviathan: the liberty of subjects lies in whatever the law does not reach."
      },
      "info": {
        "text": "Freedom as the absence of deliberate interference by other people -- the area within which a person can act unobstructed, whatever they choose to do with it.",
        "links": [
          {
            "href": "wiki:Negative and positive liberty"
          }
        ]
      }
    },
    {
      "id": "positive-liberty",
      "name": "Positive Liberty",
      "color": "amber",
      "fact": "Positive liberty asks a different question: who, or what, is actually in charge of a person's choices? Its answer is self-mastery -- being directed by one's own rational will rather than by impulse, habit, or someone else's command. Berlin treated this as a real and legitimate freedom, not a lesser one, right up until it gets appropriated for a very different purpose.",
      "terms": [
        "self-mastery",
        "the rational will",
        "freedom to",
        "autonomy"
      ],
      "seeds": [
        "self-mastery",
        "the rational will"
      ],
      "termInfo": {
        "autonomy": "Self-rule, as opposed to dependence on someone else's decisions -- a second, related sense in which Berlin used positive liberty.",
        "freedom to": "The positive sense in its plainest form: freedom to be one's own master and pursue one's own purposes. Berlin kept the means and resources needed to act on it apart, as conditions that make liberty worth having.",
        "the rational will": "The part of a person positive liberty identifies as the one that ought to be doing the choosing."
      },
      "info": "Freedom as self-direction: being the author of one's own choices, ruled by one's own rational will rather than by external command or internal impulse."
    },
    {
      "id": "the-totalitarian-opening",
      "name": "The Totalitarian Opening",
      "color": "magenta",
      "fact": "Berlin's central warning was historical, not hypothetical: positive liberty's logic has been used to justify oppression far more often than negative liberty's has. Once you grant that a person has a higher, rational self distinct from their everyday one, someone else can claim to speak for that higher self -- and Rousseau's own phrase for the result was that a person could rightly be forced to be free.",
      "terms": [
        "divided self",
        "forced to be free",
        "the general will"
      ],
      "seeds": [
        "divided self",
        "forced to be free"
      ],
      "termInfo": {
        "divided self": "The split between a 'higher,' rational self and a 'lower,' empirical one -- a split Berlin reports rather than endorses, since granting it is what makes the rest of this cluster possible.",
        "forced to be free": "Rousseau's phrase, taken up by later regimes: coercing someone's everyday self is redescribed as liberating their true, rational self.",
        "the general will": "The collective version of the same move -- an individual's real interest identified with the group's, licensing coercion in the name of an interest the person may not recognize as their own."
      },
      "info": {
        "text": "Berlin's warning about how positive liberty's own internal logic -- not a distortion of it, but a short step from it -- has historically been used to justify coercion in freedom's own name.",
        "links": [
          {
            "href": "wiki:Isaiah Berlin"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-obstacle",
      "term": "obstacle",
      "clusters": [
        0,
        1
      ],
      "fact": "The two traditions disagree about what actually counts as an obstacle to freedom. Negative liberty counts only interference by other people: lacking an ability limits capacity, and poverty becomes unfreedom only where other people's arrangements produce it. Positive liberty extends the count to obstacles inside a person too: an irrational passion or an undisciplined lower self can be exactly what freedom requires overcoming.",
      "relationKind": "contrast",
      "idealTerms": [
        "coercion by others",
        "self-mastery"
      ]
    },
    {
      "id": "bridge-the-true-self",
      "term": "the true self",
      "clusters": [
        1,
        2
      ],
      "fact": "Self-mastery already assumes a split between a higher, rational self and a lower, empirical one -- Berlin's whole warning is that this split, once granted, creates an opening: if someone else can claim to know your higher self better than your everyday self does, coercing the everyday self can be redescribed as liberation rather than force.",
      "relationKind": "dynamic",
      "idealTerms": [
        "self-mastery",
        "divided self"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-silence",
      "term": "silence",
      "clusters": [
        0,
        2
      ],
      "fact": "This is exactly the opening negative liberty refuses to create. Because it asks only whether someone else is interfering, and never claims to know what a person's true interests actually are, it gives a would-be liberator no foothold for insisting that coercion is really freedom in disguise.",
      "relationKind": "contrast",
      "idealTerms": [
        "silence of the law",
        "forced to be free"
      ]
    }
  ],
  "lenses": [
    {
      "id": "requires-a-claim-about-your-true-self",
      "prompt": "Which of these license coercing a person in the name of their own real interests?",
      "explanation": "Forced to be free is Rousseau's phrase for the result: the everyday self coerced in the name of the true one. The general will is the collective form of the same move, an individual's real interest identified with the group's. Both need someone to claim knowledge of a person's true interests. Negative liberty never has to make a claim like this about anyone, which is exactly Berlin's point about where it stays safer.",
      "targets": [
        "forced to be free",
        "the general will"
      ],
      "reasons": {
        "forced to be free": "Coercion of the everyday self redescribed as liberation of the true one.",
        "the general will": "The collective version: the group's will declared to be each member's real interest, licensing the same coercion."
      }
    },
    {
      "id": "genuine-senses-of-liberty",
      "prompt": "Which of these are legitimate senses of freedom in Berlin's own account, rather than the corruption of one of them?",
      "explanation": "Berlin defended both negative and positive liberty as real, legitimate human goals. His warning was never that positive liberty is inherently false, only that its logic is more easily hijacked than negative liberty's. Non-interference and the area of unobstructed action describe the negative side; self-mastery, freedom to, and autonomy describe the positive side. Forced to be free and the general will are what happen once the positive side gets hijacked.",
      "targets": [
        "non-interference",
        "area of unobstructed action",
        "self-mastery",
        "freedom to",
        "autonomy"
      ],
      "reasons": {
        "area of unobstructed action": "Berlin's own definition of negative liberty: the region in which a person is left alone to act.",
        "autonomy": "Self-rule as opposed to dependence on others -- still a legitimate form of freedom in Berlin's own account.",
        "freedom to": "The positive sense in its plainest form: being free to pursue one's own purposes.",
        "non-interference": "Negative liberty's core claim, and the one Berlin thought hardest to weaponize.",
        "self-mastery": "Positive liberty's legitimate core, before any claim about someone else's 'truer' self enters."
      }
    },
    {
      "id": "the-higher-self-premise",
      "prompt": "Which of these presuppose a higher self that ought to rule a lower one?",
      "explanation": "To speak of mastering oneself is already to divide a person in two: a rational will that ought to govern and an everyday self of passing desires that ought to obey. The divided self names that split outright, and the true self is its higher half. Nothing here yet licenses coercing anyone. Berlin's point is that this premise is where the later step begins.",
      "targets": [
        "self-mastery",
        "the rational will",
        "divided self",
        "the true self"
      ],
      "reasons": {
        "divided self": "The split between a higher, rational self and a lower, empirical one, stated explicitly.",
        "self-mastery": "Mastery of oneself requires a self that masters and a self that is mastered.",
        "the rational will": "The part positive liberty appoints to rule over impulse and habit.",
        "the true self": "The higher half of that split -- the self someone may later claim to speak for."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "## Two questions about liberty\r\n\r\nIn 1958 Isaiah Berlin gave his inaugural lecture at Oxford, \"Two Concepts of Liberty.\" He argued that *freedom* had long carried two distinct meanings, each answering a different question, and that confusing them had consequences far beyond philosophy.\r\n\r\n**Negative liberty** answers the question: how large is the area within which I can act without other people interfering? I am free to the extent that no one stops me. In this sense, unfreedom comes only from deliberate human interference. Being unable to fly or to read Greek limits ability; liberty is a separate matter. Berlin drew the line by cause. If poverty keeps someone from buying bread, that counts as unfreedom where other people's arrangements produce it. He also kept liberty apart from the conditions that make it worth having. Freedom may mean little to someone without education or means, but supplying those things, in his view, advances equality or welfare. Hobbes put the core idea in a phrase: the liberty of subjects depends on the silence of the law.\r\n\r\n**Positive liberty** answers a different question: who or what controls my choices? Its root is the wish to be one's own master, governed by one's own reason and purposes instead of by outside forces or passing impulse. Berlin treated this as a genuine and serious ideal. Self-mastery and autonomy are things people rightly want.\r\n\r\nThe two can come apart. A benevolent autocrat might leave subjects a wide field of private action, a great deal of negative liberty, while giving them no share in governing. A democracy can intrude deeply into private life. Negative liberty asks how far I am governed; positive liberty asks by whom.\r\n\r\n## How self-mastery turns into coercion\r\n\r\nBerlin's warning concerns the idea of self-mastery. To speak of mastering oneself is to imagine two selves: a higher, rational self that ought to rule, and a lower, empirical self of passing desires that ought to obey. Once that division is granted, a further step becomes available. If my true self wants what reason requires, then whoever claims to know what reason requires (a party, a church, a nation, a state) can claim to speak for my true self against my everyday wishes. Coercing me can then be described as liberating me.\r\n\r\nBerlin traced this pattern through Rousseau. For Rousseau, the general will expressed the real interest of every citizen, and anyone who refused to obey it could be forced to be free. Berlin saw the same logic at work in the revolutionary and totalitarian regimes of the twentieth century.\r\n\r\n## Pluralism\r\n\r\nBerlin's conclusion was measured. He granted that negative liberty has its own abuses: unrestricted economic freedom had let the strong crush the weak. His deeper point was pluralism. Human goods are many, they can genuinely conflict, and no single formula reconciles them. The danger lies in believing that one final answer exists, in whose name living people may be sacrificed. Negative liberty asks only who is interfering, so it never needs to claim knowledge of anyone's true interests. That is why Berlin judged it the harder of the two to turn against the people it describes."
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
      "puzzleId": "freedom-from-freedom-to",
      "puzzleRevision": "fnv1a32:12f821d1",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:non-interference": {
          "x": 289.21,
          "y": 214.46,
          "pinned": false
        },
        "term:coercion by others": {
          "x": 245.76,
          "y": 64.41,
          "pinned": false
        },
        "term:silence of the law": {
          "x": 214.14,
          "y": 350.19,
          "pinned": false
        },
        "term:area of unobstructed action": {
          "x": 107.05,
          "y": 193.69,
          "pinned": false
        },
        "term:self-mastery": {
          "x": 395.71,
          "y": 129.54,
          "pinned": false
        },
        "term:the rational will": {
          "x": 532.19,
          "y": 157.83,
          "pinned": false
        },
        "term:freedom to": {
          "x": 568.66,
          "y": 29.88,
          "pinned": false
        },
        "term:autonomy": {
          "x": 464.74,
          "y": 42.62,
          "pinned": false
        },
        "term:divided self": {
          "x": 539.98,
          "y": 303.78,
          "pinned": false
        },
        "term:forced to be free": {
          "x": 421.76,
          "y": 395.54,
          "pinned": false
        },
        "term:the general will": {
          "x": 567.6,
          "y": 437,
          "pinned": false
        },
        "term:obstacle": {
          "x": 368.53,
          "y": 23,
          "pinned": false
        },
        "term:the true self": {
          "x": 423.81,
          "y": 253.06,
          "pinned": false
        },
        "term:silence": {
          "x": 305.65,
          "y": 437,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2417.98,
        "score": 2417.980591733206
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:19:06.254Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "freedom-from-freedom-to",
      "puzzleRevision": "fnv1a32:12f821d1",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 722.68,
          "y": 374.15,
          "pinned": false
        },
        "cluster:1": {
          "x": 237.32,
          "y": 374.15,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 205.69,
          "pinned": false
        }
      },
      "bridges": {
        "term:obstacle": {
          "x": 480,
          "y": 391.15,
          "pinned": false
        },
        "term:the true self": {
          "x": 413.82,
          "y": 345.08,
          "pinned": false
        },
        "term:silence": {
          "x": 641.14,
          "y": 193.84,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "non-interference",
          "coercion by others",
          "silence of the law",
          "area of unobstructed action"
        ],
        "cluster:1": [
          "self-mastery",
          "the rational will",
          "freedom to",
          "autonomy"
        ],
        "cluster:2": [
          "divided self",
          "forced to be free",
          "the general will"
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
        "totalLength": 414.31435471678384
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:19:09.701Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "freedom-from-freedom-to",
      "puzzleRevision": "fnv1a32:12f821d1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:non-interference": {
          "x": 306.53,
          "y": 22
        },
        "term:coercion by others": {
          "x": 389.19,
          "y": 229.86
        },
        "term:silence of the law": {
          "x": 552.04,
          "y": 201.07
        },
        "term:area of unobstructed action": {
          "x": 624.5,
          "y": 22
        },
        "term:self-mastery": {
          "x": 395.79,
          "y": 376.23
        },
        "term:the rational will": {
          "x": 268.3,
          "y": 572.49
        },
        "term:freedom to": {
          "x": 154.24,
          "y": 496.41
        },
        "term:autonomy": {
          "x": 144.15,
          "y": 367.31
        },
        "term:divided self": {
          "x": 513.86,
          "y": 424.54
        },
        "term:forced to be free": {
          "x": 697.96,
          "y": 271.94
        },
        "term:the general will": {
          "x": 847.81,
          "y": 501.47
        },
        "term:obstacle": {
          "x": 269.28,
          "y": 289.3
        },
        "term:the true self": {
          "x": 411.81,
          "y": 506.01
        },
        "term:silence": {
          "x": 489.72,
          "y": 315.44
        },
        "cluster:0": {
          "x": 446.98,
          "y": 81.72
        },
        "cluster:1": {
          "x": 261.82,
          "y": 416.68
        },
        "cluster:2": {
          "x": 676.86,
          "y": 451.85
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:19:12.783Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:19:02.914Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
