// Generated from content/puzzles/syntax-valency-and-clauses.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "syntax-valency-and-clauses",
  "title": "How Clauses Lock Together — Valency, Operations, and Composite Sentences",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "morphology-syntax"
  },
  "info": {
    "text": "How clauses organize participants around a predicator's valency, rearrange focus and form questions under fixed word order, and combine simple clauses into compound and complex sentences.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 7 (A grammar of sentences: syntax)"
      },
      {
        "title": "English grammar in context",
        "author": "The Open University",
        "publisher": "The Open University",
        "year": "2018"
      },
      {
        "title": "Valency (linguistics)",
        "url": "https://en.wikipedia.org/wiki/Valency_(linguistics)"
      },
      {
        "title": "Syntax",
        "url": "https://en.wikipedia.org/wiki/Syntax"
      },
      {
        "title": "Dependent clause",
        "url": "https://en.wikipedia.org/wiki/Dependent_clause"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Chalker, Sylvia, and Edmund Weiner",
        "publisher": "Oxford University Press",
        "year": "1994"
      }
    ]
  },
  "clusters": [
    {
      "id": "predicate-argument-structure",
      "name": "Predicate & Argument Structure",
      "color": "teal",
      "fact": "Rather than merely splitting every sentence into subject and predicate, syntacticians analyze clauses around a predicator whose valency selects required arguments (realized by complements), optional adjuncts, and where needed a linking copula.",
      "terms": [
        "valency",
        "adjunct",
        "predicator",
        "argument",
        "complement",
        "copula"
      ],
      "seeds": [
        "valency",
        "adjunct"
      ],
      "termInfo": {
        "adjunct": {
          "text": "An optional constituent that does not express a core argument of the predicator, typically adding time, place, or manner detail ('carefully', 'many millennia ago') that can be omitted grammatically.",
          "links": [
            {
              "href": "wiki:Adjunct (grammar)"
            }
          ]
        },
        "argument": {
          "text": "A core participant required to complete a predicator's meaning — such as Paul, a tip, and the waiter in 'Paul gave a tip to the waiter', bearing semantic roles like agent, patient, or recipient.",
          "links": [
            {
              "href": "wiki:Argument (linguistics)"
            }
          ]
        },
        "complement": {
          "text": "A syntactic constituent realizing a required argument of a predicator (such as a direct or indirect object), contrasting with optional adjuncts. Usage varies: many linguists do not count the subject as a complement.",
          "links": [
            {
              "href": "wiki:Complement (linguistics)"
            }
          ]
        },
        "copula": {
          "text": "A linking verb (such as English 'to be') required when the predicator is an adjective, noun, or preposition ('He is proud of his daughter') — omitted in the present tense in languages like Russian ('on inzhenjer', 'he [is] an engineer').",
          "links": [
            {
              "href": "wiki:Copula (linguistics)"
            }
          ]
        },
        "predicator": {
          "text": "The word realizing a clause's predicate — typically a finite verb, though prepositions ('on'), adjectives ('proud'), and nouns ('friend') can also realize one- or two-place predicates.",
          "links": [
            {
              "href": "wiki:Predicate (grammar)"
            }
          ]
        },
        "valency": {
          "text": "The number and kind of arguments a predicator takes — one-place intransitive ('Dinosaurs existed'), two-place transitive ('Samantha prepared her exams'), or three-place ditransitive ('Paul gave a tip to the waiter').",
          "links": [
            {
              "href": "wiki:Valency (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "How a clause's core predicate determines the number and status of participants around it, distinguishing required arguments from optional modifiers.",
        "links": [
          {
            "href": "wiki:Valency (linguistics)"
          }
        ]
      }
    },
    {
      "id": "clause-operations",
      "name": "Clause Rearrangements & Operations",
      "color": "blue",
      "fact": "When word order is relatively fixed, languages deploy dedicated syntactic operations to promote an object to subject, isolate a focused constituent, or invert subject and auxiliary to ask a closed question.",
      "terms": [
        "passivization",
        "clefting",
        "subject-auxiliary inversion",
        "do-support"
      ],
      "seeds": [
        "passivization",
        "clefting"
      ],
      "termInfo": {
        "clefting": {
          "text": "Dividing a single clause into two clauses with their own finite verbs to spotlight one constituent ('It is Mary John loves'; 'It is Bob who always plays golf on Sundays'), alongside pseudo-clefts ('What Bob plays is golf').",
          "links": [
            {
              "href": "wiki:Cleft sentence"
            }
          ]
        },
        "do-support": {
          "text": "Supplying the semantically empty auxiliary 'do' whenever an English clause requires an auxiliary for inversion or negation and no modal, 'be', or 'have' is present ('Does he go to church?').",
          "links": [
            {
              "href": "wiki:Do-support"
            }
          ]
        },
        "passivization": {
          "text": "Promoting an object into grammatical subject position while demoting or omitting the original agent ('John loves Mary' → 'Mary is loved by John'), shifting discourse focus without altering the underlying event.",
          "links": [
            {
              "href": "wiki:Passive voice"
            }
          ]
        },
        "subject-auxiliary inversion": {
          "text": "Reversing subject and finite auxiliary or modal to form closed yes/no questions ('Could you lend me a pen?'), restricted in Modern English compared with Dutch main-verb inversion ('Spreekt u Nederlands?').",
          "links": [
            {
              "href": "wiki:Subject–auxiliary inversion"
            }
          ]
        }
      },
      "info": {
        "text": "Structural clause transformations that shift information focus, reorganize argument positions, or convert statements into closed questions.",
        "links": [
          {
            "href": "wiki:Syntax"
          }
        ]
      }
    },
    {
      "id": "composite-sentences",
      "name": "Composite Sentences & Clause Types",
      "color": "amber",
      "fact": "Simple clauses combine either as syntactic equals in compound sentences or asymmetrically in complex sentences, where dependent clauses modify nouns, supply adverbial background, or compress around non-finite verbs.",
      "terms": [
        "coordination",
        "subordination",
        "relative clause",
        "adverbial clause",
        "non-finite clause"
      ],
      "seeds": [
        "coordination",
        "subordination"
      ],
      "termInfo": {
        "adverbial clause": {
          "text": "A subordinate clause serving as an optional adjunct to the main clause, supplying time, manner, or condition detail ('while the band played') and replaceable by an adverbial phrase.",
          "links": [
            {
              "href": "wiki:Adverbial clause"
            }
          ]
        },
        "coordination": {
          "text": "Conjoining two or more independent clauses of equal syntactic status with coordinators ('and', 'or', 'but', 'yet') to form a compound sentence ('John read the paper and Peter mowed the lawn').",
          "links": [
            {
              "href": "wiki:Coordination (linguistics)"
            }
          ]
        },
        "non-finite clause": {
          "text": "A dependent clause headed by an untensed verb form — an infinitive ('John wants to get out'), gerund ('Paul likes playing games'), or participle ('sleeping in my orchard') — lacking independent tense marking.",
          "links": [
            {
              "href": "wiki:Non-finite clause"
            }
          ]
        },
        "relative clause": {
          "text": "A subordinate clause modifying a noun phrase, contrasting essential restrictive relatives ('the man who fought apartheid') with parenthetical non-restrictive adjunct relatives ('Mikhail Kalashnikov, who was in his 20s...').",
          "links": [
            {
              "href": "wiki:Relative clause"
            }
          ]
        },
        "subordination": {
          "text": "Embedding a dependent clause inside a matrix clause via a subordinator ('that', 'while', 'who') to form a complex sentence in which one clause depends structurally on another.",
          "links": [
            {
              "href": "wiki:Subordination (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "How clauses combine into compound and complex sentences through coordination, subordination, and finite or non-finite embedding.",
        "links": [
          {
            "href": "wiki:Dependent clause"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "dummy-subject",
      "term": "dummy subject",
      "clusters": [
        0,
        1
      ],
      "fact": "A purely grammatical placeholder (like it in 'It is raining' or there in 'There is confusion') satisfies English's structural subject requirement without naming a semantic argument — and the same non-referential it anchors English cleft sentences ('It is Mary John loves').",
      "info": {
        "text": "A semantically empty pronoun (such as English it or there) inserted solely to fill a mandatory syntactic subject position without referring to any real-world participant.",
        "links": [
          {
            "href": "wiki:Dummy pronoun"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "argument",
        "clefting"
      ]
    },
    {
      "id": "complement-clause",
      "term": "complement clause",
      "clusters": [
        0,
        2
      ],
      "fact": "A complement clause — such as 'that his time was up' in 'Steve knew that his time was up' — is a subordinate clause that fills a required argument slot of the main predicator, rather than adding optional background like an adverbial adjunct.",
      "info": {
        "text": "A subordinate clause that serves as a required argument (object or subject complement) of a matrix predicator, filling the same syntactic slot a noun phrase could occupy.",
        "links": [
          {
            "href": "wiki:Content clause"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "complement",
        "subordination"
      ]
    },
    {
      "id": "finite-verb",
      "term": "finite verb",
      "clusters": [
        1,
        2
      ],
      "fact": "Finiteness — carrying tense and agreement — anchors English subject-auxiliary inversion and do-support (where only the finite auxiliary moves or bears tense) and separates full finite subordinate clauses from infinitival, gerundial, and participial non-finite clauses.",
      "info": {
        "text": "A verb form marked for tense (and, where applicable, person and number) that can anchor an independent clause and participate in auxiliary inversion.",
        "links": [
          {
            "href": "wiki:Finite verb"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "do-support",
        "non-finite clause"
      ]
    }
  ],
  "lenses": [
    {
      "id": "required-participant-and-slot",
      "prompt": "Which two terms name a core semantic participant required by a predicator and the general syntactic constituent realizing it (as opposed to an optional modifier)?",
      "explanation": "Argument names a core semantic participant required to complete a predicator's meaning (such as agent, patient, or recipient), and complement names the general syntactic constituent realizing that required argument. Valency is the numerical property of the predicator itself, predicator is the head selecting the arguments, adjunct is an optional non-argument modifier, and complement clause names only the clausal subtype of complement.",
      "targets": [
        "argument",
        "complement"
      ]
    },
    {
      "id": "english-question-mechanics",
      "prompt": "Which two English clause operations work together to turn a statement with an ordinary main verb ('He goes to church') into a closed yes/no question ('Does he go to church?')?",
      "explanation": "Because Modern English restricts subject-auxiliary inversion to modals plus be, have, and do, forming a closed yes/no question with an ordinary lexical verb like 'goes' requires do-support to insert the finite auxiliary 'does' so subject-auxiliary inversion can place it before the subject ('Does he go to church?'). Passivization and clefting reorganize focus and argument roles rather than forming closed questions, and finite verb is a verb form rather than a clause operation.",
      "targets": [
        "subject-auxiliary inversion",
        "do-support"
      ]
    },
    {
      "id": "optional-background-across-levels",
      "prompt": "Which two terms name non-argument constituents — one at the general phrase level and one as a whole subordinate clause — that add optional time, manner, or condition detail to a clause rather than modifying a noun?",
      "explanation": "Adjunct names any optional non-argument constituent at the phrase level ('carefully', 'many millennia ago'), and adverbial clause names an entire subordinate clause playing that same optional time, manner, or condition role ('while the band played'). Complement and complement clause fill required argument slots, relative clause modifies a noun phrase, and non-finite clause is defined by untensed verb form rather than adjunct function.",
      "targets": [
        "adjunct",
        "adverbial clause"
      ]
    },
    {
      "id": "structural-grammatical-fillers",
      "prompt": "Which three terms name semantically empty or purely structural fillers that English inserts to satisfy a syntactic requirement — a linking verb for non-verbal predicates, a placeholder subject with no referent, or a support auxiliary for inversion?",
      "explanation": "Copula ('to be' in 'He is proud'), dummy subject ('it' in 'It is raining' or 'It is Mary John loves'), and do-support ('does' in 'Does he go?') are all semantically empty or purely structural grammatical fillers English inserts to satisfy syntactic requirements — a finite verb for non-verbal predicates, an overt subject without a semantic referent, and a finite auxiliary for inversion. Languages like Russian, Spanish, and Dutch omit one or more of these placeholders.",
      "targets": [
        "copula",
        "dummy subject",
        "do-support"
      ]
    }
  ],
  "relatedPuzzles": {
    "info": "Step back to basic phrase structure, or see what the clause's parts mark and mean.",
    "entries": [
      {
        "id": "morphemes-and-sentences",
        "reason": "Start with morphemes, phrases, and word order before analyzing clauses by valency and embedding."
      },
      {
        "id": "morphology-grammatical-categories",
        "reason": "See the case, voice, and agreement marking that shows which argument plays which part in a clause."
      },
      {
        "id": "semantics-sentence-meaning",
        "reason": "Take the same arguments into meaning, where agent, patient, and other thematic roles say who does what to whom."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From Valency to Complex Sentences",
    "summary": "How predicates organize required arguments and optional adjuncts, how fixed-order languages rearrange clauses via passivization, clefting, inversion, and do-support, and how clauses combine through coordination and subordination.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Traditional grammar defines a sentence as a subject (\"what we are talking about\") plus a predicate (\"what is said about it\"). Yet in *Paul gave a tip to the waiter*, the sentence says something simultaneously about Paul, the tip, and the waiter. Modern syntax digs deeper: it examines how predicates organize required participants, how languages bend fixed word order to shift focus or ask questions, and how whole clauses lock together into larger sentences.\n\n## Predicators, Valency, and Optional Detail\n\nAt the center of a clause sits a **predicator** expressing a property or relationship, accompanied by a fixed set of required **arguments**. Borrowing a metaphor from chemistry, linguists call the number of arguments a predicator selects its **valency**: *exist* takes one (*Dinosaurs existed*), *prepare* takes two (*Samantha prepared her exams*), and *give* takes three (*Paul gave a tip to the waiter*). Predicators need not be verbs — *on*, *proud*, and *friend* all realize one- or two-place predicates (*The ball is on the table*; *He is proud of his daughter*). Because English requires a **finite verb** in every main clause, non-verbal predicators recruit a linking **copula** (*to be*), whereas Russian drops the present-tense copula altogether (*on inzhenjer*, literally 'he engineer').\n\nSyntactically, the constituents expressing a predicator's required arguments are its **complements**. Every constituent that does *not* express an argument — typically adding optional time, place, or manner information (*many millennia ago*, *carefully*, *with the red ribbon*) — is an **adjunct**. Removing a complement leaves a transitive predicate incomplete; removing an adjunct leaves a grammatical sentence intact. And in non-pro-drop languages like English, even when no real-world participant exists (*It is raining*; *There is confusion*), syntax inserts a semantically empty **dummy subject** purely to satisfy the clause's subject requirement.\n\n## Rearranging Fixed Word Order\n\nIn richly case-marked languages like Latin, *Lupus gallinam videt* ('the wolf sees the hen') can appear in all six permutations of subject, object, and verb to shade emphasis, because nominative and accusative endings preserve who saw whom. In English, where subject-before-verb order is rigid, speakers rely on dedicated syntactic operations instead. **Passivization** promotes an object to subject position and demotes or drops the original agent (*John loves Mary* → *Mary is loved by John*). **Clefting** splits one clause into two finite clauses anchored by a dummy *it* so a single constituent stands in the spotlight (*It is Mary John loves*; *It is Bob who always plays golf on Sundays*).\n\nQuestions expose a parallel constraint. Dutch forms yes/no questions by inverting any main verb with its subject (*Spreekt u Nederlands?*, 'Speak you Dutch?'). Modern English restricts **subject-auxiliary inversion** to modals plus *be*, *have*, and *do* (*Could you lend me a pen?*). For every other verb, English invokes **do-support**, inserting the semantically empty finite auxiliary *do* solely to carry tense and invert (*Does he go to church?*).\n\n## Combining Clauses into Composite Sentences\n\nSingle-clause sentences grow into composite ones along two structural paths. **Coordination** joins independent clauses of equal status using coordinators (*and*, *or*, *but*, *yet*) to produce a compound sentence (*John read the paper and Peter mowed the lawn*). **Subordination** embeds one dependent clause inside another via a subordinator (*that*, *while*, *who*) to build a complex sentence.\n\nSubordinate clauses mirror the exact functional roles already seen inside a simple clause. A **complement clause** fills a required argument slot of the main predicator (*Steve knew [that his time was up]* — filling the same slot as a direct-object noun phrase). An **adverbial clause** behaves as an optional adjunct (*Jenny and Julie texted each other [while the band played]*). A **relative clause** modifies a noun phrase, dividing sharply between **restrictive** relatives that identify which referent is meant (*the man who fought apartheid*) and parenthetical **non-restrictive** relatives that act as optional adjuncts (*Mikhail Kalashnikov, who was in his 20s when he created the AK-47...*). Finally, a **non-finite clause** compresses a dependent clause around an untensed infinitive (*John wants to get out*), gerund (*Paul likes playing games*), or participle (*sleeping in my orchard*), trading away independent tense and agreement for tighter syntactic integration.\n\n::: {.note .insight}\nThe distinction between required complements and optional adjuncts scales all the way up the grammar: inside a simple clause it separates objects from adverbs, and inside a complex sentence it separates complement clauses from adverbial and non-restrictive relative clauses.\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity",
        "kind": "generative"
      },
      {
        "name": "Claude",
        "kind": "generative"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "syntax-valency-and-clauses",
      "puzzleRevision": "fnv1a32:6ef161cf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:valency": {
          "x": 693.61,
          "y": 384.54,
          "pinned": false
        },
        "term:adjunct": {
          "x": 782.38,
          "y": 409.06,
          "pinned": false
        },
        "term:predicator": {
          "x": 642.73,
          "y": 472.42,
          "pinned": false
        },
        "term:argument": {
          "x": 577.45,
          "y": 390.57,
          "pinned": false
        },
        "term:complement": {
          "x": 762.1,
          "y": 309.57,
          "pinned": false
        },
        "term:copula": {
          "x": 740,
          "y": 487.26,
          "pinned": false
        },
        "term:passivization": {
          "x": 293.26,
          "y": 184.36,
          "pinned": false
        },
        "term:clefting": {
          "x": 377.53,
          "y": 261.36,
          "pinned": false
        },
        "term:subject-auxiliary inversion": {
          "x": 248.09,
          "y": 352.39,
          "pinned": false
        },
        "term:do-support": {
          "x": 174.62,
          "y": 205.16,
          "pinned": false
        },
        "term:coordination": {
          "x": 431.36,
          "y": 148.37,
          "pinned": false
        },
        "term:subordination": {
          "x": 491.67,
          "y": 259.85,
          "pinned": false
        },
        "term:relative clause": {
          "x": 564.46,
          "y": 144.74,
          "pinned": false
        },
        "term:adverbial clause": {
          "x": 484.55,
          "y": 23,
          "pinned": false
        },
        "term:non-finite clause": {
          "x": 334.69,
          "y": 48.01,
          "pinned": false
        },
        "term:dummy subject": {
          "x": 445.82,
          "y": 381.39,
          "pinned": false
        },
        "term:complement clause": {
          "x": 633.17,
          "y": 276.73,
          "pinned": false
        },
        "term:finite verb": {
          "x": 207.11,
          "y": 95.72,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2597.2,
        "score": 2597.1969714150473
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T12:19:01.273Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "syntax-valency-and-clauses",
      "puzzleRevision": "fnv1a32:6ef161cf",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 189.55,
          "pinned": false
        },
        "cluster:1": {
          "x": 728.82,
          "y": 382.22,
          "pinned": false
        },
        "cluster:2": {
          "x": 231.18,
          "y": 382.22,
          "pinned": false
        }
      },
      "bridges": {
        "term:dummy subject": {
          "x": 730.06,
          "y": 233.84,
          "pinned": false
        },
        "term:complement clause": {
          "x": 259.42,
          "y": 189.72,
          "pinned": false
        },
        "term:finite verb": {
          "x": 505.87,
          "y": 392.94,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "valency",
          "adjunct",
          "predicator",
          "argument",
          "complement",
          "copula"
        ],
        "cluster:1": [
          "passivization",
          "clefting",
          "subject-auxiliary inversion",
          "do-support"
        ],
        "cluster:2": [
          "coordination",
          "subordination",
          "relative clause",
          "adverbial clause",
          "non-finite clause"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "adjunct",
          "valency",
          "predicator",
          "argument",
          "complement",
          "copula"
        ],
        "cluster:1": [
          "clefting",
          "subject-auxiliary inversion",
          "do-support",
          "passivization"
        ],
        "cluster:2": [
          "subordination",
          "adverbial clause",
          "non-finite clause",
          "relative clause",
          "coordination"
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
        "totalLength": 944.0090075637368
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T12:19:01.295Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "syntax-valency-and-clauses",
      "puzzleRevision": "fnv1a32:6ef161cf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:valency": {
          "x": 278.35,
          "y": 584.97
        },
        "term:adjunct": {
          "x": 171.39,
          "y": 574.2
        },
        "term:predicator": {
          "x": 86.41,
          "y": 454.21
        },
        "term:argument": {
          "x": 370.96,
          "y": 321.91
        },
        "term:complement": {
          "x": 400.28,
          "y": 533.23
        },
        "term:copula": {
          "x": 136,
          "y": 326.96
        },
        "term:passivization": {
          "x": 258.47,
          "y": 22
        },
        "term:clefting": {
          "x": 213.12,
          "y": 143.09
        },
        "term:subject-auxiliary inversion": {
          "x": 600.55,
          "y": 29.01
        },
        "term:do-support": {
          "x": 544.04,
          "y": 190.94
        },
        "term:coordination": {
          "x": 879.98,
          "y": 310.98
        },
        "term:subordination": {
          "x": 582.8,
          "y": 531.67
        },
        "term:relative clause": {
          "x": 847.33,
          "y": 509.79
        },
        "term:adverbial clause": {
          "x": 727.59,
          "y": 598
        },
        "term:non-finite clause": {
          "x": 742.45,
          "y": 196.53
        },
        "term:dummy subject": {
          "x": 298.27,
          "y": 248.75
        },
        "term:complement clause": {
          "x": 480.87,
          "y": 448.56
        },
        "term:finite verb": {
          "x": 518.09,
          "y": 283.09
        },
        "cluster:0": {
          "x": 263.05,
          "y": 432.84
        },
        "cluster:1": {
          "x": 438.96,
          "y": 106.68
        },
        "cluster:2": {
          "x": 719.08,
          "y": 397.87
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-24T05:27:54.070Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-20T12:19:01.255Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
