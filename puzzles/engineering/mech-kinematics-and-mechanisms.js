// Generated from content/puzzles/mech-kinematics-and-mechanisms.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "mech-kinematics-and-mechanisms",
  "title": "Guiding Motion — Kinematic Pairs, Linkages, and Mechanisms",
  "category": "engineering",
  "subcategories": {
    "engineering": "mechanical-engineering"
  },
  "info": {
    "text": "Before a machine transmits force, its geometry decides what paths its parts are allowed to take—from the joints that remove unwanted motion to the linkages, cams, and physical limits that govern real mechanisms.",
    "citations": [
      {
        "title": "Design of Machinery: An Introduction to the Synthesis and Analysis of Mechanisms and Machines, 6th ed.",
        "author": "Robert L. Norton",
        "publisher": "McGraw-Hill Education",
        "year": "2020"
      },
      {
        "title": "Theory of Machines and Mechanisms, 5th ed.",
        "author": "John J. Uicker Jr., Gordon R. Pennock, and Joseph E. Shigley",
        "publisher": "Oxford University Press",
        "year": "2017"
      },
      {
        "title": "Kinematic pair",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Kinematic_pair"
      },
      {
        "title": "Linkage (mechanical)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Linkage_(mechanical)"
      },
      {
        "title": "Cam (mechanism)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Cam_(mechanism)"
      },
      {
        "title": "Degrees of freedom (mechanics)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Degrees_of_freedom_(mechanics)"
      },
      {
        "title": "Dead centre (engineering)",
        "publisher": "Wikipedia",
        "url": "https://en.wikipedia.org/wiki/Dead_centre_(engineering)"
      }
    ]
  },
  "clusters": [
    {
      "id": "joints",
      "name": "Kinematic Joints",
      "color": "teal",
      "fact": "Every lower-pair joint connects two rigid links across matching surfaces to strip away unwanted motion while preserving a specific combination of rotation or translation.",
      "terms": [
        "revolute joint",
        "prismatic joint",
        "cylindrical joint",
        "helical joint",
        "spherical joint"
      ],
      "seeds": [
        "revolute joint",
        "prismatic joint"
      ],
      "termInfo": {
        "cylindrical joint": {
          "text": "A sleeve-and-rod joint that allows independent rotation about and sliding along the same axis (2 degrees of freedom).",
          "links": [
            {
              "href": "wiki:Cylindrical joint"
            }
          ]
        },
        "helical joint": {
          "text": "A screw-and-nut joint whose thread pitch couples rotation directly to axial advance, leaving only 1 independent degree of freedom.",
          "links": [
            {
              "href": "wiki:Screw joint"
            }
          ]
        },
        "prismatic joint": {
          "text": "A sliding joint that permits pure straight-line translation along a single axis without rotation (1 degree of freedom).",
          "links": [
            {
              "href": "wiki:Prismatic joint"
            }
          ]
        },
        "revolute joint": {
          "text": "A pin or hinge joint that permits pure rotation about a single axis (1 degree of freedom).",
          "links": [
            {
              "href": "wiki:Revolute joint"
            }
          ]
        },
        "spherical joint": {
          "text": "A ball-and-socket joint that holds two links at a shared center while permitting rotation around all three axes (3 degrees of freedom).",
          "links": [
            {
              "href": "wiki:Ball joint"
            }
          ]
        }
      },
      "info": {
        "text": "Surface-contact joints—called lower pairs in Franz Reuleaux's classification—constrain how two adjacent links can move relative to each other.",
        "links": [
          {
            "href": "wiki:Kinematic pair"
          }
        ]
      }
    },
    {
      "id": "linkages",
      "name": "Planar Linkages",
      "color": "blue",
      "fact": "Connecting rigid bars into closed planar loops lets simple rotary or linear inputs generate complex curves, straight paths, scaled replicas, or asymmetric reciprocating strokes.",
      "terms": [
        "four-bar linkage",
        "slider-crank",
        "pantograph",
        "Scotch yoke",
        "quick-return mechanism",
        "straight-line linkage"
      ],
      "seeds": [
        "four-bar linkage",
        "slider-crank"
      ],
      "termInfo": {
        "pantograph": {
          "text": "A parallelogram-based linkage that copies a traced path at a fixed larger or smaller scale.",
          "links": [
            {
              "href": "wiki:Pantograph"
            }
          ]
        },
        "Scotch yoke": {
          "text": "A slotted-bar mechanism in which a rotating crank pin drives pure sinusoidal linear reciprocation without the higher harmonics of a connecting rod.",
          "links": [
            {
              "href": "wiki:Scotch yoke"
            }
          ]
        },
        "four-bar linkage": {
          "text": "The simplest movable closed-loop pin-jointed linkage, consisting of a fixed ground frame, input crank, floating coupler, and output rocker.",
          "links": [
            {
              "href": "wiki:Four-bar linkage"
            }
          ]
        },
        "quick-return mechanism": {
          "text": "An asymmetric linkage—such as the Whitworth or crank-shaper—whose working stroke runs slower and with greater leverage than its fast idle return.",
          "links": [
            {
              "href": "wiki:Quick return mechanism"
            }
          ]
        },
        "slider-crank": {
          "text": "A four-link mechanism pairing three pin joints with one sliding joint to convert continuous rotation into reciprocating linear stroke, as in piston engines.",
          "links": [
            {
              "href": "wiki:Slider-crank linkage"
            }
          ]
        },
        "straight-line linkage": {
          "text": "A bar linkage—such as Watt's, Chebyshev's, or the exact Peaucellier–Lipkin linkage—that guides a coupler point along an approximate or exact straight line using only pin joints.",
          "links": [
            {
              "href": "wiki:Straight-line mechanism"
            }
          ]
        }
      },
      "info": {
        "text": "Assemblies of rigid bars connected by joints that guide motion within a plane.",
        "links": [
          {
            "href": "wiki:Linkage (mechanical)"
          }
        ]
      }
    },
    {
      "id": "cams",
      "name": "Cams & Indexing",
      "color": "amber",
      "fact": "When a machine needs an arbitrary lift profile, an exact pause, one-way holding, or crisp step-by-step indexing, shaped contours and discrete catches accomplish what smooth bar linkages cannot.",
      "terms": [
        "plate cam",
        "Geneva drive",
        "ratchet and pawl",
        "escapement"
      ],
      "seeds": [
        "plate cam",
        "Geneva drive"
      ],
      "termInfo": {
        "escapement": {
          "text": "A regulated release mechanism in clocks and timers that lets a driven gear advance one tooth at a time in step with an oscillator.",
          "links": [
            {
              "href": "wiki:Escapement"
            }
          ]
        },
        "Geneva drive": {
          "text": "An intermittent indexing mechanism in which a drive pin periodically enters radial slots to step a wheel forward, locking it stationary between steps.",
          "links": [
            {
              "href": "wiki:Geneva drive"
            }
          ]
        },
        "plate cam": {
          "text": "A rotating disk whose machined perimeter pushes a follower through a prescribed sequence of rises, dwells, and returns.",
          "links": [
            {
              "href": "wiki:Cam (mechanism)"
            }
          ]
        },
        "ratchet and pawl": {
          "text": "A toothed wheel engaged by a hinged finger that allows incremental advance in one direction while blocking backward motion.",
          "links": [
            {
              "href": "wiki:Ratchet (device)"
            }
          ]
        }
      },
      "info": {
        "text": "Mechanisms that program custom displacement curves or break continuous drive into discrete steps and pauses.",
        "links": [
          {
            "href": "wiki:Cam (mechanism)"
          }
        ]
      }
    },
    {
      "id": "mobility",
      "name": "Mobility & Kinematic Analysis",
      "color": "magenta",
      "fact": "Before building hardware, kinematic analysis counts independent motions, tests how fixing different links transforms the same chain, and locates instantaneous velocity centers from geometry alone.",
      "terms": [
        "degree of freedom",
        "Gruebler's equation",
        "kinematic inversion",
        "instant center"
      ],
      "seeds": [
        "degree of freedom",
        "Gruebler's equation"
      ],
      "termInfo": {
        "Gruebler's equation": {
          "text": "The planar mobility formula (Chebychev–Grübler–Kutzbach criterion) computing degrees of freedom from the counts of links, lower pairs, and higher pairs.",
          "links": [
            {
              "href": "wiki:Chebychev–Grübler–Kutzbach criterion"
            }
          ]
        },
        "degree of freedom": {
          "text": "The number of independent coordinates—and therefore independent actuator inputs—required to fix the position of every link in a mechanism.",
          "links": [
            {
              "href": "wiki:Degrees of freedom (mechanics)"
            }
          ]
        },
        "instant center": {
          "text": "The point shared by two bodies in planar motion that momentarily has zero relative velocity—allowing graphical velocity analysis across a linkage.",
          "links": [
            {
              "href": "wiki:Instant centre of rotation"
            }
          ]
        },
        "kinematic inversion": {
          "text": "Choosing a different link in the same kinematic chain as the fixed ground frame, creating a distinct mechanism without changing relative joint motions.",
          "links": [
            {
              "href": "wiki:Kinematic chain"
            }
          ]
        }
      },
      "info": {
        "text": "Analytical tools that determine how many inputs a mechanism needs and how its parts move relative to one another.",
        "links": [
          {
            "href": "wiki:Degrees of freedom (mechanics)"
          }
        ]
      }
    },
    {
      "id": "limits",
      "name": "Kinematic Limits",
      "color": "olive",
      "fact": "Real mechanisms run into geometric lockups, clearance gaps, and high-speed inertia that cause binding, lost precision, or loss of contact even when every link is strong enough to carry the load.",
      "terms": [
        "dead center",
        "backlash",
        "follower jump"
      ],
      "seeds": [
        "dead center",
        "backlash"
      ],
      "termInfo": {
        "backlash": {
          "text": "Lost motion caused by necessary clearance between mating pins, slots, or teeth whenever the drive reverses direction.",
          "links": [
            {
              "href": "wiki:Backlash (engineering)"
            }
          ]
        },
        "dead center": {
          "text": "A toggle posture where driving and driven links align collinearly so input force pushes straight into the hinge and cannot start motion without momentum or an assist.",
          "links": [
            {
              "href": "wiki:Dead centre (engineering)"
            }
          ]
        },
        "follower jump": {
          "text": "High-speed separation in which a cam follower's negative acceleration exceeds its return spring force, causing it to lift off the cam profile and slam back down.",
          "links": [
            {
              "href": "wiki:Cam follower"
            }
          ]
        }
      },
      "info": {
        "text": "Geometric and dynamic failure modes that bound where and how fast a mechanism can operate reliably.",
        "links": [
          {
            "href": "wiki:Dead centre (engineering)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "kinematic-chain",
      "term": "kinematic chain",
      "clusters": [
        0,
        1
      ],
      "fact": "Joining rigid links with kinematic joints forms a kinematic chain; fixing one link to ground turns that abstract assembly into a working planar linkage.",
      "info": {
        "text": "An assembly of rigid bodies connected by joints to provide constrained—or determinately movable—relative motion.",
        "links": [
          {
            "href": "wiki:Kinematic chain"
          }
        ]
      },
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "higher-pair",
      "term": "higher pair",
      "clusters": [
        0,
        2
      ],
      "fact": "Unlike surface-contact lower pairs, a higher pair touches along a line or at a point—the contact geometry that lets a shaped cam or Geneva pin guide a follower through arbitrary contours and intermittent dwells.",
      "info": {
        "text": "A kinematic joint with point or line contact between mating elements, permitting simultaneous rolling and sliding.",
        "links": [
          {
            "href": "wiki:Kinematic pair"
          }
        ]
      },
      "idealTerms": [
        null,
        "plate cam"
      ]
    },
    {
      "id": "grashof-condition",
      "term": "Grashof condition",
      "clusters": [
        3,
        1
      ],
      "fact": "Testing whether the shortest plus longest link lengths are less than or equal to the sum of the other two turns raw dimensions into a mobility verdict: whether a four-bar linkage can rotate continuously or only rock.",
      "info": {
        "text": "Franz Grashof's inequality (S + L ≤ P + Q) determining whether at least one link in a planar four-bar linkage can perform a full 360-degree revolution.",
        "links": [
          {
            "href": "wiki:Four-bar linkage"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        null,
        "four-bar linkage"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 1
      }
    },
    {
      "id": "pressure-angle",
      "term": "pressure angle",
      "clusters": [
        2,
        4
      ],
      "fact": "The angle between the contact force on a cam follower and the direction the follower is allowed to slide determines how much effort produces useful lift versus side-thrust friction; steep angles cause the follower to wedge and jam.",
      "info": {
        "text": "The acute angle between the line of action of a driving force and the velocity direction of the driven element.",
        "links": [
          {
            "href": "wiki:Pressure angle"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "plate cam",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 4
      }
    },
    {
      "id": "mechanical-advantage",
      "term": "mechanical advantage",
      "clusters": [
        1,
        4
      ],
      "fact": "Because a linkage's velocity ratio changes continuously through its stroke, its force multiplication spikes near a toggle—delivering huge clamping force just before the linkage locks at a dead center.",
      "info": {
        "text": "The instantaneous ratio of output force to input force produced by a mechanism's geometry.",
        "links": [
          {
            "href": "wiki:Mechanical advantage"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "dead center"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 4
      }
    },
    {
      "id": "overconstraint",
      "term": "overconstraint",
      "clusters": [
        3,
        4
      ],
      "fact": "Adding more joint constraints than Gruebler's equation leaves room for drives predicted mobility to zero or below, causing real mechanisms to bind under ordinary machining tolerances unless exact special geometry is maintained.",
      "info": {
        "text": "The presence of redundant geometric constraints that statically lock a chain unless exact special dimensions or compliance exist.",
        "links": [
          {
            "href": "wiki:Overconstrained mechanism"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Gruebler's equation",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 4
      }
    }
  ],
  "lenses": [
    {
      "id": "single-dof-joints",
      "prompt": "Which joints on the board restrict relative motion between two links to a single degree of freedom?",
      "explanation": "Revolute (pure rotation), prismatic (pure translation), and helical (rotation locked to axial advance by thread pitch) each leave exactly 1 degree of freedom. A cylindrical joint allows 2 independent motions (rotation and sliding), a spherical joint allows 3 rotations, and a planar higher pair permits 2 degrees of freedom (rolling plus sliding).",
      "label": "Single-DOF lower pairs",
      "targets": [
        "revolute joint",
        "prismatic joint",
        "helical joint"
      ]
    },
    {
      "id": "discrete-stepped-mechanisms",
      "prompt": "Which mechanisms advance output in discrete mechanical steps or indexed increments rather than tracing a continuous curve?",
      "explanation": "The Geneva drive steps a slotted wheel through locked intervals, the ratchet and pawl holds discrete one-way increments, and the escapement meters out gear motion one tooth at a time. A plate cam, by contrast, guides a follower continuously along a sculpted perimeter—even when part of that contour is a flat dwell—and planar linkages trace continuous algebraic paths.",
      "label": "Discrete stepping & indexing",
      "targets": [
        "Geneva drive",
        "ratchet and pawl",
        "escapement"
      ]
    },
    {
      "id": "pure-rotation-no-sliding",
      "prompt": "Which joints and mechanisms on the board operate solely through rotary joints without any sliding guideways or sliding higher-pair contact?",
      "explanation": "Revolute and spherical joints permit rotation without linear sliding, and the four-bar linkage, pantograph, and straight-line linkage all operate solely through revolute pin joints—which is why straight-line linkages mattered before precision flat guideways existed. Every other joint or mechanism introduces sliding contact: prismatic, cylindrical, and helical joints translate along an axis; slider-cranks, Scotch yokes, and quick-return linkages use sliding blocks or slots; and cams, Geneva drives, ratchets, and escapements rely on higher-pair sliding or rolling contact.",
      "label": "Pure rotation without sliding",
      "targets": [
        "revolute joint",
        "spherical joint",
        "four-bar linkage",
        "pantograph",
        "straight-line linkage"
      ]
    },
    {
      "id": "geometric-force-bottlenecks",
      "prompt": "Which kinematic concepts and failure conditions directly describe when geometry multiplies leverage, blocks output motion, or binds a mechanism?",
      "explanation": "Mechanical advantage measures how link geometry multiplies force; dead center is the collinear toggle limit where that leverage hits an extreme and input force can no longer start motion; pressure angle governs whether driving thrust moves a follower or wedges it sideways; and overconstraint binds a chain through redundant joint restrictions. Backlash (clearance deadband on reversal) and follower jump (high-speed inertial lift-off) stem from gaps and acceleration rather than geometric wedging or leverage.",
      "label": "Geometry that multiplies, blocks, or binds force",
      "targets": [
        "dead center",
        "pressure angle",
        "mechanical advantage",
        "overconstraint"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "moving-the-power",
        "reason": "Continues mechanical engineering from constrained paths into continuous power transmission—how gears, shafts, belts, bearings, and clutches carry torque across a machine."
      },
      {
        "id": "forces-and-newtons-laws",
        "reason": "Steps from pure motion geometry into the Newtonian dynamics that determine the forces and accelerations every link and joint must survive."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Machines Constrain and Transform Motion",
    "summary": "Why mechanisms work by taking freedom away—using joints, closed linkages, cams, and mobility rules to guide motion while avoiding lockups and binding.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "A free rigid body in space can move in six independent ways—three translations and three rotations—and a rigid body on a flat plane still has three. Useful machinery begins by **removing** almost all of that freedom until only the desired path remains. Mechanical engineers study that pure geometry of motion under **kinematics**, separate from the strength of materials or the torque of the motor.\r\n\r\n## Removing Freedom with Kinematic Joints\r\n\r\nTwo rigid links meet at a **kinematic pair** (a joint). In Franz Reuleaux's classical classification, **lower pairs** make surface-to-surface contact: a **revolute joint** (pin or hinge) leaves one rotational degree of freedom; a **prismatic joint** (slider) leaves one straight-line translation; a **helical joint** (screw) locks rotation and axial travel together by thread pitch so only one independent motion survives. By contrast, a **cylindrical joint** allows independent rotation and sliding along the same axis (two degrees of freedom), and a **spherical joint** (ball-and-socket) permits rotation around all three axes.\r\n\r\nJoining rigid links through kinematic joints creates a **kinematic chain**. Grounding one link as the stationary frame turns that chain into a mechanism.\r\n\r\n## Closed Linkages and Programmed Motion\r\n\r\nThe simplest movable closed pin-jointed chain in a plane is the **four-bar linkage**: ground, input crank, floating coupler, and output rocker. Replacing one pin joint with a sliding block yields the **slider-crank** inside piston engines and compressors. Different bar geometries solve strikingly different jobs: a **pantograph** scales a traced figure proportionally; a **Scotch yoke** uses a slotted bar to turn rotation into pure sinusoidal reciprocation; a **quick-return mechanism** gives a machine tool a slow, strong cutting stroke and a fast idle return; and a **straight-line linkage** (from James Watt's approximation to the exact Peaucellier–Lipkin linkage) guides a point along a line using nothing but pin joints—a crucial invention before precision flat sliding ways could be machined.\r\n\r\nBar linkages trace smooth algebraic curves, which makes exact pauses or sharp step-by-step indexing hard. For those jobs, engineers turn to **higher pairs**—joints with line or point contact—and discrete catches. A **plate cam** sculpts an arbitrary sequence of rises, dwells, and returns directly onto a rotating contour. A **Geneva drive** advances a slotted wheel in crisp indexed steps locked between pulses, a **ratchet and pawl** enforces one-way incremental motion, and an **escapement** meters stored energy out in time with an oscillator.\r\n\r\n## Counting Mobility Before Cutting Metal\r\n\r\nBefore fabricating parts, an engineer asks how many independent inputs—how many **degrees of freedom**—the design needs. **Gruebler's equation** (more generally the Chebychev–Grübler–Kutzbach criterion) computes planar mobility directly from the counts of links, lower pairs, and higher pairs: M = 3(L − 1) − 2J₁ − J₂. Fixing a different link in the same chain—a **kinematic inversion**—leaves that mobility intact while transforming the mechanism's function (an inverted slider-crank becomes an oscillating-cylinder mechanism or quick-return drive). For four-bar linkages, the **Grashof condition** (S + L ≤ P + Q, comparing shortest and longest links to the remaining two) determines from link lengths whether any bar can rotate a full 360 degrees. Once positions are known, locating each **instant center**—the point of momentary zero relative velocity between two links—maps velocities across the whole machine graphically.\r\n\r\n::: {.note .insight}\r\nA mechanism's geometry controls force as surely as it controls path: whenever an output link moves slower than the input, **mechanical advantage** rises—until the limit where output travel vanishes and the mechanism locks.\r\n:::\r\n\r\n## Where Real Mechanisms Fight Back\r\n\r\nEven when every bar is strong enough, geometry and inertia set hard operating limits. At a **dead center**, driving and driven links fall into a straight line; input thrust runs straight into the bearing and cannot restart motion without momentum or an external push (the same toggle geometry that lets locking pliers clamp so tightly). In cams and sliders, a steep **pressure angle** diverts driving force into sideways wedging friction until the follower jams. Adding redundant constraints creates **overconstraint**, where Gruebler's equation warns that ordinary machining tolerances will bind the assembly. Finally, real clearances introduce **backlash**—lost motion whenever travel reverses—and high operating speeds can trigger **follower jump**, when a cam follower's downward acceleration outruns its return spring and lifts off the profile."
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
      "puzzleId": "mech-kinematics-and-mechanisms",
      "puzzleRevision": "fnv1a32:9345a1db",
      "board": {
        "width": 1050,
        "height": 680
      },
      "nodes": {
        "term:revolute joint": {
          "x": 863.78,
          "y": 370.03,
          "pinned": false
        },
        "term:prismatic joint": {
          "x": 973.34,
          "y": 456.13,
          "pinned": false
        },
        "term:cylindrical joint": {
          "x": 884.21,
          "y": 222.29,
          "pinned": false
        },
        "term:helical joint": {
          "x": 987.05,
          "y": 320.65,
          "pinned": false
        },
        "term:spherical joint": {
          "x": 840.39,
          "y": 507.41,
          "pinned": false
        },
        "term:four-bar linkage": {
          "x": 496.09,
          "y": 492.67,
          "pinned": false
        },
        "term:slider-crank": {
          "x": 508.15,
          "y": 357.02,
          "pinned": false
        },
        "term:pantograph": {
          "x": 605.4,
          "y": 422.54,
          "pinned": false
        },
        "term:Scotch yoke": {
          "x": 377.82,
          "y": 573.63,
          "pinned": false
        },
        "term:quick-return mechanism": {
          "x": 657.71,
          "y": 561.85,
          "pinned": false
        },
        "term:straight-line linkage": {
          "x": 500.96,
          "y": 657,
          "pinned": false
        },
        "term:plate cam": {
          "x": 662.43,
          "y": 249.22,
          "pinned": false
        },
        "term:Geneva drive": {
          "x": 611.81,
          "y": 146.9,
          "pinned": false
        },
        "term:ratchet and pawl": {
          "x": 747.73,
          "y": 155.48,
          "pinned": false
        },
        "term:escapement": {
          "x": 554.59,
          "y": 249.3,
          "pinned": false
        },
        "term:degree of freedom": {
          "x": 243.85,
          "y": 549.06,
          "pinned": false
        },
        "term:Gruebler's equation": {
          "x": 198.88,
          "y": 394.05,
          "pinned": false
        },
        "term:kinematic inversion": {
          "x": 85.55,
          "y": 517.64,
          "pinned": false
        },
        "term:instant center": {
          "x": 146.09,
          "y": 657,
          "pinned": false
        },
        "term:dead center": {
          "x": 323.66,
          "y": 144.28,
          "pinned": false
        },
        "term:backlash": {
          "x": 216.9,
          "y": 128.96,
          "pinned": false
        },
        "term:follower jump": {
          "x": 274.97,
          "y": 30.68,
          "pinned": false
        },
        "term:kinematic chain": {
          "x": 731.92,
          "y": 415,
          "pinned": false
        },
        "term:higher pair": {
          "x": 765.81,
          "y": 289.6,
          "pinned": false
        },
        "term:Grashof condition": {
          "x": 353.72,
          "y": 439.6,
          "pinned": false
        },
        "term:pressure angle": {
          "x": 479.73,
          "y": 150.95,
          "pinned": false
        },
        "term:mechanical advantage": {
          "x": 382.37,
          "y": 277.56,
          "pinned": false
        },
        "term:overconstraint": {
          "x": 230.62,
          "y": 245.45,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4992.18,
        "score": 4992.176015515499
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-24T12:31:29.901Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "mech-kinematics-and-mechanisms",
      "puzzleRevision": "fnv1a32:9345a1db",
      "board": {
        "width": 1150,
        "height": 750
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 168.03,
          "y": 321.5,
          "pinned": true
        },
        "cluster:1": {
          "x": 575,
          "y": 187.17,
          "pinned": true
        },
        "cluster:2": {
          "x": 339.76,
          "y": 564.31,
          "pinned": true
        },
        "cluster:3": {
          "x": 974.01,
          "y": 304.58,
          "pinned": true
        },
        "cluster:4": {
          "x": 822.18,
          "y": 580.23,
          "pinned": true
        }
      },
      "bridges": {
        "term:kinematic chain": {
          "x": 341.66,
          "y": 200.82,
          "pinned": true
        },
        "term:higher pair": {
          "x": 163.23,
          "y": 498.55,
          "pinned": false
        },
        "term:Grashof condition": {
          "x": 738.69,
          "y": 326.89,
          "pinned": false
        },
        "term:pressure angle": {
          "x": 595.19,
          "y": 583.22,
          "pinned": true
        },
        "term:mechanical advantage": {
          "x": 641.98,
          "y": 407.98,
          "pinned": true
        },
        "term:overconstraint": {
          "x": 987.21,
          "y": 475.74,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "revolute joint",
          "prismatic joint",
          "cylindrical joint",
          "helical joint",
          "spherical joint"
        ],
        "cluster:1": [
          "four-bar linkage",
          "slider-crank",
          "pantograph",
          "Scotch yoke",
          "quick-return mechanism",
          "straight-line linkage"
        ],
        "cluster:2": [
          "plate cam",
          "Geneva drive",
          "ratchet and pawl",
          "escapement"
        ],
        "cluster:3": [
          "degree of freedom",
          "Gruebler's equation",
          "kinematic inversion",
          "instant center"
        ],
        "cluster:4": [
          "dead center",
          "backlash",
          "follower jump"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "helical joint",
          "spherical joint",
          "cylindrical joint",
          "prismatic joint",
          "revolute joint"
        ],
        "cluster:1": [
          "Scotch yoke",
          "slider-crank",
          "quick-return mechanism",
          "straight-line linkage",
          "four-bar linkage",
          "pantograph"
        ],
        "cluster:2": [
          "escapement",
          "ratchet and pawl",
          "Geneva drive",
          "plate cam"
        ],
        "cluster:3": [
          "degree of freedom",
          "kinematic inversion",
          "Gruebler's equation",
          "instant center"
        ],
        "cluster:4": [
          "dead center",
          "follower jump",
          "backlash"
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
        "totalLength": 1532.1015474670369
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:43:13.666Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "mech-kinematics-and-mechanisms",
      "puzzleRevision": "fnv1a32:9345a1db",
      "board": {
        "width": 1150,
        "height": 750
      },
      "nodes": {
        "term:revolute joint": {
          "x": 919.91,
          "y": 403.98
        },
        "term:prismatic joint": {
          "x": 1032.75,
          "y": 489.47
        },
        "term:cylindrical joint": {
          "x": 980.44,
          "y": 590.74
        },
        "term:helical joint": {
          "x": 919.07,
          "y": 693
        },
        "term:spherical joint": {
          "x": 781.91,
          "y": 664.8
        },
        "term:four-bar linkage": {
          "x": 326.33,
          "y": 502.22
        },
        "term:slider-crank": {
          "x": 619.63,
          "y": 643.94
        },
        "term:pantograph": {
          "x": 520.23,
          "y": 692.61
        },
        "term:Scotch yoke": {
          "x": 402.13,
          "y": 693
        },
        "term:quick-return mechanism": {
          "x": 224.1,
          "y": 667.13
        },
        "term:straight-line linkage": {
          "x": 155.95,
          "y": 552.11
        },
        "term:plate cam": {
          "x": 729.78,
          "y": 295.15
        },
        "term:Geneva drive": {
          "x": 940.6,
          "y": 148.83
        },
        "term:ratchet and pawl": {
          "x": 1055.53,
          "y": 230.13
        },
        "term:escapement": {
          "x": 1037.18,
          "y": 354.84
        },
        "term:degree of freedom": {
          "x": 123.55,
          "y": 361.42
        },
        "term:Gruebler's equation": {
          "x": 479.43,
          "y": 240.69
        },
        "term:kinematic inversion": {
          "x": 139.78,
          "y": 196.96
        },
        "term:instant center": {
          "x": 274.45,
          "y": 118.48
        },
        "term:dead center": {
          "x": 640.48,
          "y": 218.3
        },
        "term:backlash": {
          "x": 441.44,
          "y": 39.09
        },
        "term:follower jump": {
          "x": 722.02,
          "y": 52.03
        },
        "term:kinematic chain": {
          "x": 598.34,
          "y": 558.66
        },
        "term:higher pair": {
          "x": 789.78,
          "y": 392.17
        },
        "term:Grashof condition": {
          "x": 443.34,
          "y": 406.13
        },
        "term:pressure angle": {
          "x": 766.55,
          "y": 164.12
        },
        "term:mechanical advantage": {
          "x": 630.6,
          "y": 398.32
        },
        "term:overconstraint": {
          "x": 410.7,
          "y": 151.96
        },
        "cluster:0": {
          "x": 785.23,
          "y": 526.76
        },
        "cluster:1": {
          "x": 403.14,
          "y": 588.01
        },
        "cluster:2": {
          "x": 920.34,
          "y": 290.32
        },
        "cluster:3": {
          "x": 308.91,
          "y": 309.37
        },
        "cluster:4": {
          "x": 558.57,
          "y": 97.86
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:42:22.395Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-27T09:41:32.796Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
