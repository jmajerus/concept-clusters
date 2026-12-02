// Generated from content/puzzles/microcontroller-families.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "microcontroller-families",
  "title": "Microcontroller Families",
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
    "text": "Microcontroller family names identify related processor cores, memories, peripherals, tools, and migration paths—but similarly named portfolios can still span several architectures and performance levels.",
    "links": [
      {
        "href": "wiki:Microcontroller"
      }
    ]
  },
  "clusters": [
    {
      "id": "avr-families",
      "name": "AVR families",
      "color": "teal",
      "fact": "AVR is Microchip's code-efficient 8-bit MCU architecture; the familiar ATtiny and ATmega lines now sit beside newer AVR Dx and analog-focused AVR EA families.",
      "terms": [
        "ATtiny",
        "ATmega",
        "AVR Dx",
        "AVR EA"
      ],
      "seeds": [
        "ATtiny",
        "ATmega"
      ],
      "termInfo": {
        "ATtiny": {
          "text": "A group of compact 8-bit AVR microcontrollers intended for designs with modest memory and pin-count needs.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/products/microcontrollers/8-bit-mcus/avr-mcus"
            }
          ]
        },
        "ATmega": {
          "text": "A widely used group of 8-bit AVR microcontrollers, including devices associated with early Arduino boards.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/products/microcontrollers/8-bit-mcus/avr-mcus"
            }
          ]
        },
        "AVR Dx": {
          "text": "A newer set of AVR families whose letter identifies the series, such as DA, DB, DD, or DU.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/application-notes/an3731"
            }
          ]
        },
        "AVR EA": {
          "text": "An AVR family emphasizing integrated analog sensing and real-time control peripherals.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/products/microcontrollers/8-bit-mcus/avr-mcus/avr-ea"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.microchip.com/en-us/products/microcontrollers/8-bit-mcus/avr-mcus"
          }
        ]
      }
    },
    {
      "id": "pic-families",
      "name": "PIC families",
      "color": "blue",
      "fact": "The PIC name covers a broad Microchip portfolio: PIC16 and PIC18 are 8-bit families, PIC24 is 16-bit, and PIC32 extends the line into several 32-bit architectures.",
      "terms": [
        "PIC16",
        "PIC18",
        "PIC24",
        "PIC32"
      ],
      "seeds": [
        "PIC16",
        "PIC18"
      ],
      "termInfo": {
        "PIC16": {
          "text": "A large group of 8-bit PIC microcontrollers traditionally associated with Microchip's mid-range cores.",
          "links": [
            {
              "href": "https://developerhelp.microchip.com/xwiki/bin/view/products/mcu-mpu/8bit-pic/"
            }
          ]
        },
        "PIC18": {
          "text": "Microchip's high-performance 8-bit PIC family, designed with a larger instruction word and richer device options than earlier PIC cores.",
          "links": [
            {
              "href": "https://developerhelp.microchip.com/xwiki/bin/view/products/mcu-mpu/8bit-pic/"
            }
          ]
        },
        "PIC24": {
          "text": "A family of general-purpose 16-bit PIC microcontrollers.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/products/microcontrollers/16-bit-mcus"
            }
          ]
        },
        "PIC32": {
          "text": "A 32-bit PIC portfolio that includes both MIPS-based families and Arm Cortex-M-based PIC32C families.",
          "links": [
            {
              "href": "https://www.microchip.com/en-us/products/microcontrollers/32-bit-mcus"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.microchip.com/en-us/products/microcontrollers/pic-mcus"
          }
        ]
      }
    },
    {
      "id": "msp430-families",
      "name": "MSP430 families",
      "color": "amber",
      "fact": "Texas Instruments' MSP430 platform is built around 16-bit, ultra-low-power mixed-signal MCUs; its series names distinguish memory technology and peripheral or application focus.",
      "terms": [
        "MSP430G",
        "MSP430F",
        "MSP430FR",
        "MSP430i"
      ],
      "seeds": [
        "MSP430G",
        "MSP430FR"
      ],
      "termInfo": {
        "MSP430G": {
          "text": "A value-oriented MSP430 series familiar from early LaunchPad development kits.",
          "links": [
            {
              "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/low-power/overview.html"
            }
          ]
        },
        "MSP430F": {
          "text": "Flash-memory MSP430 devices spanning general-purpose and application-specific configurations.",
          "links": [
            {
              "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/low-power/overview.html"
            }
          ]
        },
        "MSP430FR": {
          "text": "MSP430 devices that use nonvolatile ferroelectric RAM (FRAM) instead of Flash for program and data storage.",
          "links": [
            {
              "href": "https://www.ti.com/lit/an/slaa649g/slaa649g.pdf"
            }
          ]
        },
        "MSP430i": {
          "text": "An MSP430 series oriented toward sensing and metrology, including devices with high-resolution sigma-delta converters.",
          "links": [
            {
              "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/sensing/overview.html"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.ti.com/product-category/microcontrollers-processors/mcus/low-power/overview.html"
          }
        ]
      }
    },
    {
      "id": "stm32-families",
      "name": "STM32 families",
      "color": "magenta",
      "fact": "STMicroelectronics organizes its 32-bit Arm Cortex-M MCU portfolio by series: STM32F is broad and established, STM32G is mainstream, STM32H emphasizes performance, and STM32L emphasizes low power.",
      "terms": [
        "STM32F",
        "STM32G",
        "STM32H",
        "STM32L"
      ],
      "seeds": [
        "STM32F",
        "STM32L"
      ],
      "termInfo": {
        "STM32F": {
          "text": "A broad set of STM32 series ranging from entry-level to high-performance general-purpose MCUs.",
          "links": [
            {
              "href": "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html"
            }
          ]
        },
        "STM32G": {
          "text": "Mainstream STM32 series that include economical general-purpose and mixed-signal control devices.",
          "links": [
            {
              "href": "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html"
            }
          ]
        },
        "STM32H": {
          "text": "High-performance STM32 series designed for compute-intensive real-time embedded applications.",
          "links": [
            {
              "href": "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html"
            }
          ]
        },
        "STM32L": {
          "text": "Ultra-low-power STM32 series designed for energy-constrained embedded products.",
          "links": [
            {
              "href": "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "8-bit-core",
      "term": "8-bit core",
      "clusters": [
        0,
        1
      ],
      "fact": "An 8-bit core connects the AVR and PIC portfolios: current AVR MCUs use 8-bit AVR cores, while PIC16 and PIC18 are two major 8-bit branches of the wider PIC name.",
      "info": {
        "text": "A processor core whose native data path and general-purpose operations are organized primarily around eight-bit values.",
        "links": [
          {
            "href": "https://www.microchip.com/en-us/products/microcontrollers/8-bit-mcus"
          }
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "16-bit-core",
      "term": "16-bit core",
      "clusters": [
        1,
        2
      ],
      "fact": "A 16-bit core connects PIC24 with MSP430: PIC24 is the 16-bit branch of the PIC portfolio, while the MSP430 platform is defined around a 16-bit architecture.",
      "info": {
        "text": "A processor core designed to operate natively on sixteen-bit data values and registers.",
        "links": [
          {
            "href": "wiki:16-bit computing"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "PIC24",
        null
      ]
    },
    {
      "id": "arm-cortex-m",
      "term": "Arm Cortex-M",
      "clusters": [
        1,
        3
      ],
      "fact": "Arm Cortex-M connects the two 32-bit portfolios: PIC32C families use Cortex-M cores, while the STM32 MCU range is built around multiple Cortex-M core generations.",
      "info": {
        "text": "Arm's family of processor cores designed for deeply embedded, real-time microcontroller applications.",
        "links": [
          {
            "href": "https://www.arm.com/products/silicon-ip-cpu/cortex-m"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "PIC32",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "pic-spans-word-sizes",
      "prompt": "Which concepts show why the PIC name alone does not identify one processor word size or core architecture?",
      "explanation": "PIC is a portfolio name rather than one CPU architecture. PIC16 belongs to its 8-bit range, PIC24 is 16-bit, and PIC32 includes multiple 32-bit branches—including PIC32C devices built around Arm Cortex-M cores.",
      "targets": [
        "PIC16",
        "PIC24",
        "PIC32",
        "8-bit core",
        "16-bit core",
        "Arm Cortex-M"
      ],
      "reasons": {
        "PIC16": "It represents an 8-bit branch of the PIC portfolio.",
        "PIC24": "It represents the portfolio's general-purpose 16-bit branch.",
        "PIC32": "It identifies 32-bit PIC families rather than a single implementation of one core.",
        "8-bit core": "It connects PIC16 and PIC18 to the processor width they use.",
        "16-bit core": "It distinguishes PIC24 from the 8-bit PIC branches.",
        "Arm Cortex-M": "It identifies the architecture used by PIC32C, one branch within the wider PIC32 name."
      }
    },
    {
      "id": "cortex-m-portfolios",
      "prompt": "Which concepts form the puzzle's comparison between 32-bit portfolios that include Arm Cortex-M devices?",
      "explanation": "STM32 families are organized around Arm Cortex-M cores across mainstream, performance, and low-power series. PIC32 is broader: its PIC32C branch uses Cortex-M, while other PIC32 families use different 32-bit architectures. The shared bridge therefore signals overlap, not interchangeability.",
      "targets": [
        "PIC32",
        "STM32F",
        "STM32G",
        "STM32H",
        "STM32L",
        "Arm Cortex-M"
      ],
      "reasons": {
        "PIC32": "Its PIC32C branch supplies the PIC side of the Cortex-M comparison.",
        "STM32F": "It is a broad, established group of Cortex-M-based STM32 series.",
        "STM32G": "It represents mainstream and mixed-signal Cortex-M STM32 devices.",
        "STM32H": "It represents the high-performance end of the Cortex-M-based STM32 range.",
        "STM32L": "It represents low-power Cortex-M STM32 devices.",
        "Arm Cortex-M": "It is the shared processor-core family that makes the cross-portfolio comparison possible."
      }
    },
    {
      "id": "suffix-signals-specialization",
      "prompt": "Which family labels use their suffix to signal a particular memory technology or application emphasis?",
      "explanation": "Family suffixes often compress a design priority into the part name: AVR EA emphasizes analog sensing, MSP430FR identifies FRAM, MSP430i targets sensing and metrology, STM32H emphasizes high performance, and STM32L emphasizes low power. The exact feature set still depends on the individual device.",
      "targets": [
        "AVR EA",
        "MSP430FR",
        "MSP430i",
        "STM32H",
        "STM32L"
      ],
      "reasons": {
        "AVR EA": "The EA family is positioned around integrated analog sensing and real-time control.",
        "MSP430FR": "FR identifies MSP430 devices whose nonvolatile memory is FRAM rather than Flash.",
        "MSP430i": "The i series is associated with sensing and metrology-oriented mixed-signal peripherals.",
        "STM32H": "H identifies STM32's high-performance series grouping.",
        "STM32L": "L identifies STM32's ultra-low-power series grouping."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "circuit-theory-basics",
        "reason": "Review the quantities, components, and laws that determine how a microcontroller interacts electrically with the rest of a circuit."
      },
      {
        "id": "microcontroller-applications",
        "reason": "Move from identifying MCU portfolios to the sensing, control, interface, and communication jobs their peripherals and firmware perform."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Reading a microcontroller family name",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine replacing the controller on a small instrument. A family name narrows the search, but instruction set, peripherals, memory and package determine what the replacement actually entails. An 8-bit core can manipulate a wider measurement by processing it in parts. Core width alone says little about analog accuracy or battery life.\n\nATtiny and ATmega are AVR lines, as are AVR Dx and AVR EA. They share an 8-bit architectural heritage. The PIC name spans more architectures. PIC16 and PIC18 are 8-bit families despite their numerals, PIC24 is 16-bit, and PIC32 denotes 32-bit lines. Reading a product number as a word size can therefore lead to the wrong conclusion.\n\nThe MSP430G, MSP430F, MSP430FR and MSP430i lines belong to the MSP430 family with a 16-bit core architecture. FR devices illustrate how memory technology can distinguish relatives. The STM32F, G, H and L lines use Arm Cortex-M cores, but their peripheral and power characteristics vary. For the instrument, start with requirements such as retaining settings and sampling a sensor. Then check the particular part's memory, converter, pins and software compatibility."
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
      "puzzleId": "microcontroller-families",
      "puzzleRevision": "fnv1a32:a4bd37bd",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ATtiny": {
          "x": 487.61,
          "y": 194.26,
          "pinned": false
        },
        "term:ATmega": {
          "x": 411.8,
          "y": 154.09,
          "pinned": false
        },
        "term:AVR Dx": {
          "x": 480.25,
          "y": 102.37,
          "pinned": false
        },
        "term:AVR EA": {
          "x": 556.06,
          "y": 142.53,
          "pinned": false
        },
        "term:PIC16": {
          "x": 478.59,
          "y": 433.76,
          "pinned": false
        },
        "term:PIC18": {
          "x": 477.52,
          "y": 513.25,
          "pinned": false
        },
        "term:PIC24": {
          "x": 546.9,
          "y": 474.43,
          "pinned": false
        },
        "term:PIC32": {
          "x": 409.22,
          "y": 472.57,
          "pinned": false
        },
        "term:MSP430G": {
          "x": 695.88,
          "y": 327.11,
          "pinned": false
        },
        "term:MSP430F": {
          "x": 723.15,
          "y": 239.14,
          "pinned": false
        },
        "term:MSP430FR": {
          "x": 789.16,
          "y": 307.8,
          "pinned": false
        },
        "term:MSP430i": {
          "x": 755.83,
          "y": 397.03,
          "pinned": false
        },
        "term:STM32F": {
          "x": 236.04,
          "y": 343.23,
          "pinned": false
        },
        "term:STM32G": {
          "x": 164.78,
          "y": 391.02,
          "pinned": false
        },
        "term:STM32H": {
          "x": 157.72,
          "y": 305.51,
          "pinned": false
        },
        "term:STM32L": {
          "x": 228.98,
          "y": 257.73,
          "pinned": false
        },
        "term:8-bit core": {
          "x": 481.28,
          "y": 312.47,
          "pinned": false
        },
        "term:16-bit core": {
          "x": 640.66,
          "y": 416.06,
          "pinned": false
        },
        "term:Arm Cortex-M": {
          "x": 309.51,
          "y": 419.69,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2060.33,
        "score": 2060.3290223802437
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:49.535Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "microcontroller-families",
      "puzzleRevision": "fnv1a32:a4bd37bd",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 585.69,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 210.31,
          "pinned": false
        },
        "cluster:2": {
          "x": 223.29,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 826.71,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:8-bit core": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:16-bit core": {
          "x": 374.14,
          "y": 304.15,
          "pinned": false
        },
        "term:Arm Cortex-M": {
          "x": 675.86,
          "y": 304.15,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "ATtiny",
          "ATmega",
          "AVR Dx",
          "AVR EA"
        ],
        "cluster:1": [
          "PIC16",
          "PIC18",
          "PIC24",
          "PIC32"
        ],
        "cluster:2": [
          "MSP430G",
          "MSP430F",
          "MSP430FR",
          "MSP430i"
        ],
        "cluster:3": [
          "STM32F",
          "STM32G",
          "STM32H",
          "STM32L"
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
        "totalLength": 463.06560102885175
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:40:51.592Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "microcontroller-families",
      "puzzleRevision": "fnv1a32:a4bd37bd",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ATtiny": {
          "x": 766.37,
          "y": 193.72
        },
        "term:ATmega": {
          "x": 820.84,
          "y": 265.11
        },
        "term:AVR Dx": {
          "x": 820.83,
          "y": 354.91
        },
        "term:AVR EA": {
          "x": 766.3,
          "y": 426.25
        },
        "term:PIC16": {
          "x": 421.11,
          "y": 22
        },
        "term:PIC18": {
          "x": 545.09,
          "y": 22
        },
        "term:PIC24": {
          "x": 380.82,
          "y": 133.25
        },
        "term:PIC32": {
          "x": 482.37,
          "y": 212.9
        },
        "term:MSP430G": {
          "x": 198.85,
          "y": 431.59
        },
        "term:MSP430F": {
          "x": 134.02,
          "y": 360.66
        },
        "term:MSP430FR": {
          "x": 133.89,
          "y": 261.41
        },
        "term:MSP430i": {
          "x": 199.68,
          "y": 187.1
        },
        "term:STM32F": {
          "x": 614.79,
          "y": 597.3
        },
        "term:STM32G": {
          "x": 525,
          "y": 598
        },
        "term:STM32H": {
          "x": 435.18,
          "y": 598
        },
        "term:STM32L": {
          "x": 345.39,
          "y": 597.49
        },
        "term:8-bit core": {
          "x": 583.23,
          "y": 207.06
        },
        "term:16-bit core": {
          "x": 382.53,
          "y": 235.63
        },
        "term:Arm Cortex-M": {
          "x": 479.97,
          "y": 318.41
        },
        "cluster:0": {
          "x": 685.04,
          "y": 310.07
        },
        "cluster:1": {
          "x": 483.14,
          "y": 107.36
        },
        "cluster:2": {
          "x": 272.44,
          "y": 311.85
        },
        "cluster:3": {
          "x": 480.04,
          "y": 492.34
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:40:53.699Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:40:47.218Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
