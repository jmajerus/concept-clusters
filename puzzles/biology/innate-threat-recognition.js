// Generated from content/puzzles/innate-threat-recognition.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "innate-threat-recognition",
  "title": "The First Hours — How Innate Immunity Recognizes an Invader",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "Before adaptive immunity learns a pathogen's name, innate immunity reads conserved microbial signatures and answers with fast, generic force: a self-amplifying protein cascade, engulfing cells, inflammatory recruitment, and an antiviral lockdown — plus the handshakes that weld those mechanisms into one response.",
    "links": [
      {
        "href": "wiki:Innate immune system"
      }
    ],
    "citations": [
      {
        "title": "Innate Immune Response — Biology 2e, §42.1",
        "author": "Mary Ann Clark, Matthew Douglas, and Jung Choi",
        "publisher": "OpenStax",
        "year": "2018",
        "url": "https://openstax.org/books/biology-2e/pages/42-1-innate-immune-response"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-pattern-surveillance",
      "name": "Pattern-triggered surveillance",
      "color": "teal",
      "fact": "Immune cells read conserved microbial signatures — molecules essential to microbial life and absent from host cells — through hardwired receptors that require no prior exposure.",
      "terms": [
        "Toll-like receptor",
        "lipopolysaccharide",
        "pathogen-associated molecular pattern",
        "pattern recognition receptor",
        "flagellin",
        "inflammasome"
      ],
      "seeds": [
        "Toll-like receptor",
        "lipopolysaccharide"
      ],
      "termInfo": {
        "Toll-like receptor": {
          "text": "A membrane-spanning pattern recognition receptor. Human TLR4 reads lipopolysaccharide, TLR5 reads flagellin, and TLR3/7/8/9 read viral and bacterial nucleic acids.",
          "links": [
            {
              "href": "wiki:Toll-like receptor"
            }
          ]
        },
        "lipopolysaccharide": {
          "text": "LPS, once called endotoxin: the signature molecule of Gram-negative bacterial outer membranes. Its lipid A portion is what TLR4 recognizes.",
          "links": [
            {
              "href": "wiki:Lipopolysaccharide"
            }
          ]
        },
        "pathogen-associated molecular pattern": {
          "text": "PAMP: a conserved structure essential to microbial life and absent from host cells — exactly what makes it a safe signal of infection.",
          "links": [
            {
              "href": "wiki:Pathogen-associated molecular pattern"
            }
          ]
        },
        "pattern recognition receptor": {
          "text": "PRR: a hardwired host receptor, on the surface or in the cytosol, that detects PAMPs without any prior exposure.",
          "links": [
            {
              "href": "wiki:Pattern recognition receptor"
            }
          ]
        },
        "flagellin": {
          "text": "The protein subunit of the bacterial flagellum. Toll-like receptor 5 reads it as a mobile-invader signal.",
          "links": [
            {
              "href": "wiki:Flagellin"
            }
          ]
        },
        "inflammasome": {
          "text": "A cytosolic multiprotein complex (the NLRP3 type is best studied) that assembles on detection of damage or microbial products and ignites inflammatory cytokines such as IL-1β.",
          "links": [
            {
              "href": "wiki:Inflammasome"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Pattern recognition receptor"
          }
        ]
      }
    },
    {
      "id": "cluster-complement",
      "name": "Complement cascade",
      "color": "blue",
      "fact": "A cascade of plasma proteins amplifies any detection event: it coats microbial surfaces, summons phagocytes, and drills lethal pores in some bacteria.",
      "terms": [
        "C3b",
        "membrane attack complex",
        "alternative pathway",
        "C3 convertase",
        "C5a"
      ],
      "seeds": [
        "C3b",
        "membrane attack complex"
      ],
      "termInfo": {
        "C3b": {
          "text": "The central opsonin. C3 convertase deposits C3b on microbial surfaces, tagging them for phagocyte complement receptors — and each deposit builds more convertase, amplifying the cascade.",
          "links": [
            {
              "href": "wiki:C3b"
            }
          ]
        },
        "membrane attack complex": {
          "text": "The C5b–C9 pore-forming assembly that inserts into Gram-negative outer membranes and lyses the cell from the outside in.",
          "links": [
            {
              "href": "wiki:Complement membrane attack complex"
            }
          ]
        },
        "alternative pathway": {
          "text": "The antibody-free route into the cascade: spontaneous C3 hydrolysis (tickover) is stabilized only on surfaces that lack human complement regulators — that is, on microbes.",
          "links": [
            {
              "href": "wiki:Alternative complement pathway"
            }
          ]
        },
        "C5a": {
          "text": "An anaphylatoxin fragment released when the cascade cleaves C5; a potent recruiter and activator of phagocytes.",
          "links": [
            {
              "href": "wiki:Complement component 5a"
            }
          ]
        },
        "C3 convertase": "The enzyme complex that cleaves C3 into C3b (the surface deposit) and C3a (an inflammatory fragment); each cleavage creates more convertase — the cascade's amplification loop."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Complement system"
          }
        ]
      }
    },
    {
      "id": "cluster-phagocytes",
      "name": "Phagocyte containment",
      "color": "amber",
      "fact": "Professional eating cells engulf microbes and destroy them inside a dedicated acid-and-enzyme compartment, with an oxidative blast and a visible aftermath.",
      "terms": [
        "neutrophil",
        "macrophage",
        "phagolysosome",
        "respiratory burst",
        "pus"
      ],
      "seeds": [
        "neutrophil",
        "macrophage"
      ],
      "termInfo": {
        "neutrophil": {
          "text": "The most abundant white blood cell and the archetype first responder — short-lived, pouring into infected tissue within hours, and a major ingredient of pus when it dies fighting.",
          "links": [
            {
              "href": "wiki:Neutrophil"
            }
          ]
        },
        "macrophage": {
          "text": "The long-lived resident eater of tissues. It engulfs opsonized microbes, secretes alarm cytokines, and later shows fragments to adaptive immunity.",
          "links": [
            {
              "href": "wiki:Macrophage"
            }
          ]
        },
        "phagolysosome": {
          "text": "The killing compartment formed when the engulfment vesicle fuses with lysosomes: acidic, enzyme-filled, and lethal to most microbes.",
          "links": [
            {
              "href": "wiki:Phagolysosome"
            }
          ]
        },
        "respiratory burst": {
          "text": "A rapid discharge of reactive oxygen species into the phagolysosome, powered by NADPH oxidase, to poison the trapped microbe chemically.",
          "links": [
            {
              "href": "wiki:Respiratory burst"
            }
          ]
        },
        "pus": {
          "text": "The visible pooling of dead neutrophils, fluid, and debris — evidence of a battle already fought.",
          "links": [
            {
              "href": "wiki:Pus"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Phagocyte"
          }
        ]
      }
    },
    {
      "id": "cluster-inflammation",
      "name": "Inflammatory broadcast",
      "color": "magenta",
      "fact": "Damaged tissue and alarm cells release mediator chemicals that widen local vessels, make them leaky, warm the site, and write the directions that guide blood cells into the fight.",
      "terms": [
        "histamine",
        "cytokine",
        "prostaglandin",
        "chemokine",
        "vasodilation"
      ],
      "seeds": [
        "histamine",
        "cytokine"
      ],
      "termInfo": {
        "histamine": {
          "text": "A vasoactive amine released mainly by mast cells at the injury site; it dilates vessels and opens gaps in their walls.",
          "links": [
            {
              "href": "wiki:Histamine"
            }
          ]
        },
        "cytokine": {
          "text": "The immune system's general signaling protein. Alarm cytokines such as TNF-α and IL-1 — often driven by Toll-like receptors or the inflammasome — change vessel behavior and activate immune cells.",
          "links": [
            {
              "href": "wiki:Cytokine"
            }
          ]
        },
        "prostaglandin": {
          "text": "A lipid mediator released by damaged tissue; contributes to vasodilation, pain sensitization, and fever.",
          "links": [
            {
              "href": "wiki:Prostaglandin"
            }
          ]
        },
        "chemokine": {
          "text": "The subset of cytokines that lays a directional concentration gradient — the trail migrating phagocytes follow to the infection.",
          "links": [
            {
              "href": "wiki:Chemokine"
            }
          ]
        },
        "vasodilation": {
          "text": "Widening of local vessels. Raised blood flow makes the site red and warm; combined with leakiness it produces swelling.",
          "links": [
            {
              "href": "wiki:Vasodilation"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Inflammation"
          }
        ]
      }
    },
    {
      "id": "cluster-antiviral",
      "name": "Antiviral front",
      "color": "olive",
      "fact": "Viruses hide inside cells, so this defense warns every neighboring cell to raise its shields — and kills cells that look like they have already been taken over.",
      "terms": [
        "type I interferon",
        "natural killer cell",
        "antiviral state",
        "missing-self recognition"
      ],
      "seeds": [
        "type I interferon",
        "natural killer cell"
      ],
      "termInfo": {
        "type I interferon": {
          "text": "The IFN-α/β family, secreted when sensors detect viral nucleic acid; it warns neighboring cells and activates natural killer cells.",
          "links": [
            {
              "href": "wiki:Interferon"
            }
          ]
        },
        "antiviral state": {
          "text": "The interferon-driven expression of antiviral genes that turns an uninfected cell into a hostile host for any virus that arrives.",
          "links": [
            {
              "href": "wiki:Interferon"
            }
          ]
        },
        "natural killer cell": {
          "text": "An innate lymphocyte that kills virus-infected and tumor cells, releasing perforin and granzymes once triggered.",
          "links": [
            {
              "href": "wiki:Natural killer cell"
            }
          ]
        },
        "missing-self recognition": {
          "text": "The NK cell's decision rule: a cell that has lost its MHC class I self-markers — as virally infected cells often do — is treated as compromised and killed.",
          "links": [
            {
              "href": "wiki:Natural killer cell"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Interferon"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-tickover",
      "term": "tickover",
      "clusters": [
        0,
        1
      ],
      "fact": "The alternative pathway never waits for instructions: C3 hydrolyzes spontaneously in plasma, and the C3b fragments it deposits survive only on microbial surfaces that lack human complement regulators — a standing chemical scan that is itself pattern recognition.",
      "info": {
        "links": [
          {
            "href": "wiki:Complement system"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "C3b"
      ]
    },
    {
      "id": "bridge-opsonization",
      "term": "opsonization",
      "clusters": [
        1,
        2
      ],
      "fact": "C3b deposited on a microbe is an eat-me sign: phagocytes carry complement receptors that grip the tagged surface and accelerate engulfment.",
      "info": {
        "links": [
          {
            "href": "wiki:Opsonin"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "C3b",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-recruitment",
      "term": "recruitment",
      "clusters": [
        3,
        2
      ],
      "fact": "Chemokines and C5a lay a chemical trail while widened, leaky vessels open the route; neutrophils squeeze through the vessel wall and crawl toward the highest concentration.",
      "info": {
        "links": [
          {
            "href": "wiki:Leukocyte extravasation"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "chemokine",
        "neutrophil"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 2
      }
    },
    {
      "id": "bridge-viral-sensing",
      "term": "viral nucleic-acid sensing",
      "clusters": [
        0,
        4
      ],
      "fact": "The same surveillance logic reads viral life-cycle signatures — double-stranded RNA and unmethylated CpG DNA among them — and that detection is what switches on type I interferon.",
      "info": {
        "links": [
          {
            "href": "wiki:RIG-I"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "pathogen-associated molecular pattern",
        "type I interferon"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "lens-microbial-signatures",
      "prompt": "Pattern recognition receptors read microbial molecules, not host molecules or host machinery. Which terms here name such microbial molecules?",
      "explanation": "Both are conserved, essential microbial structures a microbe cannot discard without losing fitness. Lipopolysaccharide is the Gram-negative outer-membrane signature; flagellin builds the bacterial propeller. PAMP and pattern recognition receptor name the concept and the receptor class rather than a molecule; the Toll-like receptor does the reading; the inflammasome is host-side cytosolic machinery.",
      "label": "The tell",
      "targets": [
        "lipopolysaccharide",
        "flagellin"
      ],
      "reasons": {
        "flagellin": "The conserved protein of the bacterial flagellum, read by TLR5.",
        "lipopolysaccharide": "The Gram-negative outer-membrane signature, read by TLR4."
      }
    },
    {
      "id": "lens-cascade-products",
      "prompt": "Downstream of C3 convertase, complement's products do three different jobs: marking, summoning, and drilling. Which terms are those products?",
      "explanation": "C3b marks the surface for phagocytes, C5a recruits them, and the membrane attack complex drills lethal pores. The alternative pathway and C3 convertase are the upstream machinery that generates these products, not products themselves.",
      "label": "What the cascade yields",
      "targets": [
        "C3b",
        "C5a",
        "membrane attack complex"
      ],
      "reasons": {
        "C3b": "The opsonin that coats microbial surfaces.",
        "C5a": "The anaphylatoxin fragment that summons phagocytes.",
        "membrane attack complex": "The pore former that lyses susceptible bacteria."
      }
    },
    {
      "id": "lens-opsonization-handshake",
      "prompt": "Complement coats the microbe, and a phagocyte grips the coat and engulfs faster. Which term names that handshake?",
      "explanation": "Opsonization is the handshake: complement deposits C3b as an eat-me sign, and phagocyte complement receptors grip it. Tickover only deposits the tag without any cell involved; recruitment moves cells toward the site rather than changing the decision to engulf.",
      "label": "The handshake",
      "targets": [
        "opsonization"
      ],
      "reasons": {
        "opsonization": "C3b tagging plus complement-receptor gripping is exactly this process."
      }
    },
    {
      "id": "lens-intracellular-killing",
      "prompt": "Once a microbe is swallowed, which two terms describe how the phagocyte actually destroys it?",
      "explanation": "The phagosome fuses with lysosomes into a phagolysosome — the acid-and-enzyme chamber — while the respiratory burst floods it with reactive oxygen species. Pus is the tissue-level aftermath, and the neutrophil and macrophage are the killers rather than the killing.",
      "label": "How the eater kills",
      "targets": [
        "phagolysosome",
        "respiratory burst"
      ],
      "reasons": {
        "phagolysosome": "The fused compartment where acid and enzymes digest the microbe.",
        "respiratory burst": "The reactive-oxygen barrage fired into that compartment."
      }
    },
    {
      "id": "lens-migration-guidance",
      "prompt": "Which two signals specifically guide migrating phagocytes toward an infection site?",
      "explanation": "Chemokines lay the tissue gradient and C5a is the complement fragment with the same chemoattractant job. Cytokine is the general broadcast alarm rather than directional guidance; histamine and prostaglandin act on vessels; vasodilation is an effect on vessels, not a signal to migrating cells.",
      "label": "Follow the trail",
      "targets": [
        "chemokine",
        "C5a"
      ],
      "reasons": {
        "C5a": "Complement's chemoattractant fragment, released at the site.",
        "chemokine": "Forms the concentration gradient phagocytes crawl along."
      }
    },
    {
      "id": "lens-interferon-defenses",
      "prompt": "Type I interferon arms two distinct defenses against viral takeover. Which terms are they?",
      "explanation": "Interferon arms the antiviral state in neighboring cells and activates natural killer cells. Missing-self recognition is the NK cell's detection logic for deciding a cell is compromised — how it aims, not what interferon arms.",
      "label": "Armed by interferon",
      "targets": [
        "antiviral state",
        "natural killer cell"
      ],
      "reasons": {
        "antiviral state": "Interferon-stimulated genes make uninfected neighbors hostile to replication.",
        "natural killer cell": "Interferon primes NK cells to kill infected cells."
      }
    }
  ],
  "lensMode": "sequential",
  "preSolve": false,
  "relatedPuzzles": {
    "entries": [
      {
        "id": "antibody-diversity-and-selection",
        "reason": "The learned half of immunity: where antibodies' tailor-made specificity comes from once this board's pattern-reading front line hands off."
      },
      {
        "id": "t-cell-scrutiny-and-restraint",
        "reason": "How the danger-detecting displays of the adaptive system are read cell by cell — and how that inspection system is trained not to attack the self."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The First Hours",
    "summary": "How innate immunity detects infection and contains it — through pattern reading, a protein cascade, engulfing cells, inflammatory recruitment, and an antiviral lockdown — before adaptive immunity exists.",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "The race. An infection begins with a race. Between the moment a microbe breaches a barrier and the moment adaptive immunity — the branch that learns and remembers specific enemies — is ready, something must hold the line. Innate immunity is that line: fast, generic, and armed from birth.\r\n\r\nReading signatures. Innate defenses do not name individual microbes. They read pathogen-associated molecular patterns (PAMPs): molecular structures so essential to microbial life that the microbe cannot change them — lipopolysaccharide built into the outer membrane of Gram-negative bacteria, or flagellin, the protein of its propeller. Pattern recognition receptors such as the Toll-like receptors are hardwired to these signatures and need no prior exposure. Inside the cell, some detections assemble an inflammasome, a molecular machine that ignites the inflammatory alarm from the cytosol.\r\n\r\nThe cascade in the blood. Complement is a standing pool of plasma proteins that amplifies any detection into three consequences. Its alternative pathway never idles: C3 hydrolyzes spontaneously, and the resulting C3b survives only where it lands on a microbial surface that lacks human complement regulators. C3b coats the microbe — opsonization, an eat-me sign that phagocyte receptors can read. C5a summons phagocytes from a distance. And in susceptible bacteria the membrane attack complex assembles into a pore and lyses the cell.\r\n\r\nCells that eat. Neutrophils are short-lived first responders that pour out of the blood within hours; macrophages are long-lived residents already stationed in the tissue. Both swallow a microbe into an internal vesicle that matures into a phagolysosome — part acid vat, part enzyme digestion chamber — and many add a respiratory burst, flooding the compartment with reactive oxygen. When the fight is heavy, dead neutrophils and debris pool as pus.\r\n\r\nMaking the site loud. Inflammation broadcasts the infection to the rest of the body. Histamine and prostaglandins dilate local vessels (vasodilation) and open gaps in their walls, producing warmth, redness, and swelling. Cytokines such as TNF and IL-1 are the immune system's general alarm signals; chemokines are the subset that lays a directional trail. Opened vessels plus that trail make recruitment: phagocytes squeeze out of the blood and crawl up the gradient to the source.\r\n\r\nThe antiviral front. Viruses hide inside cells, beyond the reach of eaters and pores. Cells that detect viral nucleic acid respond by secreting type I interferon, which tells neighboring cells to switch on antiviral genes — the antiviral state — so an uninfected cell becomes a hostile host before the virus arrives. Interferon also primes natural killer cells, lymphocytes that enforce missing-self recognition: viral takeover often strips MHC class I molecules from the cell surface, and an NK cell treats that disappearance as a kill order.\r\n\r\nEvery mechanism here is generic — tuned to categories of threat, never to one specific enemy. Specificity is the next system's job."
    },
    "links": [
      {
        "href": "wiki:Innate immune system"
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
      "puzzleId": "innate-threat-recognition",
      "puzzleRevision": "fnv1a32:61e0df9d",
      "board": {
        "width": 1110,
        "height": 720
      },
      "nodes": {
        "term:Toll-like receptor": {
          "x": 468.62,
          "y": 384.2,
          "pinned": false
        },
        "term:lipopolysaccharide": {
          "x": 586.55,
          "y": 274.01,
          "pinned": false
        },
        "term:pathogen-associated molecular pattern": {
          "x": 248.25,
          "y": 364.64,
          "pinned": false
        },
        "term:pattern recognition receptor": {
          "x": 401.98,
          "y": 565.24,
          "pinned": false
        },
        "term:flagellin": {
          "x": 602.34,
          "y": 406.1,
          "pinned": false
        },
        "term:inflammasome": {
          "x": 227.99,
          "y": 565.96,
          "pinned": false
        },
        "term:C3b": {
          "x": 626.9,
          "y": 495.63,
          "pinned": false
        },
        "term:membrane attack complex": {
          "x": 602.43,
          "y": 623.21,
          "pinned": false
        },
        "term:alternative pathway": {
          "x": 744.15,
          "y": 494.5,
          "pinned": false
        },
        "term:C3 convertase": {
          "x": 830.01,
          "y": 616.02,
          "pinned": false
        },
        "term:C5a": {
          "x": 731.74,
          "y": 611.14,
          "pinned": false
        },
        "term:neutrophil": {
          "x": 691.24,
          "y": 186.9,
          "pinned": false
        },
        "term:macrophage": {
          "x": 591.65,
          "y": 137.9,
          "pinned": false
        },
        "term:phagolysosome": {
          "x": 688.63,
          "y": 66.48,
          "pinned": false
        },
        "term:respiratory burst": {
          "x": 813.67,
          "y": 134.82,
          "pinned": false
        },
        "term:pus": {
          "x": 591.81,
          "y": 48.96,
          "pinned": false
        },
        "term:histamine": {
          "x": 892.67,
          "y": 307.65,
          "pinned": false
        },
        "term:cytokine": {
          "x": 956.12,
          "y": 228.37,
          "pinned": false
        },
        "term:prostaglandin": {
          "x": 1007.79,
          "y": 330.16,
          "pinned": false
        },
        "term:chemokine": {
          "x": 815.7,
          "y": 378.6,
          "pinned": false
        },
        "term:vasodilation": {
          "x": 921.03,
          "y": 422.56,
          "pinned": false
        },
        "term:type I interferon": {
          "x": 286.54,
          "y": 149.93,
          "pinned": false
        },
        "term:natural killer cell": {
          "x": 429.72,
          "y": 224.32,
          "pinned": false
        },
        "term:antiviral state": {
          "x": 209.32,
          "y": 23,
          "pinned": false
        },
        "term:missing-self recognition": {
          "x": 423.16,
          "y": 37.18,
          "pinned": false
        },
        "term:tickover": {
          "x": 544.51,
          "y": 489.57,
          "pinned": false
        },
        "term:opsonization": {
          "x": 704.13,
          "y": 354.46,
          "pinned": false
        },
        "term:recruitment": {
          "x": 788.73,
          "y": 268.71,
          "pinned": false
        },
        "term:viral nucleic-acid sensing": {
          "x": 103.9,
          "y": 165,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4992.02,
        "score": 4992.017485024839
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T09:52:10.972Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "innate-threat-recognition",
      "puzzleRevision": "fnv1a32:61e0df9d",
      "board": {
        "width": 1110,
        "height": 720
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 555,
          "y": 169,
          "pinned": false
        },
        "cluster:1": {
          "x": 971.39,
          "y": 306.51,
          "pinned": false
        },
        "cluster:2": {
          "x": 812.34,
          "y": 528.99,
          "pinned": false
        },
        "cluster:3": {
          "x": 297.66,
          "y": 528.99,
          "pinned": false
        },
        "cluster:4": {
          "x": 138.61,
          "y": 306.51,
          "pinned": false
        }
      },
      "bridges": {
        "term:tickover": {
          "x": 783.09,
          "y": 285.79,
          "pinned": false
        },
        "term:opsonization": {
          "x": 987.95,
          "y": 457.55,
          "pinned": false
        },
        "term:recruitment": {
          "x": 574.9,
          "y": 577.04,
          "pinned": false
        },
        "term:viral nucleic-acid sensing": {
          "x": 294.76,
          "y": 112.1,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Toll-like receptor",
          "lipopolysaccharide",
          "pathogen-associated molecular pattern",
          "pattern recognition receptor",
          "flagellin",
          "inflammasome"
        ],
        "cluster:1": [
          "C3b",
          "membrane attack complex",
          "alternative pathway",
          "C3 convertase",
          "C5a"
        ],
        "cluster:2": [
          "neutrophil",
          "macrophage",
          "phagolysosome",
          "respiratory burst",
          "pus"
        ],
        "cluster:3": [
          "histamine",
          "cytokine",
          "prostaglandin",
          "chemokine",
          "vasodilation"
        ],
        "cluster:4": [
          "type I interferon",
          "natural killer cell",
          "antiviral state",
          "missing-self recognition"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "inflammasome",
          "lipopolysaccharide",
          "pattern recognition receptor",
          "pathogen-associated molecular pattern",
          "Toll-like receptor",
          "flagellin"
        ],
        "cluster:1": [
          "C5a",
          "C3 convertase",
          "membrane attack complex",
          "alternative pathway",
          "C3b"
        ],
        "cluster:2": [
          "pus",
          "macrophage",
          "respiratory burst",
          "phagolysosome",
          "neutrophil"
        ],
        "cluster:3": [
          "histamine",
          "vasodilation",
          "prostaglandin",
          "chemokine",
          "cytokine"
        ],
        "cluster:4": [
          "type I interferon",
          "missing-self recognition",
          "natural killer cell",
          "antiviral state"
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
        "totalLength": 1143.0135442328854
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-23T09:52:11.000Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "innate-threat-recognition",
      "puzzleRevision": "fnv1a32:61e0df9d",
      "board": {
        "width": 1110,
        "height": 720
      },
      "nodes": {
        "term:Toll-like receptor": {
          "x": 223.33,
          "y": 25.05
        },
        "term:lipopolysaccharide": {
          "x": 388.24,
          "y": 22
        },
        "term:pathogen-associated molecular pattern": {
          "x": 616.06,
          "y": 384.38
        },
        "term:pattern recognition receptor": {
          "x": 585.36,
          "y": 22
        },
        "term:flagellin": {
          "x": 588.55,
          "y": 189.61
        },
        "term:inflammasome": {
          "x": 770.5,
          "y": 22
        },
        "term:C3b": {
          "x": 634.07,
          "y": 558.31
        },
        "term:membrane attack complex": {
          "x": 928.71,
          "y": 543.61
        },
        "term:alternative pathway": {
          "x": 841.49,
          "y": 698
        },
        "term:C3 convertase": {
          "x": 685.52,
          "y": 698
        },
        "term:C5a": {
          "x": 587.38,
          "y": 698
        },
        "term:neutrophil": {
          "x": 226.19,
          "y": 487.58
        },
        "term:macrophage": {
          "x": 466.86,
          "y": 697.69
        },
        "term:phagolysosome": {
          "x": 342.25,
          "y": 698
        },
        "term:respiratory burst": {
          "x": 214.84,
          "y": 626.69
        },
        "term:pus": {
          "x": 146.4,
          "y": 534.29
        },
        "term:histamine": {
          "x": 61.96,
          "y": 350.08
        },
        "term:cytokine": {
          "x": 113.82,
          "y": 258.42
        },
        "term:prostaglandin": {
          "x": 110.16,
          "y": 140.45
        },
        "term:chemokine": {
          "x": 127.93,
          "y": 436.41
        },
        "term:vasodilation": {
          "x": 237.03,
          "y": 170.87
        },
        "term:type I interferon": {
          "x": 835,
          "y": 343.88
        },
        "term:natural killer cell": {
          "x": 909.84,
          "y": 60.43
        },
        "term:antiviral state": {
          "x": 1042.75,
          "y": 142.45
        },
        "term:missing-self recognition": {
          "x": 1014.4,
          "y": 364.74
        },
        "term:tickover": {
          "x": 505.95,
          "y": 539.86
        },
        "term:opsonization": {
          "x": 570.54,
          "y": 632.8
        },
        "term:recruitment": {
          "x": 396.67,
          "y": 393.86
        },
        "term:viral nucleic-acid sensing": {
          "x": 748.12,
          "y": 172.81
        },
        "cluster:0": {
          "x": 416.35,
          "y": 213.92
        },
        "cluster:1": {
          "x": 749.14,
          "y": 564.45
        },
        "cluster:2": {
          "x": 363.52,
          "y": 542.72
        },
        "cluster:3": {
          "x": 238.13,
          "y": 335.6
        },
        "cluster:4": {
          "x": 923.36,
          "y": 218.68
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-23T09:52:11.028Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-10-23T09:59:30.755Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
