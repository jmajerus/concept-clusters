// Generated from content/puzzles/ways-out-of-a-conflict.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "ways-out-of-a-conflict",
  "title": "Ways out of a conflict",
  "category": "psychology",
  "categories": [
    "psychology",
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
    "text": "Susan Heitler's framework for conflict resolution therapy, which treats the strategies people use to end conflicts as the same small set whether the conflict is between two people or inside one. The five strategies -- fight, submit, flee, freeze, problem-solve -- are Pruitt and Rubin's; the claim that they run inward as well as outward is Heitler's own. The book dates from 1990 and its clinical categories reflect that; what has held up, and what this puzzle is built from, is the structural account.",
    "citations": [
      {
        "title": "From Conflict to Resolution: Strategies for Diagnosis and Treatment of Distressed Individuals, Couples, and Families",
        "author": "Susan M. Heitler",
        "publisher": "W. W. Norton",
        "year": "1990",
        "pages": "Table 4.1 (Strategies Available to Parties in Conflict), Table 4.2 (Responses to Inner Conflicts), Table 4.4 (Interactional Conflict Patterns), Table 2.2 (Red Flags Indicating Disruptive Communication Habits)",
        "url": "https://ci.nii.ac.jp/ncid/BA10383384"
      },
      {
        "title": "Social Conflict: Escalation, Stalemate, and Settlement",
        "author": "Dean G. Pruitt and Jeffrey Z. Rubin",
        "publisher": "Random House",
        "year": "1986",
        "pages": "pp. 2-3, cited in Heitler Table 4.1"
      },
      {
        "title": "Susan Heitler on Couples Therapy",
        "author": "Randall C. Wyatt",
        "publisher": "Psychotherapy.net",
        "url": "https://www.psychotherapy.net/perspectives/articles/susan-heitler-on-couples-therapy/"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-fight",
      "name": "Fighting",
      "color": "teal",
      "fact": "Contending means trying to impose your preferred solution on the other party -- by insisting, blaming, criticizing, shouting, or force. Heitler's move is to notice that the same strategy runs inward with no second party required. Projection attacks in someone else what a person cannot bear to see in themselves; self-criticism attacks their own thoughts and feelings directly. The target changes. The strategy does not. Two people both contending produces arguments, and can escalate from there.",
      "terms": [
        "blaming",
        "criticizing",
        "projection",
        "self-criticism"
      ],
      "seeds": [
        "blaming",
        "criticizing"
      ],
      "termInfo": {
        "blaming": {
          "text": "Assigning the problem to the other party: 'If you hadn't...' It settles the question of cause before anyone has looked into it."
        },
        "criticizing": {
          "text": "Attacking the person rather than naming what you want: 'Why did you have to...?!'"
        },
        "projection": {
          "text": "Blame and criticism aimed at another person in place of seeing the same quality in oneself. Contending, with a substitute opponent."
        },
        "self-criticism": {
          "text": "Attacking one's own thoughts or feelings. The contending strategy turned inward, with both parties inside one person."
        }
      },
      "info": "Trying to impose your preferred solution -- on the other party, or on the part of yourself that disagrees."
    },
    {
      "id": "cluster-submit",
      "name": "Yielding",
      "color": "blue",
      "fact": "Yielding lowers your aspirations and settles for less than you would have liked. It ends the conflict immediately and at a cost that is invisible in the moment, because the person paying it is the only one who knows what was on the table. From outside it can look like generosity, flexibility, or an easy temperament, which is part of why it can run for years without anyone naming it.",
      "terms": [
        "giving in",
        "lowering aspirations",
        "denying own preferences"
      ],
      "seeds": [
        "giving in",
        "lowering aspirations"
      ],
      "termInfo": {
        "denying own preferences": {
          "text": "Ceasing to register what you want at all, rather than wanting it and conceding. The version that is hardest to notice from inside."
        },
        "giving in": {
          "text": "Agreeing to what the other party wants, often specifically to end the conflict rather than because you were persuaded."
        },
        "lowering aspirations": {
          "text": "Settling for less than you would have liked, and treating the reduced version as what you wanted."
        }
      },
      "info": "Ending the conflict by lowering your own aspirations and settling for less than you wanted."
    },
    {
      "id": "cluster-flee",
      "name": "Fleeing",
      "color": "amber",
      "fact": "Withdrawing leaves the scene of the conflict -- physically, by ceasing to talk, or by moving the conversation somewhere else. Turned inward it becomes leaving the scene of a thought: denial blocks an uncomfortable reality out of awareness, and obsessional thinking crowds it out with something absorbing and safe. Two people both fleeing produces a household where nothing is ever discussed and nobody can say what is wrong.",
      "terms": [
        "changing the topic",
        "leaving the scene",
        "denial",
        "obsessional thinking"
      ],
      "seeds": [
        "changing the topic",
        "denial"
      ],
      "termInfo": {
        "changing the topic": {
          "text": "Leaving the conflict without leaving the room. Cheaper than walking out and harder to object to."
        },
        "denial": {
          "text": "Blocking an uncomfortable thought, feeling, or reality out of awareness entirely. Fleeing something you cannot physically walk away from."
        },
        "leaving the scene": {
          "text": "Departing the conflict physically, or cognitively and emotionally while still present."
        },
        "obsessional thinking": {
          "text": "Preoccupation with compelling but safe thoughts that crowd out frightening ones. Somewhere to go without moving."
        }
      },
      "info": "Leaving the scene of the conflict -- the room, the conversation, or the thought."
    },
    {
      "id": "cluster-freeze",
      "name": "Waiting",
      "color": "magenta",
      "fact": "Inaction waits for the other party's next move. It is the hardest of the four to recognise as a strategy, because from inside it feels like not doing anything -- which is exactly what it is, and exactly why it functions as an exit. Nothing is decided and nobody has to decide it. Two parties both waiting produces a negotiation that never concludes and a tension that never resolves.",
      "terms": [
        "procrastination",
        "passivity",
        "waiting for the other's move"
      ],
      "seeds": [
        "procrastination",
        "passivity"
      ],
      "termInfo": {
        "passivity": {
          "text": "Doing nothing in the hope that the situation will improve on its own."
        },
        "procrastination": {
          "text": "The everyday form: the thing that would settle it stays undone, and the not-doing is never quite a decision."
        },
        "waiting for the other's move": {
          "text": "Choosing to let the other party act first, which leaves the outcome to whoever tires of waiting."
        }
      },
      "info": "Waiting for the other party's next move rather than making one."
    },
    {
      "id": "cluster-problem-solve",
      "name": "Problem-solving",
      "color": "olive",
      "fact": "Problem-solving pursues alternatives that satisfy both sides, and Heitler's components of it are all things you could check in a transcript: whether people say what they want, whether they take in what was said, whether airtime and volume run roughly even, and whether anyone ever states back what the two of them have arrived at. Notice what these have in common. Every one of them takes time -- which is the reason the other four keep winning.",
      "terms": [
        "saying what is wanted",
        "receptive listening",
        "symmetry",
        "summarizing statement"
      ],
      "seeds": [
        "saying what is wanted",
        "receptive listening"
      ],
      "termInfo": {
        "receptive listening": {
          "text": "Taking in what the other person said and building on it, rather than continuing your own train of thought or hunting for what is wrong in theirs."
        },
        "saying what is wanted": {
          "text": "Stating your own preference directly, rather than hinting at it, asking about theirs, or naming what you don't want."
        },
        "summarizing statement": {
          "text": "Saying back what the two of you have arrived at, including the part that came from the other person. Its absence is a red flag on its own."
        },
        "symmetry": {
          "text": "Roughly even airtime, volume, speaking rate, and turns in the speaking and listening roles. Asymmetry shows up in a recording before it shows up in anyone's account of the conversation."
        }
      },
      "info": "Pursuing alternatives that satisfy both sides, and the observable components that make that possible."
    }
  ],
  "bridges": [
    {
      "id": "bridge-fight-submit",
      "term": "fight-submit",
      "clusters": [
        0,
        1
      ],
      "fact": "One party presses and the other stops naming what they want, largely to keep the first from turning critical. What makes this pattern durable is that it stops registering as a conflict at all: nobody is arguing. Heitler notes that the yielding partner may feel virtuous, martyred, resentful, or low, sometimes in rotation, and that none of those feelings point at the arrangement producing them.",
      "info": {
        "text": "The pattern where one party contends and the other yields, producing an arrangement that looks settled from outside."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "criticizing",
        "denying own preferences"
      ]
    },
    {
      "id": "bridge-fight-freeze",
      "term": "fight-freeze",
      "clusters": [
        0,
        3
      ],
      "fact": "One party presses; the other declines to move. What comes out is nagging on one side and passive-aggressive response on the other, and each experiences the pattern as caused entirely by the other person. Neither is doing anything they would describe as the problem. They are each responding to a strategy, and it is the combination that locks.",
      "info": {
        "text": "The pattern where one party contends and the other waits, producing pressure met by delay."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "procrastination"
      ]
    },
    {
      "id": "bridge-contradicting",
      "term": "contradicting response",
      "clusters": [
        0,
        4
      ],
      "fact": "The reply beginning 'yes, but' has the form of listening and the function of contending. The acknowledgement in front is doing no work; everything after it is the message. This is why a transcript can show two people taking polite turns while nothing either of them says is being taken in by the other -- the machinery of dialogue running with the substance removed.",
      "info": {
        "text": "A response that concedes a token point and then advances one's own position anyway: 'Yes, but...'"
      },
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "receptive listening"
      ]
    },
    {
      "id": "bridge-asking",
      "term": "asking instead of stating",
      "clusters": [
        2,
        4
      ],
      "fact": "'What do you want to do?' can be an invitation or an evasion, and the words do not tell you which. Asked instead of saying what you want, it hands the decision -- and the exposure that comes with wanting something -- to the other person, while presenting as the more considerate move. Heitler lists it among the ways people substitute for saying what they want.",
      "info": {
        "text": "Putting a question where a statement of one's own feeling or preference belongs."
      },
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "saying what is wanted"
      ]
    }
  ],
  "lenses": [
    {
      "id": "no-second-party",
      "prompt": "Which of these can a person do entirely alone, with no second party involved?",
      "explanation": "This is Heitler's central move and the reason one book covers individual, couple and family therapy at once. Sorted by psychoanalytic lineage, projection and denial and obsessional thinking belong to a completely different literature than nagging and changing the subject. Sorted by what strategy they are, each is the inward version of something you can watch two people do. Waiting for the other's move is the excluded case and the distinction is exact: it needs someone whose move you are waiting for.",
      "targets": [
        "projection",
        "self-criticism",
        "denial",
        "obsessional thinking",
        "procrastination",
        "passivity"
      ],
      "reasons": {
        "denial": "Fleeing a reality you cannot walk away from.",
        "obsessional thinking": "Somewhere to go that requires no exit.",
        "passivity": "Doing nothing needs nobody's cooperation.",
        "procrastination": "The other party is the task, not a person.",
        "projection": "Contending, with the opponent supplied from inside.",
        "self-criticism": "Both parties to the fight are in one head."
      }
    },
    {
      "id": "instead-of-what",
      "prompt": "Which of these stand in the place of saying what you actually want, rather than in the place of taking in what the other person said?",
      "explanation": "Heitler organises the warning signs by what they substitute for, which is more useful than a list of bad habits because it tells you what is missing rather than only what is present. Everything here stands in the place of saying what you want. The contradicting response is excluded and the contrast is worth holding: 'yes, but' is a failure to take in what the other person said, not a failure to state your own position -- the speaker's position is the one thing it makes perfectly clear.",
      "targets": [
        "blaming",
        "criticizing",
        "denying own preferences",
        "giving in",
        "asking instead of stating"
      ],
      "reasons": {
        "asking instead of stating": "A question where your own preference belongs.",
        "blaming": "States what the other party did wrong instead of what you want done.",
        "criticizing": "Names a fault in the person in place of a request.",
        "denying own preferences": "There is no want left to state.",
        "giving in": "Adopts their preference rather than putting yours forward."
      }
    },
    {
      "id": "made-of-talk",
      "prompt": "Which of these could not happen at all without language?",
      "explanation": "Heitler's table has an animal column, and four of the five strategies have an entry in it: a cornered animal can fight, flee, freeze or submit, and does all four without a word. Problem-solve has a blank there, and this round is why. Three of its four components are made entirely of talk, and so are the contending moves that most resemble them. That is also why problem-solving is the slow option, and why the fast ones keep winning. Symmetry is the excluded case and it is the interesting one: airtime, volume and turn-taking can be measured in an exchange containing no words at all, which is why it is the component you could check from a recording in a language you do not speak.",
      "targets": [
        "saying what is wanted",
        "receptive listening",
        "summarizing statement",
        "blaming",
        "criticizing",
        "contradicting response"
      ],
      "reasons": {
        "blaming": "Assigning cause is a claim, and a claim has to be stated.",
        "contradicting response": "Concede-then-advance is a sentence before it is a tactic.",
        "criticizing": "A verdict on a person has to be uttered to land as one.",
        "receptive listening": "Something has to have been said before it can be taken in.",
        "saying what is wanted": "The strategy is the utterance.",
        "summarizing statement": "Stating back a shared position has no wordless form."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "evolution-of-cooperation",
        "reason": "Heitler opens from negotiation theory and the prisoner's dilemma; see what the same escape problem looks like when the parties are strangers rather than intimates."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Where did the disagreement go?",
    "summary": "Five ways of responding to conflict, and how to tell whether an agreement has taken both parties’ concerns into account.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "One person in a shared flat wants to host friends on Friday. The other wants quiet before an early shift. By bedtime the conversation has stopped. What would you need to know to tell whether the disagreement was resolved? Susan Heitler’s account of conflict starts with the strategies people use when their preferences collide. The quickest ones can bring peace to the room while leaving the original problem waiting for them.\n\n## Four ways the exchange stops\n\n**Fighting**, or contending, presses one side’s preferred outcome. The host might blame the other person for spoiling everyone’s plans, and a disagreement about Friday becomes an argument about character. In **yielding**, one person gives ground. Giving up a small preference can be an easy, deliberate choice. In a repeated fight-submit pattern, though, one person learns to leave an important concern out of the conversation because raising it reliably brings criticism. Agreement at the end of the exchange tells you little about what was available for either person to agree to.\n\nIn **fleeing**, someone leaves the room or changes the subject. In **waiting**, the topic stays in view but nobody makes the next move. Pressing harder can produce a fight-freeze pattern in which one person hears every reminder as more pressure and the other reads every delay as a reason to press. Each person’s response makes the behaviour they object to more likely.\n\nHeitler also hears these moves in conflicts within one person. Someone who wants company and needs rest might attack their own wish for quiet through **self-criticism**, give up on making any time for company, ignore how tired they are through **denial**, or **procrastinate** until the invitation decides the evening for them. The same question applies inside or between people. Which concern disappears before it has a chance to shape the decision?\n\n## What problem-solving has to keep in view\n\n**Problem-solving** brings both concerns into the search for an outcome. The two flatmates might discover that the host cares most about seeing a friend who is leaving town, and the early riser needs the flat quiet by ten. That information makes room for an earlier gathering or a different venue. The workable options appear only once each person can say what matters and the other can take it in.\n\nHeitler calls this **receptive listening**. You can hear it when the reply shows how the speaker’s concern changed the proposal. A quick “yes, but” can use up a turn without doing any of that work. **Symmetry** gives both people room to speak and be heard. A **summarizing statement** then makes the agreement checkable. “We’ll meet elsewhere after dinner, so you can sleep and I can still see my friend” tells both flatmates what the arrangement is meant to protect."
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
      "puzzleId": "ways-out-of-a-conflict",
      "puzzleRevision": "fnv1a32:b943508c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:blaming": {
          "x": 765.13,
          "y": 375.15,
          "pinned": false
        },
        "term:criticizing": {
          "x": 740.91,
          "y": 476.98,
          "pinned": false
        },
        "term:projection": {
          "x": 846.33,
          "y": 314.17,
          "pinned": false
        },
        "term:self-criticism": {
          "x": 861.14,
          "y": 436.88,
          "pinned": false
        },
        "term:giving in": {
          "x": 501.66,
          "y": 461.17,
          "pinned": false
        },
        "term:lowering aspirations": {
          "x": 406.46,
          "y": 562.91,
          "pinned": false
        },
        "term:denying own preferences": {
          "x": 592.32,
          "y": 579.13,
          "pinned": false
        },
        "term:changing the topic": {
          "x": 289.07,
          "y": 425.35,
          "pinned": false
        },
        "term:leaving the scene": {
          "x": 160.82,
          "y": 518.06,
          "pinned": false
        },
        "term:denial": {
          "x": 277.38,
          "y": 548.4,
          "pinned": false
        },
        "term:obsessional thinking": {
          "x": 136.69,
          "y": 355.3,
          "pinned": false
        },
        "term:procrastination": {
          "x": 615.88,
          "y": 216.55,
          "pinned": false
        },
        "term:passivity": {
          "x": 591.32,
          "y": 95.42,
          "pinned": false
        },
        "term:waiting for the other's move": {
          "x": 755.85,
          "y": 97.98,
          "pinned": false
        },
        "term:saying what is wanted": {
          "x": 464.18,
          "y": 161.52,
          "pinned": false
        },
        "term:receptive listening": {
          "x": 450.56,
          "y": 334.97,
          "pinned": false
        },
        "term:symmetry": {
          "x": 457.35,
          "y": 23,
          "pinned": false
        },
        "term:summarizing statement": {
          "x": 321.14,
          "y": 51.74,
          "pinned": false
        },
        "term:fight-submit": {
          "x": 749.55,
          "y": 597,
          "pinned": false
        },
        "term:fight-freeze": {
          "x": 737.28,
          "y": 270.99,
          "pinned": false
        },
        "term:contradicting response": {
          "x": 623.18,
          "y": 380.93,
          "pinned": false
        },
        "term:asking instead of stating": {
          "x": 288.83,
          "y": 241.91,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3739.72,
        "score": 3739.7212602147797
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:06:05.950Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "ways-out-of-a-conflict",
      "puzzleRevision": "fnv1a32:b943508c",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 326.6,
          "y": 219.15,
          "pinned": false
        },
        "cluster:1": {
          "x": 723.4,
          "y": 219.15,
          "pinned": false
        },
        "cluster:2": {
          "x": 846.03,
          "y": 466.32,
          "pinned": false
        },
        "cluster:3": {
          "x": 203.97,
          "y": 466.32,
          "pinned": false
        },
        "cluster:4": {
          "x": 525,
          "y": 619.07,
          "pinned": false
        }
      },
      "bridges": {
        "term:fight-submit": {
          "x": 525,
          "y": 219.15,
          "pinned": false
        },
        "term:fight-freeze": {
          "x": 169.2,
          "y": 302.93,
          "pinned": false
        },
        "term:contradicting response": {
          "x": 436.51,
          "y": 444.98,
          "pinned": false
        },
        "term:asking instead of stating": {
          "x": 781.68,
          "y": 638.86,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "blaming",
          "criticizing",
          "projection",
          "self-criticism"
        ],
        "cluster:1": [
          "giving in",
          "lowering aspirations",
          "denying own preferences"
        ],
        "cluster:2": [
          "changing the topic",
          "leaving the scene",
          "denial",
          "obsessional thinking"
        ],
        "cluster:3": [
          "procrastination",
          "passivity",
          "waiting for the other's move"
        ],
        "cluster:4": [
          "saying what is wanted",
          "receptive listening",
          "symmetry",
          "summarizing statement"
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
        "totalLength": 631.8396147855095
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:06:08.126Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "ways-out-of-a-conflict",
      "puzzleRevision": "fnv1a32:b943508c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:blaming": {
          "x": 373.23,
          "y": 22
        },
        "term:criticizing": {
          "x": 548.42,
          "y": 114.79
        },
        "term:projection": {
          "x": 510.76,
          "y": 22
        },
        "term:self-criticism": {
          "x": 640.18,
          "y": 22
        },
        "term:giving in": {
          "x": 876.97,
          "y": 251.68
        },
        "term:lowering aspirations": {
          "x": 877,
          "y": 394.93
        },
        "term:denying own preferences": {
          "x": 640.74,
          "y": 243.35
        },
        "term:changing the topic": {
          "x": 712.46,
          "y": 408.74
        },
        "term:leaving the scene": {
          "x": 801.07,
          "y": 545.7
        },
        "term:denial": {
          "x": 692.89,
          "y": 598
        },
        "term:obsessional thinking": {
          "x": 545.94,
          "y": 598
        },
        "term:procrastination": {
          "x": 274.2,
          "y": 230.08
        },
        "term:passivity": {
          "x": 120.44,
          "y": 283.35
        },
        "term:waiting for the other's move": {
          "x": 126.5,
          "y": 114.97
        },
        "term:saying what is wanted": {
          "x": 374.57,
          "y": 549.79
        },
        "term:receptive listening": {
          "x": 336.64,
          "y": 376.2
        },
        "term:symmetry": {
          "x": 241.8,
          "y": 598
        },
        "term:summarizing statement": {
          "x": 98.58,
          "y": 595.46
        },
        "term:fight-submit": {
          "x": 737.58,
          "y": 113.62
        },
        "term:fight-freeze": {
          "x": 303.59,
          "y": 96.99
        },
        "term:contradicting response": {
          "x": 443.09,
          "y": 230.25
        },
        "term:asking instead of stating": {
          "x": 524.33,
          "y": 412.52
        },
        "cluster:0": {
          "x": 436.67,
          "y": 84.33
        },
        "cluster:1": {
          "x": 781.59,
          "y": 295.92
        },
        "cluster:2": {
          "x": 654.5,
          "y": 522.26
        },
        "cluster:3": {
          "x": 209.85,
          "y": 333.23
        },
        "cluster:4": {
          "x": 217.31,
          "y": 480.3
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:06:10.410Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:06:03.276Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
