// Generated from content/puzzles/from-research-language-to-production.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "from-research-language-to-production",
  "title": "From research language to production",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "programming-languages"
  },
  "tags": [
    "programming languages",
    "language research",
    "software ecosystems"
  ],
  "info": {
    "text": "A compelling language idea is only the beginning: production adoption also depends on evidence, developer tools, libraries, interoperability, and a credible promise that today's programs will keep working.",
    "links": [
      {
        "href": "wiki:Programming language implementation"
      }
    ],
    "citations": [
      {
        "title": "The Koka Programming Language",
        "author": "Daan Leijen and contributors",
        "url": "https://koka-lang.github.io/koka/doc/book.html"
      },
      {
        "title": "Go 1 and the Future of Go Programs",
        "author": "The Go project",
        "url": "https://go.dev/doc/go1compat"
      },
      {
        "title": "What are editions?",
        "author": "The Rust project",
        "url": "https://doc.rust-lang.org/edition-guide/editions/"
      }
    ]
  },
  "clusters": [
    {
      "id": "establishing-the-idea",
      "name": "Establishing the idea",
      "color": "teal",
      "fact": "A research language makes an idea inspectable through precise semantics, an argument for its guarantees, a working compiler, and measurements that expose both benefits and costs.",
      "terms": [
        "formal semantics",
        "soundness argument",
        "reference compiler",
        "benchmark suite"
      ],
      "seeds": [
        "reference compiler",
        "benchmark suite"
      ],
      "termInfo": {
        "formal semantics": {
          "text": "A mathematical account of how language constructs evaluate or otherwise acquire meaning.",
          "links": [
            {
              "href": "wiki:Semantics (computer science)"
            }
          ]
        },
        "soundness argument": {
          "text": "A proof or structured justification that the static rules imply the guarantees claimed for accepted programs.",
          "links": [
            {
              "href": "wiki:Type safety"
            }
          ]
        },
        "reference compiler": {
          "text": "An implementation that checks and translates the language while serving as a concrete account of its design.",
          "links": [
            {
              "href": "wiki:Compiler"
            }
          ]
        },
        "benchmark suite": {
          "text": "A repeatable collection of programs used to measure selected performance characteristics and regressions.",
          "links": [
            {
              "href": "wiki:Benchmark (computing)"
            }
          ]
        }
      }
    },
    {
      "id": "supporting-developers",
      "name": "Supporting developers",
      "color": "blue",
      "fact": "A language becomes usable day to day when diagnostics explain failures, editor tooling shortens feedback loops, package management connects libraries, and documentation teaches a shared way of working.",
      "terms": [
        "actionable diagnostics",
        "language server",
        "package manager",
        "documentation"
      ],
      "seeds": [
        "language server",
        "package manager"
      ],
      "termInfo": {
        "actionable diagnostics": {
          "text": "Compiler or tool messages that identify a problem in context and help the developer choose a repair.",
          "links": [
            {
              "href": "wiki:Compiler"
            }
          ]
        },
        "language server": {
          "text": "A tool process that supplies editors with language-aware features through a standard protocol.",
          "links": [
            {
              "href": "wiki:Language Server Protocol"
            }
          ]
        },
        "package manager": {
          "text": "Tooling and conventions for declaring, resolving, obtaining, and publishing reusable dependencies.",
          "links": [
            {
              "href": "wiki:Package manager"
            }
          ]
        },
        "documentation": {
          "text": "Tutorial, reference, and explanatory material that lets users form a reliable model of the language and its tools.",
          "links": [
            {
              "href": "wiki:Software documentation"
            }
          ]
        }
      }
    },
    {
      "id": "evolving-without-isolation",
      "name": "Evolving without isolation",
      "color": "amber",
      "fact": "Production languages must coexist with existing systems and their own past: interoperability connects outside code, while specifications, compatibility policies, editions, and migration tools manage change over time.",
      "terms": [
        "foreign-function interface",
        "backward compatibility",
        "versioned editions",
        "migration tooling"
      ],
      "seeds": [
        "foreign-function interface",
        "backward compatibility"
      ],
      "termInfo": {
        "foreign-function interface": {
          "text": "A defined boundary through which code can call routines or exchange data with another language or runtime.",
          "links": [
            {
              "href": "wiki:Foreign function interface"
            }
          ]
        },
        "backward compatibility": {
          "text": "The property or policy that supported older programs continue to work under newer language releases.",
          "links": [
            {
              "href": "wiki:Backward compatibility"
            }
          ]
        },
        "versioned editions": {
          "text": "Opt-in language-version boundaries that let projects adopt selected changes without splitting the wider ecosystem.",
          "links": [
            {
              "href": "https://doc.rust-lang.org/edition-guide/editions/"
            }
          ]
        },
        "migration tooling": {
          "text": "Automated transformations and checks that help update source code for a newer language version or design.",
          "links": [
            {
              "href": "wiki:Software modernization"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "research-prototype",
      "term": "research prototype",
      "clusters": [
        0,
        1
      ],
      "fact": "A research prototype needs enough implementation and explanation for others to test the idea, but it may intentionally stop short of stable tooling, comprehensive documentation, and a broad package ecosystem.",
      "info": {
        "text": "An experimental system built to investigate and communicate a design before production constraints are fully addressed.",
        "links": [
          {
            "href": "wiki:Software prototyping"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "reference compiler",
        "documentation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "production-readiness",
      "term": "production readiness",
      "clusters": [
        1,
        2
      ],
      "fact": "Production readiness is an ecosystem property, not a compiler switch: teams need dependable tools and libraries as well as a credible path for integration, upgrades, and long-term maintenance.",
      "info": {
        "text": "The degree to which a language and its surrounding system can support dependable, maintained real-world use.",
        "links": [
          {
            "href": "wiki:Software quality"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "package manager",
        "backward compatibility"
      ]
    },
    {
      "id": "implementation-strategy",
      "term": "implementation strategy",
      "clusters": [
        0,
        2
      ],
      "fact": "Choosing a runtime, native backend, source translation, or host platform affects both the research claim and the route to adoption because it determines performance tradeoffs and access to existing systems.",
      "info": {
        "text": "The plan for checking and executing the language, including its compiler backend, runtime model, and use of host platforms.",
        "links": [
          {
            "href": "wiki:Programming language implementation"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "benchmark suite",
        "foreign-function interface"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "stable-specification",
      "term": "stable specification",
      "clusters": [
        0,
        2
      ],
      "fact": "Research semantics can evolve freely while questions remain open; a stable public specification turns that account into a compatibility boundary that implementations and users can rely on.",
      "info": {
        "text": "A maintained public definition of language syntax and behavior intended to remain a dependable implementation and compatibility target.",
        "links": [
          {
            "href": "wiki:Language specification"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "formal semantics",
        "backward compatibility"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "evidence-before-adoption",
      "prompt": "Which concepts provide evidence that the language idea is coherent and can actually be implemented?",
      "explanation": "Semantics and soundness explain the design, a reference compiler makes it executable, benchmarks test important costs, and an implementation strategy connects the claims to a realizable system.",
      "targets": [
        "formal semantics",
        "soundness argument",
        "reference compiler",
        "benchmark suite",
        "implementation strategy"
      ],
      "reasons": {
        "formal semantics": "It states the language's behavior precisely enough to analyze.",
        "soundness argument": "It connects static rules to the runtime failures they are intended to prevent.",
        "reference compiler": "It demonstrates that programs can be checked and executed.",
        "benchmark suite": "It tests whether the implementation meets relevant performance claims on chosen workloads.",
        "implementation strategy": "It links the abstract design to concrete compilation or runtime techniques."
      }
    },
    {
      "id": "lowering-adoption-cost",
      "prompt": "Which concepts most directly reduce the effort required for developers and existing projects to adopt a language?",
      "explanation": "Developers need help writing and debugging code, obtaining dependencies, learning a shared way of working, calling existing systems, and moving old code forward. Together these capabilities make adoption operational rather than merely interesting.",
      "targets": [
        "actionable diagnostics",
        "language server",
        "package manager",
        "documentation",
        "foreign-function interface",
        "migration tooling"
      ],
      "reasons": {
        "actionable diagnostics": "They turn rejection by the compiler into guidance a developer can act on.",
        "language server": "It brings navigation, completion, and feedback into everyday editing.",
        "package manager": "It makes reusable libraries discoverable and installable through a shared workflow.",
        "documentation": "It teaches the shared model of the language and its tools that adoption otherwise has to reconstruct by trial and error.",
        "foreign-function interface": "It allows adoption without rewriting every dependency first.",
        "migration tooling": "It automates part of the move from an older language version or codebase."
      }
    },
    {
      "id": "keeping-old-code-working",
      "prompt": "Which concepts help a language evolve without making every user migrate at once?",
      "explanation": "A stable specification and compatibility policy protect existing code; versioned editions and migration tools stage intentional change; interoperability lets old and new components continue to cooperate.",
      "targets": [
        "stable specification",
        "backward compatibility",
        "versioned editions",
        "migration tooling",
        "foreign-function interface"
      ],
      "reasons": {
        "stable specification": "It provides a durable public account of accepted programs and their meaning.",
        "backward compatibility": "It commits maintainers to preserving supported existing code where promised.",
        "versioned editions": "They let projects opt into selected language changes on their own schedule.",
        "migration tooling": "It mechanically updates code for changes that cannot remain invisible.",
        "foreign-function interface": "It allows new language components to remain connected to systems written elsewhere."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Compare language design, research exploration, and the engineering needed for sustained use."
    },
    "entries": [
      {
        "id": "research-languages-and-future-directions",
        "reason": "See the effect, specification, and resource ideas that current research languages make concrete."
      },
      {
        "id": "language-design-choices",
        "reason": "Compare the type, execution, and memory commitments that users eventually experience as a language's design."
      },
      {
        "id": "designing-for-programmer-ergonomics",
        "reason": "Focus on the syntax, feedback loops, and change-management choices that determine how a language feels in daily use."
      },
      {
        "id": "where-failures-stop",
        "reason": "See how production readiness depends on tested recovery paths and containment, not only a language's representation of errors."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What a working compiler proves",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A research prototype can demonstrate a striking language idea with a few carefully chosen programs. Formal semantics says what programs mean. A soundness argument connects the language's rules to a particular guarantee. A reference compiler makes the idea executable, and benchmarks measure costs on chosen workloads. Each answers a different question.\n\nConsider the first outside team to adopt the language. When their program fails to compile, they need a diagnostic that identifies the cause. A language server brings that feedback into their editor. Documentation and a package manager help them find and use code someone else wrote. A foreign-function interface lets them keep a library that already works.\n\nNow consider the same team a year later. A stable specification gives them a basis for expecting consistent behavior. Backward compatibility protects existing code, while versioned editions and migration tools can offer a path to changed rules. Production readiness includes the ability to keep a working program working through its next upgrade."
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
      "puzzleId": "from-research-language-to-production",
      "puzzleRevision": "fnv1a32:174cbbdb",
      "board": {
        "width": 670,
        "height": 480
      },
      "nodes": {
        "term:formal semantics": {
          "x": 188.25,
          "y": 379.27,
          "pinned": false
        },
        "term:soundness argument": {
          "x": 78.7,
          "y": 141.85,
          "pinned": false
        },
        "term:reference compiler": {
          "x": 78.7,
          "y": 303.57,
          "pinned": false
        },
        "term:benchmark suite": {
          "x": 185.13,
          "y": 233.71,
          "pinned": false
        },
        "term:actionable diagnostics": {
          "x": 578.7,
          "y": 457,
          "pinned": false
        },
        "term:language server": {
          "x": 423.67,
          "y": 457,
          "pinned": false
        },
        "term:package manager": {
          "x": 475.19,
          "y": 355.26,
          "pinned": false
        },
        "term:documentation": {
          "x": 288.55,
          "y": 457,
          "pinned": false
        },
        "term:foreign-function interface": {
          "x": 416.83,
          "y": 23,
          "pinned": false
        },
        "term:backward compatibility": {
          "x": 466.24,
          "y": 190.23,
          "pinned": false
        },
        "term:versioned editions": {
          "x": 591.3,
          "y": 70.62,
          "pinned": false
        },
        "term:migration tooling": {
          "x": 303.14,
          "y": 142.22,
          "pinned": false
        },
        "term:research prototype": {
          "x": 78.7,
          "y": 457,
          "pinned": false
        },
        "term:production readiness": {
          "x": 585,
          "y": 287.37,
          "pinned": false
        },
        "term:implementation strategy": {
          "x": 187.64,
          "y": 23,
          "pinned": false
        },
        "term:stable specification": {
          "x": 326.12,
          "y": 304.48,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3185.44,
        "score": 3185.4442099382486
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:34:07.933Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "from-research-language-to-production",
      "puzzleRevision": "fnv1a32:174cbbdb",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 505,
          "y": 468.59,
          "pinned": false
        },
        "cluster:1": {
          "x": 764.72,
          "y": 265.2,
          "pinned": false
        },
        "cluster:2": {
          "x": 245.28,
          "y": 265.2,
          "pinned": false
        }
      },
      "bridges": {
        "term:research prototype": {
          "x": 731.03,
          "y": 463.06,
          "pinned": false
        },
        "term:production readiness": {
          "x": 530.87,
          "y": 254.49,
          "pinned": false
        },
        "term:implementation strategy": {
          "x": 530.35,
          "y": 302.61,
          "pinned": false
        },
        "term:stable specification": {
          "x": 278.97,
          "y": 463.06,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "formal semantics",
          "soundness argument",
          "reference compiler",
          "benchmark suite"
        ],
        "cluster:1": [
          "actionable diagnostics",
          "language server",
          "package manager",
          "documentation"
        ],
        "cluster:2": [
          "foreign-function interface",
          "backward compatibility",
          "versioned editions",
          "migration tooling"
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
        "totalLength": 689.4449160398007
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:34:10.721Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "from-research-language-to-production",
      "puzzleRevision": "fnv1a32:174cbbdb",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:formal semantics": {
          "x": 684.63,
          "y": 343.89
        },
        "term:soundness argument": {
          "x": 830.14,
          "y": 595.84
        },
        "term:reference compiler": {
          "x": 799.59,
          "y": 234.44
        },
        "term:benchmark suite": {
          "x": 697.4,
          "y": 513.98
        },
        "term:actionable diagnostics": {
          "x": 349.93,
          "y": 22
        },
        "term:language server": {
          "x": 699.39,
          "y": 22
        },
        "term:package manager": {
          "x": 420.27,
          "y": 172.88
        },
        "term:documentation": {
          "x": 670.85,
          "y": 158.34
        },
        "term:foreign-function interface": {
          "x": 382.11,
          "y": 542.3
        },
        "term:backward compatibility": {
          "x": 399.7,
          "y": 339.63
        },
        "term:versioned editions": {
          "x": 210.16,
          "y": 624.45
        },
        "term:migration tooling": {
          "x": 73.55,
          "y": 538.59
        },
        "term:research prototype": {
          "x": 554.8,
          "y": 252.53
        },
        "term:production readiness": {
          "x": 263.84,
          "y": 215.65
        },
        "term:implementation strategy": {
          "x": 569.56,
          "y": 628
        },
        "term:stable specification": {
          "x": 552.37,
          "y": 442.31
        },
        "cluster:0": {
          "x": 834.13,
          "y": 420.97
        },
        "cluster:1": {
          "x": 538.13,
          "y": 57.49
        },
        "cluster:2": {
          "x": 210.11,
          "y": 411.37
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:34:13.290Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "auto",
    "savedAt": "2026-10-08T00:34:05.438Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
