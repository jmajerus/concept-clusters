// Generated from content/puzzles/antibody-diversity-and-selection.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "antibody-diversity-and-selection",
  "title": "The Adaptable Arsenal — How B Cells Build and Sharpen Antibodies",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "Adaptive immunity solves a problem innate defense cannot: fighting an enemy it has never met. Its answer is a library built in advance — billions of randomly assembled receptors from which antigen selects the fitting clone, then germinal centers sharpen the winner's antibody by mutation and competition and switch its stem to redeploy the same specificity to the right corner of the body.",
    "links": [
      {
        "href": "wiki:Adaptive immune system"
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
        "title": "Antibodies — Biology 2e, §42.3",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/42-3-antibodies"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-repertoire",
      "name": "Building the repertoire",
      "color": "teal",
      "fact": "Antibody genes are not stored finished: each developing B cell assembles its receptor from scattered gene segments, and the assembly itself — sloppy joints and random pairing — manufactures most of the diversity.",
      "terms": [
        "V(D)J recombination",
        "gene segment",
        "junctional diversity",
        "combinatorial diversity",
        "allelic exclusion"
      ],
      "seeds": [
        "V(D)J recombination",
        "gene segment"
      ],
      "termInfo": {
        "V(D)J recombination": {
          "text": "The somatic recombination that assembles one heavy-chain (from V, D, and J segments) and one light-chain (V and J) gene in each developing B cell, cut and joined by the RAG enzymes.",
          "links": [
            {
              "href": "wiki:V(D)J recombination"
            }
          ]
        },
        "gene segment": {
          "text": "The raw stock: multiple V, D, and J coding pieces stored in the immunoglobulin loci, from which one of each kind is drawn per chain.",
          "links": [
            {
              "href": "wiki:V(D)J recombination"
            }
          ]
        },
        "junctional diversity": {
          "text": "Random addition and loss of nucleotides at the segment joints — the sloppiest, and largest, single source of antibody diversity.",
          "links": [
            {
              "href": "wiki:Junctional diversity"
            }
          ]
        },
        "combinatorial diversity": {
          "text": "The two multipliers: many possible segment combinations per chain, and free pairing of any heavy with any light chain.",
          "links": [
            {
              "href": "wiki:V(D)J recombination"
            }
          ]
        },
        "allelic exclusion": {
          "text": "The rule that a B cell expresses only one rearranged heavy- and one light-chain allele — the guarantee behind one cell, one receptor.",
          "links": [
            {
              "href": "wiki:Allelic exclusion"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:V(D)J recombination"
          }
        ]
      }
    },
    {
      "id": "cluster-clonal-selection",
      "name": "Clonal selection",
      "color": "blue",
      "fact": "Because every B cell commits to exactly one receptor, antigen does not teach cells what to make — it finds the rare fitting clone and amplifies it into antibody factories and long-term memory.",
      "terms": [
        "clonal selection",
        "B cell receptor",
        "clonal expansion",
        "plasma cell",
        "memory B cell"
      ],
      "seeds": [
        "clonal selection",
        "B cell receptor"
      ],
      "termInfo": {
        "B cell receptor": {
          "text": "A membrane-bound antibody plus its signaling partners — the cell's standing offer in the selection contest.",
          "links": [
            {
              "href": "wiki:B-cell receptor"
            }
          ]
        },
        "clonal expansion": {
          "text": "The winner's multiplication: one selected lymphocyte becomes thousands of identical descendants within days.",
          "links": [
            {
              "href": "wiki:Clonal selection"
            }
          ]
        },
        "clonal selection": {
          "text": "The central principle: antigen selects among pre-existing receptors rather than instructing their shape — only clones that fit expand.",
          "links": [
            {
              "href": "wiki:Clonal selection"
            }
          ]
        },
        "memory B cell": {
          "text": "The long-lived archive of the encounter; on re-exposure it reactivates fast, already carrying the sharpened receptors the first round produced.",
          "links": [
            {
              "href": "wiki:Memory B cell"
            }
          ]
        },
        "plasma cell": {
          "text": "The terminal factory: a B cell turned full-time antibody secretion pump, pouring soluble antibody into blood and tissue.",
          "links": [
            {
              "href": "wiki:Plasma cell"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Clonal selection"
          }
        ]
      }
    },
    {
      "id": "cluster-architecture",
      "name": "The two-ended molecule",
      "color": "amber",
      "fact": "An antibody is a two-ended molecule: the arms grip one precise shape, while the stem recruits the body's cleanup crews — specificity and effector function live at opposite ends.",
      "terms": [
        "heavy chain",
        "epitope",
        "antigen-binding site",
        "light chain",
        "Fc region"
      ],
      "seeds": [
        "heavy chain",
        "epitope"
      ],
      "termInfo": {
        "Fc region": {
          "text": "The constant stem that binds Fc receptors and complement — the recruiting end that decides what happens after binding.",
          "links": [
            {
              "href": "wiki:Fragment crystallizable region"
            }
          ]
        },
        "antigen-binding site": {
          "text": "The pocket at each arm's tip (the paratope), assembled from the variable regions of one heavy and one light chain; each site grips one epitope.",
          "links": [
            {
              "href": "wiki:Paratope"
            }
          ]
        },
        "epitope": {
          "text": "The small local shape on the antigen that a binding site actually recognizes — the unit of fit that selection measures.",
          "links": [
            {
              "href": "wiki:Epitope"
            }
          ]
        },
        "heavy chain": {
          "text": "The larger pair of chains: its variable region helps form each binding site, and its constant region builds the Fc stem — the only part class switching changes.",
          "links": [
            {
              "href": "wiki:Immunoglobulin heavy chain"
            }
          ]
        },
        "light chain": {
          "text": "The smaller pair (κ or λ): its variable domain is the other half of each antigen-binding site.",
          "links": [
            {
              "href": "wiki:Immunoglobulin light chain"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Antibody"
          }
        ]
      }
    },
    {
      "id": "cluster-sharpening",
      "name": "The sharpening loop",
      "color": "magenta",
      "fact": "In specialized hubs of the lymph node, selected B cells mutate their binding sites at speed, and only the variants that grip the target more tightly earn the help needed to survive.",
      "terms": [
        "germinal center",
        "somatic hypermutation",
        "affinity maturation",
        "T follicular helper cell"
      ],
      "seeds": [
        "germinal center",
        "somatic hypermutation"
      ],
      "termInfo": {
        "T follicular helper cell": {
          "text": "The CD4 helper subtype stationed in germinal centers; it hands survival and class-choice signals to the B cells that present and bind antigen best.",
          "links": [
            {
              "href": "wiki:Follicular B helper T cells"
            }
          ]
        },
        "affinity maturation": {
          "text": "The outcome: across rounds of mutation and selection, the clone population's antibodies grip the antigen ever more tightly.",
          "links": [
            {
              "href": "wiki:Affinity maturation"
            }
          ]
        },
        "germinal center": {
          "text": "The lymph-node microstructure where activated B cells mutate, compete, and switch class under T follicular helper supervision.",
          "links": [
            {
              "href": "wiki:Germinal center"
            }
          ]
        },
        "somatic hypermutation": {
          "text": "The AID enzyme deliberately peppering the variable-region genes with point mutations at roughly a million times the background rate.",
          "links": [
            {
              "href": "wiki:Somatic hypermutation"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Germinal center"
          }
        ]
      }
    },
    {
      "id": "cluster-isotypes",
      "name": "One specificity, many jobs",
      "color": "olive",
      "fact": "A B cell can swap the constant stem of its antibody while keeping the same binding site, redeploying one specificity to blood, mucosa, or parasite defense.",
      "terms": [
        "IgG",
        "IgM",
        "IgA",
        "IgE",
        "immunoglobulin class switching"
      ],
      "seeds": [
        "IgG",
        "IgM"
      ],
      "termInfo": {
        "IgA": {
          "text": "The mucosal guardian — secreted as a dimer across gut, airway, and other linings, defending the body's largest pathogen entrances.",
          "links": [
            {
              "href": "wiki:Immunoglobulin A"
            }
          ]
        },
        "IgE": {
          "text": "The scarce anti-parasite isotype that arms mast cells and basophils; the same trigger-happy machinery is what allergies are made of.",
          "links": [
            {
              "href": "wiki:Immunoglobulin E"
            }
          ]
        },
        "IgG": {
          "text": "The durable blood-and-tissue antibody of the sharpened response — and the only isotype that crosses the placenta.",
          "links": [
            {
              "href": "wiki:Immunoglobulin G"
            }
          ]
        },
        "IgM": {
          "text": "The first isotype on any naive B cell and the first in blood during a new infection; its pentamer form is a potent complement-fixer.",
          "links": [
            {
              "href": "wiki:Immunoglobulin M"
            }
          ]
        },
        "immunoglobulin class switching": {
          "text": "AID-driven recombination that swaps the heavy-chain constant region (and therefore the isotype) while leaving the assembled variable region — the specificity — untouched.",
          "links": [
            {
              "href": "wiki:Immunoglobulin class switching"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Immunoglobulin class switching"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-one-receptor",
      "term": "one cell, one receptor",
      "clusters": [
        0,
        1
      ],
      "fact": "Allelic exclusion lets each B cell keep the product of exactly one heavy- and one light-chain assembly, so every clone is a single-specificity weapon — the individuality that clonal selection sorts.",
      "info": {
        "links": [
          {
            "href": "wiki:Allelic exclusion"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "allelic exclusion",
        "clonal selection"
      ]
    },
    {
      "id": "bridge-epitope-fit",
      "term": "epitope fit",
      "clusters": [
        1,
        2
      ],
      "fact": "A B cell receptor is an antibody displayed on the cell surface, and it earns expansion only when its binding site grips an epitope tightly enough — fit is the currency of selection.",
      "info": {
        "links": [
          {
            "href": "wiki:B-cell receptor"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "B cell receptor",
        "antigen-binding site"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "bridge-constant-region",
      "term": "constant region",
      "clusters": [
        2,
        4
      ],
      "fact": "The Fc stem is built from constant-region genes, and class switch recombination swaps which one it uses — a new stem grafted onto the same binding site.",
      "info": {
        "links": [
          {
            "href": "wiki:Immunoglobulin heavy chain"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "Fc region",
        "immunoglobulin class switching"
      ]
    },
    {
      "id": "bridge-competition",
      "term": "competition",
      "clusters": [
        1,
        3
      ],
      "fact": "Sibling clones carrying hypermutated variants re-enter the same contest: scarce T follicular helper help goes to whoever grips the antigen best, and the losers die.",
      "info": {
        "links": [
          {
            "href": "wiki:Germinal center"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "clonal selection",
        "somatic hypermutation"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 1
      }
    },
    {
      "id": "bridge-second-decision",
      "term": "the second decision",
      "clusters": [
        3,
        4
      ],
      "fact": "In the germinal center a B cell makes two choices at once, both negotiated with T follicular helper cells: mutate the binding site for a tighter grip, and switch the constant region to redeploy it.",
      "info": {
        "links": [
          {
            "href": "wiki:Follicular B helper T cells"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "T follicular helper cell",
        "immunoglobulin class switching"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "bridge-variable-region",
      "term": "variable region",
      "clusters": [
        0,
        2
      ],
      "fact": "V(D)J recombination assembles the variable regions of the heavy and light chains — and those assembled regions form the binding pocket that does all the gripping.",
      "info": {
        "links": [
          {
            "href": "wiki:Antibody"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "V(D)J recombination",
        "antigen-binding site"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-diversity-sources",
      "prompt": "This repertoire is built by randomness in three distinct places. Which terms name them?",
      "explanation": "V(D)J recombination is the random assembly itself, junctional diversity is the sloppy refilling of the joints, and combinatorial diversity is the mixing of segments and chains. Gene segment is the raw stock rather than a source of variety, and allelic exclusion restricts a cell to one outcome rather than multiplying them.",
      "label": "Where randomness enters",
      "targets": [
        "V(D)J recombination",
        "junctional diversity",
        "combinatorial diversity"
      ],
      "reasons": {
        "V(D)J recombination": "Randomly draws one segment of each kind for every chain.",
        "combinatorial diversity": "Multiplies segment combinations and heavy-light pairings.",
        "junctional diversity": "Random nucleotide additions and losses at the joints."
      }
    },
    {
      "id": "lens-descendant-fates",
      "prompt": "After clonal expansion, the winning clone's descendants split into two long-term fates. Which terms are they?",
      "explanation": "The expanded clone splits into plasma cells (short-lived antibody factories) and memory B cells (long-lived archives for re-exposure). Clonal expansion is the multiplying itself, and the B cell receptor is what the pre-commitment cell displays.",
      "label": "Two fates",
      "targets": [
        "plasma cell",
        "memory B cell"
      ],
      "reasons": {
        "memory B cell": "The archive that makes re-exposure instant.",
        "plasma cell": "The terminal, full-time antibody factory."
      }
    },
    {
      "id": "lens-gripping-end",
      "prompt": "Which two terms name components found only at the antibody's gripping end?",
      "explanation": "The binding site (paratope) is the grip, and the light chain is the component found only there. The heavy chain is deliberately excluded: its variable half helps grip, but its constant half builds the Fc stem, so it is not found only at the gripping end. The epitope is the thing gripped, not part of the antibody; the Fc region is the recruiting stem.",
      "label": "The business end",
      "targets": [
        "antigen-binding site",
        "light chain"
      ],
      "reasons": {
        "antigen-binding site": "The pocket itself, at the tip of each arm.",
        "light chain": "Supplies the other half of the pocket and appears nowhere else on the molecule."
      }
    },
    {
      "id": "lens-tfh-help",
      "prompt": "Which two processes inside a germinal center depend on T follicular helper cell help?",
      "explanation": "T follicular helper signals drive both: they select which mutants survive (affinity maturation) and direct which constant region the B cell switches to. Somatic hypermutation is generated by the B cell's own AID enzyme rather than granted by the helper, and the germinal center is the venue rather than a process.",
      "label": "Under the helper's eye",
      "targets": [
        "affinity maturation",
        "immunoglobulin class switching"
      ],
      "reasons": {
        "affinity maturation": "Helper survival signals pick the tighter-gripping mutants.",
        "immunoglobulin class switching": "Helper cytokines direct which constant region to switch to."
      }
    },
    {
      "id": "lens-isotype-geography",
      "prompt": "Match each isotype to its territory: one crosses the placenta and dominates blood, one guards mucosal linings, one arms the anti-parasite response. Which three terms are they?",
      "explanation": "IgG is the sharpened blood-and-tissue antibody that crosses the placenta, IgA is secreted as a dimer across mucosal linings, and IgE arms mast cells against parasites. IgM is deliberately excluded: it is the first, complement-fixing responder in blood, not one of these three homes.",
      "label": "Where each works",
      "targets": [
        "IgG",
        "IgA",
        "IgE"
      ],
      "reasons": {
        "IgA": "The dimeric guardian of gut and airway linings.",
        "IgE": "Mast-cell arming against parasites — and the allergy machinery.",
        "IgG": "The durable blood antibody with placental passage."
      }
    },
    {
      "id": "lens-selection-twice",
      "prompt": "Selection runs twice in this story — once among the library's cells, once among a winner's mutated descendants. Which two terms name those two contests?",
      "explanation": "The word selection appears once when antigen picks the pre-existing clone that fits (clonal selection) and once when helper cells pick the sibling mutants that grip best (affinity maturation) — the same contest run at two scales, days apart.",
      "label": "Selection, twice",
      "targets": [
        "clonal selection",
        "affinity maturation"
      ],
      "reasons": {
        "affinity maturation": "Mutation sharpening judged by grip strength among siblings.",
        "clonal selection": "Antigen picking the one fitting clone from the pre-built library."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "innate-threat-recognition",
        "reason": "The fast generic defense antibodies complement — complement's opsonization and recruitment from that board reappear here as antibody-directed jobs."
      },
      {
        "id": "t-cell-scrutiny-and-restraint",
        "reason": "The T cells that license this board's sharpening and switching: germinal-center help is a T-cell decision, made cell by cell."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The Adaptable Arsenal",
    "summary": "How the adaptive immune system builds billions of antibody receptors in advance, selects the fitting clone, sharpens it by mutation and competition, and redeploys it across the body's territories.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "How do you fight an enemy you have never met? The adaptive immune system's answer is a library. Before any infection, the body manufactures an enormous library of B cells, each carrying one antibody on its surface as a receptor — and no two copies in the library are alike.\r\n\r\n**Building the library.** A finished antibody protein would take dozens of genes, and no genome could store billions of variants. The trick is assembly: V(D)J recombination cuts and pastes scattered gene segments — V, D, and J pieces — into one heavy-chain gene, and separately assembles a light chain. The joints are cut and refilled sloppily (junctional diversity), and any heavy chain can pair with any light chain (combinatorial diversity), so a few hundred stored segments multiply into billions of combinations. A rule called allelic exclusion lets each B cell keep only one finished pair: one cell, one receptor.\r\n\r\n**The contest.** When a matching invader finally arrives, antigen does not instruct cells what to build — the library was built in advance. Instead, antigen finds the rare B cell whose receptor grips it and triggers that clone to multiply: clonal selection. Most descendants become plasma cells, full-time antibody factories; a few become memory B cells, the reason a second encounter is met instantly.\r\n\r\n**The molecule.** An antibody (immunoglobulin) is a two-ended molecule. Two heavy and two light chains assemble into a Y; the arms end in antigen-binding sites whose variable regions were built by that recombination lottery, and each site grips one epitope — one small shape on the invader's surface. The stem, the Fc region, does the recruiting: it is the handle that cleanup crews take hold of.\r\n\r\n**Sharpening.** A first-draft antibody binds loosely. In the lymph node's germinal centers, selected B cells put their binding-site genes through somatic hypermutation — targeted, rapid mutagenesis — and re-display the variants. T follicular helper cells then hand survival signals only to the B cells that still grip the antigen best, so the population's average grip tightens: affinity maturation. It is evolution in miniature, run over days.\r\n\r\n**Redeploying.** Late in the same germinal-center negotiation, a B cell can swap its Fc stem for a different constant region — immunoglobulin class switching — without touching the binding site. IgM is the first, complement-fixing form; IgG is the durable blood antibody that also crosses the placenta; IgA guards the mucosa of gut and airways; IgE arms the anti-parasite — and allergic — response. Same specificity, new distribution.\r\n\r\nThe theme here is iteration: build randomly in advance, select what fits, mutate what was selected, select again, and only then choose where the weapon will be delivered."
    },
    "links": [
      {
        "href": "wiki:Adaptive immune system"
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
      "puzzleId": "antibody-diversity-and-selection",
      "puzzleRevision": "fnv1a32:af321789",
      "board": {
        "width": 1130,
        "height": 740
      },
      "nodes": {
        "term:V(D)J recombination": {
          "x": 637.43,
          "y": 564.33,
          "pinned": false
        },
        "term:gene segment": {
          "x": 697.61,
          "y": 696.98,
          "pinned": false
        },
        "term:junctional diversity": {
          "x": 549.47,
          "y": 710.79,
          "pinned": false
        },
        "term:combinatorial diversity": {
          "x": 815.66,
          "y": 591.6,
          "pinned": false
        },
        "term:allelic exclusion": {
          "x": 736.3,
          "y": 436.77,
          "pinned": false
        },
        "term:clonal selection": {
          "x": 930.06,
          "y": 252.04,
          "pinned": false
        },
        "term:B cell receptor": {
          "x": 792.14,
          "y": 298.84,
          "pinned": false
        },
        "term:clonal expansion": {
          "x": 957.38,
          "y": 105.79,
          "pinned": false
        },
        "term:plasma cell": {
          "x": 1033.68,
          "y": 335.48,
          "pinned": false
        },
        "term:memory B cell": {
          "x": 1063.5,
          "y": 211.96,
          "pinned": false
        },
        "term:heavy chain": {
          "x": 377.68,
          "y": 378.87,
          "pinned": false
        },
        "term:epitope": {
          "x": 403.98,
          "y": 480.21,
          "pinned": false
        },
        "term:antigen-binding site": {
          "x": 519.13,
          "y": 413.57,
          "pinned": false
        },
        "term:light chain": {
          "x": 299.78,
          "y": 490.39,
          "pinned": false
        },
        "term:Fc region": {
          "x": 266.82,
          "y": 384.4,
          "pinned": false
        },
        "term:germinal center": {
          "x": 550.5,
          "y": 258.46,
          "pinned": false
        },
        "term:somatic hypermutation": {
          "x": 687.15,
          "y": 172.6,
          "pinned": false
        },
        "term:affinity maturation": {
          "x": 526.75,
          "y": 105.18,
          "pinned": false
        },
        "term:T follicular helper cell": {
          "x": 383.98,
          "y": 220.37,
          "pinned": false
        },
        "term:IgG": {
          "x": 98.13,
          "y": 110.19,
          "pinned": false
        },
        "term:IgM": {
          "x": 157.47,
          "y": 79.37,
          "pinned": false
        },
        "term:IgA": {
          "x": 31.45,
          "y": 177.6,
          "pinned": false
        },
        "term:IgE": {
          "x": 31.45,
          "y": 110.71,
          "pinned": false
        },
        "term:immunoglobulin class switching": {
          "x": 167.32,
          "y": 245.46,
          "pinned": false
        },
        "term:one cell, one receptor": {
          "x": 906.11,
          "y": 418.02,
          "pinned": false
        },
        "term:epitope fit": {
          "x": 631.43,
          "y": 324.22,
          "pinned": true
        },
        "term:constant region": {
          "x": 153.93,
          "y": 434.73,
          "pinned": false
        },
        "term:competition": {
          "x": 835.29,
          "y": 158.65,
          "pinned": false
        },
        "term:the second decision": {
          "x": 274.6,
          "y": 73.1,
          "pinned": false
        },
        "term:variable region": {
          "x": 482.36,
          "y": 567.48,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5153.99,
        "score": 5153.992467091139
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-23T12:40:49.555Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "antibody-diversity-and-selection",
      "puzzleRevision": "fnv1a32:af321789",
      "board": {
        "width": 1130,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 153.6,
          "y": 307.79,
          "pinned": false
        },
        "cluster:1": {
          "x": 565,
          "y": 150.8,
          "pinned": false
        },
        "cluster:2": {
          "x": 310.74,
          "y": 561.81,
          "pinned": false
        },
        "cluster:3": {
          "x": 976.4,
          "y": 307.79,
          "pinned": false
        },
        "cluster:4": {
          "x": 819.26,
          "y": 561.81,
          "pinned": false
        }
      },
      "bridges": {
        "term:one cell, one receptor": {
          "x": 389.15,
          "y": 301.36,
          "pinned": false
        },
        "term:epitope fit": {
          "x": 489.87,
          "y": 356.3,
          "pinned": false
        },
        "term:constant region": {
          "x": 584.8,
          "y": 581.61,
          "pinned": false
        },
        "term:competition": {
          "x": 770.7,
          "y": 229.29,
          "pinned": false
        },
        "term:the second decision": {
          "x": 1023.48,
          "y": 486.85,
          "pinned": false
        },
        "term:variable region": {
          "x": 106.52,
          "y": 486.85,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "V(D)J recombination",
          "gene segment",
          "junctional diversity",
          "combinatorial diversity",
          "allelic exclusion"
        ],
        "cluster:1": [
          "clonal selection",
          "B cell receptor",
          "clonal expansion",
          "plasma cell",
          "memory B cell"
        ],
        "cluster:2": [
          "heavy chain",
          "epitope",
          "antigen-binding site",
          "light chain",
          "Fc region"
        ],
        "cluster:3": [
          "germinal center",
          "somatic hypermutation",
          "affinity maturation",
          "T follicular helper cell"
        ],
        "cluster:4": [
          "IgG",
          "IgM",
          "IgA",
          "IgE",
          "immunoglobulin class switching"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "allelic exclusion",
          "junctional diversity",
          "combinatorial diversity",
          "V(D)J recombination",
          "gene segment"
        ],
        "cluster:1": [
          "memory B cell",
          "clonal selection",
          "clonal expansion",
          "B cell receptor",
          "plasma cell"
        ],
        "cluster:2": [
          "epitope",
          "light chain",
          "heavy chain",
          "antigen-binding site",
          "Fc region"
        ],
        "cluster:3": [
          "affinity maturation",
          "somatic hypermutation",
          "T follicular helper cell",
          "germinal center"
        ],
        "cluster:4": [
          "IgM",
          "IgE",
          "immunoglobulin class switching",
          "IgA",
          "IgG"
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
        "totalLength": 2115.4222734861837
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-23T12:41:03.340Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "antibody-diversity-and-selection",
      "puzzleRevision": "fnv1a32:af321789",
      "board": {
        "width": 1130,
        "height": 740
      },
      "nodes": {
        "term:V(D)J recombination": {
          "x": 500.18,
          "y": 146.97
        },
        "term:gene segment": {
          "x": 365.45,
          "y": 97.79
        },
        "term:junctional diversity": {
          "x": 656.81,
          "y": 93.77
        },
        "term:combinatorial diversity": {
          "x": 354.9,
          "y": 22
        },
        "term:allelic exclusion": {
          "x": 728.09,
          "y": 22
        },
        "term:clonal selection": {
          "x": 1041.73,
          "y": 128.43
        },
        "term:B cell receptor": {
          "x": 878.17,
          "y": 346.48
        },
        "term:clonal expansion": {
          "x": 968.25,
          "y": 278.2
        },
        "term:plasma cell": {
          "x": 779.44,
          "y": 273.81
        },
        "term:memory B cell": {
          "x": 743.35,
          "y": 180.55
        },
        "term:heavy chain": {
          "x": 409.71,
          "y": 498.87
        },
        "term:epitope": {
          "x": 556.39,
          "y": 505.85
        },
        "term:antigen-binding site": {
          "x": 700.77,
          "y": 371.26
        },
        "term:light chain": {
          "x": 682.53,
          "y": 470.75
        },
        "term:Fc region": {
          "x": 500.84,
          "y": 352.39
        },
        "term:germinal center": {
          "x": 701.47,
          "y": 698.46
        },
        "term:somatic hypermutation": {
          "x": 860.15,
          "y": 622.67
        },
        "term:affinity maturation": {
          "x": 476.13,
          "y": 697.15
        },
        "term:T follicular helper cell": {
          "x": 333.84,
          "y": 617.71
        },
        "term:IgG": {
          "x": 282.93,
          "y": 209.68
        },
        "term:IgM": {
          "x": 80,
          "y": 214.39
        },
        "term:IgA": {
          "x": 173.32,
          "y": 188.8
        },
        "term:IgE": {
          "x": 67.51,
          "y": 339.63
        },
        "term:immunoglobulin class switching": {
          "x": 229.69,
          "y": 383.42
        },
        "term:one cell, one receptor": {
          "x": 852.01,
          "y": 73.16
        },
        "term:epitope fit": {
          "x": 840.98,
          "y": 459.63
        },
        "term:constant region": {
          "x": 419.39,
          "y": 276.3
        },
        "term:competition": {
          "x": 1053.5,
          "y": 356.24
        },
        "term:the second decision": {
          "x": 198.39,
          "y": 538.55
        },
        "term:variable region": {
          "x": 600.6,
          "y": 263.62
        },
        "cluster:0": {
          "x": 552.25,
          "y": 22
        },
        "cluster:1": {
          "x": 889.28,
          "y": 206.29
        },
        "cluster:2": {
          "x": 496.7,
          "y": 425.07
        },
        "cluster:3": {
          "x": 596.86,
          "y": 620.16
        },
        "cluster:4": {
          "x": 196.9,
          "y": 285.16
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-23T12:42:16.851Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-10-23T12:41:07.221Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
