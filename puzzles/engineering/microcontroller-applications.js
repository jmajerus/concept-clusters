// Generated from content/puzzles/microcontroller-applications.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "microcontroller-applications",
  "title": "Microcontroller Applications",
  "category": "engineering",
  "subcategories": {
    "engineering": "electronics"
  },
  "tags": [
    "electronics",
    "embedded systems",
    "microcontrollers"
  ],
  "info": {
    "text": "Across appliances, instruments, vehicles, and connected devices, microcontrollers repeatedly perform four kinds of work: measure inputs, control physical processes, manage human interfaces, and exchange or retain data.",
    "links": [
      {
        "href": "wiki:Embedded system"
      }
    ]
  },
  "clusters": [
    {
      "id": "sensing-and-measurement",
      "name": "Sensing and measurement",
      "color": "teal",
      "fact": "A microcontroller turns physical conditions into usable data by scheduling sensor reads, converting analog signals, calibrating raw values, and detecting conditions that matter to the application.",
      "terms": [
        "ADC sampling",
        "sensor polling",
        "calibration",
        "threshold detection"
      ],
      "seeds": [
        "ADC sampling",
        "sensor polling"
      ],
      "termInfo": {
        "ADC sampling": {
          "text": "Capturing an analog voltage at a chosen time and converting it to a digital number.",
          "links": [
            {
              "href": "wiki:Analog-to-digital converter"
            }
          ]
        },
        "sensor polling": {
          "text": "Having firmware check a sensor repeatedly instead of waiting for the sensor to signal an event.",
          "links": [
            {
              "href": "wiki:Polling (computer science)"
            }
          ]
        },
        "calibration": {
          "text": "Comparing measurements with a reference so systematic offset, gain, or scale errors can be corrected.",
          "links": [
            {
              "href": "wiki:Calibration"
            }
          ]
        },
        "threshold detection": "Recognizing when a measured value crosses a boundary that changes the system's response."
      },
      "info": {
        "links": [
          {
            "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/sensing/overview.html"
          }
        ]
      }
    },
    {
      "id": "real-time-control",
      "name": "Real-time control",
      "color": "blue",
      "fact": "Control firmware must observe deadlines as well as compute correct values: it updates outputs, sequences motor phases, closes feedback loops, and blocks actions that violate safety conditions.",
      "terms": [
        "PWM output",
        "motor commutation",
        "feedback control",
        "safety interlock"
      ],
      "seeds": [
        "PWM output",
        "feedback control"
      ],
      "termInfo": {
        "PWM output": {
          "text": "A digital pulse train whose duty cycle controls average power delivered through suitable external circuitry.",
          "links": [
            {
              "href": "wiki:Pulse-width modulation"
            }
          ]
        },
        "motor commutation": {
          "text": "Energizing motor windings in the sequence required to maintain torque and rotation.",
          "links": [
            {
              "href": "wiki:Brushless DC electric motor"
            }
          ]
        },
        "feedback control": {
          "text": "Adjusting an output according to the difference between desired and measured behavior.",
          "links": [
            {
              "href": "wiki:Control theory"
            }
          ]
        },
        "safety interlock": {
          "text": "A condition or mechanism that prevents an action unless the system is in an allowed state.",
          "links": [
            {
              "href": "wiki:Interlock (engineering)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.ti.com/technologies/motor-control.html"
          }
        ]
      }
    },
    {
      "id": "human-machine-interface",
      "name": "Human-machine interface",
      "color": "amber",
      "fact": "Small MCUs often create an entire user interface by scanning shared input lines, refreshing displays a piece at a time, measuring touch capacitance, and producing simple audible feedback.",
      "terms": [
        "key scanning",
        "display multiplexing",
        "capacitive touch",
        "audible alert"
      ],
      "seeds": [
        "key scanning",
        "capacitive touch"
      ],
      "termInfo": {
        "key scanning": {
          "text": "Driving and reading a matrix of rows and columns to identify a pressed key with fewer I/O pins.",
          "links": [
            {
              "href": "wiki:Keyboard matrix circuit"
            }
          ]
        },
        "display multiplexing": {
          "text": "Refreshing display digits or segments in rapid succession so they appear continuously illuminated.",
          "links": [
            {
              "href": "wiki:Multiplexed display"
            }
          ]
        },
        "capacitive touch": {
          "text": "Detecting a finger by measuring the change it produces in an electrode's capacitance.",
          "links": [
            {
              "href": "wiki:Capacitive sensing"
            }
          ]
        },
        "audible alert": {
          "text": "A tone or sound pattern generated to report a state, warning, or completed action.",
          "links": [
            {
              "href": "wiki:Buzzer"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/sensing/overview.html"
          }
        ]
      }
    },
    {
      "id": "communication-and-persistence",
      "name": "Communication and persistence",
      "color": "magenta",
      "fact": "Embedded data becomes useful elsewhere only when firmware follows an interface protocol or deliberately stores it: UART, I2C, and CAN solve different communication problems, while nonvolatile logs survive power loss.",
      "terms": [
        "UART framing",
        "I2C transactions",
        "CAN messaging",
        "nonvolatile data logging"
      ],
      "seeds": [
        "UART framing",
        "CAN messaging"
      ],
      "termInfo": {
        "UART framing": {
          "text": "Adding start, data, optional parity, and stop bits so asynchronous serial receivers can recognize each transmitted character.",
          "links": [
            {
              "href": "wiki:Universal asynchronous receiver-transmitter"
            }
          ]
        },
        "I2C transactions": {
          "text": "Addressed reads or writes performed over I2C's shared clock and data lines.",
          "links": [
            {
              "href": "wiki:I²C"
            }
          ]
        },
        "CAN messaging": {
          "text": "Exchanging prioritized, error-checked messages on a shared Controller Area Network bus.",
          "links": [
            {
              "href": "wiki:CAN bus"
            }
          ]
        },
        "nonvolatile data logging": {
          "text": "Recording selected measurements or events in memory that retains them without power.",
          "links": [
            {
              "href": "wiki:Data logger"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Serial communication"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "timer-interrupt",
      "term": "timer interrupt",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "A timer interrupt gives sensing, control, and interface work a shared time base: it can trigger periodic samples, schedule control-loop updates, and refresh a multiplexed display at stable intervals.",
      "info": {
        "text": "A request for CPU attention generated when a hardware timer reaches a configured event or count.",
        "links": [
          {
            "href": "wiki:Interrupt"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "ADC sampling",
        "feedback control",
        "display multiplexing"
      ]
    },
    {
      "id": "finite-state-machine",
      "term": "finite-state machine",
      "clusters": [
        1,
        2
      ],
      "fact": "A finite-state machine connects control with interaction by making modes and permitted transitions explicit—for example, allowing a user command to start motion only from an idle and safe state.",
      "info": {
        "text": "A model of behavior as a finite set of states, events that trigger transitions, and actions associated with them.",
        "links": [
          {
            "href": "wiki:Finite-state machine"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "safety interlock",
        "key scanning"
      ]
    },
    {
      "id": "telemetry",
      "term": "telemetry",
      "clusters": [
        0,
        3
      ],
      "fact": "Telemetry connects sensing with communication and persistence by turning measurements into records or messages that can be monitored beyond the device that captured them.",
      "info": {
        "text": "The automated measurement and transmission of data from a local or remote device to another system for monitoring.",
        "links": [
          {
            "href": "wiki:Telemetry"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "calibration",
        "nonvolatile data logging"
      ]
    }
  ],
  "lenses": [
    {
      "id": "sense-decide-act",
      "prompt": "Which concepts form a physical signal path from measurement through decision to actuation?",
      "explanation": "An embedded control path samples a physical signal, corrects or interprets the measurement, makes a control decision, and drives an output. PWM and motor commutation are common ways the digital decision becomes physical action.",
      "targets": [
        "ADC sampling",
        "calibration",
        "threshold detection",
        "feedback control",
        "PWM output",
        "motor commutation"
      ],
      "reasons": {
        "ADC sampling": "It converts an analog measurement into numeric input for firmware.",
        "calibration": "It relates raw samples to trustworthy physical values.",
        "threshold detection": "It turns a measurement into a discrete condition that can trigger a decision.",
        "feedback control": "It decides how the output should change in response to measured behavior.",
        "PWM output": "It translates a commanded level into a timed digital waveform for a power stage or load.",
        "motor commutation": "It applies the output sequence needed to produce controlled motor torque and motion."
      }
    },
    {
      "id": "time-and-state",
      "prompt": "Which concepts depend on firmware responding in the right order and at the right time?",
      "explanation": "Embedded correctness is temporal as well as logical. Inputs must be checked often enough, displays refreshed regularly, unsafe transitions blocked, and system modes advanced in a deliberate order; timers and state machines provide the recurring structure.",
      "targets": [
        "sensor polling",
        "safety interlock",
        "key scanning",
        "display multiplexing",
        "timer interrupt",
        "finite-state machine"
      ],
      "reasons": {
        "sensor polling": "Polling works only when firmware revisits the sensor at a suitable interval.",
        "safety interlock": "It must prevent or force a transition before an unsafe action proceeds.",
        "key scanning": "Rows and columns must be driven and sampled in a defined sequence.",
        "display multiplexing": "Segments or digits must be refreshed rapidly and repeatedly to appear continuously lit.",
        "timer interrupt": "It gives periodic work a predictable execution point.",
        "finite-state machine": "It makes the permitted order of modes and transitions explicit."
      }
    },
    {
      "id": "from-sample-to-record",
      "prompt": "Which concepts help turn a sampled value into data that can be exchanged or retained?",
      "explanation": "A measurement becomes useful beyond the MCU when firmware packages it according to an interface or bus protocol, transmits it as telemetry, or writes it to nonvolatile storage. The exact route changes, but representation and persistence are always designed rather than automatic.",
      "targets": [
        "ADC sampling",
        "UART framing",
        "I2C transactions",
        "CAN messaging",
        "nonvolatile data logging",
        "telemetry"
      ],
      "reasons": {
        "ADC sampling": "It creates the initial digital representation of an analog signal.",
        "UART framing": "It packages bytes with timing and framing information for asynchronous serial transfer.",
        "I2C transactions": "They organize addressed reads and writes between devices on a shared board-level bus.",
        "CAN messaging": "It packages data into prioritized messages for a robust shared network.",
        "nonvolatile data logging": "It preserves selected data after power is removed.",
        "telemetry": "It gives the measurement a destination beyond the local device."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "circuit-theory-basics",
        "reason": "Review the voltage, current, component, and network ideas behind sensor inputs and actuator outputs."
      },
      {
        "id": "microcontroller-families",
        "reason": "Compare the AVR, PIC, MSP430, and STM32 portfolios that can implement these recurring embedded-system jobs."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "A temperature-controlled fan",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A microcontroller in a fan controller has several jobs with different deadlines. It can poll a sensor, sample an analog voltage with an analog-to-digital converter and calibrate the reading into temperature units. Threshold detection decides when the reading crosses a limit. A timer interrupt can keep sampling regular even while the main program updates a display.\n\nPulse-width modulation (PWM) varies the fraction of each cycle for which an output is active. A controller can use it to request a fan speed, then use feedback from measured speed to correct the request. Motor commutation sequences motor phases, and a safety interlock can inhibit operation in a fault state. A finite-state machine makes transitions among idle, running and fault explicit.\n\nKey scanning and capacitive touch accept user input. Display multiplexing shares drive lines over time, while an audible alert calls attention to a fault. I2C transactions can read a local sensor, UART framing carries serial data, and CAN messages can connect devices on a shared bus. Telemetry reports conditions elsewhere. Nonvolatile logging preserves selected readings across power loss."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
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
      "puzzleId": "microcontroller-applications",
      "puzzleRevision": "fnv1a32:671da2de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ADC sampling": {
          "x": 464.89,
          "y": 156.88,
          "pinned": false
        },
        "term:sensor polling": {
          "x": 548.43,
          "y": 57.41,
          "pinned": false
        },
        "term:calibration": {
          "x": 422.38,
          "y": 44.19,
          "pinned": false
        },
        "term:threshold detection": {
          "x": 604.41,
          "y": 198.66,
          "pinned": false
        },
        "term:PWM output": {
          "x": 274.53,
          "y": 449.64,
          "pinned": false
        },
        "term:motor commutation": {
          "x": 201.76,
          "y": 561.01,
          "pinned": false
        },
        "term:feedback control": {
          "x": 398.53,
          "y": 410.96,
          "pinned": false
        },
        "term:safety interlock": {
          "x": 353.48,
          "y": 552.78,
          "pinned": false
        },
        "term:key scanning": {
          "x": 661.24,
          "y": 519.12,
          "pinned": false
        },
        "term:display multiplexing": {
          "x": 608.01,
          "y": 380.18,
          "pinned": false
        },
        "term:capacitive touch": {
          "x": 789.79,
          "y": 564.11,
          "pinned": false
        },
        "term:audible alert": {
          "x": 751.51,
          "y": 430.13,
          "pinned": false
        },
        "term:UART framing": {
          "x": 270.78,
          "y": 332.41,
          "pinned": false
        },
        "term:I2C transactions": {
          "x": 154.1,
          "y": 262.14,
          "pinned": false
        },
        "term:CAN messaging": {
          "x": 164.28,
          "y": 401.11,
          "pinned": false
        },
        "term:nonvolatile data logging": {
          "x": 304.45,
          "y": 174.57,
          "pinned": false
        },
        "term:timer interrupt": {
          "x": 478.5,
          "y": 289.23,
          "pinned": false
        },
        "term:finite-state machine": {
          "x": 512.59,
          "y": 525.69,
          "pinned": false
        },
        "term:telemetry": {
          "x": 313.43,
          "y": 23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3157.57,
        "score": 3157.5671819252098
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:41:08.174Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "microcontroller-applications",
      "puzzleRevision": "fnv1a32:671da2de",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 234.45,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 561.55,
          "pinned": false
        },
        "cluster:2": {
          "x": 801.3,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 248.7,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:timer interrupt": {
          "x": 591.23,
          "y": 408.72,
          "pinned": false
        },
        "term:finite-state machine": {
          "x": 759.31,
          "y": 575.94,
          "pinned": false
        },
        "term:telemetry": {
          "x": 460.39,
          "y": 389.77,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "ADC sampling",
          "sensor polling",
          "calibration",
          "threshold detection"
        ],
        "cluster:1": [
          "PWM output",
          "motor commutation",
          "feedback control",
          "safety interlock"
        ],
        "cluster:2": [
          "key scanning",
          "display multiplexing",
          "capacitive touch",
          "audible alert"
        ],
        "cluster:3": [
          "UART framing",
          "I2C transactions",
          "CAN messaging",
          "nonvolatile data logging"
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
        "totalLength": 422.77860946394145
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:41:10.245Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "microcontroller-applications",
      "puzzleRevision": "fnv1a32:671da2de",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ADC sampling": {
          "x": 508.65,
          "y": 406.84
        },
        "term:sensor polling": {
          "x": 685.87,
          "y": 598
        },
        "term:calibration": {
          "x": 399.39,
          "y": 466.72
        },
        "term:threshold detection": {
          "x": 337.98,
          "y": 598
        },
        "term:PWM output": {
          "x": 838.33,
          "y": 230.99
        },
        "term:motor commutation": {
          "x": 886.45,
          "y": 437.61
        },
        "term:feedback control": {
          "x": 652.23,
          "y": 456.21
        },
        "term:safety interlock": {
          "x": 703.76,
          "y": 197.23
        },
        "term:key scanning": {
          "x": 572.31,
          "y": 149.23
        },
        "term:display multiplexing": {
          "x": 459.47,
          "y": 251.67
        },
        "term:capacitive touch": {
          "x": 263.08,
          "y": 22
        },
        "term:audible alert": {
          "x": 590.54,
          "y": 22
        },
        "term:UART framing": {
          "x": 68.41,
          "y": 443.85
        },
        "term:I2C transactions": {
          "x": 77.43,
          "y": 303.93
        },
        "term:CAN messaging": {
          "x": 82.38,
          "y": 160.55
        },
        "term:nonvolatile data logging": {
          "x": 233.71,
          "y": 443.84
        },
        "term:timer interrupt": {
          "x": 609.21,
          "y": 313.12
        },
        "term:finite-state machine": {
          "x": 745.36,
          "y": 37.37
        },
        "term:telemetry": {
          "x": 364.03,
          "y": 358.1
        },
        "cluster:0": {
          "x": 519.76,
          "y": 570.09
        },
        "cluster:1": {
          "x": 759.1,
          "y": 342.81
        },
        "cluster:2": {
          "x": 432.04,
          "y": 66.53
        },
        "cluster:3": {
          "x": 254.7,
          "y": 225.71
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:41:12.254Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:41:06.129Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
