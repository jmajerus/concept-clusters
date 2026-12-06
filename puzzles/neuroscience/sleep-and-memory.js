// Generated from content/puzzles/sleep-and-memory.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sleep-and-memory",
  "title": "How sleep consolidates memory",
  "category": "neuroscience",
  "info": {
    "text": "Sleep is when the brain files the day: staged architecture runs replay machinery under clock-and-pressure regulation, and losing sleep breaks memory at encoding, consolidation, and retrieval.",
    "links": [
      {
        "href": "https://www.sleepfoundation.org/stages-of-sleep"
      }
    ],
    "citations": [
      {
        "title": "System consolidation of memory during sleep",
        "author": "Jan Born et al.",
        "year": "2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21541757/"
      },
      {
        "title": "Sleep and synaptic homeostasis: a hypothesis",
        "author": "Giulio Tononi and Chiara Cirelli",
        "year": "2003",
        "url": "https://psycnet.apa.org/record/2003-10890-005"
      },
      {
        "title": "Stages of Sleep: What Happens in a Normal Sleep Cycle?",
        "url": "https://www.sleepfoundation.org/stages-of-sleep"
      },
      {
        "title": "Sleep deprivation and memory: A neurobiological perspective",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12861214/"
      },
      {
        "title": "What Is Sleep? Stages, Cycles, and Why Your Body Needs It",
        "url": "https://www.betternightsleep.org/what-is-sleep/"
      }
    ]
  },
  "clusters": [
    {
      "id": "architecture",
      "name": "Sleep architecture",
      "color": "teal",
      "fact": "Sleep alternates between deepening non-REM stages and REM across roughly 90-minute cycles, from lights-out to waking.",
      "terms": [
        "non-REM sleep",
        "sleep cycle",
        "light sleep",
        "wakefulness"
      ],
      "seeds": [
        "non-REM sleep",
        "sleep cycle"
      ],
      "termInfo": {
        "light sleep": "N1 and N2: easy to wake from, with N2 marked by sleep spindles.",
        "non-REM sleep": "All sleep that isn't REM: three stages from drowsy N1 to deep slow-wave N3.",
        "sleep cycle": "One ~90-minute loop through NREM into REM; four to six per night.",
        "wakefulness": "The comparison state: pressure low after sleep, rising all day."
      },
      "info": {
        "text": "NREM deepens from light sleep to slow-wave sleep, then the brain flips into REM — cycling all night.",
        "links": [
          {
            "href": "https://www.sleepfoundation.org/stages-of-sleep"
          }
        ]
      }
    },
    {
      "id": "machinery",
      "name": "Consolidation machinery",
      "color": "blue",
      "fact": "During slow-wave sleep, slow oscillations orchestrate thalamic spindles and hippocampal ripples to replay and redistribute memories — while downscaling renormalizes synaptic strength.",
      "terms": [
        "sleep spindles",
        "slow oscillations",
        "sharp-wave ripples",
        "active systems consolidation",
        "synaptic downscaling"
      ],
      "seeds": [
        "sleep spindles",
        "slow oscillations"
      ],
      "termInfo": {
        "active systems consolidation": "Born's account: sleep actively redistributes memories from hippocampus to cortex.",
        "sharp-wave ripples": "Hippocampal bursts that accompany replayed firing patterns.",
        "sleep spindles": "Brief 10–15 Hz bursts from thalamus to cortex that gate memory transfer.",
        "slow oscillations": "Under-1-Hz neocortical rhythm whose up-phases drive replay events.",
        "synaptic downscaling": "Tononi and Cirelli's proposal: slow-wave activity renormalizes synapses potentiated during waking."
      },
      "info": {
        "text": "Slow oscillations group spindles and ripples into transfer events; downscaling keeps total synaptic strength in check.",
        "links": [
          {
            "href": "https://pubmed.ncbi.nlm.nih.gov/21541757/"
          }
        ]
      }
    },
    {
      "id": "loss",
      "name": "What sleep loss breaks",
      "color": "amber",
      "fact": "Lost sleep breaks vigilance first — microsleeps and attention lapses — then memory encoding itself, and recovery sleep repays the debt with extra deep and REM sleep.",
      "terms": [
        "sleep deprivation",
        "microsleeps",
        "attention lapses",
        "impaired encoding",
        "REM rebound",
        "recovery sleep"
      ],
      "seeds": [
        "sleep deprivation",
        "microsleeps"
      ],
      "termInfo": {
        "REM rebound": "Extra REM on recovery nights after deprivation.",
        "attention lapses": "Slower, unstable responding as vigilance fails.",
        "impaired encoding": "The tired hippocampus takes in less — new learning falters.",
        "microsleeps": "Seconds-long lapses into sleep that puncture deprived wakefulness.",
        "recovery sleep": "Catch-up sleep after deprivation, with pressure discharging across the night.",
        "sleep deprivation": "Missing sleep, acutely or chronically; hits attention before memory."
      },
      "info": {
        "text": "Vigilance fails first, then encoding; recovery sleep repays the debt.",
        "links": [
          {
            "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12861214/"
          }
        ]
      }
    },
    {
      "id": "regulation",
      "name": "Regulation: clock and pressure",
      "color": "magenta",
      "fact": "Two processes time sleep: the circadian clock in the suprachiasmatic nucleus sets the daily rhythm via melatonin, while adenosine-driven sleep pressure tracks time awake — with chronotype shifting individuals earlier or later.",
      "terms": [
        "circadian rhythm",
        "melatonin",
        "suprachiasmatic nucleus",
        "adenosine",
        "chronotype"
      ],
      "seeds": [
        "circadian rhythm",
        "melatonin"
      ],
      "termInfo": {
        "adenosine": "The pressure chemical: accumulates with time awake, clears during sleep.",
        "chronotype": "Your phase setting — lark or owl — shifting sleep earlier or later.",
        "circadian rhythm": "The ~24-hour internal cycle timing sleep, hormones, and alertness.",
        "melatonin": "The dusk signal: rises in the evening to open the sleep gate.",
        "suprachiasmatic nucleus": "The hypothalamic master clock, set by light."
      },
      "info": {
        "text": "Borbély's two processes: circadian clock plus homeostatic pressure.",
        "links": [
          {
            "href": "https://www.betternightsleep.org/what-is-sleep/"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "slow-wave sleep",
      "clusters": [
        0,
        1
      ],
      "fact": "Slow-wave sleep is both the deepest NREM stage and the window where replay, spindles, and ripples coordinate hippocampus-to-cortex transfer.",
      "info": "The stage where the machinery runs: depth and transfer in one.",
      "relationKind": "foundation"
    },
    {
      "term": "REM sleep",
      "clusters": [
        0,
        1
      ],
      "fact": "REM sleep follows slow-wave redistribution with high-cholinergic cortical plasticity — the complementary consolidation shift.",
      "info": "The second shift: plasticity after redistribution.",
      "relationKind": "continuity"
    },
    {
      "term": "memory replay",
      "clusters": [
        1,
        2
      ],
      "fact": "Replay is both the consolidation mechanism and a casualty of sleep loss: deprivation weakens sharp-wave ripples and destabilizes reactivation.",
      "info": "The mechanism deprivation degrades: fewer ripples, destabilized reactivation.",
      "relationKind": "contrast",
      "idealTerms": [
        "sharp-wave ripples",
        "sleep deprivation"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "term": "sleep pressure",
      "clusters": [
        2,
        3
      ],
      "fact": "Sleep pressure is both what deprivation raises and the homeostatic regulator that recovery sleep discharges.",
      "info": "Process S: the gauge deprivation fills and sleep empties.",
      "relationKind": "dynamic",
      "idealTerms": [
        "sleep deprivation",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "states-not-machinery",
      "prompt": "Which nodes name a state the brain sleeps — or wakes — in?",
      "explanation": "Non-REM, light, slow-wave, and REM sleep are all states the brain sleeps in, and wakefulness is the state it returns to. The sleep cycle is the loop, not a state; replay and pressure are a process and a gauge, not states.",
      "targets": [
        "non-REM sleep",
        "light sleep",
        "slow-wave sleep",
        "REM sleep",
        "wakefulness"
      ]
    },
    {
      "id": "rhythms-of-replay",
      "prompt": "Which rhythms carry replayed memories?",
      "explanation": "Slow oscillations group the transfer, spindles gate it, ripples accompany reactivation, and replay is the reactivation itself. Active systems consolidation is the framework, not a rhythm; downscaling renormalizes rather than transfers; slow-wave sleep is the stage where rhythms run.",
      "targets": [
        "slow oscillations",
        "sleep spindles",
        "sharp-wave ripples",
        "memory replay"
      ]
    },
    {
      "id": "what-accumulates",
      "prompt": "Which nodes grow or accumulate the longer you stay awake?",
      "explanation": "Adenosine and sleep pressure accumulate with time awake, and lapses and microsleeps multiply. Sleep deprivation is the condition, not the accumulator; encoding fails as a consequence; rebound and recovery come after. The clock terms oscillate rather than accumulate.",
      "targets": [
        "sleep pressure",
        "adenosine",
        "attention lapses",
        "microsleeps"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-memories-last-and-fail",
        "reason": "Start with consolidation and forgetting: the mechanisms this board's sleep machinery extends."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Sleep is not a pause in memory work — it is a shift change. The brain that encodes experiences while awake spends the night stabilizing them: replaying firing patterns, redistributing them from hippocampus to cortex, and renormalizing the synapses they traveled. To see how, it helps to know the stages the night cycles through, the rhythms that do the consolidating, the regulators that time sleep, and the failures that follow lost sleep.\r\n\r\n## The nightly architecture\r\n\r\nHuman sleep alternates between two kinds: non-REM sleep, which deepens from drowsy light sleep into slow-wave sleep, the hard-to-wake deep stage; and REM sleep, named for the rapid eye movements beneath closed lids. A sleep cycle runs from light sleep down through slow-wave sleep and back up into REM in roughly ninety minutes, repeating four to six times a night, with REM periods lengthening as the night goes on. Wakefulness is the comparison state that frames the whole cycle: sleep pressure is lowest on waking and climbs all day.\r\n\r\n## The consolidation machinery\r\n\r\nSlow-wave sleep hosts the main event. Under-1-Hz slow oscillations sweep the neocortex, and their up-phases group faster rhythms into transfer events: sleep spindles, brief bursts traveling from thalamus to cortex, and sharp-wave ripples, hippocampal bursts that accompany memory replay — the reactivation of waking firing patterns. Jan Born's active systems consolidation account holds that this coordinated replay redistributes fresh memories from hippocampus to cortex for long-term storage. REM sleep then runs a complementary shift, with high cholinergic activity favoring synaptic consolidation in cortex. A second proposal runs alongside the first: Giulio Tononi and Chiara Cirelli's synaptic homeostasis hypothesis argues that waking potentiates synapses brain-wide, and slow-wave activity downscales them — synaptic downscaling — keeping total strength in check.\r\n\r\n## Clock and pressure\r\n\r\nTwo processes decide when all of this happens. The circadian rhythm, a roughly 24-hour cycle generated by the suprachiasmatic nucleus — the hypothalamic master clock, set by light — opens the sleep gate each evening, with melatonin as its dusk signal. Against it runs sleep pressure, the homeostatic drive that accumulates with time awake: adenosine builds while you stay awake and clears during sleep. This is Alexander Borbély's two-process model. Chronotype — lark or owl — shifts an individual's phase earlier or later within it.\r\n\r\n## What sleep loss breaks\r\n\r\nMiss sleep and vigilance fails first: microsleeps puncture waking, attention lapses, reaction slows. Memory follows: the tired hippocampus encodes less, so impaired encoding joins the toll, and the deprived night skips the consolidation the machinery above would have run — replay itself degrades. Recovery sleep discharges the accumulated pressure, with REM rebound — extra REM — following deprivation.\r\n\r\n::: {.note .insight}\r\nSleep does not rest the memory system; it runs its second shift. Stages provide the workspace, rhythms do the transfer, clock and pressure schedule the work, and every part of it degrades when sleep is cut short.\r\n:::"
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
      "puzzleId": "sleep-and-memory",
      "puzzleRevision": "fnv1a32:561a9305",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:non-REM sleep": {
          "x": 191.93,
          "y": 454.65,
          "pinned": false
        },
        "term:sleep cycle": {
          "x": 139.86,
          "y": 566.74,
          "pinned": false
        },
        "term:light sleep": {
          "x": 309.45,
          "y": 492.92,
          "pinned": false
        },
        "term:wakefulness": {
          "x": 69.64,
          "y": 436.76,
          "pinned": false
        },
        "term:sleep spindles": {
          "x": 316.1,
          "y": 252.69,
          "pinned": false
        },
        "term:slow oscillations": {
          "x": 356.56,
          "y": 112.75,
          "pinned": false
        },
        "term:sharp-wave ripples": {
          "x": 392.02,
          "y": 380.66,
          "pinned": false
        },
        "term:active systems consolidation": {
          "x": 169.95,
          "y": 147.13,
          "pinned": false
        },
        "term:synaptic downscaling": {
          "x": 469.81,
          "y": 232.1,
          "pinned": false
        },
        "term:sleep deprivation": {
          "x": 641.46,
          "y": 465.4,
          "pinned": false
        },
        "term:microsleeps": {
          "x": 676.28,
          "y": 597,
          "pinned": false
        },
        "term:attention lapses": {
          "x": 759.5,
          "y": 369.72,
          "pinned": false
        },
        "term:impaired encoding": {
          "x": 787.86,
          "y": 518.99,
          "pinned": false
        },
        "term:REM rebound": {
          "x": 487.98,
          "y": 481.71,
          "pinned": false
        },
        "term:recovery sleep": {
          "x": 549.63,
          "y": 592.45,
          "pinned": false
        },
        "term:circadian rhythm": {
          "x": 608.46,
          "y": 149.46,
          "pinned": false
        },
        "term:melatonin": {
          "x": 699.09,
          "y": 60.85,
          "pinned": false
        },
        "term:suprachiasmatic nucleus": {
          "x": 774.65,
          "y": 189.03,
          "pinned": false
        },
        "term:adenosine": {
          "x": 601.51,
          "y": 23,
          "pinned": false
        },
        "term:chronotype": {
          "x": 504.96,
          "y": 70.97,
          "pinned": false
        },
        "term:slow-wave sleep": {
          "x": 141.1,
          "y": 328.29,
          "pinned": false
        },
        "term:REM sleep": {
          "x": 260.66,
          "y": 359.62,
          "pinned": false
        },
        "term:memory replay": {
          "x": 537.14,
          "y": 368.32,
          "pinned": false
        },
        "term:sleep pressure": {
          "x": 642.98,
          "y": 287.7,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4014.87,
        "score": 4014.8720046414287
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T06:56:30.651Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sleep-and-memory",
      "puzzleRevision": "fnv1a32:561a9305",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 133.38,
          "y": 380.98,
          "pinned": false
        },
        "cluster:1": {
          "x": 336.42,
          "y": 165.95,
          "pinned": false
        },
        "cluster:2": {
          "x": 623.58,
          "y": 470.05,
          "pinned": false
        },
        "cluster:3": {
          "x": 826.62,
          "y": 255.02,
          "pinned": false
        }
      },
      "bridges": {
        "term:slow-wave sleep": {
          "x": 138.82,
          "y": 233.67,
          "pinned": false
        },
        "term:REM sleep": {
          "x": 290.06,
          "y": 328.62,
          "pinned": false
        },
        "term:memory replay": {
          "x": 480,
          "y": 318,
          "pinned": false
        },
        "term:sleep pressure": {
          "x": 850.75,
          "y": 414.58,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "non-REM sleep",
          "sleep cycle",
          "light sleep",
          "wakefulness"
        ],
        "cluster:1": [
          "sleep spindles",
          "slow oscillations",
          "sharp-wave ripples",
          "active systems consolidation",
          "synaptic downscaling"
        ],
        "cluster:2": [
          "sleep deprivation",
          "microsleeps",
          "attention lapses",
          "impaired encoding",
          "REM rebound",
          "recovery sleep"
        ],
        "cluster:3": [
          "circadian rhythm",
          "melatonin",
          "suprachiasmatic nucleus",
          "adenosine",
          "chronotype"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "sleep cycle",
          "non-REM sleep",
          "wakefulness",
          "light sleep"
        ],
        "cluster:1": [
          "slow oscillations",
          "synaptic downscaling",
          "active systems consolidation",
          "sharp-wave ripples",
          "sleep spindles"
        ],
        "cluster:2": [
          "microsleeps",
          "attention lapses",
          "impaired encoding",
          "sleep deprivation",
          "recovery sleep",
          "REM rebound"
        ],
        "cluster:3": [
          "adenosine",
          "chronotype",
          "suprachiasmatic nucleus",
          "circadian rhythm",
          "melatonin"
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
        "totalLength": 739.621109054474
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T06:56:30.671Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sleep-and-memory",
      "puzzleRevision": "fnv1a32:561a9305",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:non-REM sleep": {
          "x": 312.55,
          "y": 153.48
        },
        "term:sleep cycle": {
          "x": 416.9,
          "y": 216.12
        },
        "term:light sleep": {
          "x": 591.21,
          "y": 37
        },
        "term:wakefulness": {
          "x": 321.73,
          "y": 37
        },
        "term:sleep spindles": {
          "x": 691.33,
          "y": 354.18
        },
        "term:slow oscillations": {
          "x": 595.81,
          "y": 218.09
        },
        "term:sharp-wave ripples": {
          "x": 908.3,
          "y": 505.25
        },
        "term:active systems consolidation": {
          "x": 876.64,
          "y": 126.49
        },
        "term:synaptic downscaling": {
          "x": 902,
          "y": 332.22
        },
        "term:sleep deprivation": {
          "x": 712.11,
          "y": 567.66
        },
        "term:microsleeps": {
          "x": 406.11,
          "y": 398.62
        },
        "term:attention lapses": {
          "x": 342.46,
          "y": 481.44
        },
        "term:impaired encoding": {
          "x": 413.6,
          "y": 613
        },
        "term:REM rebound": {
          "x": 274.9,
          "y": 606.09
        },
        "term:recovery sleep": {
          "x": 574.79,
          "y": 613
        },
        "term:circadian rhythm": {
          "x": 95.4,
          "y": 491.78
        },
        "term:melatonin": {
          "x": 223.67,
          "y": 503.25
        },
        "term:suprachiasmatic nucleus": {
          "x": 152.11,
          "y": 113.9
        },
        "term:adenosine": {
          "x": 73.35,
          "y": 365.68
        },
        "term:chronotype": {
          "x": 76.5,
          "y": 247.12
        },
        "term:slow-wave sleep": {
          "x": 678.96,
          "y": 120.57
        },
        "term:REM sleep": {
          "x": 744.8,
          "y": 37
        },
        "term:memory replay": {
          "x": 663.69,
          "y": 431.68
        },
        "term:sleep pressure": {
          "x": 474.85,
          "y": 345.46
        },
        "cluster:0": {
          "x": 467.07,
          "y": 108.67
        },
        "cluster:1": {
          "x": 759.42,
          "y": 283.03
        },
        "cluster:2": {
          "x": 511.08,
          "y": 484.88
        },
        "cluster:3": {
          "x": 230.88,
          "y": 323.75
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T10:09:17.778Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-02T10:08:14.600Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
