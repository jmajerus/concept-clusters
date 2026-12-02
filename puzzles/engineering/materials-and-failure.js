// Generated from content/puzzles/materials-and-failure.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "materials-and-failure",
  "title": "Materials and Failure — What Things Are Made Of and Why They Break",
  "category": "engineering",
  "subcategories": {
    "engineering": "materials-engineering"
  },
  "info": {
    "text": "Every part is a bet placed in four moves: choose a material family, let processing write its interior structure, read the property dials that structure produces, and know which failure mode will eventually call the bet.",
    "links": [
      {
        "href": "wiki:Materials science"
      },
      {
        "href": "wiki:Fracture"
      }
    ]
  },
  "clusters": [
    {
      "id": "materials-classes",
      "name": "The material families",
      "color": "teal",
      "fact": "Engineers choose among four structural families, and the choice is the first mechanical decision: each class bonds atoms together in its own way and inherits a personality — metals give, ceramics resist, polymers stretch, composites combine.",
      "terms": [
        "metals",
        "ceramics",
        "polymers",
        "composites"
      ],
      "seeds": [
        "metals",
        "ceramics"
      ],
      "termInfo": {
        "ceramics": "Compounds of metals with nonmetals, ionically or covalently bonded — extremely hard, stiff, and heat-resistant, but brittle: they fracture rather than bend.",
        "composites": "Two or more phases combined on purpose — strong fibers held in a weaker matrix — to get properties neither phase has alone, as in carbon-fiber or glass-reinforced plastic.",
        "metals": "Materials with metallic bonding and free electrons — strong, stiff, and ductile, able to bend and conduct; the backbone of structural engineering, from steel to titanium alloys.",
        "polymers": "Long molecular chains (plastics and rubbers) — light, cheap, and easy to shape, but low-strength with pronounced creep and temperature sensitivity."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Materials science"
          }
        ]
      }
    },
    {
      "id": "structure-processing",
      "name": "Inside the solid",
      "color": "blue",
      "fact": "A solid's interior is a landscape of grains, boundaries, and line defects, and processing — above all heat treatment — is the lever that rewrites that landscape without changing what the material is made of.",
      "terms": [
        "microstructure",
        "heat treatment",
        "grain boundary",
        "dislocation"
      ],
      "seeds": [
        "microstructure",
        "heat treatment"
      ],
      "termInfo": {
        "dislocation": "A line defect that lets crystal layers slip a row of bonds at a time — the carrier of plastic deformation, and the reason metals can bend instead of shatter.",
        "grain boundary": "The junction where two differently-oriented crystals meet; it blocks dislocation motion (smaller grains mean stronger metal) and can be the route a crack prefers.",
        "heat treatment": "Controlled heating and cooling that rewrites a material's interior — annealing to soften, quenching to harden, tempering to toughen — without changing its composition.",
        "microstructure": "The fine internal architecture a microscope reveals — grains, boundaries, phases, defects — which processing can rewrite and which sets the material's actual behavior."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Microstructure"
          }
        ]
      }
    },
    {
      "id": "property-menu",
      "name": "The property dials",
      "color": "amber",
      "fact": "Whatever the material, a designer reads the same five dials: how far it deflects under load, how much stress it takes before permanent change, how much it can bend before breaking, how hard it is to scratch or dent, and how much energy it drinks on the way to fracture.",
      "terms": [
        "stiffness",
        "yield strength",
        "ductility",
        "hardness",
        "toughness"
      ],
      "seeds": [
        "stiffness",
        "ductility"
      ],
      "termInfo": {
        "ductility": "How much a material can stretch and deform plastically before fracture — the property that lets a part warn you by bending first.",
        "hardness": "Resistance to permanent surface indentation and scratching — closely related to strength and often the property that decides wear life.",
        "stiffness": "How much a material deflects under a given load — its resistance to elastic bending or stretching, measured by the elastic modulus.",
        "toughness": "The energy a material absorbs before fracture — the marriage of strength and ductility that describes how much punishment it survives on the way down.",
        "yield strength": "The stress at which elastic gives way to permanent plastic deformation — the practical design ceiling for ductile metals."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Strength of materials"
          }
        ]
      }
    },
    {
      "id": "failure-modes",
      "name": "How parts die",
      "color": "magenta",
      "fact": "Parts die in a few ways: suddenly with warning (ductile fracture), suddenly without any (brittle fracture), slowly under repeated loads (fatigue), or slowly under steady load and heat (creep) — resisted by fracture toughness and often triggered at a stress concentration.",
      "terms": [
        "fatigue",
        "creep",
        "stress concentration",
        "ductile fracture",
        "brittle fracture",
        "fracture toughness"
      ],
      "seeds": [
        "fatigue",
        "brittle fracture"
      ],
      "termInfo": {
        "brittle fracture": "Sudden failure with no warning deformation — the crack spreads in moments, often along cleavage planes, absorbing almost no energy.",
        "creep": "Slow, continuous deformation under a steady load at elevated temperature — the reason turbine blades slowly stretch over years of service.",
        "ductile fracture": "Failure preceded by extensive plastic deformation — the crack grows slowly, absorbing energy, and the part visibly deforms before it separates.",
        "fatigue": "Crack initiation and growth under repeated, cyclic loading at stresses well below the yield strength — damage that accumulates invisibly until sudden final fracture.",
        "fracture toughness": "A material's resistance to crack growth when a flaw already exists — the property that decides whether a small crack stays small or turns catastrophic.",
        "stress concentration": "A hole, notch, sharp corner, or inclusion that crowds stress lines together locally — the favored site where fatigue cracks are born."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Fracture"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bonding-sets-menu",
      "term": "bonding",
      "clusters": [
        0,
        2
      ],
      "fact": "Bonding style gives each class its mechanical personality: the free-electron metallic bond lets layers of atoms slide, so metals bend and dent; tight ionic and covalent bonds lock ceramics into rigid networks that are hard but cannot give; long entangled molecular chains let polymers stretch and creep under load.",
      "info": {
        "text": "The way atoms hold together — metallic, ionic, covalent, or molecular — which is the deep reason each material class behaves the way it does.",
        "links": [
          {
            "href": "wiki:Chemical bond"
          }
        ]
      },
      "relationKind": "foundation",
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "chain",
      "term": "processing → structure → properties",
      "clusters": [
        1,
        2
      ],
      "fact": "The field's core chain: a processing step such as heat treatment rewrites the microstructure — grain size, dislocation tangles, precipitated phases — and the rewritten structure is what moves the measured properties. The same steel can be soft enough to bend or hard enough to hold an edge depending on what its heat treatment did to its interior.",
      "info": {
        "text": "Processing determines structure, structure determines properties, and properties control performance in service.",
        "links": [
          {
            "href": "wiki:Materials science"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "heat treatment",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "design-limit",
      "term": "design limit",
      "clusters": [
        2,
        3
      ],
      "fact": "The property values set where a part sits relative to its limits: a working stress below the yield strength stays elastic, a ductile part warns by bending before it breaks, and toughness is the energy the material can absorb on the way down. Designs are chosen so ordinary service never crosses these lines.",
      "info": {
        "text": "The property value a designer refuses to exceed in service — the boundary between elastic safety and permanent change or fracture.",
        "links": [
          {
            "href": "wiki:Yield (engineering)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "yield strength",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    },
    {
      "id": "crack-path",
      "term": "crack path",
      "clusters": [
        1,
        3
      ],
      "fact": "Cracks start and travel through structure: fatigue cracks nucleate at stress concentrations like inclusions and surface scratches, brittle cracks split along cleavage planes or run along grain boundaries, and the easy glide of dislocations is what ductile fracture spends. Change the microstructure and you change where the failure begins.",
      "info": {
        "text": "The route a crack takes through a material, set by its grains, boundaries, and defects.",
        "links": [
          {
            "href": "wiki:Fracture"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "microstructure",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "failure-character",
      "term": "failure mode",
      "clusters": [
        0,
        3
      ],
      "fact": "Each class fails in character: ceramics and glasses shatter suddenly in brittle fracture with no warning bend, metals typically accumulate fatigue damage under repeated loads and flow in creep at high temperature, and polymers creep at temperatures close to room temperature. Knowing the class largely tells you how the part will die.",
      "info": {
        "text": "The way a part gives out — sudden or gradual, with warning or without — which is characteristic of its material class.",
        "links": [
          {
            "href": "wiki:Fracture"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "bends-first",
      "prompt": "Parts from which two families typically announce that they are about to fail by visibly bending and stretching first?",
      "explanation": "Ceramics and composites fracture with little visible bending; the two families whose parts visibly stretch and yield first are the metals and the polymers.",
      "targets": [
        "metals",
        "polymers"
      ],
      "reasons": {
        "metals": "Metallic bonding lets crystal layers slide, so a ductile metal part deforms visibly before it separates.",
        "polymers": "Long molecular chains stretch and flow, so plastic parts sag and stretch well before breaking."
      }
    },
    {
      "id": "residents",
      "prompt": "Which two residents of the solid's interior are the usual places where deformation and cracks get their start — one the junction grains must cross, one the line defect that lets layers slip?",
      "explanation": "Microstructure is the whole landscape, and heat treatment is the lever that rewrites it — neither is a resident of the landscape itself; the junction where grains meet and the line defect that lets layers slip are.",
      "targets": [
        "grain boundary",
        "dislocation"
      ],
      "reasons": {
        "dislocation": "It is the line defect whose motion is plastic deformation itself — and what ductile fracture spends.",
        "grain boundary": "It is the junction where differently-oriented crystals meet — the route brittle cracks often prefer and the obstacle dislocations must pass."
      }
    },
    {
      "id": "hook-and-file",
      "prompt": "A crane hook must visibly bend and stretch long before it can possibly break, while a file's surface must resist being scratched away — which two property dials do those demands name?",
      "explanation": "Ductility is the guarantee of warning before fracture, and hardness is the resistance to scratching and indentation — the two dials those demands name.",
      "targets": [
        "ductility",
        "hardness"
      ],
      "reasons": {
        "ductility": "It is the capacity to deform plastically before fracture — the visible warning the hook must give.",
        "hardness": "It is resistance to surface indentation and scratching — exactly what keeps a file cutting."
      }
    },
    {
      "id": "slow-deaths",
      "prompt": "Which two failure modes give a part a long life of quietly accumulating damage before the end, rather than striking the first time a limit is crossed?",
      "explanation": "Ductile and brittle fracture are single-event outcomes of one overload; fatigue and creep are the two ways damage accumulates gradually — under cycling load, and under steady load and heat.",
      "targets": [
        "fatigue",
        "creep"
      ],
      "reasons": {
        "creep": "It is slow, continuous deformation under steady load and elevated temperature, stretching the part over years.",
        "fatigue": "It is crack growth under repeated load cycles at stresses the part survives individually, each cycle adding a small increment of damage."
      }
    },
    {
      "id": "ceramic-story",
      "prompt": "A ceramic cutting tool stays hard even at red heat but shatters when dropped — which property dial does it win at, and which failure mode does dropping deliver?",
      "explanation": "Bonding that resists indentation gives ceramics their extreme hardness, and the same inability to deform plastically is why they fail in brittle fracture — the property and the failure are one story told from two clusters.",
      "targets": [
        "hardness",
        "brittle fracture"
      ],
      "reasons": {
        "brittle fracture": "It is sudden failure with no warning deformation — exactly what a drop delivers to a material that cannot bend.",
        "hardness": "It is resistance to indentation and scratching, where ceramics outperform nearly everything — including at high temperature."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "shaping-the-response",
        "reason": "The control-systems companion: a material choice decides what a part can survive, and feedback decides how its behavior is governed in service — together, how engineered systems are made dependable."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What Things Are Made Of",
    "summary": "The four material families, the hidden interior that processing rewrites, the property dials designers read, and the few ways parts actually die.",
    "estimatedMinutes": 9,
    "content": {
      "mediaType": "text/markdown",
      "text": "Pick up anything engineered — a bicycle frame, a turbine blade, a coffee mug — and you are holding a decision about matter. Engineers choose among four structural families: metals, with their slippery metallic bonds, strong and willing to bend; ceramics, ionically and covalently locked into rigid networks, extremely hard but unable to give; polymers, long molecular chains that stretch and flow; and composites, which embed strong fibers in a weaker matrix to combine what single materials cannot offer. The family sets the personality; the rest is detail.\r\n\r\n## The interior is the real material\r\n\r\nWhat a part is made of matters less than how its interior is arranged. Look closely at any metal and you find a patchwork of tiny crystals — grains — separated by grain boundaries, threaded with dislocations, the line defects whose slippage is literally what bending is. This interior landscape is the microstructure, and it is not fixed: heat treatment — annealing, quenching, tempering — rewrites it at will. The same steel can leave the shop soft enough to bend or hard enough to hold an edge, depending on what heat did to its insides. That is the field's central chain: processing writes structure, and structure decides behavior.\r\n\r\n## Reading the dials\r\n\r\nDesigners describe any material with a handful of dials. Stiffness: how much it deflects under load. Yield strength: the stress at which elastic recovery ends and permanent deformation begins. Ductility: how far it can stretch before fracture. Hardness: its resistance to scratching and denting. Toughness: how much energy it absorbs on the way to breaking. The dials trade against each other — hardness against ductility, strength against toughness — which is why choosing a material is engineering, not shopping.\r\n\r\n## How parts die\r\n\r\nEvery part ends in one of a few ways. Ductile fracture comes with a long, visible warning: the part bends, necks, and then tears. Brittle fracture comes with none: the crack flashes through in an instant. More insidious are the slow deaths. Fatigue grows cracks invisibly, cycle by cycle, at stresses far below the yield strength — usually starting at a stress concentration such as a hole or a scratch. Creep slowly stretches parts that carry steady load at high temperature. And standing against sudden crack growth is fracture toughness — the property that decides whether a small flaw stays a small flaw.\r\n\r\n## One chain\r\n\r\nPut the pieces together and every part is a single story: a class chosen for its bonding, a structure written by its processing, properties that follow from that structure, and a failure mode waiting at the end of the dial readings. Ceramics shatter because their bonds cannot slide; metals fatigue because their dislocations carry load year after year. Learn to read the chain and the material tells you how its story ends."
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
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "materials-and-failure",
      "puzzleRevision": "fnv1a32:7151ee8b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:metals": {
          "x": 254.79,
          "y": 491.85,
          "pinned": true
        },
        "term:ceramics": {
          "x": 277.27,
          "y": 576.33,
          "pinned": true
        },
        "term:polymers": {
          "x": 159.69,
          "y": 448.86,
          "pinned": false
        },
        "term:composites": {
          "x": 152.48,
          "y": 548.96,
          "pinned": true
        },
        "term:microstructure": {
          "x": 662.21,
          "y": 212.16,
          "pinned": false
        },
        "term:heat treatment": {
          "x": 778.74,
          "y": 280.35,
          "pinned": true
        },
        "term:grain boundary": {
          "x": 747.77,
          "y": 106.19,
          "pinned": false
        },
        "term:dislocation": {
          "x": 621.81,
          "y": 92.03,
          "pinned": false
        },
        "term:stiffness": {
          "x": 633.01,
          "y": 526.2,
          "pinned": true
        },
        "term:yield strength": {
          "x": 508.51,
          "y": 476.4,
          "pinned": false
        },
        "term:ductility": {
          "x": 681.9,
          "y": 590.99,
          "pinned": true
        },
        "term:hardness": {
          "x": 790.09,
          "y": 548.25,
          "pinned": true
        },
        "term:toughness": {
          "x": 533.9,
          "y": 589.99,
          "pinned": true
        },
        "term:fatigue": {
          "x": 347.27,
          "y": 269.42,
          "pinned": true
        },
        "term:creep": {
          "x": 158.2,
          "y": 272.85,
          "pinned": true
        },
        "term:stress concentration": {
          "x": 449.5,
          "y": 175,
          "pinned": true
        },
        "term:ductile fracture": {
          "x": 255.02,
          "y": 200.27,
          "pinned": true
        },
        "term:brittle fracture": {
          "x": 233.32,
          "y": 334.98,
          "pinned": true
        },
        "term:fracture toughness": {
          "x": 325.51,
          "y": 84.05,
          "pinned": false
        },
        "term:bonding": {
          "x": 407.02,
          "y": 548.81,
          "pinned": false
        },
        "term:processing → structure → properties": {
          "x": 699.99,
          "y": 410.95,
          "pinned": false
        },
        "term:design limit": {
          "x": 467.05,
          "y": 353.3,
          "pinned": false
        },
        "term:crack path": {
          "x": 560.46,
          "y": 282.35,
          "pinned": false
        },
        "term:failure mode": {
          "x": 374.76,
          "y": 426.68,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3980.34,
        "score": 3980.3404765280206
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-11-21T16:48:41.353Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "materials-and-failure",
      "puzzleRevision": "fnv1a32:7151ee8b",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 143.85,
          "y": 361.69,
          "pinned": true
        },
        "cluster:1": {
          "x": 805.12,
          "y": 214.18,
          "pinned": true
        },
        "cluster:2": {
          "x": 554.71,
          "y": 465.93,
          "pinned": true
        },
        "cluster:3": {
          "x": 383.24,
          "y": 148.02,
          "pinned": true
        }
      },
      "bridges": {
        "term:bonding": {
          "x": 345.78,
          "y": 451.9,
          "pinned": true
        },
        "term:processing → structure → properties": {
          "x": 816.08,
          "y": 391.31,
          "pinned": true
        },
        "term:design limit": {
          "x": 579.3,
          "y": 278.71,
          "pinned": true
        },
        "term:crack path": {
          "x": 611.21,
          "y": 82.89,
          "pinned": true
        },
        "term:failure mode": {
          "x": 153.93,
          "y": 181.99,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "metals",
          "ceramics",
          "polymers",
          "composites"
        ],
        "cluster:1": [
          "microstructure",
          "heat treatment",
          "grain boundary",
          "dislocation"
        ],
        "cluster:2": [
          "stiffness",
          "yield strength",
          "ductility",
          "hardness",
          "toughness"
        ],
        "cluster:3": [
          "fatigue",
          "creep",
          "stress concentration",
          "ductile fracture",
          "brittle fracture",
          "fracture toughness"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "polymers",
          "composites",
          "ceramics",
          "metals"
        ],
        "cluster:1": [
          "microstructure",
          "grain boundary",
          "dislocation",
          "heat treatment"
        ],
        "cluster:2": [
          "toughness",
          "yield strength",
          "stiffness",
          "ductility",
          "hardness"
        ],
        "cluster:3": [
          "fatigue",
          "brittle fracture",
          "stress concentration",
          "fracture toughness",
          "ductile fracture",
          "creep"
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
        "totalLength": 1132.659990877369
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-11-21T16:49:30.263Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "materials-and-failure",
      "puzzleRevision": "fnv1a32:7151ee8b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:metals": {
          "x": 838.27,
          "y": 242.77
        },
        "term:ceramics": {
          "x": 905.22,
          "y": 311.45
        },
        "term:polymers": {
          "x": 869.09,
          "y": 407.26
        },
        "term:composites": {
          "x": 789.92,
          "y": 481.88
        },
        "term:microstructure": {
          "x": 218.47,
          "y": 84.35
        },
        "term:heat treatment": {
          "x": 307.25,
          "y": 201.78
        },
        "term:grain boundary": {
          "x": 90.29,
          "y": 351.71
        },
        "term:dislocation": {
          "x": 71.69,
          "y": 158.45
        },
        "term:stiffness": {
          "x": 688.01,
          "y": 580.82
        },
        "term:yield strength": {
          "x": 515.88,
          "y": 360.28
        },
        "term:ductility": {
          "x": 585.2,
          "y": 598
        },
        "term:hardness": {
          "x": 439.68,
          "y": 598
        },
        "term:toughness": {
          "x": 328.53,
          "y": 575.95
        },
        "term:fatigue": {
          "x": 416.34,
          "y": 44.05
        },
        "term:creep": {
          "x": 498.15,
          "y": 23.57
        },
        "term:stress concentration": {
          "x": 630.45,
          "y": 22
        },
        "term:ductile fracture": {
          "x": 794.68,
          "y": 41.04
        },
        "term:brittle fracture": {
          "x": 866.55,
          "y": 103.37
        },
        "term:fracture toughness": {
          "x": 737.48,
          "y": 164.48
        },
        "term:bonding": {
          "x": 623.07,
          "y": 412.05
        },
        "term:processing → structure → properties": {
          "x": 302.04,
          "y": 413.46
        },
        "term:design limit": {
          "x": 465.43,
          "y": 246.31
        },
        "term:crack path": {
          "x": 398.76,
          "y": 126.21
        },
        "term:failure mode": {
          "x": 616.11,
          "y": 246.49
        },
        "cluster:0": {
          "x": 742.63,
          "y": 339.86
        },
        "cluster:1": {
          "x": 139.43,
          "y": 253.16
        },
        "cluster:2": {
          "x": 522.19,
          "y": 493.84
        },
        "cluster:3": {
          "x": 573.25,
          "y": 123.77
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-11-21T16:47:56.238Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "author",
    "savedAt": "2026-10-27T03:02:50.560Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
