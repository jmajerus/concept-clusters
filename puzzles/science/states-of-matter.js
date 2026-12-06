// Generated from content/puzzles/states-of-matter.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "states-of-matter",
  "title": "States of matter",
  "category": "science",
  "info": {
    "citations": [
      {
        "title": "Properties of Liquids",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-2-properties-of-liquids"
      },
      {
        "title": "Phase Transitions",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions"
      },
      {
        "title": "The Kinetic-Molecular Theory",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory"
      },
      {
        "title": "The Solid State of Matter",
        "author": "Paul Flowers et al.",
        "publisher": "OpenStax",
        "year": "2019",
        "url": "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
      }
    ]
  },
  "clusters": [
    {
      "id": "solid",
      "name": "Solid",
      "color": "teal",
      "fact": "Particles in a solid usually move around relatively fixed positions, giving it a definite shape and nearly fixed volume under ordinary conditions.",
      "terms": [
        "fixed shape",
        "crystal",
        "rigid"
      ],
      "seeds": [
        "fixed shape",
        "crystal"
      ],
      "termInfo": {
        "fixed shape": {
          "text": "A solid's particles are packed too tightly to move past one another, so the material holds its shape without a container.",
          "links": [
            {
              "href": "wiki:Solid"
            }
          ]
        },
        "crystal": {
          "links": [
            {
              "href": "wiki:Crystal"
            }
          ]
        },
        "rigid": {
          "text": "How strongly a material resists changing shape under an applied force.",
          "links": [
            {
              "href": "wiki:Stiffness"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Solid"
          }
        ]
      }
    },
    {
      "id": "liquid",
      "name": "Liquid",
      "color": "blue",
      "fact": "The nearby particles in a liquid can move past one another, letting it flow and take the shape of its container while keeping nearly the same volume.",
      "terms": [
        "surface tension",
        "viscosity",
        "flow"
      ],
      "seeds": [
        "surface tension",
        "viscosity"
      ],
      "termInfo": {
        "surface tension": {
          "links": [
            {
              "href": "wiki:Surface tension"
            }
          ]
        },
        "viscosity": {
          "links": [
            {
              "href": "wiki:Viscosity"
            }
          ]
        },
        "flow": {
          "text": "The study of how liquids and gases move — what lets a liquid flow to take its container's shape.",
          "links": [
            {
              "href": "wiki:Fluid dynamics"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Liquid"
          }
        ]
      }
    },
    {
      "id": "gas",
      "name": "Gas",
      "color": "amber",
      "fact": "Gas particles move between collisions and are usually much farther apart than particles in liquids or solids. A gas spreads to fill the available space and is readily compressed.",
      "terms": [
        "pressure",
        "expansion",
        "compressible",
        "diffusion"
      ],
      "seeds": [
        "pressure",
        "expansion"
      ],
      "termInfo": {
        "pressure": {
          "links": [
            {
              "href": "wiki:Pressure"
            }
          ]
        },
        "expansion": {
          "text": "A material's tendency to increase in volume as it's heated — gases expand far more than solids or liquids.",
          "links": [
            {
              "href": "wiki:Thermal expansion"
            }
          ]
        },
        "compressible": {
          "links": [
            {
              "href": "wiki:Compressibility"
            }
          ]
        },
        "diffusion": {
          "text": "The gradual spreading of gas particles from an area of high concentration to low, without any outside push.",
          "links": [
            {
              "href": "wiki:Diffusion"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Gas"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "melting-point",
      "term": "melting point",
      "clusters": [
        0,
        1
      ],
      "fact": "For a pure substance at a specified pressure, the melting point is the temperature at which its solid and liquid phases can coexist in equilibrium.",
      "info": {
        "links": [
          {
            "href": "wiki:Melting point"
          }
        ]
      },
      "relationKind": "dynamic"
    },
    {
      "id": "boiling-point",
      "term": "boiling point",
      "clusters": [
        1,
        2
      ],
      "fact": "A liquid boils when its vapor pressure equals the external pressure and vapor bubbles can persist within it. Lower external pressure lowers the boiling point.",
      "info": {
        "links": [
          {
            "href": "wiki:Boiling point"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "pressure"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Why ice holds its shape and steam spreads out",
    "summary": "Explain the familiar states through particle motion, and see how temperature and pressure set phase boundaries.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Ice, liquid water, and water vapor contain the same kind of molecule. Their different properties come from the way molecules move and interact.\n\nIn a **solid**, nearby particles stay around relatively fixed positions. They can vibrate while the solid keeps its shape and roughly the same volume. In a **crystal**, such as ordinary ice, these positions follow a repeating pattern. Other solids, such as glass, can be rigid without that long-range order.\n\nIn a **liquid**, the particles stay close but can move past one another. The liquid **flows** and takes the shape of its container while keeping roughly the same volume. Its **viscosity** describes resistance to flow. **Surface tension** helps explain why drops of water tend to pull into rounded shapes.\n\nIn a **gas**, molecules are typically much farther apart and move between collisions. A gas spreads through the space available and is readily **compressible**. Its **pressure** comes from particles transferring momentum as they collide with surfaces. **Diffusion** gradually spreads a gas from regions of higher concentration into regions of lower concentration.\n\nFor a pure substance at a given pressure, the **melting point** is the temperature where the solid and liquid can coexist in equilibrium. At normal atmospheric pressure this is about 0 °C for water. At the **boiling point**, the liquid’s vapor pressure matches the external pressure, allowing vapor bubbles to persist in the liquid. Water boils at a lower temperature when the surrounding pressure is lower. Water can also evaporate from its surface below the boiling point."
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
      "puzzleId": "states-of-matter",
      "puzzleRevision": "fnv1a32:207ccd55",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:fixed shape": {
          "x": 436.97,
          "y": 281.08,
          "pinned": false
        },
        "term:crystal": {
          "x": 541.62,
          "y": 284.33,
          "pinned": false
        },
        "term:rigid": {
          "x": 498.04,
          "y": 358.23,
          "pinned": false
        },
        "term:surface tension": {
          "x": 310.45,
          "y": 56.72,
          "pinned": false
        },
        "term:viscosity": {
          "x": 431.22,
          "y": 30.43,
          "pinned": false
        },
        "term:flow": {
          "x": 207.92,
          "y": 23.29,
          "pinned": false
        },
        "term:pressure": {
          "x": 151.79,
          "y": 210.07,
          "pinned": false
        },
        "term:expansion": {
          "x": 50.35,
          "y": 205.82,
          "pinned": false
        },
        "term:compressible": {
          "x": 214.57,
          "y": 301.61,
          "pinned": false
        },
        "term:diffusion": {
          "x": 100.49,
          "y": 297.72,
          "pinned": false
        },
        "term:melting point": {
          "x": 391.62,
          "y": 166.1,
          "pinned": false
        },
        "term:boiling point": {
          "x": 263.01,
          "y": 184.39,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1588.61,
        "score": 1588.6051228821345
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:20.887Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "states-of-matter",
      "puzzleRevision": "fnv1a32:207ccd55",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 262.06,
          "y": 384.03,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 185.93,
          "pinned": false
        },
        "cluster:2": {
          "x": 697.94,
          "y": 384.03,
          "pinned": false
        }
      },
      "bridges": {
        "term:melting point": {
          "x": 371.03,
          "y": 284.98,
          "pinned": false
        },
        "term:boiling point": {
          "x": 540.93,
          "y": 304.88,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "fixed shape",
          "crystal",
          "rigid"
        ],
        "cluster:1": [
          "surface tension",
          "viscosity",
          "flow"
        ],
        "cluster:2": [
          "pressure",
          "expansion",
          "compressible",
          "diffusion"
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
        "totalLength": 232.5252529619271
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:23.092Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "states-of-matter",
      "puzzleRevision": "fnv1a32:207ccd55",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:fixed shape": {
          "x": 266.65,
          "y": 548.74
        },
        "term:crystal": {
          "x": 180.32,
          "y": 482.69
        },
        "term:rigid": {
          "x": 166.6,
          "y": 376.05
        },
        "term:surface tension": {
          "x": 199.37,
          "y": 156.59
        },
        "term:viscosity": {
          "x": 254.35,
          "y": 41.44
        },
        "term:flow": {
          "x": 350.71,
          "y": 22
        },
        "term:pressure": {
          "x": 582.21,
          "y": 351.3
        },
        "term:expansion": {
          "x": 794.12,
          "y": 367.58
        },
        "term:compressible": {
          "x": 783.73,
          "y": 485.27
        },
        "term:diffusion": {
          "x": 687.02,
          "y": 553.14
        },
        "term:melting point": {
          "x": 322.76,
          "y": 285.04
        },
        "term:boiling point": {
          "x": 490.61,
          "y": 276.67
        },
        "cluster:0": {
          "x": 302.77,
          "y": 412.58
        },
        "cluster:1": {
          "x": 343.17,
          "y": 157.62
        },
        "cluster:2": {
          "x": 657.5,
          "y": 412.43
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:21:25.699Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:21:18.355Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
