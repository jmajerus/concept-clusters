// Generated from content/puzzles/math-foundations.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "math-foundations",
  "title": "Math foundations",
  "category": "math",
  "info": {
    "citations": [
      {
        "title": "Good Math: A Geek’s Guide to the Beauty of Numbers, Logic, and Computation",
        "author": "Chu-Carroll, Mark C.",
        "publisher": "Pragmatic Bookshelf",
        "year": "2013",
        "pages": "Chapter 3",
        "url": "https://pragprog.com/titles/mcmath/good-math/"
      },
      {
        "title": "Rational and Irrational Numbers",
        "author": "OpenStax",
        "publisher": "Prealgebra 2e",
        "year": "2020",
        "url": "https://openstax.org/books/prealgebra-2e/pages/7-1-rational-and-irrational-numbers"
      },
      {
        "title": "Math Models and Geometry",
        "author": "OpenStax",
        "publisher": "Prealgebra 2e",
        "year": "2020",
        "url": "https://openstax.org/books/prealgebra-2e/pages/9-introduction"
      },
      {
        "title": "The International System of Units (SI)",
        "author": "Bureau International des Poids et Mesures",
        "publisher": "BIPM",
        "year": "2019",
        "pages": "9th edition",
        "url": "https://www.bipm.org/en/si-brochure-9"
      }
    ]
  },
  "clusters": [
    {
      "id": "number-systems",
      "name": "Number systems",
      "color": "teal",
      "fact": "Integers include the counting numbers, their negatives, and zero. A rational quantity can often be represented in more than one way, such as the fraction 3/4 and the decimal 0.75.",
      "terms": [
        "integers",
        "fractions",
        "decimals",
        "negative numbers"
      ],
      "seeds": [
        "integers",
        "fractions"
      ],
      "termInfo": {
        "integers": {
          "links": [
            {
              "href": "wiki:Integer"
            }
          ]
        },
        "fractions": {
          "links": [
            {
              "href": "wiki:Fraction"
            }
          ]
        },
        "decimals": {
          "links": [
            {
              "href": "wiki:Decimal"
            }
          ]
        },
        "negative numbers": {
          "text": "Numbers less than zero, extending the number line in the opposite direction from positive numbers.",
          "links": [
            {
              "href": "wiki:Negative number"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Number"
          }
        ]
      }
    },
    {
      "id": "geometry",
      "name": "Geometry",
      "color": "blue",
      "fact": "Geometry studies shapes and the space they occupy.",
      "terms": [
        "angles",
        "polygons",
        "circles",
        "symmetry"
      ],
      "seeds": [
        "angles",
        "polygons"
      ],
      "termInfo": {
        "angles": {
          "text": "The figure formed by two rays sharing an endpoint, measured by how much one would need to rotate to meet the other.",
          "links": [
            {
              "href": "wiki:Angle"
            }
          ]
        },
        "polygons": {
          "links": [
            {
              "href": "wiki:Polygon"
            }
          ]
        },
        "circles": {
          "links": [
            {
              "href": "wiki:Circle"
            }
          ]
        },
        "symmetry": {
          "text": "A shape's property of looking the same after being reflected, rotated, or otherwise transformed.",
          "links": [
            {
              "href": "wiki:Symmetry"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Geometry"
          }
        ]
      }
    },
    {
      "id": "measurement",
      "name": "Measurement",
      "color": "amber",
      "fact": "Measurement assigns numbers to real-world quantities using units.",
      "terms": [
        "length",
        "mass",
        "time",
        "volume"
      ],
      "seeds": [
        "length",
        "mass"
      ],
      "termInfo": {
        "length": {
          "links": [
            {
              "href": "wiki:Length"
            }
          ]
        },
        "mass": {
          "links": [
            {
              "href": "wiki:Mass"
            }
          ]
        },
        "time": {
          "links": [
            {
              "href": "wiki:Time"
            }
          ]
        },
        "volume": {
          "text": "The amount of three-dimensional space a shape or object occupies.",
          "links": [
            {
              "href": "wiki:Volume"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Measurement"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "pi",
      "term": "pi",
      "clusters": [
        0,
        1
      ],
      "fact": "Pi is the irrational constant equal to a circle’s circumference divided by its diameter in plane geometry.",
      "info": {
        "links": [
          {
            "href": "wiki:Pi"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "circles"
      ]
    },
    {
      "id": "area",
      "term": "area",
      "clusters": [
        1,
        2
      ],
      "fact": "Area bridges the two: measuring the space inside a shape links geometry to measurement.",
      "info": {
        "links": [
          {
            "href": "wiki:Area"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "length"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Numbers, shapes, and units",
    "summary": "Connect different representations of quantity with geometric relationships and measurement.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose you want a cover for a round table. You need numbers to express its size, geometry to relate its dimensions, and units to say what those numbers mean.\n\n**Integers** are zero, the counting numbers, and their negatives. Negative numbers can record a direction relative to a reference, such as a shelf 2 centimeters below a marked level. **Fractions** express ratios, and **decimals** express place values. The fraction 3/4 and the decimal 0.75 name the same quantity. Numbers that can be written as a ratio of integers are **rational**. Some numbers, including **π**, are irrational. Their decimal expansions never terminate or repeat in a fixed pattern.\n\nIn **geometry**, an **angle** measures how far one ray turns from another. **Polygons** enclose a region with straight sides. A **circle** consists of points at the same distance from its center. A shape has **symmetry** when a transformation, such as reflection or rotation, leaves it looking the same. The circumference of a circle is π times its diameter. That relationship holds whether the table is measured in meters or inches.\n\n**Measurement** pairs a number with a unit. Length measures distance, **area** measures the size of a surface in square units, and **volume** measures three-dimensional space in cubic units. **Mass** and **time** are separate quantities, commonly measured in kilograms and seconds. A table 1 meter across is 100 centimeters across. The tabletop has an area of about 0.79 square meters. Calculating its volume would also require knowing its thickness. The geometry stays the same as the units change."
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
      "puzzleId": "math-foundations",
      "puzzleRevision": "fnv1a32:6dafa52e",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:integers": {
          "x": 141.74,
          "y": 308.13,
          "pinned": false
        },
        "term:fractions": {
          "x": 69.83,
          "y": 236.41,
          "pinned": false
        },
        "term:decimals": {
          "x": 47.2,
          "y": 335.4,
          "pinned": false
        },
        "term:negative numbers": {
          "x": 189.28,
          "y": 194.04,
          "pinned": false
        },
        "term:angles": {
          "x": 383.7,
          "y": 319.02,
          "pinned": false
        },
        "term:polygons": {
          "x": 417.35,
          "y": 404.75,
          "pinned": false
        },
        "term:circles": {
          "x": 297.96,
          "y": 295.33,
          "pinned": false
        },
        "term:symmetry": {
          "x": 320.41,
          "y": 387.9,
          "pinned": false
        },
        "term:length": {
          "x": 455.2,
          "y": 157.7,
          "pinned": false
        },
        "term:mass": {
          "x": 458.34,
          "y": 78.27,
          "pinned": false
        },
        "term:time": {
          "x": 522,
          "y": 114.39,
          "pinned": false
        },
        "term:volume": {
          "x": 533.37,
          "y": 193.07,
          "pinned": false
        },
        "term:pi": {
          "x": 220.03,
          "y": 294.13,
          "pinned": false
        },
        "term:area": {
          "x": 450.73,
          "y": 254.23,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1463.53,
        "score": 1463.5302324485385
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:20:46.461Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "math-foundations",
      "puzzleRevision": "fnv1a32:6dafa52e",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 699.06,
          "y": 251.29,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 451.42,
          "pinned": false
        },
        "cluster:2": {
          "x": 260.94,
          "y": 251.29,
          "pinned": false
        }
      },
      "bridges": {
        "term:pi": {
          "x": 589.53,
          "y": 351.36,
          "pinned": false
        },
        "term:area": {
          "x": 370.47,
          "y": 351.36,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "integers",
          "fractions",
          "decimals",
          "negative numbers"
        ],
        "cluster:1": [
          "angles",
          "polygons",
          "circles",
          "symmetry"
        ],
        "cluster:2": [
          "length",
          "mass",
          "time",
          "volume"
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
        "totalLength": 173.31614296966828
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:20:48.655Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "math-foundations",
      "puzzleRevision": "fnv1a32:6dafa52e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:integers": {
          "x": 308.89,
          "y": 558.77
        },
        "term:fractions": {
          "x": 207.73,
          "y": 528.68
        },
        "term:decimals": {
          "x": 130.51,
          "y": 456.73
        },
        "term:negative numbers": {
          "x": 178.16,
          "y": 338.36
        },
        "term:angles": {
          "x": 380.34,
          "y": 22
        },
        "term:polygons": {
          "x": 478.28,
          "y": 22
        },
        "term:circles": {
          "x": 422.6,
          "y": 202.88
        },
        "term:symmetry": {
          "x": 580.69,
          "y": 22
        },
        "term:length": {
          "x": 525.81,
          "y": 391.16
        },
        "term:mass": {
          "x": 669.24,
          "y": 568.68
        },
        "term:time": {
          "x": 587.09,
          "y": 598
        },
        "term:volume": {
          "x": 479.55,
          "y": 598
        },
        "term:pi": {
          "x": 382.77,
          "y": 272.66
        },
        "term:area": {
          "x": 512.41,
          "y": 304.61
        },
        "cluster:0": {
          "x": 304.07,
          "y": 413.25
        },
        "cluster:1": {
          "x": 482.97,
          "y": 124.11
        },
        "cluster:2": {
          "x": 543.53,
          "y": 504.78
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:20:51.186Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:20:43.757Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
