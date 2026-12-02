// Generated from content/puzzles/true-self-false-self.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "true-self-false-self",
  "title": "True Self, False Self",
  "category": "psychology",
  "categories": [
    "psychology",
    "business-organizations"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "D. W. Winnicott's argument that the false self is not one thing but a spectrum -- from an ordinary protective social mask to a full substitute personality -- and that even its most costly form is doing protective work, not simply failing.",
    "citations": [
      {
        "title": "Ego Distortion in Terms of True and False Self, in The Maturational Processes and the Facilitating Environment",
        "author": "D. W. Winnicott",
        "publisher": "International Universities Press",
        "year": "1965"
      },
      {
        "title": "Playing and Reality",
        "author": "D. W. Winnicott",
        "publisher": "Tavistock Publications",
        "year": "1971"
      },
      {
        "title": "Forces of Destiny: Psychoanalysis and Human Idiom",
        "author": "Christopher Bollas",
        "publisher": "Free Association Books",
        "year": "1989"
      }
    ]
  },
  "clusters": [
    {
      "id": "the-true-self",
      "name": "The True Self",
      "color": "teal",
      "fact": "The true self, for Winnicott, is rooted in bodily aliveness rather than achievement or performance -- it begins in the infant's spontaneous gesture, an expression that belongs to the infant alone, and continues throughout life as the capacity to act from one's own creative source rather than in reaction to someone else's agenda. Only the true self, in his account, can actually feel real.",
      "terms": [
        "spontaneous gesture",
        "feeling real",
        "personal idiom",
        "creative living"
      ],
      "seeds": [
        "spontaneous gesture",
        "feeling real"
      ],
      "termInfo": {
        "creative living": "The ongoing exercise of the true self's own capacities -- not artistic creativity specifically, but the general capacity to meet the world originally rather than by rote.",
        "personal idiom": "Christopher Bollas's term, extending Winnicott's true self: a person's own inherited pattern of being and relating, present from birth and given form -- or not -- by how early experience meets it.",
        "spontaneous gesture": "The infant's first creative act, an expression belonging to the infant alone rather than a response to the mother -- the paradigm case, repeated throughout life, of acting from one's own source."
      },
      "info": {
        "text": "Winnicott's name for the part of a person rooted in bodily aliveness and spontaneous action -- the source of feeling real, as distinct from merely existing or performing.",
        "links": [
          {
            "href": "wiki:True self and false self"
          }
        ]
      }
    },
    {
      "id": "the-false-self-spectrum",
      "name": "The False Self Spectrum",
      "color": "amber",
      "fact": "Winnicott insisted the false self is not one thing but a spectrum, and compliance is the mechanism running through all of it. At the healthy end, a polite social manner lets a person function among others without ever putting the true self at risk -- a mask, not a replacement. At the pathological end, false self organization stops protecting the true self and starts substituting for it entirely, and the person running that organization typically reports not disorder but a persistent sense of futility: competent, often successful, and privately certain that none of it is real.",
      "terms": [
        "social manner",
        "false self organization",
        "compliance",
        "sense of futility"
      ],
      "seeds": [
        "social manner",
        "false self organization"
      ],
      "termInfo": {
        "compliance": "The mechanism running through the entire spectrum, in Winnicott's account -- present in some degree in every personality, and distinguishing the healthy end from the pathological one only by how much of the self it ends up organizing.",
        "sense of futility": "Winnicott's diagnostic marker for a false self that has stopped protecting the true self and started substituting for it -- not crisis or breakdown, but a persistent feeling that nothing, including one's own successes, is quite real."
      },
      "info": "Winnicott's claim that the false self is not a single condition but a spectrum, from an ordinary protective social mask at one end to a full substitute personality at the other."
    },
    {
      "id": "what-produces-the-split",
      "name": "What Produces the Split",
      "color": "blue",
      "fact": "The split isn't caused by any single trauma but by a pattern: when an environment reliably meets a person's spontaneous gestures, a true self can develop; when it instead impinges -- substituting its own agenda often enough that the gesture goes unmet -- compliance becomes the safer bet. Winnicott insisted this trade is not simply a failure. However costly, an early false self exists to protect the true self from something he considered worse: being exposed and exploited before it's ready to survive contact with the world.",
      "terms": [
        "good-enough environment",
        "impingement",
        "unmet gesture",
        "protective concealment"
      ],
      "seeds": [
        "good-enough environment",
        "impingement"
      ],
      "termInfo": {
        "impingement": "A premature intrusion that forces a reactive response instead of allowing spontaneous being -- the environment's agenda arriving before the infant's own gesture has had a chance to register.",
        "protective concealment": "Winnicott's own caveat: even a pathological false self is doing protective work, not simply failing -- it hides the true self away from an exposure Winnicott considered more damaging still.",
        "unmet gesture": "A spontaneous gesture that goes unanswered often enough that compliance starts to look like the safer bet."
      },
      "info": {
        "text": "Winnicott's developmental account of why the split forms at all -- not a single trauma, but a pattern of how reliably an early environment meets a person's own spontaneous expression.",
        "links": [
          {
            "href": "wiki:Good enough parenting"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-protection",
      "term": "protection",
      "clusters": [
        0,
        1
      ],
      "fact": "At its healthy end, the false self spectrum does something for the true self, not against it: a social manner lets the spontaneous gesture stay private and safe rather than forcing it into every interaction where it might be misread, dismissed, or exploited.",
      "relationKind": "dynamic",
      "idealTerms": [
        "spontaneous gesture",
        "social manner"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "bridge-degree",
      "term": "degree",
      "clusters": [
        2,
        1
      ],
      "fact": "How severe and how frequent the impingement was in early life is what Winnicott thought actually set someone's position on the spectrum -- not whether compliance appears at all, since some degree appears in every personality, but how much of the self ends up organized around it.",
      "relationKind": "dynamic",
      "idealTerms": [
        "impingement",
        "false self organization"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "bridge-responsiveness",
      "term": "responsiveness",
      "clusters": [
        0,
        2
      ],
      "fact": "Everything in the true self cluster depends on one condition being met early: a good-enough environment has to actually meet the spontaneous gesture, not just tolerate or redirect it, for a person's own creativity and sense of feeling real to develop into a durable capacity rather than staying a fragile potential.",
      "relationKind": "foundation",
      "idealTerms": [
        "spontaneous gesture",
        "good-enough environment"
      ]
    }
  ],
  "lenses": [
    {
      "id": "protects-vs-replaces",
      "prompt": "Which of these describe a false self still protecting a true self underneath it, rather than having replaced it?",
      "explanation": "A social manner and the early protective concealment Winnicott describes are the same move at two different life stages: a false self doing its actual job, screening the true self from exposure it isn't ready for, without taking the true self's place. Protection is the name for that job. None of this is the severe end of the spectrum, where the false self has stopped protecting anything and simply become what's left.",
      "targets": [
        "social manner",
        "protective concealment",
        "protection"
      ],
      "reasons": {
        "protection": "The job itself: keeping the spontaneous gesture private and safe from settings that might misread or exploit it.",
        "protective concealment": "Winnicott's account of the false self's defensive function: hiding the true self from something worse.",
        "social manner": "A mask that leaves the true self intact and private."
      }
    },
    {
      "id": "the-cost-of-substitution",
      "prompt": "Which of these mark a false self that has stopped protecting the true self and started substituting for it?",
      "explanation": "This is the other end of the same spectrum. A false self organization runs the whole personality, and the person living inside it typically reports a persistent sense of futility in place of crisis or disorder: competence and success experienced as though they belong to someone else.",
      "targets": [
        "false self organization",
        "sense of futility"
      ],
      "reasons": {
        "false self organization": "The point where compliance takes over the whole personality rather than one part of it.",
        "sense of futility": "Winnicott's diagnostic marker for a false self that has stopped protecting and started substituting."
      }
    },
    {
      "id": "only-the-true-self",
      "prompt": "Which of these did Winnicott say only the true self can do?",
      "explanation": "Winnicott put it flatly: only the true self can be creative, and only the true self can feel real. A false self can be competent, polished, and successful, yet it cannot supply either one. That is why even a highly accomplished false self organization leaves its owner with a sense that none of it is quite theirs.",
      "targets": [
        "feeling real",
        "creative living"
      ],
      "reasons": {
        "creative living": "Meeting the world freshly, from one's own source -- the other capacity Winnicott said the false self cannot provide.",
        "feeling real": "Winnicott reserved the experience of being real for the true self alone."
      }
    },
    {
      "id": "toward-substitution",
      "prompt": "Which of these push a person toward the end of the spectrum where the false self replaces the true self?",
      "explanation": "Winnicott located the cause in the environment's pattern of response. Impingement forces the infant to react before its own impulse has formed; a gesture that goes unmet often enough teaches that compliance is safer; and the degree of both, how severe and how frequent, sets how much of the self ends up organized around compliance. Compliance itself appears everywhere on the spectrum, so it marks the response without fixing the position.",
      "targets": [
        "impingement",
        "unmet gesture",
        "degree"
      ],
      "reasons": {
        "degree": "How severe and frequent the impingement was is what sets a person's position on the spectrum.",
        "impingement": "The environment's demand arriving first, forcing a reaction in place of a spontaneous gesture.",
        "unmet gesture": "Each gesture left unanswered makes compliance look like the safer bet."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "models-of-the-divided-mind",
        "reason": "See exactly what's being conflated when capitalist ideology tempts someone to mistake Jung's persona mask for their true self -- the precise clinical line between a protective front and a substitute personality.",
        "via": [
          "social manner",
          "false self organization"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "## The self that feels real\r\n\r\nD. W. Winnicott trained as a pediatrician before becoming a psychoanalyst, and his account of the self comes from close observation of infants and the people caring for them. In his 1960 paper \"Ego Distortion in Terms of True and False Self,\" he proposed that a person's sense of being real depends on how their earliest spontaneous impulses were received.\r\n\r\nThe **true self**, in Winnicott's account, begins in bodily aliveness: the infant's spontaneous gesture, an impulse that comes from the infant itself instead of answering anyone else. When a caregiver meets that gesture, by answering the reach or responding to the cry in a way that fits, the infant experiences its own impulse taking effect in the world. Repeated often enough, that experience grows into a lasting capacity to act from one's own source. Winnicott held that only the true self can be creative and only the true self can feel real. In his later writing, creative living meant this ordinary capacity to meet the world freshly. It had nothing especially to do with art.\r\n\r\n## Good enough, and impingement\r\n\r\nWinnicott's best-known phrase is the **good-enough mother**, and by extension the good-enough environment. The phrase is deliberately modest. A good-enough caregiver adapts closely to the infant at first, then fails in small, manageable ways, so the infant meets reality at a pace it can bear. Perfection is neither possible nor wanted.\r\n\r\nWhat damages development is **impingement**: the environment's demands arriving before the infant's own impulse has had a chance to form, so that the infant has to react instead of simply going on being. When a caregiver repeatedly substitutes her own gesture for the infant's, the infant learns to comply. **Compliance** is the seed of the false self.\r\n\r\n## The false self as protection\r\n\r\nWinnicott's central insight is that the false self has a job: to hide and protect the true self from a world that has proved unsafe for it. It is a defense, and in that sense an achievement.\r\n\r\nHe described false selves along a spectrum. In health, the false self is simply the polite social manner everyone uses. We greet colleagues, follow conventions, and keep our most private responses to ourselves, while the true self stays intact and available. Further along, the false self takes on more and more of the work of living, still guarding a true self it keeps hidden. At the far end, the false self sets itself up as the whole person. Such people may be highly competent and outwardly successful, and those around them may never notice anything missing. What they report, often only in analysis, is a sense of futility, a feeling that none of their life, including its successes, is really theirs.\r\n\r\n## Why the distinction matters\r\n\r\nThe two names share one word, *self*, which makes it easy to read the false self as a lie or a failure of character. Winnicott's account points elsewhere. It asks how much of a person's living the protective arrangement has taken over, and whether the true self it shelters can still find conditions safe enough to emerge. For Winnicott, that was the work of therapy: providing an environment reliable enough for the true self to risk a spontaneous gesture again."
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
      "puzzleId": "true-self-false-self",
      "puzzleRevision": "fnv1a32:5443338a",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:spontaneous gesture": {
          "x": 425.4,
          "y": 286.59,
          "pinned": false
        },
        "term:feeling real": {
          "x": 550.72,
          "y": 360.89,
          "pinned": false
        },
        "term:personal idiom": {
          "x": 445.59,
          "y": 437,
          "pinned": false
        },
        "term:creative living": {
          "x": 569.88,
          "y": 229.23,
          "pinned": false
        },
        "term:social manner": {
          "x": 348,
          "y": 143.01,
          "pinned": false
        },
        "term:false self organization": {
          "x": 210.22,
          "y": 58.93,
          "pinned": false
        },
        "term:compliance": {
          "x": 357.84,
          "y": 23,
          "pinned": false
        },
        "term:sense of futility": {
          "x": 490.89,
          "y": 23,
          "pinned": false
        },
        "term:good-enough environment": {
          "x": 228.05,
          "y": 251,
          "pinned": false
        },
        "term:impingement": {
          "x": 94.59,
          "y": 172,
          "pinned": false
        },
        "term:unmet gesture": {
          "x": 72.36,
          "y": 293.58,
          "pinned": false
        },
        "term:protective concealment": {
          "x": 157.33,
          "y": 427.07,
          "pinned": false
        },
        "term:protection": {
          "x": 467.95,
          "y": 153.93,
          "pinned": false
        },
        "term:degree": {
          "x": 71.59,
          "y": 73.08,
          "pinned": false
        },
        "term:responsiveness": {
          "x": 314.83,
          "y": 390.81,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2706.92,
        "score": 2706.9178806733225
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:18:30.351Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "true-self-false-self",
      "puzzleRevision": "fnv1a32:5443338a",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 441.2,
          "pinned": false
        },
        "cluster:1": {
          "x": 710.68,
          "y": 256.4,
          "pinned": false
        },
        "cluster:2": {
          "x": 249.32,
          "y": 256.4,
          "pinned": false
        }
      },
      "bridges": {
        "term:protection": {
          "x": 668.88,
          "y": 422.34,
          "pinned": false
        },
        "term:degree": {
          "x": 480,
          "y": 256.4,
          "pinned": false
        },
        "term:responsiveness": {
          "x": 268.49,
          "y": 444.97,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "spontaneous gesture",
          "feeling real",
          "personal idiom",
          "creative living"
        ],
        "cluster:1": [
          "social manner",
          "false self organization",
          "compliance",
          "sense of futility"
        ],
        "cluster:2": [
          "good-enough environment",
          "impingement",
          "unmet gesture",
          "protective concealment"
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
        "totalLength": 396.3215726556521
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:18:33.203Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "true-self-false-self",
      "puzzleRevision": "fnv1a32:5443338a",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:spontaneous gesture": {
          "x": 399.94,
          "y": 367.16
        },
        "term:feeling real": {
          "x": 265.6,
          "y": 579.6
        },
        "term:personal idiom": {
          "x": 149.65,
          "y": 512.6
        },
        "term:creative living": {
          "x": 115.93,
          "y": 373.26
        },
        "term:social manner": {
          "x": 321.52,
          "y": 236.03
        },
        "term:false self organization": {
          "x": 483.51,
          "y": 202.92
        },
        "term:compliance": {
          "x": 204.38,
          "y": 153.51
        },
        "term:sense of futility": {
          "x": 166.22,
          "y": 22
        },
        "term:good-enough environment": {
          "x": 548.58,
          "y": 476.01
        },
        "term:impingement": {
          "x": 632.95,
          "y": 256.78
        },
        "term:unmet gesture": {
          "x": 868.26,
          "y": 468.37
        },
        "term:protective concealment": {
          "x": 749.57,
          "y": 579.15
        },
        "term:protection": {
          "x": 238.71,
          "y": 328.8
        },
        "term:degree": {
          "x": 544.22,
          "y": 332.73
        },
        "term:responsiveness": {
          "x": 386.63,
          "y": 522.52
        },
        "cluster:0": {
          "x": 270.99,
          "y": 448.96
        },
        "cluster:1": {
          "x": 337.14,
          "y": 71.43
        },
        "cluster:2": {
          "x": 724.2,
          "y": 387.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:18:36.008Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:18:27.653Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
