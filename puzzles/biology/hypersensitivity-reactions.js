// Generated from content/puzzles/hypersensitivity-reactions.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "hypersensitivity-reactions",
  "title": "When Defense Becomes Disease — The Four Hypersensitivities",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "The same machinery that defends the body can become the disease: this board teaches the Gell and Coombs map of hypersensitivity — IgE-primed mast cells firing in minutes, antibody destroying cells or jamming receptors, immune complexes clogging the filters, and memory T cells striking two days late — organized by the cross-cutting axes of timing, target state, and the antibody line.",
    "links": [
      {
        "href": "wiki:Hypersensitivity"
      }
    ],
    "citations": [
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
      "id": "cluster-type1",
      "name": "Type I — the primed mast cell",
      "color": "teal",
      "fact": "A first exposure loads IgE onto mast cells; any later contact with the allergen cross-links the coat and fires the granules within minutes — histamine's symptoms locally, and anaphylaxis when the whole circulation joins the blast.",
      "terms": [
        "allergen",
        "sensitization",
        "degranulation",
        "histamine",
        "anaphylaxis"
      ],
      "seeds": [
        "allergen",
        "anaphylaxis"
      ],
      "termInfo": {
        "allergen": {
          "text": "A harmless foreign antigen that triggers Type I allergy in a sensitized person — ragweed pollen, peanut protein, wasp venom. The word names the target's innocence, not its chemistry.",
          "links": [
            {
              "href": "wiki:Allergen"
            }
          ]
        },
        "anaphylaxis": {
          "text": "The systemic form: mediator release across the whole body contracts airways and collapses blood pressure; without epinephrine it can kill within minutes — Type I's proof that the machinery is powerful, only misaimed.",
          "links": [
            {
              "href": "wiki:Anaphylaxis"
            }
          ]
        },
        "degranulation": {
          "text": "The mast cell's release event: allergen cross-links the IgE coat and preformed granules discharge within seconds to minutes — the reaction's immediacy is the point of Type I.",
          "links": [
            {
              "href": "wiki:Degranulation"
            }
          ]
        },
        "histamine": {
          "text": "The chief discharged mediator: dilates vessels, opens gaps in their walls, contracts airway smooth muscle, and itches — the allergy symptom suite, and the same chemical the innate board met in infection inflammation.",
          "links": [
            {
              "href": "wiki:Histamine"
            }
          ]
        },
        "sensitization": {
          "text": "The priming phase: the first exposure induces IgE against the allergen, and the IgE loads onto mast cells via its high-affinity receptor — the tissue is now armed, with no symptoms yet.",
          "links": [
            {
              "href": "wiki:Sensitization"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Allergy"
          }
        ]
      }
    },
    {
      "id": "cluster-type2",
      "name": "Type II — antibody against cells",
      "color": "blue",
      "fact": "Antibody aimed at insoluble targets destroys them where they sit: preformed IgM lysing transfused red cells, maternal antibody attacking fetal blood, autoantibody wiping out the body's own cells or basement membrane — or simply jamming a receptor instead of killing anything.",
      "terms": [
        "autoantibody",
        "transfusion reaction",
        "hemolytic disease of the newborn",
        "Goodpasture syndrome",
        "myasthenia gravis"
      ],
      "seeds": [
        "autoantibody",
        "transfusion reaction"
      ],
      "termInfo": {
        "Goodpasture syndrome": {
          "text": "Autoantibody against collagen IV in the basement membranes of kidney and lung — Type II aimed at matrix rather than cells, with hemorrhaging lungs and failing filters.",
          "links": [
            {
              "href": "wiki:Goodpasture syndrome"
            }
          ]
        },
        "autoantibody": {
          "text": "Antibody that marks the body's own components as foreign — the actor of Type II's autoimmune forms (autoimmune hemolytic anemia among them) and of antibody-mediated autoimmunity generally.",
          "links": [
            {
              "href": "wiki:Autoantibody"
            }
          ]
        },
        "hemolytic disease of the newborn": {
          "text": "Maternal IgG crosses the placenta against fetal red-cell antigens — classically Rh — and destroys the fetus's blood; the reason Rh typing and anti-D prophylaxis exist.",
          "links": [
            {
              "href": "wiki:Hemolytic disease of the newborn"
            }
          ]
        },
        "myasthenia gravis": {
          "text": "The anti-receptor twist: autoantibody against the muscle acetylcholine receptor blocks the signal instead of lysing the cell — weakness without destruction. The agonistic mirror case, Graves' disease, sits in the same family.",
          "links": [
            {
              "href": "wiki:Myasthenia gravis"
            }
          ]
        },
        "transfusion reaction": {
          "text": "The classic preformed-antibody scenario: natural anti-ABO antibodies (mostly IgM) meet incompatible donor red cells and fix complement — rapid hemolysis with potentially life-threatening consequences.",
          "links": [
            {
              "href": "wiki:Blood transfusion"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Type II hypersensitivity"
          }
        ]
      }
    },
    {
      "id": "cluster-type3",
      "name": "Type III — complexes in the filter",
      "color": "amber",
      "fact": "When antigen is in excess, antigen-antibody complexes cruise the blood, lodge where it is filtered — glomeruli, joints, vessel walls — fix complement, and summon neutrophils whose enzymes wreck the tissue they were called to clean.",
      "terms": [
        "immune complex",
        "serum sickness",
        "Arthus reaction",
        "glomerulonephritis",
        "vasculitis"
      ],
      "seeds": [
        "immune complex",
        "serum sickness"
      ],
      "termInfo": {
        "Arthus reaction": {
          "text": "The local skin form: complex deposited in the dermis after an injection in a sensitized person, with erythema and induration hours later — serum sickness in miniature.",
          "links": [
            {
              "href": "wiki:Arthus reaction"
            }
          ]
        },
        "glomerulonephritis": {
          "text": "Inflammation of the kidney's filters, the classic Type III casualty: complexes trapped in the glomerular basement membrane — post-streptococcal and lupus forms among them — inflame precisely where blood is cleaned.",
          "links": [
            {
              "href": "wiki:Glomerulonephritis"
            }
          ]
        },
        "immune complex": {
          "text": "An antigen-antibody aggregate circulating in blood; formed in antigen excess at sizes that escape clearance, it is the Type III actor — harmful less for what it is than for where it settles.",
          "links": [
            {
              "href": "wiki:Immune complex"
            }
          ]
        },
        "serum sickness": {
          "text": "The systemic form: complexes from a large antigen dose — originally horse antiserum — deposit days later with fever, joint inflammation, and nephritis; the historical disease that named the type.",
          "links": [
            {
              "href": "wiki:Serum sickness"
            }
          ]
        },
        "vasculitis": {
          "text": "Inflammation of vessel walls — the histological signature of Type III: neutrophils summoned by complement fragments damage the very vessels the complexes lodged in.",
          "links": [
            {
              "href": "wiki:Vasculitis"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Type III hypersensitivity"
          }
        ]
      }
    },
    {
      "id": "cluster-type4",
      "name": "Type IV — the delayed strike",
      "color": "magenta",
      "fact": "The only antibody-free type: memory T cells re-encountering antigen recruit macrophage reinforcements or kill skin cells directly, so the reaction peaks at 48-72 hours — cells must travel, nothing is preformed.",
      "terms": [
        "delayed-type hypersensitivity",
        "tuberculin skin test",
        "contact dermatitis",
        "hapten"
      ],
      "seeds": [
        "delayed-type hypersensitivity",
        "tuberculin skin test"
      ],
      "termInfo": {
        "contact dermatitis": {
          "text": "Skin-only Type IV: CD4-driven inflammation or CD8 killing of skin cells touched by the offending substance — nickel jewelry, poison ivy — a day or two after contact.",
          "links": [
            {
              "href": "wiki:Contact dermatitis"
            }
          ]
        },
        "delayed-type hypersensitivity": {
          "text": "The T cell-mediated class: memory T cells re-encountering antigen orchestrate macrophage recruitment or direct killing, peaking at 48-72 hours — a delay built from cell travel.",
          "links": [
            {
              "href": "wiki:Type IV hypersensitivity"
            }
          ]
        },
        "hapten": {
          "text": "A small molecule too tiny to be antigenic alone — urushiol, nickel — that binds skin proteins and becomes the target the T cells learn; the sensitizing trick behind contact dermatitis.",
          "links": [
            {
              "href": "wiki:Hapten"
            }
          ]
        },
        "tuberculin skin test": {
          "text": "The canonical readout: injected tuberculin antigen in a person carrying memory T cells from tuberculosis exposure yields an indurated bump two to three days later — the test is the type's nameplate.",
          "links": [
            {
              "href": "wiki:Mantoux test"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Type IV hypersensitivity"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-the-clock",
      "term": "the clock",
      "clusters": [
        0,
        3
      ],
      "fact": "The types separate on time as much as on mechanism: Type I fires in minutes because armed mast cells release preformed mediators, while Type IV peaks at 48-72 hours because it must recruit populations of memory and effector cells — no preformed molecule can fire it.",
      "info": {
        "links": [
          {
            "href": "wiki:Hypersensitivity"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "degranulation",
        "delayed-type hypersensitivity"
      ]
    },
    {
      "id": "bridge-mistargeted-defense",
      "term": "mistargeted defense",
      "clusters": [
        0,
        1
      ],
      "fact": "Hypersensitivity divides on what is mistaken: the allergy branch answers a harmless foreign antigen, while Type II answers the body's own components — the autoantibody is the mark of that second mistake.",
      "info": {
        "links": [
          {
            "href": "wiki:Autoantibody"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "allergen",
        "autoantibody"
      ]
    },
    {
      "id": "bridge-target-solubility",
      "term": "target solubility",
      "clusters": [
        1,
        2
      ],
      "fact": "The antibody types split on the physical state of the target: insoluble cell-surface and matrix antigens are attacked where they sit, while soluble antigen forms circulating complexes that cruise the blood and lodge where it is filtered — and complement serves both.",
      "info": {
        "links": [
          {
            "href": "wiki:Type III hypersensitivity"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "immune complex"
      ]
    },
    {
      "id": "bridge-the-antibody-line",
      "term": "the antibody line",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "The classification's sharpest edge is which molecule executes: Types II and III are antibody-executed — directed at cells, or at complexes deposited in tissue — while Type IV is executed by T cells and needs no antibody at all.",
      "info": {
        "links": [
          {
            "href": "wiki:Hypersensitivity"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "autoantibody",
        "immune complex",
        "delayed-type hypersensitivity"
      ]
    },
    {
      "id": "bridge-normal-weapon-wrong-battle",
      "term": "normal weapon, wrong battle",
      "clusters": [
        0,
        2
      ],
      "fact": "Every misfire borrows working machinery: the IgE-mast-cell blast is genuine anti-worm defense firing at pollen, and immune-complex clearance is genuine housekeeping misfiling in the kidneys' filters — the machinery is sound, the targeting is not.",
      "info": {
        "links": [
          {
            "href": "wiki:Hypersensitivity"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "allergen",
        "immune complex"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-timing-signature",
      "prompt": "Which terms name reactions whose timing comes from cell travel and recruitment rather than preformed mediators?",
      "explanation": "Both are slow because cells must be recruited: the delayed-type reaction peaks at 48-72 hours and the tuberculin bump is read at two to three days. Sensitization causes no symptoms at all, and degranulation is the minutes-fast pole of the clock.",
      "label": "The slow pole",
      "targets": [
        "delayed-type hypersensitivity",
        "tuberculin skin test"
      ],
      "reasons": {
        "delayed-type hypersensitivity": "The class defined by its 48-72 hour delay.",
        "tuberculin skin test": "The canonical two-to-three-day readout."
      }
    },
    {
      "id": "lens-self-directed",
      "prompt": "Which terms name actors or examples aimed at the body's own components?",
      "explanation": "The autoantibody is the actor aimed at self, and Goodpasture syndrome and myasthenia gravis are its matrix and receptor examples. Transfusion reactions answer donor cells and hemolytic disease of the newborn answers fetal cells — foreign to the attacker, not self; the allergen is harmless foreign.",
      "label": "Aimed at self",
      "targets": [
        "autoantibody",
        "Goodpasture syndrome",
        "myasthenia gravis"
      ],
      "reasons": {
        "Goodpasture syndrome": "Autoantibody against the body's own basement-membrane collagen.",
        "autoantibody": "The actor that marks self components as foreign.",
        "myasthenia gravis": "Autoantibody blocking the body's own receptor."
      }
    },
    {
      "id": "lens-type3-presentations",
      "prompt": "Which terms name the tissue-level presentations of Type III disease?",
      "explanation": "Arthus reaction, glomerulonephritis, and vasculitis are the local skin, renal-filter, and vessel-wall presentations of deposited complexes. Immune complex is the actor rather than a presentation, and serum sickness is the systemic syndrome that contains these sites rather than one of them.",
      "label": "Where it shows",
      "targets": [
        "Arthus reaction",
        "glomerulonephritis",
        "vasculitis"
      ],
      "reasons": {
        "Arthus reaction": "The dermal presentation hours after an injection.",
        "glomerulonephritis": "The renal-filter presentation.",
        "vasculitis": "The vessel-wall signature."
      }
    },
    {
      "id": "lens-sensitizing-tricks",
      "prompt": "Which terms describe ways a first exposure prepares the system for a later one?",
      "explanation": "Sensitization arms the Type I system with IgE on first exposure, and a hapten educates Type IV T cells by binding skin proteins — two different preparation logics for a later attack. Degranulation is the later event, the allergen is the substance rather than the preparation, and the tuberculin test is the readout.",
      "label": "Learning a target",
      "targets": [
        "sensitization",
        "hapten"
      ],
      "reasons": {
        "hapten": "The skin-binding molecule the T cells learn on first contact.",
        "sensitization": "The IgE-arming priming phase of allergy."
      }
    },
    {
      "id": "lens-the-line",
      "prompt": "Which named connection marks the classification's sharpest edge, and which type stands on the T cell side of it?",
      "explanation": "The antibody line is the bridge naming the classification's sharpest edge — antibody execution in Types II and III versus T cell execution in Type IV — and delayed-type hypersensitivity stands on the T cell side. Transfusion reaction and immune complex sit on the antibody side of the line.",
      "label": "On which side",
      "targets": [
        "the antibody line",
        "delayed-type hypersensitivity"
      ],
      "reasons": {
        "delayed-type hypersensitivity": "The antibody-free, T cell-executed type.",
        "the antibody line": "The connection naming which molecule executes each type."
      }
    },
    {
      "id": "lens-transfusion-scenario",
      "prompt": "Incompatible donor blood meets antibodies already in the recipient's circulation. Which term names the result?",
      "explanation": "The result is a transfusion reaction: natural anti-ABO antibody, mostly IgM, meets incompatible donor cells and fixes complement within hours. Hemolytic disease of the newborn is the discriminating near-miss — also antibody against red cells, but maternal IgG crossing the placenta against fetal cells, the opposite direction.",
      "label": "The bedside scenario",
      "targets": [
        "transfusion reaction"
      ],
      "reasons": {
        "transfusion reaction": "Preformed antibody lysing incompatible transfused red cells."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "innate-threat-recognition",
        "reason": "The inflammation and complement machinery each type borrows: histamine's infection role there is the same mediator Type I misfires with, and Type III rides the cascade that board introduces."
      },
      {
        "id": "antibody-diversity-and-selection",
        "reason": "Where the misfiring antibodies came from: class switching hands Type I its IgE and Type II its IgG before any of this board's damage begins."
      },
      {
        "id": "t-cell-scrutiny-and-restraint",
        "reason": "The restraint these diseases defeat: failed central and peripheral tolerance is the road into Type II autoantibody, and this board's delayed strike is what unchecked memory cells do."
      },
      {
        "id": "helper-t-cell-programs",
        "reason": "The programs behind the misfires: Th2 bias drives Type I allergy, and the Th1 macrophage-commander program drives Type IV's delayed inflammation."
      },
      {
        "id": "antibody-effector-mechanisms",
        "reason": "The deployment mechanisms turned into disease: opsonization, complement fixation, ADCC, and mast-cell arming are exactly what Types II, III, and I misdirect."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "When Defense Becomes Disease",
    "summary": "The Gell and Coombs map of immune misfire: Type I IgE-mast-cell allergy in minutes, Type II antibody against cells and receptors, Type III immune complexes in the filters, Type IV delayed T cell strikes — organized by timing, target state, and the antibody line.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "The reversal. Everything the immune arc has built — the primed mast cell, the recruiting antibody, the filters and the fuzz of memory T cells — is sound machinery. Disease begins when that machinery is aimed at a harmless antigen, at the body itself, or at debris in the wrong place. Gell and Coombs classified the misfires by two questions: which molecule executes, and how fast does it strike. Four types answer.\r\n\r\nType I — minutes. A first brush with an allergen (ragweed pollen, peanut protein, wasp venom) produces IgE, which loads onto mast cells and basophils: sensitization, arming with no symptoms. On any later contact, allergen cross-links the coat, mast cells degranulate within minutes, and histamine delivers the symptom suite — leaking vessels, itching, contracted airways. Locally that is hay fever and hives; systemically it is anaphylaxis, airway contraction and collapsing blood pressure that epinephrine must reverse within minutes. The machinery is genuine anti-worm defense; the target is pollen.\r\n\r\nType II — hours to days, against insoluble targets. Here antibody — IgG or IgM — attacks cell surfaces or basement membrane where they sit, with complement lysing the marked cell. A transfusion of incompatible blood meets preformed natural anti-ABO antibodies and hemolysis is rapid and dangerous. In hemolytic disease of the newborn the direction reverses: maternal IgG crosses the placenta and destroys fetal red cells — the reason Rh typing and anti-D prophylaxis exist. Autoantibody can turn on one's own cells (autoimmune hemolytic anemia) or on matrix: Goodpasture syndrome attacks collagen IV in kidney and lung basement membranes. And Type II has a subtler twist: antibody that neither lyses nor eats, but jams or stimulates a receptor — in myasthenia gravis, acetylcholine receptors are blocked and the muscle weakens without any cell dying; its stimulating mirror is Graves' disease.\r\n\r\nType III — days, soluble targets. When antigen is in excess, antigen-antibody immune complexes form at sizes that dodge clearance and cruise the blood, settling where it is filtered: the kidney's glomeruli, the joints, the vessel walls. Complement fixes, neutrophils arrive, and their enzymes wreck the tissue they were summoned to clean — vasculitis in the vessels, glomerulonephritis in the filters. Serum sickness, the historical disease that named the type, followed doses of horse antiserum days later; the Arthus reaction is its local skin miniature.\r\n\r\nType IV — two days, no antibody. The only type executed by cells: memory T cells re-encountering antigen orchestrate the strike, which is why it peaks at 48-72 hours — nothing preformed fires it. In the tuberculin skin test, a person carrying memory T cells from tuberculosis exposure develops an indurated bump two to three days after antigen is injected into the skin: macrophage recruitment by helper cells. In contact dermatitis, the target is the skin itself — a hapten such as urushiol or nickel, too small to be antigenic alone, binds skin proteins and the T cells learn it; the next touch brings inflammation a day or two later.\r\n\r\nThe axes that organize. Four types, four questions. The clock separates minutes of mediator release from days of cell recruitment. The antibody line separates antibody-executed (II, III) from T cell-executed (IV). Target solubility separates antibody striking insoluble cells in place (II) from complexes deposited out of solution (III). And the mistarget separates allergy — a harmless foreign antigen — from the autoantibody's error against self. Underneath all four runs one lesson: normal weapon, wrong battle. The machinery is sound; the aiming is not. (Clinicians use the map loosely — modern frameworks refine and partially replace it — but as a teaching scaffold the four types still organize everything this board names.)"
    },
    "links": [
      {
        "href": "wiki:Hypersensitivity"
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
      "puzzleId": "hypersensitivity-reactions",
      "puzzleRevision": "fnv1a32:305c05c4",
      "board": {
        "width": 1200,
        "height": 780
      },
      "nodes": {
        "term:allergen": {
          "x": 479.98,
          "y": 170.63,
          "pinned": false
        },
        "term:sensitization": {
          "x": 556.15,
          "y": 88,
          "pinned": false
        },
        "term:degranulation": {
          "x": 302.99,
          "y": 249.5,
          "pinned": false
        },
        "term:histamine": {
          "x": 423.42,
          "y": 88,
          "pinned": false
        },
        "term:anaphylaxis": {
          "x": 320.18,
          "y": 127.19,
          "pinned": false
        },
        "term:autoantibody": {
          "x": 704.25,
          "y": 395.84,
          "pinned": true
        },
        "term:transfusion reaction": {
          "x": 461.85,
          "y": 374.84,
          "pinned": true
        },
        "term:hemolytic disease of the newborn": {
          "x": 482.64,
          "y": 518.9,
          "pinned": true
        },
        "term:Goodpasture syndrome": {
          "x": 445.59,
          "y": 301.82,
          "pinned": false
        },
        "term:myasthenia gravis": {
          "x": 465.52,
          "y": 438.68,
          "pinned": true
        },
        "term:immune complex": {
          "x": 907.51,
          "y": 332.77,
          "pinned": false
        },
        "term:serum sickness": {
          "x": 1074.65,
          "y": 310.58,
          "pinned": true
        },
        "term:Arthus reaction": {
          "x": 914.19,
          "y": 200.81,
          "pinned": true
        },
        "term:glomerulonephritis": {
          "x": 1055.1,
          "y": 160.83,
          "pinned": true
        },
        "term:vasculitis": {
          "x": 1091.22,
          "y": 426.88,
          "pinned": true
        },
        "term:delayed-type hypersensitivity": {
          "x": 745.32,
          "y": 591.69,
          "pinned": true
        },
        "term:tuberculin skin test": {
          "x": 579.97,
          "y": 692,
          "pinned": false
        },
        "term:contact dermatitis": {
          "x": 903.42,
          "y": 691.58,
          "pinned": false
        },
        "term:hapten": {
          "x": 731.26,
          "y": 692.99,
          "pinned": true
        },
        "term:the clock": {
          "x": 296.84,
          "y": 588.38,
          "pinned": true
        },
        "term:mistargeted defense": {
          "x": 577.9,
          "y": 232.16,
          "pinned": true
        },
        "term:target solubility": {
          "x": 755.65,
          "y": 270.64,
          "pinned": false
        },
        "term:the antibody line": {
          "x": 929.01,
          "y": 476.16,
          "pinned": false
        },
        "term:normal weapon, wrong battle": {
          "x": 730.1,
          "y": 88,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 6149.43,
        "score": 6149.432762258774
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:36:48.919Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "hypersensitivity-reactions",
      "puzzleRevision": "fnv1a32:305c05c4",
      "board": {
        "width": 1200,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 955.39,
          "y": 302.6,
          "pinned": true
        },
        "cluster:1": {
          "x": 200.9,
          "y": 356.31,
          "pinned": true
        },
        "cluster:2": {
          "x": 593.15,
          "y": 621.14,
          "pinned": true
        },
        "cluster:3": {
          "x": 651.55,
          "y": 304,
          "pinned": true
        }
      },
      "bridges": {
        "term:the clock": {
          "x": 817.9,
          "y": 465.2,
          "pinned": true
        },
        "term:mistargeted defense": {
          "x": 638.11,
          "y": 53.65,
          "pinned": true
        },
        "term:target solubility": {
          "x": 267.08,
          "y": 550.13,
          "pinned": true
        },
        "term:the antibody line": {
          "x": 450.41,
          "y": 460.59,
          "pinned": true
        },
        "term:normal weapon, wrong battle": {
          "x": 1078.19,
          "y": 547.58,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "allergen",
          "sensitization",
          "degranulation",
          "histamine",
          "anaphylaxis"
        ],
        "cluster:1": [
          "autoantibody",
          "transfusion reaction",
          "hemolytic disease of the newborn",
          "Goodpasture syndrome",
          "myasthenia gravis"
        ],
        "cluster:2": [
          "immune complex",
          "serum sickness",
          "Arthus reaction",
          "glomerulonephritis",
          "vasculitis"
        ],
        "cluster:3": [
          "delayed-type hypersensitivity",
          "tuberculin skin test",
          "contact dermatitis",
          "hapten"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "allergen",
          "anaphylaxis",
          "sensitization",
          "degranulation",
          "histamine"
        ],
        "cluster:1": [
          "autoantibody",
          "transfusion reaction",
          "hemolytic disease of the newborn",
          "Goodpasture syndrome",
          "myasthenia gravis"
        ],
        "cluster:2": [
          "immune complex",
          "Arthus reaction",
          "glomerulonephritis",
          "serum sickness",
          "vasculitis"
        ],
        "cluster:3": [
          "contact dermatitis",
          "tuberculin skin test",
          "delayed-type hypersensitivity",
          "hapten"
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
        "totalLength": 2745.646363549203
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-02T06:36:40.670Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "hypersensitivity-reactions",
      "puzzleRevision": "fnv1a32:305c05c4",
      "board": {
        "width": 1200,
        "height": 780
      },
      "nodes": {
        "term:allergen": {
          "x": 577.62,
          "y": 144.99
        },
        "term:sensitization": {
          "x": 359.41,
          "y": 166.49
        },
        "term:degranulation": {
          "x": 188.73,
          "y": 160.79
        },
        "term:histamine": {
          "x": 646.76,
          "y": 64.15
        },
        "term:anaphylaxis": {
          "x": 151.27,
          "y": 84.02
        },
        "term:autoantibody": {
          "x": 455.65,
          "y": 307.61
        },
        "term:transfusion reaction": {
          "x": 884.78,
          "y": 157.91
        },
        "term:hemolytic disease of the newborn": {
          "x": 640.49,
          "y": 377.82
        },
        "term:Goodpasture syndrome": {
          "x": 657.11,
          "y": 223.09
        },
        "term:myasthenia gravis": {
          "x": 943.04,
          "y": 236.7
        },
        "term:immune complex": {
          "x": 1031.88,
          "y": 473.25
        },
        "term:serum sickness": {
          "x": 488.97,
          "y": 659.35
        },
        "term:Arthus reaction": {
          "x": 601.28,
          "y": 719.82
        },
        "term:glomerulonephritis": {
          "x": 934.96,
          "y": 722.37
        },
        "term:vasculitis": {
          "x": 766.16,
          "y": 724.79
        },
        "term:delayed-type hypersensitivity": {
          "x": 182.51,
          "y": 418.92
        },
        "term:tuberculin skin test": {
          "x": 281.9,
          "y": 693
        },
        "term:contact dermatitis": {
          "x": 177.66,
          "y": 614.28
        },
        "term:hapten": {
          "x": 172.68,
          "y": 515.77
        },
        "term:the clock": {
          "x": 126.83,
          "y": 295.82
        },
        "term:mistargeted defense": {
          "x": 379.68,
          "y": 236.38
        },
        "term:target solubility": {
          "x": 886.11,
          "y": 383.86
        },
        "term:the antibody line": {
          "x": 477.29,
          "y": 470.73
        },
        "term:normal weapon, wrong battle": {
          "x": 1032.87,
          "y": 59.01
        },
        "cluster:0": {
          "x": 372.09,
          "y": 48.26
        },
        "cluster:1": {
          "x": 749.32,
          "y": 291.79
        },
        "cluster:2": {
          "x": 804.99,
          "y": 611.24
        },
        "cluster:3": {
          "x": 379.38,
          "y": 556.11
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-02T06:34:30.855Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-12-02T06:31:23.731Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
