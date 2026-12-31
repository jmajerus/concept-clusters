// Generated from content/puzzles/human-out-of-the-loop.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "human-out-of-the-loop",
  "title": "Human Out of the Loop",
  "category": "peace-conflict-studies",
  "categories": [
    "peace-conflict-studies",
    "political-science",
    "science-technology-society"
  ],
  "subcategories": {
    "peace-conflict-studies": "war-militarism",
    "political-science": "international-relations",
    "science-technology-society": "automation-accountability"
  },
  "info": {
    "text": "Algorithmic targeting compresses the kill chain into machine time, erodes the human checkpoints meant to catch error, and lets a doctrine of clean, riskless precision go unexamined even as it fails on its own terms.",
    "citations": [
      {
        "title": "Army of None: Autonomous Weapons and the Future of War",
        "author": "Scharre, Paul",
        "publisher": "W. W. Norton",
        "year": "2018"
      },
      {
        "title": "Killer Robots",
        "author": "Sparrow, Robert",
        "publisher": "Journal of Applied Philosophy 24(1)",
        "year": "2007",
        "pages": "62–77"
      },
      {
        "title": "Zero-casualty warfare",
        "author": "Rogers, A. P. V.",
        "publisher": "International Review of the Red Cross 82(837)",
        "year": "2000",
        "url": "https://international-review.icrc.org/sites/default/files/S1560775500075453a.pdf"
      },
      {
        "title": "Living Under Drones: Death, Injury, and Trauma to Civilians from US Drone Practices in Pakistan",
        "author": "International Human Rights and Conflict Resolution Clinic (Stanford Law School); Global Justice Clinic (NYU School of Law)",
        "year": "2012"
      },
      {
        "title": "Mind the Gap: The Lack of Accountability for Killer Robots",
        "author": "Human Rights Watch; International Human Rights Clinic, Harvard Law School",
        "year": "2015",
        "url": "https://hls.harvard.edu/today/human-rights-clinic-releases-report-accountability-killer-robots"
      },
      {
        "title": "Meaningful Human Control over Autonomous Systems: A Philosophical Account",
        "author": "Santoni de Sio, Filippo; van den Hoven, Jeroen",
        "publisher": "Frontiers in Robotics and AI 5",
        "year": "2018",
        "url": "https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2018.00015/full"
      }
    ]
  },
  "clusters": [
    {
      "id": "automated-kill-chain",
      "name": "The Automated Kill Chain",
      "color": "teal",
      "fact": "Scharre's central concern and Russell's Slaughterbots scenario converge on the same mechanism: compressing the find-fix-track-target-engage-assess cycle into machine time is what makes removing a human from the loop operationally attractive, not a side effect of it.",
      "terms": [
        "Sensor Fusion",
        "Target Recognition",
        "Algorithmic Combat Speed",
        "Facial-Recognition Targeting",
        "Micro-Drone Swarms"
      ],
      "seeds": [
        "Sensor Fusion",
        "Target Recognition"
      ],
      "termInfo": {
        "Algorithmic Combat Speed": {
          "text": "Compressing Boyd's observe-orient-decide-act decision cycle to act faster than an opponent -- the tempo argument automation is meant to win.",
          "links": [
            {
              "href": "wiki:OODA loop"
            }
          ]
        },
        "Facial-Recognition Targeting": {
          "text": "Matching a face captured by a sensor against a database, used here as the identification method in the Slaughterbots scenario.",
          "links": [
            {
              "href": "wiki:Facial recognition system"
            }
          ]
        },
        "Micro-Drone Swarms": {
          "text": "Coordinated, low-cost aerial units operating collectively -- the delivery mechanism Slaughterbots dramatizes for autonomous targeting at scale.",
          "links": [
            {
              "href": "wiki:Swarm robotics"
            }
          ]
        },
        "Sensor Fusion": {
          "text": "Combining data from multiple sensors so the resulting picture carries less uncertainty than any single sensor alone.",
          "links": [
            {
              "href": "wiki:Sensor fusion"
            }
          ]
        },
        "Target Recognition": {
          "text": "The technical process of classifying a sensed object as a valid target, whether by a human operator or an algorithm.",
          "links": [
            {
              "href": "wiki:Automatic target recognition"
            }
          ]
        }
      },
      "info": {
        "text": "The military targeting cycle -- find, fix, track, target, engage, assess -- that automation compresses from a human deliberation into machine time.",
        "links": [
          {
            "href": "wiki:Kill chain (military)"
          }
        ]
      }
    },
    {
      "id": "responsibility-gap",
      "name": "The Responsibility Gap",
      "color": "amber",
      "fact": "Sparrow's responsibility gap names a real structural failure: when a lethal decision is distributed across programmers, commanders, and machine behavior no one fully predicted, existing legal and moral frameworks for assigning blame stop finding a clear target.",
      "terms": [
        "Chain of Command",
        "Meaningful Human Control",
        "Algorithmic Decision-Making",
        "Programmer Liability",
        "War Crime Attribution"
      ],
      "seeds": [
        "Chain of Command",
        "Meaningful Human Control"
      ],
      "termInfo": {
        "Algorithmic Decision-Making": {
          "text": "The use of data, machines, and algorithms to make decisions with varying degrees of human oversight, across contexts from public administration to targeting.",
          "links": [
            {
              "href": "wiki:Automated decision-making"
            }
          ]
        },
        "Chain of Command": {
          "text": "The line of authority and responsibility along which orders and accountability pass within a military organization.",
          "links": [
            {
              "href": "wiki:Command hierarchy"
            }
          ]
        },
        "Meaningful Human Control": {
          "text": "The standard, first proposed by the NGO Article 36 in 2013 and developed philosophically by Santoni de Sio and van den Hoven, that humans should remain in control of, and morally responsible for, lethal decisions.",
          "links": [
            {
              "href": "https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2018.00015/full"
            }
          ]
        },
        "Programmer Liability": {
          "text": "One specific proposed locus of the responsibility gap: whether the person who wrote a targeting system's code can be held accountable for what it later does in combat. Human Rights Watch and Harvard's International Human Rights Clinic found programmers, manufacturers, and military personnel could all escape liability.",
          "links": [
            {
              "href": "https://hls.harvard.edu/today/human-rights-clinic-releases-report-accountability-killer-robots"
            }
          ]
        },
        "War Crime Attribution": {
          "text": "The legal process of establishing individual responsibility for a violation of the laws of war -- the process a responsibility gap disrupts.",
          "links": [
            {
              "href": "wiki:War crime"
            }
          ]
        }
      },
      "info": {
        "text": "The philosophical and legal problem of assigning blame when a lethal decision emerges from distributed human-machine systems no single actor fully controlled.",
        "links": [
          {
            "href": "https://arxiv.org/pdf/2604.20868"
          }
        ]
      }
    },
    {
      "id": "riskless-war-illusion",
      "name": "The Riskless War Illusion",
      "color": "blue",
      "fact": "Military law (Rogers), security-studies critiques of the Revolution in Military Affairs, and peace studies (Omar, citing the Stanford/NYU 'Living Under Drones' findings) converge independently on the same verdict: the promise of clean, riskless precision does not survive contact with what these weapons actually do in populated areas.",
      "terms": [
        "Surgical Strike",
        "Zero-Casualty Warfare",
        "Precision-Guided Munitions",
        "Circular Error Probable",
        "Collateral Damage"
      ],
      "seeds": [
        "Surgical Strike",
        "Zero-Casualty Warfare"
      ],
      "termInfo": {
        "Circular Error Probable": {
          "text": "A weapon system's precision, measured as the radius expected to contain half of all shots fired at a target.",
          "links": [
            {
              "href": "wiki:Circular error probable"
            }
          ]
        },
        "Collateral Damage": {
          "text": "Incidental harm to people or property not the intended target of an attack.",
          "links": [
            {
              "href": "wiki:Collateral damage"
            }
          ]
        },
        "Precision-Guided Munitions": {
          "text": "Weapons using guidance systems -- GPS, laser, or infrared -- to strike a designated target with far less margin of error than unguided munitions.",
          "links": [
            {
              "href": "wiki:Precision-guided munition"
            }
          ]
        },
        "Surgical Strike": {
          "text": "A military attack intended to damage only a specific target with minimal collateral damage.",
          "links": [
            {
              "href": "wiki:Surgical strike"
            }
          ]
        },
        "Zero-Casualty Warfare": {
          "text": "A.P.V. Rogers' own term for the doctrine of minimizing military and civilian casualties through precision technology and legal restraint.",
          "links": [
            {
              "href": "https://international-review.icrc.org/sites/default/files/S1560775500075453a.pdf"
            }
          ]
        }
      },
      "info": {
        "text": "Whether precision targeting and a doctrine of 'zero-casualty' warfare deliver on their own promise of clean, low-risk conflict.",
        "links": [
          {
            "href": "https://international-review.icrc.org/sites/default/files/S1560775500075453a.pdf"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "target-verification",
      "term": "Target Verification",
      "clusters": [
        2,
        1
      ],
      "fact": "Rogers treats target verification as the safeguard that makes precision claims legally meaningful; as verification is delegated to sensors and algorithms, the accountability that verification was supposed to anchor goes with it.",
      "info": {
        "text": "The legal requirement, discussed at length by Rogers, to confirm a target is a legitimate military objective before an attack -- the human judgment automation is displacing.",
        "links": [
          {
            "href": "https://international-review.icrc.org/sites/default/files/S1560775500075453a.pdf"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "human-in-the-loop",
      "term": "Human-in-the-Loop",
      "clusters": [
        0,
        1
      ],
      "fact": "Removing meaningful human judgment from the kill chain isn't a parallel problem to the responsibility gap -- it's what produces it. Every stage automated out of human hands is a stage no longer anchoring accountability to a person.",
      "info": {
        "text": "Design and policy language for keeping a human decision-maker inside an otherwise automated process.",
        "links": [
          {
            "href": "wiki:Human-in-the-loop"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Algorithmic Combat Speed",
        "Chain of Command"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "signature-strike",
      "term": "Signature Strike",
      "clusters": [
        0,
        2
      ],
      "fact": "A signature strike targets a pattern of behavior rather than a confirmed identity -- the automated kill chain's own logic of speed and pattern-matching, applied exactly where it collides with the individualized verification a precision claim requires.",
      "info": {
        "text": "A strike where the target's identity is unknown but their observed 'pattern of life' is taken to indicate involvement in militant activity.",
        "links": [
          {
            "href": "https://www.thebureauinvestigates.com/explainers/glossary-of-drone-warfare"
          }
        ]
      },
      "relationKind": "contrast",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    }
  ],
  "lenses": [
    {
      "id": "targeting-technology-components",
      "prompt": "Which concepts name a specific technical component or process inside an automated targeting system, rather than the broader effect that component produces?",
      "explanation": "These four name discrete pieces of the targeting pipeline. Excluding Algorithmic Combat Speed keeps the lens on the components themselves, not on the emergent effect of chaining them together.",
      "targets": [
        "Sensor Fusion",
        "Target Recognition",
        "Facial-Recognition Targeting",
        "Micro-Drone Swarms"
      ],
      "reasons": {
        "Facial-Recognition Targeting": "A concrete identification method built into the pipeline, drawn directly from the Slaughterbots scenario.",
        "Micro-Drone Swarms": "A deployed hardware/software system, not a resulting capability.",
        "Sensor Fusion": "Combines multiple sensor inputs into a single targeting picture -- a data-processing component, not the decision it feeds.",
        "Target Recognition": "The specific software function that classifies a sensed object as a valid target."
      }
    },
    {
      "id": "safeguards-under-pressure",
      "prompt": "Which concepts name a checkpoint, actor, or practice meant to catch a targeting error before lethal force is used -- the safeguards this puzzle's own bridges show eroding as speed and automation increase?",
      "explanation": "Each of these names a point where human judgment was meant to intervene before harm occurred. The automated-kill-chain to responsibility-gap bridge (Human-in-the-Loop) and the riskless-war-illusion to responsibility-gap bridge (Target Verification) each trace how increasing speed and automation erode a specific safeguard rather than removing accountability all at once.",
      "targets": [
        "Target Verification",
        "Human-in-the-Loop",
        "Meaningful Human Control",
        "Chain of Command"
      ],
      "reasons": {
        "Chain of Command": "The traditional structure that target verification and meaningful human control were meant to run through.",
        "Human-in-the-Loop": "This bridge's subject; names exactly the safeguard combat speed pressures out.",
        "Meaningful Human Control": "The standard Article 36 proposed, and Santoni de Sio and van den Hoven developed, for the oversight a lethal decision is supposed to require.",
        "Target Verification": "Rogers' own procedural safeguard, explicitly this bridge's subject."
      }
    },
    {
      "id": "the-broken-promise",
      "prompt": "Which concepts name a specific reassurance about safety or control that this puzzle's own evidence shows failing to hold?",
      "explanation": "Precision, safety, and oversight are each promised by name here -- and each is shown breaking down elsewhere on this board: the Riskless War Illusion cluster undercuts the first two, the Responsibility Gap cluster and both of its bridges undercut the rest. The lens deliberately draws a fifth target, Target Verification, alongside the other four, because this puzzle's own bridge facts already name its erosion as part of the same pattern -- leaving it out to match a round number would have been the wrong reason to exclude it.",
      "targets": [
        "Surgical Strike",
        "Zero-Casualty Warfare",
        "Meaningful Human Control",
        "Human-in-the-Loop",
        "Target Verification"
      ],
      "reasons": {
        "Human-in-the-Loop": "Names the safeguard that Target Verification's erosion, and this bridge itself, show breaking down.",
        "Meaningful Human Control": "Promises oversight that this puzzle's own accountability terms show eroding.",
        "Surgical Strike": "Promises precision that Circular Error Probable and Collateral Damage undercut.",
        "Target Verification": "Rogers' own safeguard; the B-C bridge shows exactly how its erosion breaks the promise of legally meaningful precision.",
        "Zero-Casualty Warfare": "Names the doctrine this puzzle's own sourcing (Rogers, Kahn, Omar) shows failing in practice."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "## The kill chain in machine time\r\n\r\nMilitary planners describe an attack as a cycle: find the target, fix its location, track it, decide to target it, engage it, and assess the result. Every stage once ran through human judgment, and automation is compressing each one. Sensor fusion combines radar, video, and signals data into a single picture with less uncertainty than any one sensor alone. Automatic target recognition then classifies what that picture shows.\r\n\r\nThe case for automating further rests on speed. Strategists borrowed John Boyd's observe–orient–decide–act loop to argue that whoever completes the cycle faster wins. When machines fight machines, a person deliberating is the slowest link.\r\n\r\nPaul Scharre's *Army of None* (2018) sorts weapons by where the person sits:\r\n\r\n- **In the loop:** a human chooses each target.\r\n- **On the loop:** the system selects and engages targets on its own, and a human supervises and can stop it.\r\n- **Out of the loop:** no one is positioned to intervene.\r\n\r\nThe pressure of speed pushes from the first arrangement toward the third. *Slaughterbots*, a 2017 short film made with the computer scientist Stuart Russell, showed where that leads: swarms of cheap drones using facial recognition to find and kill individuals.\r\n\r\n## The promise of precision\r\n\r\nPrecision-guided munitions steer themselves by GPS, laser, or infrared. They made possible the surgical strike, an attack meant to destroy one target and nothing around it. The military lawyer A. P. V. Rogers called the larger aspiration zero-casualty warfare, meaning precision and legal restraint working together to minimize deaths on every side.\r\n\r\nPrecision has limits that the word hides. It is measured statistically. Circular error probable is the radius within which half of a weapon's shots are expected to land, so the other half land outside it.\r\n\r\nPrecision about where a munition lands also says nothing about whether the right target was chosen. International humanitarian law requires an attacker to do everything feasible to verify that a target is a military objective. Rogers treats that verification as what gives a claim of precision its legal meaning.\r\n\r\nThe signature strike shows what happens when verification thins out. It targets a person whose identity is unknown, on the strength of an observed \"pattern of life.\" In 2012, human rights clinics at Stanford and NYU published *Living Under Drones*, documenting the civilian deaths and everyday fear that such strikes produced in northwest Pakistan.\r\n\r\n## The responsibility gap\r\n\r\nThe laws of war assign blame for crimes to individuals. Responsibility runs along the chain of command, from the soldier who acts to the officers who ordered or failed to prevent the act.\r\n\r\nIn 2007 the philosopher Robert Sparrow argued that autonomous weapons break this arrangement, a problem he called the responsibility gap. Suppose a machine selects and kills a target that no person chose. The programmer did not foresee that particular act, the commander did not order it, and the machine cannot be punished. Human Rights Watch and Harvard's International Human Rights Clinic reached the same conclusion about existing law in *Mind the Gap* (2015): programmers, manufacturers, and military personnel could all escape liability.\r\n\r\nThe main proposal for closing the gap is meaningful human control. The British NGO Article 36 put the standard forward in 2013. The philosophers Filippo Santoni de Sio and Jeroen van den Hoven later developed it into an account of what such control requires. Its core demand is that a person remain able to understand each lethal decision, intervene in it, and answer for it."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Opus 5.5)",
        "kind": "generative"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "human-out-of-the-loop",
      "puzzleRevision": "fnv1a32:342b44a1",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:Sensor Fusion": {
          "x": 458.73,
          "y": 179.7,
          "pinned": false
        },
        "term:Target Recognition": {
          "x": 577.82,
          "y": 95.89,
          "pinned": false
        },
        "term:Algorithmic Combat Speed": {
          "x": 300.66,
          "y": 239.55,
          "pinned": false
        },
        "term:Facial-Recognition Targeting": {
          "x": 234.46,
          "y": 38.38,
          "pinned": false
        },
        "term:Micro-Drone Swarms": {
          "x": 427.35,
          "y": 38,
          "pinned": false
        },
        "term:Chain of Command": {
          "x": 436.07,
          "y": 472.42,
          "pinned": false
        },
        "term:Meaningful Human Control": {
          "x": 332.5,
          "y": 612,
          "pinned": false
        },
        "term:Algorithmic Decision-Making": {
          "x": 554.99,
          "y": 612,
          "pinned": false
        },
        "term:Programmer Liability": {
          "x": 154.74,
          "y": 555.45,
          "pinned": false
        },
        "term:War Crime Attribution": {
          "x": 277.66,
          "y": 427.9,
          "pinned": false
        },
        "term:Surgical Strike": {
          "x": 713.04,
          "y": 332.11,
          "pinned": false
        },
        "term:Zero-Casualty Warfare": {
          "x": 731.57,
          "y": 514.72,
          "pinned": false
        },
        "term:Precision-Guided Munitions": {
          "x": 881.1,
          "y": 387.98,
          "pinned": false
        },
        "term:Circular Error Probable": {
          "x": 740.24,
          "y": 166.63,
          "pinned": false
        },
        "term:Collateral Damage": {
          "x": 909.45,
          "y": 206.75,
          "pinned": false
        },
        "term:Target Verification": {
          "x": 605.49,
          "y": 418.28,
          "pinned": true
        },
        "term:Human-in-the-Loop": {
          "x": 434.33,
          "y": 324.05,
          "pinned": true
        },
        "term:Signature Strike": {
          "x": 591.85,
          "y": 251.29,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3723.26,
        "score": 3723.2598385719457
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-18T05:25:18.922Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "human-out-of-the-loop",
      "puzzleRevision": "fnv1a32:342b44a1",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 559.96,
          "pinned": false
        },
        "cluster:1": {
          "x": 294.55,
          "y": 317.02,
          "pinned": false
        },
        "cluster:2": {
          "x": 755.45,
          "y": 317.02,
          "pinned": false
        }
      },
      "bridges": {
        "term:Target Verification": {
          "x": 525,
          "y": 317.02,
          "pinned": false
        },
        "term:Human-in-the-Loop": {
          "x": 284.13,
          "y": 490.54,
          "pinned": false
        },
        "term:Signature Strike": {
          "x": 736.31,
          "y": 478.29,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Sensor Fusion",
          "Target Recognition",
          "Algorithmic Combat Speed",
          "Facial-Recognition Targeting",
          "Micro-Drone Swarms"
        ],
        "cluster:1": [
          "Chain of Command",
          "Meaningful Human Control",
          "Algorithmic Decision-Making",
          "Programmer Liability",
          "War Crime Attribution"
        ],
        "cluster:2": [
          "Surgical Strike",
          "Zero-Casualty Warfare",
          "Precision-Guided Munitions",
          "Circular Error Probable",
          "Collateral Damage"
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
        "totalLength": 411.9446003322896
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:30:57.372Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "human-out-of-the-loop",
      "puzzleRevision": "fnv1a32:342b44a1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Sensor Fusion": {
          "x": 692.01,
          "y": 184.68
        },
        "term:Target Recognition": {
          "x": 411.73,
          "y": 274.82
        },
        "term:Algorithmic Combat Speed": {
          "x": 717.5,
          "y": 22
        },
        "term:Facial-Recognition Targeting": {
          "x": 341.89,
          "y": 38.72
        },
        "term:Micro-Drone Swarms": {
          "x": 536.3,
          "y": 22
        },
        "term:Chain of Command": {
          "x": 775.05,
          "y": 283.32
        },
        "term:Meaningful Human Control": {
          "x": 580.9,
          "y": 337.83
        },
        "term:Algorithmic Decision-Making": {
          "x": 854.95,
          "y": 598
        },
        "term:Programmer Liability": {
          "x": 877,
          "y": 402.01
        },
        "term:War Crime Attribution": {
          "x": 651.5,
          "y": 598
        },
        "term:Surgical Strike": {
          "x": 316.55,
          "y": 573.42
        },
        "term:Zero-Casualty Warfare": {
          "x": 431.16,
          "y": 439.5
        },
        "term:Precision-Guided Munitions": {
          "x": 101.9,
          "y": 242.09
        },
        "term:Circular Error Probable": {
          "x": 145.45,
          "y": 591.1
        },
        "term:Collateral Damage": {
          "x": 73.55,
          "y": 429.57
        },
        "term:Target Verification": {
          "x": 477.75,
          "y": 598
        },
        "term:Human-in-the-Loop": {
          "x": 841.01,
          "y": 149.89
        },
        "term:Signature Strike": {
          "x": 278.83,
          "y": 216.8
        },
        "cluster:0": {
          "x": 534.87,
          "y": 147.58
        },
        "cluster:1": {
          "x": 722.92,
          "y": 441.64
        },
        "cluster:2": {
          "x": 243.88,
          "y": 404.5
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:31:00.514Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-18T05:25:03.231Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
