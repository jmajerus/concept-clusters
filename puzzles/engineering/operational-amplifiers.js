// Generated from content/puzzles/operational-amplifiers.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "operational-amplifiers",
  "title": "Operational Amplifiers",
  "category": "engineering",
  "subcategories": {
    "engineering": "electronics"
  },
  "tags": [
    "electronics",
    "analog",
    "op-amps"
  ],
  "info": {
    "text": "An operational amplifier is a high-gain differential amplifier whose useful circuits come from how that gain is used: tamed by negative feedback into a precise linear stage, or left open-loop so the output slams to a rail as a decision.",
    "links": [
      {
        "href": "wiki:Operational amplifier"
      }
    ],
    "citations": [
      {
        "title": "Operational Amplifiers and Linear Integrated Circuits: Theory and Application",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)"
      },
      {
        "title": "4.2: Inverting and Noninverting Amplifiers",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/04%3A_Basic_Op_Amp_Circuits/4.02%3A_Inverting_and_Noninverting_Amplifiers"
      },
      {
        "title": "7.5: Comparators",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/07%3A_Nonlinear_Circuits/7.05%3A_Comparators"
      },
      {
        "title": "2.3: Simple Op Amp Comparator",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/02%3A_Operational_Amplifier_Internals/2.03%3A_Simple_Op_Amp_Comparator"
      },
      {
        "title": "5.3: Gain-Bandwidth Product",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/05%3A_Practical_Limitations_of_Op_Amp_Circuits/5.03%3A_Gain-Bandwidth_Product"
      },
      {
        "title": "5.4: Slew Rate and Power Bandwidth",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/05%3A_Practical_Limitations_of_Op_Amp_Circuits/5.04%3A_Slew_Rate_and_Power_Bandwidth"
      },
      {
        "title": "5.5: Offsets",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/05%3A_Practical_Limitations_of_Op_Amp_Circuits/5.05%3A_Offsets"
      },
      {
        "title": "3.2: What Negative Feedback Is and Why We Use It",
        "author": "James M. Fiore",
        "publisher": "Engineering LibreTexts",
        "url": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/03%3A_Negative_Feedback/3.02%3A_What_Negative_Feedback_Is_and_Why_We_Use_It"
      }
    ]
  },
  "clusters": [
    {
      "id": "ideal-model",
      "name": "Ideal model",
      "color": "teal",
      "fact": "For analysis, an ideal op-amp senses only the voltage between its differential-input pins, multiplies that difference by a huge open-loop gain, and draws negligible input current because its input impedance is treated as infinite.",
      "terms": [
        "differential input",
        "open-loop gain",
        "infinite input impedance"
      ],
      "seeds": [
        "differential input",
        "open-loop gain"
      ],
      "termInfo": {
        "differential input": {
          "text": "The op-amp responds to the voltage difference between its non-inverting (+) and inverting (−) terminals, not to either terminal's voltage alone.",
          "links": [
            {
              "href": "wiki:Differential amplifier"
            }
          ]
        },
        "infinite input impedance": "The idealization that no current enters either input pin, so the surrounding network—not the amplifier—sets all input-node currents.",
        "open-loop gain": {
          "text": "The raw voltage gain from the differential input to the output with no feedback path connected; at low frequency it is typically 10^5 or more.",
          "links": [
            {
              "href": "wiki:Open-loop gain"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/04%3A_Basic_Op_Amp_Circuits/4.02%3A_Inverting_and_Noninverting_Amplifiers"
          }
        ]
      }
    },
    {
      "id": "linear-feedback-circuits",
      "name": "Linear feedback circuits",
      "color": "blue",
      "fact": "With the output feeding back to the inverting input, resistor ratios—not the op-amp's raw gain—set a precise closed-loop gain: an inverting amplifier flips polarity, a non-inverting amplifier preserves it, and a virtual short between the inputs makes that arithmetic valid.",
      "terms": [
        "inverting amplifier",
        "non-inverting amplifier",
        "closed-loop gain",
        "virtual short"
      ],
      "seeds": [
        "inverting amplifier",
        "non-inverting amplifier"
      ],
      "termInfo": {
        "closed-loop gain": "The controlled voltage gain of the amplifier with the feedback network connected, ideally set by external resistors rather than by open-loop gain.",
        "inverting amplifier": {
          "text": "A closed-loop op-amp circuit that produces an output inverted relative to the input, with gain set by the ratio of feedback to input resistance.",
          "links": [
            {
              "href": "wiki:Operational amplifier applications"
            }
          ]
        },
        "non-inverting amplifier": {
          "text": "A closed-loop op-amp circuit that amplifies without inverting polarity; its ideal gain is 1 plus the feedback-to-ground resistor ratio.",
          "links": [
            {
              "href": "wiki:Operational amplifier applications"
            }
          ]
        },
        "virtual short": {
          "text": "The analysis condition that the two input pins sit at almost the same potential, even though no real wire shorts them and no current flows between them.",
          "links": [
            {
              "href": "wiki:Virtual ground"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/04%3A_Basic_Op_Amp_Circuits/4.02%3A_Inverting_and_Noninverting_Amplifiers"
          }
        ]
      }
    },
    {
      "id": "comparison-and-switching",
      "name": "Comparison and switching",
      "color": "amber",
      "fact": "Used without a linearizing feedback network, the same high-gain device becomes a comparator: a tiny input difference drives the output to a rail, and a Schmitt trigger adds hysteresis so noise cannot chatter the trip point.",
      "terms": [
        "comparator",
        "Schmitt trigger",
        "hysteresis",
        "trip point"
      ],
      "seeds": [
        "comparator",
        "Schmitt trigger"
      ],
      "termInfo": {
        "Schmitt trigger": {
          "text": "A comparator with different rising and falling thresholds, produced by positive feedback, so the output snaps cleanly instead of oscillating around one level.",
          "links": [
            {
              "href": "wiki:Schmitt trigger"
            }
          ]
        },
        "comparator": {
          "text": "A circuit that outputs one of two saturation levels according to which of two input voltages is larger, interfacing a continuous analog difference to a digital-like decision.",
          "links": [
            {
              "href": "wiki:Comparator"
            }
          ]
        },
        "hysteresis": "A gap between the upper and lower thresholds, so the reference that must be crossed depends on the present output state.",
        "trip point": "The input voltage at which the comparator output changes state; with hysteresis there are distinct upper and lower trip points."
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/07%3A_Nonlinear_Circuits/7.05%3A_Comparators"
          }
        ]
      }
    },
    {
      "id": "real-device-limits",
      "name": "Real-device limits",
      "color": "magenta",
      "fact": "A real op-amp cannot keep the idealizations: slew rate caps how fast the output can move, gain-bandwidth product spends high-frequency open-loop gain, input offset voltage appears as a false DC difference, and the output voltage swing stops short of the supplies.",
      "terms": [
        "slew rate",
        "gain-bandwidth product",
        "input offset voltage",
        "output voltage swing"
      ],
      "seeds": [
        "slew rate",
        "gain-bandwidth product"
      ],
      "termInfo": {
        "gain-bandwidth product": {
          "text": "The nearly constant product of open-loop gain and frequency for a compensated op-amp, equal to the unity-gain frequency; closed-loop bandwidth shrinks as closed-loop gain rises.",
          "links": [
            {
              "href": "wiki:Gain-bandwidth product"
            }
          ]
        },
        "input offset voltage": {
          "text": "The differential DC voltage that must be applied between the inputs to force the output to zero; it is amplified by the circuit's DC gain and shows up as output offset.",
          "links": [
            {
              "href": "wiki:Input offset voltage"
            }
          ]
        },
        "output voltage swing": "How close the output can actually get to the supply rails before clipping; it is less than the full supply span on ordinary op-amps.",
        "slew rate": {
          "text": "The maximum rate of change of output voltage, usually given in volts per microsecond, which distorts large or fast waveforms even when small-signal bandwidth looks adequate.",
          "links": [
            {
              "href": "wiki:Slew rate"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Operational_Amplifiers_and_Linear_Integrated_Circuits_-_Theory_and_Application_(Fiore)/05%3A_Practical_Limitations_of_Op_Amp_Circuits"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "negative-feedback",
      "term": "negative feedback",
      "clusters": [
        0,
        1
      ],
      "fact": "Negative feedback returns a portion of the output to the inverting input so the huge open-loop gain drives the differential input toward zero, producing the virtual short that lets resistor ratios set closed-loop gain.",
      "info": {
        "text": "A loop that subtracts a sample of the output from the input, reducing gain in exchange for a controlled, stable response.",
        "links": [
          {
            "href": "wiki:Negative feedback"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "open-loop gain",
        "closed-loop gain"
      ]
    },
    {
      "id": "saturation",
      "term": "saturation",
      "clusters": [
        1,
        2
      ],
      "fact": "Saturation is the same rail-limited output in two roles: it is the failure of a linear amplifier whose feedback can no longer keep the output proportional, and it is the intended high or low state of a comparator.",
      "info": {
        "text": "The condition in which the output has reached its maximum or minimum voltage, set by the supplies and the output stage, and can no longer follow the input.",
        "links": [
          {
            "href": "wiki:Clipping (signal processing)"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "comparator"
      ]
    }
  ],
  "lenses": [
    {
      "id": "stay-proportional",
      "prompt": "Which concepts name the feedback and the closed-loop circuits that keep the output proportional to the input?",
      "explanation": "Negative feedback holds the device in the linear region so resistor networks can set a closed-loop gain. An inverting amplifier and a non-inverting amplifier are the two standard ways to do that. Open-loop gain is what gets tamed; it does not by itself keep the output proportional. A comparator leaves that region on purpose.",
      "targets": [
        "negative feedback",
        "inverting amplifier",
        "non-inverting amplifier",
        "closed-loop gain"
      ],
      "reasons": {
        "closed-loop gain": "It is the proportional factor those circuits are designed to set.",
        "inverting amplifier": "It is a closed-loop circuit whose output is a scaled, inverted copy of the input.",
        "negative feedback": "It is the loop that trades raw gain for a controlled, proportional response.",
        "non-inverting amplifier": "It is a closed-loop circuit whose output is a scaled copy that keeps the input's polarity."
      }
    },
    {
      "id": "why-the-ideal-fails",
      "prompt": "Which concepts are the real-device limits that keep an op-amp from matching its ideal model?",
      "explanation": "The idealizations treat gain, speed, and input balance as unlimited and the output as free to go wherever the math says. A datasheet answers with slew rate, gain-bandwidth product, input offset voltage, and a finite output voltage swing. Saturation is the resulting rail-stuck state, not one of those named limits.",
      "targets": [
        "slew rate",
        "gain-bandwidth product",
        "input offset voltage",
        "output voltage swing"
      ],
      "reasons": {
        "gain-bandwidth product": "It spends open-loop gain against frequency, so a higher closed-loop gain has less remaining bandwidth.",
        "input offset voltage": "It is a false DC difference at the inputs, so the output is not zero when the signal is.",
        "output voltage swing": "It stops short of the supplies, so the output cannot reach the voltages an ideal model allows.",
        "slew rate": "It caps how fast the output can move, so large or fast signals distort even when the small-signal model looks fine."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Op-amp circuits sit between network laws that set resistor ratios and feedback used as a control idea rather than as an analog building block."
    },
    "entries": [
      {
        "id": "circuit-theory-basics",
        "reason": "The closed-loop gains here are resistor ratios; circuit theory is where series connections and voltage division get their own board."
      },
      {
        "id": "closing-the-loop",
        "reason": "Negative feedback appears there as a process-control loop with a setpoint and actuator, not as the analog trick that creates a virtual short."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "When an amplifier follows and when it switches",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "An operational amplifier responds to the voltage difference between its two inputs. The ideal model gives it extremely large open-loop gain and infinite input impedance, so no current enters the input pins. A small difference can therefore demand a very large output. A real device can only swing across a limited voltage range.\n\nNegative feedback feeds part of the output back in a direction that reduces the input difference. While the device operates linearly, the two input voltages become nearly equal. This virtual short is an equality of voltage, with no wire carrying current between the pins. Resistor ratios then set the closed-loop gain. An inverting stage reverses the input's sign, while a non-inverting stage preserves it.\n\nA comparator uses the sign of an input difference to choose an output state. A Schmitt trigger adds hysteresis so the rising and falling trip points differ, helping a noisy signal switch cleanly. For a linear amplifier, check different limits. Input offset voltage creates a small persistent error, gain-bandwidth product limits usable bandwidth at a chosen gain, and slew rate limits how fast the output can move. Once the output saturates, the virtual-short assumption no longer predicts its behavior."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Cursor"
      },
      {
        "name": "Codex (GPT-6.2 Astra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "operational-amplifiers",
      "puzzleRevision": "fnv1a32:ab431552",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:differential input": {
          "x": 661.89,
          "y": 299.6,
          "pinned": false
        },
        "term:open-loop gain": {
          "x": 672.62,
          "y": 151.18,
          "pinned": false
        },
        "term:infinite input impedance": {
          "x": 824.62,
          "y": 222.01,
          "pinned": false
        },
        "term:inverting amplifier": {
          "x": 433.78,
          "y": 422.97,
          "pinned": false
        },
        "term:non-inverting amplifier": {
          "x": 284.69,
          "y": 524.34,
          "pinned": false
        },
        "term:closed-loop gain": {
          "x": 399.39,
          "y": 268.52,
          "pinned": false
        },
        "term:virtual short": {
          "x": 297.39,
          "y": 363.44,
          "pinned": false
        },
        "term:comparator": {
          "x": 543.52,
          "y": 508.87,
          "pinned": false
        },
        "term:Schmitt trigger": {
          "x": 667.79,
          "y": 483.83,
          "pinned": false
        },
        "term:hysteresis": {
          "x": 571.47,
          "y": 401.45,
          "pinned": false
        },
        "term:trip point": {
          "x": 610.88,
          "y": 597,
          "pinned": false
        },
        "term:slew rate": {
          "x": 387.85,
          "y": 142.29,
          "pinned": false
        },
        "term:gain-bandwidth product": {
          "x": 250.63,
          "y": 191.11,
          "pinned": false
        },
        "term:input offset voltage": {
          "x": 315.79,
          "y": 23,
          "pinned": false
        },
        "term:output voltage swing": {
          "x": 488.29,
          "y": 45.71,
          "pinned": false
        },
        "term:negative feedback": {
          "x": 536.51,
          "y": 203.04,
          "pinned": false
        },
        "term:saturation": {
          "x": 445.94,
          "y": 561.78,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2738.92,
        "score": 2738.9244987108395
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:34:51.918Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "operational-amplifiers",
      "puzzleRevision": "fnv1a32:ab431552",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 563.39,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 232.61,
          "pinned": false
        },
        "cluster:2": {
          "x": 803.23,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 246.77,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:negative feedback": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:saturation": {
          "x": 719.27,
          "y": 260.15,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "differential input",
          "open-loop gain",
          "infinite input impedance"
        ],
        "cluster:1": [
          "inverting amplifier",
          "non-inverting amplifier",
          "closed-loop gain",
          "virtual short"
        ],
        "cluster:2": [
          "comparator",
          "Schmitt trigger",
          "hysteresis",
          "trip point"
        ],
        "cluster:3": [
          "slew rate",
          "gain-bandwidth product",
          "input offset voltage",
          "output voltage swing"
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
        "totalLength": 173.38526896665104
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:34:54.374Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "operational-amplifiers",
      "puzzleRevision": "fnv1a32:ab431552",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:differential input": {
          "x": 790.13,
          "y": 596.68
        },
        "term:open-loop gain": {
          "x": 455.52,
          "y": 516.93
        },
        "term:infinite input impedance": {
          "x": 605.81,
          "y": 598
        },
        "term:inverting amplifier": {
          "x": 159.31,
          "y": 456.9
        },
        "term:non-inverting amplifier": {
          "x": 92.45,
          "y": 285.86
        },
        "term:closed-loop gain": {
          "x": 321.51,
          "y": 457.86
        },
        "term:virtual short": {
          "x": 185.37,
          "y": 150.05
        },
        "term:comparator": {
          "x": 365.59,
          "y": 142.63
        },
        "term:Schmitt trigger": {
          "x": 297.71,
          "y": 24.72
        },
        "term:hysteresis": {
          "x": 428.27,
          "y": 22
        },
        "term:trip point": {
          "x": 676.91,
          "y": 22
        },
        "term:slew rate": {
          "x": 707.39,
          "y": 134.44
        },
        "term:gain-bandwidth product": {
          "x": 840.98,
          "y": 200.79
        },
        "term:input offset voltage": {
          "x": 877,
          "y": 380.88
        },
        "term:output voltage swing": {
          "x": 713.58,
          "y": 443.03
        },
        "term:negative feedback": {
          "x": 448.43,
          "y": 367.38
        },
        "term:saturation": {
          "x": 439.04,
          "y": 231.19
        },
        "cluster:0": {
          "x": 565.04,
          "y": 443.99
        },
        "cluster:1": {
          "x": 289.14,
          "y": 282.38
        },
        "cluster:2": {
          "x": 552.41,
          "y": 120.16
        },
        "cluster:3": {
          "x": 673.19,
          "y": 276.03
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:34:56.609Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:34:49.500Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
