// Generated from content/puzzles/closing-the-loop.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "closing-the-loop",
  "title": "Closing the Loop",
  "category": "engineering",
  "info": {
    "text": "A control system becomes a loop only when it can compare desired and measured conditions, act on the difference, and remain usable despite delays and disturbances.",
    "links": [
      {
        "href": "wiki:Control system"
      },
      {
        "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29"
      }
    ]
  },
  "clusters": [
    {
      "id": "reference-and-measurement",
      "name": "Reference and measurement",
      "color": "teal",
      "fact": "A feedback loop begins with two representations of reality: the desired condition expressed by the setpoint and the observed condition represented by the sensor's measurement of the process variable.",
      "terms": [
        "setpoint",
        "process variable",
        "sensor",
        "measurement signal"
      ],
      "seeds": [
        "setpoint",
        "sensor"
      ],
      "termInfo": {
        "setpoint": "The desired value the control system is trying to maintain.",
        "process variable": "The actual measured condition of the process, such as temperature, level, pressure, or flow.",
        "sensor": "A device that detects a physical condition and converts it into usable measurement information.",
        "measurement signal": "The sensor's transmitted representation of the observed process variable."
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/03%3A_Sensors_and_Actuators"
          }
        ]
      }
    },
    {
      "id": "comparison-and-decision",
      "name": "Comparison and decision",
      "color": "blue",
      "fact": "The controller does not respond to the measurement alone: it compares measured behavior with the target, expresses the difference as error, and applies a control law to decide what action to request.",
      "terms": [
        "comparator",
        "error signal",
        "controller",
        "control law"
      ],
      "seeds": [
        "error signal",
        "controller"
      ],
      "termInfo": {
        "comparator": "The function that compares the setpoint with the measured process variable.",
        "error signal": "The difference between the desired value and the measured value.",
        "controller": "The mechanism that converts error information into a requested corrective action.",
        "control law": "The rule or algorithm that determines how the controller responds to error."
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/09%3A_Proportional-Integral-Derivative_%28PID%29_Control/9.02%3A_P_I_D_PI_PD_and_PID_control"
          }
        ]
      }
    },
    {
      "id": "action-on-the-process",
      "name": "Action on the process",
      "color": "amber",
      "fact": "A control decision becomes effective only when an actuator and final control element change a manipulated variable that can actually alter the physical process.",
      "terms": [
        "actuator",
        "final control element",
        "manipulated variable",
        "process"
      ],
      "seeds": [
        "actuator",
        "manipulated variable"
      ],
      "termInfo": {
        "actuator": "A mechanism that converts the controller's command into physical action.",
        "final control element": "The device that directly changes a process input, such as a valve, heater, pump, or motor drive.",
        "manipulated variable": "The process input deliberately changed to influence the controlled variable.",
        "process": "The physical system whose behavior the control loop is intended to regulate."
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/03%3A_Sensors_and_Actuators"
          }
        ]
      }
    },
    {
      "id": "limits-on-correction",
      "name": "Limits on correction",
      "color": "magenta",
      "fact": "Real loops act with incomplete authority and imperfect timing: disturbances move the process, dead time postpones evidence, noise corrupts measurement, and saturation prevents an actuator from supplying unlimited correction.",
      "terms": [
        "disturbance",
        "dead time",
        "measurement noise",
        "actuator saturation"
      ],
      "seeds": [
        "disturbance",
        "dead time"
      ],
      "termInfo": {
        "disturbance": "An outside influence that changes the process independently of the controller's intended action.",
        "dead time": "A delay between an input or disturbance and the first observable response of the process.",
        "measurement noise": "Unwanted variation in the measured signal that does not represent the underlying process condition.",
        "actuator saturation": "The condition in which the requested action exceeds the actuator's physical minimum or maximum capability."
      },
      "info": {
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/09%3A_Proportional-Integral-Derivative_%28PID%29_Control/9.06%3A_PID_Downsides_and_Solutions"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "feedback",
      "term": "feedback",
      "clusters": [
        0,
        1
      ],
      "fact": "Feedback closes the informational side of the loop by returning a measurement of the process variable to the comparison and decision mechanism, where it can be judged against the setpoint.",
      "info": {
        "text": "Information about the process output returned to the controller so later action can respond to what actually happened.",
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/11%3A_Control_Architectures/11.01%3A_Feedback_control-_What_is_it_When_useful_When_not_Common_usage"
          }
        ]
      },
      "conceptId": "feedback-loop",
      "relationKind": "dynamic",
      "idealTerms": [
        "measurement signal",
        "comparator"
      ]
    },
    {
      "id": "control-signal",
      "term": "control signal",
      "clusters": [
        1,
        2
      ],
      "fact": "The control signal carries the controller's decision into the physical side of the system, commanding the actuator or final control element to change the manipulated variable.",
      "info": {
        "text": "The controller output that requests a particular corrective action from the actuator.",
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/09%3A_Proportional-Integral-Derivative_%28PID%29_Control/9.03%3A_PID_Tuning_via_Classical_Methods"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "controller",
        "actuator"
      ]
    },
    {
      "id": "tuning",
      "term": "tuning",
      "clusters": [
        1,
        3
      ],
      "fact": "Tuning adapts the controller's response to the process it actually governs: stronger or faster correction may reduce error sooner, but can also amplify noise, overshoot, oscillate, or become unstable when delays and physical limits intervene.",
      "info": {
        "text": "Choosing controller parameters to balance response speed, remaining error, overshoot, oscillation, and robustness.",
        "links": [
          {
            "href": "https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Chemical_Process_Dynamics_and_Controls_%28Woolf%29/09%3A_Proportional-Integral-Derivative_%28PID%29_Control/9.05%3A_PID_tuning_via_optimization"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "control law",
        "dead time"
      ]
    }
  ],
  "lenses": [
    {
      "id": "information-path",
      "prompt": "Which concepts carry or transform information about desired and observed behavior?",
      "explanation": "These concepts form the informational side of the loop: a desired value and an observed value are represented, compared, and converted into a decision. The actuator and process then turn that decision into physical change.",
      "targets": [
        "setpoint",
        "process variable",
        "measurement signal",
        "comparator",
        "error signal",
        "controller"
      ],
      "reasons": {
        "setpoint": "It represents the condition the system is trying to achieve.",
        "process variable": "It represents the actual condition being controlled.",
        "measurement signal": "It carries the sensor's representation of the observed condition.",
        "comparator": "It brings the desired and measured values into relation.",
        "error signal": "It expresses the remaining difference that calls for correction.",
        "controller": "It transforms information about error into a command."
      }
    },
    {
      "id": "physical-intervention",
      "prompt": "Which concepts describe the handoff from controller decision to physical change in the process?",
      "explanation": "The decision leaves the controller as a control signal, but matters only when machinery or another final control element changes a manipulable input to the process. The bridge marks where information crosses into energetic and material action.",
      "targets": [
        "control signal",
        "actuator",
        "final control element",
        "manipulated variable",
        "process"
      ],
      "reasons": {
        "control signal": "It carries the requested correction from the controller toward the actuator.",
        "actuator": "It converts a command into physical action.",
        "final control element": "It is the device that directly changes the process input, such as a valve or heater.",
        "manipulated variable": "It is the quantity deliberately changed to influence the process.",
        "process": "It is the physical system whose behavior is being altered."
      }
    },
    {
      "id": "why-correction-is-imperfect",
      "prompt": "Which concepts explain why a logically correct controller can still correct badly?",
      "explanation": "Control takes place in a real system with outside influences, delayed evidence, imperfect measurements, finite actuator authority, and design trade-offs. Closing the loop does not guarantee good control; the loop must fit the process.",
      "targets": [
        "disturbance",
        "dead time",
        "measurement noise",
        "actuator saturation",
        "tuning"
      ],
      "reasons": {
        "disturbance": "It pushes the process away from its target from outside the intended control action.",
        "dead time": "It hides the effect of an action until later, inviting late or excessive correction.",
        "measurement noise": "It can make harmless fluctuations look like errors that require action.",
        "actuator saturation": "It limits how much corrective action the system can physically apply.",
        "tuning": "Its choices trade speed, offset, overshoot, and stability against one another."
      }
    },
    {
      "id": "choices-inside-automation",
      "prompt": "Which concepts reveal choices that designers or operators embed inside an automatic system?",
      "explanation": "Automation does not remove judgment. People choose the objective, the rule for responding, which process input may be changed, and how aggressively the loop should react.",
      "targets": [
        "setpoint",
        "control law",
        "manipulated variable",
        "tuning"
      ],
      "reasons": {
        "setpoint": "Someone decides what value counts as the desired condition.",
        "control law": "Designers choose how measured error should become action.",
        "manipulated variable": "The system architecture determines which input the controller is allowed to change.",
        "tuning": "Designers or operators choose the parameters that shape the response."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Trace one correction around a thermostat",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A thermostat is set to 20 degrees and its sensor reports 18. The setpoint is the desired value. Room temperature is the process variable, and the measurement signal is the sensor's representation of it. A comparator forms the error, here two degrees when measured temperature is subtracted from the setpoint.\n\nThe controller applies a control law to that error. Its control signal might command an actuator to open a heating valve. The valve is the final control element, the flow it changes is the manipulated variable, and the room and heating system form the process. Feedback closes the loop when the sensor measures the effect of that change and the controller acts again.\n\nAn open window introduces a disturbance. Dead time delays the observed response, measurement noise can produce a false fluctuation, and actuator saturation means a fully open valve cannot open any further. Tuning governs how strongly and how quickly the controller responds. With appreciable delay, a more aggressive correction can produce overshoot because earlier commands have yet to show their full effect."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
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
      "puzzleId": "closing-the-loop",
      "puzzleRevision": "fnv1a32:44bcf0da",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:setpoint": {
          "x": 50.69,
          "y": 291.07,
          "pinned": false
        },
        "term:process variable": {
          "x": 155.31,
          "y": 356.89,
          "pinned": false
        },
        "term:sensor": {
          "x": 40.9,
          "y": 382.64,
          "pinned": false
        },
        "term:measurement signal": {
          "x": 145.35,
          "y": 202.12,
          "pinned": false
        },
        "term:comparator": {
          "x": 364.65,
          "y": 127.14,
          "pinned": false
        },
        "term:error signal": {
          "x": 428.7,
          "y": 28.87,
          "pinned": false
        },
        "term:controller": {
          "x": 475.25,
          "y": 136.53,
          "pinned": false
        },
        "term:control law": {
          "x": 547.58,
          "y": 48.23,
          "pinned": false
        },
        "term:actuator": {
          "x": 456.25,
          "y": 268.34,
          "pinned": false
        },
        "term:final control element": {
          "x": 539.94,
          "y": 379.77,
          "pinned": false
        },
        "term:manipulated variable": {
          "x": 363.2,
          "y": 367.79,
          "pinned": false
        },
        "term:process": {
          "x": 367.11,
          "y": 234.8,
          "pinned": false
        },
        "term:disturbance": {
          "x": 676.77,
          "y": 164.19,
          "pinned": false
        },
        "term:dead time": {
          "x": 749.88,
          "y": 80.68,
          "pinned": false
        },
        "term:measurement noise": {
          "x": 687.44,
          "y": 299.97,
          "pinned": false
        },
        "term:actuator saturation": {
          "x": 814.56,
          "y": 200.53,
          "pinned": false
        },
        "term:feedback": {
          "x": 261.09,
          "y": 143.13,
          "pinned": false
        },
        "term:control signal": {
          "x": 564.17,
          "y": 222.38,
          "pinned": false
        },
        "term:tuning": {
          "x": 648.93,
          "y": 66.53,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2598.2,
        "score": 2598.1986800638583
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:13.867Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "closing-the-loop",
      "puzzleRevision": "fnv1a32:44bcf0da",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 814.07,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 575.88,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 220.12,
          "pinned": false
        },
        "cluster:3": {
          "x": 235.93,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:feedback": {
          "x": 724.69,
          "y": 542.09,
          "pinned": false
        },
        "term:control signal": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:tuning": {
          "x": 380.47,
          "y": 486.94,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "setpoint",
          "process variable",
          "sensor",
          "measurement signal"
        ],
        "cluster:1": [
          "comparator",
          "error signal",
          "controller",
          "control law"
        ],
        "cluster:2": [
          "actuator",
          "final control element",
          "manipulated variable",
          "process"
        ],
        "cluster:3": [
          "disturbance",
          "dead time",
          "measurement noise",
          "actuator saturation"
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
        "totalLength": 306.010486170382
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:15.970Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "closing-the-loop",
      "puzzleRevision": "fnv1a32:44bcf0da",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:setpoint": {
          "x": 163.56,
          "y": 424.39
        },
        "term:process variable": {
          "x": 73.04,
          "y": 311.11
        },
        "term:sensor": {
          "x": 154.22,
          "y": 185.23
        },
        "term:measurement signal": {
          "x": 441.06,
          "y": 296.76
        },
        "term:comparator": {
          "x": 582.91,
          "y": 339.95
        },
        "term:error signal": {
          "x": 891.22,
          "y": 316.68
        },
        "term:controller": {
          "x": 656.56,
          "y": 427.59
        },
        "term:control law": {
          "x": 633.51,
          "y": 165.53
        },
        "term:actuator": {
          "x": 569.59,
          "y": 491.56
        },
        "term:final control element": {
          "x": 663.62,
          "y": 598
        },
        "term:manipulated variable": {
          "x": 480.25,
          "y": 598
        },
        "term:process": {
          "x": 343.07,
          "y": 595.61
        },
        "term:disturbance": {
          "x": 282.89,
          "y": 22
        },
        "term:dead time": {
          "x": 519.05,
          "y": 151.34
        },
        "term:measurement noise": {
          "x": 496.33,
          "y": 22
        },
        "term:actuator saturation": {
          "x": 661.68,
          "y": 22
        },
        "term:feedback": {
          "x": 504.01,
          "y": 413.81
        },
        "term:control signal": {
          "x": 773.12,
          "y": 478.87
        },
        "term:tuning": {
          "x": 560.07,
          "y": 241.65
        },
        "cluster:0": {
          "x": 253.6,
          "y": 297.05
        },
        "cluster:1": {
          "x": 731.02,
          "y": 291.1
        },
        "cluster:2": {
          "x": 367.54,
          "y": 457.64
        },
        "cluster:3": {
          "x": 376.25,
          "y": 138.09
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:40:18.000Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:40:11.973Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
