// Generated from content/puzzles/shaping-the-response.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "shaping-the-response",
  "title": "Shaping the Response — How Feedback Tames a System",
  "category": "engineering",
  "subcategories": {
    "engineering": "control-systems"
  },
  "info": {
    "text": "Closing a feedback loop is only the start: the controller's three terms shape how the response reaches its target, the step-response specifications grade how well it arrived, and the stability margins measure how far the design sits from the edge where correction turns into amplification.",
    "links": [
      {
        "href": "wiki:Control theory"
      },
      {
        "href": "wiki:PID controller"
      }
    ]
  },
  "clusters": [
    {
      "id": "feedback-sign",
      "name": "Feedback versus open loop",
      "color": "teal",
      "fact": "Control that never looks at the output cannot reject what it cannot see, and when the output is returned, its sign decides whether the loop corrects the error or reinforces it.",
      "terms": [
        "open-loop control",
        "feedforward",
        "negative feedback",
        "positive feedback"
      ],
      "seeds": [
        "open-loop control",
        "negative feedback"
      ],
      "termInfo": {
        "open-loop control": "Control action independent of the process output — a timer-run boiler heats for a fixed time no matter what the building's temperature actually does.",
        "feedforward": "Open-loop correction that measures the disturbance instead of the result: it compensates a known push before the output drifts, but never checks what actually happened.",
        "negative feedback": "Returning the measurement so it opposes the error: the loop acts to shrink the difference between setpoint and output — the arrangement behind disturbance rejection and robust performance.",
        "positive feedback": "Returning the measurement so it reinforces the deviation: each pass adds to the wobble, which is why it belongs in oscillators and regenerative amplifiers rather than regulators."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Control theory"
          }
        ]
      }
    },
    {
      "id": "three-term-controller",
      "name": "The three-term controller",
      "color": "blue",
      "fact": "The controller computes its output by weighting the present error, the error accumulated over time, and the error's predicted trend — and the term that accumulates can keep accumulating after the actuator has already done all it can.",
      "terms": [
        "proportional control",
        "integral control",
        "derivative control",
        "integral windup"
      ],
      "seeds": [
        "proportional control",
        "integral control"
      ],
      "termInfo": {
        "proportional control": "The term that acts on the present error, pushing proportionally harder the further the process is from target; alone it always settles with a persistent offset, because producing output requires an error to exist.",
        "integral control": "The term that acts on the error accumulated over time: even a small steady error keeps adding up until the output moves — which is what eliminates the residual offset proportional control leaves.",
        "derivative control": "The anticipatory term: it acts on the error's rate of change, braking a fast approach and damping oscillation. It cannot drive error to zero by itself and amplifies measurement noise.",
        "integral windup": "The integral's characteristic failure: while a large setpoint move or actuator saturation blocks correction, the accumulated error keeps growing and must be unwound later as a large overshoot; mitigated by clamping the integral."
      },
      "info": {
        "links": [
          {
            "href": "wiki:PID controller"
          }
        ]
      }
    },
    {
      "id": "step-response-specs",
      "name": "Judging the response",
      "color": "amber",
      "fact": "A step change in the setpoint turns the controller's work into something measurable: how quickly the output rises, how far it passes the target, how long until it stays within bounds, and what residual gap is left when it does.",
      "terms": [
        "overshoot",
        "steady-state error",
        "rise time",
        "settling time"
      ],
      "seeds": [
        "overshoot",
        "steady-state error"
      ],
      "termInfo": {
        "overshoot": "How far the response passes the target on its first approach before coming back — the peak of the initial wobble.",
        "steady-state error": "The residual gap between target and actual value after the response has stopped moving — the error the controller leaves behind when it is done.",
        "rise time": "How long the output takes to reach the target after a setpoint change — the speed half of the speed-versus-smoothness trade.",
        "settling time": "How long until the response stays within a band around the target — the wait for the wobble to die out."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Control theory"
          }
        ]
      }
    },
    {
      "id": "stability-margin",
      "name": "The stability boundary",
      "color": "magenta",
      "fact": "Feedback has a boundary: when the corrected oscillation decays the loop is asymptotically stable, when it neither grows nor decays the loop is marginally stable, and gain and phase margins measure how much more amplification or delay the loop could survive before crossing that line.",
      "terms": [
        "marginal stability",
        "gain margin",
        "asymptotic stability",
        "phase margin"
      ],
      "seeds": [
        "marginal stability",
        "gain margin"
      ],
      "termInfo": {
        "marginal stability": "The boundary state: oscillation that neither decays nor grows, ringing at constant amplitude — the sound of a loop with nothing to spare.",
        "gain margin": "How much extra amplification the loop could tolerate before the corrected oscillation stops decaying — one measure of distance from instability.",
        "asymptotic stability": "The healthy regime: deviations from the target decay away and the output converges, with no permanent oscillation.",
        "phase margin": "How much extra phase lag — delay — the loop could tolerate before the feedback arrives late enough to reinforce the error it meant to correct; the other measure of distance from instability."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Control theory"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "error-driven-correction",
      "term": "error",
      "clusters": [
        0,
        1
      ],
      "fact": "The three terms all act on one signal — the difference between what was asked for and what was measured. That signal exists only because negative feedback returns the measurement for comparison; an open-loop or pure feedforward controller computes from a plan or a model instead, never from the mistake itself.",
      "info": {
        "text": "The difference between the setpoint and the measured process variable — the quantity a feedback controller works to eliminate.",
        "links": [
          {
            "href": "wiki:PID controller"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "negative feedback",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "tuning-shapes-response",
      "term": "tuning",
      "clusters": [
        1,
        2
      ],
      "fact": "Each gain writes its signature on the step response: raising the proportional gain shortens rise time but invites overshoot, raising the integral gain eliminates the steady-state error but lengthens settling, and raising the derivative gain damps the overshoot the other two create.",
      "info": {
        "text": "Choosing the proportional, integral, and derivative gains to balance speed, overshoot, settling, and residual error.",
        "links": [
          {
            "href": "wiki:PID controller"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "margin-trade",
      "term": "stability margin",
      "clusters": [
        2,
        3
      ],
      "fact": "The specs and the margins grade the same oscillation from two sides: the aggressive tuning that shortens rise time and shrinks steady-state error also spends gain and phase margin, and when the margins run out the overshoot stops decaying and starts growing.",
      "info": {
        "text": "How much additional gain or phase lag a loop can tolerate before feedback turns a decaying oscillation into a growing one.",
        "links": [
          {
            "href": "wiki:Phase margin"
          }
        ]
      },
      "relationKind": "evaluation"
    },
    {
      "id": "feedback-sign-decides",
      "term": "feedback sign",
      "clusters": [
        0,
        3
      ],
      "fact": "The stability concepts are the statement of which regime the loop is in: negative feedback subtracts the returned signal, so oscillation loses energy and decays toward asymptotic stability, while positive feedback adds it back in phase, so the same wobble grows without bound.",
      "info": {
        "text": "Whether the loop adds the returned measurement in opposition to the error or in agreement with it — the choice that separates self-correction from self-reinforcement.",
        "links": [
          {
            "href": "wiki:Negative feedback"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "blind-actuators",
      "prompt": "Which two kinds of control action never check the output they are trying to steer?",
      "explanation": "Both act without a return path from the output. Negative and positive feedback are defined by returning the measurement, so neither can answer: the question is exactly what they do and these two do not.",
      "targets": [
        "open-loop control",
        "feedforward"
      ],
      "reasons": {
        "open-loop control": "It runs a fixed schedule — a timer, a pre-set valve — with no measurement of the result at all.",
        "feedforward": "It measures the disturbance and compensates in advance, but still never looks at what the output actually did."
      }
    },
    {
      "id": "time-orientation",
      "prompt": "Which two of the controller's three terms act on the error's past and its predicted future rather than its present size?",
      "explanation": "Proportional control is the present-size term, so it cannot answer; integral windup is a failure mode of accumulation, not a control term.",
      "targets": [
        "integral control",
        "derivative control"
      ],
      "reasons": {
        "integral control": "It sums the error accumulated over time, so even a small steady error keeps adding up until the output moves.",
        "derivative control": "It acts on the error's rate of change, anticipating where the error is heading rather than where it is."
      }
    },
    {
      "id": "arrival",
      "prompt": "Which two specifications grade the arrival itself — how quickly the output reaches the target, and how far the first push carries past it?",
      "explanation": "Settling time grades when the wobble around the target stops, and steady-state error grades the final gap — both describe the end of the response, not its arrival.",
      "targets": [
        "rise time",
        "overshoot"
      ],
      "reasons": {
        "rise time": "It measures how long the output takes to reach the target after the setpoint changes.",
        "overshoot": "It measures how far the response passes the target on its first approach before coming back."
      }
    },
    {
      "id": "budgets",
      "prompt": "Which two margins measure how much more amplification and how much more delay the loop could survive before correcting turns into reinforcing?",
      "explanation": "Asymptotic and marginal stability name the states a loop is in; these margins quantify the distance to the boundary between them.",
      "targets": [
        "gain margin",
        "phase margin"
      ],
      "reasons": {
        "gain margin": "It is the extra amplification the loop could tolerate before the returned oscillation stops decaying.",
        "phase margin": "It is the extra phase lag the loop could tolerate before the feedback arrives late enough to add energy where it meant to remove it."
      }
    },
    {
      "id": "error-descendants",
      "prompt": "Which of these are defined entirely by the error between the setpoint and the measured output — the signal that exists only once feedback closes the loop?",
      "explanation": "Every one of these is a way of using — or misusing — the comparison between desired and measured. Open-loop control and feedforward never compute an error, the specifications and margins grade the response rather than define it, and positive versus negative feedback decide whether the error shrinks or grows — none is defined by the error itself.",
      "targets": [
        "error",
        "proportional control",
        "integral control",
        "derivative control",
        "integral windup"
      ],
      "reasons": {
        "error": "It is that difference, computed by comparing the returned measurement with the setpoint.",
        "proportional control": "Its output is directly proportional to the error's present size.",
        "integral control": "Its output is the error accumulated over time.",
        "derivative control": "Its output follows the error's rate of change.",
        "integral windup": "It is the error's accumulation continuing while the actuator cannot respond — a pathology of the error signal itself."
      }
    },
    {
      "id": "runaway",
      "prompt": "Which two terms describe the same bad outcome from two sides — the feedback arrangement that feeds an oscillation instead of damping it, and the stability state where the ringing never dies away?",
      "explanation": "Negative feedback damps and asymptotic stability is that decay working; open-loop control and feedforward never return a signal at all, and the margins measure how far the design sits from this outcome rather than the outcome itself.",
      "targets": [
        "positive feedback",
        "marginal stability"
      ],
      "reasons": {
        "marginal stability": "It names the boundary state where the oscillation neither decays nor grows — the ringing that never dies.",
        "positive feedback": "It returns the measurement in phase with the deviation, so each pass of the wobble adds energy instead of removing it."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "closing-the-loop",
        "reason": "The anatomy lesson: how sensors, controllers, and actuators form a loop, and the dead time, noise, and saturation real loops fight. This board extends it into what the controller computes from the error and how the response is judged.",
        "via": [
          "tuning"
        ]
      },
      {
        "id": "materials-and-failure",
        "reason": "The materials companion: feedback governs how a system behaves, and the material choice decides what the parts it is built from can survive — together, how engineered systems are made dependable."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Feedback Steers",
    "summary": "Why returning the measurement changes everything, what the controller's three terms compute, and how engineers judge the response they produce.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "What does it take for a machine to hold a condition steady — a car holding speed up a hill, a thermostat holding temperature through a cold snap? Engineering's answer is feedback: measure the thing you care about, compare it with the value you want, and act on the difference. That return path divides all control into two families. Open-loop control never looks at the result — a toaster runs on its timer whether the bread came out thick or thin. Feedforward is its more thoughtful cousin: it measures the disturbance coming in and compensates in advance, but it still never checks what actually happened.\r\n\r\n## Why the sign of feedback matters\r\n\r\nReturn the measurement in opposition and you have negative feedback: the correction always pushes the output back toward the target, so disturbances die out and the loop tolerates imperfect knowledge of the process. Return it in agreement and you have positive feedback: each pass adds to the deviation, which is why that arrangement belongs in oscillators and regenerative amplifiers, not regulators.\r\n\r\n## The three-term controller\r\n\r\nInside almost every industrial controller, the correction is a sum of three parts acting on the same error — the gap between the setpoint and the measured output. Proportional control reacts to the error's present size: the further off you are, the harder you push. Integral control reacts to the error's accumulated past: even a small steady error keeps adding up until the output moves, which is exactly what eliminates the offset that proportional action alone always leaves. Derivative control reacts to the error's predicted future: by watching how fast the error is changing, it brakes a fast approach and damps oscillation. The integral has a characteristic failure: while the actuator is pinned at its limit, the accumulated error keeps growing — integral windup — and must be paid back later as a large overshoot.\r\n\r\n## Judging the response\r\n\r\nEngineers judge a loop by commanding a sudden step in the setpoint and watching what happens. Rise time is how quickly the output arrives. Overshoot is how far it passes the target on the first push. Settling time is how long until the wobble around the target stays inside a band. Steady-state error is the gap that remains when everything has stopped moving. These grade a genuine trade: the aggressive tuning that shortens rise time is the same tuning that inflates overshoot.\r\n\r\n## The edge of the map\r\n\r\nOne judgment stands above the rest. In an asymptotically stable loop the wobble decays and the output converges; in a marginally stable one it rings at constant amplitude, neither dying nor growing. Gain margin and phase margin quantify how far a design sits from that line — how much extra amplification, or extra delay, the loop could absorb before the correction arrives late enough to reinforce the very error it was meant to remove. Tuning is the art of spending that distance on performance, and never running out."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "shaping-the-response",
      "puzzleRevision": "fnv1a32:852fbc62",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:open-loop control": {
          "x": 696.32,
          "y": 33.83,
          "pinned": true
        },
        "term:feedforward": {
          "x": 859.25,
          "y": 31.02,
          "pinned": true
        },
        "term:negative feedback": {
          "x": 641.44,
          "y": 161.14,
          "pinned": true
        },
        "term:positive feedback": {
          "x": 805.48,
          "y": 157.88,
          "pinned": false
        },
        "term:proportional control": {
          "x": 530.94,
          "y": 366.79,
          "pinned": true
        },
        "term:integral control": {
          "x": 685.27,
          "y": 472.59,
          "pinned": true
        },
        "term:derivative control": {
          "x": 693.36,
          "y": 358.36,
          "pinned": false
        },
        "term:integral windup": {
          "x": 519.3,
          "y": 493.95,
          "pinned": true
        },
        "term:overshoot": {
          "x": 300.73,
          "y": 495.45,
          "pinned": true
        },
        "term:steady-state error": {
          "x": 203.3,
          "y": 399.92,
          "pinned": true
        },
        "term:rise time": {
          "x": 346.55,
          "y": 573.95,
          "pinned": true
        },
        "term:settling time": {
          "x": 179.65,
          "y": 544.49,
          "pinned": true
        },
        "term:marginal stability": {
          "x": 402.63,
          "y": 174.73,
          "pinned": true
        },
        "term:gain margin": {
          "x": 306.3,
          "y": 79.25,
          "pinned": true
        },
        "term:asymptotic stability": {
          "x": 215.43,
          "y": 203.37,
          "pinned": true
        },
        "term:phase margin": {
          "x": 451.83,
          "y": 32.8,
          "pinned": false
        },
        "term:error": {
          "x": 641.88,
          "y": 257.78,
          "pinned": true
        },
        "term:tuning": {
          "x": 410.69,
          "y": 427.72,
          "pinned": false
        },
        "term:stability margin": {
          "x": 349.54,
          "y": 316.13,
          "pinned": true
        },
        "term:feedback sign": {
          "x": 550.71,
          "y": 96.46,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3554.33,
        "score": 3554.3322060151936
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-27T02:59:47.680Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "shaping-the-response",
      "puzzleRevision": "fnv1a32:852fbc62",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 817.43,
          "y": 359.09,
          "pinned": true
        },
        "cluster:1": {
          "x": 480,
          "y": 463.72,
          "pinned": false
        },
        "cluster:2": {
          "x": 120.52,
          "y": 316,
          "pinned": true
        },
        "cluster:3": {
          "x": 488.02,
          "y": 159.25,
          "pinned": true
        }
      },
      "bridges": {
        "term:error": {
          "x": 609.82,
          "y": 295.48,
          "pinned": true
        },
        "term:tuning": {
          "x": 334.83,
          "y": 304.68,
          "pinned": true
        },
        "term:stability margin": {
          "x": 263.47,
          "y": 156.86,
          "pinned": true
        },
        "term:feedback sign": {
          "x": 759.4,
          "y": 154.99,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "open-loop control",
          "feedforward",
          "negative feedback",
          "positive feedback"
        ],
        "cluster:1": [
          "proportional control",
          "integral control",
          "derivative control",
          "integral windup"
        ],
        "cluster:2": [
          "overshoot",
          "steady-state error",
          "rise time",
          "settling time"
        ],
        "cluster:3": [
          "marginal stability",
          "gain margin",
          "asymptotic stability",
          "phase margin"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "negative feedback",
          "positive feedback",
          "open-loop control",
          "feedforward"
        ],
        "cluster:1": [
          "integral control",
          "proportional control",
          "derivative control",
          "integral windup"
        ],
        "cluster:2": [
          "overshoot",
          "steady-state error",
          "settling time",
          "rise time"
        ],
        "cluster:3": [
          "phase margin",
          "asymptotic stability",
          "marginal stability",
          "gain margin"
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
        "totalLength": 922.6806173533706
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-27T03:01:30.726Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "shaping-the-response",
      "puzzleRevision": "fnv1a32:852fbc62",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:open-loop control": {
          "x": 709.03,
          "y": 594.21
        },
        "term:feedforward": {
          "x": 569.54,
          "y": 598
        },
        "term:negative feedback": {
          "x": 423.28,
          "y": 300.93
        },
        "term:positive feedback": {
          "x": 316.99,
          "y": 598
        },
        "term:proportional control": {
          "x": 165.14,
          "y": 528.27
        },
        "term:integral control": {
          "x": 70.4,
          "y": 393.6
        },
        "term:derivative control": {
          "x": 76.7,
          "y": 234.86
        },
        "term:integral windup": {
          "x": 219.36,
          "y": 173.61
        },
        "term:overshoot": {
          "x": 92.01,
          "y": 98.84
        },
        "term:steady-state error": {
          "x": 203.36,
          "y": 22
        },
        "term:rise time": {
          "x": 339.91,
          "y": 22
        },
        "term:settling time": {
          "x": 533.21,
          "y": 22
        },
        "term:marginal stability": {
          "x": 771.05,
          "y": 127.5
        },
        "term:gain margin": {
          "x": 861.65,
          "y": 238.7
        },
        "term:asymptotic stability": {
          "x": 877,
          "y": 387.7
        },
        "term:phase margin": {
          "x": 739.89,
          "y": 454.47
        },
        "term:error": {
          "x": 310.97,
          "y": 480.45
        },
        "term:tuning": {
          "x": 326.42,
          "y": 224.25
        },
        "term:stability margin": {
          "x": 573.64,
          "y": 203.09
        },
        "term:feedback sign": {
          "x": 562.61,
          "y": 346
        },
        "cluster:0": {
          "x": 457.06,
          "y": 481.33
        },
        "cluster:1": {
          "x": 245.34,
          "y": 349.81
        },
        "cluster:2": {
          "x": 424.22,
          "y": 132.85
        },
        "cluster:3": {
          "x": 717.19,
          "y": 297.11
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-20T06:04:11.632Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-10-27T02:56:20.604Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
