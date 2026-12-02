// Generated from content/puzzles/designing-for-programmer-ergonomics.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "designing-for-programmer-ergonomics",
  "title": "Designing for programmer ergonomics",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "programming-languages"
  },
  "tags": [
    "programming languages",
    "language research",
    "developer experience"
  ],
  "info": {
    "text": "Language ergonomics is not the absence of complexity but a decision about where complexity lives: in source code, compiler inference, diagnostics, tools, runtime machinery, or explicit escape hatches.",
    "links": [
      {
        "href": "wiki:Programming language design"
      }
    ],
    "citations": [
      {
        "title": "Rust's language ergonomics initiative",
        "author": "Aaron Turon",
        "year": "2017",
        "url": "https://blog.rust-lang.org/2017/03/02/lang-ergonomics/"
      },
      {
        "title": "Compiler Errors for Humans",
        "author": "Evan Czaplicki",
        "year": "2015",
        "url": "https://elm-lang.org/news/compiler-errors-for-humans"
      },
      {
        "title": "Friendly",
        "author": "The Roc project",
        "url": "https://www.roc-lang.org/friendly"
      },
      {
        "title": "The big idea",
        "author": "The Unison project",
        "url": "https://www.unison-lang.org/docs/the-big-idea/"
      }
    ]
  },
  "clusters": [
    {
      "id": "readable-by-default",
      "name": "Readable by default",
      "color": "teal",
      "fact": "A readable surface reduces interpretation overhead through a small syntax, local inference, immutable values, and predictable rules for what each name denotes.",
      "terms": [
        "minimal syntax",
        "local type inference",
        "immutable values",
        "predictable name resolution"
      ],
      "seeds": [
        "minimal syntax",
        "local type inference"
      ],
      "termInfo": {
        "minimal syntax": {
          "text": "A deliberately limited collection of grammatical forms and special cases that must be learned and recognized.",
          "links": [
            {
              "href": "wiki:Syntax (programming languages)"
            }
          ]
        },
        "local type inference": {
          "text": "Deducing types from a bounded nearby context so routine annotations can be omitted without making distant code determine the answer.",
          "links": [
            {
              "href": "wiki:Type inference"
            }
          ]
        },
        "immutable values": {
          "text": "Bindings or data that cannot be changed after construction, reducing the number of state transitions a reader must consider.",
          "links": [
            {
              "href": "wiki:Immutable object"
            }
          ]
        },
        "predictable name resolution": {
          "text": "Rules designed to make it straightforward to determine which definition a written name refers to.",
          "links": [
            {
              "href": "wiki:Name resolution (programming languages)"
            }
          ]
        }
      }
    },
    {
      "id": "guided-by-feedback",
      "name": "Guided by feedback",
      "color": "blue",
      "fact": "A compiler feels collaborative when it responds quickly, identifies the relevant source, explains errors in programmer-facing terms, and brings those results directly into the editor.",
      "terms": [
        "source-aware diagnostics",
        "error localization",
        "fast incremental build",
        "editor integration"
      ],
      "seeds": [
        "source-aware diagnostics",
        "fast incremental build"
      ],
      "termInfo": {
        "source-aware diagnostics": {
          "text": "Messages that preserve source names and context while explaining what the checker expected and observed.",
          "links": [
            {
              "href": "wiki:Compiler"
            }
          ]
        },
        "error localization": {
          "text": "Identifying the source region or earlier cause most responsible for a failure while suppressing misleading cascades.",
          "links": [
            {
              "href": "wiki:Syntax error"
            }
          ]
        },
        "fast incremental build": {
          "text": "Rechecking and rebuilding only what a change affects so feedback returns with little perceptible delay.",
          "links": [
            {
              "href": "wiki:Incremental compiler"
            }
          ]
        },
        "editor integration": {
          "text": "Language-aware completion, navigation, explanations, and diagnostics presented inside an editing environment.",
          "links": [
            {
              "href": "wiki:Language Server Protocol"
            }
          ]
        }
      }
    },
    {
      "id": "designed-for-change",
      "name": "Designed for change",
      "color": "amber",
      "fact": "Ergonomics extends beyond writing a line: formatters settle style, package tools coordinate reuse, structured refactoring records semantic replacements, and content addressing separates identity from names.",
      "terms": [
        "canonical formatter",
        "integrated package manager",
        "structured refactoring",
        "content-addressed definitions"
      ],
      "seeds": [
        "canonical formatter",
        "integrated package manager"
      ],
      "termInfo": {
        "canonical formatter": {
          "text": "A standard tool that chooses a consistent source layout, minimizing manual style decisions and formatting-only disputes.",
          "links": [
            {
              "href": "wiki:Prettyprint"
            }
          ]
        },
        "integrated package manager": {
          "text": "A language-associated workflow for resolving, obtaining, building, and publishing dependencies.",
          "links": [
            {
              "href": "wiki:Package manager"
            }
          ]
        },
        "structured refactoring": {
          "text": "A change represented in terms of definitions and references rather than an unstructured sequence of text replacements.",
          "links": [
            {
              "href": "wiki:Code refactoring"
            }
          ]
        },
        "content-addressed definitions": {
          "text": "Definitions identified by a hash of their structure, with human-readable names stored separately from semantic identity.",
          "links": [
            {
              "href": "https://www.unison-lang.org/docs/the-big-idea/"
            }
          ]
        }
      }
    },
    {
      "id": "choosing-who-carries-the-burden",
      "name": "Choosing who carries the burden",
      "color": "magenta",
      "fact": "Safety and performance costs can be assigned differently: a borrow checker makes ownership constraints static, automatic memory management hides most lifetime decisions, effect inference reconstructs behavior, and an unsafe escape hatch marks where proof returns to the programmer.",
      "terms": [
        "borrow checking",
        "automatic memory management",
        "effect inference",
        "unsafe escape hatch"
      ],
      "seeds": [
        "borrow checking",
        "automatic memory management"
      ],
      "termInfo": {
        "borrow checking": {
          "text": "Static checking that references obey an ownership and aliasing discipline intended to prevent invalid memory access.",
          "links": [
            {
              "href": "wiki:Borrow checker"
            }
          ]
        },
        "automatic memory management": {
          "text": "Compiler-generated or runtime machinery that reclaims storage without requiring ordinary application code to free each allocation manually.",
          "links": [
            {
              "href": "wiki:Memory management"
            }
          ]
        },
        "effect inference": {
          "text": "Deriving some or all of a computation's effect information from its implementation and the operations it calls.",
          "links": [
            {
              "href": "wiki:Effect system"
            }
          ]
        },
        "unsafe escape hatch": {
          "text": "An explicitly marked region that permits operations outside ordinary static guarantees and transfers their safety obligations to the programmer.",
          "links": [
            {
              "href": "wiki:Unsafe code"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "elm",
      "term": "Elm",
      "clusters": [
        0,
        1
      ],
      "fact": "Elm couples a constrained functional language with a compiler designed as an assistant: inference keeps routine types concise, while human-centered messages localize mismatches, add context, and avoid cascades.",
      "info": {
        "text": "A functional language for web applications known for a constrained design and deliberately helpful compiler feedback.",
        "links": [
          {
            "href": "https://elm-lang.org/"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "local type inference",
        "source-aware diagnostics"
      ]
    },
    {
      "id": "roc",
      "term": "Roc",
      "clusters": [
        0,
        1,
        3
      ],
      "fact": "Roc explicitly defines friendliness across syntax, semantics, and tools, targets fast feedback loops, and chooses automatic memory management while pursuing performance through static analysis and platform-specific strategies.",
      "info": {
        "text": "A functional language project that makes friendliness, fast feedback, and automatic memory management explicit design goals.",
        "links": [
          {
            "href": "https://www.roc-lang.org/friendly"
          },
          {
            "href": "https://www.roc-lang.org/fast"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "predictable name resolution",
        "fast incremental build",
        "automatic memory management"
      ]
    },
    {
      "id": "unison",
      "term": "Unison",
      "clusters": [
        1,
        2
      ],
      "fact": "Unison stores definitions by content rather than treating files and names as their identity; its codebase manager uses that structure for type-directed interaction, nonbreaking renames, dependency management, and structured refactoring sessions.",
      "info": {
        "text": "A functional language and codebase system built around content-addressed definitions and tool-mediated workflows.",
        "links": [
          {
            "href": "https://www.unison-lang.org/docs/the-big-idea/"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "editor integration",
        "content-addressed definitions"
      ]
    }
  ],
  "lenses": [
    {
      "id": "staying-in-flow",
      "prompt": "Which concepts most directly shorten the write-check-correct feedback loop?",
      "explanation": "Flow improves when checks return quickly, point to the relevant source, explain the local problem, and appear where code is being edited. Elm treats compiler output as user experience; Roc explicitly targets fast feedback as part of friendliness.",
      "targets": [
        "source-aware diagnostics",
        "error localization",
        "fast incremental build",
        "editor integration",
        "Elm",
        "Roc"
      ],
      "reasons": {
        "source-aware diagnostics": "They explain a failure in the vocabulary and structure of the source program.",
        "error localization": "It directs attention to the code that is most likely responsible.",
        "fast incremental build": "It reduces the pause between a change and useful feedback.",
        "editor integration": "It moves language-aware feedback into the primary working surface.",
        "Elm": "Elm deliberately treats compiler messages as assistance for the programmer.",
        "Roc": "Roc makes both friendliness and fast feedback explicit design goals."
      }
    },
    {
      "id": "complexity-moved-not-erased",
      "prompt": "Which concepts illustrate different places a language can put complexity that programmers would otherwise manage themselves?",
      "explanation": "Inference can remove annotations, a codebase model can track semantic change instead of relying on file-and-name identity, a borrow checker can prove resource rules, memory management can move into generated/runtime machinery, and effect inference can recover behavior without spelling out every detail.",
      "targets": [
        "local type inference",
        "structured refactoring",
        "content-addressed definitions",
        "borrow checking",
        "automatic memory management",
        "effect inference"
      ],
      "reasons": {
        "local type inference": "The compiler reconstructs nearby type information instead of requiring repetitive annotations.",
        "structured refactoring": "The codebase model tracks semantic change instead of relying only on textual edits.",
        "content-addressed definitions": "Stable semantic identity moves the burden of tracking what a name refers to into the codebase system itself.",
        "borrow checking": "Static rules and analysis replace some manual memory reasoning, while still requiring the programmer to satisfy the model.",
        "automatic memory management": "Allocation lifetimes move into compiler-generated or runtime mechanisms.",
        "effect inference": "The checker derives some behavioral information rather than demanding every effect annotation."
      }
    },
    {
      "id": "ergonomic-language-experiments",
      "prompt": "Which concepts are languages that make a distinctive developer-experience tradeoff on this board?",
      "explanation": "Elm emphasizes compilers as assistants, Roc makes friendliness and fast feedback design goals, and Unison changes the representation of a codebase to enable structured refactoring and content-based identity.",
      "targets": [
        "Elm",
        "Roc",
        "Unison"
      ],
      "reasons": {
        "Elm": "Its bridge joins a deliberately constrained language surface with human-centered compiler feedback.",
        "Roc": "Its three-way bridge joins predictable syntax, rapid feedback, and automatic memory management.",
        "Unison": "Its bridge joins interactive guidance with a codebase designed around semantic rather than merely textual change."
      }
    },
    {
      "id": "costs-that-remain-visible",
      "prompt": "Which concepts preserve an explicit boundary or demand even in an ergonomics-oriented design?",
      "explanation": "Ergonomic systems still expose commitments: predictable naming restricts dynamism, borrow checking rejects some programs until ownership is clarified, unsafe escape hatches mark obligations the checker cannot prove, and content addressing changes familiar file-and-name workflows.",
      "targets": [
        "predictable name resolution",
        "borrow checking",
        "unsafe escape hatch",
        "content-addressed definitions"
      ],
      "reasons": {
        "predictable name resolution": "Predictability is purchased by limiting or clarifying mechanisms that can change what a name means.",
        "borrow checking": "Safety comes with constraints that programmers must learn and satisfy.",
        "unsafe escape hatch": "Leaving the verified subset transfers a clearly marked proof burden back to the programmer.",
        "content-addressed definitions": "Stable semantic identity enables new workflows but replaces assumptions built around mutable text files."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Place ergonomics beside the language mechanisms, research directions, and production concerns that constrain it."
    },
    "entries": [
      {
        "id": "language-design-choices",
        "reason": "Compare the underlying choices about types, execution, and memory whose costs an ergonomic design must expose or absorb."
      },
      {
        "id": "research-languages-and-future-directions",
        "reason": "See how experimental effects and type systems try to increase guarantees without surrendering usability."
      },
      {
        "id": "from-research-language-to-production",
        "reason": "Follow ergonomic ideas into the tooling, compatibility, and ecosystem work required for durable adoption."
      },
      {
        "id": "where-failures-stop",
        "reason": "Study error-handling ergonomics separately, from typed errors and propagation to containment and degraded operation."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The cost of one small edit",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine renaming a value in a large program. Predictable name resolution lets you tell which definition each use refers to. Local type inference saves you from restating types the compiler can infer nearby. Immutable values make it easier to reason about what can have changed since a line ran.\n\nNow imagine the rename breaks a caller. A source-aware diagnostic points to the relevant expression and explains the mismatch. An incremental build checks the affected code quickly enough that the programmer still remembers the edit. Editor integration brings that feedback to the place where a correction can be made.\n\nA structured rename follows references even where the same spelling has another meaning. A canonical formatter settles layout choices automatically. Unison takes a different approach to identity by identifying definitions by content, allowing a name to change independently. Each convenience distributes work differently. Borrow checking asks the author to satisfy rules about ownership, while automatic memory management shifts much of the work of reclaiming storage to the runtime. Ergonomics depends on which burden a programmer encounters, how often, and how clearly the tools explain it."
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
      "puzzleId": "designing-for-programmer-ergonomics",
      "puzzleRevision": "fnv1a32:b3f386e5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:minimal syntax": {
          "x": 745.38,
          "y": 597,
          "pinned": false
        },
        "term:local type inference": {
          "x": 802.53,
          "y": 452.92,
          "pinned": false
        },
        "term:immutable values": {
          "x": 887.6,
          "y": 590.02,
          "pinned": false
        },
        "term:predictable name resolution": {
          "x": 608.99,
          "y": 484.14,
          "pinned": false
        },
        "term:source-aware diagnostics": {
          "x": 792.45,
          "y": 266.59,
          "pinned": false
        },
        "term:error localization": {
          "x": 836.21,
          "y": 91.69,
          "pinned": false
        },
        "term:fast incremental build": {
          "x": 600.17,
          "y": 281.98,
          "pinned": false
        },
        "term:editor integration": {
          "x": 678.66,
          "y": 126.7,
          "pinned": false
        },
        "term:canonical formatter": {
          "x": 300.04,
          "y": 284.39,
          "pinned": false
        },
        "term:integrated package manager": {
          "x": 110.55,
          "y": 274.47,
          "pinned": false
        },
        "term:structured refactoring": {
          "x": 235.54,
          "y": 119.37,
          "pinned": false
        },
        "term:content-addressed definitions": {
          "x": 442.57,
          "y": 145.25,
          "pinned": false
        },
        "term:borrow checking": {
          "x": 216.63,
          "y": 416.34,
          "pinned": false
        },
        "term:automatic memory management": {
          "x": 393.07,
          "y": 453.37,
          "pinned": false
        },
        "term:effect inference": {
          "x": 243.45,
          "y": 559.51,
          "pinned": false
        },
        "term:unsafe escape hatch": {
          "x": 93.11,
          "y": 510.12,
          "pinned": false
        },
        "term:Elm": {
          "x": 712.47,
          "y": 372.93,
          "pinned": false
        },
        "term:Roc": {
          "x": 513.97,
          "y": 377.93,
          "pinned": false
        },
        "term:Unison": {
          "x": 575.25,
          "y": 59,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3742.37,
        "score": 3742.370722272796
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:33:58.593Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "designing-for-programmer-ergonomics",
      "puzzleRevision": "fnv1a32:b3f386e5",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 225.19,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 570.81,
          "pinned": false
        },
        "cluster:2": {
          "x": 823.74,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 226.26,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:Elm": {
          "x": 577,
          "y": 398,
          "pinned": false
        },
        "term:Roc": {
          "x": 425.42,
          "y": 398,
          "pinned": false
        },
        "term:Unison": {
          "x": 770.54,
          "y": 580.57,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "minimal syntax",
          "local type inference",
          "immutable values",
          "predictable name resolution"
        ],
        "cluster:1": [
          "source-aware diagnostics",
          "error localization",
          "fast incremental build",
          "editor integration"
        ],
        "cluster:2": [
          "canonical formatter",
          "integrated package manager",
          "structured refactoring",
          "content-addressed definitions"
        ],
        "cluster:3": [
          "borrow checking",
          "automatic memory management",
          "effect inference",
          "unsafe escape hatch"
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
        "totalLength": 342.8351599726092
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:34:01.549Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "designing-for-programmer-ergonomics",
      "puzzleRevision": "fnv1a32:b3f386e5",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:minimal syntax": {
          "x": 64.1,
          "y": 171.21
        },
        "term:local type inference": {
          "x": 83,
          "y": 22
        },
        "term:immutable values": {
          "x": 159.18,
          "y": 225.85
        },
        "term:predictable name resolution": {
          "x": 386.42,
          "y": 135.46
        },
        "term:source-aware diagnostics": {
          "x": 385.34,
          "y": 22
        },
        "term:error localization": {
          "x": 489.28,
          "y": 282.23
        },
        "term:fast incremental build": {
          "x": 459.28,
          "y": 199.29
        },
        "term:editor integration": {
          "x": 835.57,
          "y": 119.01
        },
        "term:canonical formatter": {
          "x": 673.47,
          "y": 576.36
        },
        "term:integrated package manager": {
          "x": 858.1,
          "y": 552.63
        },
        "term:structured refactoring": {
          "x": 749.38,
          "y": 381.9
        },
        "term:content-addressed definitions": {
          "x": 480.17,
          "y": 374.78
        },
        "term:borrow checking": {
          "x": 422.95,
          "y": 421.66
        },
        "term:automatic memory management": {
          "x": 105.05,
          "y": 339.63
        },
        "term:effect inference": {
          "x": 70.4,
          "y": 598
        },
        "term:unsafe escape hatch": {
          "x": 302.86,
          "y": 320.18
        },
        "term:Elm": {
          "x": 299.31,
          "y": 93.38
        },
        "term:Roc": {
          "x": 289.64,
          "y": 238.18
        },
        "term:Unison": {
          "x": 621.66,
          "y": 314.14
        },
        "cluster:0": {
          "x": 208.16,
          "y": 175.85
        },
        "cluster:1": {
          "x": 632.73,
          "y": 194.33
        },
        "cluster:2": {
          "x": 575.11,
          "y": 430.32
        },
        "cluster:3": {
          "x": 253.22,
          "y": 520.92
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:34:04.272Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:33:55.372Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
