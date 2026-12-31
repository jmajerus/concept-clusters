// Generated from content/puzzles/architecture-building-materials.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "architecture-building-materials",
  "title": "Matter and Craft — Stone, Timber, Concrete, and Metal in Architecture",
  "category": "architecture",
  "subcategories": {
    "architecture": "structure-and-materials"
  },
  "info": {
    "text": "How stone, brick, timber, cast concrete, structural steel, and sheet glass behave on site—and why grain, mortar, formwork, and thermal expansion shape architectural detail.",
    "citations": [
      {
        "title": "Manmade Wonders of the World",
        "author": "DK Publishing",
        "publisher": "Dorling Kindersley",
        "year": "2019"
      },
      {
        "title": "The Architecture Lover's Guide to Paris",
        "author": "Ruby Boukabou",
        "publisher": "Pen & Sword Books",
        "year": "2021"
      },
      {
        "title": "Masonry — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Masonry"
      },
      {
        "title": "Timber framing — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Timber_framing"
      },
      {
        "title": "Concrete — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Concrete"
      },
      {
        "title": "Structural steel — Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Structural_steel"
      },
      {
        "title": "The Ten Books on Architecture",
        "author": "Vitruvius Pollio (trans. Morris Hicky Morgan)",
        "publisher": "Harvard University Press",
        "year": "1914"
      },
      {
        "title": "The Seven Lamps of Architecture",
        "author": "John Ruskin",
        "publisher": "Dana Estes & Company"
      },
      {
        "title": "Structures and Architecture: REstructure REmaterialize REthink REuse",
        "author": "Mario Rinke and Marie Frier Hvejsel (eds.)",
        "publisher": "CRC Press / Balkema",
        "year": "2025"
      }
    ]
  },
  "clusters": [
    {
      "id": "stone-and-masonry",
      "name": "Stone, Brick & Mortar",
      "color": "teal",
      "fact": "Masonry endures when units interlock and joints breathe: dressed ashlar and rubble stone depend on mortar softer and more vapor-permeable than the blocks, or trapped moisture and frost spall the stone face.",
      "terms": [
        "ashlar",
        "lime mortar",
        "rubble masonry",
        "brick bond",
        "spalling"
      ],
      "seeds": [
        "ashlar",
        "lime mortar"
      ],
      "termInfo": {
        "ashlar": {
          "text": "Finely squared, dressed stone blocks laid in tight, even horizontal courses with thin mortar joints.",
          "links": [
            {
              "href": "wiki:Ashlar"
            }
          ]
        },
        "brick bond": {
          "text": "An interlocking staggered arrangement—such as running, Flemish, or English bond—so vertical joints never stack into weak seams.",
          "links": [
            {
              "href": "wiki:Brickwork"
            }
          ]
        },
        "lime mortar": {
          "text": "A breathable binder of slaked lime and sand that stays slightly flexible and softer than stone so moisture escapes through joints rather than cracking blocks.",
          "links": [
            {
              "href": "wiki:Lime mortar"
            }
          ]
        },
        "rubble masonry": {
          "text": "Uncut or roughly shaped fieldstone set in thick mortar beds—strongest when tightly coursed, whereas Vitruvius warned that hasty rubble fill between smooth facings drains moisture from mortar and settles.",
          "links": [
            {
              "href": "wiki:Rubble masonry"
            }
          ]
        },
        "spalling": {
          "text": "Flaking and breaking away of masonry or concrete surfaces caused by trapped freeze-thaw moisture, salty efflorescence (already noted by Vitruvius in sea-sand walls), or expanding rust inside.",
          "links": [
            {
              "href": "wiki:Concrete degradation"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Masonry"
          }
        ]
      }
    },
    {
      "id": "timber-craft",
      "name": "Timber & Engineered Wood",
      "color": "blue",
      "fact": "Wood is directional and living: builders join heavy timber with pegged mortises or glue thin boards into glulam beams and cross-laminated slabs to tame wood grain and build wider than any single tree.",
      "terms": [
        "heavy timber",
        "mortise and tenon",
        "glulam",
        "cross-laminated timber",
        "wood grain"
      ],
      "seeds": [
        "heavy timber",
        "mortise and tenon"
      ],
      "termInfo": {
        "cross-laminated timber": {
          "text": "Mass-timber panels glued in alternating perpendicular wood layers for two-way slab rigidity—storing biogenic carbon and increasingly paired with steel frames in demountable hybrid floors.",
          "links": [
            {
              "href": "wiki:Cross-laminated timber"
            }
          ]
        },
        "glulam": {
          "text": "Structural beams built by gluing thin seasoned wood laminations parallel to the grain, enabling curved forms and long spans.",
          "links": [
            {
              "href": "wiki:Glued laminated timber"
            }
          ]
        },
        "heavy timber": "Large-section structural wood members whose outer surface chars at a predictable rate in a fire, insulating the unburned core longer than thin framing or bare steel.",
        "mortise and tenon": {
          "text": "Traditional timber joint locking a projecting tongue (tenon) into a cut pocket (mortise) and securing both with wooden pegs.",
          "links": [
            {
              "href": "wiki:Mortise and tenon"
            }
          ]
        },
        "wood grain": {
          "text": "The directional alignment of cellulose fibers—giving timber high strength along its length while causing shrinking, swelling, and weakness across the grain.",
          "links": [
            {
              "href": "wiki:Wood grain"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Timber framing"
          }
        ]
      }
    },
    {
      "id": "concrete-casting",
      "name": "Concrete & Casting",
      "color": "amber",
      "fact": "Liquid stone takes the exact shape of its mold: hydraulic binders from Roman pozzolana to modern Portland cement set aggregate into cast-in-place or precast concrete, while steel rebar and prestressed tendons supply the tensile strength stone lacks.",
      "terms": [
        "formwork",
        "reinforced concrete",
        "Portland cement",
        "pozzolana",
        "prestressed concrete",
        "precast concrete",
        "board-formed concrete"
      ],
      "seeds": [
        "formwork",
        "reinforced concrete"
      ],
      "termInfo": {
        "Portland cement": {
          "text": "Hydraulic binder calcined from limestone and clay that hardens by chemical reaction with water, gluing sand and stone aggregate into artificial rock.",
          "links": [
            {
              "href": "wiki:Portland cement"
            }
          ]
        },
        "board-formed concrete": {
          "text": "Cast-in-place concrete whose finished surface preserves the wood grain, knots, and seam lines of its timber formwork—an anti-ornamental echo of Ruskin's insistence on material honesty.",
          "links": [
            {
              "href": "wiki:Béton brut"
            }
          ]
        },
        "formwork": {
          "text": "The temporary mold—of wood planks, steel panels, or fabric—into which wet concrete is poured and held until hydration sets.",
          "links": [
            {
              "href": "wiki:Formwork"
            }
          ]
        },
        "precast concrete": {
          "text": "Structural concrete units cast and cured in controlled factory molds, then lifted and joined on site rather than poured in place.",
          "links": [
            {
              "href": "wiki:Precast concrete"
            }
          ]
        },
        "prestressed concrete": {
          "text": "Concrete whose high-strength steel tendons are tensioned before service loads arrive, keeping the member compressed across wide spans.",
          "links": [
            {
              "href": "wiki:Prestressed concrete"
            }
          ]
        },
        "reinforced concrete": {
          "text": "Concrete cast around deformed steel bars so concrete resists compression while embedded steel carries tension.",
          "links": [
            {
              "href": "wiki:Reinforced concrete"
            }
          ]
        },
        "pozzolana": {
          "text": "Volcanic ash from around Vesuvius that Vitruvius prized for reacting with slaked lime and rubble to harden even underwater—the ancient hydraulic precursor to modern Portland cement.",
          "links": [
            {
              "href": "wiki:Pozzolana"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Concrete"
          }
        ]
      }
    },
    {
      "id": "iron-steel-glass",
      "name": "Architectural Iron, Steel & Glass",
      "color": "magenta",
      "fact": "Industrial metals and sheet glass traded compressive bulk for tensile slenderness and transparency—from brittle molded cast iron to ductile structural steel, self-patinating alloys, and molten-tin float glass.",
      "terms": [
        "cast iron",
        "structural steel",
        "weathering steel",
        "float glass"
      ],
      "seeds": [
        "cast iron",
        "structural steel"
      ],
      "termInfo": {
        "cast iron": {
          "text": "High-carbon molten iron poured into molds for columns and decorative arcades—strong in compression but brittle under tension or impact.",
          "links": [
            {
              "href": "wiki:Cast iron"
            }
          ]
        },
        "float glass": {
          "text": "Flat, distortion-free architectural sheet glass produced by floating a molten glass ribbon over a bath of molten tin.",
          "links": [
            {
              "href": "wiki:Float glass"
            }
          ]
        },
        "structural steel": {
          "text": "Low-carbon rolled alloy combining high tensile and compressive strength with ductility, though vulnerable to rapid softening in fire unless protected.",
          "links": [
            {
              "href": "wiki:Structural steel"
            }
          ]
        },
        "weathering steel": {
          "text": "Steel alloy formulated to form a dense, self-sealing oxide patina on exposure, protecting the inner metal without paint.",
          "links": [
            {
              "href": "wiki:Weathering steel"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Structural steel"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "falsework",
      "term": "falsework",
      "clusters": [
        1,
        2
      ],
      "fact": "Wet concrete cannot hold itself up until chemical hydration cures, so temporary timber or steel shoring—falsework—carries the weight of formwork and wet slabs until the artificial stone can stand alone.",
      "info": {
        "text": "Temporary shoring and bracing supporting formwork and wet concrete until the structure gains strength.",
        "links": [
          {
            "href": "wiki:Falsework"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "formwork"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "composite-action",
      "term": "composite action",
      "clusters": [
        2,
        3
      ],
      "fact": "Concrete and steel expand and contract at almost the exact same rate under heat and cold while concrete's alkalinity shields steel from rust—allowing them to act as one body inside reinforced members, just as newer demountable connectors pair structural steel with cross-laminated timber slabs for low-carbon composite floors.",
      "info": {
        "text": "Two distinct materials bonded so they deform together, letting concrete carry compression while steel resists tension.",
        "links": [
          {
            "href": "wiki:Composite construction"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "reinforced concrete",
        "structural steel"
      ]
    },
    {
      "id": "expansion-joint",
      "term": "expansion joint",
      "clusters": [
        0,
        3
      ],
      "fact": "Stone, brick, steel, and glass all swell and shrink with temperature and moisture at different rates; deliberate movement gaps break long walls and curtain-wall frames so thermal stress does not buckle metals or spall masonry.",
      "info": {
        "text": "An engineered gap separating building assemblies so thermal expansion and shrinkage do not crack or buckle them.",
        "links": [
          {
            "href": "wiki:Expansion joint"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "spalling",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "engineered-wood-pair",
      "prompt": "Which two engineered wood products glue smaller boards together to overcome single-tree size limits and directional weakness—one parallel-laminated for beams, the other cross-layered for rigid panels?",
      "explanation": "Glulam laminates boards parallel to the grain for long beams and curves, while cross-laminated timber alternates perpendicular layers to create two-way rigid slabs—both overcoming solid-log size limits and grain anisotropy. Heavy timber is solid-sawn, mortise and tenon is a joinery detail, and wood grain is the natural fiber direction itself.",
      "targets": [
        "glulam",
        "cross-laminated timber"
      ],
      "reasons": {
        "cross-laminated timber": "Alternates perpendicular wood layers to achieve two-way structural slab stiffness.",
        "glulam": "Bonds parallel laminations to build deeper, longer, or curved timber beams."
      }
    },
    {
      "id": "sacrificial-outer-layer",
      "prompt": "Which two structural materials protect their inner core by transforming their own outer surface—one forming an insulating char layer in fire, the other growing a self-sealing rust patina in weather?",
      "explanation": "Heavy timber chars slowly on its exterior to insulate the structural core in fire, and weathering steel grows a dense oxide patina that seals out deeper corrosion—both sacrifice or transform their own outer layer instead of relying on applied coatings.",
      "targets": [
        "heavy timber",
        "weathering steel"
      ],
      "reasons": {
        "heavy timber": "Develops a slow-burning outer char layer that insulates the unburned wood core during a fire.",
        "weathering steel": "Forms a dense surface oxide patina that shields the underlying steel without paint."
      }
    },
    {
      "id": "masonry-moisture-pair",
      "prompt": "In masonry durability, which breathable binder allows trapped moisture to evaporate safely through the joints, and which failure occurs when trapped frost, salts, or rust flake the surface away instead?",
      "explanation": "Lime mortar lets moisture vapor escape safely through joints softer than the stone, whereas spalling is the surface flaking that occurs when trapped moisture freezes or expanding rust breaks brick, stone, or concrete apart.",
      "targets": [
        "lime mortar",
        "spalling"
      ],
      "reasons": {
        "lime mortar": "A vapor-permeable, softer binder that lets moisture exit through joints rather than fracturing masonry units.",
        "spalling": "Surface flaking and chipping driven by trapped freeze-thaw water, salts, or corroding embedded iron."
      }
    },
    {
      "id": "marrying-steel-and-concrete",
      "prompt": "Which three concepts describe how concrete borrows steel's tensile strength: the concrete-plus-rebar material, the pre-tensioned variant for wide spans, and the shared behavior that lets the two materials deform as one?",
      "explanation": "Reinforced concrete pairs concrete with deformed rebar for tension, prestressed concrete pre-tensions steel tendons to keep wide spans compressed, and composite action names the shared thermal expansion and bond that lets concrete and steel behave as a single member.",
      "targets": [
        "reinforced concrete",
        "prestressed concrete",
        "composite action"
      ],
      "reasons": {
        "composite action": "The bond and matching thermal expansion allowing concrete and steel to carry load as a single body.",
        "prestressed concrete": "Concrete pre-compressed by tensioned steel tendons before service loads arrive.",
        "reinforced concrete": "Concrete cast around deformed steel bars so stone handles compression and steel handles tension."
      }
    },
    {
      "id": "hydraulic-binders",
      "prompt": "Unlike air-hardening lime mortar that sets slowly by absorbing carbon dioxide from air, which two hydraulic binders react chemically with water so concrete can harden even underwater?",
      "explanation": "Both pozzolana (mixed with lime in Roman concrete) and modern Portland cement set through hydraulic chemical reactions with water rather than air carbonation, letting concrete cure even underwater—whereas lime mortar cures by absorbing atmospheric carbon dioxide, and reinforced, prestressed, precast, and board-formed concrete name finished assemblies rather than binder ingredients.",
      "targets": [
        "pozzolana",
        "Portland cement"
      ],
      "reasons": {
        "Portland cement": "Calcined limestone-and-clay binder that hardens by chemical hydration rather than drying in air.",
        "pozzolana": "Volcanic ash that reacts with slaked lime and water to set into water-resistant Roman concrete."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "architecture-frames-and-shells",
        "reason": "See how these concrete, steel, timber, and glass materials assemble into skeleton frames, curtain walls, thin shells, and tensile roofs."
      },
      {
        "id": "materials-and-failure",
        "reason": "Compare architectural craft and assembly with the materials-engineering view of atomic bonding, microstructure, and fracture mechanics."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Matter and Craft",
    "summary": "How masonry, engineered timber, cast concrete, industrial metals, and float glass govern joints, durability, and architectural detail.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "A building is never an abstract force diagram; it is stone cut from a quarry, wood sawn from a trunk, concrete poured into a mold, or steel rolled at a mill. Each material brings habits—directionality, porosity, shrinkage, fire response, and thermal expansion—that reward designs built around them and punish designs that ignore them. John Ruskin went further in *The Lamp of Truth*, treating deceptive finishes that make one material masquerade as another as a betrayal of architectural craft.\r\n\r\n## Masonry that breathes and locks\r\n\r\nCut **ashlar** stone and **rubble masonry** both carry immense compressive weight, yet their longevity depends as much on joints and bonding as on blocks. Brickwork relies on an interlocking **brick bond** so vertical seams never align into continuous cracks. In Book II of *The Ten Books on Architecture*, Vitruvius already warned that hastily filled rubble walls lose moisture from their mortar into porous stone and settle—noting that Roman arbitrators depreciated rubble party walls over an eighty-year horizon while valuing plumb brick walls at full cost—and cautioned that sea sand leaves a \"salty efflorescence\" that ruins finishes. Traditional **lime mortar** hardens slowly by absorbing carbon dioxide from the air, staying slightly flexible and softer than stone so trapped water evaporates safely through joints; when rigid cement seals a damp wall, frost expands, salts crystallize, or embedded iron rusts, **spalling** flakes the masonry face away.\r\n\r\n## Taming the grain of wood—and reusing it\r\n\r\nBecause trees grow upward, **wood grain** gives timber exceptional strength along its fibers while leaving it weaker and prone to swelling across the grain. Traditional carpenters locked **heavy timber** frames with pegged **mortise and tenon** joints; as contemporary fire-safety research confirms, large virgin timber sections develop a predictable outer char layer that insulates the unburned core in fire, whereas complex or reclaimed assemblies demand closer detailing. Modern engineered wood scales timber past single-log limits: **glulam** glues thin laminations parallel to the grain for long curved beams, while **cross-laminated timber** alternates perpendicular layers into rigid, two-way structural panels. Because wood stores biogenic carbon, contemporary engineers increasingly champion *Design for Deconstruction*—using demountable mechanical connectors so steel frames and cross-laminated timber slabs can be disassembled and reused rather than demolished.\r\n\r\n## Artificial stone and its molds\r\n\r\nConcrete begins as a hydraulic slurry. Long before modern cement, Vitruvius marveled at **pozzolana**—volcanic ash from Baiae and around Mount Vesuvius that, mixed with slaked lime and rubble, reacted with water to set rock-hard even in piers built underwater. Modern **Portland cement**, calcined from limestone and clay, achieves that same hydraulic chemistry at industrial scale. Until the mix cures, temporary **falsework** props up the **formwork**—whose wood grain and seam lines **board-formed concrete** permanently records as honest construction texture. Where factory precision is needed, **precast concrete** units cure off-site before lifting into place. Left unreinforced, concrete cracks easily under bending, so **reinforced concrete** embeds steel bars to carry tension—or **prestressed concrete** tensions internal steel tendons in advance to hold wide spans in compression.\r\n\r\n:::note.insight\r\nSteel and concrete work together in **composite action** because they share nearly identical thermal expansion rates and concrete's alkalinity protects embedded steel from rusting—a principle engineers now extend to demountable steel-and-CLT hybrid floors to cut embodied carbon.\r\n:::\r\n\r\n## Industrial metals, glass, and movement\r\n\r\nThe industrial age separated brittle **cast iron** columns from ductile **structural steel** frames, introduced **weathering steel** that grows its own protective rust patina without paint, and gave architects distortion-free **float glass** cast atop molten tin. Yet combining stone, concrete, steel, and glass on one facade brings a final material rule: every substance expands and contracts at its own pace, forcing builders to detail an **expansion joint** wherever long walls or glazed frames meet thermal and moisture movement."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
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
      "puzzleId": "architecture-building-materials",
      "puzzleRevision": "fnv1a32:79f8fcd8",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ashlar": {
          "x": 250.57,
          "y": 500.02,
          "pinned": false
        },
        "term:lime mortar": {
          "x": 150.77,
          "y": 518.8,
          "pinned": false
        },
        "term:rubble masonry": {
          "x": 199.15,
          "y": 401.66,
          "pinned": false
        },
        "term:brick bond": {
          "x": 233.92,
          "y": 597,
          "pinned": false
        },
        "term:spalling": {
          "x": 342.05,
          "y": 489.44,
          "pinned": false
        },
        "term:heavy timber": {
          "x": 485.07,
          "y": 234.39,
          "pinned": false
        },
        "term:mortise and tenon": {
          "x": 617.27,
          "y": 278.55,
          "pinned": false
        },
        "term:glulam": {
          "x": 694.31,
          "y": 185.97,
          "pinned": false
        },
        "term:cross-laminated timber": {
          "x": 580.08,
          "y": 111.81,
          "pinned": false
        },
        "term:wood grain": {
          "x": 505.03,
          "y": 349.97,
          "pinned": false
        },
        "term:formwork": {
          "x": 184.6,
          "y": 143.83,
          "pinned": false
        },
        "term:reinforced concrete": {
          "x": 261.08,
          "y": 262.9,
          "pinned": false
        },
        "term:Portland cement": {
          "x": 80.84,
          "y": 82.68,
          "pinned": false
        },
        "term:pozzolana": {
          "x": 284.99,
          "y": 128.85,
          "pinned": false
        },
        "term:prestressed concrete": {
          "x": 375.57,
          "y": 23,
          "pinned": false
        },
        "term:precast concrete": {
          "x": 214.06,
          "y": 23.8,
          "pinned": false
        },
        "term:board-formed concrete": {
          "x": 88.15,
          "y": 244.33,
          "pinned": false
        },
        "term:cast iron": {
          "x": 522.36,
          "y": 597,
          "pinned": false
        },
        "term:structural steel": {
          "x": 480.5,
          "y": 477.54,
          "pinned": false
        },
        "term:weathering steel": {
          "x": 649.1,
          "y": 597,
          "pinned": false
        },
        "term:float glass": {
          "x": 613.26,
          "y": 468.88,
          "pinned": false
        },
        "term:falsework": {
          "x": 373.11,
          "y": 185.41,
          "pinned": false
        },
        "term:composite action": {
          "x": 376.8,
          "y": 370.83,
          "pinned": false
        },
        "term:expansion joint": {
          "x": 396.97,
          "y": 596.85,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3669.64,
        "score": 3669.6421330851144
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-29T04:18:13.546Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "architecture-building-materials",
      "puzzleRevision": "fnv1a32:79f8fcd8",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 812.83,
          "y": 341.38,
          "pinned": false
        },
        "cluster:1": {
          "x": 525.14,
          "y": 204.98,
          "pinned": false
        },
        "cluster:2": {
          "x": 197.17,
          "y": 324.62,
          "pinned": false
        },
        "cluster:3": {
          "x": 484.86,
          "y": 461.02,
          "pinned": false
        }
      },
      "bridges": {
        "term:falsework": {
          "x": 334.86,
          "y": 129,
          "pinned": false
        },
        "term:composite action": {
          "x": 296.99,
          "y": 510.45,
          "pinned": false
        },
        "term:expansion joint": {
          "x": 678.7,
          "y": 473.26,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "ashlar",
          "lime mortar",
          "rubble masonry",
          "brick bond",
          "spalling"
        ],
        "cluster:1": [
          "heavy timber",
          "mortise and tenon",
          "glulam",
          "cross-laminated timber",
          "wood grain"
        ],
        "cluster:2": [
          "formwork",
          "reinforced concrete",
          "Portland cement",
          "pozzolana",
          "prestressed concrete",
          "precast concrete",
          "board-formed concrete"
        ],
        "cluster:3": [
          "cast iron",
          "structural steel",
          "weathering steel",
          "float glass"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "ashlar",
          "lime mortar",
          "rubble masonry",
          "brick bond",
          "spalling"
        ],
        "cluster:1": [
          "glulam",
          "heavy timber",
          "cross-laminated timber",
          "mortise and tenon",
          "wood grain"
        ],
        "cluster:2": [
          "formwork",
          "reinforced concrete",
          "prestressed concrete",
          "board-formed concrete",
          "precast concrete",
          "Portland cement",
          "pozzolana"
        ],
        "cluster:3": [
          "float glass",
          "weathering steel",
          "structural steel",
          "cast iron"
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
        "totalLength": 794.242098210574
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-29T07:37:33.508Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "architecture-building-materials",
      "puzzleRevision": "fnv1a32:79f8fcd8",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:ashlar": {
          "x": 599.24,
          "y": 154.33
        },
        "term:lime mortar": {
          "x": 320.37,
          "y": 41.01
        },
        "term:rubble masonry": {
          "x": 736.39,
          "y": 139.5
        },
        "term:brick bond": {
          "x": 493.36,
          "y": 184.92
        },
        "term:spalling": {
          "x": 266.22,
          "y": 106.21
        },
        "term:heavy timber": {
          "x": 774.44,
          "y": 250.44
        },
        "term:mortise and tenon": {
          "x": 633.93,
          "y": 271.22
        },
        "term:glulam": {
          "x": 786.45,
          "y": 568.11
        },
        "term:cross-laminated timber": {
          "x": 894.7,
          "y": 314.63
        },
        "term:wood grain": {
          "x": 873.18,
          "y": 505.05
        },
        "term:formwork": {
          "x": 604.3,
          "y": 537
        },
        "term:reinforced concrete": {
          "x": 169.68,
          "y": 520.98
        },
        "term:Portland cement": {
          "x": 398.58,
          "y": 613
        },
        "term:pozzolana": {
          "x": 346.31,
          "y": 436.77
        },
        "term:prestressed concrete": {
          "x": 494.36,
          "y": 375.54
        },
        "term:precast concrete": {
          "x": 268.53,
          "y": 580.35
        },
        "term:board-formed concrete": {
          "x": 560.8,
          "y": 605.99
        },
        "term:cast iron": {
          "x": 151.53,
          "y": 390.04
        },
        "term:structural steel": {
          "x": 388.76,
          "y": 269.19
        },
        "term:weathering steel": {
          "x": 105.42,
          "y": 73.08
        },
        "term:float glass": {
          "x": 79.65,
          "y": 334.58
        },
        "term:falsework": {
          "x": 563.73,
          "y": 457.47
        },
        "term:composite action": {
          "x": 275.08,
          "y": 382.39
        },
        "term:expansion joint": {
          "x": 418.65,
          "y": 118.24
        },
        "cluster:0": {
          "x": 582.45,
          "y": 46.02
        },
        "cluster:1": {
          "x": 752.21,
          "y": 398.6
        },
        "cluster:2": {
          "x": 381.31,
          "y": 497.39
        },
        "cluster:3": {
          "x": 191.01,
          "y": 201.39
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 1
      },
      "source": "author",
      "savedAt": "2026-12-29T07:37:10.936Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-29T07:36:58.707Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
