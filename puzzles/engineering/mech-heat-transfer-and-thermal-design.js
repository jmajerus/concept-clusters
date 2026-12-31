// Generated from content/puzzles/mech-heat-transfer-and-thermal-design.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "mech-heat-transfer-and-thermal-design",
  "title": "Moving Heat by Design — Thermal Resistance, Convection, and Heat Exchangers",
  "category": "engineering",
  "subcategories": {
    "engineering": "mechanical-engineering"
  },
  "info": {
    "text": "Thermodynamics predicts how much heat must move between two states; mechanical engineering heat transfer predicts how fast it moves—and how resistances, fins, convection, and heat exchangers control the rate.",
    "citations": [
      {
        "title": "Fundamentals of Heat and Mass Transfer, 8th ed.",
        "author": "Theodore L. Bergman, Adrienne S. Lavine, Frank P. Incropera, and David P. DeWitt",
        "publisher": "Wiley",
        "year": "2017"
      },
      {
        "title": "A Heat Transfer Textbook, 6th ed.",
        "author": "John H. Lienhard IV and John H. Lienhard V",
        "publisher": "Phlogiston Press (MIT)",
        "year": "2024",
        "url": "https://ahtt.mit.edu/"
      },
      {
        "title": "Heat and Mass Transfer: Fundamentals and Applications, 7th ed.",
        "author": "Yunus A. Çengel and Afshin J. Ghajar",
        "publisher": "McGraw Hill",
        "year": "2026"
      },
      {
        "title": "Heat transfer",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Heat_transfer"
      },
      {
        "title": "Thermal conductance and resistance",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Thermal_conductance_and_resistance"
      },
      {
        "title": "Convection (heat transfer)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Convection_(heat_transfer)"
      },
      {
        "title": "Heat exchanger",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Heat_exchanger"
      }
    ]
  },
  "clusters": [
    {
      "id": "laws",
      "name": "Rate Laws & Properties",
      "color": "teal",
      "fact": "Rate equations turn temperature gradients and absolute temperatures into heat flux (watts per square meter), scaled by material and surface properties that set how readily heat diffuses or radiates.",
      "terms": [
        "Fourier's law",
        "Newton's law of cooling",
        "Stefan–Boltzmann law",
        "thermal conductivity",
        "emissivity",
        "thermal diffusivity"
      ],
      "seeds": [
        "Fourier's law",
        "Newton's law of cooling"
      ],
      "termInfo": {
        "emissivity": {
          "text": "A dimensionless surface property (ε, from 0 to 1) measuring how effectively a real surface emits thermal radiation relative to an ideal blackbody.",
          "links": [
            {
              "href": "wiki:Emissivity"
            }
          ]
        },
        "Fourier's law": {
          "text": "Conductive heat flux is proportional to a material's thermal conductivity and the negative temperature gradient (q'' = −k dT/dx).",
          "links": [
            {
              "href": "wiki:Thermal conduction"
            }
          ]
        },
        "Newton's law of cooling": {
          "text": "Convective heat flux between a surface and a moving fluid is proportional to their temperature difference and the convective heat transfer coefficient (q'' = h ΔT).",
          "links": [
            {
              "href": "wiki:Newton's law of cooling"
            }
          ]
        },
        "Stefan–Boltzmann law": {
          "text": "Thermal radiation emitted per unit area scales with emissivity and the fourth power of absolute temperature (E = εσT⁴).",
          "links": [
            {
              "href": "wiki:Stefan–Boltzmann law"
            }
          ]
        },
        "thermal conductivity": {
          "text": "A material property (k, in W/m·K) measuring how rapidly heat conducts through a solid or stationary fluid under a unit temperature gradient.",
          "links": [
            {
              "href": "wiki:Thermal conductivity and resistivity"
            }
          ]
        },
        "thermal diffusivity": {
          "text": "The ratio of thermal conductivity to volumetric heat capacity (α = k / ρc_p), controlling how fast a temperature front spreads through a material over time.",
          "links": [
            {
              "href": "wiki:Thermal diffusivity"
            }
          ]
        }
      },
      "info": {
        "text": "The fundamental rate laws and thermophysical properties governing conduction, convection, and thermal radiation.",
        "links": [
          {
            "href": "wiki:Heat transfer"
          }
        ]
      }
    },
    {
      "id": "resistance",
      "name": "Thermal Circuits & Surface Control",
      "color": "blue",
      "fact": "Modeling layered walls, joints, baffles, and cooling hardware as thermal circuits lets engineers either pile up resistance to block heat or multiply surface area to shed it.",
      "terms": [
        "thermal resistance",
        "heat sink fin",
        "contact resistance",
        "critical radius of insulation",
        "radiation shield"
      ],
      "seeds": [
        "thermal resistance",
        "heat sink fin"
      ],
      "termInfo": {
        "contact resistance": {
          "text": "Extra resistance at the joint between two pressed solids caused by microscopic air gaps where surfaces touch only at high spots.",
          "links": [
            {
              "href": "wiki:Thermal contact conductance"
            }
          ]
        },
        "critical radius of insulation": "The outer radius (k/h for a cylinder) below which adding insulation to a thin wire or pipe actually increases heat loss because added outer convective area outweighs added conductive resistance.",
        "heat sink fin": {
          "text": "A projecting metal blade or pin that enlarges surface area to overcome low convective heat transfer coefficients in air-cooled devices.",
          "links": [
            {
              "href": "wiki:Fin (extended surface)"
            }
          ]
        },
        "radiation shield": {
          "text": "A thin, low-emissivity reflective sheet placed between hot and cold surfaces to multiply radiative resistance in vacuum flasks and spacecraft insulation.",
          "links": [
            {
              "href": "wiki:Thermal radiation"
            }
          ]
        },
        "thermal resistance": {
          "text": "The ratio of temperature drop to heat transfer rate (ΔT / q), allowing series and parallel heat paths to be analyzed like electrical resistor networks.",
          "links": [
            {
              "href": "wiki:Thermal conductance and resistance"
            }
          ]
        }
      },
      "info": {
        "text": "Circuit-style tools and surface geometries used to impede or accelerate heat flow across engineered boundaries.",
        "links": [
          {
            "href": "wiki:Thermal conductance and resistance"
          }
        ]
      }
    },
    {
      "id": "convection",
      "name": "Convective Regimes",
      "color": "amber",
      "fact": "Moving fluids carry heat away far faster than stagnant diffusion, with performance governed by what drives the flow, how thin the heated wall layer remains, and whether boiling releases latent heat.",
      "terms": [
        "forced convection",
        "natural convection",
        "thermal boundary layer",
        "nucleate boiling"
      ],
      "seeds": [
        "forced convection",
        "natural convection"
      ],
      "termInfo": {
        "forced convection": {
          "text": "Convective heat transfer in which a fan, blower, or pump pushes fluid across a surface to thin the boundary layer and raise the heat transfer coefficient.",
          "links": [
            {
              "href": "wiki:Forced convection"
            }
          ]
        },
        "natural convection": {
          "text": "Self-driven fluid circulation caused by buoyancy forces when heating or cooling creates density differences near a surface.",
          "links": [
            {
              "href": "wiki:Convection (heat transfer)"
            }
          ]
        },
        "nucleate boiling": {
          "text": "High-flux phase-change convection in which discrete vapor bubbles nucleate and detach from a hot wall, vigorously stirring the liquid and absorbing latent heat.",
          "links": [
            {
              "href": "wiki:Nucleate boiling"
            }
          ]
        },
        "thermal boundary layer": {
          "text": "The thin fluid region adjacent to a heated or cooled wall across which fluid temperature transitions from the wall value to the free-stream temperature.",
          "links": [
            {
              "href": "wiki:Boundary layer"
            }
          ]
        }
      },
      "info": {
        "text": "Fluid-driven heat transfer regimes and the near-wall layer where temperature changes concentrate.",
        "links": [
          {
            "href": "wiki:Convection (heat transfer)"
          }
        ]
      }
    },
    {
      "id": "exchangers",
      "name": "Heat Exchangers",
      "color": "magenta",
      "fact": "Heat exchangers transfer thermal energy continuously between separate fluid streams without mixing them, trading pressure drop, compactness, and flow direction to maximize recovered energy.",
      "terms": [
        "counterflow exchanger",
        "parallel-flow exchanger",
        "crossflow exchanger",
        "shell-and-tube exchanger",
        "plate heat exchanger"
      ],
      "seeds": [
        "counterflow exchanger",
        "parallel-flow exchanger"
      ],
      "termInfo": {
        "counterflow exchanger": {
          "text": "A heat exchanger whose hot and cold streams flow in opposite directions, maintaining a more uniform temperature difference and allowing the cold stream to exit hotter than the hot stream's outlet.",
          "links": [
            {
              "href": "wiki:Countercurrent exchange"
            }
          ]
        },
        "crossflow exchanger": {
          "text": "An exchanger in which two fluids travel perpendicular to one another, widely used in automotive radiators and finned-tube air coils.",
          "links": [
            {
              "href": "wiki:Heat exchanger"
            }
          ]
        },
        "parallel-flow exchanger": {
          "text": "An exchanger in which hot and cold streams enter at the same end and travel in the same direction, limiting both outlet temperatures to a shared intermediate bound.",
          "links": [
            {
              "href": "wiki:Heat exchanger"
            }
          ]
        },
        "plate heat exchanger": {
          "text": "A compact stack of thin corrugated metal plates separating alternating fluid channels to pack large heat-transfer area and strong turbulence into a small volume.",
          "links": [
            {
              "href": "wiki:Plate heat exchanger"
            }
          ]
        },
        "shell-and-tube exchanger": {
          "text": "An industrial bundle of pressurized tubes housed inside a cylindrical shell fitted with baffles that direct the outer fluid back and forth across the tube bank.",
          "links": [
            {
              "href": "wiki:Shell-and-tube heat exchanger"
            }
          ]
        }
      },
      "info": {
        "text": "Flow arrangements and industrial hardware architectures built to exchange heat between two fluid streams.",
        "links": [
          {
            "href": "wiki:Heat exchanger"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "nusselt-number",
      "term": "Nusselt number",
      "clusters": [
        0,
        2
      ],
      "fact": "Comparing convective heat transfer to pure conduction across a fluid layer of the same thickness (Nu = hL / k_fluid), the Nusselt number quantifies how strongly fluid motion beats stagnant diffusion across the thermal boundary layer.",
      "info": {
        "text": "A dimensionless ratio of convective to conductive heat transfer across a fluid boundary layer.",
        "links": [
          {
            "href": "wiki:Nusselt number"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        null,
        "thermal boundary layer"
      ]
    },
    {
      "id": "biot-number",
      "term": "Biot number",
      "clusters": [
        1,
        2
      ],
      "fact": "Comparing a solid's internal conductive resistance to the surrounding fluid's external convective resistance (Bi = hL / k_solid), the Biot number tells an engineer whether a cooling part stays nearly uniform in temperature or develops steep internal gradients.",
      "info": {
        "text": "A dimensionless ratio comparing conductive thermal resistance inside a solid to convective resistance at its surface.",
        "links": [
          {
            "href": "wiki:Biot number"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "thermal resistance",
        null
      ]
    },
    {
      "id": "fin-efficiency",
      "term": "fin efficiency",
      "clusters": [
        0,
        1
      ],
      "fact": "Because temperature drops along a fin's length according to Fourier's law and thermal conductivity, a real heat sink fin transfers less heat than an ideal fin held uniformly at the base temperature.",
      "info": {
        "text": "The ratio of actual heat transferred by a fin to the maximum heat it would transfer if its entire surface stayed at the base temperature.",
        "links": [
          {
            "href": "wiki:Fin (extended surface)"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        null,
        "heat sink fin"
      ]
    },
    {
      "id": "fouling",
      "term": "fouling",
      "clusters": [
        1,
        3
      ],
      "fact": "Mineral scale, corrosion products, and biological films accumulate on operating heat exchanger surfaces, adding an unwanted layer of thermal resistance that degrades capacity and demands periodic cleaning.",
      "info": {
        "text": "The buildup of unwanted deposits on heat-transfer surfaces that adds thermal resistance and restricts fluid flow.",
        "links": [
          {
            "href": "wiki:Fouling"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "thermal resistance",
        null
      ]
    },
    {
      "id": "lmtd",
      "term": "log mean temperature difference",
      "clusters": [
        0,
        3
      ],
      "fact": "Because fluid temperatures shift continuously along a heat exchanger, engineers replace a single constant temperature gap in Newton's rate law with the logarithmic mean temperature difference to size heat-transfer area accurately.",
      "info": {
        "text": "The logarithmic average of the temperature differences between hot and cold streams at the two ends of a heat exchanger.",
        "links": [
          {
            "href": "wiki:Logarithmic mean temperature difference"
          }
        ]
      },
      "idealTerms": [
        null,
        "counterflow exchanger"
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
      "id": "radiation-specific",
      "prompt": "Which terms on the board belong specifically to thermal radiation—rather than conduction, convection, or general circuit analysis?",
      "explanation": "The Stefan–Boltzmann law gives radiative emissive power (scaling with T⁴), emissivity measures how closely a real surface radiates like a blackbody, and a radiation shield uses low-emissivity baffles to block radiative exchange across gaps or vacuum. Every other term belongs to conduction, convection, or general thermal circuit/exchanger analysis.",
      "label": "Thermal radiation concepts",
      "targets": [
        "Stefan–Boltzmann law",
        "emissivity",
        "radiation shield"
      ]
    },
    {
      "id": "exchanger-flow-arrangements",
      "prompt": "Which heat exchanger terms define the relative flow direction of the two fluid streams rather than the physical hardware construction?",
      "explanation": "Counterflow, parallel-flow, and crossflow specify the relative flow directions of the two fluid streams. Shell-and-tube and plate heat exchangers are mechanical hardware constructions that can be piped in different flow arrangements or multi-pass combinations.",
      "label": "Exchanger flow arrangements",
      "targets": [
        "counterflow exchanger",
        "parallel-flow exchanger",
        "crossflow exchanger"
      ]
    },
    {
      "id": "dimensionless-thermal-ratios",
      "prompt": "Which terms on the board are dimensionless ratios comparing two competing thermal effects without physical units?",
      "explanation": "Emissivity (real vs. blackbody emission), Nusselt number (convection vs. fluid conduction), Biot number (internal solid conduction resistance vs. external fluid convection resistance), and fin efficiency (actual vs. ideal isothermal fin heat transfer) are all pure dimensionless ratios. Thermal conductivity, thermal diffusivity, thermal resistance, contact resistance, critical radius of insulation, and log mean temperature difference all carry physical units.",
      "label": "Dimensionless thermal ratios",
      "targets": [
        "emissivity",
        "Nusselt number",
        "Biot number",
        "fin efficiency"
      ]
    },
    {
      "id": "transient-conduction-controls",
      "prompt": "Which two concepts on the board specifically govern how fast a solid's temperature changes over time and whether its interior stays uniform while cooling?",
      "explanation": "Thermal diffusivity (α = k / ρc_p) sets how rapidly a temperature wave propagates through a solid over time, and the Biot number (Bi = hL / k_solid) determines whether internal resistance is small enough for the object to cool uniformly (lumped capacitance) or whether steep transient internal temperature gradients form. Thermal conductivity alone governs steady-state conduction without accounting for stored heat capacity.",
      "label": "What governs transient solid cooling",
      "targets": [
        "thermal diffusivity",
        "Biot number"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "thermodynamics",
        "reason": "Covers the equilibrium laws, entropy, and Carnot engine limits that establish how much energy can move before heat-transfer design determines how fast it moves."
      },
      {
        "id": "mech-kinematics-and-mechanisms",
        "reason": "Explores the companion mechanical-engineering pillar of how joints, linkages, and cams constrain and guide machine motion."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Mechanical Engineers Control the Rate of Heat Flow",
    "summary": "How rate laws, thermal resistance circuits, convective boundary layers, dimensionless ratios, and heat exchanger geometries let engineers control how fast heat moves.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Equilibrium thermodynamics tells you how much energy must leave a hot engine block or enter a chilled room to reach a target state, but it never tells you whether that change takes two seconds or two days. **Heat transfer** answers the rate question—and gives mechanical engineers the tools to speed heat up inside radiators and microprocessors or slow it down inside building walls and cryogenic tanks.\r\n\r\n## Three Rate Laws and the Properties Behind Them\r\n\r\nHeat moves by three physical modes, each governed by its own rate equation. **Fourier's law** describes conduction through solids and stagnant fluids: heat flux is proportional to the temperature gradient and the material's **thermal conductivity** (k). When a solid warms or cools over time rather than at steady state, speed depends not on conductivity alone but on **thermal diffusivity** (α = k / ρc_p), which weighs how easily heat moves against how much energy the material stores per degree.\r\n\r\nAcross a wall touching a moving fluid, **Newton's law of cooling** summarizes the complex fluid mechanics inside a single heat transfer coefficient (h), multiplying the surface-to-fluid temperature difference. Across empty space or transparent gases, the **Stefan–Boltzmann law** shows that radiative power climbs with the fourth power of absolute temperature, scaled by the surface's **emissivity** (ε, from 0 for an ideal reflector to 1 for a blackbody).\r\n\r\n## Thinking in Thermal Circuits\r\n\r\nFor steady heat flow through composite walls, insulated pipes, or electronics packages, engineers rewrite rate laws in the language of **thermal resistance** (ΔT / q). Just as electrical resistors add in series and divide in parallel, conductive layers, convective films, and interfaces combine into a single thermal circuit. Where two machined metal surfaces are bolted together, microscopic roughness traps pockets of air, creating **contact resistance** that engineers reduce with thermal interface paste.\r\n\r\nAdding material does not always reduce heat loss. Around a thin wire or small pipe, wrapping insulation adds conductive resistance but also enlarges the outer surface exposed to air—so below the **critical radius of insulation** (r_cr = k/h for a cylinder), adding insulation actually increases heat loss. Conversely, when a chip or engine cylinder needs to dump heat into slow-moving air, engineers add a **heat sink fin** to multiply surface area. Because temperature falls along a real fin's length under Fourier's law, its **fin efficiency** measures how close its real heat rejection comes to an idealized isothermal blade. Across vacuum gaps where conduction and convection vanish, inserting a shiny, low-emissivity **radiation shield** slashes radiative heat transfer without adding bulk.\r\n\r\n::: {.note .insight}\r\nTwo famous dimensionless numbers look algebraically identical—hL/k—yet ask completely different questions. The **Nusselt number** uses the *fluid's* conductivity (k_fluid) to measure how strongly fluid motion beats stagnant diffusion across the boundary layer; the **Biot number** uses the *solid's* conductivity (k_solid) to test whether an object's interior stays uniform in temperature while its surface cools.\r\n:::\r\n\r\n## Convective Regimes and the Boundary Layer\r\n\r\nIn convective cooling, almost the entire temperature drop occurs inside a thin **thermal boundary layer** hugging the wall. **Natural convection** lets density differences in heated fluid drive gentle buoyancy currents with zero moving parts; **forced convection** uses fans or pumps to scrub the boundary layer thinner and raise the heat transfer coefficient sharply. When even forced single-phase flow is not enough, **nucleate boiling** recruits phase change: tiny vapor bubbles form and detach from the heated wall, absorbing latent heat and mixing the liquid to reach vastly higher heat fluxes.\r\n\r\n## Engineering Heat Exchangers\r\n\r\nIndustrial plants, power stations, and vehicles continuously transfer heat between separate fluid streams in a **heat exchanger**. Three fundamental flow arrangements govern thermal performance: in a **parallel-flow exchanger**, hot and cold fluids enter together and approach a shared intermediate ceiling; in a **counterflow exchanger**, the streams travel in opposite directions so the cold stream can actually exit hotter than the hot stream's outlet; in a **crossflow exchanger**, streams cross perpendicularly as in car radiators. Hardware packaging matches pressure and compactness needs—from a rugged **shell-and-tube exchanger** with internal baffles to a compact **plate heat exchanger** of corrugated sheets. Because stream temperatures vary from inlet to outlet, engineers size area using the **log mean temperature difference** rather than a simple arithmetic average—and add margin for **fouling**, the inevitable buildup of mineral scale or biofilm that introduces extra thermal resistance over service life."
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
      "puzzleId": "mech-heat-transfer-and-thermal-design",
      "puzzleRevision": "fnv1a32:586555cb",
      "board": {
        "width": 980,
        "height": 630
      },
      "nodes": {
        "term:Fourier's law": {
          "x": 663.98,
          "y": 514.38,
          "pinned": false
        },
        "term:Newton's law of cooling": {
          "x": 734.81,
          "y": 369.63,
          "pinned": false
        },
        "term:Stefan–Boltzmann law": {
          "x": 895,
          "y": 440.28,
          "pinned": false
        },
        "term:thermal conductivity": {
          "x": 544.69,
          "y": 607,
          "pinned": false
        },
        "term:emissivity": {
          "x": 784.05,
          "y": 520.27,
          "pinned": false
        },
        "term:thermal diffusivity": {
          "x": 890.13,
          "y": 607,
          "pinned": false
        },
        "term:thermal resistance": {
          "x": 277.05,
          "y": 171.81,
          "pinned": false
        },
        "term:heat sink fin": {
          "x": 359.3,
          "y": 291.2,
          "pinned": false
        },
        "term:contact resistance": {
          "x": 132.29,
          "y": 242.27,
          "pinned": false
        },
        "term:critical radius of insulation": {
          "x": 113.35,
          "y": 47.47,
          "pinned": false
        },
        "term:radiation shield": {
          "x": 299.66,
          "y": 23,
          "pinned": false
        },
        "term:forced convection": {
          "x": 191.66,
          "y": 456.39,
          "pinned": false
        },
        "term:natural convection": {
          "x": 90.06,
          "y": 577.58,
          "pinned": false
        },
        "term:thermal boundary layer": {
          "x": 260.4,
          "y": 607,
          "pinned": false
        },
        "term:nucleate boiling": {
          "x": 72.4,
          "y": 379.91,
          "pinned": false
        },
        "term:counterflow exchanger": {
          "x": 535.95,
          "y": 177.96,
          "pinned": false
        },
        "term:parallel-flow exchanger": {
          "x": 637.85,
          "y": 23,
          "pinned": false
        },
        "term:crossflow exchanger": {
          "x": 457.66,
          "y": 23,
          "pinned": false
        },
        "term:shell-and-tube exchanger": {
          "x": 758.61,
          "y": 175.55,
          "pinned": false
        },
        "term:plate heat exchanger": {
          "x": 863.67,
          "y": 23,
          "pinned": false
        },
        "term:Nusselt number": {
          "x": 405.03,
          "y": 541.16,
          "pinned": false
        },
        "term:Biot number": {
          "x": 242.03,
          "y": 329.48,
          "pinned": false
        },
        "term:fin efficiency": {
          "x": 331.64,
          "y": 421.46,
          "pinned": false
        },
        "term:fouling": {
          "x": 400.57,
          "y": 142.85,
          "pinned": false
        },
        "term:log mean temperature difference": {
          "x": 518.57,
          "y": 388.86,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5506.8,
        "score": 5506.796967603957
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-24T12:45:55.369Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "mech-heat-transfer-and-thermal-design",
      "puzzleRevision": "fnv1a32:586555cb",
      "board": {
        "width": 1230,
        "height": 790
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 496.42,
          "y": 594.61,
          "pinned": true
        },
        "cluster:1": {
          "x": 681.75,
          "y": 190.45,
          "pinned": true
        },
        "cluster:2": {
          "x": 195.32,
          "y": 344.13,
          "pinned": true
        },
        "cluster:3": {
          "x": 1037.67,
          "y": 433.96,
          "pinned": true
        }
      },
      "bridges": {
        "term:Nusselt number": {
          "x": 449.8,
          "y": 391.35,
          "pinned": true
        },
        "term:Biot number": {
          "x": 455.98,
          "y": 293.21,
          "pinned": true
        },
        "term:fin efficiency": {
          "x": 687.06,
          "y": 432.85,
          "pinned": false
        },
        "term:fouling": {
          "x": 898.37,
          "y": 273.55,
          "pinned": false
        },
        "term:log mean temperature difference": {
          "x": 792.47,
          "y": 665.01,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Fourier's law",
          "Newton's law of cooling",
          "Stefan–Boltzmann law",
          "thermal conductivity",
          "emissivity",
          "thermal diffusivity"
        ],
        "cluster:1": [
          "thermal resistance",
          "heat sink fin",
          "contact resistance",
          "critical radius of insulation",
          "radiation shield"
        ],
        "cluster:2": [
          "forced convection",
          "natural convection",
          "thermal boundary layer",
          "nucleate boiling"
        ],
        "cluster:3": [
          "counterflow exchanger",
          "parallel-flow exchanger",
          "crossflow exchanger",
          "shell-and-tube exchanger",
          "plate heat exchanger"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Fourier's law",
          "thermal conductivity",
          "Newton's law of cooling",
          "Stefan–Boltzmann law",
          "thermal diffusivity",
          "emissivity"
        ],
        "cluster:1": [
          "radiation shield",
          "contact resistance",
          "critical radius of insulation",
          "thermal resistance",
          "heat sink fin"
        ],
        "cluster:2": [
          "forced convection",
          "thermal boundary layer",
          "natural convection",
          "nucleate boiling"
        ],
        "cluster:3": [
          "crossflow exchanger",
          "counterflow exchanger",
          "shell-and-tube exchanger",
          "parallel-flow exchanger",
          "plate heat exchanger"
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
        "totalLength": 1532.0272992612638
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:40:17.663Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "mech-heat-transfer-and-thermal-design",
      "puzzleRevision": "fnv1a32:586555cb",
      "board": {
        "width": 1230,
        "height": 790
      },
      "nodes": {
        "term:Fourier's law": {
          "x": 987.11,
          "y": 270.56
        },
        "term:Newton's law of cooling": {
          "x": 1089.98,
          "y": 88.05
        },
        "term:Stefan–Boltzmann law": {
          "x": 1113.7,
          "y": 154.83
        },
        "term:thermal conductivity": {
          "x": 748.08,
          "y": 314.06
        },
        "term:emissivity": {
          "x": 1047.52,
          "y": 214.78
        },
        "term:thermal diffusivity": {
          "x": 1002.8,
          "y": 38.21
        },
        "term:thermal resistance": {
          "x": 778.59,
          "y": 531.46
        },
        "term:heat sink fin": {
          "x": 906.32,
          "y": 440.98
        },
        "term:contact resistance": {
          "x": 1102.06,
          "y": 659.7
        },
        "term:critical radius of insulation": {
          "x": 851.34,
          "y": 653.76
        },
        "term:radiation shield": {
          "x": 1091.42,
          "y": 389.56
        },
        "term:forced convection": {
          "x": 425.03,
          "y": 710.95
        },
        "term:natural convection": {
          "x": 229.49,
          "y": 709.81
        },
        "term:thermal boundary layer": {
          "x": 97.03,
          "y": 467.22
        },
        "term:nucleate boiling": {
          "x": 134.05,
          "y": 629.23
        },
        "term:counterflow exchanger": {
          "x": 496.35,
          "y": 155.77
        },
        "term:parallel-flow exchanger": {
          "x": 379.29,
          "y": 102
        },
        "term:crossflow exchanger": {
          "x": 347.39,
          "y": 386.63
        },
        "term:shell-and-tube exchanger": {
          "x": 220.6,
          "y": 306.79
        },
        "term:plate heat exchanger": {
          "x": 208,
          "y": 143.86
        },
        "term:Nusselt number": {
          "x": 103.8,
          "y": 37.95
        },
        "term:Biot number": {
          "x": 555.7,
          "y": 597.93
        },
        "term:fin efficiency": {
          "x": 905.23,
          "y": 356.48
        },
        "term:fouling": {
          "x": 512.41,
          "y": 455.36
        },
        "term:log mean temperature difference": {
          "x": 593.51,
          "y": 239.71
        },
        "cluster:0": {
          "x": 742.13,
          "y": 34.61
        },
        "cluster:1": {
          "x": 1046.68,
          "y": 537.01
        },
        "cluster:2": {
          "x": 325.29,
          "y": 553.36
        },
        "cluster:3": {
          "x": 313.42,
          "y": 210.71
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:39:39.077Z"
    }
  },
  "board": {
    "sizeFactor": 1.25,
    "source": "author",
    "savedAt": "2026-12-27T09:40:22.528Z",
    "bridgePreconnect": true,
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
