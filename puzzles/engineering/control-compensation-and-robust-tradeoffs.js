// Generated from content/puzzles/control-compensation-and-robust-tradeoffs.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "control-compensation-and-robust-tradeoffs",
  "title": "Shaping Loops Under Limits — Compensation, Sensitivity Tradeoffs, and Robust Stability",
  "category": "engineering",
  "subcategories": {
    "engineering": "control-systems"
  },
  "info": {
    "text": "How engineers actively reshape unstable open-loop frequency responses with compensation networks and navigate the fundamental S + T = 1 sensitivity, H2 energy, and H-infinity model-uncertainty limits of closed-loop feedback design.",
    "citations": [
      {
        "title": "Fundamentals of Electronics: Book 3: Active Filters and Amplifier Frequency Response",
        "author": "Thomas F. Schubert Jr. and Ernest Kim",
        "publisher": "Morgan & Claypool Publishers",
        "year": "2016",
        "pages": "Ch. 11 §11.5, pp. 883–898"
      },
      {
        "title": "Control Theory Tutorial",
        "author": "Steven A. Frank",
        "publisher": "Springer International Publishing",
        "year": "2018",
        "pages": "Ch. 3.4, Ch. 5–8"
      }
    ]
  },
  "clusters": [
    {
      "id": "loop-compensation",
      "name": "Loop Compensation and Bandwidth Shaping",
      "color": "teal",
      "fact": "When a multi-pole feedback loop lacks sufficient gain or phase margin, inserting poles and zeros in the signal path reshapes open-loop roll-off, trading closed-loop bandwidth and midband gain against stability.",
      "terms": [
        "compensation network",
        "dominant-pole compensation",
        "lag-lead compensation",
        "lead compensation",
        "pole-zero cancellation"
      ],
      "seeds": [
        "compensation network",
        "dominant-pole compensation"
      ],
      "termInfo": {
        "compensation network": {
          "text": "A passive or active pole-zero filter placed inside the forward-feedback signal path to reshape open-loop magnitude and phase roll-off so gain and phase margins stay safely positive.",
          "links": [
            {
              "href": "wiki:Frequency compensation"
            }
          ]
        },
        "dominant-pole compensation": {
          "text": "Lag compensation that adds one low-frequency real pole, rolling loop gain down at −20 dB/decade to 0 dB before higher plant poles add phase lag—reliable, but at a steep cost in closed-loop bandwidth.",
          "links": [
            {
              "href": "wiki:Frequency compensation"
            }
          ]
        },
        "lag-lead compensation": {
          "text": "A pole-zero compensator whose pole rolls off gain early while its zero cancels the plant's lowest high-frequency pole, securing stability with much wider bandwidth and no midband gain penalty.",
          "links": [
            {
              "href": "wiki:Lead–lag compensator"
            }
          ]
        },
        "lead compensation": {
          "text": "An equalizer placing a zero below a high-frequency pole to add phase lead near crossover and cancel the second plant pole, maximizing closed-loop bandwidth at the cost of midband gain attenuation.",
          "links": [
            {
              "href": "wiki:Lead–lag compensator"
            }
          ]
        },
        "pole-zero cancellation": {
          "text": "Placing a compensator zero directly on top of an open-loop plant pole frequency so the two factors cancel out, extending the loop's −20 dB/decade roll-off and widening usable bandwidth.",
          "links": [
            {
              "href": "wiki:Pole–zero plot"
            }
          ]
        }
      },
      "info": {
        "text": "When reducing midband gain is unacceptable, engineers insert pole-zero compensation networks inside the feedback path to secure positive gain and phase margins while trading off closed-loop bandwidth and attenuation.",
        "links": [
          {
            "href": "wiki:Frequency compensation"
          }
        ]
      }
    },
    {
      "id": "sensitivity-and-norms",
      "name": "Sensitivity Tradeoffs and Optimal Performance",
      "color": "blue",
      "fact": "Because sensitivity S and complementary sensitivity T satisfy S + T = 1 at every frequency, optimal regulation and tracking must weight frequency bands and balance squared error against control energy under an H2 norm.",
      "terms": [
        "sensitivity function",
        "complementary sensitivity",
        "frequency weighting",
        "quadratic cost function",
        "H2 norm",
        "regulation problem",
        "tracking problem"
      ],
      "seeds": [
        "sensitivity function",
        "complementary sensitivity"
      ],
      "termInfo": {
        "H2 norm": {
          "text": "The transfer-function 2-norm measuring average signal amplification across all frequencies; for finite-energy transients it equals the total squared signal energy and governs average disturbance and noise rejection.",
          "links": [
            {
              "href": "wiki:Hardy space"
            }
          ]
        },
        "complementary sensitivity": {
          "text": "The closed-loop transfer function T(s) = L/(1 + L) transmitting both reference commands and high-frequency sensor noise to the output; because S + T = 1, reducing T raises S at the same frequency.",
          "links": [
            {
              "href": "wiki:Sensitivity (control systems)"
            }
          ]
        },
        "frequency weighting": {
          "text": "Multiplying disturbance, noise, or error channels by low-pass or high-pass filters inside the cost function so optimization suppresses low-frequency load disturbances and high-frequency sensor noise without wasting effort elsewhere.",
          "links": [
            {
              "href": "wiki:H-infinity loop-shaping"
            }
          ]
        },
        "quadratic cost function": {
          "text": "A weighted integral of squared error plus squared control-signal power over time, formalizing the core tradeoff between tighter tracking/regulation and the physical energy cost of strong actuation.",
          "links": [
            {
              "href": "wiki:Optimal control"
            }
          ]
        },
        "regulation problem": {
          "text": "Holding a perturbed plant close to a fixed equilibrium setpoint (r = 0) while balancing sensitivity to low-frequency load disturbances against transmission of high-frequency sensor noise.",
          "links": [
            {
              "href": "wiki:Control theory"
            }
          ]
        },
        "sensitivity function": {
          "text": "The closed-loop transfer function S(s) = 1/(1 + L) measuring how load disturbances and reference changes propagate into tracking error; high loop gain shrinks S where disturbances dominate.",
          "links": [
            {
              "href": "wiki:Sensitivity (control systems)"
            }
          ]
        },
        "tracking problem": {
          "text": "Driving a system's output to follow a time-varying reference signal while bounding actuator power and keeping enough stability margin that fast tracking does not destabilize the loop.",
          "links": [
            {
              "href": "wiki:Servomechanism"
            }
          ]
        }
      },
      "info": {
        "text": "Negative feedback obeys the algebraic identity S + T = 1 at every frequency, forcing every optimal regulator or tracker to separate disturbance rejection from sensor noise by frequency band and weigh error against control energy.",
        "links": [
          {
            "href": "wiki:Control theory"
          }
        ]
      }
    },
    {
      "id": "uncertainty-and-robustness",
      "name": "Model Uncertainty and Robust Stability",
      "color": "amber",
      "fact": "Real plants always depart from their nominal linear models, so robust control bounds peak frequency amplification with the H-infinity norm and small gain theorem to guarantee stability and performance across an uncertainty ball.",
      "terms": [
        "H-infinity norm",
        "small gain theorem",
        "model uncertainty",
        "robust stability",
        "robust performance",
        "Vinnicombe gap metric"
      ],
      "seeds": [
        "H-infinity norm",
        "small gain theorem"
      ],
      "termInfo": {
        "H-infinity norm": {
          "text": "A transfer function's worst-case peak amplification sup_ω |G(jω)| across all sinusoidal frequencies—literally the highest peak on its Bode magnitude plot—used to bound worst-case perturbations.",
          "links": [
            {
              "href": "wiki:H-infinity methods in control theory"
            }
          ]
        },
        "Vinnicombe gap metric": {
          "text": "A frequency-domain distance δ(P, P̃) ∈ [0, 1] measuring how differently two plants behave inside a closed feedback loop; two plants can look similar in open loop yet sit far apart in closed-loop stability.",
          "links": [
            {
              "href": "wiki:Robust control"
            }
          ]
        },
        "model uncertainty": {
          "text": "The inevitable gap between a nominal linear plant model P and the true process P̃ caused by manufacturing variation, aging, environmental drift, or neglected nonlinearities.",
          "links": [
            {
              "href": "wiki:Robust control"
            }
          ]
        },
        "robust performance": {
          "text": "Maintaining acceptable disturbance rejection and noise suppression—not merely avoiding blow-up—across every perturbed plant within the bounded uncertainty neighborhood.",
          "links": [
            {
              "href": "wiki:Robust control"
            }
          ]
        },
        "robust stability": {
          "text": "The guarantee that a single fixed controller stabilizes not only the nominal plant P, but every actual plant P̃ whose uncertainty stays within a specified stability-margin bound.",
          "links": [
            {
              "href": "wiki:Robust control"
            }
          ]
        },
        "small gain theorem": {
          "text": "The fundamental H-infinity stability result stating that a feedback loop with nominal system G and bounded perturbation Δ remains stable whenever ‖G‖_∞ · ‖Δ‖_∞ < 1.",
          "links": [
            {
              "href": "wiki:Small-gain theorem"
            }
          ]
        }
      },
      "info": {
        "text": "Because real physical plants always differ from nominal linear equations, robust control bounds worst-case peak amplification across frequencies to guarantee stability and acceptable performance across an entire uncertainty set.",
        "links": [
          {
            "href": "wiki:Robust control"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bandwidth",
      "term": "bandwidth",
      "clusters": [
        0,
        1
      ],
      "fact": "Dominant-pole compensation sacrifices bandwidth to stabilize a loop while lag-lead and lead networks reclaim it—setting the frequency band where low sensitivity S tracks references before complementary sensitivity T rolls off sensor noise.",
      "info": {
        "text": "Dominant-pole compensation stabilizes a multi-pole loop by narrowing its usable bandwidth, whereas lag-lead and lead networks preserve wider bandwidth—setting the frequency range where low sensitivity S tracks references and rejects disturbances before complementary sensitivity T rolls off high-frequency sensor noise.",
        "links": [
          {
            "href": "wiki:Bandwidth (signal processing)"
          }
        ]
      },
      "relationKind": "continuity",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "feedback-gain",
      "term": "feedback gain",
      "clusters": [
        1,
        2
      ],
      "fact": "Raising feedback gain reduces low-frequency sensitivity and tracking error at higher energy cost, while simultaneously shrinking stability margins and exposing the loop to instability from model uncertainty.",
      "info": {
        "text": "Increasing controller gain shrinks low-frequency sensitivity and speeds error reduction at higher control-signal energy, yet simultaneously amplifies peak loop sensitivity and erodes the stability margin against unmodeled dynamics or parameter drift.",
        "links": [
          {
            "href": "wiki:Feedback"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "outward"
      }
    }
  ],
  "lenses": [
    {
      "id": "zero-adding-compensators",
      "prompt": "Which two compensation methods deliberately introduce a zero—not just a low-frequency pole—to cancel an open-loop plant pole and retain wider closed-loop bandwidth?",
      "explanation": "Both lag-lead compensation (which cancels the lowest plant pole) and lead compensation (which cancels the second plant pole and adds phase lead near crossover) insert a zero to widen closed-loop bandwidth. Dominant-pole compensation inserts only a single low-frequency pole and sacrifices bandwidth, while pole-zero cancellation is the algebraic mechanism those two networks employ and compensation network is the umbrella category for all three methods.",
      "label": "Preserving bandwidth with a zero",
      "targets": [
        "lag-lead compensation",
        "lead compensation"
      ]
    },
    {
      "id": "algebraic-sensitivity-pair",
      "prompt": "Which two closed-loop transfer functions are locked together by the identity S + T = 1 at every frequency, forcing every feedback loop to trade low-frequency disturbance rejection against high-frequency sensor-noise transmission?",
      "explanation": "The sensitivity function S = 1/(1 + L) and complementary sensitivity T = L/(1 + L) obey S + T = 1 at every frequency, so pushing S down to reject load disturbances inevitably raises T (and sensor-noise transmission) at that same frequency. Frequency weighting modifies the optimization cost rather than being one of the two locked transfer functions, while regulation problem and tracking problem are control tasks governed by S and T.",
      "label": "The S + T = 1 tradeoff",
      "targets": [
        "sensitivity function",
        "complementary sensitivity"
      ]
    },
    {
      "id": "average-vs-worst-case-norms",
      "prompt": "Which two frequency-domain system norms capture the split between minimizing average signal amplification across all frequencies versus bounding the single worst-case resonance peak?",
      "explanation": "The H2 norm averages squared sinusoidal gain across all frequencies (matching total squared signal energy for finite-energy transients), whereas the H-infinity norm measures the single highest peak gain sup_ω |G(jω)| on a Bode plot to guard against worst-case perturbations. The quadratic cost function is a time-domain integral, the small gain theorem is a stability test built on the H-infinity norm, and the Vinnicombe gap metric measures distance between two plants rather than one transfer function's gain.",
      "label": "Average energy vs worst-case peak",
      "targets": [
        "H2 norm",
        "H-infinity norm"
      ]
    },
    {
      "id": "uncertainty-stability-tools",
      "prompt": "Which three concepts directly quantify and guarantee closed-loop stability under plant variation—the feedback distance metric between two plants, the peak-gain stability theorem for bounded perturbations, and the guarantee that the controller stabilizes the entire uncertainty set?",
      "explanation": "The Vinnicombe gap metric δ(P, P̃) measures how far apart two plants behave inside a closed feedback loop; the small gain theorem guarantees closed-loop stability whenever ‖G‖_∞ · ‖Δ‖_∞ < 1; and robust stability is the resulting guarantee that one controller stabilizes every perturbed plant inside the uncertainty bound. Model uncertainty names the plant discrepancy itself rather than a metric or guarantee, and robust performance demands acceptable disturbance rejection in addition to stability.",
      "label": "Guaranteeing stability under uncertainty",
      "targets": [
        "Vinnicombe gap metric",
        "small gain theorem",
        "robust stability"
      ]
    },
    {
      "id": "design-levers-across-limits",
      "prompt": "Which two cross-cutting design quantities sit directly at the tension points of feedback control—the usable frequency range shaped by compensation and dividing S from T, and the controller amplification that shrinks error at the cost of energy and stability margin?",
      "explanation": "Bandwidth is the usable passband sacrificed by dominant-pole compensation, reclaimed by lag-lead and lead networks, and separating low-frequency disturbance rejection (low S) from high-frequency noise roll-off (low T); feedback gain is the amplification lever that drives tracking error down at higher energy cost while shrinking stability margins against model uncertainty. Every other term names a specific network, metric, task, or theorem rather than these two cross-cutting design levers.",
      "label": "Levers that force a tradeoff",
      "targets": [
        "bandwidth",
        "feedback gain"
      ]
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "control-modeling-and-frequency-analysis",
        "reason": "Start here first to see how differential-equation damping regimes, Laplace poles and zeros, Bode plots, and Nyquist encirclements describe the open-loop dynamics that compensation and robust control reshape."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Compensation, Sensitivity Tradeoffs, and Robust Feedback Design",
    "summary": "How pole-zero compensation networks, S + T = 1 sensitivity and H2 performance tradeoffs, and H-infinity / small-gain robust stability govern closed-loop control design under real physical limits.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Diagnosing a plant's poles, Bode magnitude and phase roll-off, and Nyquist encirclements tells an engineer whether a feedback loop is stable—but real design begins when the loop is not yet good enough. Closing a high-gain loop around any plant with three or more poles risks accumulating $-180^\\circ$ of phase lag before the loop gain falls below unity, turning negative feedback into self-sustaining oscillation. Fixing that problem immediately runs into a deeper truth of control engineering: every improvement in one direction exacts a measurable price somewhere else.\r\n\r\n## Reshaping the Loop: Compensation and Bandwidth\r\n\r\nWhen simply turning down midband gain violates accuracy requirements—or when the feedback ratio is set externally, as in general-purpose operational amplifiers—designers insert a **compensation network** inside the forward-feedback signal path. Adding poles and zeros reshapes open-loop gain and phase so that gain and phase margins remain safely positive (for example, at least 10 dB and $50^\\circ$). Three classical strategies trace a direct ladder of tradeoffs:\r\n\r\n- **Dominant-pole compensation** (lag compensation) introduces a single low-frequency real pole that rolls the loop gain down at $-20\\text{ dB/decade}$ until it hits $0\\text{ dB}$ right at the plant's first high-frequency pole, before higher poles add destabilizing phase lag. It is simple and dependable, but it severely narrows the closed-loop **bandwidth**.\r\n- **Lag-lead compensation** adds both a low-frequency pole and a zero placed directly on top of the plant's lowest pole—an instance of **pole-zero cancellation**—so the roll-off reaches $0\\text{ dB}$ at the *second* plant pole instead of the first. This preserves roughly an order of magnitude more bandwidth with no midband gain penalty.\r\n- **Lead compensation** (an equalizer) places a zero below a high-frequency pole to cancel the second plant pole and inject positive phase lead near crossover, achieving the widest closed-loop bandwidth at the cost of attenuating midband gain.\r\n\r\n## The Inescapable $S + T = 1$ Tradeoff\r\n\r\nEven after a loop is stabilized, negative feedback obeys an algebraic conservation law across every frequency. In a standard loop with open-loop transfer function $L(s) = C(s)P(s)$, two closed-loop transfer functions govern how external signals enter the system:\r\n\r\n- The **sensitivity function**, $S(s) = 1 / (1 + L(s))$, sets how low-frequency load disturbances and reference changes propagate into system error.\r\n- The **complementary sensitivity**, $T(s) = L(s) / (1 + L(s))$, sets how reference commands—and high-frequency sensor noise—pass through to the output.\r\n\r\nBecause $S(s) + T(s) = 1$ identically at every frequency, shrinking $S$ to crush disturbances automatically enlarges $T$ and amplifies sensor noise at that same frequency. Engineers escape this bind only because real signals live in different frequency bands: reference commands and load disturbances typically vary slowly, whereas sensor noise sits at high frequencies. Designing for wide enough bandwidth lets the loop keep $S$ small at low frequencies while rolling $T$ off at high frequencies. (Where the plant model is known accurately, an optional feedforward prefilter on the reference input can also decouple reference tracking from feedback disturbance rejection, though feedforward lacks feedback's self-correction.)\r\n\r\nTo balance these competing objectives quantitatively, control theory distinguishes two core tasks: the **regulation problem** (holding a disturbed plant near a fixed equilibrium setpoint against load shocks and sensor noise) and the **tracking problem** (following a moving reference signal without spending excessive actuator power). In the time domain, a **quadratic cost function** sums squared tracking error and weighted squared control-signal power over time. Moving to the frequency domain, the **H2 norm** measures a transfer function's average squared amplification across all frequencies—matching finite signal energy—and **frequency weighting** multiplies error, disturbance, or noise channels by low-pass or high-pass filters inside the cost so optimization focuses suppression where real perturbations occur.\r\n\r\n::: {.note .insight}\r\nYou cannot make both $S(j\\omega)$ and $T(j\\omega)$ small at the same frequency, and you cannot drive tracking error toward zero without spending more control energy and risking instability. Every controller is an explicit budget across frequency bands, actuator power, and safety margin.\r\n:::\r\n\r\n## Model Uncertainty and Robust Stability\r\n\r\nHigh **feedback gain** shrinks low-frequency sensitivity and drives tracking error rapidly toward zero—yet optimal $H_2$ controllers tuned purely for nominal performance often end up dangerously fragile. Real physical plants always suffer from **model uncertainty**: component tolerances, aging, environmental drift, and neglected nonlinearities guarantee that the true process $\\tilde{P}$ differs from the nominal model $P$.\r\n\r\nGuarding against worst-case surprises requires shifting from average amplification ($H_2$) to peak amplification. The **H-infinity norm** ($\\|G\\|_\\infty = \\sup_\\omega |G(j\\omega)|$) measures a transfer function's maximum sinusoidal gain across all frequencies—literally the highest peak on its Bode magnitude plot. By the **small gain theorem**, a feedback loop combining a nominal system $G$ with a bounded perturbation $\\Delta$ is guaranteed to stay stable whenever $\\|G\\|_\\infty \\|\\Delta\\|_\\infty < 1$. Making $\\|G\\|_\\infty$ smaller directly enlarges the upper bound on uncertainty the loop can survive.\r\n\r\nCrucially, two plants that look nearly identical in open loop can behave wildly differently once wrapped in feedback, while two very different open-loop plants can behave almost identically in closed loop. The **Vinnicombe gap metric** ($\\delta(P, \\tilde{P}) \\in [0, 1]$) measures the true closed-loop distance between a nominal plant and a perturbed variant, directly linking stability margins to allowable plant distance. A controller achieves **robust stability** when it stabilizes every plant inside that bounded uncertainty ball, and **robust performance** when it maintains acceptable disturbance and noise rejection across that entire set as well—leading in practice to mixed $H_2 / H_\\infty$ designs that optimize average regulation subject to a hard worst-case stability margin."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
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
      "puzzleId": "control-compensation-and-robust-tradeoffs",
      "puzzleRevision": "fnv1a32:2f923db5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:compensation network": {
          "x": 683.51,
          "y": 171.08,
          "pinned": false
        },
        "term:dominant-pole compensation": {
          "x": 492.16,
          "y": 195.35,
          "pinned": false
        },
        "term:lag-lead compensation": {
          "x": 585.97,
          "y": 23.21,
          "pinned": false
        },
        "term:lead compensation": {
          "x": 754.66,
          "y": 23,
          "pinned": false
        },
        "term:pole-zero cancellation": {
          "x": 863.06,
          "y": 154.8,
          "pinned": false
        },
        "term:sensitivity function": {
          "x": 726.68,
          "y": 410.17,
          "pinned": false
        },
        "term:complementary sensitivity": {
          "x": 537.22,
          "y": 420.65,
          "pinned": false
        },
        "term:frequency weighting": {
          "x": 878.15,
          "y": 331.3,
          "pinned": false
        },
        "term:quadratic cost function": {
          "x": 723.3,
          "y": 593.58,
          "pinned": false
        },
        "term:H2 norm": {
          "x": 758.47,
          "y": 280.99,
          "pinned": false
        },
        "term:regulation problem": {
          "x": 870.93,
          "y": 495.68,
          "pinned": false
        },
        "term:tracking problem": {
          "x": 552.49,
          "y": 597,
          "pinned": false
        },
        "term:H-infinity norm": {
          "x": 229.21,
          "y": 367.83,
          "pinned": false
        },
        "term:small gain theorem": {
          "x": 124.26,
          "y": 257.95,
          "pinned": false
        },
        "term:model uncertainty": {
          "x": 340.22,
          "y": 466.92,
          "pinned": false
        },
        "term:robust stability": {
          "x": 78.33,
          "y": 406.08,
          "pinned": false
        },
        "term:robust performance": {
          "x": 189.29,
          "y": 514.45,
          "pinned": false
        },
        "term:Vinnicombe gap metric": {
          "x": 290.48,
          "y": 218.51,
          "pinned": false
        },
        "term:bandwidth": {
          "x": 637.95,
          "y": 302.72,
          "pinned": false
        },
        "term:feedback gain": {
          "x": 393.26,
          "y": 334.67,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3906.95,
        "score": 3906.9462858705615
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-30T12:23:31.435Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "control-compensation-and-robust-tradeoffs",
      "puzzleRevision": "fnv1a32:2f923db5",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 815.15,
          "y": 196.93,
          "pinned": true
        },
        "cluster:1": {
          "x": 513.02,
          "y": 454.83,
          "pinned": true
        },
        "cluster:2": {
          "x": 212.89,
          "y": 197.94,
          "pinned": true
        }
      },
      "bridges": {
        "term:bandwidth": {
          "x": 824.29,
          "y": 452.03,
          "pinned": true
        },
        "term:feedback gain": {
          "x": 209.18,
          "y": 453.62,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "compensation network",
          "dominant-pole compensation",
          "lag-lead compensation",
          "lead compensation",
          "pole-zero cancellation"
        ],
        "cluster:1": [
          "sensitivity function",
          "complementary sensitivity",
          "frequency weighting",
          "quadratic cost function",
          "H2 norm",
          "regulation problem",
          "tracking problem"
        ],
        "cluster:2": [
          "H-infinity norm",
          "small gain theorem",
          "model uncertainty",
          "robust stability",
          "robust performance",
          "Vinnicombe gap metric"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "lead compensation",
          "lag-lead compensation",
          "dominant-pole compensation",
          "pole-zero cancellation",
          "compensation network"
        ],
        "cluster:1": [
          "H2 norm",
          "regulation problem",
          "sensitivity function",
          "complementary sensitivity",
          "quadratic cost function",
          "frequency weighting",
          "tracking problem"
        ],
        "cluster:2": [
          "robust stability",
          "small gain theorem",
          "Vinnicombe gap metric",
          "robust performance",
          "model uncertainty",
          "H-infinity norm"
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
        "totalLength": 520.8912037917644
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T15:36:33.450Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "control-compensation-and-robust-tradeoffs",
      "puzzleRevision": "fnv1a32:2f923db5",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:compensation network": {
          "x": 874.95,
          "y": 68.06
        },
        "term:dominant-pole compensation": {
          "x": 245.08,
          "y": 52.03
        },
        "term:lag-lead compensation": {
          "x": 456.35,
          "y": 206.92
        },
        "term:lead compensation": {
          "x": 364.2,
          "y": 133.38
        },
        "term:pole-zero cancellation": {
          "x": 754.63,
          "y": 144.25
        },
        "term:sensitivity function": {
          "x": 794,
          "y": 586.95
        },
        "term:complementary sensitivity": {
          "x": 515.87,
          "y": 586.78
        },
        "term:frequency weighting": {
          "x": 650.17,
          "y": 535.84
        },
        "term:quadratic cost function": {
          "x": 813.39,
          "y": 245.7
        },
        "term:H2 norm": {
          "x": 903.31,
          "y": 446.92
        },
        "term:regulation problem": {
          "x": 895.27,
          "y": 323.7
        },
        "term:tracking problem": {
          "x": 892.55,
          "y": 525.62
        },
        "term:H-infinity norm": {
          "x": 174.1,
          "y": 263.46
        },
        "term:small gain theorem": {
          "x": 341.94,
          "y": 290.23
        },
        "term:model uncertainty": {
          "x": 96.55,
          "y": 343.02
        },
        "term:robust stability": {
          "x": 310.57,
          "y": 609.99
        },
        "term:robust performance": {
          "x": 99.7,
          "y": 494.31
        },
        "term:Vinnicombe gap metric": {
          "x": 123.21,
          "y": 597.97
        },
        "term:bandwidth": {
          "x": 610.66,
          "y": 199.91
        },
        "term:feedback gain": {
          "x": 428.5,
          "y": 514.8
        },
        "cluster:0": {
          "x": 541.68,
          "y": 37
        },
        "cluster:1": {
          "x": 666.44,
          "y": 393.4
        },
        "cluster:2": {
          "x": 257.11,
          "y": 426.83
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T15:35:44.261Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-30T15:36:37.127Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
