// Generated from content/puzzles/moving-the-power.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "moving-the-power",
  "title": "Moving the Power — How Machines Carry Torque",
  "category": "engineering",
  "subcategories": {
    "engineering": "mechanical-engineering"
  },
  "info": {
    "text": "How a machine moves rotary power from a motor to the work: the quantities the flow is measured in, and the element families that transform it (gears), conduct it (shafts and couplings), wrap it across distance (belts and chains), support it (bearings), and engage it on demand (clutches and brakes).",
    "citations": [
      {
        "title": "Machine element",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Machine_element"
      },
      {
        "title": "Torque",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Torque"
      },
      {
        "title": "Gear",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Gear"
      },
      {
        "title": "Coupling",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Coupling"
      },
      {
        "title": "Belt (mechanical)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Belt_(mechanical)"
      },
      {
        "title": "Bearing (mechanical)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Bearing_(mechanical)"
      },
      {
        "title": "Clutch",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Clutch"
      },
      {
        "title": "Flywheel",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Flywheel"
      }
    ]
  },
  "clusters": [
    {
      "id": "currency",
      "name": "The Currency of Turning",
      "color": "teal",
      "fact": "Power flowing through a spinning shaft is measured as torque times angular speed, and every stage of a machine transforms, carries, or interrupts exactly that product. The one quantity that resists changes in rotation is moment of inertia.",
      "terms": [
        "torque",
        "power",
        "angular speed",
        "moment of inertia"
      ],
      "seeds": [
        "torque",
        "power"
      ],
      "termInfo": {
        "angular speed": "How fast something turns, in radians per second or rpm. In the torque–speed trade it is the half that gearing gives up or gains.",
        "moment of inertia": "A body's resistance to change in its rotation — the rotary analog of mass. Mass banked in a flywheel stores E = ½Iω², which is why a flywheel smooths a surging input and can deliver bursts of power far above what its source could supply alone.",
        "power": "The rate of doing work — for rotation, P = τ·ω. Power is what stays (nearly) constant through a gearbox: the trade only reshuffles it between torque and speed.",
        "torque": "The twisting counterpart of force: a push applied about an axis, τ = r × F. A newton-metre is dimensionally a joule but never called one — torque is a tendency to turn, not energy delivered."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Torque",
            "label": "Torque — the twisting currency and its relation to power"
          }
        ]
      }
    },
    {
      "id": "gears",
      "name": "Trading Speed for Torque",
      "color": "blue",
      "fact": "Meshed gears exchange rotational speed for torque in inverse proportion to their tooth counts, passing power through nearly unchanged. Tooth geometry picks the job: parallel shafts, quiet high speed, a right-angle turn, or an extreme reduction.",
      "terms": [
        "spur gear",
        "bevel gear",
        "helical gear",
        "worm gear"
      ],
      "seeds": [
        "spur gear",
        "bevel gear"
      ],
      "termInfo": {
        "bevel gear": "Cone-shaped teeth that turn the drive through an angle, usually 90°. Equal-size right-angle pairs are called miter gears.",
        "helical gear": "Angled teeth that engage gradually, point by point, running smoothly and quietly at speed. The price is axial thrust along the shaft, unless mirror-paired herringbone teeth cancel it.",
        "spur gear": "Straight teeth cut parallel to the axis. Simple, strong, no axial thrust — but the teeth meet full-width at once, so spur pairs grow noisy at high speed.",
        "worm gear": "A screw-like worm driving a wheel: ratios from about 10:1 to 500:1 in one compact stage, and some sets are self-locking — the wheel cannot back-drive the worm. Sliding contact makes them run hot and less efficient."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Gear",
            "label": "Gear — types, geometry, and the torque–speed trade"
          }
        ]
      }
    },
    {
      "id": "shafts",
      "name": "Conducting Rotation Across the Gap",
      "color": "amber",
      "fact": "Rigid members carry torque from one component to the next. Couplings join shaft ends and forgive slight misalignment; universal joints bridge steeper angles, at the cost of a slightly uneven rotation rate unless constant-velocity designs are used.",
      "terms": [
        "drive shaft",
        "coupling",
        "universal joint"
      ],
      "seeds": [
        "drive shaft",
        "coupling"
      ],
      "termInfo": {
        "coupling": "Joins two shafts end to end. Flexible couplings forgive about a degree and a half of misalignment and damp shock; rigid ones demand precise alignment. A coupling generally cannot disconnect while running — that is a clutch's job.",
        "drive shaft": "The long rotating member that carries torque between separated components — motor to axle, engine to differential.",
        "universal joint": "A crossed-yoke joint that carries rotation through steep angles, as in a car's driveshaft. Simple Cardan joints speed up and slow down slightly each revolution; constant-velocity designs keep the rate uniform."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Coupling",
            "label": "Coupling — joining shafts, tolerating misalignment"
          }
        ]
      }
    },
    {
      "id": "flex",
      "name": "Wrapping the Drive Across Distance",
      "color": "magenta",
      "fact": "Wrapping drives carry rotation between shafts too far apart to bridge with gearing. A belt grips its pulley by tension and friction and can slip; a chain positively engages sprocket teeth, carrying more torque but demanding lubrication.",
      "terms": [
        "belt",
        "chain",
        "pulley",
        "sprocket"
      ],
      "seeds": [
        "belt",
        "chain"
      ],
      "termInfo": {
        "belt": "A flexible loop transmitting power by tension and friction over pulleys — cheap, quiet, no lubrication, but it can slip, so the ratio is not exactly guaranteed. (Toothed timing belts are the no-slip exception.)",
        "chain": "A linked positive drive: pins and rollers engage toothed wheels directly, so there is no slip and more torque capacity than a belt — at the price of noise and a lubrication bath.",
        "pulley": "The wheel a belt rides on. Different diameters set the speed ratio just as gear teeth do; a crowned face keeps a flat belt centered, and V-grooves wedge the belt for extra grip.",
        "sprocket": "The toothed wheel a chain engages. Its tooth count sets the ratio positively — no wrap angle or friction required."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Belt (mechanical)",
            "label": "Belt drives — friction, wrap, and slip vs positive engagement"
          }
        ]
      }
    },
    {
      "id": "bearings",
      "name": "Supporting the Spin",
      "color": "olive",
      "fact": "Every turning part rests on a bearing: it constrains motion to rotation, holds the shaft aligned, fights friction, and hands the shaft's radial and axial loads into the frame. Plain surfaces rub; rolling elements roll; thrust designs take the axial direction.",
      "terms": [
        "plain bearing",
        "rolling-element bearing",
        "thrust bearing"
      ],
      "seeds": [
        "plain bearing",
        "rolling-element bearing"
      ],
      "termInfo": {
        "plain bearing": "A shaft simply turning in a hole (a bushing or journal bearing): cheapest, compact, quiet, happiest with lubrication. Friction is higher than rolling designs, and starting friction — stiction — highest of all.",
        "rolling-element bearing": "Balls or rollers rolling between races: friction near 0.005, an order of magnitude below plain sliding contact, with high speed capacity — needing lubrication and protection from dirt and shock.",
        "thrust bearing": "The specialist for loads along the shaft's axis — the direction helical gears and propellers push. Ordinary designs take mostly radial load; thrust surfaces take the axial component."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Bearing (mechanical)",
            "label": "Bearing — plain vs rolling-element vs thrust"
          }
        ]
      }
    },
    {
      "id": "engage",
      "name": "Engaging and Disconnecting",
      "color": "brown",
      "fact": "Between source and load, a clutch joins or releases the torque flow on demand, slipping deliberately to start smoothly, while a brake dissipates the same flow as heat. Neither asks the motor to stop.",
      "terms": [
        "clutch",
        "brake"
      ],
      "seeds": [
        "clutch"
      ],
      "termInfo": {
        "brake": "Applies friction (or another resisting medium) to stop or slow rotation, converting the torque flow into heat. Where a clutch decides whether torque flows, a brake decides when it ends.",
        "clutch": "Connects and disconnects a spinning input from the load on demand. Friction plates engage gradually, slipping by design while the speeds match — wear is the accepted cost of a smooth start."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Clutch",
            "label": "Clutch — connecting and disconnecting a rotating input"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "gear-ratio",
      "term": "gear ratio",
      "clusters": [
        0,
        1
      ],
      "fact": "In a mesh, torque multiplies and angular speed divides by the same tooth ratio (T₂/T₁ = N₂/N₁), so the product P = τ·ω passes through nearly unchanged. Gearing never changes the power, only how it is split between twist and turn.",
      "info": {
        "links": [
          {
            "href": "wiki:Gear train",
            "label": "Gear train — ratios through compound meshes"
          }
        ]
      },
      "relationKind": "continuity"
    },
    {
      "id": "traction-limit",
      "term": "traction limit",
      "clusters": [
        0,
        3
      ],
      "fact": "A belt transmits only the torque that its tension difference and friction allow: P = (T₁ − T₂)·v, with the tight-to-slack ratio bounded by e^(μα) over the wrap angle. Under-wrap a small pulley below 180° and the capacity derates — the wrap, not the belt's strength, sets the ceiling.",
      "info": {
        "links": [
          {
            "href": "wiki:Belt (mechanical)",
            "label": "Belt drives — the capstan equation and derating"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "engagement",
      "term": "engagement",
      "clusters": [
        0,
        5
      ],
      "fact": "Clutch and brake are both valves on the torque flow: the clutch meters it between shafts, engaging through deliberate friction slip; the brake absorbs it and leaves as heat. The source keeps spinning through both.",
      "info": {
        "links": [
          {
            "href": "wiki:Clutch",
            "label": "Clutch — gradual engagement by friction"
          }
        ]
      },
      "relationKind": "dynamic"
    },
    {
      "id": "spanning-distance",
      "term": "spanning the distance",
      "clusters": [
        2,
        3
      ],
      "fact": "When two shafts sit too far apart to mesh or couple directly, a machine picks between the two spanning families: rigid shafting with couplings and universal joints, or a flexible wrap — belt on pulleys or chain on sprockets — chosen by distance, alignment, and how much slip is tolerable.",
      "info": {
        "links": [
          {
            "href": "wiki:Power transmission",
            "label": "Power transmission — the engineering discipline"
          }
        ]
      },
      "relationKind": "contrast"
    },
    {
      "id": "supported-torque-path",
      "term": "supported torque path",
      "clusters": [
        2,
        4
      ],
      "fact": "The torque path and the load path meet in the shaft itself: wherever torque flows along a rotating member, that member must run in bearings that hold it aligned and carry its radial and axial reactions into the frame.",
      "info": {
        "links": [
          {
            "href": "wiki:Plain bearing",
            "label": "Plain bearing — the shaft-in-bore interface"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "axial-thrust",
      "term": "axial thrust",
      "clusters": [
        1,
        4
      ],
      "fact": "Angled gear teeth engage gradually and run quietly, but the same angle pushes the gears apart along the shaft. Helical meshes generate axial thrust that thrust bearings must carry — or herringbone teeth cancel — a design bill every quiet gearbox must pay.",
      "info": {
        "links": [
          {
            "href": "wiki:Thrust bearing",
            "label": "Thrust bearing — carrying axial load"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "gear-axes",
      "prompt": "Two members of the gear family mesh happily at axes that are NOT parallel. Which two?",
      "explanation": "Bevel teeth are cut on cones and turn a drive through an angle, classically 90 degrees; a worm screws into its wheel across a typically 90-degree, non-parallel, non-intersecting pair of axes. Spur and helical teeth run parallel to their own shafts, so they mate only parallel shafts. Couplings and universal joints handle angle too, but they have no teeth — they are not gears.",
      "targets": [
        "bevel gear",
        "worm gear"
      ],
      "reasons": {
        "bevel gear": "Cone-frustum teeth mesh at crossed axes — the standard right-angle turn.",
        "worm gear": "The worm and its wheel sit on non-parallel, non-intersecting shafts, usually at 90 degrees."
      }
    },
    {
      "id": "halving-trade",
      "prompt": "An ideal mesh halves its output speed and doubles torque. Select the three quantities in that story — one doubles, one halves, and one refuses to change.",
      "explanation": "Torque doubles, angular speed halves, and power — their product P = torque x angular speed — passes through untouched. Moment of inertia has no role in a steady-speed trade: it governs how rotation speeds up or slows down, not how a mesh splits power.",
      "targets": [
        "torque",
        "angular speed",
        "power"
      ],
      "reasons": {
        "angular speed": "The half that divides: speed down by the same tooth-count ratio.",
        "power": "The invariant: P = torque x angular speed is (nearly) unchanged by gearing.",
        "torque": "The half that multiplies: tooth-count ratio up means torque up."
      }
    },
    {
      "id": "join-misaligned",
      "prompt": "Two shafts do not line up perfectly. Which members are made to join them anyway — one forgiving a degree or so, one bridging a steep angle?",
      "explanation": "A flexible coupling absorbs small angular and parallel misalignment while damping shock; a universal joint carries rotation through much steeper angles. Belts span distance but want roughly parallel shafts; bearings hold alignment rather than create it; gears demand fixed geometry.",
      "targets": [
        "coupling",
        "universal joint"
      ],
      "reasons": {
        "coupling": "Flexible designs tolerate about 1.5 degrees of angular misalignment plus some offset.",
        "universal joint": "The crossed-yoke joint for steep angles; constant-velocity variants keep the rate uniform."
      }
    },
    {
      "id": "positive-engagement",
      "prompt": "In the wrapping drives, which two members engage positively — tooth into pocket, no slip — rather than by friction alone?",
      "explanation": "The chain links onto the sprocket's teeth, so ratio and torque pass with no slip and no dependence on grip. Belt and pulley transmit by tension and friction; toothed timing belts exist, but that exception lives on the belt term itself.",
      "targets": [
        "chain",
        "sprocket"
      ],
      "reasons": {
        "chain": "Positive linked engagement — no slip, higher torque capacity, needs lubrication.",
        "sprocket": "The toothed wheel whose count fixes the ratio without wrap angle or friction."
      }
    },
    {
      "id": "friction-medium",
      "prompt": "For three members on this path, friction is not the enemy but the working medium — they transmit, meter, or stop torque through rubbing contact. Which three?",
      "explanation": "The belt grips its pulley by friction; the clutch meters engagement through deliberate slip; the brake converts the torque flow into heat. Plain bearings also rub, but they support rotation rather than transmit it; worm gears slide yet engage by positive teeth; chain and sprocket never rely on grip.",
      "targets": [
        "belt",
        "clutch",
        "brake"
      ],
      "reasons": {
        "belt": "Transmits torque by friction over the wrap — and can slip when grip runs out.",
        "brake": "Stops or slows rotation by dissipating the flow as friction heat.",
        "clutch": "Engages gradually by controlled friction slip between plates."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "materials-and-failure",
        "reason": "The elements that move power are the ones that wear: gear teeth, bearing races, and clutch plates fail in the ways this sibling explains.",
        "via": [
          "axial thrust",
          "plain bearing"
        ]
      },
      {
        "id": "carrying-the-load",
        "reason": "Where this board hands a shaft's loads into bearings, that board follows them into the frame and the ground.",
        "via": [
          "supported torque path"
        ]
      },
      {
        "id": "shaping-the-response",
        "reason": "Moving the power is the actuator side of the same story: feedback control decides what the machinery should do next.",
        "via": [
          "engagement"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The Power Path",
    "summary": "How machines move rotation from a motor to the work — measure it, transform it, carry it, support it, and engage it.",
    "estimatedMinutes": 8,
    "content": {
      "mediaType": "text/markdown",
      "text": "Every machine that does work — a drill press, a car, a conveyor, a bicycle — is at heart a power path: a way of taking rotation from a source and delivering it, reshaped, to a load. Walk that path in order.\r\n\r\nIt begins with what is actually flowing. **Torque** is the twisting counterpart of force — a push applied about an axis, measured in newton-metres. **Angular speed** is how fast something turns. Their product is **power**, the rate of doing work, and power is the one thing a well-made transmission barely changes: P = τ·ω, so whatever torque gains, speed loses. Watching that trade is the thread through everything that follows. (A fourth quantity matters when things speed up or slow down: **moment of inertia**, the rotary analog of mass. Mass banked in a flywheel stores E = ½Iω² — which is how a flywheel smooths a surging input and hands back bursts of power the source could never supply alone.)\r\n\r\nThe path's first stop is transformation. Gears trade speed for torque in exact proportion to their tooth counts: a small pinion driving a large wheel multiplies torque and divides speed, and the power walks through untouched. Tooth geometry then picks the job. A **spur gear**'s straight teeth are simple and strong but meet all at once and grow noisy at speed. A **helical gear**'s angled teeth engage gradually and run quietly — shoving along the shaft as they do, which is a bill someone else pays. A **bevel gear** is a cone that turns the drive through a right angle. And a **worm gear** — a screw driving a wheel — delivers enormous reductions in one compact stage, so decisively that some cannot be back-driven at all.\r\n\r\nWhere shafts sit too far apart to mesh, the path goes flexible. A **belt** on its **pulley** carries rotation by tension and friction: cheap, quiet, lubrication-free, and willing to slip under overload. A **chain** on its **sprocket** engages tooth into pocket: no slip, more torque, more noise, and an oil bath. Between adjacent components, rigid members take over: the **drive shaft** conducts torque down its length, a **coupling** joins shaft ends and forgives a degree or so of misalignment while damping shock, and a **universal joint** bridges much steeper angles.\r\n\r\nNone of it turns freely without support. Every spinning member runs in bearings — the parts that hold a shaft aligned, fight friction, and carry its loads into the frame. A **plain bearing** is simply a shaft in a hole: cheap, compact, quiet. A **rolling-element bearing** puts balls or rollers between the races, cutting friction roughly tenfold. And because some loads push along the shaft rather than across it — helical gears and propellers do exactly that — the **thrust bearing** exists to take the axial direction.\r\n\r\nFinally, someone decides when the power flows. A **clutch** connects a spinning input to a resting load, engaging through deliberate friction slip while the speeds match. A **brake** absorbs the same flow and leaves as heat. Both act on the torque flow itself while the motor keeps turning.\r\n\r\nRead any machine this way — measure the flow, transform it, conduct or wrap it, support it, engage it — and a jumble of parts becomes a path."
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
      "puzzleId": "moving-the-power",
      "puzzleRevision": "fnv1a32:d25c6318",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:torque": {
          "x": 715.76,
          "y": 379.18,
          "pinned": false
        },
        "term:power": {
          "x": 634.5,
          "y": 364.11,
          "pinned": false
        },
        "term:angular speed": {
          "x": 815.3,
          "y": 420.68,
          "pinned": false
        },
        "term:moment of inertia": {
          "x": 695.57,
          "y": 497.93,
          "pinned": false
        },
        "term:spur gear": {
          "x": 468.44,
          "y": 445.54,
          "pinned": false
        },
        "term:bevel gear": {
          "x": 524.54,
          "y": 537.64,
          "pinned": false
        },
        "term:helical gear": {
          "x": 415.17,
          "y": 580.02,
          "pinned": false
        },
        "term:worm gear": {
          "x": 368.27,
          "y": 475.96,
          "pinned": false
        },
        "term:drive shaft": {
          "x": 397.31,
          "y": 67.1,
          "pinned": false
        },
        "term:coupling": {
          "x": 314.9,
          "y": 136.69,
          "pinned": false
        },
        "term:universal joint": {
          "x": 275.13,
          "y": 23,
          "pinned": false
        },
        "term:belt": {
          "x": 656.17,
          "y": 134.53,
          "pinned": false
        },
        "term:chain": {
          "x": 675.39,
          "y": 59.99,
          "pinned": false
        },
        "term:pulley": {
          "x": 756.63,
          "y": 75.15,
          "pinned": false
        },
        "term:sprocket": {
          "x": 736.38,
          "y": 164.99,
          "pinned": false
        },
        "term:plain bearing": {
          "x": 387.85,
          "y": 360.31,
          "pinned": false
        },
        "term:rolling-element bearing": {
          "x": 234.53,
          "y": 410.71,
          "pinned": false
        },
        "term:thrust bearing": {
          "x": 279.38,
          "y": 252.39,
          "pinned": false
        },
        "term:clutch": {
          "x": 887.01,
          "y": 340.11,
          "pinned": false
        },
        "term:brake": {
          "x": 872.86,
          "y": 258.69,
          "pinned": false
        },
        "term:gear ratio": {
          "x": 576.11,
          "y": 439.35,
          "pinned": false
        },
        "term:traction limit": {
          "x": 671.81,
          "y": 262.92,
          "pinned": false
        },
        "term:engagement": {
          "x": 788.66,
          "y": 303.21,
          "pinned": false
        },
        "term:spanning the distance": {
          "x": 546.03,
          "y": 71.8,
          "pinned": false
        },
        "term:supported torque path": {
          "x": 432.31,
          "y": 211.72,
          "pinned": false
        },
        "term:axial thrust": {
          "x": 513.03,
          "y": 340.46,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3663.31,
        "score": 3663.314755478292
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": false,
      "source": "author",
      "savedAt": "2026-10-21T01:20:38.732Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "moving-the-power",
      "puzzleRevision": "fnv1a32:d25c6318",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 846.62,
          "y": 333.26,
          "pinned": true
        },
        "cluster:1": {
          "x": 656.91,
          "y": 508.36,
          "pinned": true
        },
        "cluster:2": {
          "x": 108.49,
          "y": 333.64,
          "pinned": true
        },
        "cluster:3": {
          "x": 357.1,
          "y": 163.65,
          "pinned": false
        },
        "cluster:4": {
          "x": 345.69,
          "y": 503.88,
          "pinned": true
        },
        "cluster:5": {
          "x": 691.7,
          "y": 132.84,
          "pinned": true
        }
      },
      "bridges": {
        "term:gear ratio": {
          "x": 852.85,
          "y": 504.37,
          "pinned": true
        },
        "term:traction limit": {
          "x": 579.5,
          "y": 245.75,
          "pinned": false
        },
        "term:engagement": {
          "x": 857.88,
          "y": 131.29,
          "pinned": true
        },
        "term:spanning the distance": {
          "x": 112.06,
          "y": 169.85,
          "pinned": true
        },
        "term:supported torque path": {
          "x": 109.68,
          "y": 504.54,
          "pinned": true
        },
        "term:axial thrust": {
          "x": 506.88,
          "y": 398.56,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "torque",
          "power",
          "angular speed",
          "moment of inertia"
        ],
        "cluster:1": [
          "spur gear",
          "bevel gear",
          "helical gear",
          "worm gear"
        ],
        "cluster:2": [
          "drive shaft",
          "coupling",
          "universal joint"
        ],
        "cluster:3": [
          "belt",
          "chain",
          "pulley",
          "sprocket"
        ],
        "cluster:4": [
          "plain bearing",
          "rolling-element bearing",
          "thrust bearing"
        ],
        "cluster:5": [
          "clutch",
          "brake"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "torque",
          "moment of inertia",
          "angular speed",
          "power"
        ],
        "cluster:1": [
          "spur gear",
          "helical gear",
          "bevel gear",
          "worm gear"
        ],
        "cluster:2": [
          "coupling",
          "universal joint",
          "drive shaft"
        ],
        "cluster:3": [
          "chain",
          "sprocket",
          "pulley",
          "belt"
        ],
        "cluster:4": [
          "plain bearing",
          "rolling-element bearing",
          "thrust bearing"
        ],
        "cluster:5": [
          "clutch",
          "brake"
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
        "totalLength": 1285.1905138683721
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-10-21T01:20:07.931Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "moving-the-power",
      "puzzleRevision": "fnv1a32:d25c6318",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:torque": {
          "x": 874.34,
          "y": 305.16
        },
        "term:power": {
          "x": 974.25,
          "y": 455.5
        },
        "term:angular speed": {
          "x": 948.85,
          "y": 577.41
        },
        "term:moment of inertia": {
          "x": 808.66,
          "y": 620.19
        },
        "term:spur gear": {
          "x": 697.61,
          "y": 545.93
        },
        "term:bevel gear": {
          "x": 626.81,
          "y": 628
        },
        "term:helical gear": {
          "x": 472.58,
          "y": 628
        },
        "term:worm gear": {
          "x": 357.17,
          "y": 628
        },
        "term:drive shaft": {
          "x": 54.65,
          "y": 281
        },
        "term:coupling": {
          "x": 55.79,
          "y": 169.34
        },
        "term:universal joint": {
          "x": 129.91,
          "y": 45.37
        },
        "term:belt": {
          "x": 454.13,
          "y": 22
        },
        "term:chain": {
          "x": 533.95,
          "y": 22
        },
        "term:pulley": {
          "x": 613.06,
          "y": 36.42
        },
        "term:sprocket": {
          "x": 705.65,
          "y": 22
        },
        "term:plain bearing": {
          "x": 237.56,
          "y": 628
        },
        "term:rolling-element bearing": {
          "x": 92.45,
          "y": 557.89
        },
        "term:thrust bearing": {
          "x": 115.56,
          "y": 391.71
        },
        "term:clutch": {
          "x": 817.15,
          "y": 37.58
        },
        "term:brake": {
          "x": 881.05,
          "y": 212.65
        },
        "term:gear ratio": {
          "x": 695.97,
          "y": 434.78
        },
        "term:traction limit": {
          "x": 617.34,
          "y": 334.77
        },
        "term:engagement": {
          "x": 744.06,
          "y": 332.54
        },
        "term:spanning the distance": {
          "x": 324.35,
          "y": 22
        },
        "term:supported torque path": {
          "x": 399.55,
          "y": 373.16
        },
        "term:axial thrust": {
          "x": 354.1,
          "y": 538.86
        },
        "cluster:0": {
          "x": 848.83,
          "y": 446.52
        },
        "cluster:1": {
          "x": 550.84,
          "y": 492.92
        },
        "cluster:2": {
          "x": 231.2,
          "y": 224.72
        },
        "cluster:3": {
          "x": 497.07,
          "y": 170.75
        },
        "cluster:4": {
          "x": 250.64,
          "y": 469.58
        },
        "cluster:5": {
          "x": 738.05,
          "y": 167.88
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-10-21T01:20:23.734Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-10-21T01:20:41.376Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
