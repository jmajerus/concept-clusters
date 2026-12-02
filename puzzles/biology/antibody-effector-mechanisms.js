// Generated from content/puzzles/antibody-effector-mechanisms.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "antibody-effector-mechanisms",
  "title": "The Recruiting End — What Antibodies Do Once They Bind",
  "category": "biology",
  "subcategories": {
    "biology": "immunology"
  },
  "info": {
    "text": "An antibody's binding site only finds the target; the constant region does the work. This board teaches what bound antibodies deploy: outright blockade of toxins and docking sites, opsonizing coats for phagocytes, the classical complement cascade, NK-guided execution, mucosal IgA transport, placental delivery, and mast-cell priming — plus the Fc-receptor logic that turns all of them on.",
    "links": [
      {
        "href": "wiki:Antibody"
      }
    ],
    "citations": [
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
      "id": "cluster-neutralization",
      "name": "The blind grip",
      "color": "teal",
      "fact": "The one job the binding site can do entirely alone: block a toxin's active surface or a pathogen's docking site by physical obstruction, before any other cell needs to be involved.",
      "terms": [
        "neutralizing antibody",
        "antitoxin"
      ],
      "seeds": [
        "neutralizing antibody"
      ],
      "termInfo": {
        "antitoxin": {
          "text": "An antibody directed at a specific toxin — diphtheria and tetanus antitoxins were the founding medicines of immunology — neutralizing the poison before it reaches its target.",
          "links": [
            {
              "href": "wiki:Antitoxin"
            }
          ]
        },
        "neutralizing antibody": {
          "text": "An antibody whose binding alone disarms a threat: it blocks the docking site a virus uses to enter cells or the active surface of a toxin, so the invader is still seen but can no longer do its job. Neutralized pathogens are then filtered by the spleen or cleared in urine and feces.",
          "links": [
            {
              "href": "wiki:Neutralizing antibody"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Neutralizing antibody"
          }
        ]
      }
    },
    {
      "id": "cluster-opsonization",
      "name": "The eat-me coat",
      "color": "blue",
      "fact": "An antibody coat turns a microbe into marked prey: phagocytes engulf tagged targets far faster, and the IgA-specific receptor lets them grip the antibody class that guards the body's frontiers.",
      "terms": [
        "opsonization",
        "Fc alpha receptor"
      ],
      "seeds": [
        "opsonization"
      ],
      "termInfo": {
        "Fc alpha receptor": {
          "text": "FcαRI (CD89), the receptor for IgA's constant region on neutrophils, monocytes, and macrophages: it lets the phagocytes grip IgA-coated microbes, extending opsonization to the antibody class of the mucosal frontier.",
          "links": [
            {
              "href": "wiki:Fc receptor"
            }
          ]
        },
        "opsonization": {
          "text": "Phagocytic enhancement by antibodies: an antibody coat marks a microbe so macrophages and neutrophils engulf it far faster — the antibody's version of the eat-me sign complement's C3b also provides.",
          "links": [
            {
              "href": "wiki:Opsonin"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Opsonin"
          }
        ]
      }
    },
    {
      "id": "cluster-complement-fixation",
      "name": "The cascade starter",
      "color": "amber",
      "fact": "Bound antibody opens the classical route into complement: C1q reads IgM pentamers and IgG coats as docking sites, launching the same amplification loop the innate cascade runs.",
      "terms": [
        "complement fixation",
        "classical pathway",
        "C1q",
        "IgM"
      ],
      "seeds": [
        "complement fixation",
        "IgM"
      ],
      "termInfo": {
        "C1q": {
          "text": "The recognition subunit of the C1 complex: a bouquet-shaped protein that binds antibody constant regions clustered on a target surface — the molecular trigger that decides when the classical pathway fires.",
          "links": [
            {
              "href": "wiki:Complement component 1q"
            }
          ]
        },
        "IgM": {
          "text": "The first antibody class a plasma cell secretes, assembled as a pentamer joined by a J chain: ten binding sites make it an avid binder and an excellent complement fixer, though it grips less stably than the IgG that follows.",
          "links": [
            {
              "href": "wiki:Immunoglobulin M"
            }
          ]
        },
        "classical pathway": {
          "text": "The antibody-initiated route into the cascade, as distinct from the antibody-free alternative pathway the innate system runs; both converge on the same C3 amplification loop.",
          "links": [
            {
              "href": "wiki:Classical complement pathway"
            }
          ]
        },
        "complement fixation": {
          "text": "The antibody-triggered opening of complement: IgM and IgG bound to an antigen provide the docking sites that recruit sequential complement proteins, boosting opsonization and clearance — and, on susceptible surfaces, building membrane attack complexes.",
          "links": [
            {
              "href": "wiki:Complement system"
            }
          ]
        }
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
      "id": "cluster-adcc",
      "name": "The guided kill",
      "color": "magenta",
      "fact": "Cells too big to eat get executed instead: natural killer cells grip IgG coats on infected cells and deliver the perforin payload — and IgE-coated parasites too large for phagocytosis meet eosinophil attack the same way.",
      "terms": [
        "antibody-dependent cellular cytotoxicity",
        "natural killer cell",
        "perforin"
      ],
      "seeds": [
        "antibody-dependent cellular cytotoxicity",
        "natural killer cell"
      ],
      "termInfo": {
        "antibody-dependent cellular cytotoxicity": {
          "text": "ADCC: an effector cell kills a target whose surface antigens are already coated by antibody — killing that requires the cell and is independent of complement lysis. IgG-coated infected cells meet NK cells; IgE-coated parasites too large to eat meet eosinophils.",
          "links": [
            {
              "href": "wiki:Antibody-dependent cellular cytotoxicity"
            }
          ]
        },
        "natural killer cell": {
          "text": "The innate lymphocyte that executes ADCC's classic form: its CD16 receptor (FcγRIII) grips the IgG coat on a compromised cell and triggers the kill. Here it acts as the antibody's hired marksman; on the innate board it patrols by missing-self recognition.",
          "links": [
            {
              "href": "wiki:Natural killer cell"
            }
          ]
        },
        "perforin": {
          "text": "The pore-forming protein NK cells release once CD16 engages an antibody coat; granzymes delivered through the perforin pores finish the infected cell — the same payload cytotoxic T cells carry.",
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
            "href": "wiki:Antibody-dependent cellular cytotoxicity"
          }
        ]
      }
    },
    {
      "id": "cluster-mucosal-iga",
      "name": "The frontier courier",
      "color": "olive",
      "fact": "The body's busiest frontier is defended without a battle: dimeric IgA made behind the epithelium is carried through the cell to the lumen, armored against digestive enzymes, where it blocks pathogen adhesion by pure exclusion.",
      "terms": [
        "secretory IgA",
        "transcytosis",
        "polymeric Ig receptor",
        "immune exclusion"
      ],
      "seeds": [
        "secretory IgA",
        "transcytosis"
      ],
      "termInfo": {
        "immune exclusion": {
          "text": "IgA's non-inflammatory defense: cross-linking pathogens and toxins in the mucus, blocking epithelial adhesion, and sweeping them out peristaltically — neutralization before contact, with complement left unused.",
          "links": [
            {
              "href": "wiki:Immunoglobulin A"
            }
          ]
        },
        "polymeric Ig receptor": {
          "text": "The epithelial transporter that makes the IgA journey possible; cleaved at the lumenal surface, its remaining stub becomes the secretory component that shields the antibody from digestion.",
          "links": [
            {
              "href": "wiki:Polymeric immunoglobulin receptor"
            }
          ]
        },
        "secretory IgA": {
          "text": "The dimeric, secretory-component-bearing form of IgA that dominates tears, saliva, and gut secretions — the body produces several grams a day, more than all other antibody classes combined, and it survives enzymes that would destroy bare immunoglobulin.",
          "links": [
            {
              "href": "wiki:Immunoglobulin A"
            }
          ]
        },
        "transcytosis": {
          "text": "The journey across the epithelial cell: dimeric IgA made in the tissue beneath binds its receptor on the cell's underside, rides vesicles through the cell, and is released into the lumen on the other side.",
          "links": [
            {
              "href": "wiki:Transcytosis"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Immunoglobulin A"
          }
        ]
      }
    },
    {
      "id": "cluster-logistics",
      "name": "The logistics desk",
      "color": "brown",
      "fact": "The constant region decides where antibodies go and what they prime: one receptor ferries IgG across the placenta and protects it from degradation, transferred antibodies arm a recipient before its own response begins, and another receptor holds IgE loaded on mast cells, ready to fire on first contact.",
      "terms": [
        "passive immunity",
        "neonatal Fc receptor",
        "Fc epsilon RI"
      ],
      "seeds": [
        "passive immunity",
        "neonatal Fc receptor"
      ],
      "termInfo": {
        "Fc epsilon RI": {
          "text": "The high-affinity IgE receptor on mast cells, basophils, and eosinophils: it holds IgE loaded on the cell surface so that even a first exposure to the antigen cross-links the coat and fires degranulation — the standing powder keg of allergy and anti-parasite defense.",
          "links": [
            {
              "href": "wiki:FCER1"
            }
          ]
        },
        "neonatal Fc receptor": {
          "text": "FcRn, a receptor structurally reminiscent of MHC class I: it carries IgG across the placenta to the fetus and, by recycling IgG away from degradation in acidic endosomes, keeps it the longest-lived antibody in serum.",
          "links": [
            {
              "href": "wiki:Neonatal fragment crystallizable receptor"
            }
          ]
        },
        "passive immunity": {
          "text": "Ready-made antibodies transferred between individuals — across the placenta, in milk, or by injection — that arm a recipient before its own adaptive system has learned anything; protection without training.",
          "links": [
            {
              "href": "wiki:Passive immunity"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Fc receptor"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-fc-receptor",
      "term": "Fc receptor",
      "clusters": [
        1,
        3,
        5
      ],
      "fact": "The constant region is a recruiting end, and cellular Fc receptors are its readers: phagocyte receptors grip antibody-coated microbes for opsonization, NK CD16 grips IgG coats for the guided kill, and mast-cell Fc epsilon RI holds IgE loaded for cross-linking — one receptor logic, three different weapons.",
      "info": {
        "links": [
          {
            "href": "wiki:Fc receptor"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "opsonization",
        "natural killer cell",
        "Fc epsilon RI"
      ]
    },
    {
      "id": "bridge-outside-inside",
      "term": "outside and inside",
      "clusters": [
        0,
        3
      ],
      "fact": "Neutralization and the guided kill are defense at two depths: the neutralizing antibody blocks docking sites and toxin activity before entry, while antibody-dependent cytotoxicity executes cells the invader has already taken over.",
      "info": {
        "links": [
          {
            "href": "wiki:Neutralizing antibody"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "neutralizing antibody",
        "antibody-dependent cellular cytotoxicity"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "bridge-two-eat-me-signs",
      "term": "two eat-me signs",
      "clusters": [
        1,
        2
      ],
      "fact": "Once the classical pathway runs, deposited C3b joins bound antibody on the microbial surface, so the phagocyte reads two independent opsonins — the antibody tag and the complement tag — each amplifying the other's grip.",
      "info": {
        "links": [
          {
            "href": "wiki:Opsonin"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "opsonization",
        "classical pathway"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "bridge-two-executioners",
      "term": "two executioners",
      "clusters": [
        2,
        3
      ],
      "fact": "Antibody bound to a target summons two different killing systems: the classical cascade builds membrane attack complexes to lyse the cell from outside, while antibody-dependent cytotoxicity delivers NK perforin and granzymes from a dedicated killer cell — pore versus package.",
      "info": {
        "links": [
          {
            "href": "wiki:Complement membrane attack complex"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "classical pathway",
        "antibody-dependent cellular cytotoxicity"
      ]
    },
    {
      "id": "bridge-frontier-blockade",
      "term": "frontier blockade",
      "clusters": [
        0,
        4
      ],
      "fact": "Secretory IgA is neutralization carried to the mucosal frontier: immune exclusion binds pathogens and toxins in the mucus before they reach epithelial cells — and IgA does it while deliberately avoiding complement and inflammation.",
      "info": {
        "links": [
          {
            "href": "wiki:Immunoglobulin A"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "neutralizing antibody",
        "immune exclusion"
      ]
    },
    {
      "id": "bridge-milk-shield",
      "term": "the milk shield",
      "clusters": [
        4,
        5
      ],
      "fact": "Passive immunity travels by two doors: the neonatal Fc receptor carries IgG across the placenta before birth, and secretory IgA in colostrum and milk coats the infant's mucosal surfaces after it — both hand the newborn a working arsenal before its own B cells have learned anything.",
      "info": {
        "links": [
          {
            "href": "wiki:Passive immunity"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "secretory IgA",
        "neonatal Fc receptor"
      ]
    }
  ],
  "lenses": [
    {
      "id": "lens-binding-only-jobs",
      "prompt": "Which terms name jobs an antibody can do by binding alone, without recruiting any other cell?",
      "explanation": "Neutralization and antitoxins work by binding alone — blocking docking sites and toxin surfaces with no other cell recruited. Opsonization needs phagocytes, immune exclusion enlists mucus and peristaltic clearance, and every Fc-mediated job needs a receptor-bearing partner.",
      "label": "Arms only",
      "targets": [
        "neutralizing antibody",
        "antitoxin"
      ],
      "reasons": {
        "antitoxin": "Antibody that neutralizes a toxin directly — the founding example of binding-only medicine.",
        "neutralizing antibody": "Blocks docking sites and toxin activity by physical obstruction."
      }
    },
    {
      "id": "lens-two-executioners",
      "prompt": "Antibody bound to a target cell can summon two killing systems. Which terms name those systems?",
      "explanation": "Antibody on a target cell summons two different killing systems: the classical complement cascade builds membrane attack pores from outside, while ADCC delivers NK perforin and granzymes from a dedicated killer cell. Perforin is the payload, not the system; complement fixation is the trigger, not the killer.",
      "label": "Pore versus package",
      "targets": [
        "classical pathway",
        "antibody-dependent cellular cytotoxicity"
      ],
      "reasons": {
        "antibody-dependent cellular cytotoxicity": "The NK cell delivery of perforin and granzymes.",
        "classical pathway": "The antibody-initiated complement cascade that lyses from outside."
      }
    },
    {
      "id": "lens-transport-jobs",
      "prompt": "Which terms name machinery or steps of antibody transport rather than fights?",
      "explanation": "Three terms here are about moving antibodies rather than fighting with them: transcytosis carries IgA across the epithelium via the polymeric Ig receptor, and the neonatal Fc receptor ferries IgG across the placenta. Secretory IgA is the cargo, and passive immunity is the outcome of the delivery.",
      "label": "The delivery routes",
      "targets": [
        "transcytosis",
        "polymeric Ig receptor",
        "neonatal Fc receptor"
      ],
      "reasons": {
        "neonatal Fc receptor": "The placental ferry and the reason IgG lives so long in serum.",
        "polymeric Ig receptor": "The epithelial transporter whose stub becomes the secretory component.",
        "transcytosis": "The through-the-cell journey dimeric IgA rides to the lumen."
      }
    },
    {
      "id": "lens-first-responder",
      "prompt": "Which term names the antibody class that arrives first and opens the complement route in pentamer form?",
      "explanation": "IgM is the first class a plasma cell secretes, and its J-chain-joined pentamer carries ten binding sites — avid enough to be an excellent complement fixer. C1q is the reader that responds to it; complement fixation is the event it starts; classical pathway is the route.",
      "label": "First on the scene",
      "targets": [
        "IgM"
      ],
      "reasons": {
        "IgM": "The pentameric first antibody, ten binding sites, prime complement fixer."
      }
    },
    {
      "id": "lens-armed-sentries",
      "prompt": "Which receptor lets a defender stand armed and ready to fire before any antigen arrives?",
      "explanation": "Fc epsilon RI holds IgE loaded on mast cells before any antigen arrives, so a first exposure can cross-link the coat and fire instantly. The neonatal Fc receptor and polymeric Ig receptor are transporters; CD16's arming of NK cells is named in the ADCC notes rather than as a term.",
      "label": "The loaded sentry",
      "targets": [
        "Fc epsilon RI"
      ],
      "reasons": {
        "Fc epsilon RI": "The high-affinity IgE holder on mast cells and basophils — the standing powder keg."
      }
    },
    {
      "id": "lens-doubled-grip",
      "prompt": "Which named connection, and which process, describe the phagocyte's enhanced meal when antibody and complement have both marked a microbe?",
      "explanation": "Once the classical pathway runs, C3b joins bound antibody on the microbe, and two eat-me signs is the connection naming the phagocyte's doubled grip; opsonization is the meal itself. The neutralizing antibody blocks before any tagging matters, and perforin belongs to the cell-delivered kill.",
      "label": "The doubled grip",
      "targets": [
        "two eat-me signs",
        "opsonization"
      ],
      "reasons": {
        "opsonization": "The antibody coat that marks the microbe for engulfment.",
        "two eat-me signs": "The connection naming antibody and C3b as independent tags on the same prey."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "antibody-diversity-and-selection",
        "reason": "The manufacture this board deploys: how the binding sites were built and sharpened, and how class switching chose each constant region, before any of these effector jobs could run."
      },
      {
        "id": "innate-threat-recognition",
        "reason": "The complement cascade's antibody-free half: that board runs the alternative pathway and its C3b opsonization; this board opens the same cascade through the classical, antibody-initiated front door."
      },
      {
        "id": "helper-t-cell-programs",
        "reason": "The coordination upstream: which helper program ran decides which isotype deploys here and where in the body it goes to work."
      },
      {
        "id": "hypersensitivity-reactions",
        "reason": "These same mechanisms as disease: Type II is opsonization and complement fixation aimed at the body's own cells, and Type I is the mast-cell arming this board teaches firing at pollen."
      },
      {
        "id": "t-cell-scrutiny-and-restraint",
        "reason": "The cell-guided counterpart to the guided kill: cytotoxic T cells deliver this board's perforin payload by inspection rather than by antibody address."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The Recruiting End",
    "summary": "What bound antibodies deploy: neutralization, opsonization, the classical complement cascade, NK-guided ADCC, mucosal IgA transport, placental delivery, and mast-cell priming — the constant region as the recruiting end of the two-ended molecule.",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "Find, then finish. An antibody is a two-ended molecule. The variable ends grip one shape; the constant stem recruits whoever finishes the job. The arsenal board taught how the binding sites are built and sharpened; this board is about the stem — what happens once the grip closes. A microbe is now marked. What can the marking do?\r\n\r\nThe blind grip. One job needs no help at all: neutralization. An antibody that binds a virus's docking site or a toxin's active surface disables it by pure obstruction — the invader is still visible, but it can no longer enter a cell or poison one. Neutralized threats are filtered by the spleen or cleared in urine and feces. Antibodies aimed at toxins specifically — the diphtheria and tetanus antitoxins — were the founding medicines of immunology.\r\n\r\nThe tagged meal. Coat a microbe in antibody and phagocytes eat it far faster: phagocytic enhancement is called opsonization. Cellular Fc receptors — proteins that read antibody constant regions — are what make the coat readable, and they exist for every class: Fc gamma receptors on macrophages and neutrophils for IgG, Fc alpha receptor (FcαRI, CD89) for the IgA of the mucosal frontier. Once complement has been engaged, deposited C3b joins the antibody as a second, independent eat-me sign, and the phagocyte reads both.\r\n\r\nOpening the cascade. Bound antibody can also detonate the complement cascade through its front door: complement fixation. IgM — the first antibody a plasma cell secretes, a J-chain-joined pentamer with ten binding sites — and IgG supply the docking sites that C1q, the bouquet-shaped trigger of the C1 complex, reads to launch the classical pathway. From there the cascade runs the same amplification loop the innate system uses, ending in opsonizing C3b and, on susceptible bacteria, membrane attack complexes.\r\n\r\nThe guided kill. Some targets are cells — virus-harboring, parasite-covered — too big for any phagocyte. Antibody marks them for execution instead: antibody-dependent cellular cytotoxicity. Natural killer cells carry CD16, an Fc gamma receptor that grips an IgG coat and triggers the kill; the NK cell then releases perforin, which pores the target membrane, and granzymes, which finish the cell — the same payload cytotoxic T cells deliver. IgE-coated parasites too large to swallow meet eosinophil attack the same way. Pore from outside (complement) or package from a hired killer (NK): the two executioners take different doors. The principle is now medicine — therapeutic antibodies such as rituximab and trastuzumab work substantially through ADCC.\r\n\r\nThe frontier courier. The body's largest antibody operation is not a fight but a delivery service. Behind every mucosal surface, plasma cells secrete dimeric IgA; the polymeric Ig receptor carries it by transcytosis through the epithelial cell to the lumen, where a cleaved stub of the receptor — the secretory component — shields it from digestive enzymes. The result, secretory IgA, is produced in grams per day, more than all other antibody classes combined. Its method is immune exclusion: cross-link pathogens and toxins in the mucus, block adhesion, sweep them out — neutralization before contact, with complement deliberately left unused and no inflammation lit.\r\n\r\nThe logistics desk. The constant region also decides where antibodies travel. The neonatal Fc receptor ferries IgG across the placenta and, by recycling it away from degradation, keeps IgG the longest-lived antibody in serum. Antibody handed over ready-made — across the placenta, in colostrum and milk, or by injection — is passive immunity: a working arsenal transferred before the recipient's own B cells have learned anything. And one receptor arms a trap: Fc epsilon RI holds IgE loaded on mast cells, so the first contact with its antigen can fire degranulation instantly — the mechanism that defends against parasites and misfires as allergy.\r\n\r\nSo the isotype a B cell switched to is not a label; it is a deployment decision — where the antibody goes and which weapon it recruits when the grip closes."
    },
    "links": [
      {
        "href": "wiki:Antibody"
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
      "puzzleId": "antibody-effector-mechanisms",
      "puzzleRevision": "fnv1a32:2dd06e75",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:neutralizing antibody": {
          "x": 573.32,
          "y": 496.08,
          "pinned": false
        },
        "term:antitoxin": {
          "x": 432.08,
          "y": 477.27,
          "pinned": false
        },
        "term:opsonization": {
          "x": 323.5,
          "y": 286.48,
          "pinned": false
        },
        "term:Fc alpha receptor": {
          "x": 215.31,
          "y": 374.3,
          "pinned": false
        },
        "term:complement fixation": {
          "x": 485.07,
          "y": 46.88,
          "pinned": false
        },
        "term:classical pathway": {
          "x": 308.6,
          "y": 114.76,
          "pinned": false
        },
        "term:C1q": {
          "x": 370.34,
          "y": 23,
          "pinned": false
        },
        "term:IgM": {
          "x": 600.85,
          "y": 28.04,
          "pinned": false
        },
        "term:antibody-dependent cellular cytotoxicity": {
          "x": 660.48,
          "y": 201.53,
          "pinned": false
        },
        "term:natural killer cell": {
          "x": 479.47,
          "y": 349.57,
          "pinned": false
        },
        "term:perforin": {
          "x": 859.59,
          "y": 195.87,
          "pinned": false
        },
        "term:secretory IgA": {
          "x": 905.02,
          "y": 641.54,
          "pinned": false
        },
        "term:transcytosis": {
          "x": 1024.34,
          "y": 684.28,
          "pinned": false
        },
        "term:polymeric Ig receptor": {
          "x": 1017.28,
          "y": 532.5,
          "pinned": false
        },
        "term:immune exclusion": {
          "x": 854.04,
          "y": 511.87,
          "pinned": false
        },
        "term:passive immunity": {
          "x": 487.14,
          "y": 636.24,
          "pinned": false
        },
        "term:neonatal Fc receptor": {
          "x": 626.85,
          "y": 717,
          "pinned": false
        },
        "term:Fc epsilon RI": {
          "x": 363.34,
          "y": 572.3,
          "pinned": false
        },
        "term:Fc receptor": {
          "x": 348.06,
          "y": 404.73,
          "pinned": false
        },
        "term:outside and inside": {
          "x": 727.41,
          "y": 422.29,
          "pinned": false
        },
        "term:two eat-me signs": {
          "x": 201.91,
          "y": 222.95,
          "pinned": false
        },
        "term:two executioners": {
          "x": 436.12,
          "y": 197.38,
          "pinned": false
        },
        "term:frontier blockade": {
          "x": 718.35,
          "y": 580.28,
          "pinned": false
        },
        "term:the milk shield": {
          "x": 788.25,
          "y": 711.64,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4616.88,
        "score": 4616.878145540989
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-11-28T19:28:51.068Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "antibody-effector-mechanisms",
      "puzzleRevision": "fnv1a32:2dd06e75",
      "board": {
        "width": 1200,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 1038.63,
          "y": 234.96,
          "pinned": true
        },
        "cluster:1": {
          "x": 427.15,
          "y": 481.52,
          "pinned": true
        },
        "cluster:2": {
          "x": 139.79,
          "y": 613.81,
          "pinned": true
        },
        "cluster:3": {
          "x": 760.48,
          "y": 557.36,
          "pinned": true
        },
        "cluster:4": {
          "x": 471.53,
          "y": 136.83,
          "pinned": true
        },
        "cluster:5": {
          "x": 147.14,
          "y": 288.95,
          "pinned": true
        }
      },
      "bridges": {
        "term:Fc receptor": {
          "x": 565.37,
          "y": 324.19,
          "pinned": true
        },
        "term:outside and inside": {
          "x": 1035.62,
          "y": 416.49,
          "pinned": true
        },
        "term:two eat-me signs": {
          "x": 401.84,
          "y": 643.75,
          "pinned": true
        },
        "term:two executioners": {
          "x": 401.37,
          "y": 730.41,
          "pinned": true
        },
        "term:frontier blockade": {
          "x": 765.04,
          "y": 116.93,
          "pinned": true
        },
        "term:the milk shield": {
          "x": 242.83,
          "y": 94.56,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "neutralizing antibody",
          "antitoxin"
        ],
        "cluster:1": [
          "opsonization",
          "Fc alpha receptor"
        ],
        "cluster:2": [
          "complement fixation",
          "classical pathway",
          "C1q",
          "IgM"
        ],
        "cluster:3": [
          "antibody-dependent cellular cytotoxicity",
          "natural killer cell",
          "perforin"
        ],
        "cluster:4": [
          "secretory IgA",
          "transcytosis",
          "polymeric Ig receptor",
          "immune exclusion"
        ],
        "cluster:5": [
          "passive immunity",
          "neonatal Fc receptor",
          "Fc epsilon RI"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "antitoxin",
          "neutralizing antibody"
        ],
        "cluster:1": [
          "Fc alpha receptor",
          "opsonization"
        ],
        "cluster:2": [
          "C1q",
          "classical pathway",
          "complement fixation",
          "IgM"
        ],
        "cluster:3": [
          "natural killer cell",
          "antibody-dependent cellular cytotoxicity",
          "perforin"
        ],
        "cluster:4": [
          "secretory IgA",
          "immune exclusion",
          "polymeric Ig receptor",
          "transcytosis"
        ],
        "cluster:5": [
          "passive immunity",
          "neonatal Fc receptor",
          "Fc epsilon RI"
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
        "totalLength": 2773.9241733288377
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-12-02T06:42:05.188Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "antibody-effector-mechanisms",
      "puzzleRevision": "fnv1a32:2dd06e75",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:neutralizing antibody": {
          "x": 612.52,
          "y": 173.43
        },
        "term:antitoxin": {
          "x": 826.79,
          "y": 39.88
        },
        "term:opsonization": {
          "x": 551.98,
          "y": 584.28
        },
        "term:Fc alpha receptor": {
          "x": 551.97,
          "y": 705.09
        },
        "term:complement fixation": {
          "x": 992.62,
          "y": 468.56
        },
        "term:classical pathway": {
          "x": 761.21,
          "y": 491.18
        },
        "term:C1q": {
          "x": 1040.94,
          "y": 609.08
        },
        "term:IgM": {
          "x": 940.02,
          "y": 698.25
        },
        "term:antibody-dependent cellular cytotoxicity": {
          "x": 983.85,
          "y": 155.79
        },
        "term:natural killer cell": {
          "x": 642.23,
          "y": 288.98
        },
        "term:perforin": {
          "x": 771.81,
          "y": 334.54
        },
        "term:secretory IgA": {
          "x": 335.96,
          "y": 302.79
        },
        "term:transcytosis": {
          "x": 136.88,
          "y": 153.67
        },
        "term:polymeric Ig receptor": {
          "x": 274.71,
          "y": 72.34
        },
        "term:immune exclusion": {
          "x": 401.02,
          "y": 156.66
        },
        "term:passive immunity": {
          "x": 195.43,
          "y": 588.29
        },
        "term:neonatal Fc receptor": {
          "x": 238.18,
          "y": 471.22
        },
        "term:Fc epsilon RI": {
          "x": 424.3,
          "y": 464.87
        },
        "term:Fc receptor": {
          "x": 595.26,
          "y": 427.94
        },
        "term:outside and inside": {
          "x": 777.03,
          "y": 94.21
        },
        "term:two eat-me signs": {
          "x": 746.51,
          "y": 663.59
        },
        "term:two executioners": {
          "x": 1000.93,
          "y": 306.78
        },
        "term:frontier blockade": {
          "x": 489.7,
          "y": 53.58
        },
        "term:the milk shield": {
          "x": 158.85,
          "y": 381.83
        },
        "cluster:0": {
          "x": 659.39,
          "y": 45.83
        },
        "cluster:1": {
          "x": 398.97,
          "y": 670.13
        },
        "cluster:2": {
          "x": 897.42,
          "y": 570.91
        },
        "cluster:3": {
          "x": 845.72,
          "y": 243.69
        },
        "cluster:4": {
          "x": 260.19,
          "y": 221.16
        },
        "cluster:5": {
          "x": 353.08,
          "y": 567.32
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-11-28T19:28:42.684Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-12-02T06:37:32.423Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
