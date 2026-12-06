// Generated from content/puzzles/game-theory-basics.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "game-theory-basics",
  "title": "Game theory basics",
  "category": "math",
  "info": {
    "text": "How to describe a strategic situation precisely enough to predict what rational players will actually do -- once, or over and over.",
    "links": [
      {
        "href": "wiki:Game theory"
      }
    ],
    "citations": [
      {
        "title": "Game Theory with Engineering Applications",
        "author": "Acemoglu, Daron, and Asuman Ozdaglar",
        "publisher": "MIT OpenCourseWare",
        "year": "2010",
        "pages": "Lecture notes",
        "url": "https://ocw.mit.edu/courses/6-254-game-theory-with-engineering-applications-spring-2010/pages/lecture-notes/"
      },
      {
        "title": "Trust: A Very Short Introduction",
        "author": "Hawley, Katherine",
        "publisher": "Oxford University Press",
        "year": "2012",
        "pages": "Chapter 3",
        "url": "https://academic.oup.com/book/389/chapter-abstract/135199400"
      },
      {
        "title": "The Evolution of Cooperation",
        "author": "Axelrod, Robert, and William D. Hamilton",
        "publisher": "Science",
        "year": "1981",
        "pages": "1390–1396",
        "url": "https://pubmed.ncbi.nlm.nih.gov/7466396/"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-describing-a-game",
      "name": "Describing a game",
      "color": "teal",
      "fact": "A game specifies players, available strategies, and the payoffs associated with outcomes. In a game with perfect information, a player who moves knows all earlier moves. In a zero-sum game, players’ gains and losses offset one another.",
      "terms": [
        "strategy",
        "payoff",
        "zero-sum game",
        "perfect information"
      ],
      "seeds": [
        "strategy",
        "zero-sum game"
      ],
      "termInfo": {
        "payoff": {
          "text": "What a player actually gets -- money, points, years in prison -- for one particular combination of everyone's choices.",
          "links": [
            {
              "href": "wiki:Normal-form game"
            }
          ]
        },
        "perfect information": {
          "text": "A game where every player can see everything that's happened so far before making their next move.",
          "links": [
            {
              "href": "wiki:Perfect information"
            }
          ]
        },
        "strategy": {
          "text": "A complete plan for what a player will do in every situation that might come up in the game.",
          "links": [
            {
              "href": "wiki:Strategy (game theory)"
            }
          ]
        },
        "zero-sum game": {
          "text": "A game where one player's gain is exactly balanced by another's loss, so the payoffs always add up to zero.",
          "links": [
            {
              "href": "wiki:Zero-sum game"
            }
          ]
        }
      }
    },
    {
      "id": "cluster-solving-a-game",
      "name": "Solving a game",
      "color": "blue",
      "fact": "A best response maximizes payoff against given choices by other players. A dominant strategy is a best response regardless of those choices. At Nash equilibrium, every player is using a best response. A mixed strategy assigns probabilities to available strategies.",
      "terms": [
        "dominant strategy",
        "best response",
        "Nash equilibrium",
        "mixed strategy"
      ],
      "seeds": [
        "Nash equilibrium",
        "dominant strategy"
      ],
      "termInfo": {
        "Nash equilibrium": {
          "text": "A set of strategies, one per player, where no one can do better by switching, given what everyone else is doing.",
          "links": [
            {
              "href": "wiki:Nash equilibrium"
            }
          ]
        },
        "best response": {
          "text": "The strategy that gives a player the best result against one specific set of choices by everyone else.",
          "links": [
            {
              "href": "wiki:Best response"
            }
          ]
        },
        "dominant strategy": {
          "text": "A strategy that gives a player their best result no matter what any other player does.",
          "links": [
            {
              "href": "wiki:Strategic dominance"
            }
          ]
        },
        "mixed strategy": {
          "text": "Choosing randomly among several strategies according to fixed probabilities, rather than committing to just one.",
          "links": [
            {
              "href": "wiki:Mixed strategy"
            }
          ]
        }
      }
    },
    {
      "id": "cluster-playing-again-and-again",
      "name": "Playing again and again",
      "color": "amber",
      "fact": "A prisoner’s dilemma can be played once or repeatedly. In repeated play, a strategy such as tit for tat can condition a player’s response on previous moves. Cooperative game theory instead studies what coalitions can achieve and how they can share their gains.",
      "terms": [
        "repeated game",
        "cooperative game",
        "prisoner's dilemma",
        "tit for tat"
      ],
      "seeds": [
        "prisoner's dilemma",
        "repeated game"
      ],
      "termInfo": {
        "cooperative game": {
          "text": "A game where players can make binding agreements with each other before choosing their strategies.",
          "links": [
            {
              "href": "wiki:Cooperative game theory"
            }
          ]
        },
        "prisoner's dilemma": {
          "text": "A single-round game where each player's dominant strategy is to betray the other, even though mutual cooperation would leave them both better off.",
          "links": [
            {
              "href": "wiki:Prisoner's dilemma"
            }
          ]
        },
        "repeated game": {
          "text": "The same game played over multiple rounds, where past choices can shape what happens next.",
          "links": [
            {
              "href": "wiki:Repeated game"
            }
          ]
        },
        "tit for tat": {
          "text": "A repeated-game strategy that starts by cooperating, then simply copies whatever the other player did last round.",
          "links": [
            {
              "href": "wiki:Tit for tat"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-rationality",
      "term": "rationality",
      "clusters": [
        0,
        1
      ],
      "fact": "In a game model, rationality means choosing according to the payoffs the model assigns. Equilibrium reasoning asks which strategies are best responses to the strategies other players are expected to use.",
      "info": {
        "text": "The assumption that a player always chooses the action that maximizes their own expected payoff.",
        "links": [
          {
            "href": "wiki:Rational choice theory"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "payoff",
        "best response"
      ]
    },
    {
      "id": "bridge-cooperation",
      "term": "cooperation",
      "clusters": [
        1,
        2
      ],
      "fact": "In the standard one-round prisoner’s dilemma, defection is dominant even though both players prefer mutual cooperation to mutual defection. In some repeated settings, the prospect of future responses and payoffs can sustain cooperation.",
      "info": {
        "text": "Working toward a shared or mutual benefit, which game theory treats as something that has to be explained, not assumed.",
        "links": [
          {
            "href": "wiki:Cooperation"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "dominant strategy",
        "prisoner's dilemma"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "the-rules-of-the-game",
      "prompt": "Which concepts describe the game's structure, or the assumption needed to solve it, rather than a conclusion about how it will be played?",
      "explanation": "A strategy, its payoff, whether the game is zero-sum, and whether it has perfect information are all facts about the game's structure, fixed before anyone tries to solve it. Rationality belongs here too: it isn't a fact about the game, but it's the assumption every solution concept needs in place before it can even be applied.",
      "targets": [
        "strategy",
        "payoff",
        "zero-sum game",
        "perfect information",
        "rationality"
      ],
      "reasons": {
        "payoff": "What each combination of strategies pays out, fixed by the rules of the game itself.",
        "perfect information": "A property of what players can see, not a conclusion about what they'll do.",
        "rationality": "The assumption every solution concept needs in place before it can even be applied.",
        "strategy": "A player's plan, defined before any equilibrium is found.",
        "zero-sum game": "A property of how the payoffs are structured, not a way of solving for them."
      }
    },
    {
      "id": "solved-once",
      "prompt": "Which concepts are used to solve a single round of a game, including the single-round game they're most famously applied to?",
      "explanation": "A dominant strategy, a best response, a Nash equilibrium, and a mixed strategy are all ways of solving a game as a one-shot encounter -- and the prisoner's dilemma is the canonical one-shot game they're used to solve. Whether repeating that game changes the answer is the subject of the next round.",
      "targets": [
        "dominant strategy",
        "best response",
        "Nash equilibrium",
        "mixed strategy",
        "prisoner's dilemma"
      ],
      "reasons": {
        "Nash equilibrium": "A stable outcome for a single round, once every player is playing a best response.",
        "best response": "The best reply to one specific set of choices, evaluated for a single round.",
        "dominant strategy": "The best strategy regardless of what the other player does, evaluated for a single round.",
        "mixed strategy": "A way to solve a single round when no pure choice is safely best.",
        "prisoner's dilemma": "The single-round game whose dominant-strategy solution is famously worse for both players than cooperating would be."
      }
    },
    {
      "id": "playing-it-again",
      "prompt": "Which concepts only make sense once a game is repeated, or once players can make agreements outside a single round?",
      "explanation": "A repeated game gives players a future to protect; tit for tat is a strategy built entirely around that future; a cooperative game lets players make binding agreements instead of choosing in isolation; and cooperation itself is the outcome all three are aimed at. The prisoner's dilemma is deliberately left out of this round -- it's the one-shot, no-cooperation baseline these concepts are a response to.",
      "targets": [
        "repeated game",
        "cooperative game",
        "tit for tat",
        "cooperation"
      ],
      "reasons": {
        "cooperation": "The outcome that repetition and binding agreements make possible.",
        "cooperative game": "Lets players make binding agreements instead of choosing in isolation.",
        "repeated game": "Gives players a future they can be rewarded or punished in.",
        "tit for tat": "A strategy that only works because the game repeats."
      }
    },
    {
      "id": "the-anchor-concept",
      "prompt": "Which concept is the central idea that the rest of its area either defines, builds toward, or is measured against?",
      "explanation": "Every other concept in 'Describing a game' exists to eventually determine someone's payoff. Every other solution concept in 'Solving a game' is either a route to a Nash equilibrium -- a best response or a mixed strategy -- or a special case of one, a dominant strategy. And cooperation is the outcome that repeated games, cooperative games, and tit for tat are all built to make possible.",
      "targets": [
        "payoff",
        "Nash equilibrium",
        "cooperation"
      ],
      "reasons": {
        "Nash equilibrium": "A dominant strategy is a special case of it, and a best response or mixed strategy is how you find it.",
        "cooperation": "Repeated games, cooperative games, and tit for tat are all built to make this possible.",
        "payoff": "Every other concept in this area exists to eventually determine someone's payoff."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "finite-and-infinite-games",
        "reason": "For the philosophical stakes underneath cooperation and repeated play -- what it means to keep a game going rather than win it -- see James Carse's account of finite and infinite play."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "When your best choice depends on someone else",
    "summary": "Describe a strategic game, identify best responses, and see how repeating an interaction changes incentives.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A **game** is a model in which participants’ choices affect one another’s outcomes. Its players have **strategies**, plans for what to do, and receive **payoffs** that represent how they value the resulting outcomes. In a **zero-sum** game, gains and losses offset each other. A game has **perfect information** if every player who is about to move knows all earlier moves. When two people choose simultaneously without seeing each other’s choice, each faces uncertainty about that move.\r\n\r\nA **best response** gives a player the highest payoff given what the other players do. A **strictly dominant strategy** gives a better payoff than any alternative against every set of other choices. At a **Nash equilibrium**, each player’s strategy is a best response to the others. No player can gain by changing alone. A **mixed strategy** randomly selects among available strategies. For example, predictable play can be exploited in rock–paper–scissors, while equal randomization by both players is an equilibrium.\r\n\r\nThe **prisoner’s dilemma** shows how individual incentives can produce a worse result for both players. In the usual one-round game, each does better by defecting whatever the other does, although mutual cooperation gives both a higher payoff than mutual defection.\r\n\r\nIn a **repeated game**, present choices can affect future responses. **Tit for tat** starts by cooperating and then copies the other player’s previous move. Cooperation can be sustained in some repeated settings when players value future payoffs and can observe past choices. A known last round changes the incentives. **Cooperative game theory** studies what groups can achieve together and how they might divide the gains. That question is distinct from whether the same players meet again."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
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
      "puzzleId": "game-theory-basics",
      "puzzleRevision": "fnv1a32:6ad0092f",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:strategy": {
          "x": 228.74,
          "y": 293.33,
          "pinned": false
        },
        "term:payoff": {
          "x": 267.35,
          "y": 376.91,
          "pinned": false
        },
        "term:zero-sum game": {
          "x": 124.79,
          "y": 246.22,
          "pinned": false
        },
        "term:perfect information": {
          "x": 141.79,
          "y": 394.04,
          "pinned": false
        },
        "term:dominant strategy": {
          "x": 440.59,
          "y": 207.94,
          "pinned": false
        },
        "term:best response": {
          "x": 449.99,
          "y": 365.71,
          "pinned": false
        },
        "term:Nash equilibrium": {
          "x": 567.6,
          "y": 291.19,
          "pinned": false
        },
        "term:mixed strategy": {
          "x": 573.71,
          "y": 148.82,
          "pinned": false
        },
        "term:repeated game": {
          "x": 262.97,
          "y": 32.6,
          "pinned": false
        },
        "term:cooperative game": {
          "x": 146.09,
          "y": 108.5,
          "pinned": false
        },
        "term:prisoner's dilemma": {
          "x": 285.49,
          "y": 176.49,
          "pinned": false
        },
        "term:tit for tat": {
          "x": 379.55,
          "y": 73.68,
          "pinned": false
        },
        "term:rationality": {
          "x": 349.12,
          "y": 437,
          "pinned": false
        },
        "term:cooperation": {
          "x": 343.32,
          "y": 303.28,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2125.11,
        "score": 2125.1074232350566
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:01:35.726Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "game-theory-basics",
      "puzzleRevision": "fnv1a32:6ad0092f",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 254.47,
          "y": 375.59,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 202.83,
          "pinned": false
        },
        "cluster:2": {
          "x": 705.53,
          "y": 375.59,
          "pinned": false
        }
      },
      "bridges": {
        "term:rationality": {
          "x": 293.7,
          "y": 215.67,
          "pinned": false
        },
        "term:cooperation": {
          "x": 666.3,
          "y": 215.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "strategy",
          "payoff",
          "zero-sum game",
          "perfect information"
        ],
        "cluster:1": [
          "dominant strategy",
          "best response",
          "Nash equilibrium",
          "mixed strategy"
        ],
        "cluster:2": [
          "repeated game",
          "cooperative game",
          "prisoner's dilemma",
          "tit for tat"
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
        "totalLength": 201.12374161255775
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:01:37.804Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "game-theory-basics",
      "puzzleRevision": "fnv1a32:6ad0092f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:strategy": {
          "x": 199.04,
          "y": 164.52
        },
        "term:payoff": {
          "x": 399.83,
          "y": 285.05
        },
        "term:zero-sum game": {
          "x": 225.57,
          "y": 49.39
        },
        "term:perfect information": {
          "x": 375.89,
          "y": 22
        },
        "term:dominant strategy": {
          "x": 570.39,
          "y": 459.94
        },
        "term:best response": {
          "x": 580.8,
          "y": 313.8
        },
        "term:Nash equilibrium": {
          "x": 837.02,
          "y": 432.05
        },
        "term:mixed strategy": {
          "x": 732.52,
          "y": 534.77
        },
        "term:repeated game": {
          "x": 277.16,
          "y": 564.56
        },
        "term:cooperative game": {
          "x": 152.96,
          "y": 493.01
        },
        "term:prisoner's dilemma": {
          "x": 414.88,
          "y": 505.97
        },
        "term:tit for tat": {
          "x": 127.88,
          "y": 358.23
        },
        "term:rationality": {
          "x": 487.72,
          "y": 226.6
        },
        "term:cooperation": {
          "x": 462.26,
          "y": 370.56
        },
        "cluster:0": {
          "x": 331.42,
          "y": 181.1
        },
        "cluster:1": {
          "x": 698.85,
          "y": 383.34
        },
        "cluster:2": {
          "x": 285.61,
          "y": 379.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:01:39.946Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:01:33.597Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
