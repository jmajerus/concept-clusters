// Generated from content/puzzles/emotion-and-memory.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "emotion-and-memory",
  "title": "How emotion shapes memory",
  "category": "neuroscience",
  "info": {
    "text": "Emotion is memory's gain control: arousal strengthens and narrows traces, fear learning writes threat associations, and stress chemistry plus mood set how much sticks.",
    "links": [
      {
        "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4194069/"
      }
    ],
    "citations": [
      {
        "title": "Differential contribution of amygdala and hippocampus to cued and contextual fear conditioning",
        "author": "R. G. Phillips and J. E. LeDoux",
        "year": "1992",
        "url": "https://pubmed.ncbi.nlm.nih.gov/1590953/"
      },
      {
        "title": "Asymmetric effects of emotion on mnemonic interference",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4194069/"
      },
      {
        "title": "Memory retrieval, how stored information comes back",
        "url": "https://www.medcoach.io/resources/mcat/6b-memory-retrieval"
      }
    ]
  },
  "clusters": [
    {
      "id": "enhancement",
      "name": "Emotional enhancement",
      "color": "teal",
      "fact": "Emotional events stick: arousal strengthens central traces, narrows attention to what matters, and freezes flashbulb moments — with positive or negative valence coloring the record.",
      "terms": [
        "flashbulb memory",
        "weapon focus",
        "valence",
        "amygdala modulation",
        "memory narrowing"
      ],
      "seeds": [
        "flashbulb memory",
        "weapon focus"
      ],
      "termInfo": {
        "amygdala modulation": "The amygdala tunes hippocampal consolidation up or down. McGaugh.",
        "flashbulb memory": "Vivid, confident recall of where you were for shocking news. Brown and Kulik, 1977.",
        "memory narrowing": "Arousal preserves central detail while peripheral detail suffers.",
        "valence": "The pleasant↔unpleasant dimension of feeling, orthogonal to arousal.",
        "weapon focus": "Witnesses remember the gun, not the face: arousal narrows encoding. Easterbrook, 1959."
      },
      "info": {
        "text": "Arousal enhances central memory and narrows the rest; vivid is not the same as accurate.",
        "links": [
          {
            "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4194069/"
          }
        ]
      }
    },
    {
      "id": "fear",
      "name": "Fear learning",
      "color": "blue",
      "fact": "Threat learning binds fear to cues and contexts, spreads it to lookalikes, sustains it through avoidance — and unbinds it through extinction.",
      "terms": [
        "extinction",
        "avoidance learning",
        "cued fear conditioning",
        "contextual fear conditioning",
        "fear generalization"
      ],
      "seeds": [
        "extinction",
        "avoidance learning"
      ],
      "termInfo": {
        "avoidance learning": "Warning signals acquire fear then reinforce escape: Mowrer's two factors.",
        "contextual fear conditioning": "The place predicts shock: needs hippocampus plus amygdala.",
        "cued fear conditioning": "A tone predicts shock: fast, amygdala-dependent, extinction-resistant.",
        "extinction": "Repeated cue-without-shock builds a competing safety trace.",
        "fear generalization": "Fear spreads to lookalike cues — the gradient behind anxious overreach."
      },
      "info": {
        "text": "Cued and contextual conditioning dissociate amygdala from hippocampus; extinction builds a competing safety trace.",
        "links": [
          {
            "href": "https://pubmed.ncbi.nlm.nih.gov/1590953/"
          }
        ]
      }
    },
    {
      "id": "bodymood",
      "name": "Body and mood",
      "color": "amber",
      "fact": "Adrenaline and cortisol ride the HPA axis to set arousal's gain — moderate levels help, extremes hurt — while ambient mood steers what returns.",
      "terms": [
        "adrenaline",
        "Yerkes-Dodson law",
        "HPA axis",
        "mood congruence",
        "state-dependent memory"
      ],
      "seeds": [
        "adrenaline",
        "Yerkes-Dodson law"
      ],
      "termInfo": {
        "HPA axis": "Hypothalamus→pituitary→adrenal: the slow cortisol cascade.",
        "Yerkes-Dodson law": "The inverted-U: moderate arousal helps, extremes hurt. 1908.",
        "adrenaline": "Epinephrine: the fast alarm that triggers amygdala modulation.",
        "mood congruence": "Happy moods retrieve happy memories: content matches state. Bower, 1981.",
        "state-dependent memory": "Recall succeeds when internal state matches encoding."
      },
      "info": {
        "text": "Stress hormones follow the inverted-U; mood at recall favors matching memories.",
        "links": [
          {
            "href": "https://www.medcoach.io/resources/mcat/6b-memory-retrieval"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "amygdala",
      "clusters": [
        0,
        1
      ],
      "fact": "The amygdala is both the fear-learning structure and the modulator that tunes hippocampal consolidation.",
      "info": "Fear's home and memory's tuner in one nucleus.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        "amygdala modulation",
        null
      ]
    },
    {
      "term": "emotional arousal",
      "clusters": [
        0,
        2
      ],
      "fact": "Arousal both strengthens traces and follows the inverted-U: the same activation that enhances also obeys the dose curve.",
      "info": "The enhancer that obeys a dose curve.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "Yerkes-Dodson law"
      ]
    },
    {
      "term": "cortisol",
      "clusters": [
        1,
        2
      ],
      "fact": "Cortisol acts on the amygdala that fear learning conditions: stress hormones strengthen threat associations.",
      "info": "The stress hormone that strengthens threat associations.",
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "after-acquisition",
      "prompt": "Which fear-learning processes act after the threat association forms?",
      "explanation": "Extinction builds a competing trace, generalization spreads fear to lookalikes, avoidance sustains it through relief. Cued and contextual conditioning are the acquisition itself; the amygdala is where it happens; cortisol strengthens associations as they form.",
      "targets": [
        "extinction",
        "fear generalization",
        "avoidance learning"
      ]
    },
    {
      "id": "setting-the-gain",
      "prompt": "Which nodes set the gain on arousal?",
      "explanation": "Adrenaline sounds the alarm, cortisol sustains it via the HPA axis, and Yerkes-Dodson describes the resulting dose curve. Mood congruence and state-dependence steer recall by match, not by gain.",
      "targets": [
        "adrenaline",
        "cortisol",
        "HPA axis",
        "Yerkes-Dodson law"
      ]
    },
    {
      "id": "costs-of-emotion",
      "prompt": "Which nodes show emotional memory failing or misleading?",
      "explanation": "Weapon focus and narrowing lose the periphery, flashbulbs trade accuracy for confidence, and extremes on the dose curve impair. Arousal is the force behind all of it; these are where it costs.",
      "targets": [
        "weapon focus",
        "memory narrowing",
        "flashbulb memory",
        "Yerkes-Dodson law"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-memory-works",
        "reason": "Start with the memory architecture: the structures emotion modulates and the systems fear learning exploits."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Memory does not record experience evenly: it amplifies what emotion marks as important and discounts the rest. Arousal strengthens traces, threat writes its own fast associations, and the body's stress chemistry plus ambient mood set the gain on everything. This subject is that gain control in three parts: how emotion enhances and narrows memory, how fear learning works, and how bodily arousal and mood tune encoding and recall.\r\n\r\n## Enhancement and narrowing\r\n\r\nAffective experience has two dimensions: valence, pleasant to unpleasant, and arousal, calming to agitating — and arousal is what drives the memory effects. James McGaugh's modulation account holds that the amygdala tunes hippocampal consolidation up or down: arousal at encoding strengthens the trace. The strengthening is selective. Flashbulb memories (Brown and Kulik, 1977) freeze vivid, confident recall of where you were for shocking news — though vivid is not the same as accurate. And arousal narrows: memory narrowing preserves central detail while peripheral detail suffers, with weapon focus as the flagship case — witnesses remember the gun, not the face — exactly as Easterbrook's 1959 cue-utilization account predicts.\r\n\r\n## Fear learning\r\n\r\nThe amygdala is also where threat associations form. In cued fear conditioning a signal such as a tone predicts shock: fast, amygdala-dependent, resistant to extinction. In contextual fear conditioning the place itself predicts shock, which needs the hippocampus plus the amygdala — the dissociation Phillips and LeDoux demonstrated in 1992. Learned fear then spreads through fear generalization to lookalike cues and sustains itself through avoidance learning: Mowrer's two factors, Pavlovian fear plus relief-reinforced escape. Extinction — repeated cue without shock — builds a competing safety trace rather than erasing the original.\r\n\r\n## Body and mood\r\n\r\nThe chemistry runs on two speeds. Adrenaline — epinephrine — is the fast alarm that triggers amygdala modulation; the HPA axis, hypothalamus to pituitary to adrenal, is the slow cortisol cascade behind it. Together they follow the Yerkes-Dodson law, the 1908 inverted-U: moderate arousal helps, extremes hurt. Finally, ambient state steers recall: mood congruence (Bower, 1981) means happy moods retrieve happy memories, and state-dependent memory generalizes the point — recall succeeds when internal state matches encoding.\r\n\r\n::: {.note .insight}\r\nEmotion is memory's gain control: arousal decides what sticks, fear learning writes threats fast, and chemistry plus mood set the volume. Nothing here is neutral — every trace carries the state it was encoded in.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
        "reasoning": "max"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "emotion-and-memory",
      "puzzleRevision": "fnv1a32:fd038317",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:flashbulb memory": {
          "x": 767.12,
          "y": 312.26,
          "pinned": false
        },
        "term:weapon focus": {
          "x": 900.2,
          "y": 341.07,
          "pinned": false
        },
        "term:valence": {
          "x": 863.29,
          "y": 239.74,
          "pinned": false
        },
        "term:amygdala modulation": {
          "x": 628.94,
          "y": 235.14,
          "pinned": false
        },
        "term:memory narrowing": {
          "x": 770.04,
          "y": 163.5,
          "pinned": false
        },
        "term:extinction": {
          "x": 317.71,
          "y": 194.85,
          "pinned": false
        },
        "term:avoidance learning": {
          "x": 285.33,
          "y": 327.14,
          "pinned": false
        },
        "term:cued fear conditioning": {
          "x": 298.38,
          "y": 47.32,
          "pinned": false
        },
        "term:contextual fear conditioning": {
          "x": 150.1,
          "y": 189.59,
          "pinned": false
        },
        "term:fear generalization": {
          "x": 447.2,
          "y": 143.41,
          "pinned": false
        },
        "term:adrenaline": {
          "x": 400.2,
          "y": 400.33,
          "pinned": false
        },
        "term:Yerkes-Dodson law": {
          "x": 532.67,
          "y": 388.09,
          "pinned": false
        },
        "term:HPA axis": {
          "x": 574.88,
          "y": 507.61,
          "pinned": false
        },
        "term:mood congruence": {
          "x": 454.66,
          "y": 514.79,
          "pinned": false
        },
        "term:state-dependent memory": {
          "x": 290.69,
          "y": 501.06,
          "pinned": false
        },
        "term:amygdala": {
          "x": 499.46,
          "y": 265.76,
          "pinned": false
        },
        "term:emotional arousal": {
          "x": 679.95,
          "y": 436.72,
          "pinned": false
        },
        "term:cortisol": {
          "x": 401.09,
          "y": 268.22,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3053,
        "score": 3052.995720827045
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-02T10:05:19.356Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "emotion-and-memory",
      "puzzleRevision": "fnv1a32:fd038317",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 705.08,
          "y": 255.73,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 442.54,
          "pinned": false
        },
        "cluster:2": {
          "x": 254.92,
          "y": 255.73,
          "pinned": false
        }
      },
      "bridges": {
        "term:amygdala": {
          "x": 519,
          "y": 275.6,
          "pinned": false
        },
        "term:emotional arousal": {
          "x": 469.28,
          "y": 229.86,
          "pinned": false
        },
        "term:cortisol": {
          "x": 293.92,
          "y": 422.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "flashbulb memory",
          "weapon focus",
          "valence",
          "amygdala modulation",
          "memory narrowing"
        ],
        "cluster:1": [
          "extinction",
          "avoidance learning",
          "cued fear conditioning",
          "contextual fear conditioning",
          "fear generalization"
        ],
        "cluster:2": [
          "adrenaline",
          "Yerkes-Dodson law",
          "HPA axis",
          "mood congruence",
          "state-dependent memory"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "weapon focus",
          "memory narrowing",
          "flashbulb memory",
          "amygdala modulation",
          "valence"
        ],
        "cluster:1": [
          "extinction",
          "fear generalization",
          "contextual fear conditioning",
          "cued fear conditioning",
          "avoidance learning"
        ],
        "cluster:2": [
          "adrenaline",
          "Yerkes-Dodson law",
          "state-dependent memory",
          "mood congruence",
          "HPA axis"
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
        "totalLength": 503.1253864598189
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-02T10:05:19.378Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "emotion-and-memory",
      "puzzleRevision": "fnv1a32:fd038317",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:flashbulb memory": {
          "x": 312.01,
          "y": 587.88
        },
        "term:weapon focus": {
          "x": 178.59,
          "y": 544.73
        },
        "term:valence": {
          "x": 137.19,
          "y": 440.8
        },
        "term:amygdala modulation": {
          "x": 419.52,
          "y": 317.58
        },
        "term:memory narrowing": {
          "x": 145.68,
          "y": 316.61
        },
        "term:extinction": {
          "x": 409.84,
          "y": 105.03
        },
        "term:avoidance learning": {
          "x": 522.33,
          "y": 22
        },
        "term:cued fear conditioning": {
          "x": 700.3,
          "y": 22
        },
        "term:contextual fear conditioning": {
          "x": 851.8,
          "y": 165.37
        },
        "term:fear generalization": {
          "x": 685.78,
          "y": 276.09
        },
        "term:adrenaline": {
          "x": 817.14,
          "y": 333.41
        },
        "term:Yerkes-Dodson law": {
          "x": 567.42,
          "y": 391.6
        },
        "term:HPA axis": {
          "x": 826.83,
          "y": 441.6
        },
        "term:mood congruence": {
          "x": 798.68,
          "y": 562.82
        },
        "term:state-dependent memory": {
          "x": 630.22,
          "y": 568.62
        },
        "term:amygdala": {
          "x": 474.73,
          "y": 192.18
        },
        "term:emotional arousal": {
          "x": 437.21,
          "y": 482.95
        },
        "term:cortisol": {
          "x": 549.48,
          "y": 262.16
        },
        "cluster:0": {
          "x": 276.25,
          "y": 423.17
        },
        "cluster:1": {
          "x": 600.54,
          "y": 149.33
        },
        "cluster:2": {
          "x": 709.52,
          "y": 427.07
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-02T10:05:19.398Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-02T10:10:45.006Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
