// Generated from content/puzzles/where-failures-stop.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "where-failures-stop",
  "title": "Where failures stop",
  "category": "computer-science",
  "subcategories": {
    "computer-science": "programming-languages"
  },
  "tags": [
    "programming languages",
    "error handling",
    "system safety",
    "Rust"
  ],
  "info": {
    "text": "A language can make failure explicit without deciding how a whole system should survive it. Reliable error handling joins typed representation and local recovery to containment boundaries, verification tools, and deliberate degradation policies.",
    "links": [
      {
        "href": "wiki:Exception handling"
      }
    ],
    "citations": [
      {
        "title": "Recoverable Errors with Result",
        "author": "The Rust project",
        "url": "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
      },
      {
        "title": "Cloudflare outage on November 18, 2025",
        "author": "Cloudflare",
        "year": "2025",
        "url": "https://blog.cloudflare.com/18-november-2025-outage/"
      },
      {
        "title": "Redesigning Rust Error Handling",
        "author": "Linkbud Wiki",
        "year": "2025",
        "url": "https://wiki.majerus.us/en/tech/public/redesigning-rust-error-handling"
      },
      {
        "title": "Rust, Error Handling, and the Next Catastrophic Failure",
        "author": "Linkbud Wiki",
        "year": "2025",
        "url": "https://wiki.majerus.us/en/tech/public/rust-error-handling-and-the-next-catastrophic-failure"
      },
      {
        "title": "Clippy Documentation",
        "author": "The Rust project",
        "url": "https://doc.rust-lang.org/clippy/index.html"
      },
      {
        "title": "The Koka Programming Language",
        "author": "Daan Leijen and contributors",
        "url": "https://koka-lang.github.io/koka/doc/book.html"
      },
      {
        "title": "Supervision Principles",
        "author": "The Erlang/OTP project",
        "url": "https://www.erlang.org/docs/27/system/sup_princ.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "representing-and-forwarding-failure",
      "name": "Representing and forwarding failure",
      "color": "teal",
      "fact": "Rust's Result makes anticipated failure explicit; Err carries the error, the question-mark operator returns it early, and From-based conversion adapts it to the enclosing function's error type.",
      "terms": [
        "Result<T, E>",
        "Err value",
        "question-mark operator",
        "error conversion"
      ],
      "seeds": [
        "Result<T, E>",
        "question-mark operator"
      ],
      "termInfo": {
        "Result<T, E>": {
          "text": "Rust's success-or-failure enum, containing either Ok(T) or Err(E).",
          "links": [
            {
              "href": "https://doc.rust-lang.org/core/result/"
            }
          ]
        },
        "Err value": {
          "text": "The Result variant carrying an anticipated failure value rather than a successful output.",
          "links": [
            {
              "href": "https://doc.rust-lang.org/core/result/enum.Result.html"
            }
          ]
        },
        "question-mark operator": {
          "text": "Rust syntax that extracts success or returns a converted error early from the enclosing function.",
          "links": [
            {
              "href": "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html"
            }
          ]
        },
        "error conversion": {
          "text": "Adapting one error type into another, including the From conversion performed during question-mark propagation.",
          "links": [
            {
              "href": "https://doc.rust-lang.org/std/convert/trait.From.html"
            }
          ]
        }
      }
    },
    {
      "id": "handling-with-context",
      "name": "Handling with context",
      "color": "blue",
      "fact": "Handling begins when code uses local context to choose rather than merely forward: inspect the error, add diagnostic context, retry under a policy, or return a defined fallback value.",
      "terms": [
        "pattern match",
        "context enrichment",
        "retry policy",
        "fallback value"
      ],
      "seeds": [
        "pattern match",
        "retry policy"
      ],
      "termInfo": {
        "pattern match": {
          "text": "Explicitly branching on success and failure variants so each case can receive different behavior.",
          "links": [
            {
              "href": "wiki:Pattern matching"
            }
          ]
        },
        "context enrichment": {
          "text": "Adding operation, input, or causal information while preserving the underlying error for diagnosis.",
          "links": [
            {
              "href": "wiki:Exception chaining"
            }
          ]
        },
        "retry policy": {
          "text": "Rules for whether, when, and how often to attempt an operation again, usually with limits and backoff.",
          "links": [
            {
              "href": "wiki:Exponential backoff"
            }
          ]
        },
        "fallback value": {
          "text": "A deliberately chosen substitute result used when the preferred operation fails.",
          "links": [
            {
              "href": "wiki:Fault tolerance"
            }
          ]
        }
      }
    },
    {
      "id": "containing-system-impact",
      "name": "Containing system impact",
      "color": "amber",
      "fact": "System safety depends on blast-radius decisions: recovery boundaries choose responses, supervisors isolate tasks, circuit breakers stop amplification, and degraded modes preserve useful service.",
      "terms": [
        "recovery boundary",
        "task supervision",
        "circuit breaker",
        "degraded mode"
      ],
      "seeds": [
        "recovery boundary",
        "degraded mode"
      ],
      "termInfo": {
        "recovery boundary": {
          "text": "A component boundary with enough context and authority to choose retry, fallback, isolation, rejection, or shutdown.",
          "links": [
            {
              "href": "wiki:Exception handling"
            }
          ]
        },
        "task supervision": {
          "text": "Monitoring isolated workers and applying an explicit restart, stop, or escalation strategy when one terminates.",
          "links": [
            {
              "href": "https://www.erlang.org/docs/27/system/sup_princ.html"
            }
          ]
        },
        "circuit breaker": {
          "text": "Temporarily blocking calls to a failing dependency so repeated attempts do not amplify the outage.",
          "links": [
            {
              "href": "wiki:Circuit breaker design pattern"
            }
          ]
        },
        "degraded mode": {
          "text": "An intentionally reduced operating state that preserves safe or valuable functions when full service is unavailable.",
          "links": [
            {
              "href": "wiki:Graceful degradation"
            }
          ]
        }
      }
    },
    {
      "id": "hardening-current-systems",
      "name": "Hardening current systems",
      "color": "magenta",
      "fact": "Existing Rust systems can be hardened through scoped lint policy, panic-reachability analysis, injected failures, and restricted profiles that turn safety expectations into repeatable checks.",
      "terms": [
        "deny-unwrap lint",
        "panic-path analysis",
        "fault injection",
        "restricted safety profile"
      ],
      "seeds": [
        "deny-unwrap lint",
        "fault injection"
      ],
      "termInfo": {
        "deny-unwrap lint": {
          "text": "A project rule that rejects unwrap-like calls in selected crates or modules; Clippy already provides an unwrap_used restriction lint.",
          "links": [
            {
              "href": "https://doc.rust-lang.org/clippy/index.html"
            }
          ]
        },
        "panic-path analysis": {
          "text": "Proposed static analysis that traces where panics can originate and which critical tasks or public boundaries they can reach.",
          "links": [
            {
              "href": "wiki:Static program analysis"
            }
          ]
        },
        "fault injection": {
          "text": "Deliberately introducing failures or adverse inputs to verify containment, fallback, and recovery behavior.",
          "links": [
            {
              "href": "wiki:Fault injection"
            }
          ]
        },
        "restricted safety profile": {
          "text": "A project or domain subset that forbids selected constructs and requires stronger analysis, review, and failure tests.",
          "links": [
            {
              "href": "wiki:Coding standard"
            }
          ]
        }
      }
    },
    {
      "id": "exploring-language-level-alternatives",
      "name": "Exploring language-level alternatives",
      "color": "olive",
      "fact": "Longer-term designs could track failure as an effect, delimit it with handlers or structured regions, and attach checked restart or escalation policies to supervised tasks.",
      "terms": [
        "failure effect",
        "effect handler",
        "structured failure region",
        "typed supervision policy"
      ],
      "seeds": [
        "effect handler",
        "structured failure region"
      ],
      "termInfo": {
        "failure effect": {
          "text": "A type-and-effect annotation recording that a computation may raise or signal specified failures.",
          "links": [
            {
              "href": "wiki:Effect system"
            }
          ]
        },
        "effect handler": {
          "text": "A delimited construct that supplies an interpretation for effect operations and controls how computation resumes.",
          "links": [
            {
              "href": "https://koka-lang.github.io/koka/doc/book.html"
            }
          ]
        },
        "structured failure region": {
          "text": "A proposed lexical or task scope declaring where propagated failure must be handled and what it is allowed to abort.",
          "links": [
            {
              "href": "wiki:Structured programming"
            }
          ]
        },
        "typed supervision policy": {
          "text": "A proposed checked contract stating whether a failed task may restart, disable itself, or escalate to a wider boundary.",
          "links": [
            {
              "href": "https://www.erlang.org/docs/27/system/sup_princ.html"
            }
          ]
        }
      }
    }
  ],
  "bridges": [
    {
      "id": "unwrap",
      "term": "unwrap",
      "clusters": [
        0,
        2
      ],
      "fact": "Unwrap crosses from representation to containment by converting Err into a panic. Cloudflare's official postmortem identifies that exact transition; how far the panic then travels depends on worker and system boundaries.",
      "info": {
        "text": "A Result method that returns the success value or panics when the value is Err.",
        "links": [
          {
            "href": "https://doc.rust-lang.org/core/result/enum.Result.html#method.unwrap"
          },
          {
            "href": "https://blog.cloudflare.com/18-november-2025-outage/"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Err value",
        "recovery boundary"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "failure-policy",
      "term": "failure policy",
      "clusters": [
        1,
        2
      ],
      "fact": "A failure policy joins local evidence to system intent: it decides which errors merit retry or fallback, which component should be isolated, and when reduced service is safer than continued escalation.",
      "info": {
        "text": "An explicit rule mapping classes of failure and operating context to recovery, containment, escalation, or shutdown behavior.",
        "links": [
          {
            "href": "wiki:Fault tolerance"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "retry policy",
        "degraded mode"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "staged-evolution",
      "term": "staged evolution",
      "clusters": [
        2,
        3,
        4
      ],
      "fact": "Improvement need not wait for a redesigned language: containment patterns can be adopted now, tools and profiles can verify them next, and research mechanisms can test which guarantees deserve eventual language support.",
      "info": {
        "text": "A sequence that deploys compatible practices and tooling before committing to more disruptive language-level mechanisms.",
        "links": [
          {
            "href": "wiki:Software evolution"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "recovery boundary",
        "restricted safety profile",
        "structured failure region"
      ]
    }
  ],
  "lenses": [
    {
      "id": "forwarding-is-not-handling",
      "prompt": "Which concepts can carry or translate a failure outward without yet choosing how the system recovers?",
      "explanation": "Result represents success or failure, Err carries the failure, the question-mark operator returns it early, and conversion adapts its type. These mechanisms preserve information for a caller but do not themselves choose retry, fallback, isolation, or degradation.",
      "targets": [
        "Result<T, E>",
        "Err value",
        "question-mark operator",
        "error conversion"
      ],
      "reasons": {
        "Result<T, E>": "It makes anticipated failure part of a return type.",
        "Err value": "It carries the particular failure through ordinary control flow.",
        "question-mark operator": "It concisely returns an encountered error from the current function.",
        "error conversion": "It translates an error into the enclosing function's error type while propagation continues."
      }
    },
    {
      "id": "limiting-the-blast-radius",
      "prompt": "Which concepts express where failure should stop or what limited behavior should follow?",
      "explanation": "Boundaries contain propagation, supervision isolates and restarts work, circuit breakers stop repeated calls, degraded modes preserve selected functions, a proposed structured region could make that scope checkable, and a failure policy is the explicit rule choosing among all of these.",
      "targets": [
        "recovery boundary",
        "task supervision",
        "circuit breaker",
        "degraded mode",
        "structured failure region",
        "failure policy"
      ],
      "reasons": {
        "recovery boundary": "It is the point with enough context and authority to choose a response.",
        "task supervision": "It confines a worker failure and delegates restart or escalation to another component.",
        "circuit breaker": "It prevents repeated calls from amplifying an already observed downstream failure.",
        "degraded mode": "It preserves a deliberate subset of service rather than collapsing entirely.",
        "structured failure region": "It would delimit the scope within which failure may propagate.",
        "failure policy": "It is the explicit rule mapping a class of failure to which of these limited behaviors should follow."
      }
    },
    {
      "id": "hardening-without-language-changes",
      "prompt": "Which concepts can strengthen failure behavior today without changing Rust's language semantics?",
      "explanation": "Lint policy can ban convenience panics in selected code, analysis can trace panic reachability, fault injection can exercise neglected paths, and a restricted profile can make those practices a domain rule.",
      "targets": [
        "deny-unwrap lint",
        "panic-path analysis",
        "fault injection",
        "restricted safety profile"
      ],
      "reasons": {
        "deny-unwrap lint": "Existing lint controls can reject unwrap-like calls in designated scopes.",
        "panic-path analysis": "Deeper static tooling could map which panic origins reach critical loops and boundaries.",
        "fault injection": "Tests can force bad inputs, timeouts, and partial failures instead of waiting for production to discover them.",
        "restricted safety profile": "A profile can convert selected practices into enforceable project or domain requirements."
      }
    },
    {
      "id": "future-language-directions",
      "prompt": "Which concepts belong to the longer-term language-design space rather than Rust's current error model?",
      "explanation": "Typed effects and handlers already exist in research languages, while structured failure regions and typed supervision policies are proposals. Staged evolution connects these language ideas to nearer-term containment patterns and tooling rather than pretending one redesign arrives all at once.",
      "targets": [
        "failure effect",
        "effect handler",
        "structured failure region",
        "typed supervision policy",
        "staged evolution"
      ],
      "reasons": {
        "failure effect": "It would record possible failure in an effect system rather than only in the returned value type.",
        "effect handler": "It supplies a delimited interpretation for an effect and can separate requesting failure from responding to it.",
        "structured failure region": "It is a proposed construct for declaring the boundary a failure may abort.",
        "typed supervision policy": "It is a proposed checked policy for restart, disable, or escalation behavior.",
        "staged evolution": "This bridge separates deployable hardening now from experimental language evolution later."
      }
    },
    {
      "id": "reading-the-outage-chain",
      "prompt": "Which concepts help distinguish the Cloudflare incident's concrete Rust path from the recovery mechanisms that might have reduced its impact?",
      "explanation": "The official postmortem identifies an Err converted to a panic by unwrap. The wider design questions concern where that panic or error should have been contained, whether reduced service was possible, and whether tests and explicit policy had exercised the oversized configuration path.",
      "targets": [
        "Err value",
        "unwrap",
        "recovery boundary",
        "degraded mode",
        "fault injection",
        "failure policy"
      ],
      "reasons": {
        "Err value": "The fallible operation produced the error state represented by Result.",
        "unwrap": "The postmortem identifies unwrap as the conversion from Err to panic.",
        "recovery boundary": "A boundary could decide whether failure disables a feature, request, worker, or larger service.",
        "degraded mode": "The old and new proxy paths demonstrated different reduced or failed behaviors under the same trigger.",
        "fault injection": "Forcing oversized configuration data is the kind of adverse-path test that can expose the chain before deployment.",
        "failure policy": "A policy must decide which response is appropriate; the error type cannot choose it alone."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Connect failure handling to language ergonomics, experimental effect systems, and production engineering."
    },
    "entries": [
      {
        "id": "designing-for-programmer-ergonomics",
        "reason": "Return to the broader question of where a language places complexity in syntax, feedback, tools, and runtime behavior."
      },
      {
        "id": "research-languages-and-future-directions",
        "reason": "Explore effect types and handlers as an active alternative design space for representing and delimiting computational behavior."
      },
      {
        "id": "from-research-language-to-production",
        "reason": "See why production readiness also requires stable tooling, compatibility, and evidence that failure paths work in practice."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Who decides what happens after an error?",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Suppose a report generator cannot read an optional chart file. In Rust, a function returning Result<T, E> can return an Err value. The question-mark operator propagates the error to the caller, converting the error type when appropriate. A higher-level caller may know which report and chart were involved and can add that context. Calling unwrap on the error would instead take a panic path.\n\nThe report generator is a recovery boundary if it can make a meaningful decision there. It might supply a fallback chart or issue a partial report in degraded mode. A bounded retry policy helps with transient failures. Task supervision can contain a failed job, while a circuit breaker can temporarily stop calls to a dependency that repeatedly fails.\n\nA deny-unwrap lint can rule out a particular risky operation in checked code. Panic-path analysis and fault injection examine other ways failure can spread. Language research asks whether failure effects, handlers or typed supervision policies could make parts of this policy explicit and checkable. The practical design question stays the same throughout. Which caller has enough context and authority to recover?"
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
      "puzzleId": "where-failures-stop",
      "puzzleRevision": "fnv1a32:19cc3796",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:Result<T, E>": {
          "x": 275.67,
          "y": 324.11,
          "pinned": false
        },
        "term:Err value": {
          "x": 388.5,
          "y": 349.46,
          "pinned": false
        },
        "term:question-mark operator": {
          "x": 374.41,
          "y": 204.51,
          "pinned": false
        },
        "term:error conversion": {
          "x": 206.72,
          "y": 205.09,
          "pinned": false
        },
        "term:pattern match": {
          "x": 149.16,
          "y": 332,
          "pinned": false
        },
        "term:context enrichment": {
          "x": 78.7,
          "y": 459.44,
          "pinned": false
        },
        "term:retry policy": {
          "x": 219.43,
          "y": 437.48,
          "pinned": false
        },
        "term:fallback value": {
          "x": 66.1,
          "y": 228.09,
          "pinned": false
        },
        "term:recovery boundary": {
          "x": 427.65,
          "y": 476.19,
          "pinned": false
        },
        "term:task supervision": {
          "x": 490.57,
          "y": 614.49,
          "pinned": false
        },
        "term:circuit breaker": {
          "x": 575.13,
          "y": 495.91,
          "pinned": false
        },
        "term:degraded mode": {
          "x": 352.31,
          "y": 597.13,
          "pinned": false
        },
        "term:deny-unwrap lint": {
          "x": 763.32,
          "y": 204.58,
          "pinned": false
        },
        "term:panic-path analysis": {
          "x": 872.28,
          "y": 319.37,
          "pinned": false
        },
        "term:fault injection": {
          "x": 904.2,
          "y": 167.6,
          "pinned": false
        },
        "term:restricted safety profile": {
          "x": 691.77,
          "y": 366.63,
          "pinned": false
        },
        "term:failure effect": {
          "x": 417.49,
          "y": 48.97,
          "pinned": false
        },
        "term:effect handler": {
          "x": 551.17,
          "y": 23,
          "pinned": false
        },
        "term:structured failure region": {
          "x": 586.78,
          "y": 189.97,
          "pinned": false
        },
        "term:typed supervision policy": {
          "x": 718.33,
          "y": 36.23,
          "pinned": false
        },
        "term:unwrap": {
          "x": 322.26,
          "y": 417.87,
          "pinned": false
        },
        "term:failure policy": {
          "x": 222.63,
          "y": 567.34,
          "pinned": false
        },
        "term:staged evolution": {
          "x": 515.22,
          "y": 352.02,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3938.12,
        "score": 3938.124518451684
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:36:14.421Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "where-failures-stop",
      "puzzleRevision": "fnv1a32:19cc3796",
      "board": {
        "width": 1100,
        "height": 820
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 891.96,
          "y": 347.68,
          "pinned": false
        },
        "cluster:1": {
          "x": 338.66,
          "y": 602.1,
          "pinned": false
        },
        "cluster:2": {
          "x": 761.34,
          "y": 602.1,
          "pinned": false
        },
        "cluster:3": {
          "x": 208.04,
          "y": 347.68,
          "pinned": false
        },
        "cluster:4": {
          "x": 550,
          "y": 190.44,
          "pinned": false
        }
      },
      "bridges": {
        "term:unwrap": {
          "x": 754.59,
          "y": 445.04,
          "pinned": false
        },
        "term:failure policy": {
          "x": 550,
          "y": 602.1,
          "pinned": false
        },
        "term:staged evolution": {
          "x": 486.66,
          "y": 360.28,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Result<T, E>",
          "Err value",
          "question-mark operator",
          "error conversion"
        ],
        "cluster:1": [
          "pattern match",
          "context enrichment",
          "retry policy",
          "fallback value"
        ],
        "cluster:2": [
          "recovery boundary",
          "task supervision",
          "circuit breaker",
          "degraded mode"
        ],
        "cluster:3": [
          "deny-unwrap lint",
          "panic-path analysis",
          "fault injection",
          "restricted safety profile"
        ],
        "cluster:4": [
          "failure effect",
          "effect handler",
          "structured failure region",
          "typed supervision policy"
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
        "totalLength": 660.5428060021443
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:36:16.474Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "where-failures-stop",
      "puzzleRevision": "fnv1a32:19cc3796",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:Result<T, E>": {
          "x": 701.69,
          "y": 61.79
        },
        "term:Err value": {
          "x": 395.82,
          "y": 180.35
        },
        "term:question-mark operator": {
          "x": 553.61,
          "y": 22
        },
        "term:error conversion": {
          "x": 381.55,
          "y": 22
        },
        "term:pattern match": {
          "x": 949.05,
          "y": 260.61
        },
        "term:context enrichment": {
          "x": 933.3,
          "y": 135.56
        },
        "term:retry policy": {
          "x": 842.55,
          "y": 309.91
        },
        "term:fallback value": {
          "x": 824.71,
          "y": 22
        },
        "term:recovery boundary": {
          "x": 523.51,
          "y": 511.33
        },
        "term:task supervision": {
          "x": 754.05,
          "y": 614.34
        },
        "term:circuit breaker": {
          "x": 750.98,
          "y": 356.34
        },
        "term:degraded mode": {
          "x": 922.71,
          "y": 555.6
        },
        "term:deny-unwrap lint": {
          "x": 70.4,
          "y": 536.17
        },
        "term:panic-path analysis": {
          "x": 514.84,
          "y": 556.12
        },
        "term:fault injection": {
          "x": 385.84,
          "y": 628
        },
        "term:restricted safety profile": {
          "x": 120.54,
          "y": 483.83
        },
        "term:failure effect": {
          "x": 124.13,
          "y": 22
        },
        "term:effect handler": {
          "x": 64.1,
          "y": 137.87
        },
        "term:structured failure region": {
          "x": 181.27,
          "y": 389.55
        },
        "term:typed supervision policy": {
          "x": 356.26,
          "y": 263.75
        },
        "term:unwrap": {
          "x": 589.71,
          "y": 401.41
        },
        "term:failure policy": {
          "x": 865.27,
          "y": 426.78
        },
        "term:staged evolution": {
          "x": 480.81,
          "y": 400.18
        },
        "cluster:0": {
          "x": 579.21,
          "y": 223.07
        },
        "cluster:1": {
          "x": 805.99,
          "y": 175.49
        },
        "cluster:2": {
          "x": 692.05,
          "y": 488.82
        },
        "cluster:3": {
          "x": 330.04,
          "y": 483.83
        },
        "cluster:4": {
          "x": 136.55,
          "y": 335.7
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:36:18.324Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "auto",
    "savedAt": "2026-10-08T00:36:12.096Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
