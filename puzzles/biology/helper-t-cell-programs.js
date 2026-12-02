// Generated from content/puzzles/helper-t-cell-programs.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "helper-t-cell-programs",
  "title": "Choosing the Weapon — How Helper T Cells Specialize the Immune Response",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "Once both activation keys turn, a helper T cell does not have one job: the cytokine weather written by innate detection chooses among five careers — macrophage commander, helminth program, barrier guard, germinal center partner, and restraint program — each with its own master regulator and broadcast. This board teaches the programs, their inducers, and the antagonisms that keep them mutually exclusive.",
    "links": [
      {
        "href": "wiki:T helper cell"
      }
    ],
    "citations": [
      {
        "title": "Adaptive Immune Response — Biology 2e, §42.2",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/42-2-adaptive-immune-response"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-instruction",
      "name": "The instruction",
      "color": "teal",
      "fact": "A newly activated helper T cell is unpolarized: which specialist it becomes is decided by the cytokine weather around it — weather the innate system's detectors wrote — while interleukin 2 drives the population expansion every program needs.",
      "terms": [
        "naive T cell",
        "interleukin 2",
        "interleukin 12",
        "interleukin 4",
        "interleukin 6"
      ],
      "seeds": [
        "naive T cell",
        "interleukin 2"
      ],
      "termInfo": {
        "interleukin 12": "The Th1-inducing cytokine, released by dendritic cells and macrophages that have detected intracellular microbes. It switches on T-bet and, with interferon gamma's feedback, locks the macrophage-commander program in.",
        "interleukin 2": "The T cell growth factor: an autocrine signal that drives the proliferation of any recently activated clone. It also biases the fork — with TGF-beta it favors regulatory cells — but it does not by itself select a program.",
        "interleukin 4": "The Th2-inducing cytokine — and the program's own product: mast cells, basophils, and early Th2 cells supply it, and it suppresses Th1 while inducing GATA3. Allergy's chemical switch.",
        "interleukin 6": "An inflammatory cytokine from activated antigen-presenting cells that tips the TGF-beta fork toward Th17 and, with ICOS signaling, helps steer cells toward the follicle. It is the companion that makes TGF-beta a guard-maker instead of a peacekeeper.",
        "naive T cell": "A mature thymic emigrant that has never met its antigen: CD4-bearing, resting, and waiting in secondary lymphoid organs. Activation gives it a career only after the surrounding cytokines choose one."
      },
      "info": {
        "links": [
          {
            "href": "wiki:T helper cell"
          }
        ]
      }
    },
    {
      "id": "cluster-th1",
      "name": "Th1 — the macrophage commander",
      "color": "blue",
      "fact": "Aimed at invaders hiding inside cells: the program's broadcast makes macrophages into stronger killers and stiffens cytotoxic T cells; sustained inflammation is its signature.",
      "terms": [
        "T-bet",
        "interferon gamma",
        "TNF beta",
        "macrophage activation"
      ],
      "seeds": [
        "interferon gamma",
        "macrophage activation"
      ],
      "termInfo": {
        "TNF beta": "Also called lymphotoxin: Th1's second cytokine, contributing to the inflammatory tone and to organized lymphoid-like structures in sustained responses.",
        "T-bet": "The master transcription factor of Th1, switched on by interleukin 12 signaling; it commits the cell to the interferon-gamma program.",
        "interferon gamma": "Th1's signature broadcast. It activates macrophages' microbicidal machinery, feeds back to sustain Th1 identity, suppresses Th2, and supports cytotoxic T cells.",
        "macrophage activation": "The classical activation Th1 ordains: interferon-gamma-primed macrophages digest ingested microbes far more effectively and become better killers of infected and tumor cells."
      },
      "info": {
        "links": [
          {
            "href": "wiki:T helper cell"
          }
        ]
      }
    },
    {
      "id": "cluster-th2",
      "name": "Th2 — the helminth program",
      "color": "amber",
      "fact": "Aimed at parasites too large for any phagocyte: the program recruits eosinophils, reworks barrier tissue toward mucus, and swings antibody output toward the isotype that arms mast cells.",
      "terms": [
        "GATA3",
        "interleukin 5",
        "interleukin 13",
        "eosinophil"
      ],
      "seeds": [
        "interleukin 5",
        "eosinophil"
      ],
      "termInfo": {
        "GATA3": "The master transcription factor of Th2, induced by interleukin 4; it commits the cell to the helminth program and stabilizes interleukin 4 production in a self-reinforcing loop.",
        "eosinophil": "The granulocyte Th2 recruits: packed with toxins aimed at helminths too large for phagocytes — and a central effector of allergic disease when the program misfires.",
        "interleukin 13": "Th2's barrier-remodeling cytokine: it pushes airway and gut epithelium toward mucus production and the tissue changes seen in allergy.",
        "interleukin 5": "Th2's eosinophil signal: it drives the growth, activation, and survival of eosinophils, the granulocytes specialized for large parasites."
      },
      "info": {
        "links": [
          {
            "href": "wiki:T helper cell"
          }
        ]
      }
    },
    {
      "id": "cluster-th17",
      "name": "Th17 — the barrier guard",
      "color": "magenta",
      "fact": "Stationed where the body meets the world: the program hardens epithelial barriers and summons neutrophils to clear extracellular bacteria and fungi — and when aimed at the self, it drives inflammatory disease.",
      "terms": [
        "ROR gamma t",
        "interleukin 17",
        "interleukin 22",
        "neutrophil recruitment"
      ],
      "seeds": [
        "interleukin 17",
        "neutrophil recruitment"
      ],
      "termInfo": {
        "ROR gamma t": "The master transcription factor of the Th17 program, induced when TGF-beta arrives with interleukin 6 rather than interleukin 2.",
        "interleukin 17": "Th17's signature broadcast: it acts on epithelia and innate cells to summon neutrophils, induce antimicrobial peptides, and harden the mucosal barrier against bacteria and fungi.",
        "interleukin 22": "Th17's epithelial-care cytokine: it acts directly on barrier tissue, prompting antimicrobial peptides and repair while leaving immune cells alone.",
        "neutrophil recruitment": "The Th17 program's troop movement: interleukin 17 triggers epithelial and innate production of chemokines and G-CSF that pull neutrophils to the infected barrier."
      },
      "info": {
        "links": [
          {
            "href": "wiki:T helper 17 cell"
          }
        ]
      }
    },
    {
      "id": "cluster-tfh",
      "name": "Tfh — the germinal center partner",
      "color": "olive",
      "fact": "The program that changes address: it leaves the T zone for the B cell follicle, where its signals run the germinal center — the factory of affinity-matured, class-switched antibody.",
      "terms": [
        "ICOS",
        "CXCR5",
        "Bcl-6",
        "interleukin 21"
      ],
      "seeds": [
        "interleukin 21",
        "Bcl-6"
      ],
      "termInfo": {
        "Bcl-6": "The master transcription factor of Tfh, marking the follicular program and its germinal-center duties.",
        "CXCR5": "The follicle-homing receptor: upregulating it lets an activated helper leave the T zone and follow the B cell area's chemokine gradient.",
        "ICOS": "The inducible co-stimulator whose signal is the critical steer toward the Tfh fate: without it, no T follicular helper cells and no proper germinal centers.",
        "interleukin 21": "Tfh's signature broadcast and autocrine growth signal: it sustains the Tfh program and, with CD40 ligand, drives B cells through isotype switching, somatic hypermutation, and plasma-cell and memory fates."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Follicular B helper T cells"
          }
        ]
      }
    },
    {
      "id": "cluster-treg",
      "name": "Treg — the restraint program",
      "color": "brown",
      "fact": "The program that suppresses: its cells restrain every other lineup member — trimming co-stimulation, discharging calming cytokines, and ending responses once the threat is gone; lose it and autoimmunity follows.",
      "terms": [
        "FOXP3",
        "transforming growth factor beta",
        "interleukin 10",
        "interleukin 35",
        "CTLA-4"
      ],
      "seeds": [
        "transforming growth factor beta",
        "interleukin 10"
      ],
      "termInfo": {
        "CTLA-4": "The co-stimulation thief: a regulatory T cell uses it to strip the CD28 signal from antigen-presenting cells, denying other cells their second key — one of suppression's major mechanisms.",
        "FOXP3": "The master transcription factor of the restraint program: its expression is required for regulatory T cell development, and inherited loss of function causes IPEX, a fatal systemic autoimmunity of infancy.",
        "interleukin 10": "A calming cytokine that suppresses macrophage and T cell responses — the restraint program's broad brake on the inflammatory programs.",
        "interleukin 35": "A regulatory-only cytokine: produced by Tregs and doing only suppression, inhibiting effector T cell proliferation.",
        "transforming growth factor beta": "The fork-making cytokine: with interleukin 2 it induces FOXP3 and regulatory identity, and as the program's own product it calms inflammation in the tissues."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Regulatory T cell"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-il12-instruction",
      "term": "IL-12 instruction",
      "clusters": [
        0,
        1
      ],
      "fact": "Interleukin 12, released by dendritic cells and macrophages that have detected intracellular microbes, switches on T-bet; the interferon gamma the cell then broadcasts feeds back to lock the Th1 state in place.",
      "info": {
        "links": [
          {
            "href": "wiki:Interleukin 12"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "interleukin 12",
        "T-bet"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-il4-switch",
      "term": "IL-4 switch",
      "clusters": [
        0,
        2
      ],
      "fact": "Interleukin 4 switches on GATA3 and the Th2 program, and mutual antagonism makes the choice sticky: interferon gamma suppresses Th2, interleukin 4 suppresses Th1, so one program comes to dominate.",
      "info": {
        "links": [
          {
            "href": "wiki:Interleukin 4"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "interleukin 4",
        "GATA3"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "bridge-tgfb-fork",
      "term": "TGF-beta fork",
      "clusters": [
        0,
        3,
        5
      ],
      "fact": "The same transforming growth factor beta signal leads to opposite careers depending on companions: with interleukin 2 it induces FOXP3 regulatory cells; with interleukin 6 it drives the ROR gamma t program instead.",
      "info": {
        "links": [
          {
            "href": "wiki:Transforming growth factor beta"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "interleukin 6",
        "ROR gamma t",
        "transforming growth factor beta"
      ]
    },
    {
      "id": "bridge-follicular-itinerary",
      "term": "follicular itinerary",
      "clusters": [
        0,
        4
      ],
      "fact": "ICOS signaling plus interleukin 6 and interleukin 21 steer some activated helpers to upregulate the follicle-homing receptor and move into the B cell area as T follicular helper cells.",
      "info": {
        "links": [
          {
            "href": "wiki:Follicular B helper T cells"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "interleukin 6",
        "CXCR5"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 4
      }
    },
    {
      "id": "bridge-barrier-balance",
      "term": "barrier balance",
      "clusters": [
        2,
        3
      ],
      "fact": "At barrier surfaces the two programs split the guard duty: interleukin 13's mucus and interleukin 5's eosinophils meet worm-scale parasites, while interleukin 17's neutrophil recruitment meets bacteria and fungi.",
      "info": {
        "links": [
          {
            "href": "wiki:Interleukin 17"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "interleukin 13",
        "interleukin 17"
      ]
    },
    {
      "id": "bridge-restraint-duty",
      "term": "restraint duty",
      "clusters": [
        1,
        5
      ],
      "fact": "The interferon-gamma-driven macrophage inflammation the commander program orders is exactly what the restraint program caps — through interleukin 10, transforming growth factor beta, and CTLA-4 trimming of co-stimulation.",
      "info": {
        "links": [
          {
            "href": "wiki:Cytotoxic T-lymphocyte associated protein 4"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "interferon gamma",
        "interleukin 10"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 5
      }
    }
  ],
  "lenses": [
    {
      "id": "lens-instruction-signals",
      "prompt": "Which terms here name the cytokines that instruct an unpolarized helper cell which program to become?",
      "explanation": "The three lineage-defining signals come from innate detection: interleukin 12 selects Th1, interleukin 4 selects Th2, interleukin 6 tips the fork toward Th17 and the follicle. Interleukin 2 is excluded: it expands every clone and modulates polarization but selects no career; the master regulators are responses, not instructions.",
      "label": "The weather report",
      "targets": [
        "interleukin 12",
        "interleukin 4",
        "interleukin 6"
      ],
      "reasons": {
        "interleukin 12": "The Th1-inducing signal from intracellular detection.",
        "interleukin 4": "The Th2-inducing signal, autocrinely amplified.",
        "interleukin 6": "The inflammatory companion that makes TGF-beta yield Th17 and aids the follicular itinerary."
      }
    },
    {
      "id": "lens-master-regulators",
      "prompt": "Each program is defined by one master transcription factor. Which terms are those five regulators?",
      "explanation": "Each program's identity is written by one master transcription factor: T-bet for Th1, GATA3 for Th2, ROR gamma t for Th17, Bcl-6 for Tfh, FOXP3 for Treg. Cytokines and receptors — ICOS, CXCR5, the interleukins — are signals, not regulators.",
      "label": "The five signatures",
      "targets": [
        "T-bet",
        "GATA3",
        "ROR gamma t",
        "Bcl-6",
        "FOXP3"
      ],
      "reasons": {
        "Bcl-6": "Marks the follicular (Tfh) program.",
        "FOXP3": "Defines the regulatory (Treg) program.",
        "GATA3": "Commits the Th2 helminth program.",
        "ROR gamma t": "Commits the Th17 barrier program.",
        "T-bet": "Commits the Th1 macrophage-commander program."
      }
    },
    {
      "id": "lens-troops-summoned",
      "prompt": "Three programs are known by the soldiers they summon or mobilize. Which terms name those troops or their mobilization?",
      "explanation": "Th1 mobilizes macrophages, Th2 calls eosinophils, Th17 summons neutrophils — three different soldiers for three different enemies. Interleukin 5 and interleukin 17 are excluded: they are the summoning signals, not the troops; interleukin 13 remodels tissue rather than recruiting soldiers.",
      "label": "Who gets called up",
      "targets": [
        "macrophage activation",
        "eosinophil",
        "neutrophil recruitment"
      ],
      "reasons": {
        "eosinophil": "Th2's recruited granulocyte against helminths.",
        "macrophage activation": "Th1's mobilization of the tissue's resident killers.",
        "neutrophil recruitment": "Th17's troop movement to infected barriers."
      }
    },
    {
      "id": "lens-mutual-antagonism",
      "prompt": "Two broadcasts each suppress the other's program, making Th1 and Th2 mutually exclusive. Which two terms head that feud?",
      "explanation": "The feud is fought at the broadcast level: interferon gamma suppresses Th2 while interleukin 4 suppresses Th1, so one program comes to dominate. T-bet and GATA3 are downstream executives of the feud, not its heads; interleukin 12 induces but does not suppress.",
      "label": "The feud",
      "targets": [
        "interferon gamma",
        "interleukin 4"
      ],
      "reasons": {
        "interferon gamma": "Th1's broadcast that suppresses Th2 and sustains Th1.",
        "interleukin 4": "Th2's inducer and broadcast that suppresses Th1."
      }
    },
    {
      "id": "lens-fork-careers",
      "prompt": "Transforming growth factor beta can yield opposite fates. Which named connection, and which two master regulators, mark those careers?",
      "explanation": "The TGF-beta fork is the named connection: the same transforming growth factor beta signal yields regulatory cells under FOXP3 (with interleukin 2) or barrier guards under ROR gamma t (with interleukin 6). Interleukin 6 is the companion signal, not a career; FOXP3 and ROR gamma t are the fork's two outcomes.",
      "label": "One signal, two careers",
      "targets": [
        "TGF-beta fork",
        "FOXP3",
        "ROR gamma t"
      ],
      "reasons": {
        "FOXP3": "The restraint career's regulator on the interleukin-2 branch.",
        "ROR gamma t": "The barrier-guard career's regulator on the interleukin-6 branch.",
        "TGF-beta fork": "The connection that names the context switch itself."
      }
    },
    {
      "id": "lens-restraint-tools",
      "prompt": "Which terms are the restraint program's suppression tools — other than the fork-making signal it shares with the instruction?",
      "explanation": "These three exist only to suppress: interleukin 10 and the regulatory-only interleukin 35 calm inflammation, and CTLA-4 strips co-stimulation from antigen-presenting cells. Transforming growth factor beta is excluded because it doubles as the instructive fork signal rather than working only as a brake.",
      "label": "The off switch",
      "targets": [
        "CTLA-4",
        "interleukin 10",
        "interleukin 35"
      ],
      "reasons": {
        "CTLA-4": "Denies other cells their co-stimulation second key.",
        "interleukin 10": "The broad calming cytokine on macrophages and T cells.",
        "interleukin 35": "The regulatory-only suppressive cytokine."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "innate-threat-recognition",
        "reason": "The detectors whose alarm cytokines write this board's instruction: innate detection chooses the helper program before any specialization begins."
      },
      {
        "id": "antibody-diversity-and-selection",
        "reason": "The arsenal this board's Tfh program steers — its germinal centers are where interleukin 21 and CD40 ligand land."
      },
      {
        "id": "t-cell-scrutiny-and-restraint",
        "reason": "The recognition and restraint machinery this board starts after: both activation keys have already turned when a program is chosen, and that board's regulatory T cell is the restraint program's home turf."
      },
      {
        "id": "antibody-effector-mechanisms",
        "reason": "The deployment consequences of the programs: Th2's isotype advice and Tfh's germinal-center help become the constant-region jobs that board teaches."
      },
      {
        "id": "hypersensitivity-reactions",
        "reason": "The programs misdirected: Th2 bias firing at innocents is Type I allergy, and Th1-driven macrophage inflammation turned on the self is the Type IV story."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Five Careers",
    "summary": "How an activated CD4 helper T cell specializes: the cytokine environment picks one of five programs — Th1, Th2, Th17, Tfh, Treg — each with its own master regulator, broadcast cytokines, and target branch of immunity.",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "One recognition, five careers. When a naive CD4 T cell meets its antigen displayed by an alerted antigen-presenting cell, activation alone does not tell it what to do. The same recognition can end in very different kinds of immunity, because the cytokines surrounding the newborn clone — written by whatever the innate system detected — instruct which program the cell will run. Interleukin 2 expands every clone; interleukin 12, interleukin 4, and interleukin 6 select among careers.\r\n\r\nThe macrophage commander. Interleukin 12, released by dendritic cells and macrophages that have found intracellular microbes, switches on the master regulator T-bet. The committed cell broadcasts interferon gamma — which activates macrophages' killing machinery, sustains the Th1 identity, suppresses Th2, and backs up cytotoxic T cells — along with TNF beta, also called lymphotoxin. This is the program of intracellular invaders: tuberculosis, not food poisoning.\r\n\r\nThe helminth program. Interleukin 4 induces GATA3 instead. Th2 cells secrete interleukin 5, which grows and arms eosinophils, and interleukin 13, which remodels barrier tissue toward mucus, while B cell help drifts toward the antibody class that arms mast cells. Worms too large for any phagocyte are the target; allergy is what the same program does against innocuous targets. Interferon gamma and interleukin 4 suppress each other's programs, so Th1 and Th2 rarely mix.\r\n\r\nThe barrier guard. When transforming growth factor beta arrives together with interleukin 6, the master regulator is ROR gamma t instead of FOXP3 — the fork. Th17 cells station themselves at mucosal surfaces and broadcast interleukin 17 and interleukin 22: interleukin 17 summons neutrophils and hardens the epithelial shield; interleukin 22 repairs and fortifies the barrier itself. Bacteria and fungi at the body's frontier are their quarry; when aimed at the self, the same program drives psoriasis and multiple sclerosis.\r\n\r\nThe germinal center partner. Some activated helpers take a different itinerary: ICOS signaling and interleukin 6 help them upregulate the follicle-homing receptor CXCR5, and under Bcl-6 they move into the B cell follicle. These T follicular helper cells broadcast interleukin 21 and CD40 ligand, running the germinal center — the place where antibodies are sharpened, class-switched, and remembered.\r\n\r\nThe restraint program. The fork's other branch makes suppressors: with transforming growth factor beta plus interleukin 2, FOXP3 defines regulatory T cells, which damp every other program — interleukin 10 and the regulatory-only interleukin 35 calm inflammation, and CTLA-4 strips co-stimulation from antigen-presenting cells, denying other cells their second key. Without this program the animal destroys itself: the human FOXP3 mutation behind IPEX syndrome is fatal autoimmunity in infancy.\r\n\r\nThe lineup as a whole. The five programs are mutually limiting by design: interferon gamma versus interleukin 4, the transforming-growth-factor-beta fork, and the restraint program's brake on interferon-gamma inflammation keep any one career from running away. Choosing the weapon — not merely recognizing the enemy — is the helper system's contribution to immunity."
    },
    "links": [
      {
        "href": "wiki:T helper cell"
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
      "puzzleId": "helper-t-cell-programs",
      "puzzleRevision": "fnv1a32:69a78736",
      "board": {
        "width": 1310,
        "height": 850
      },
      "nodes": {
        "term:naive T cell": {
          "x": 541.4,
          "y": 317.47,
          "pinned": true
        },
        "term:interleukin 2": {
          "x": 609.58,
          "y": 228.7,
          "pinned": true
        },
        "term:interleukin 12": {
          "x": 526.01,
          "y": 459.97,
          "pinned": true
        },
        "term:interleukin 4": {
          "x": 436.11,
          "y": 392.22,
          "pinned": true
        },
        "term:interleukin 6": {
          "x": 638.82,
          "y": 415.47,
          "pinned": true
        },
        "term:T-bet": {
          "x": 321.33,
          "y": 498.28,
          "pinned": true
        },
        "term:interferon gamma": {
          "x": 200.92,
          "y": 437.27,
          "pinned": true
        },
        "term:TNF beta": {
          "x": 85.13,
          "y": 379.7,
          "pinned": true
        },
        "term:macrophage activation": {
          "x": 144.14,
          "y": 547.54,
          "pinned": true
        },
        "term:GATA3": {
          "x": 350.04,
          "y": 179.53,
          "pinned": true
        },
        "term:interleukin 5": {
          "x": 309.94,
          "y": 74.75,
          "pinned": true
        },
        "term:interleukin 13": {
          "x": 483.35,
          "y": 108.86,
          "pinned": true
        },
        "term:eosinophil": {
          "x": 194.6,
          "y": 177.62,
          "pinned": true
        },
        "term:ROR gamma t": {
          "x": 873.86,
          "y": 224.46,
          "pinned": true
        },
        "term:interleukin 17": {
          "x": 1052.12,
          "y": 167.04,
          "pinned": true
        },
        "term:interleukin 22": {
          "x": 1057.7,
          "y": 83.2,
          "pinned": true
        },
        "term:neutrophil recruitment": {
          "x": 1111.89,
          "y": 253.29,
          "pinned": true
        },
        "term:ICOS": {
          "x": 623.87,
          "y": 690.38,
          "pinned": true
        },
        "term:CXCR5": {
          "x": 852.36,
          "y": 601.91,
          "pinned": true
        },
        "term:Bcl-6": {
          "x": 778.71,
          "y": 679.24,
          "pinned": true
        },
        "term:interleukin 21": {
          "x": 695.95,
          "y": 611.98,
          "pinned": true
        },
        "term:FOXP3": {
          "x": 1001.42,
          "y": 427.69,
          "pinned": true
        },
        "term:transforming growth factor beta": {
          "x": 1081.37,
          "y": 565.79,
          "pinned": true
        },
        "term:interleukin 10": {
          "x": 1126.25,
          "y": 698.5,
          "pinned": true
        },
        "term:interleukin 35": {
          "x": 1193.54,
          "y": 430.99,
          "pinned": true
        },
        "term:CTLA-4": {
          "x": 1083.45,
          "y": 383.11,
          "pinned": true
        },
        "term:IL-12 instruction": {
          "x": 495.77,
          "y": 584.9,
          "pinned": true
        },
        "term:IL-4 switch": {
          "x": 330.79,
          "y": 301.25,
          "pinned": true
        },
        "term:TGF-beta fork": {
          "x": 819.86,
          "y": 358.11,
          "pinned": true
        },
        "term:follicular itinerary": {
          "x": 794.1,
          "y": 497.64,
          "pinned": true
        },
        "term:barrier balance": {
          "x": 764.8,
          "y": 110.09,
          "pinned": true
        },
        "term:restraint duty": {
          "x": 498.01,
          "y": 781.21,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 6711.73,
        "score": 6711.731440626556
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:30:21.819Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "helper-t-cell-programs",
      "puzzleRevision": "fnv1a32:69a78736",
      "board": {
        "width": 1310,
        "height": 850
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 184.69,
          "y": 670.19,
          "pinned": true
        },
        "cluster:1": {
          "x": 343.38,
          "y": 429.85,
          "pinned": true
        },
        "cluster:2": {
          "x": 385.36,
          "y": 157.25,
          "pinned": true
        },
        "cluster:3": {
          "x": 1112.54,
          "y": 249.39,
          "pinned": true
        },
        "cluster:4": {
          "x": 1084.69,
          "y": 664.29,
          "pinned": true
        },
        "cluster:5": {
          "x": 764.84,
          "y": 269.97,
          "pinned": true
        }
      },
      "bridges": {
        "term:IL-12 instruction": {
          "x": 454.18,
          "y": 585.61,
          "pinned": true
        },
        "term:IL-4 switch": {
          "x": 160.98,
          "y": 182.8,
          "pinned": true
        },
        "term:TGF-beta fork": {
          "x": 842.98,
          "y": 549.71,
          "pinned": true
        },
        "term:follicular itinerary": {
          "x": 661.55,
          "y": 685.19,
          "pinned": true
        },
        "term:barrier balance": {
          "x": 772.53,
          "y": 43.42,
          "pinned": true
        },
        "term:restraint duty": {
          "x": 622.22,
          "y": 449.62,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "naive T cell",
          "interleukin 2",
          "interleukin 12",
          "interleukin 4",
          "interleukin 6"
        ],
        "cluster:1": [
          "T-bet",
          "interferon gamma",
          "TNF beta",
          "macrophage activation"
        ],
        "cluster:2": [
          "GATA3",
          "interleukin 5",
          "interleukin 13",
          "eosinophil"
        ],
        "cluster:3": [
          "ROR gamma t",
          "interleukin 17",
          "interleukin 22",
          "neutrophil recruitment"
        ],
        "cluster:4": [
          "ICOS",
          "CXCR5",
          "Bcl-6",
          "interleukin 21"
        ],
        "cluster:5": [
          "FOXP3",
          "transforming growth factor beta",
          "interleukin 10",
          "interleukin 35",
          "CTLA-4"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "interleukin 4",
          "interleukin 12",
          "interleukin 6",
          "interleukin 2",
          "naive T cell"
        ],
        "cluster:1": [
          "TNF beta",
          "macrophage activation",
          "interferon gamma",
          "T-bet"
        ],
        "cluster:2": [
          "eosinophil",
          "interleukin 13",
          "interleukin 5",
          "GATA3"
        ],
        "cluster:3": [
          "interleukin 17",
          "neutrophil recruitment",
          "interleukin 22",
          "ROR gamma t"
        ],
        "cluster:4": [
          "CXCR5",
          "interleukin 21",
          "Bcl-6",
          "ICOS"
        ],
        "cluster:5": [
          "FOXP3",
          "interleukin 35",
          "transforming growth factor beta",
          "interleukin 10",
          "CTLA-4"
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
        "totalLength": 4024.0132763655647
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:30:11.045Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "helper-t-cell-programs",
      "puzzleRevision": "fnv1a32:69a78736",
      "board": {
        "width": 1310,
        "height": 850
      },
      "nodes": {
        "term:naive T cell": {
          "x": 475.5,
          "y": 189.95
        },
        "term:interleukin 2": {
          "x": 624.27,
          "y": 172.78
        },
        "term:interleukin 12": {
          "x": 750.15,
          "y": 217.61
        },
        "term:interleukin 4": {
          "x": 756.49,
          "y": 295.1
        },
        "term:interleukin 6": {
          "x": 507.82,
          "y": 326.81
        },
        "term:T-bet": {
          "x": 1013.7,
          "y": 133.89
        },
        "term:interferon gamma": {
          "x": 1110.53,
          "y": 46.7
        },
        "term:TNF beta": {
          "x": 1219.35,
          "y": 128.7
        },
        "term:macrophage activation": {
          "x": 1121.15,
          "y": 315.93
        },
        "term:GATA3": {
          "x": 1065.11,
          "y": 431.1
        },
        "term:interleukin 5": {
          "x": 1051.74,
          "y": 691.07
        },
        "term:interleukin 13": {
          "x": 918.47,
          "y": 616.05
        },
        "term:eosinophil": {
          "x": 1191.9,
          "y": 642.58
        },
        "term:ROR gamma t": {
          "x": 165.44,
          "y": 596
        },
        "term:interleukin 17": {
          "x": 495.12,
          "y": 755.88
        },
        "term:interleukin 22": {
          "x": 327.89,
          "y": 790.16
        },
        "term:neutrophil recruitment": {
          "x": 137.23,
          "y": 780.9
        },
        "term:ICOS": {
          "x": 515.24,
          "y": 659.7
        },
        "term:CXCR5": {
          "x": 486.72,
          "y": 487.34
        },
        "term:Bcl-6": {
          "x": 388.59,
          "y": 642.76
        },
        "term:interleukin 21": {
          "x": 674.12,
          "y": 661.1
        },
        "term:FOXP3": {
          "x": 233.66,
          "y": 50.73
        },
        "term:transforming growth factor beta": {
          "x": 204.92,
          "y": 306.42
        },
        "term:interleukin 10": {
          "x": 517.57,
          "y": 62.2
        },
        "term:interleukin 35": {
          "x": 148.34,
          "y": 125.72
        },
        "term:CTLA-4": {
          "x": 346.68,
          "y": 80.67
        },
        "term:IL-12 instruction": {
          "x": 838.4,
          "y": 134.63
        },
        "term:IL-4 switch": {
          "x": 890.85,
          "y": 387.55
        },
        "term:TGF-beta fork": {
          "x": 319.61,
          "y": 428.39
        },
        "term:follicular itinerary": {
          "x": 621.87,
          "y": 421.34
        },
        "term:barrier balance": {
          "x": 775.81,
          "y": 752.92
        },
        "term:restraint duty": {
          "x": 756.49,
          "y": 48.67
        },
        "cluster:0": {
          "x": 576.13,
          "y": 262.64
        },
        "cluster:1": {
          "x": 1114.23,
          "y": 218.87
        },
        "cluster:2": {
          "x": 1089.61,
          "y": 531.5
        },
        "cluster:3": {
          "x": 222.6,
          "y": 692.77
        },
        "cluster:4": {
          "x": 540.35,
          "y": 564.39
        },
        "cluster:5": {
          "x": 274.34,
          "y": 215.25
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-11-28T19:33:48.884Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-11-28T19:39:12.859Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
