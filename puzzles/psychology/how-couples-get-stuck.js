// Generated from content/puzzles/how-couples-get-stuck.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-couples-get-stuck",
  "title": "How couples get stuck",
  "category": "psychology",
  "categories": [
    "psychology",
    "sociology",
    "peace-conflict-studies"
  ],
  "subcategories": {
    "peace-conflict-studies": "conflict-resolution-peacebuilding",
    "psychology": "social-psychology"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "The Gottmans' account of how two people fall into a cycle of reciprocated attack and defence, and what gets them out. Their widely quoted divorce-prediction accuracy has been criticised for being fitted to outcomes already known rather than tested on fresh couples; the interaction patterns themselves are the durable part of the work.",
    "links": [
      {
        "href": "https://www.gottman.com/about/research/couples/"
      }
    ],
    "citations": [
      {
        "title": "Fight Right: How Successful Couples Turn Conflict into Connection",
        "author": "John Gottman and Julie Schwartz Gottman",
        "publisher": "Harmony",
        "year": "2024",
        "url": "https://www.gottman.com/product/fight-right/"
      },
      {
        "title": "Marital Processes Predictive of Later Dissolution: Behavior, Physiology, and Health",
        "author": "John M. Gottman and Robert W. Levenson",
        "publisher": "Journal of Personality and Social Psychology",
        "year": "1992",
        "pages": "221–233",
        "url": "https://doi.org/10.1037/0022-3514.63.2.221"
      },
      {
        "title": "The 5 Types of Couples",
        "author": "John Gottman",
        "publisher": "The Gottman Institute",
        "year": "2014",
        "url": "https://www.gottman.com/blog/the-5-couple-types/"
      },
      {
        "title": "The Four Horsemen: The Antidotes",
        "author": "The Gottman Institute",
        "year": "2013",
        "url": "https://www.gottman.com/blog/the-four-horsemen-the-antidotes/"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-styles",
      "name": "How this couple fights",
      "color": "teal",
      "fact": "These three are all stable ways of fighting, not a ranking. What causes trouble is the mismatch: pair someone who wants to talk everything through with someone who would rather let it go, and each reads the other's normal behaviour as the problem. The Gottmans trace where a person's style came from -- usually a household they watched as a child -- and treat it as close to unchangeable, which means the work is accommodation rather than conversion.",
      "terms": [
        "conflict-avoiding",
        "validating",
        "volatile"
      ],
      "seeds": [
        "conflict-avoiding",
        "volatile"
      ],
      "termInfo": {
        "conflict-avoiding": {
          "text": "Partners who skirt around differences and agree to disagree, on the view that raising it would cost more than living with it.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-5-couple-types/"
            }
          ]
        },
        "validating": {
          "text": "Partners who work through disagreements calmly and at length, listening and showing they have understood before pressing their own case.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-5-couple-types/"
            }
          ]
        },
        "volatile": {
          "text": "Partners who argue loudly, often, and with real heat -- and whose intense negativity is balanced by equally intense affection.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-5-couple-types/"
            }
          ]
        }
      },
      "info": {
        "text": "The stable ways of handling disagreement that couples bring in with them, before any particular fight starts.",
        "links": [
          {
            "href": "https://www.gottman.com/blog/the-5-couple-types/"
          }
        ]
      }
    },
    {
      "id": "cluster-horsemen",
      "name": "The four horsemen",
      "color": "blue",
      "fact": "These arrive in a cascade rather than at random. An attack on character invites disdain, disdain invites counter-attack, and when counter-attacking settles nothing, one partner stops responding at all. Each person's worst move cues the other's, which is what makes the sequence so hard to interrupt from inside it. Piling on every old grievance the moment a new one surfaces is what keeps the cascade fed once it starts.",
      "terms": [
        "criticism",
        "defensiveness",
        "contempt",
        "stonewalling",
        "kitchen sinking"
      ],
      "seeds": [
        "criticism",
        "defensiveness"
      ],
      "termInfo": {
        "contempt": {
          "text": "Speaking from a position of moral superiority: sarcasm, name-calling, mockery, an eye-roll. The Gottmans single this one out as the most destructive of the four.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-four-horsemen-contempt/"
            }
          ]
        },
        "criticism": {
          "text": "Attacking the person rather than naming the thing they did. A complaint is about a specific behaviour; criticism is about who they are.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/what-is-criticism-the-four-horsemen/"
            }
          ]
        },
        "defensiveness": {
          "text": "Warding off a perceived attack through righteous indignation or innocent victimhood. In practice it says the problem isn't me, it's you.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-four-horsemen-defensiveness/"
            }
          ]
        },
        "kitchen sinking": "Bringing every old grievance into a fight about one new thing, until the original issue is buried under all the others and nothing gets addressed.",
        "stonewalling": {
          "text": "Withdrawing from the conversation completely and no longer responding. It usually looks like indifference and usually isn't.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-four-horsemen-stonewalling/"
            }
          ]
        }
      },
      "info": {
        "text": "The four ways of responding the Gottmans found most reliably present in couples who later separated, and a fifth habit that keeps the cascade going once it starts.",
        "links": [
          {
            "href": "https://www.gottman.com/blog/the-four-horsemen-recognizing-criticism-contempt-defensiveness-and-stonewalling/"
          }
        ]
      }
    },
    {
      "id": "cluster-antidotes",
      "name": "The antidotes",
      "color": "amber",
      "fact": "Each horseman has a specific counter, and none of them amounts to being nicer. Say what you feel and what you need instead of what is wrong with them. Accept whatever part of a complaint is accurate, even a small part. Build enough ordinary goodwill that a bad moment doesn't define the whole. And when your body is past the point of taking anything in, stop -- for at least twenty minutes, because that is roughly how long it takes to come down. One more habit heads off kitchen sinking specifically: sorting what is actually negotiable from what isn't, before arguing either.",
      "terms": [
        "gentle start-up",
        "taking responsibility",
        "culture of appreciation",
        "physiological self-soothing",
        "the bagel method"
      ],
      "seeds": [
        "gentle start-up",
        "taking responsibility"
      ],
      "termInfo": {
        "culture of appreciation": {
          "text": "Regularly expressed gratitude, affection and respect, accumulated in small amounts, which buys a relationship a buffer against bad moments. The counter to contempt.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/marriage-not-big-thing-million-little-things/"
            }
          ]
        },
        "gentle start-up": {
          "text": "Opening with what you feel and what you need, rather than with a verdict on the other person. The counter to criticism.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/softening-startup/"
            }
          ]
        },
        "physiological self-soothing": {
          "text": "Calling a timeout and genuinely calming down -- not rehearsing your case -- before returning to the conversation. The counter to stonewalling.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-four-horsemen-the-antidotes/"
            }
          ]
        },
        "taking responsibility": {
          "text": "Accepting your share of the problem, even if only part of it, rather than warding off the whole complaint. The counter to defensiveness.",
          "links": [
            {
              "href": "https://www.gottman.com/blog/the-four-horsemen-the-antidotes/"
            }
          ]
        },
        "the bagel method": "Splitting an issue into a non-negotiable core, the part neither of you will give up, and a negotiable edge around it, the part that can actually be traded. Naming which is which before arguing is what keeps kitchen sinking from having anywhere to attach."
      },
      "info": {
        "text": "The specific counter for each of the four horsemen, plus a habit for keeping a single disagreement from turning into every disagreement.",
        "links": [
          {
            "href": "https://www.gottman.com/blog/the-four-horsemen-the-antidotes/"
          }
        ]
      }
    },
    {
      "id": "cluster-underneath",
      "name": "What the fight is really about",
      "color": "magenta",
      "fact": "Gottman's estimate is that around two thirds of what couples argue about is never going to be settled, because it comes from durable differences in personality and need rather than from a situation. Sorting which kind you are in matters more than arguing well, because applying the wrong method is what does the damage: negotiating a difference that cannot be negotiated teaches both people that the other is unreasonable.",
      "terms": [
        "solvable problem",
        "perpetual problem",
        "dreams within conflict"
      ],
      "seeds": [
        "solvable problem",
        "perpetual problem"
      ],
      "termInfo": {
        "dreams within conflict": {
          "text": "The hope or aspiration bound up in someone's position, which is usually what a rigid stance is actually defending. A practical demand for a house may be a dream of independence.",
          "links": [
            {
              "href": "https://foreverfamilies.byu.edu/moving-from-gridlock-to-dialogue"
            }
          ]
        },
        "perpetual problem": {
          "text": "A disagreement rooted in a lasting difference of personality or need, which will still be there in ten years whatever is agreed today.",
          "links": [
            {
              "href": "https://foreverfamilies.byu.edu/solving-your-solvable-problems"
            }
          ]
        },
        "solvable problem": {
          "text": "A disagreement about a specific situation, with no deeper meaning behind either position, which a workable compromise can genuinely end.",
          "links": [
            {
              "href": "https://foreverfamilies.byu.edu/solving-your-solvable-problems"
            }
          ]
        }
      },
      "info": {
        "text": "What the argument is actually made of, underneath whatever set it off this time.",
        "links": [
          {
            "href": "https://foreverfamilies.byu.edu/solving-your-solvable-problems"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-attack-defend",
      "term": "attack-defend mode",
      "clusters": [
        0,
        1
      ],
      "fact": "Whatever style two people start from, a fight can tip into a stance where each is defending a position and looking for an opening. The Gottmans' point about it is blunt: from inside attack-defend there is no communication, no understanding, and no forward motion. It is not a stage on the way to resolving anything. It is the state in which resolving becomes impossible, and mismatched styles reach it fastest, because each partner's ordinary way of fighting reads to the other as an opening move.",
      "info": "The win-or-lose stance in which both partners are defending positions and looking for openings, rather than trying to understand each other.",
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "defensiveness"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-flooding",
      "term": "flooding",
      "clusters": [
        1,
        2
      ],
      "fact": "In one of the Gottmans' studies, couples were stopped fifteen minutes into an argument and asked to read magazines while the equipment was supposedly adjusted. When they resumed, their heart rates had dropped and the conversation went better. Nobody had learned a technique. Their bodies had simply calmed down, which turns out to be a precondition for the rest of it rather than a nice extra.",
      "info": {
        "text": "Being emotionally overwhelmed during conflict, with heart rate and stress hormones rising past the point where a person can take much in.",
        "links": [
          {
            "href": "https://www.gottman.com/blog/making-sure-emotional-flooding-doesnt-capsize-your-relationship/"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "stonewalling",
        "physiological self-soothing"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-gridlock",
      "term": "gridlock",
      "clusters": [
        3,
        1
      ],
      "fact": "A difference that cannot be settled is survivable. What is not survivable is returning to it so many times without movement that the positions harden and each side starts explaining the deadlock by what is wrong with the other person. Gottman's advice for these is not to solve them but to declaw them -- to take the pain out so the subject can be raised without injury.",
      "info": {
        "text": "A perpetual problem returned to so often without movement that the positions have hardened into judgements about the other person.",
        "links": [
          {
            "href": "https://foreverfamilies.byu.edu/moving-from-gridlock-to-dialogue"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "perpetual problem",
        "contempt"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "in-the-body",
      "prompt": "Which concepts describe something happening in the body rather than in what is being said?",
      "explanation": "The Gottmans wired couples for heart rate while they argued, and the physiological record explained things the transcript could not. These three are one sequence in the body rather than three separate behaviours: the state, what it looks like from outside, and the only response that addresses it. Defensiveness is excluded deliberately -- it usually accompanies high arousal, but it is a move made in the conversation and can be made perfectly calmly.",
      "targets": [
        "stonewalling",
        "flooding",
        "physiological self-soothing"
      ],
      "reasons": {
        "flooding": "The state itself: heart rate and stress hormones past the point of usefulness.",
        "physiological self-soothing": "The only counter here that addresses the body rather than the argument.",
        "stonewalling": "Reads as refusal from outside; from inside it is usually a system that has stopped taking input."
      }
    },
    {
      "id": "what-outlasts-the-fight",
      "prompt": "Which concepts will still be true about this couple after this particular argument ends?",
      "explanation": "Some of what shapes a fight was in the room before it started and will still be there afterwards. Recognising which parts those are changes what counts as progress: you cannot resolve a style or a dream, only accommodate it. The solvable problem is the excluded case and the contrast is the whole point of the round -- it is the one thing here that a good conversation can genuinely finish off.",
      "targets": [
        "conflict-avoiding",
        "validating",
        "volatile",
        "perpetual problem",
        "dreams within conflict"
      ],
      "reasons": {
        "conflict-avoiding": "A style traced to childhood and treated as close to unchangeable.",
        "dreams within conflict": "An aspiration bound up in someone's identity, not a position they adopted for this argument.",
        "perpetual problem": "Rooted in a durable difference, so it survives any agreement reached today.",
        "validating": "A style traced to childhood and treated as close to unchangeable.",
        "volatile": "A style traced to childhood and treated as close to unchangeable."
      }
    },
    {
      "id": "mid-fight",
      "prompt": "Which concepts describe something you can do partway through a fight that is already going badly?",
      "explanation": "A cycle of reciprocated attack has two separate points of intervention, and confusing them wastes the good advice. Everything here works on a fight already running. Two exclusions carry the lesson: a gentle start-up governs how an exchange opens and is no use at all ten minutes in, and a culture of appreciation is built in small amounts between fights, not deployed during one.",
      "targets": [
        "taking responsibility",
        "physiological self-soothing",
        "dreams within conflict"
      ],
      "reasons": {
        "dreams within conflict": "Asking what the other person is really defending is what turns a deadlock back into a conversation.",
        "physiological self-soothing": "Stops an exchange that has already passed the point where anything is landing.",
        "taking responsibility": "Answers a complaint already made, and breaks the counter-attack loop."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How a fight becomes a pattern",
    "summary": "The Gottmans’ account of escalating conflict, what makes repair possible, and why some differences stay in a relationship.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "One partner wants to talk through a remark made on the way home. The other thinks that making an evening of it will give the remark more weight than it deserves. John and Julie Schwartz Gottman describe several ways couples can handle differences and still do well. **Conflict-avoiding** partners may let a disagreement rest. **Validating** partners talk it through and acknowledge what each person is feeling. **Volatile** partners may argue with real heat and show affection just as freely. When styles differ, one person’s way of trying to help can strike the other as pressure or indifference.\n\n## When each reply gives the next one its shape\n\n“Could you text if you’re going to be late?” raises something the partner can answer. “You’re always so selfish” makes it a matter of character. That is **criticism** in the Gottmans’ vocabulary. Mockery and moral superiority bring **contempt**. A counteraccusation can express **defensiveness** by sending the complaint straight back. **Stonewalling** is the withdrawal of response. These moves can reinforce one another until each person is braced for the next attack. Bringing earlier grievances into the present fight, sometimes called **kitchen sinking**, makes it harder to say which complaint either person is trying to answer.\n\nJohn Gottman and Robert Levenson studied conflict as something couples did together over time, recording behaviour and physiological measures during their conversations. The Gottmans use **flooding** for the experience of becoming so aroused and overwhelmed that it is hard to take in what the other person says. A pause with an agreed time to return gives both people a chance to settle their bodies and gives the person waiting a reason to expect the conversation to resume.\n\nRepair can start in a single sentence. A **gentle start-up** gives the other person a specific concern to hear. Taking responsibility for even part of a complaint can interrupt the impulse to send it back. Appreciation outside an argument matters too. A history of ordinary warmth gives each person some evidence that an awkward attempt to repair is worth taking seriously.\n\n## A problem can come back without the conversation failing\n\nAn appointment that was never put on the calendar may be a **solvable problem**. A difference over how much of the weekend belongs to family may be a **perpetual problem**, rooted in enduring needs. Repeated attempts to force a final settlement can harden it into **gridlock**, where each position comes to stand for what is wrong with the other person. Asking what each person is trying to protect can make the difference discussable again. One may be preserving a rare stretch of quiet, the other a sense of belonging. They can make a plan for this weekend and revisit it next month with a clearer idea of what each change costs."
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
      "puzzleId": "how-couples-get-stuck",
      "puzzleRevision": "fnv1a32:f98fa2e0",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:conflict-avoiding": {
          "x": 564.11,
          "y": 499.71,
          "pinned": false
        },
        "term:validating": {
          "x": 473.36,
          "y": 597,
          "pinned": false
        },
        "term:volatile": {
          "x": 437.36,
          "y": 498.7,
          "pinned": false
        },
        "term:criticism": {
          "x": 504.91,
          "y": 221.38,
          "pinned": false
        },
        "term:defensiveness": {
          "x": 391.12,
          "y": 249.88,
          "pinned": false
        },
        "term:contempt": {
          "x": 586.48,
          "y": 281.86,
          "pinned": false
        },
        "term:stonewalling": {
          "x": 435.16,
          "y": 131.04,
          "pinned": false
        },
        "term:kitchen sinking": {
          "x": 567.19,
          "y": 114.61,
          "pinned": false
        },
        "term:gentle start-up": {
          "x": 256.94,
          "y": 273.21,
          "pinned": false
        },
        "term:taking responsibility": {
          "x": 130.48,
          "y": 373.5,
          "pinned": false
        },
        "term:culture of appreciation": {
          "x": 307.29,
          "y": 433.17,
          "pinned": false
        },
        "term:physiological self-soothing": {
          "x": 268.53,
          "y": 93.31,
          "pinned": false
        },
        "term:the bagel method": {
          "x": 126.19,
          "y": 209.01,
          "pinned": false
        },
        "term:solvable problem": {
          "x": 682.33,
          "y": 203.82,
          "pinned": false
        },
        "term:perpetual problem": {
          "x": 725.81,
          "y": 349.42,
          "pinned": false
        },
        "term:dreams within conflict": {
          "x": 847.97,
          "y": 229.98,
          "pinned": false
        },
        "term:attack-defend mode": {
          "x": 472.94,
          "y": 370.37,
          "pinned": false
        },
        "term:flooding": {
          "x": 410.25,
          "y": 23,
          "pinned": false
        },
        "term:gridlock": {
          "x": 602.55,
          "y": 378.94,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3046.59,
        "score": 3046.59206709184
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:02:50.514Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-couples-get-stuck",
      "puzzleRevision": "fnv1a32:f98fa2e0",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 817.4,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 577.95,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 218.05,
          "pinned": false
        },
        "cluster:3": {
          "x": 232.6,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:attack-defend mode": {
          "x": 743.26,
          "y": 517.82,
          "pinned": false
        },
        "term:flooding": {
          "x": 550.87,
          "y": 408.72,
          "pinned": false
        },
        "term:gridlock": {
          "x": 323.65,
          "y": 543.13,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "conflict-avoiding",
          "validating",
          "volatile"
        ],
        "cluster:1": [
          "criticism",
          "defensiveness",
          "contempt",
          "stonewalling",
          "kitchen sinking"
        ],
        "cluster:2": [
          "gentle start-up",
          "taking responsibility",
          "culture of appreciation",
          "physiological self-soothing",
          "the bagel method"
        ],
        "cluster:3": [
          "solvable problem",
          "perpetual problem",
          "dreams within conflict"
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
        "totalLength": 304.0205801315803
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:02:52.709Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-couples-get-stuck",
      "puzzleRevision": "fnv1a32:f98fa2e0",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:conflict-avoiding": {
          "x": 153.96,
          "y": 462.43
        },
        "term:validating": {
          "x": 51.5,
          "y": 368.32
        },
        "term:volatile": {
          "x": 127.71,
          "y": 153.75
        },
        "term:criticism": {
          "x": 325.16,
          "y": 22
        },
        "term:defensiveness": {
          "x": 218.14,
          "y": 77.96
        },
        "term:contempt": {
          "x": 562.99,
          "y": 113.49
        },
        "term:stonewalling": {
          "x": 470.43,
          "y": 182.18
        },
        "term:kitchen sinking": {
          "x": 642.63,
          "y": 22
        },
        "term:gentle start-up": {
          "x": 767.97,
          "y": 566.21
        },
        "term:taking responsibility": {
          "x": 606.36,
          "y": 598
        },
        "term:culture of appreciation": {
          "x": 415.49,
          "y": 596.57
        },
        "term:physiological self-soothing": {
          "x": 371.01,
          "y": 371.03
        },
        "term:the bagel method": {
          "x": 240.65,
          "y": 598
        },
        "term:solvable problem": {
          "x": 835.92,
          "y": 241.21
        },
        "term:perpetual problem": {
          "x": 701.5,
          "y": 160.21
        },
        "term:dreams within conflict": {
          "x": 870.7,
          "y": 434.77
        },
        "term:attack-defend mode": {
          "x": 324.2,
          "y": 183.12
        },
        "term:flooding": {
          "x": 512.78,
          "y": 291.8
        },
        "term:gridlock": {
          "x": 579.76,
          "y": 213.04
        },
        "cluster:0": {
          "x": 181.64,
          "y": 289.71
        },
        "cluster:1": {
          "x": 457.77,
          "y": 37.21
        },
        "cluster:2": {
          "x": 519.8,
          "y": 468.03
        },
        "cluster:3": {
          "x": 671.63,
          "y": 358.09
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:02:54.720Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:02:48.115Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
