// Generated from content/puzzles/from-binding-to-response.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "from-binding-to-response",
  "title": "From Binding to Response",
  "category": "biology",
  "subcategories": {
    "biology": "cell-biology"
  },
  "info": {
    "text": "What the receiving cell does with a chemical message: the three surface receptor architectures, the second-messenger relay they recruit, the amplification-and-eraser pairs that give signaling its gain and its shutoff, and the response — fast enzyme changes or slower gene expression — including what happens when growth signaling locks on.",
    "citations": [
      {
        "title": "Biology 2e, §9.2 Propagation of the Signal",
        "author": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/9-2-propagation-of-the-signal"
      },
      {
        "title": "Biology 2e, §9.3 Response to the Signal",
        "author": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/9-3-response-to-the-signal"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-architecture",
      "name": "The three architectures",
      "color": "teal",
      "fact": "Water-soluble ligands cannot enter, so surface receptors transduce for them: GPCRs hand the message to a G protein that swaps GDP for GTP, receptor tyrosine kinases dimerize and autophosphorylate, and ligand-gated channels simply open a pore for ions.",
      "terms": [
        "G protein–coupled receptor",
        "receptor tyrosine kinase",
        "ligand-gated ion channel"
      ],
      "seeds": [
        "G protein–coupled receptor",
        "receptor tyrosine kinase"
      ],
      "termInfo": {
        "G protein–coupled receptor": "Seven-transmembrane-helix receptor that activates a G protein by having it swap GDP for GTP; the largest receptor family — rhodopsin and the β-adrenergic receptor are GPCRs.",
        "ligand-gated ion channel": "A receptor that is also a pore: binding opens the gate and ions flow through — the nicotinic acetylcholine receptor works this way.",
        "receptor tyrosine kinase": "Enzyme-linked receptor whose two halves dimerize on ligand binding and phosphorylate each other's tyrosines; the insulin and EGF receptors are RTKs."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Cell surface receptor"
          }
        ]
      }
    },
    {
      "id": "cluster-relay",
      "name": "The cytoplasmic relay",
      "color": "blue",
      "fact": "Inside the cell, small messengers and kinases carry the signal on: G proteins activate adenylyl cyclase to make cAMP, phospholipase C cleaves PIP₂ into IP₃ and DAG, IP₃ opens the ER's calcium stores, and PKA and PKC phosphorylate downstream targets.",
      "terms": [
        "cAMP",
        "calcium ions",
        "adenylyl cyclase",
        "protein kinase A",
        "inositol trisphosphate",
        "diacylglycerol",
        "phospholipase C",
        "protein kinase C"
      ],
      "seeds": [
        "cAMP",
        "calcium ions"
      ],
      "termInfo": {
        "adenylyl cyclase": "The membrane enzyme a stimulatory G protein turns on, converting ATP into cAMP and multiplying one receptor event into many messengers.",
        "cAMP": "The classic second messenger, made from ATP by adenylyl cyclase; its main job is activating protein kinase A.",
        "calcium ions": "The universal intracellular messenger: kept scarce in the cytoplasm, stockpiled in the ER, released to trigger secretion, contraction, and more.",
        "diacylglycerol": "The membrane-bound half of cleaved PIP₂; it stays in the bilayer and activates protein kinase C.",
        "inositol trisphosphate": "The water-soluble half of cleaved PIP₂; it diffuses to the ER and opens calcium channels, releasing stored Ca²⁺.",
        "phospholipase C": "The enzyme that cleaves PIP₂ into IP₃ and DAG, launched by its own kind of G protein.",
        "protein kinase A": "The cAMP-dependent kinase; it phosphorylates serine and threonine on targets that differ by cell type, so the same cAMP does different jobs.",
        "protein kinase C": "The DAG-activated kinase; it phosphorylates serine and threonine and can free the transcription factor NF-κB by inactivating its inhibitor."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Second messenger system"
          }
        ]
      }
    },
    {
      "id": "cluster-gain-reset",
      "name": "Gain and reset",
      "color": "amber",
      "fact": "Every activation step is enzymatic, so a few ligand molecules multiply into a cellular response — and each gain step has a matching eraser: phosphodiesterase destroys cAMP, phosphatases strip phosphates, GTP hydrolysis re-caps the G protein, and receptors can be silenced or removed.",
      "terms": [
        "signal amplification",
        "phosphodiesterase",
        "GTP hydrolysis",
        "phosphatases",
        "receptor down-regulation"
      ],
      "seeds": [
        "signal amplification",
        "phosphodiesterase"
      ],
      "termInfo": {
        "GTP hydrolysis": "The G protein's built-in self-timer: it hydrolyzes its bound GTP back to GDP and switches itself off.",
        "phosphatases": "The counter-enzymes to kinases, stripping phosphates back off and reversing the cascade.",
        "phosphodiesterase": "The enzyme that destroys cAMP, converting it to AMP — the reason a cAMP signal lasts milliseconds, and the target of drugs like sildenafil.",
        "receptor down-regulation": "Damping a persistent signal: receptors can be phosphorylated into silence or swallowed into the cell by endocytosis.",
        "signal amplification": "Enzymatic cascades multiply the signal: one receptor event activates many G proteins, each making many second messengers."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Signal transduction"
          }
        ]
      }
    },
    {
      "id": "cluster-response",
      "name": "The response, and when it breaks",
      "color": "magenta",
      "fact": "The same messenger does different things in different cells — epinephrine triggers glycogen breakdown in muscle — through fast changes in protein activity or slower changes in gene expression, and when a growth signal locks on, as mutated RAS does, the result can be cancer.",
      "terms": [
        "RAS oncogene",
        "glycogen breakdown cascade",
        "gene-expression response",
        "tissue-specific response"
      ],
      "seeds": [
        "RAS oncogene",
        "glycogen breakdown cascade"
      ],
      "termInfo": {
        "RAS oncogene": "Ras locked in its GTP-bound, signal-on state — mutated in roughly 30% of human cancers; the cost of a relay that cannot shut off.",
        "gene-expression response": "The slow path: signals reach the nucleus and change transcription or translation — ERK through the translation machinery, NF-κB through transcription.",
        "glycogen breakdown cascade": "Epinephrine in muscle: GPCR → cAMP → PKA → phosphorylase kinase → glycogen phosphorylase frees glucose, while glycogen synthase is shut off.",
        "tissue-specific response": "The same messenger, different outcomes: cAMP mobilizes glucose in muscle but triggers hormone secretion in endocrine cells, because PKA's targets differ."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Signal transduction"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-receptor-picks-messenger",
      "term": "the receptor picks its messenger",
      "clusters": [
        0,
        1
      ],
      "fact": "Architecture routes the relay: GPCRs activate G proteins that run second-messenger systems — adenylyl cyclase making cAMP, or phospholipase C making IP₃ and DAG — while receptor tyrosine kinases launch phosphorylation cascades such as Ras–MAPK.",
      "info": {
        "text": "Architecture is destiny: which receptor a ligand meets decides which cytoplasmic relay runs.",
        "links": [
          {
            "href": "wiki:Signal transduction"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "G protein–coupled receptor",
        "adenylyl cyclase"
      ]
    },
    {
      "id": "bridge-activation-eraser",
      "term": "every activation has an eraser",
      "clusters": [
        1,
        2
      ],
      "fact": "Each gain step in the relay is paired with a terminator: phosphodiesterase against cAMP, phosphatases against kinases, GTP hydrolysis against the G-protein swap, calcium pumps against ER release — amplification and reset are designed as a pair.",
      "info": {
        "text": "Signaling's gain and its shutoff are designed as matched pairs.",
        "links": [
          {
            "href": "wiki:Signal transduction"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "cAMP",
        "phosphodiesterase"
      ]
    },
    {
      "id": "bridge-drug-targets",
      "term": "receptors as drug targets",
      "clusters": [
        0,
        3
      ],
      "fact": "Because the surface architectures receive the signal, they are where medicine intervenes: roughly a third of FDA-approved drugs act on GPCRs, and Herceptin treats HER2-overexpressing tumors at the receptor tyrosine kinase — the machinery whose failure drives cancer is the therapeutic doorway.",
      "info": {
        "text": "Reception is the doorway medicine uses.",
        "links": [
          {
            "href": "wiki:Receptor tyrosine kinase"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "receptor tyrosine kinase",
        "RAS oncogene"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-no-phosphorylation",
      "prompt": "Which of these receptors never phosphorylate anything themselves?",
      "explanation": "GPCRs hand the work to a G protein and ligand-gated channels just open a pore; the receptor tyrosine kinase is the family that phosphorylates — dimerizing and autophosphorylating its own tyrosines.",
      "targets": [
        "G protein–coupled receptor",
        "ligand-gated ion channel"
      ]
    },
    {
      "id": "lens-pip2-products",
      "prompt": "Which relay members are produced by cleaving a single membrane lipid?",
      "explanation": "Phospholipase C cleaves PIP₂ once, yielding the water-soluble IP₃ and the membrane-bound DAG. Phospholipase C does the cleaving rather than resulting from it, and calcium is released afterward by IP₃.",
      "targets": [
        "inositol trisphosphate",
        "diacylglycerol"
      ]
    },
    {
      "id": "lens-shutoff",
      "prompt": "Which terms describe actively shutting a signal off?",
      "explanation": "Each is an eraser: the G protein re-caps its GTP, phosphodiesterase destroys cAMP, phosphatases strip phosphates back off, and receptors are silenced or removed. Signal amplification is the opposing motion — gain, not shutoff.",
      "targets": [
        "GTP hydrolysis",
        "phosphodiesterase",
        "phosphatases",
        "receptor down-regulation"
      ]
    },
    {
      "id": "lens-ras-locked-on",
      "prompt": "Which single mutated molecule locks growth signaling on, in roughly 30% of human cancers?",
      "explanation": "Mutated Ras cannot hydrolyze its GTP, so the MAPK cascade stays lit and cells divide on command — the failure mode that makes termination matter.",
      "targets": [
        "RAS oncogene"
      ]
    },
    {
      "id": "lens-camp-pair",
      "prompt": "Which two terms team a second messenger with its dedicated eraser?",
      "explanation": "cAMP is made by adenylyl cyclase and destroyed by phosphodiesterase — the canonical activation–termination pair. Phosphatases erase phosphorylations in general rather than one messenger, and GTP hydrolysis resets the G protein itself.",
      "targets": [
        "cAMP",
        "phosphodiesterase"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "signals-and-the-membrane",
        "reason": "Start at the membrane: how signals are addressed and how ligand chemistry decides who needs a surface receptor at all — the admission decision this board picks up from."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From binding to response: the machinery inside",
    "summary": "How a surface receptor turns binding into action: three architectures, the cytoplasmic relay, the pairing of amplification with shutoff, and the response — and what cancer looks like when shutoff fails.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "A message has arrived at the surface — a water-soluble ligand that cannot enter has bound a receptor. Everything interesting now happens in the machinery that converts binding into behavior, and it runs in four moves: transduce, relay, amplify and erase, respond.\r\n\r\n**Transduce: three ways across.** Surface receptors come in three architectures, and each solves the same problem differently. A G protein–coupled receptor — a seven-transmembrane-helix receptor and the largest receptor family, including rhodopsin and the β-adrenergic receptor — does not act alone: it hands the message to a G protein just inside the membrane, which swaps its GDP for GTP and switches on. A receptor tyrosine kinase instead is its own enzyme: on binding, its two halves dimerize and phosphorylate each other's tyrosines, creating docking sites for the cascade to come — this is how the insulin and EGF receptors work. A ligand-gated ion channel is the most direct: binding opens a pore, ions flow, done — the nicotinic acetylcholine receptor at the neuromuscular junction.\r\n\r\n**Relay: the cytoplasmic broadcast.** Which architecture a receptor uses decides which second messengers carry the signal inward. GPCRs activate G proteins that turn on adenylyl cyclase, the membrane enzyme that makes cAMP from ATP; cAMP's main job is activating protein kinase A, which phosphorylates targets that differ by cell type. Other G proteins launch phospholipase C, which cleaves the membrane lipid PIP₂ into two messengers at once: water-soluble inositol trisphosphate, which diffuses to the ER and opens its calcium stores, and membrane-bound diacylglycerol, which activates protein kinase C. Calcium ions themselves are the universal intracellular messenger — kept scarce in the cytoplasm, stockpiled in the ER, and released to trigger secretion, contraction, or more signaling. Receptor tyrosine kinases skip second messengers and build phosphorylation cascades, the best known running through Ras to MAPK.\r\n\r\n**Amplify and erase.** Every step of the relay is enzymatic, which is why a handful of hormone molecules can mobilize a whole cell: one receptor activates many G proteins, each making many second messengers — signal amplification. But every activation has a matching eraser. The G protein hydrolyzes its own GTP and switches off. Phosphodiesterase destroys cAMP. Phosphatases strip phosphates back off. Receptors can be silenced or swallowed into the cell. Gain and shutoff are designed as a pair.\r\n\r\n**Respond — and break.** The response is fast or slow. Fast responses change protein activity: in muscle, epinephrine's cascade ends with glycogen phosphorylase releasing glucose while glycogen synthase stands down. Slow responses reach the nucleus and change gene expression — ERK through the translation machinery, NF-κB through transcription. The same messenger does different things in different cells — the tissue-specific response — because the targets it meets differ. And when shutoff fails, the machinery becomes the disease: mutated RAS cannot hydrolyze its GTP, stays locked signal-on, and drives uncontrolled division in roughly 30% of human cancers — which is also why the receptors themselves are medicine's favorite doorway, from GPCR-targeting drugs to Herceptin at the HER2 receptor.\r\n\r\n::: {.note .insight}\r\nSignaling is a chain of paired moves — binding and transduction, activation and erasure, response and termination. Once each name marks one link in that chain, the vocabulary reads itself.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
        "reasoning": "high"
      }
    ]
  },
  "boardLimitWaivers": [
    {
      "waiverType": "cluster-term-count",
      "puzzleId": "from-binding-to-response",
      "targetId": "cluster-relay",
      "approvedCount": 8,
      "reason": "All 8 relay terms are distinct sourced jobs (OpenStax Biology 2e §9.2): the message (cAMP), its maker (adenylyl cyclase), the cAMP-dependent kinase (PKA), the two PIP₂ cleavage products (IP₃, DAG) and the enzyme that cleaves them (phospholipase C), the DAG-dependent kinase (PKC), and the ion messenger (calcium ions). Each appears in a cluster or bridge fact, so dropping any orphans a real concept; the approved ceiling of 8 exactly fits the honest board.",
      "grantedBy": "f7f08663-aecc-5415-8e02-383a6bb9b480",
      "grantedAt": "2026-11-20T22:13:44.225Z"
    }
  ]
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "from-binding-to-response",
      "puzzleRevision": "fnv1a32:e3059cae",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:G protein–coupled receptor": {
          "x": 708.34,
          "y": 23,
          "pinned": false
        },
        "term:receptor tyrosine kinase": {
          "x": 816.22,
          "y": 197.62,
          "pinned": false
        },
        "term:ligand-gated ion channel": {
          "x": 913.84,
          "y": 24,
          "pinned": false
        },
        "term:cAMP": {
          "x": 214.35,
          "y": 145.57,
          "pinned": false
        },
        "term:calcium ions": {
          "x": 223.27,
          "y": 266.83,
          "pinned": false
        },
        "term:adenylyl cyclase": {
          "x": 363.17,
          "y": 29.91,
          "pinned": false
        },
        "term:protein kinase A": {
          "x": 321.79,
          "y": 172.83,
          "pinned": false
        },
        "term:inositol trisphosphate": {
          "x": 91.3,
          "y": 185.97,
          "pinned": false
        },
        "term:diacylglycerol": {
          "x": 119.41,
          "y": 344.84,
          "pinned": false
        },
        "term:phospholipase C": {
          "x": 69.28,
          "y": 23,
          "pinned": false
        },
        "term:protein kinase C": {
          "x": 214.45,
          "y": 34.64,
          "pinned": false
        },
        "term:signal amplification": {
          "x": 633.43,
          "y": 602.51,
          "pinned": false
        },
        "term:phosphodiesterase": {
          "x": 542.78,
          "y": 465.22,
          "pinned": false
        },
        "term:GTP hydrolysis": {
          "x": 763.45,
          "y": 687,
          "pinned": false
        },
        "term:phosphatases": {
          "x": 511.33,
          "y": 687,
          "pinned": false
        },
        "term:receptor down-regulation": {
          "x": 396.22,
          "y": 574.38,
          "pinned": false
        },
        "term:RAS oncogene": {
          "x": 864.59,
          "y": 351.6,
          "pinned": false
        },
        "term:glycogen breakdown cascade": {
          "x": 800.82,
          "y": 506.68,
          "pinned": false
        },
        "term:gene-expression response": {
          "x": 1002.4,
          "y": 267.95,
          "pinned": false
        },
        "term:tissue-specific response": {
          "x": 1002.4,
          "y": 467.14,
          "pinned": false
        },
        "term:the receptor picks its messenger": {
          "x": 520.31,
          "y": 156.38,
          "pinned": false
        },
        "term:every activation has an eraser": {
          "x": 379.35,
          "y": 356.93,
          "pinned": false
        },
        "term:receptors as drug targets": {
          "x": 673.69,
          "y": 341.24,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4647.42,
        "score": 4647.416723856457
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-11-20T22:34:18.906Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "from-binding-to-response",
      "puzzleRevision": "fnv1a32:e3059cae",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 504.65,
          "y": 213.58,
          "pinned": false
        },
        "cluster:1": {
          "x": 894.5,
          "y": 343.33,
          "pinned": false
        },
        "cluster:2": {
          "x": 528.83,
          "y": 520.36,
          "pinned": true
        },
        "cluster:3": {
          "x": 205.5,
          "y": 382.67,
          "pinned": false
        }
      },
      "bridges": {
        "term:the receptor picks its messenger": {
          "x": 776.11,
          "y": 93.68,
          "pinned": false
        },
        "term:every activation has an eraser": {
          "x": 838.7,
          "y": 587.16,
          "pinned": true
        },
        "term:receptors as drug targets": {
          "x": 258.91,
          "y": 201.96,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "G protein–coupled receptor",
          "receptor tyrosine kinase",
          "ligand-gated ion channel"
        ],
        "cluster:1": [
          "cAMP",
          "calcium ions",
          "adenylyl cyclase",
          "protein kinase A",
          "inositol trisphosphate",
          "diacylglycerol",
          "phospholipase C",
          "protein kinase C"
        ],
        "cluster:2": [
          "signal amplification",
          "phosphodiesterase",
          "GTP hydrolysis",
          "phosphatases",
          "receptor down-regulation"
        ],
        "cluster:3": [
          "RAS oncogene",
          "glycogen breakdown cascade",
          "gene-expression response",
          "tissue-specific response"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "ligand-gated ion channel",
          "G protein–coupled receptor",
          "receptor tyrosine kinase"
        ],
        "cluster:1": [
          "calcium ions",
          "adenylyl cyclase",
          "protein kinase C",
          "inositol trisphosphate",
          "protein kinase A",
          "phospholipase C",
          "diacylglycerol",
          "cAMP"
        ],
        "cluster:2": [
          "phosphatases",
          "phosphodiesterase",
          "receptor down-regulation",
          "signal amplification",
          "GTP hydrolysis"
        ],
        "cluster:3": [
          "RAS oncogene",
          "glycogen breakdown cascade",
          "gene-expression response",
          "tissue-specific response"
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
        "totalLength": 1012.0795266138783
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-11-20T22:42:40.547Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "from-binding-to-response",
      "puzzleRevision": "fnv1a32:e3059cae",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:G protein–coupled receptor": {
          "x": 616.13,
          "y": 117.57
        },
        "term:receptor tyrosine kinase": {
          "x": 397.5,
          "y": 120.1
        },
        "term:ligand-gated ion channel": {
          "x": 526.13,
          "y": 314.87
        },
        "term:cAMP": {
          "x": 840.62,
          "y": 248.67
        },
        "term:calcium ions": {
          "x": 877.68,
          "y": 364.43
        },
        "term:adenylyl cyclase": {
          "x": 825.3,
          "y": 94.58
        },
        "term:protein kinase A": {
          "x": 718.55,
          "y": 226.72
        },
        "term:inositol trisphosphate": {
          "x": 1010.7,
          "y": 435.61
        },
        "term:diacylglycerol": {
          "x": 935.66,
          "y": 22
        },
        "term:phospholipase C": {
          "x": 1032.75,
          "y": 265.35
        },
        "term:protein kinase C": {
          "x": 1029.6,
          "y": 109.32
        },
        "term:signal amplification": {
          "x": 859.06,
          "y": 667.42
        },
        "term:phosphodiesterase": {
          "x": 520.41,
          "y": 539.51
        },
        "term:GTP hydrolysis": {
          "x": 572.51,
          "y": 688
        },
        "term:phosphatases": {
          "x": 714.83,
          "y": 688
        },
        "term:receptor down-regulation": {
          "x": 403.51,
          "y": 688
        },
        "term:RAS oncogene": {
          "x": 363.53,
          "y": 435.06
        },
        "term:glycogen breakdown cascade": {
          "x": 260.11,
          "y": 517.15
        },
        "term:gene-expression response": {
          "x": 107.51,
          "y": 195.98
        },
        "term:tissue-specific response": {
          "x": 125.38,
          "y": 594.13
        },
        "term:the receptor picks its messenger": {
          "x": 686.27,
          "y": 30.12
        },
        "term:every activation has an eraser": {
          "x": 695.41,
          "y": 429.43
        },
        "term:receptors as drug targets": {
          "x": 305.95,
          "y": 270.48
        },
        "cluster:0": {
          "x": 500.62,
          "y": 213.56
        },
        "cluster:1": {
          "x": 889.76,
          "y": 183.71
        },
        "cluster:2": {
          "x": 660.12,
          "y": 604.43
        },
        "cluster:3": {
          "x": 138.26,
          "y": 349.85
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-11-20T22:42:16.182Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "auto",
    "savedAt": "2026-11-20T22:34:18.863Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
