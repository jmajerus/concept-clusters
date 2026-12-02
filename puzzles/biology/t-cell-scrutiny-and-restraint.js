// Generated from content/puzzles/t-cell-scrutiny-and-restraint.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "t-cell-scrutiny-and-restraint",
  "title": "Cell by Cell — How T Cells Inspect the Body and Spare the Self",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "Antibodies work in fluids; T cells work cell by cell. The lesson here is inspection and restraint: every cell must display its internal chemistry on MHC molecules, a randomly assembled receptor reads the display, a danger-licensed second signal decides whether the reader may act — and thymic training plus regulatory police keep all that firepower off the body itself.",
    "links": [
      {
        "href": "wiki:T cell"
      }
    ],
    "citations": [
      {
        "title": "Adaptive Immune Response — Biology 2e, §42.2",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/42-2-adaptive-immune-response"
      },
      {
        "title": "Disruptions in the Immune System — Biology 2e, §42.4",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/42-4-disruptions-in-the-immune-system"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-display",
      "name": "Display for inspection",
      "color": "teal",
      "fact": "No cell can hide: fragments of the proteins a cell makes — or has swallowed — are held up on MHC molecules at its surface, where passing T cells can read them.",
      "terms": [
        "MHC class I",
        "MHC class II",
        "antigen presentation",
        "antigen-presenting cell"
      ],
      "seeds": [
        "MHC class I",
        "MHC class II"
      ],
      "termInfo": {
        "MHC class I": {
          "text": "The display case on nearly every nucleated cell; it shows fragments of the cell's own current protein manufacturing — including anything a virus makes inside.",
          "links": [
            {
              "href": "wiki:MHC class I"
            }
          ]
        },
        "MHC class II": {
          "text": "The display case on professional antigen-presenting cells only; it shows fragments of material the cell has engulfed.",
          "links": [
            {
              "href": "wiki:MHC class II"
            }
          ]
        },
        "antigen presentation": {
          "text": "The act of displaying peptide fragments on MHC molecules — the only form in which T cells can recognize antigen at all.",
          "links": [
            {
              "href": "wiki:Antigen presentation"
            }
          ]
        },
        "antigen-presenting cell": {
          "text": "The professionals — dendritic cells, macrophages, B cells — that display class II and are entitled to license a T cell response with co-stimulation.",
          "links": [
            {
              "href": "wiki:Antigen-presenting cell"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Antigen presentation"
          }
        ]
      }
    },
    {
      "id": "cluster-reader",
      "name": "The reader",
      "color": "blue",
      "fact": "Each T cell carries one randomly assembled receptor that fits a single peptide-MHC pairing, and a co-receptor that grips the MHC class and commits the cell to its future role.",
      "terms": [
        "T cell receptor",
        "CD4",
        "CD8",
        "MHC restriction"
      ],
      "seeds": [
        "T cell receptor",
        "CD4"
      ],
      "termInfo": {
        "CD4": {
          "text": "The co-receptor that grips MHC class II; its presence commits a T cell to the helper career — and makes it HIV's preferred target.",
          "links": [
            {
              "href": "wiki:CD4"
            }
          ]
        },
        "CD8": {
          "text": "The co-receptor that grips MHC class I; its presence commits a T cell to the killer career.",
          "links": [
            {
              "href": "wiki:CD8"
            }
          ]
        },
        "MHC restriction": {
          "text": "The rule that a T cell receptor recognizes its peptide only in the context of a self-MHC molecule — recognition is always of peptide-plus-display.",
          "links": [
            {
              "href": "wiki:MHC restriction"
            }
          ]
        },
        "T cell receptor": {
          "text": "The randomly assembled surface receptor that recognizes one specific peptide-MHC combination — built by the same V(D)J recombination that builds antibodies.",
          "links": [
            {
              "href": "wiki:T-cell receptor"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:T-cell receptor"
          }
        ]
      }
    },
    {
      "id": "cluster-interlock",
      "name": "The second key",
      "color": "amber",
      "fact": "Receptor engagement alone never arms a T cell: a second signal, available only from cells that have certified danger, must follow — or the cell shuts itself off for good.",
      "terms": [
        "co-stimulation",
        "CD28",
        "anergy"
      ],
      "seeds": [
        "co-stimulation",
        "CD28"
      ],
      "termInfo": {
        "CD28": {
          "text": "The receptor on the T cell that receives the co-stimulatory signal (the B7 molecules an armed antigen-presenting cell displays).",
          "links": [
            {
              "href": "wiki:CD28"
            }
          ]
        },
        "anergy": {
          "text": "The permanent functional shutdown of a T cell whose receptor engaged without co-stimulation — the price of acting on the first key alone.",
          "links": [
            {
              "href": "wiki:Clonal anergy"
            }
          ]
        },
        "co-stimulation": {
          "text": "The second, permission-granting signal an antigen-presenting cell delivers only after its own innate sensors have detected danger.",
          "links": [
            {
              "href": "wiki:Co-stimulation"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Co-stimulation"
          }
        ]
      }
    },
    {
      "id": "cluster-effector",
      "name": "Effector action",
      "color": "magenta",
      "fact": "Armed T cells act in two currencies: killers execute exactly the cell they inspected, and helpers broadcast chemical commands that direct every other immune player.",
      "terms": [
        "cytotoxic T cell",
        "helper T cell",
        "perforin",
        "granzyme"
      ],
      "seeds": [
        "cytotoxic T cell",
        "helper T cell"
      ],
      "termInfo": {
        "cytotoxic T cell": {
          "text": "The CD8 killer: inspects class I displays and executes any cell showing foreign peptide with addressed, single-cell precision.",
          "links": [
            {
              "href": "wiki:Cytotoxic T cell"
            }
          ]
        },
        "granzyme": {
          "text": "The serine protease delivered through perforin's pores that triggers the target cell's self-destruction program.",
          "links": [
            {
              "href": "wiki:Granzyme"
            }
          ]
        },
        "helper T cell": {
          "text": "The CD4 orchestrator: reads class II displays and commands other immune cells through cytokines and contact signals — including the T follicular helpers that sharpen B cells.",
          "links": [
            {
              "href": "wiki:T helper cell"
            }
          ]
        },
        "perforin": {
          "text": "The pore-forming protein the killer releases to open an entry route into the target cell's membrane.",
          "links": [
            {
              "href": "wiki:Perforin-1"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Cytotoxic T cell"
          }
        ]
      }
    },
    {
      "id": "cluster-tolerance",
      "name": "Training and restraint",
      "color": "olive",
      "fact": "Before service and after it, the system tests every T cell against the body itself — keeping those that read self-display usefully, deleting those that grip it too hard, and policing the rest.",
      "terms": [
        "thymus",
        "regulatory T cell",
        "positive selection",
        "negative selection",
        "central tolerance"
      ],
      "seeds": [
        "thymus",
        "regulatory T cell"
      ],
      "termInfo": {
        "central tolerance": {
          "text": "The thymus's overall discipline: shape the repertoire to read self-MHC usefully (positive) while removing strong self-reactivity (negative).",
          "links": [
            {
              "href": "wiki:Central tolerance"
            }
          ]
        },
        "negative selection": {
          "text": "The thymic gate that deletes T cells whose receptors grip self-peptides on self-MHC too strongly — the core deletion of central tolerance.",
          "links": [
            {
              "href": "wiki:Central tolerance"
            }
          ]
        },
        "positive selection": {
          "text": "The thymic gate that keeps T cells whose receptors can bind self-MHC usefully; readers that fail the test die of neglect.",
          "links": [
            {
              "href": "wiki:Central tolerance"
            }
          ]
        },
        "regulatory T cell": {
          "text": "The policing CD4 lineage (Treg) that suppresses self-directed responses in the tissues — the periphery's half of tolerance; its failure is autoimmunity.",
          "links": [
            {
              "href": "wiki:Regulatory T cell"
            }
          ]
        },
        "thymus": {
          "text": "The organ where T cells mature and face their entrance exams against the body's own display.",
          "links": [
            {
              "href": "wiki:Thymus"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Central tolerance"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-peptide-mhc",
      "term": "peptide-MHC complex",
      "clusters": [
        0,
        1
      ],
      "fact": "The receptor and its co-receptor read as one unit: the T cell receptor grips the peptide while CD4 or CD8 grips the MHC class beside it — a T cell never sees a peptide without its display context.",
      "info": {
        "links": [
          {
            "href": "wiki:MHC restriction"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "bridge-licensed-display",
      "term": "licensed display",
      "clusters": [
        0,
        2
      ],
      "fact": "Co-stimulation is delivered by the same antigen-presenting cell that showed the peptide, and only because that cell's own innate sensors detected danger — display plus alarm, certified by one cell.",
      "info": {
        "links": [
          {
            "href": "wiki:Antigen-presenting cell"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "antigen-presenting cell",
        "co-stimulation"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "bridge-two-key-rule",
      "term": "two-key rule",
      "clusters": [
        1,
        2
      ],
      "fact": "A receptor engaged without its second key does not fire — it drives the T cell into anergy, a permanent refusal; acting requires both the specific match and the danger certificate.",
      "info": {
        "links": [
          {
            "href": "wiki:Clonal anergy"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "T cell receptor",
        "co-stimulation"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "bridge-checked-everywhere",
      "term": "checked everywhere",
      "clusters": [
        2,
        4
      ],
      "fact": "The two-key rule is thymic discipline continued into the tissues: survivors that escaped deletion still cannot act without co-stimulation, and regulatory T cells specialize in revoking what permission remains.",
      "info": {
        "links": [
          {
            "href": "wiki:Regulatory T cell"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "co-stimulation",
        "regulatory T cell"
      ]
    },
    {
      "id": "bridge-two-arsenals",
      "term": "one recognition, two arsenals",
      "clusters": [
        1,
        3
      ],
      "fact": "Which co-receptor a T cell carried in the thymus chooses its weapon: CD8-matched readers become the killers; CD4-matched readers become the orchestrators.",
      "info": {
        "links": [
          {
            "href": "wiki:T helper cell"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "bridge-display-driven-kill",
      "term": "display-driven kill",
      "clusters": [
        0,
        3
      ],
      "fact": "The cytotoxic package is addressed: perforin and granzymes travel into exactly the cell whose MHC class I showed the foreign peptide — the inspection ends in a single-cell execution.",
      "info": {
        "links": [
          {
            "href": "wiki:Cytotoxic T cell"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "MHC class I",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "lens-two-displays",
      "prompt": "One display molecule reports the cell's own current protein manufacturing — including anything a virus builds inside; the other reports what a professional scavenger cell swallowed. Which two terms are they?",
      "explanation": "MHC class I reports the cell's own current manufacturing — which is why a virus inside a cell cannot avoid being advertised. MHC class II reports what a professional antigen-presenting cell has swallowed. Antigen presentation is the act, not a molecule; the antigen-presenting cell is the professional that owns the class II case.",
      "label": "Two display cases",
      "targets": [
        "MHC class I",
        "MHC class II"
      ],
      "reasons": {
        "MHC class I": "Samples the cell's own cytosolic proteins, viral or not.",
        "MHC class II": "Displays engulfed material on professional antigen-presenting cells."
      }
    },
    {
      "id": "lens-coreceptor-careers",
      "prompt": "CD8-matched readers adopt one effector career, CD4-matched readers another. Which two terms name those careers?",
      "explanation": "The CD8 co-receptor's readers become cytotoxic T cells, executing the displaying cell; the CD4 co-receptor's readers become helper T cells, commanding the rest of the immune system. Perforin and granzyme are the killers' tools, not the careers.",
      "label": "Careers",
      "targets": [
        "cytotoxic T cell",
        "helper T cell"
      ],
      "reasons": {
        "cytotoxic T cell": "The CD8-matched career: single-cell execution.",
        "helper T cell": "The CD4-matched career: orchestration via chemical commands."
      }
    },
    {
      "id": "lens-kill-package",
      "prompt": "A cytotoxic kill has an address and a payload. Which three terms name where the package is sent and what it delivers?",
      "explanation": "The kill is display-driven: the package goes to exactly the cell whose MHC class I showed the foreign peptide — that display is the address. Perforin opens the delivery route and granzymes trigger the self-destruction program. The cytotoxic T cell is the shooter rather than the package, and MHC class II is not involved because killers inspect class I displays.",
      "label": "The addressed package",
      "targets": [
        "MHC class I",
        "perforin",
        "granzyme"
      ],
      "reasons": {
        "granzyme": "Triggers the target's self-destruction once inside.",
        "perforin": "Opens the delivery route into the target membrane.",
        "MHC class I": "The display that addresses the kill to one specific presenting cell."
      }
    },
    {
      "id": "lens-second-key",
      "prompt": "Name the second-key system's receiver on the T cell — and the permanent refusal that results when only the first key turns.",
      "explanation": "CD28 is the T cell's receiver for the co-stimulatory signal, and anergy is the permanent shutdown earned when the first key turns alone. Co-stimulation is the signal itself rather than its receiver, and regulatory T cells revoke permission rather than refuse it.",
      "label": "Second key",
      "targets": [
        "CD28",
        "anergy"
      ],
      "reasons": {
        "CD28": "The T cell surface receptor that receives the co-stimulatory signal.",
        "anergy": "The lasting functional shutdown after receptor engagement without co-stimulation."
      }
    },
    {
      "id": "lens-thymic-gates",
      "prompt": "The thymus applies two opposite tests to every young T cell. Which two terms name the tests?",
      "explanation": "Positive selection keeps readers that bind self-MHC usefully; negative selection deletes those that grip self-peptide too tightly. Central tolerance is the umbrella outcome of both gates, and the thymus is the academy rather than a gate.",
      "label": "Entrance exams",
      "targets": [
        "positive selection",
        "negative selection"
      ],
      "reasons": {
        "negative selection": "Deletes receptors that grip self-peptide too fiercely.",
        "positive selection": "Keeps receptors that can read self-MHC at all; the rest die of neglect."
      }
    },
    {
      "id": "lens-self-safeguards",
      "prompt": "The system keeps several independent safeguards against attacking the self. Which three terms name distinct safeguards — one thymic, one permissions-based, one policing?",
      "explanation": "Three independent safeguards at different points: negative selection removes the most self-reactive cells before service, the two-key rule denies them permission in the tissues even if they slip through, and regulatory T cells suppress any residual self-directed response. Anergy is the two-key rule's consequence rather than an independent safeguard, and central tolerance is the umbrella term covering the thymic gates rather than a third mechanism.",
      "label": "Safeguards against self",
      "targets": [
        "negative selection",
        "two-key rule",
        "regulatory T cell"
      ],
      "reasons": {
        "negative selection": "The thymic deletion of strongly self-reactive cells.",
        "regulatory T cell": "The tissue-level police that suppress self-directed responses.",
        "two-key rule": "No action without danger-certified co-stimulation, wherever the cell is."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "innate-threat-recognition",
        "reason": "The alarm that licenses an antigen-presenting cell to co-stimulate comes from that board's pattern-sensing front line."
      },
      {
        "id": "antibody-diversity-and-selection",
        "reason": "The other adaptive arm: receptor assembly parallels, plus the T follicular helper cells this board trains to direct antibody sharpening."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Cell by Cell",
    "summary": "How T cells read the fragments every cell must display on MHC molecules, how a second danger-licensed signal decides whether they may act, and how thymic training and regulatory police keep the firepower off the body itself.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "When the innate first response cannot finish the job — or when a threat hides inside your own cells — the adaptive system's second arm takes over: T cells, the immune system's inspectors.\r\n\r\nWhy inspection? Antibodies patrol body fluids, but they cannot see inside a cell, and many threats — viruses above all — live exactly there. The vertebrate answer is elegant: every cell must display fragments of its internal chemistry at its surface, like a shop window. Antigen presentation is that display, and the display cases are MHC molecules. MHC class I, carried by nearly all nucleated cells, shows fragments of the proteins the cell is currently making — so a hijacked cell is forced to advertise its hijacker. MHC class II, carried only by professional antigen-presenting cells such as dendritic cells, macrophages, and B cells, shows fragments of material the cell has swallowed — the report from the scene.\r\n\r\nThe readers. Each T cell carries one T cell receptor, randomly assembled like its antibody cousins, that fits one particular peptide-in-MHC. A co-receptor rides along: CD8 grips MHC class I, CD4 grips MHC class II. This pairing rule — MHC restriction — also decides careers: CD8-matched cells become cytotoxic T cells, the killers; CD4-matched cells become helper T cells, the orchestrators.\r\n\r\nPermission. A matching display is not enough. A T cell acts only when the antigen-presenting cell also delivers co-stimulation — a second signal, received through the T cell's CD28, that only danger-detecting cells provide. The first key without the second does not simply fail: it teaches the T cell a permanent refusal called anergy. This two-key rule is how the system tells a dangerous intruder from a comfortably tolerated neighbor.\r\n\r\nAction. A cytotoxic T cell that finds its match executes the presenting cell: perforin opens entry holes in the target's membrane, granzymes slip through and trigger self-destruction — a kill addressed to one inspected cell. Helper T cells instead release cytokines, chemical commands that sharpen macrophages, support B cells' antibody work, and coordinate the whole response.\r\n\r\nRestraint. Why doesn't this army attack the body? In the thymus, the T cell's training academy, two gates run in sequence. Positive selection keeps only cells whose receptors can read self-MHC usefully — readers that fail die of neglect. Negative selection deletes cells whose receptors grip self-peptides too tightly. Together these gates are central tolerance. Survivors are still policed in the tissues by regulatory T cells, which suppress any response that turns on the self. When training or policing fails, the result is autoimmunity.\r\n\r\nThe theme here is controlled violence: a system built to kill cells, aimed by display, gated by permission, and disciplined against self."
    },
    "links": [
      {
        "href": "wiki:T cell"
      }
    ]
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "t-cell-scrutiny-and-restraint",
      "puzzleRevision": "fnv1a32:05ebf420",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:MHC class I": {
          "x": 389.63,
          "y": 445.52,
          "pinned": false
        },
        "term:MHC class II": {
          "x": 316.19,
          "y": 540.98,
          "pinned": false
        },
        "term:antigen presentation": {
          "x": 461.71,
          "y": 572.09,
          "pinned": false
        },
        "term:antigen-presenting cell": {
          "x": 539.61,
          "y": 406,
          "pinned": false
        },
        "term:T cell receptor": {
          "x": 390.05,
          "y": 147.96,
          "pinned": false
        },
        "term:CD4": {
          "x": 354.42,
          "y": 49.52,
          "pinned": false
        },
        "term:CD8": {
          "x": 302.09,
          "y": 91.18,
          "pinned": false
        },
        "term:MHC restriction": {
          "x": 458.47,
          "y": 23,
          "pinned": false
        },
        "term:co-stimulation": {
          "x": 649.99,
          "y": 112.94,
          "pinned": false
        },
        "term:CD28": {
          "x": 753.8,
          "y": 99.33,
          "pinned": false
        },
        "term:anergy": {
          "x": 720.44,
          "y": 27.17,
          "pinned": false
        },
        "term:cytotoxic T cell": {
          "x": 100.42,
          "y": 363.09,
          "pinned": false
        },
        "term:helper T cell": {
          "x": 62.95,
          "y": 497.29,
          "pinned": false
        },
        "term:perforin": {
          "x": 54.27,
          "y": 248.44,
          "pinned": false
        },
        "term:granzyme": {
          "x": 175.57,
          "y": 515.77,
          "pinned": false
        },
        "term:thymus": {
          "x": 809.71,
          "y": 434.06,
          "pinned": false
        },
        "term:regulatory T cell": {
          "x": 709.3,
          "y": 367.55,
          "pinned": false
        },
        "term:positive selection": {
          "x": 725.94,
          "y": 524.92,
          "pinned": false
        },
        "term:negative selection": {
          "x": 887.25,
          "y": 530.28,
          "pinned": false
        },
        "term:central tolerance": {
          "x": 868.3,
          "y": 328.83,
          "pinned": false
        },
        "term:peptide-MHC complex": {
          "x": 391.59,
          "y": 303.05,
          "pinned": false
        },
        "term:licensed display": {
          "x": 604.9,
          "y": 248.12,
          "pinned": false
        },
        "term:two-key rule": {
          "x": 522.82,
          "y": 139.43,
          "pinned": false
        },
        "term:checked everywhere": {
          "x": 756.76,
          "y": 216.58,
          "pinned": false
        },
        "term:one recognition, two arsenals": {
          "x": 214.64,
          "y": 211.57,
          "pinned": false
        },
        "term:display-driven kill": {
          "x": 252.41,
          "y": 407.16,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4357.47,
        "score": 4357.468451060988
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T11:14:21.520Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "t-cell-scrutiny-and-restraint",
      "puzzleRevision": "fnv1a32:05ebf420",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 882.22,
          "y": 314.27,
          "pinned": false
        },
        "cluster:1": {
          "x": 223.13,
          "y": 452.89,
          "pinned": false
        },
        "cluster:2": {
          "x": 176.52,
          "y": 243.41,
          "pinned": false
        },
        "cluster:3": {
          "x": 659.27,
          "y": 496.69,
          "pinned": false
        },
        "cluster:4": {
          "x": 583.86,
          "y": 157.74,
          "pinned": false
        }
      },
      "bridges": {
        "term:peptide-MHC complex": {
          "x": 524.67,
          "y": 383.58,
          "pinned": false
        },
        "term:licensed display": {
          "x": 403.72,
          "y": 330.89,
          "pinned": false
        },
        "term:two-key rule": {
          "x": 63.83,
          "y": 348.15,
          "pinned": false
        },
        "term:checked everywhere": {
          "x": 369.48,
          "y": 226.44,
          "pinned": false
        },
        "term:one recognition, two arsenals": {
          "x": 441.2,
          "y": 474.79,
          "pinned": false
        },
        "term:display-driven kill": {
          "x": 844.28,
          "y": 479.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "MHC class I",
          "MHC class II",
          "antigen presentation",
          "antigen-presenting cell"
        ],
        "cluster:1": [
          "T cell receptor",
          "CD4",
          "CD8",
          "MHC restriction"
        ],
        "cluster:2": [
          "co-stimulation",
          "CD28",
          "anergy"
        ],
        "cluster:3": [
          "cytotoxic T cell",
          "helper T cell",
          "perforin",
          "granzyme"
        ],
        "cluster:4": [
          "thymus",
          "regulatory T cell",
          "positive selection",
          "negative selection",
          "central tolerance"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "MHC class II",
          "antigen presentation",
          "antigen-presenting cell",
          "MHC class I"
        ],
        "cluster:1": [
          "CD4",
          "T cell receptor",
          "MHC restriction",
          "CD8"
        ],
        "cluster:2": [
          "CD28",
          "co-stimulation",
          "anergy"
        ],
        "cluster:3": [
          "granzyme",
          "cytotoxic T cell",
          "helper T cell",
          "perforin"
        ],
        "cluster:4": [
          "thymus",
          "positive selection",
          "negative selection",
          "central tolerance",
          "regulatory T cell"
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
        "totalLength": 1983.534665068557
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T11:14:21.551Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "t-cell-scrutiny-and-restraint",
      "puzzleRevision": "fnv1a32:05ebf420",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:MHC class I": {
          "x": 643.07,
          "y": 130.8
        },
        "term:MHC class II": {
          "x": 896.9,
          "y": 112.55
        },
        "term:antigen presentation": {
          "x": 927,
          "y": 314.51
        },
        "term:antigen-presenting cell": {
          "x": 684.87,
          "y": 384.38
        },
        "term:T cell receptor": {
          "x": 387.9,
          "y": 361.93
        },
        "term:CD4": {
          "x": 107.02,
          "y": 245.42
        },
        "term:CD8": {
          "x": 175.86,
          "y": 198.1
        },
        "term:MHC restriction": {
          "x": 105.96,
          "y": 145.1
        },
        "term:co-stimulation": {
          "x": 598.85,
          "y": 528.02
        },
        "term:CD28": {
          "x": 836.51,
          "y": 594.71
        },
        "term:anergy": {
          "x": 649.69,
          "y": 628
        },
        "term:cytotoxic T cell": {
          "x": 225.64,
          "y": 22
        },
        "term:helper T cell": {
          "x": 415.45,
          "y": 22
        },
        "term:perforin": {
          "x": 532.71,
          "y": 22
        },
        "term:granzyme": {
          "x": 633.83,
          "y": 22
        },
        "term:thymus": {
          "x": 339.44,
          "y": 628
        },
        "term:regulatory T cell": {
          "x": 385.19,
          "y": 513.86
        },
        "term:positive selection": {
          "x": 212.59,
          "y": 616.82
        },
        "term:negative selection": {
          "x": 76.7,
          "y": 524.05
        },
        "term:central tolerance": {
          "x": 73.55,
          "y": 360.04
        },
        "term:peptide-MHC complex": {
          "x": 528.21,
          "y": 287.69
        },
        "term:licensed display": {
          "x": 843.8,
          "y": 456.4
        },
        "term:two-key rule": {
          "x": 503.66,
          "y": 434.89
        },
        "term:checked everywhere": {
          "x": 490.55,
          "y": 628
        },
        "term:one recognition, two arsenals": {
          "x": 327.32,
          "y": 182.75
        },
        "term:display-driven kill": {
          "x": 770.28,
          "y": 32.43
        },
        "cluster:0": {
          "x": 774.28,
          "y": 213.53
        },
        "cluster:1": {
          "x": 188.84,
          "y": 288.65
        },
        "cluster:2": {
          "x": 735.3,
          "y": 554.83
        },
        "cluster:3": {
          "x": 510.28,
          "y": 129.84
        },
        "cluster:4": {
          "x": 230.06,
          "y": 435.78
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-23T11:14:21.576Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-10-23T12:49:53.799Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
