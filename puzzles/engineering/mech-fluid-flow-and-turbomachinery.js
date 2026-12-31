// Generated from content/puzzles/mech-fluid-flow-and-turbomachinery.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "mech-fluid-flow-and-turbomachinery",
  "title": "Moving and Harvesting Fluids — Pipe Flow, Pumps, and Turbines",
  "category": "engineering",
  "subcategories": {
    "engineering": "mechanical-engineering"
  },
  "info": {
    "text": "Moving liquids and gases through pipes—or harvesting work from them—means balancing ideal pressure-velocity trade-offs against viscous losses, rotor angular momentum, and destructive pressure transients.",
    "citations": [
      {
        "title": "Fluid Mechanics, 9th ed.",
        "author": "Frank M. White and Henry Xue",
        "publisher": "McGraw Hill",
        "year": "2021"
      },
      {
        "title": "Munson, Young and Okiishi's Fundamentals of Fluid Mechanics, 9th ed.",
        "author": "Andrew L. Gerhart, John I. Hochstein, and Philip M. Gerhart",
        "publisher": "Wiley",
        "year": "2020"
      },
      {
        "title": "Pipe flow",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Pipe_flow"
      },
      {
        "title": "Pump",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Pump"
      },
      {
        "title": "Turbine",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Turbine"
      },
      {
        "title": "Flow measurement",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Flow_measurement"
      },
      {
        "title": "Cavitation",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Cavitation"
      }
    ]
  },
  "clusters": [
    {
      "id": "pipeflow",
      "name": "Pipe Flow & Viscous Losses",
      "color": "teal",
      "fact": "Viscosity locks fluid to solid pipe walls and governs whether flow glides in orderly layers or churns into turbulent eddies, turning useful mechanical pressure into irreversible friction and fitting losses.",
      "terms": [
        "laminar flow",
        "turbulent flow",
        "Reynolds number",
        "Darcy friction factor",
        "minor loss",
        "no-slip condition"
      ],
      "seeds": [
        "laminar flow",
        "turbulent flow"
      ],
      "termInfo": {
        "Darcy friction factor": {
          "text": "A dimensionless wall-friction coefficient (read from the Moody chart using Reynolds number and pipe roughness) used to calculate major head loss along straight pipe runs.",
          "links": [
            {
              "href": "wiki:Darcy friction factor formulae"
            }
          ]
        },
        "Reynolds number": {
          "text": "The dimensionless ratio of inertial forces to viscous forces (Re = ρVD/μ) that predicts whether flow stays smooth and laminar or breaks down into turbulence.",
          "links": [
            {
              "href": "wiki:Reynolds number"
            }
          ]
        },
        "laminar flow": {
          "text": "Orderly, layered viscous flow at low Reynolds number where fluid glides along parallel streamlines with no macroscopic eddy mixing.",
          "links": [
            {
              "href": "wiki:Laminar flow"
            }
          ]
        },
        "minor loss": {
          "text": "Local irreversible head loss produced by eddies and flow separation through pipe bends, tees, valves, entrances, and sudden expansions or contractions.",
          "links": [
            {
              "href": "wiki:Minor losses in pipe flow"
            }
          ]
        },
        "no-slip condition": {
          "text": "The viscous boundary rule that fluid touching a solid wall moves at the exact velocity of the wall—zero relative slip—creating velocity gradients and wall shear stress.",
          "links": [
            {
              "href": "wiki:No-slip condition"
            }
          ]
        },
        "turbulent flow": {
          "text": "Chaotic, eddying flow at high Reynolds number that mixes momentum across the pipe, flattens the velocity profile, and sharply increases wall friction.",
          "links": [
            {
              "href": "wiki:Turbulence"
            }
          ]
        }
      },
      "info": {
        "text": "Internal viscous fluid regimes and the wall-friction and fitting losses that resist flow through conduits.",
        "links": [
          {
            "href": "wiki:Pipe flow"
          }
        ]
      }
    },
    {
      "id": "pumps",
      "name": "Pumps — Energizing Flow",
      "color": "blue",
      "fact": "Pumps invest shaft work into a fluid to overcome gravity and pipe friction, choosing between continuous spinning impellers for high flow and trapped-volume chambers for high pressure or metering accuracy.",
      "terms": [
        "centrifugal pump",
        "positive-displacement pump",
        "axial-flow pump",
        "multi-stage pump"
      ],
      "seeds": [
        "centrifugal pump",
        "positive-displacement pump"
      ],
      "termInfo": {
        "axial-flow pump": {
          "text": "A propeller-style rotodynamic pump pushing fluid parallel to its shaft to move very large flow rates against low pressure head.",
          "links": [
            {
              "href": "wiki:Axial-flow pump"
            }
          ]
        },
        "centrifugal pump": {
          "text": "A radial-flow rotodynamic pump whose spinning impeller flings liquid outward into an expanding volute casing that converts velocity into pressure head.",
          "links": [
            {
              "href": "wiki:Centrifugal pump"
            }
          ]
        },
        "multi-stage pump": {
          "text": "A pump stacking two or more impellers in series on a single shaft so each stage adds pressure head sequentially for deep wells or boiler feedwater.",
          "links": [
            {
              "href": "wiki:Centrifugal pump"
            }
          ]
        },
        "positive-displacement pump": {
          "text": "A gear, piston, or diaphragm pump that traps and expels a fixed fluid volume each cycle, sustaining high discharge pressure even at low flow rates.",
          "links": [
            {
              "href": "wiki:Pump"
            }
          ]
        }
      },
      "info": {
        "text": "Mechanical devices that transfer shaft energy into a liquid to raise its pressure head and drive flow.",
        "links": [
          {
            "href": "wiki:Pump"
          }
        ]
      }
    },
    {
      "id": "turbines",
      "name": "Turbines — Harvesting Work",
      "color": "amber",
      "fact": "Turbines reverse the pumping bargain, extracting pressure drop and momentum from falling water or expanding hot gas to turn generators, shafts, and compressors across widely different heads and flow rates.",
      "terms": [
        "Pelton wheel",
        "Francis turbine",
        "Kaplan turbine",
        "draft tube",
        "gas turbine"
      ],
      "seeds": [
        "Pelton wheel",
        "Francis turbine"
      ],
      "termInfo": {
        "Francis turbine": {
          "text": "A submerged inward-flow hydraulic reaction turbine suited to medium heads, extracting energy from both water pressure drop and velocity deflection across its runner.",
          "links": [
            {
              "href": "wiki:Francis turbine"
            }
          ]
        },
        "Kaplan turbine": {
          "text": "An axial-flow hydraulic reaction turbine with adjustable propeller blades that maintain high efficiency at low head across varying river flow rates.",
          "links": [
            {
              "href": "wiki:Kaplan turbine"
            }
          ]
        },
        "Pelton wheel": {
          "text": "A high-head hydraulic impulse turbine whose nozzle converts all pressure head into a fast atmospheric jet striking split buckets around the wheel rim.",
          "links": [
            {
              "href": "wiki:Pelton wheel"
            }
          ]
        },
        "draft tube": {
          "text": "An expanding diffuser conduit beneath a submerged reaction turbine that slows leaving water to recover exit kinetic energy as additional working head.",
          "links": [
            {
              "href": "wiki:Draft tube"
            }
          ]
        },
        "gas turbine": {
          "text": "A continuous-flow turbomachine that expands hot pressurized combustion gas across stationary nozzle vanes and rotating blades to produce shaft power or jet thrust.",
          "links": [
            {
              "href": "wiki:Gas-turbine engine"
            }
          ]
        }
      },
      "info": {
        "text": "Fluid machines and recovery passages engineered to harvest mechanical shaft work from moving water or expanding gas.",
        "links": [
          {
            "href": "wiki:Turbine"
          }
        ]
      }
    },
    {
      "id": "measurement",
      "name": "Flow Metering & Control",
      "color": "magenta",
      "fact": "Engineers monitor and regulate closed piping systems by converting local velocity changes into readable pressure differences and by using valves to prevent reversal or inject controlled resistance.",
      "terms": [
        "Venturi meter",
        "orifice plate",
        "Pitot tube",
        "check valve",
        "throttling valve"
      ],
      "seeds": [
        "Venturi meter",
        "orifice plate"
      ],
      "termInfo": {
        "Pitot tube": {
          "text": "A slender forward-facing probe that brings a streamline to rest at its tip, comparing stagnation and static pressure to measure local flow velocity.",
          "links": [
            {
              "href": "wiki:Pitot tube"
            }
          ]
        },
        "Venturi meter": {
          "text": "A smoothly contoured converging-diverging pipe throat that measures flow rate from its throat pressure drop while recovering nearly all pressure in its gentle exit cone.",
          "links": [
            {
              "href": "wiki:Venturi effect"
            }
          ]
        },
        "check valve": {
          "text": "A self-acting one-way valve that opens under forward pressure and closes automatically to prevent destructive reverse flow through a pump or line.",
          "links": [
            {
              "href": "wiki:Check valve"
            }
          ]
        },
        "orifice plate": {
          "text": "A thin, sharp-edged concentric plate clamped between pipe flanges to meter flow via pressure drop—compact and inexpensive, but creating high permanent head loss.",
          "links": [
            {
              "href": "wiki:Orifice plate"
            }
          ]
        },
        "throttling valve": {
          "text": "An adjustable restriction—such as a globe or butterfly valve—that deliberately introduces controlled minor loss to shift the system curve and reduce flow rate.",
          "links": [
            {
              "href": "wiki:Control valve"
            }
          ]
        }
      },
      "info": {
        "text": "Inline meters and valves that measure fluid velocity or flow rate and regulate direction and discharge.",
        "links": [
          {
            "href": "wiki:Flow measurement"
          }
        ]
      }
    },
    {
      "id": "hazards",
      "name": "Hydraulic Hazards",
      "color": "olive",
      "fact": "Real fluid networks fail when local pressure dips low enough to boil cold liquid, when rapid valve closure launches acoustic pressure shocks, or when starved rotors fall into violent flow reversal.",
      "terms": [
        "cavitation",
        "water hammer",
        "pump surge"
      ],
      "seeds": [
        "cavitation",
        "water hammer"
      ],
      "termInfo": {
        "cavitation": {
          "text": "Formation of vapor bubbles where local liquid pressure falls below vapor pressure, followed by violent implosion in higher-pressure zones that pits metal impellers and runners.",
          "links": [
            {
              "href": "wiki:Cavitation"
            }
          ]
        },
        "pump surge": {
          "text": "Low-flow instability in rotodynamic pumps and compressors where adverse pressure gradients stall the blades and cause periodic violent flow reversal.",
          "links": [
            {
              "href": "wiki:Surge in compressors"
            }
          ]
        },
        "water hammer": {
          "text": "A sharp acoustic pressure surge launched along a pipe when a fast-closing valve or sudden pump trip abruptly halts a moving liquid column.",
          "links": [
            {
              "href": "wiki:Hydraulic shock"
            }
          ]
        }
      },
      "info": {
        "text": "Destructive phase-change, pressure-shock, and instability regimes that bound safe pump and pipe operation.",
        "links": [
          {
            "href": "wiki:Cavitation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bernoullis-equation",
      "term": "Bernoulli's equation",
      "clusters": [
        0,
        3
      ],
      "fact": "Balancing pressure energy, kinetic energy, and elevation along a streamline explains how a Venturi throat, orifice plate, or Pitot tube converts a local velocity change into a measurable pressure difference before viscous losses erode the ideal trade-off.",
      "info": {
        "text": "The inviscid energy balance relating static pressure, dynamic velocity head, and elevation along a fluid streamline.",
        "links": [
          {
            "href": "wiki:Bernoulli's principle"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "Venturi meter"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "operating-point",
      "term": "operating point",
      "clusters": [
        0,
        1
      ],
      "fact": "Neither a pump nor a pipe network sets the flow rate alone: the actual flow settles at the operating point where the pump's falling head-capacity curve intersects the piping system's rising static-lift and friction-loss curve.",
      "info": {
        "text": "The equilibrium flow rate and head where a pump's performance curve intersects the piping network's system resistance curve.",
        "links": [
          {
            "href": "wiki:Pump"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "centrifugal pump"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "npsh",
      "term": "NPSH",
      "clusters": [
        1,
        4
      ],
      "fact": "Net positive suction head measures the pressure margin keeping liquid above its vapor pressure at a pump inlet; whenever available margin drops below what the spinning impeller requires, cavitation erupts inside the pump eye.",
      "info": {
        "text": "Net Positive Suction Head (NPSH): the suction-side pressure head margin above a liquid's vapor pressure needed to avoid cavitation.",
        "links": [
          {
            "href": "wiki:Net positive suction head"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "centrifugal pump",
        "cavitation"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 4
      }
    },
    {
      "id": "euler-turbomachine-equation",
      "term": "Euler turbomachine equation",
      "clusters": [
        1,
        2
      ],
      "fact": "Relating shaft torque directly to the change in fluid angular momentum across a rotating bladed wheel, Euler's turbomachine equation unifies pumps (which add swirl to fluid) and turbines (which extract swirl from fluid) under a single sign reversal.",
      "info": {
        "text": "The angular-momentum balance linking shaft work in any rotodynamic pump or turbine to the change in tangential fluid velocity across its rotor.",
        "links": [
          {
            "href": "wiki:Euler's pump and turbine equation"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "centrifugal pump",
        "Francis turbine"
      ]
    },
    {
      "id": "flow-separation",
      "term": "flow separation",
      "clusters": [
        0,
        4
      ],
      "fact": "When an adverse pressure gradient peels a viscous boundary layer away from a curved pipe bend, diffuser, or impeller blade, swirling wake eddies escalate local head loss and can trigger rotating stall or pump surge.",
      "info": {
        "text": "Detachment of a fluid boundary layer from a solid surface under an adverse pressure gradient, producing energy-dissipating wakes and stall.",
        "links": [
          {
            "href": "wiki:Flow separation"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "minor loss",
        "pump surge"
      ]
    }
  ],
  "lenses": [
    {
      "id": "reaction-hydraulic-turbines",
      "prompt": "Which hydraulic turbines run completely submerged in pressurized water as reaction turbines, extracting energy from both pressure drop and momentum change across the runner?",
      "explanation": "Francis and Kaplan turbines are submerged hydraulic reaction turbines whose runners extract energy from both pressure drop and velocity change across the blades. A Pelton wheel is an impulse turbine hit by a free jet at atmospheric pressure, a gas turbine expands compressible hot gas rather than liquid water, and a draft tube is the exit recovery diffuser beneath a reaction runner rather than a turbine itself.",
      "label": "Hydraulic reaction turbines",
      "targets": [
        "Francis turbine",
        "Kaplan turbine"
      ]
    },
    {
      "id": "pressure-differential-meters",
      "prompt": "Which devices infer flow rate or local velocity by measuring a pressure difference created by accelerating or stopping the fluid?",
      "explanation": "Venturi meters, orifice plates, and Pitot tubes all apply Bernoulli's pressure-velocity trade-off to infer flow rate or local velocity from a measured pressure difference. Check valves prevent backflow and throttling valves regulate discharge by adding controlled head loss rather than measuring flow.",
      "label": "Pressure-differential flow meters",
      "targets": [
        "Venturi meter",
        "orifice plate",
        "Pitot tube"
      ]
    },
    {
      "id": "liquid-phase-and-shock-limits",
      "prompt": "Which hydraulic phenomena and margins on the board occur specifically in liquids—either because a liquid flashes into vapor under low pressure or slams to a stop as a nearly incompressible column?",
      "explanation": "Cavitation occurs when local liquid pressure drops below vapor pressure and vapor bubbles form and implode; NPSH is the suction-side pressure margin keeping a liquid safely above vapor pressure; and water hammer is the acoustic pressure shock created when a nearly incompressible liquid column halts abruptly. Pump surge and flow separation occur in both liquid pumps and gas compressors.",
      "label": "Liquid-specific hazards & margins",
      "targets": [
        "cavitation",
        "NPSH",
        "water hammer"
      ]
    },
    {
      "id": "separation-and-local-loss",
      "prompt": "Which terms on the board explain or deliberately exploit local irreversible pressure loss created when flow separates around an obstruction or sharp constriction in a pipe?",
      "explanation": "Minor loss quantifies the local irreversible energy drop at fittings and constrictions; flow separation is the boundary-layer detachment whose swirling wakes generate that loss; an orifice plate meters flow via a sharp constriction that suffers steep unrecovered separation loss; and a throttling valve deliberately injects controlled minor loss to regulate flow. Darcy friction factor measures distributed straight-pipe wall friction rather than local separation, and a Venturi meter is smoothly contoured specifically to avoid separation and recover pressure.",
      "label": "Local separation & throttling loss",
      "targets": [
        "minor loss",
        "flow separation",
        "orifice plate",
        "throttling valve"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "mech-heat-transfer-and-thermal-design",
        "reason": "Connects fluid velocity, boundary layers, and pipe flow directly into convective heat transfer and heat-exchanger pressure-drop trade-offs."
      },
      {
        "id": "moving-the-power",
        "reason": "Shows how the shaft torque produced by turbines—or required to spin pumps—is transmitted across couplings, shafts, gears, and bearings."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Mechanical Engineers Move, Meter, and Harvest Energy from Fluids",
    "summary": "How viscous pipe losses, Bernoulli flow metering, Euler's turbomachine equation, pump-system matching, and hydraulic hazards govern engineered fluid systems.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Whenever a water main feeds a city, a coolant loop chills an engine, or a hydroelectric dam spins a generator, mechanical engineers are solving two paired problems: how much energy a real fluid loses while moving through pipes, and how a rotating machine either invests work into that fluid or harvests work out of it.\r\n\r\n## Viscosity, Regimes, and Pipe Losses\r\n\r\nReal fluids stick to solid walls: under the **no-slip condition**, the layer of fluid directly touching a pipe wall has zero velocity relative to the wall, creating shear stress across the flow. Whether that viscous shear keeps the fluid gliding smoothly in **laminar flow** or lets inertial disturbances erupt into swirling **turbulent flow** is predicted by the dimensionless **Reynolds number** (Re = ρVD/μ).\r\n\r\nAlong straight stretches of pipe, wall friction steadily drains mechanical energy as major head loss, quantified by the **Darcy friction factor** (determined from the Reynolds number and relative pipe roughness on the Moody chart). Every bend, tee, entrance, or valve adds **minor loss**—local energy dissipated in swirling eddies wherever abrupt geometry triggers **flow separation**, pulling the boundary layer away from the wall.\r\n\r\n## Measuring and Throttling Flow\r\n\r\nIdealized **Bernoulli's equation** shows that where fluid speeds up along a streamline, static pressure drops—and where fluid slows down, static pressure rises. Flow meters exploit that trade-off directly: a **Pitot tube** brings a streamline to a dead stop to read local velocity from stagnation pressure; a **Venturi meter** narrows the pipe smoothly to create a readable throat pressure drop and then expands gently to recover almost all that pressure; an **orifice plate** achieves a simpler, cheaper pressure drop across a sharp-edged ring, sacrificing permanent head to wake separation downstream. To regulate discharge, a **throttling valve** deliberately introduces controlled minor loss, while a **check valve** automatically blocks reverse flow.\r\n\r\n## Pumps and Turbines: One Momentum Law, Two Signs\r\n\r\nRotodynamic pumps and turbines are mirror images governed by the **Euler turbomachine equation**, which links shaft torque directly to the change in fluid angular momentum across a spinning rotor.\r\n\r\n**Pumps** add energy to fluid. A **centrifugal pump** accelerates liquid radially through an impeller and slows it inside a spiral volute to build pressure head; stacking impellers in series creates a **multi-stage pump** for very high pressures; an **axial-flow pump** pushes huge volumes parallel to the shaft at low head. When an application demands steady metered volume or high pressure regardless of discharge resistance, a **positive-displacement pump** (gear, piston, or diaphragm) traps and forces fixed fluid pockets each cycle. In any piping network, actual discharge settles at the **operating point** where the pump's falling head curve crosses the pipe network's rising resistance curve.\r\n\r\n**Turbines** reverse the exchange to harvest shaft work. At high mountain heads, a **Pelton wheel** acts as an impulse turbine, converting all water pressure into a fast atmospheric jet striking split buckets. At medium and low heads, submerged reaction turbines—the inward-flow **Francis turbine** and adjustable-blade axial **Kaplan turbine**—extract both pressure drop and momentum change, using an expanding **draft tube** below the runner to recover exit kinetic energy into extra working head. In power plants and jet engines, a **gas turbine** applies the same bladed momentum exchange to hot, expanding compressible gas.\r\n\r\n::: {.note .insight}\r\nYou can boil cold water without adding a single degree of heat: accelerate a liquid fast enough through a pump eye or tight constriction and local pressure drops below vapor pressure, triggering **cavitation**.\r\n:::\r\n\r\n## Hydraulic Hazards That Break Hardware\r\n\r\nReal fluid systems face three signature mechanical hazards. If suction-side pressure margin—measured as **NPSH** (Net Positive Suction Head)—drops below what an impeller needs, vapor bubbles form and then implode violently in higher-pressure zones, pitting hard steel through **cavitation**. Slamming a valve shut stops a dense liquid column almost instantaneously, launching an acoustic pressure shock wave—**water hammer**—that can burst pipes and fittings. Finally, throttling a rotodynamic pump or compressor too far back at low flow pushes blades past **flow separation** into **pump surge**, a rhythmic stall-and-reversal oscillation that hammers both rotor and piping."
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
      "puzzleId": "mech-fluid-flow-and-turbomachinery",
      "puzzleRevision": "fnv1a32:fd6895ec",
      "board": {
        "width": 1090,
        "height": 700
      },
      "nodes": {
        "term:laminar flow": {
          "x": 226.7,
          "y": 307.72,
          "pinned": false
        },
        "term:turbulent flow": {
          "x": 336.07,
          "y": 237.67,
          "pinned": false
        },
        "term:Reynolds number": {
          "x": 292.97,
          "y": 105.17,
          "pinned": false
        },
        "term:Darcy friction factor": {
          "x": 148.63,
          "y": 177.37,
          "pinned": false
        },
        "term:minor loss": {
          "x": 321.76,
          "y": 376.44,
          "pinned": false
        },
        "term:no-slip condition": {
          "x": 89.94,
          "y": 334.46,
          "pinned": false
        },
        "term:centrifugal pump": {
          "x": 584.82,
          "y": 345.33,
          "pinned": false
        },
        "term:positive-displacement pump": {
          "x": 705.48,
          "y": 479.3,
          "pinned": false
        },
        "term:axial-flow pump": {
          "x": 704.24,
          "y": 261.98,
          "pinned": false
        },
        "term:multi-stage pump": {
          "x": 824.61,
          "y": 343.97,
          "pinned": false
        },
        "term:Pelton wheel": {
          "x": 721.39,
          "y": 130.04,
          "pinned": false
        },
        "term:Francis turbine": {
          "x": 642.48,
          "y": 23,
          "pinned": false
        },
        "term:Kaplan turbine": {
          "x": 829.81,
          "y": 201.57,
          "pinned": false
        },
        "term:draft tube": {
          "x": 769.22,
          "y": 23,
          "pinned": false
        },
        "term:gas turbine": {
          "x": 867.72,
          "y": 80.63,
          "pinned": false
        },
        "term:Venturi meter": {
          "x": 198.65,
          "y": 608.81,
          "pinned": false
        },
        "term:orifice plate": {
          "x": 309.12,
          "y": 677,
          "pinned": false
        },
        "term:Pitot tube": {
          "x": 99.39,
          "y": 677,
          "pinned": false
        },
        "term:check valve": {
          "x": 309.21,
          "y": 553.6,
          "pinned": false
        },
        "term:throttling valve": {
          "x": 72.4,
          "y": 549.98,
          "pinned": false
        },
        "term:cavitation": {
          "x": 546.19,
          "y": 505.31,
          "pinned": false
        },
        "term:water hammer": {
          "x": 599.86,
          "y": 609.6,
          "pinned": false
        },
        "term:pump surge": {
          "x": 477.17,
          "y": 592.24,
          "pinned": false
        },
        "term:Bernoulli's equation": {
          "x": 202.46,
          "y": 454.51,
          "pinned": false
        },
        "term:operating point": {
          "x": 439.93,
          "y": 330.57,
          "pinned": false
        },
        "term:NPSH": {
          "x": 505.38,
          "y": 422.75,
          "pinned": false
        },
        "term:Euler turbomachine equation": {
          "x": 536.12,
          "y": 168.49,
          "pinned": false
        },
        "term:flow separation": {
          "x": 408.19,
          "y": 469.5,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4781.21,
        "score": 4781.214501405293
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-24T13:08:15.202Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "mech-fluid-flow-and-turbomachinery",
      "puzzleRevision": "fnv1a32:fd6895ec",
      "board": {
        "width": 1090,
        "height": 700
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 588.79,
          "y": 157.62,
          "pinned": false
        },
        "cluster:1": {
          "x": 264.71,
          "y": 507.73,
          "pinned": false
        },
        "cluster:2": {
          "x": 754.44,
          "y": 532.49,
          "pinned": false
        },
        "cluster:3": {
          "x": 954.73,
          "y": 316.11,
          "pinned": false
        },
        "cluster:4": {
          "x": 162.33,
          "y": 276.05,
          "pinned": false
        }
      },
      "bridges": {
        "term:Bernoulli's equation": {
          "x": 823.8,
          "y": 111.22,
          "pinned": false
        },
        "term:operating point": {
          "x": 426.75,
          "y": 360.68,
          "pinned": false
        },
        "term:NPSH": {
          "x": 117.44,
          "y": 431.69,
          "pinned": false
        },
        "term:Euler turbomachine equation": {
          "x": 498.86,
          "y": 494.24,
          "pinned": false
        },
        "term:flow separation": {
          "x": 355.76,
          "y": 236.63,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "laminar flow",
          "turbulent flow",
          "Reynolds number",
          "Darcy friction factor",
          "minor loss",
          "no-slip condition"
        ],
        "cluster:1": [
          "centrifugal pump",
          "positive-displacement pump",
          "axial-flow pump",
          "multi-stage pump"
        ],
        "cluster:2": [
          "Pelton wheel",
          "Francis turbine",
          "Kaplan turbine",
          "draft tube",
          "gas turbine"
        ],
        "cluster:3": [
          "Venturi meter",
          "orifice plate",
          "Pitot tube",
          "check valve",
          "throttling valve"
        ],
        "cluster:4": [
          "cavitation",
          "water hammer",
          "pump surge"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "laminar flow",
          "Reynolds number",
          "Darcy friction factor",
          "no-slip condition",
          "turbulent flow",
          "minor loss"
        ],
        "cluster:1": [
          "centrifugal pump",
          "positive-displacement pump",
          "multi-stage pump",
          "axial-flow pump"
        ],
        "cluster:2": [
          "draft tube",
          "Pelton wheel",
          "Francis turbine",
          "Kaplan turbine",
          "gas turbine"
        ],
        "cluster:3": [
          "check valve",
          "Venturi meter",
          "throttling valve",
          "orifice plate",
          "Pitot tube"
        ],
        "cluster:4": [
          "pump surge",
          "water hammer",
          "cavitation"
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
        "totalLength": 1412.9860881142681
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-24T13:08:15.236Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "mech-fluid-flow-and-turbomachinery",
      "puzzleRevision": "fnv1a32:fd6895ec",
      "board": {
        "width": 1090,
        "height": 700
      },
      "nodes": {
        "term:laminar flow": {
          "x": 536.74,
          "y": 678
        },
        "term:turbulent flow": {
          "x": 405.64,
          "y": 678
        },
        "term:Reynolds number": {
          "x": 263.87,
          "y": 678
        },
        "term:Darcy friction factor": {
          "x": 98.74,
          "y": 667.16
        },
        "term:minor loss": {
          "x": 568.52,
          "y": 509.27
        },
        "term:no-slip condition": {
          "x": 208.7,
          "y": 535.38
        },
        "term:centrifugal pump": {
          "x": 417.25,
          "y": 349.53
        },
        "term:positive-displacement pump": {
          "x": 101.9,
          "y": 381.96
        },
        "term:axial-flow pump": {
          "x": 74.21,
          "y": 202.74
        },
        "term:multi-stage pump": {
          "x": 132.89,
          "y": 65.39
        },
        "term:Pelton wheel": {
          "x": 401.32,
          "y": 22
        },
        "term:Francis turbine": {
          "x": 282.56,
          "y": 66.2
        },
        "term:Kaplan turbine": {
          "x": 550.99,
          "y": 22
        },
        "term:draft tube": {
          "x": 677.97,
          "y": 22
        },
        "term:gas turbine": {
          "x": 792.45,
          "y": 39.81
        },
        "term:Venturi meter": {
          "x": 679.99,
          "y": 456.84
        },
        "term:orifice plate": {
          "x": 921.19,
          "y": 363.99
        },
        "term:Pitot tube": {
          "x": 990.25,
          "y": 477.45
        },
        "term:check valve": {
          "x": 947.05,
          "y": 621.42
        },
        "term:throttling valve": {
          "x": 823.55,
          "y": 678
        },
        "term:cavitation": {
          "x": 685.34,
          "y": 334.45
        },
        "term:water hammer": {
          "x": 983.37,
          "y": 223.91
        },
        "term:pump surge": {
          "x": 797.35,
          "y": 356.1
        },
        "term:Bernoulli's equation": {
          "x": 673.55,
          "y": 611.02
        },
        "term:operating point": {
          "x": 278.78,
          "y": 399.64
        },
        "term:NPSH": {
          "x": 552,
          "y": 267.97
        },
        "term:Euler turbomachine equation": {
          "x": 442.35,
          "y": 165.64
        },
        "term:flow separation": {
          "x": 563.37,
          "y": 379.24
        },
        "cluster:0": {
          "x": 406.15,
          "y": 527.29
        },
        "cluster:1": {
          "x": 243.07,
          "y": 232.8
        },
        "cluster:2": {
          "x": 661.14,
          "y": 171.09
        },
        "cluster:3": {
          "x": 837.06,
          "y": 506.49
        },
        "cluster:4": {
          "x": 840.29,
          "y": 226.22
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-24T13:08:15.260Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "auto",
    "savedAt": "2026-12-24T13:08:15.169Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
