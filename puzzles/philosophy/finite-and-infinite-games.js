// Generated from content/puzzles/finite-and-infinite-games.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "finite-and-infinite-games",
  "title": "Finite and infinite games",
  "category": "philosophy",
  "categories": [
    "philosophy",
    "peace-conflict-studies"
  ],
  "subcategories": {
    "peace-conflict-studies": "conflict-resolution-peacebuilding"
  },
  "info": {
    "text": "James Carse's distinction between games played to end, within fixed limits, and games played only to keep the playing going.",
    "links": [
      {
        "href": "wiki:Finite and Infinite Games"
      }
    ],
    "citations": [
      {
        "title": "Finite and Infinite Games: A Vision of Life as Play and Possibility",
        "author": "James P. Carse",
        "publisher": "Free Press",
        "year": "1986",
        "pages": "Chs. 1–2, especially pp. 21–26",
        "url": "https://www.simonandschuster.com/books/Finite-and-Infinite-Games/James-Carse/9781476731711"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-finite-play",
      "name": "Finite play",
      "color": "teal",
      "fact": "A finite game is played inside fixed boundaries, according to agreed rules, for the purpose of reaching a definite end and declaring a winner -- who is then given a title.",
      "terms": [
        "finite game",
        "boundary",
        "rules",
        "title"
      ],
      "seeds": [
        "finite game",
        "rules"
      ],
      "termInfo": {
        "boundary": {
          "text": "A fixed limit -- of space, time, or number of players -- that a finite game requires in order to be won at all.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "finite game": {
          "text": "A game played inside fixed limits, with the aim of reaching a definite end and declaring a winner.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "rules": {
          "text": "The terms every player agrees to in advance, which is how everyone can later agree on who has won.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "title": {
          "text": "The recognition a winner is given, which fixes a completed contest in place and marks it as no longer being played.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        }
      }
    },
    {
      "id": "cluster-infinite-play",
      "name": "Infinite play",
      "color": "blue",
      "fact": "An infinite game is played only to keep playing: its rules, its boundaries, and even who's playing are all allowed to change, and its players are known by name, not title, since what they'll do next stays open.",
      "terms": [
        "infinite game",
        "horizon",
        "surprise",
        "name"
      ],
      "seeds": [
        "infinite game",
        "surprise"
      ],
      "termInfo": {
        "horizon": {
          "text": "The far edge of an infinite player's awareness, which moves as they move -- unlike a boundary, it can never actually be reached.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "infinite game": {
          "text": "A game played for the sake of keeping play going, where the rules, the boundaries, and even who's playing are all allowed to change.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "name": {
          "text": "How an infinite player is known -- unlike a title, a name doesn't fix who someone is, so what they'll do next stays genuinely open.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "surprise": {
          "text": "What ends a finite game's careful planning, but what an infinite player deliberately stays open to, since it's what keeps play alive.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        }
      }
    },
    {
      "id": "cluster-playing-life",
      "name": "Playing life",
      "color": "amber",
      "fact": "Carse extends the same distinction to how people actually live together: society is organized like a finite game, built on rules and titles, while culture is organized like an infinite game, and the two produce different ways of relating to others, through power or through strength.",
      "terms": [
        "society",
        "culture",
        "power",
        "strength"
      ],
      "seeds": [
        "society",
        "culture"
      ],
      "termInfo": {
        "culture": {
          "text": "The parts of life organized as an infinite game -- shaped by open, undirected choices that keep changing what gets handed down.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "power": {
          "text": "The ability to bring a contest to a close on your own terms -- always measured by comparison, and always about what's already happened.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "society": {
          "text": "The parts of life organized as a finite game -- held together by rules people feel they must follow, and by titles it keeps track of.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        },
        "strength": {
          "text": "The capacity to keep engaging and creating that anyone can have, whether or not they ever compare it to someone else's.",
          "links": [
            {
              "href": "wiki:Finite and Infinite Games"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-evil",
      "term": "evil",
      "clusters": [
        0,
        1
      ],
      "fact": "Carse defines evil not as ordinary cruelty but as the attempt to end infinite play by force -- to contain every horizon within a single boundary, so that no other game, and no other culture, is allowed to keep playing.",
      "info": {
        "text": "Carse's term for the drive to force an infinite game closed -- to make one boundary swallow every horizon.",
        "links": [
          {
            "href": "wiki:Finite and Infinite Games"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "boundary",
        "horizon"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-veiling",
      "term": "veiling",
      "clusters": [
        0,
        2
      ],
      "fact": "Finite players veil their future moves to keep opponents from anticipating them, and Carse extends the same idea to society itself: society functions by veiling its own origins, letting people forget that every rule they follow began as a choice they made freely.",
      "info": {
        "text": "Concealing something -- an intention from an opponent, or a choice from oneself -- to make it feel fixed rather than freely chosen.",
        "links": [
          {
            "href": "wiki:Finite and Infinite Games"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "rules",
        "society"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "bridge-deviancy",
      "term": "deviancy",
      "clusters": [
        1,
        2
      ],
      "fact": "Departing from the expected script is exactly what keeps a culture alive: an infinite player welcomes this kind of unscripted departure as a matter of course, and Carse treats that same willingness as the actual substance of culture, not a threat to it.",
      "info": {
        "text": "Departing from an expected script, which Carse treats as culture's actual substance rather than something culture must resist.",
        "links": [
          {
            "href": "wiki:Finite and Infinite Games"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "surprise",
        "culture"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "aimed-at-an-end",
      "prompt": "Which concepts belong to play aimed at a definite end -- its limits, its terms, what it conceals, and what it awards a winner?",
      "explanation": "A finite game exists to reach a definite end: it needs a boundary to be won inside, rules everyone agrees to in advance, and it produces a title once someone wins. Veiling belongs here too -- a finite player conceals a future move the same way a society conceals its own origin, so that neither is ever questioned while play continues.",
      "targets": [
        "finite game",
        "boundary",
        "rules",
        "title",
        "veiling"
      ],
      "reasons": {
        "boundary": "The fixed limit a finite game needs in order to be won at all.",
        "finite game": "Play whose whole purpose is to reach a definite end and declare a winner.",
        "rules": "The terms that let everyone agree, once the game ends, on who won.",
        "title": "What a winner is given -- the mark that this particular contest is now closed.",
        "veiling": "Concealing a future move, or a society concealing its own origin, so that neither is ever questioned."
      }
    },
    {
      "id": "refusing-an-end",
      "prompt": "Which concepts belong to play that refuses a definite end -- its far edge, what it welcomes rather than guards against, how its players are known, and the one force that tries to shut it down by force?",
      "explanation": "An infinite game refuses a definite end: it has a horizon instead of a boundary, it welcomes surprise instead of guarding against it, and its players go by name instead of title, since what they'll do next has to stay open. Evil belongs here as the force aimed directly against all of this -- the attempt to end infinite play by shutting every horizon inside one boundary.",
      "targets": [
        "infinite game",
        "horizon",
        "surprise",
        "name",
        "evil"
      ],
      "reasons": {
        "evil": "The attempt to end infinite play by force, closing every horizon into a single boundary.",
        "horizon": "The far edge of an infinite player's awareness, which moves rather than holding still like a boundary.",
        "infinite game": "Play whose whole purpose is to keep going, with even its own rules and players free to change.",
        "name": "How an infinite player is known, leaving what they'll do next genuinely open.",
        "surprise": "What a finite game is designed to prevent, but what an infinite player deliberately stays open to."
      }
    },
    {
      "id": "living-inside-a-boundary",
      "prompt": "Which concepts describe living, or relating to others, as though inside a fixed, closed field -- something with an edge, and something only meaningful by comparison?",
      "explanation": "Society is organized like a finite game, staying inside its own boundary, and power is the specifically comparative way of relating to others that only makes sense inside one -- it means nothing until it's measured against someone else, the way winning means nothing outside a boundary.",
      "targets": [
        "society",
        "power",
        "boundary"
      ],
      "reasons": {
        "boundary": "The fixed edge that both a finite game, and a society organized like one, need in order to hold together.",
        "power": "A way of relating to others that only means anything by comparison, the way a finite game only means anything inside a boundary.",
        "society": "The parts of life organized like a finite game, held inside a boundary of rules and titles."
      }
    },
    {
      "id": "living-toward-a-horizon",
      "prompt": "Which concepts describe living, or relating to others, as though moving toward an ever-receding edge -- open-ended, and available to anyone regardless of comparison?",
      "explanation": "Culture is organized like an infinite game, always moving toward its horizon rather than settling inside a fixed edge, and strength is the specifically infinite way of relating to others -- available to anyone, and never used up by being compared, the way an infinite game is never closed off by reaching its horizon. Deviancy belongs here too -- it's the same openness to the unscripted that defines an infinite player generally, applied to what keeps a culture alive rather than repeating its own past.",
      "targets": [
        "culture",
        "strength",
        "horizon",
        "deviancy"
      ],
      "reasons": {
        "culture": "The parts of life organized like an infinite game, always moving toward its horizon rather than settling inside a boundary.",
        "deviancy": "Departing from the expected script, which Carse treats as what keeps a culture alive rather than as a threat to it.",
        "horizon": "The ever-receding edge that both an infinite game, and a culture organized like one, keep moving toward.",
        "strength": "A way of relating to others that anyone can have, regardless of comparison, the way an infinite game is never closed off by reaching its horizon."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "game-theory-basics",
        "reason": "Carse's finite play is a philosophical account of something game theory formalizes with precision -- see how strategy, equilibrium, and repeated play work when the rules are exact rather than existential."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "To play as a mortal",
    "summary": "Why death looks like defeat when life is the prize, and what it means to begin something others will carry on.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A finite game succeeds by ending. Once the outcome is settled, no further move can change who won. James P. Carse takes that ordinary fact to an unsettling question. What happens when we make life itself the prize? Then death looks like defeat. And the life we already have can become something we spend trying to win a life we can never lose.\n\n## What a victory can preserve\n\nA **finite game** has **boundaries** that say who can play and when it ends. Its **rules** let the players recognise a result. A winner can receive a **title** that holds the result in public memory. The title can even outlast the person who earned it. Carse sees in this a temptation to confuse an achievement that stays on record with a person who goes on living. A title endures precisely because the contest that conferred it is over.\n\n## Death in the course of play\n\nAn **infinite player** also dies. For Carse, the death takes place in the course of a shared activity whose future has always depended on other people. Imagine a teacher who dies before seeing where a student will take a question they once pursued together. The student may follow it far enough to overturn the teacher’s answer. The absence of the teacher is real. So is the continuation of the inquiry, now in the hands of someone who can take it somewhere neither person foresaw.\n\nThat possibility of **surprise** is part of what makes the play worth continuing. A **horizon** is the reach of what the participants can see from where they are. It moves as people act and respond. The rules may need to change to give others room to enter, take responsibility, or do something the people who began the work had never considered. For Carse, to play as a mortal is to take part knowing that what you begin may one day depend entirely on the freedom of others.\n\n## What the living can carry forward\n\nCarse calls the aspect of **society** that preserves offices, awards, and rank finite. Through **veiling**, its roles and rules can come to seem inevitable even though people made them. **Culture** lives when people do something original with what they inherit. Carse calls such a departure **deviancy**. A title points back to an outcome. A **name**, given before any achievement, addresses a person whose next act is open.\n\nIn Carse’s terms, **power** can settle an outcome. **Strength** is the capacity to begin something that invites others to act freely, even when their actions undo part of what you intended. He uses **evil** for the attempt to impose a final outcome on all play and silence what others could begin. That gives mortality its force in the argument. We each come to an end, and while we are alive we can share in work whose future is still open to people we may never meet."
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
      "puzzleId": "finite-and-infinite-games",
      "puzzleRevision": "fnv1a32:3853ed82",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:finite game": {
          "x": 466.97,
          "y": 49.88,
          "pinned": true
        },
        "term:boundary": {
          "x": 351.91,
          "y": 88.25,
          "pinned": true
        },
        "term:rules": {
          "x": 441.6,
          "y": 156.55,
          "pinned": true
        },
        "term:title": {
          "x": 527.59,
          "y": 119.34,
          "pinned": false
        },
        "term:infinite game": {
          "x": 124.62,
          "y": 71.72,
          "pinned": true
        },
        "term:horizon": {
          "x": 209.17,
          "y": 161.73,
          "pinned": true
        },
        "term:surprise": {
          "x": 125.55,
          "y": 202.18,
          "pinned": true
        },
        "term:name": {
          "x": 41.17,
          "y": 155.11,
          "pinned": true
        },
        "term:society": {
          "x": 372.45,
          "y": 309.54,
          "pinned": false
        },
        "term:culture": {
          "x": 291.21,
          "y": 352.92,
          "pinned": false
        },
        "term:power": {
          "x": 445.02,
          "y": 355.31,
          "pinned": false
        },
        "term:strength": {
          "x": 371.1,
          "y": 404.78,
          "pinned": false
        },
        "term:evil": {
          "x": 331.45,
          "y": 167.9,
          "pinned": true
        },
        "term:veiling": {
          "x": 440.85,
          "y": 236.5,
          "pinned": true
        },
        "term:deviancy": {
          "x": 179.03,
          "y": 293.59,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1917.91,
        "score": 1917.9109992235458
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-08T20:41:15.417Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "finite-and-infinite-games",
      "puzzleRevision": "fnv1a32:3853ed82",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 689.27,
          "y": 378.76,
          "pinned": false
        },
        "cluster:1": {
          "x": 270.73,
          "y": 378.76,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 196.47,
          "pinned": false
        }
      },
      "bridges": {
        "term:evil": {
          "x": 480,
          "y": 378.76,
          "pinned": false
        },
        "term:veiling": {
          "x": 639.79,
          "y": 232.46,
          "pinned": false
        },
        "term:deviancy": {
          "x": 320.21,
          "y": 232.46,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "finite game",
          "boundary",
          "rules",
          "title"
        ],
        "cluster:1": [
          "infinite game",
          "horizon",
          "surprise",
          "name"
        ],
        "cluster:2": [
          "society",
          "culture",
          "power",
          "strength"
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
        "totalLength": 348.2356408177576
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:04:43.942Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "finite-and-infinite-games",
      "puzzleRevision": "fnv1a32:3853ed82",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:finite game": {
          "x": 216.51,
          "y": 524.42
        },
        "term:boundary": {
          "x": 343.45,
          "y": 314.17
        },
        "term:rules": {
          "x": 368.33,
          "y": 478.85
        },
        "term:title": {
          "x": 162.52,
          "y": 430.64
        },
        "term:infinite game": {
          "x": 396.86,
          "y": 22
        },
        "term:horizon": {
          "x": 403.89,
          "y": 177.14
        },
        "term:surprise": {
          "x": 514.54,
          "y": 227.12
        },
        "term:name": {
          "x": 555.07,
          "y": 22
        },
        "term:society": {
          "x": 454.9,
          "y": 502.51
        },
        "term:culture": {
          "x": 558.51,
          "y": 387.92
        },
        "term:power": {
          "x": 635.3,
          "y": 598
        },
        "term:strength": {
          "x": 507.85,
          "y": 598
        },
        "term:evil": {
          "x": 417.02,
          "y": 262.75
        },
        "term:veiling": {
          "x": 426.81,
          "y": 410.6
        },
        "term:deviancy": {
          "x": 482.4,
          "y": 324.31
        },
        "cluster:0": {
          "x": 290.29,
          "y": 412.56
        },
        "cluster:1": {
          "x": 497.43,
          "y": 110.25
        },
        "cluster:2": {
          "x": 566.73,
          "y": 499.44
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:04:46.607Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:04:36.268Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
