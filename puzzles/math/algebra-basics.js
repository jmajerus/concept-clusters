// Generated from content/puzzles/algebra-basics.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "algebra-basics",
  "title": "Algebra basics",
  "category": "math",
  "info": {
    "text": "Algebra turns quantities, relationships, and unknowns into symbols so they can be compared, solved, and represented.",
    "links": [
      {
        "href": "wiki:Algebra"
      }
    ],
    "citations": [
      {
        "title": "Algebra",
        "url": "https://en.wikipedia.org/wiki/Algebra"
      },
      {
        "title": "Equation",
        "url": "https://en.wikipedia.org/wiki/Equation"
      },
      {
        "title": "Function (mathematics)",
        "url": "https://en.wikipedia.org/wiki/Function_(mathematics)"
      }
    ]
  },
  "clusters": [
    {
      "id": "variables",
      "name": "Variables & expressions",
      "color": "teal",
      "fact": "Variables stand for quantities, while expressions combine variables, constants, coefficients, and operations into meaningful forms.",
      "terms": [
        "variable",
        "coefficient",
        "unknown",
        "constant",
        "term",
        "expression"
      ],
      "seeds": [
        "variable",
        "coefficient"
      ],
      "termInfo": {
        "unknown": {
          "text": "A quantity represented by a symbol whose value an equation is intended to determine.",
          "links": [
            {
              "href": "wiki:Equation"
            }
          ]
        },
        "coefficient": {
          "text": "The numerical factor multiplying a variable, such as 3 in 3x.",
          "links": [
            {
              "href": "wiki:Coefficient"
            }
          ]
        },
        "term": {
          "text": "A single piece of an expression, such as 3x or 7, combined with other pieces by addition or subtraction.",
          "links": [
            {
              "href": "wiki:Monomial"
            }
          ]
        },
        "expression": {
          "text": "A combination of numbers, variables, and operations; unlike an equation, it does not assert equality.",
          "links": [
            {
              "href": "wiki:Expression (mathematics)"
            }
          ]
        },
        "variable": {
          "text": "A symbol that can stand for an unknown or a changing quantity.",
          "links": [
            {
              "href": "wiki:Variable (mathematics)"
            }
          ]
        },
        "constant": {
          "text": "A fixed value that does not change within the expression or situation.",
          "links": [
            {
              "href": "wiki:Constant (mathematics)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Variable (mathematics)"
          }
        ]
      }
    },
    {
      "id": "equations",
      "name": "Equations",
      "color": "blue",
      "fact": "Equations assert that two expressions are equal; solving them preserves that equality while replacing equivalent forms.",
      "terms": [
        "balance",
        "inverse operation",
        "equals sign",
        "solution",
        "substitution"
      ],
      "seeds": [
        "balance",
        "inverse operation"
      ],
      "termInfo": {
        "balance": {
          "text": "The requirement that both sides of an equation remain equal after the same valid operation is applied to each.",
          "links": [
            {
              "href": "wiki:Equation"
            }
          ]
        },
        "inverse operation": {
          "text": "An operation that undoes another, such as subtraction undoing addition or division undoing multiplication.",
          "links": [
            {
              "href": "wiki:Inverse function"
            }
          ]
        },
        "solution": {
          "text": "A value, or set of values, that makes an equation true when substituted for its variable.",
          "links": [
            {
              "href": "wiki:Solution set"
            }
          ]
        },
        "equals sign": {
          "text": "The symbol =, which asserts that the expressions on its two sides have the same value.",
          "links": [
            {
              "href": "wiki:Equals sign"
            }
          ]
        },
        "substitution": {
          "text": "Replacing a variable with a number or expression to evaluate, check, or transform a statement.",
          "links": [
            {
              "href": "wiki:Substitution (logic)"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Equation"
          }
        ]
      }
    },
    {
      "id": "functions",
      "name": "Functions",
      "color": "amber",
      "fact": "Functions apply a rule to each allowed input and assign exactly one output, expressing dependence between quantities.",
      "terms": [
        "input",
        "output",
        "domain",
        "range",
        "rule",
        "ordered pair"
      ],
      "seeds": [
        "input",
        "output"
      ],
      "termInfo": {
        "input": {
          "text": "A value supplied to a function, often called the independent variable.",
          "links": [
            {
              "href": "wiki:Dependent and independent variables"
            }
          ]
        },
        "output": {
          "text": "The single value a function assigns to a given input, often called the dependent variable.",
          "links": [
            {
              "href": "wiki:Dependent and independent variables"
            }
          ]
        },
        "domain": {
          "text": "The full set of inputs a function is allowed to take.",
          "links": [
            {
              "href": "wiki:Domain of a function"
            }
          ]
        },
        "range": {
          "text": "The set of outputs a function actually produces for its allowed inputs.",
          "links": [
            {
              "href": "wiki:Range of a function"
            }
          ]
        },
        "rule": {
          "text": "The instruction that determines the output assigned to each input.",
          "links": [
            {
              "href": "wiki:Function (mathematics)"
            }
          ]
        },
        "ordered pair": {
          "text": "A pair (x, y) that records an input and its corresponding output in a fixed order.",
          "links": [
            {
              "href": "wiki:Ordered pair"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Function (mathematics)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "solving-for-x",
      "term": "solving for x",
      "clusters": [
        0,
        1
      ],
      "fact": "Solving for x uses equivalent operations to isolate a variable while preserving an equation's equality.",
      "info": {
        "text": "A process that rewrites an equation into a simpler equivalent form until an unknown is isolated.",
        "links": [
          {
            "href": "wiki:Equation solving"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "unknown",
        "inverse operation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "graph",
      "term": "graph",
      "clusters": [
        1,
        2
      ],
      "fact": "A graph represents an equation's solutions or a function's input-output pairs as a visual set of points.",
      "info": {
        "text": "A visual representation of ordered pairs, equations, or functional relationships on a coordinate system.",
        "links": [
          {
            "href": "wiki:Graph of a function"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "solution",
        "ordered pair"
      ]
    }
  ],
  "lenses": [
    {
      "id": "building-blocks",
      "prompt": "Which concepts name the quantities or pieces that an algebraic expression is built from?",
      "explanation": "A variable stands for a quantity, a coefficient multiplies a variable, a constant is a fixed value, and a term is one addend-level piece of the expression. The expression itself is the assembled whole, not one of its building blocks.",
      "targets": [
        "variable",
        "coefficient",
        "constant",
        "term"
      ]
    },
    {
      "id": "preserving-equality",
      "prompt": "Which concepts let us transform an equation while keeping its two sides equal?",
      "explanation": "Balance names the invariant, an inverse operation undoes an operation on both sides, and substitution replaces a symbol without changing the truth of a correct equation. A solution is what is found after the work; the equals sign states the relation.",
      "targets": [
        "balance",
        "inverse operation",
        "substitution"
      ]
    },
    {
      "id": "one-input-one-output",
      "prompt": "Which concepts specify how a function turns an individual input into one output?",
      "explanation": "The input enters the rule, which assigns exactly one output; an ordered pair records those two values together. Domain and range describe the allowed sets rather than one input-output step.",
      "targets": [
        "input",
        "output",
        "rule",
        "ordered pair"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Algebra is a language for expressing and preserving relationships between quantities. A **variable** is a symbol such as *x* that can stand for an unknown or for a quantity that changes. A **constant** is a fixed value, a **coefficient** multiplies a variable, and a **term** is one piece of an expression. An expression such as 3x + 7 can therefore be read by role: 3 is a coefficient, x is a variable, and 7 is a constant term.\r\n\r\nAn **equation** adds a claim to that language. The equals sign says that the expression on each side has the same value. To solve 3x + 7 = 19, the central task is to preserve that balance: subtract 7 from both sides, then divide both sides by 3. Subtraction and addition are inverse operations, as are multiplication and division. **Substitution** checks the result: replacing x with 4 makes 3(4) + 7 = 19 true, so 4 is the solution.\r\n\r\nA **function** describes a rule rather than only a one-time unknown. The rule assigns exactly one output to every allowed input. For f(x) = 2x + 1, input 3 produces output 7, and the pair (3, 7) records that relationship in order. The **domain** is the set of allowed inputs, while the **range** is the set of outputs the rule actually produces.\r\n\r\nThese views connect naturally. Solving an equation isolates a variable by rewriting equivalent statements. Graphing then makes relationships visible: an equation's solutions and a function's input-output pairs appear as points. The graph is not a separate kind of algebra; it is another representation of the same equality or rule.\r\n\r\n::: {.note .insight}\r\nExpressions name quantities, equations state when two expressions are equal, and functions specify a rule that consistently turns each allowed input into exactly one output.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
      },
      {
        "name": "GitHub Copilot"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "algebra-basics",
      "puzzleRevision": "fnv1a32:ca4036a1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:variable": {
          "x": 183.17,
          "y": 398.82,
          "pinned": false
        },
        "term:coefficient": {
          "x": 290.96,
          "y": 395.25,
          "pinned": false
        },
        "term:unknown": {
          "x": 225.53,
          "y": 313.51,
          "pinned": false
        },
        "term:constant": {
          "x": 126.71,
          "y": 479.41,
          "pinned": false
        },
        "term:term": {
          "x": 97.37,
          "y": 398.78,
          "pinned": false
        },
        "term:expression": {
          "x": 230.63,
          "y": 492.15,
          "pinned": false
        },
        "term:balance": {
          "x": 563.75,
          "y": 138.05,
          "pinned": false
        },
        "term:inverse operation": {
          "x": 448.92,
          "y": 183.75,
          "pinned": false
        },
        "term:equals sign": {
          "x": 460.04,
          "y": 48.01,
          "pinned": false
        },
        "term:solution": {
          "x": 565.59,
          "y": 233.27,
          "pinned": false
        },
        "term:substitution": {
          "x": 579.32,
          "y": 31.33,
          "pinned": false
        },
        "term:input": {
          "x": 799.76,
          "y": 411.55,
          "pinned": false
        },
        "term:output": {
          "x": 882.06,
          "y": 403.97,
          "pinned": false
        },
        "term:domain": {
          "x": 830.99,
          "y": 335.03,
          "pinned": false
        },
        "term:range": {
          "x": 726.66,
          "y": 442.8,
          "pinned": false
        },
        "term:rule": {
          "x": 788.83,
          "y": 487.11,
          "pinned": false
        },
        "term:ordered pair": {
          "x": 726.48,
          "y": 341.25,
          "pinned": false
        },
        "term:solving for x": {
          "x": 321.67,
          "y": 247.89,
          "pinned": false
        },
        "term:graph": {
          "x": 648.39,
          "y": 272.61,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2147.34,
        "score": 2147.337548543151
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:10:12.763Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "algebra-basics",
      "puzzleRevision": "fnv1a32:ca4036a1",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 765.04,
          "y": 248.34,
          "pinned": true
        },
        "cluster:1": {
          "x": 480,
          "y": 439.28,
          "pinned": false
        },
        "cluster:2": {
          "x": 240.05,
          "y": 257.36,
          "pinned": false
        }
      },
      "bridges": {
        "term:solving for x": {
          "x": 673.52,
          "y": 421.86,
          "pinned": false
        },
        "term:graph": {
          "x": 286.48,
          "y": 421.86,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "variable",
          "coefficient",
          "unknown",
          "constant",
          "term",
          "expression"
        ],
        "cluster:1": [
          "balance",
          "inverse operation",
          "equals sign",
          "solution",
          "substitution"
        ],
        "cluster:2": [
          "input",
          "output",
          "domain",
          "range",
          "rule",
          "ordered pair"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "term",
          "variable",
          "coefficient",
          "expression",
          "constant",
          "unknown"
        ],
        "cluster:1": [
          "balance",
          "inverse operation",
          "substitution",
          "equals sign",
          "solution"
        ],
        "cluster:2": [
          "range",
          "output",
          "ordered pair",
          "domain",
          "input",
          "rule"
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
        "totalLength": 604.2115538325639
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:10:59.227Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "algebra-basics",
      "puzzleRevision": "fnv1a32:ca4036a1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:variable": {
          "x": 771.91,
          "y": 304.44
        },
        "term:coefficient": {
          "x": 823.89,
          "y": 403.47
        },
        "term:unknown": {
          "x": 530.05,
          "y": 466.31
        },
        "term:constant": {
          "x": 778.97,
          "y": 505.88
        },
        "term:term": {
          "x": 735.03,
          "y": 584.19
        },
        "term:expression": {
          "x": 641.25,
          "y": 563.2
        },
        "term:balance": {
          "x": 269.46,
          "y": 551.13
        },
        "term:inverse operation": {
          "x": 403.05,
          "y": 454.06
        },
        "term:equals sign": {
          "x": 178.97,
          "y": 490.91
        },
        "term:solution": {
          "x": 366.4,
          "y": 328.51
        },
        "term:substitution": {
          "x": 165.14,
          "y": 367.23
        },
        "term:input": {
          "x": 553.31,
          "y": 23.98
        },
        "term:output": {
          "x": 639.92,
          "y": 22
        },
        "term:domain": {
          "x": 727.71,
          "y": 40.86
        },
        "term:range": {
          "x": 760.4,
          "y": 121.1
        },
        "term:rule": {
          "x": 753.63,
          "y": 201.16
        },
        "term:ordered pair": {
          "x": 534.03,
          "y": 224.75
        },
        "term:solving for x": {
          "x": 509.23,
          "y": 353.13
        },
        "term:graph": {
          "x": 438.83,
          "y": 270.31
        },
        "cluster:0": {
          "x": 664.88,
          "y": 409.05
        },
        "cluster:1": {
          "x": 279.21,
          "y": 403.14
        },
        "cluster:2": {
          "x": 625.81,
          "y": 150.37
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:10:23.364Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-12-02T06:10:42.137Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
