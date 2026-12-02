// Generated from content/puzzles/the-groups-other-task.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-groups-other-task",
  "title": "The Group's Other Task",
  "category": "business-organizations",
  "categories": [
    "business-organizations",
    "psychology"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book",
    "psychodynamics"
  ],
  "info": {
    "text": "Wilfred Bion's claim that every working group is shadowed by an unconscious one -- reacting to a shared fantasy of rescue, threat, or salvation instead of pursuing its actual task.",
    "links": [
      {
        "href": "https://www.csudh.edu/Assets/csudh-sites/group-relations/documents/recommended-reading/Tavistock%20Primer%20II.pdf"
      }
    ],
    "citations": [
      {
        "title": "Experiences in Groups: And Other Papers",
        "author": "W. R. Bion",
        "publisher": "Tavistock Publications",
        "year": "1961",
        "pages": "“Re-View”"
      },
      {
        "title": "Group Dynamics: A Re-View",
        "author": "W. R. Bion",
        "publisher": "International Journal of Psychoanalysis, 33",
        "year": "1952",
        "pages": "235–247",
        "url": "https://tpocambodia.org/wp-content/uploads/2014/08/Bion-Group-Dynamics-A-Review.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-work-group",
      "name": "The Work Group",
      "color": "teal",
      "fact": "Bion's work group is the mode in which a group actually pursues its stated task: members cooperate around a common purpose, test their ideas against outcomes, and revise course when experience contradicts them. It's the group's rational state -- and, in Bion's view, never the whole story, since every real group also carries the unconscious life the rest of this board describes.",
      "terms": [
        "cooperation",
        "reality testing",
        "common purpose",
        "learning from experience"
      ],
      "seeds": [
        "cooperation",
        "reality testing"
      ],
      "termInfo": {
        "reality testing": "Checking a belief or plan against actual outcomes rather than against how satisfying it feels -- the capacity Bion treats as the work group's defining strength."
      },
      "info": {
        "text": "The rational, task-oriented mode of group functioning -- always present alongside, and often crowded out by, the unconscious basic-assumption life this puzzle explores."
      }
    },
    {
      "id": "cluster-dependency",
      "name": "Dependency",
      "color": "amber",
      "fact": "In dependency (baD), the group behaves as though it exists to be sustained and protected by an all-capable leader, growing passive and helpless while investing that leader with a competence no real person can supply. When the leader inevitably fails to deliver, the group doesn't abandon the assumption -- it typically just looks for a new leader to disappoint it the same way.",
      "terms": [
        "dependency",
        "idealized leader",
        "passivity",
        "helplessness"
      ],
      "seeds": [
        "dependency",
        "passivity"
      ],
      "termInfo": {
        "idealized leader": "The figure the group treats as capable of solving everything, regardless of that person's actual skill or authority -- a role assigned by the group's anxiety, not earned by demonstrated competence."
      },
      "info": {
        "text": "The basic assumption in which a group organizes itself around being cared for and rescued by a leader, rather than around its actual task."
      }
    },
    {
      "id": "cluster-fight-flight",
      "name": "Fight-Flight",
      "color": "magenta",
      "fact": "Fight-flight (baF) organizes the group around a threat: attack it or flee it, but either way treat the enemy -- real, exaggerated, or manufactured as a scapegoat when no real one is at hand -- as the reason the group exists. It mobilizes real energy and real cohesion, which is exactly what makes it so easy to mistake for the work group doing its job.",
      "terms": [
        "fight-flight",
        "scapegoat",
        "self-preservation",
        "enemy"
      ],
      "seeds": [
        "fight-flight",
        "scapegoat"
      ],
      "termInfo": {
        "scapegoat": "A member singled out to stand in for the enemy fight-flight needs, produced by the group itself when no real external threat is available to organize around."
      },
      "info": {
        "text": "The basic assumption in which a group organizes itself around a threat to fight or flee, treating self-preservation as its whole reason for existing."
      }
    },
    {
      "id": "cluster-pairing",
      "name": "Pairing",
      "color": "blue",
      "fact": "Pairing (baP) invests hope in two members whose union -- a project, an idea, a romance, it hardly matters which -- will supposedly produce a leader or a solution not yet born. The group settles into an air of expectant optimism, and because the rescuer is always still on the way, it never actually has to reckon with the problem sitting in front of it.",
      "terms": [
        "pairing",
        "unborn leader",
        "hopeful expectation",
        "avoidance of the present"
      ],
      "seeds": [
        "pairing",
        "hopeful expectation"
      ],
      "termInfo": {
        "unborn leader": "The figure or idea pairing expects to arrive and resolve everything -- powerful precisely because it hasn't appeared yet and so can't yet disappoint anyone, unlike a leader dependency has already installed."
      },
      "info": {
        "text": "The basic assumption in which a group invests its hope in a future rescuer or idea not yet arrived, rather than in anything it could act on now."
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-leader",
      "term": "leader",
      "clusters": [
        0,
        1
      ],
      "fact": "In the work group, a leader's standing rests on demonstrated skill and stays open to correction; in dependency the group instead grants whichever leader it has god-like power to solve everything, a burden no real person can carry for long.",
      "info": {
        "text": "Who the group looks to, and on what basis it grants them authority."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "reality testing",
        "idealized leader"
      ]
    },
    {
      "id": "bridge-hope",
      "term": "hope",
      "clusters": [
        1,
        3
      ],
      "fact": "Both assumptions organize the group around rescue, but place it at a different point in time: dependency invests hope in a leader already present, while pairing displaces that same hope onto a leader or idea that has not yet arrived.",
      "info": {
        "text": "What the group is actually counting on to save it, whether or not that figure has shown up yet."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "idealized leader",
        "unborn leader"
      ]
    },
    {
      "id": "bridge-action",
      "term": "action",
      "clusters": [
        0,
        2
      ],
      "fact": "Work-group action follows reflection and is corrected by its outcomes; fight-flight produces plenty of activity but none of that reflection, discharging anxiety through attack or retreat rather than thought.",
      "info": {
        "text": "What the group actually does, and whether that doing is tested against reality or just discharges tension."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "learning from experience",
        "self-preservation"
      ]
    }
  ],
  "lenses": [
    {
      "id": "displaced-rescuer",
      "prompt": "Which concepts locate the group's rescue or survival in some figure outside its own working capacity?",
      "explanation": "Each basic assumption hands the group's actual working capacity to some other figure: dependency to an idealized leader, fight-flight to an enemy that must be fought or fled, and pairing to a leader or idea not yet born. The work group, by contrast, relies on its own reality-tested effort -- it has no such figure to hand things to.",
      "targets": [
        "idealized leader",
        "enemy",
        "unborn leader"
      ],
      "reasons": {
        "enemy": "Fight-flight's rescuer, in a sense: survival is secured by defeating or evading this figure rather than by the group's own work.",
        "idealized leader": "Dependency's rescuer: a leader granted powers no real person has.",
        "unborn leader": "Pairing's rescuer: not yet arrived, and valuable partly because it hasn't."
      }
    },
    {
      "id": "self-perpetuating-fantasy",
      "prompt": "Which concepts describe a basic-assumption fantasy that can never actually be fulfilled, so the group keeps returning to the same basic assumption?",
      "explanation": "No real leader can supply the total protection dependency demands, so disappointed groups tend to replace leaders rather than abandon the assumption. No rescuing idea is ever finally born in pairing, so the hope simply resets. And if fight-flight's actual enemy is ever defeated, the group is liable to manufacture a substitute -- a scapegoat -- rather than give up the assumption itself. Each basic assumption is structured to reproduce the conditions for its own return.",
      "targets": [
        "idealized leader",
        "scapegoat",
        "unborn leader"
      ],
      "reasons": {
        "idealized leader": "Impossible to satisfy, so the group replaces leaders rather than the assumption.",
        "scapegoat": "Manufactured once a real enemy is gone, keeping fight-flight running on nothing actually external.",
        "unborn leader": "Perpetually not-yet-arrived, so hope never has to be tested against an actual arrival."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What the group came to do",
    "summary": "Bion’s account of how groups can pursue a real task while depending on a rescuer, rallying against an enemy, or waiting for a future solution.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A flood-relief committee has to decide where to send its remaining supplies. It has records of what each shelter needs, but they are incomplete. The committee can put those records side by side, say what is missing, make a decision, and learn from what happens. It can also spend the meeting waiting for its chair to tell it what to do. Both activities can happen in the same room, among people who sincerely want to help. Wilfred Bion wanted to understand how they came to be doing both.\n\n## The work group\n\nBion calls the activity directed toward the shared task the **work group**. Members cooperate around a common purpose and test their judgments against what happens outside the meeting. This **reality testing** might mean discovering that the busiest shelter already received a delivery and changing the plan accordingly. The group can rely on a chair who knows how to coordinate deliveries. It can also correct the chair when someone else has better information. Learning from experience requires letting the work tell the group how well it is doing.\n\nAlongside this, Bion heard groups behaving as though they had agreed on an entirely different purpose. He called such an unspoken premise a **basic assumption**. It can give a meeting its emotional direction without anyone proposing it or voting for it.\n\n## Three ways a group can use its energy\n\nIn **dependency**, the group behaves as though a leader can supply everything it needs. Members with information of their own wait passively for the chair’s judgment. When the chair disappoints them, replacing the chair can feel like a solution. The next one inherits the same impossible job.\n\nIn **fight-flight**, the group’s purpose becomes attacking or escaping a threat. The committee may come alive as soon as it has a rival agency to blame. A real threat can call for decisive action. The question in Bion’s terms is what the action accomplishes. If the agency becomes a **scapegoat**, the group gets relief and a sense of unity while the decision about supplies stays where it was.\n\nIn **pairing**, two members or their collaboration carry the group’s hope. Perhaps the logistics lead and the data lead will come back next week with a plan that makes the difficult choice disappear. Bion calls the hoped-for figure the **unborn leader**. The group needs the solution to remain in the future because that is where it can still be imagined as perfect. A plan anyone tries today would have to show its limits.\n\nThese are ways a group can function, and the same people can move among them in a single meeting. The thread to follow is what the group learns from its next action. A decision about supplies can be revised in light of what happens. Waiting for rescue can be sustained simply by putting its hopes in a different person or postponing the decision again."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
      },
      {
        "name": "Codex (GPT-6.2 Sol)",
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
      "puzzleId": "the-groups-other-task",
      "puzzleRevision": "fnv1a32:8d0fb26b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cooperation": {
          "x": 729.95,
          "y": 54.56,
          "pinned": false
        },
        "term:reality testing": {
          "x": 606.99,
          "y": 96.44,
          "pinned": false
        },
        "term:common purpose": {
          "x": 850.41,
          "y": 93.98,
          "pinned": false
        },
        "term:learning from experience": {
          "x": 732.08,
          "y": 212.8,
          "pinned": false
        },
        "term:dependency": {
          "x": 355.98,
          "y": 23,
          "pinned": false
        },
        "term:idealized leader": {
          "x": 447.3,
          "y": 115.34,
          "pinned": false
        },
        "term:passivity": {
          "x": 249,
          "y": 36.63,
          "pinned": false
        },
        "term:helplessness": {
          "x": 312.1,
          "y": 131.75,
          "pinned": false
        },
        "term:fight-flight": {
          "x": 611.82,
          "y": 597,
          "pinned": false
        },
        "term:scapegoat": {
          "x": 532.38,
          "y": 515.04,
          "pinned": false
        },
        "term:self-preservation": {
          "x": 651.59,
          "y": 463.45,
          "pinned": false
        },
        "term:enemy": {
          "x": 708.52,
          "y": 566,
          "pinned": false
        },
        "term:pairing": {
          "x": 346.96,
          "y": 266.73,
          "pinned": false
        },
        "term:unborn leader": {
          "x": 444.6,
          "y": 319.52,
          "pinned": false
        },
        "term:hopeful expectation": {
          "x": 219.1,
          "y": 243.85,
          "pinned": false
        },
        "term:avoidance of the present": {
          "x": 304.67,
          "y": 406.11,
          "pinned": false
        },
        "term:leader": {
          "x": 519.61,
          "y": 23,
          "pinned": false
        },
        "term:hope": {
          "x": 416.44,
          "y": 221.96,
          "pinned": false
        },
        "term:action": {
          "x": 700.13,
          "y": 351.68,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2701.56,
        "score": 2701.5585155310687
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:00.387Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-groups-other-task",
      "puzzleRevision": "fnv1a32:8d0fb26b",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 238.11,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 557.89,
          "pinned": false
        },
        "cluster:2": {
          "x": 797.45,
          "y": 398,
          "pinned": false
        },
        "cluster:3": {
          "x": 252.55,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:leader": {
          "x": 550.87,
          "y": 408.72,
          "pinned": false
        },
        "term:hope": {
          "x": 443.93,
          "y": 422.79,
          "pinned": false
        },
        "term:action": {
          "x": 631.37,
          "y": 390.12,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "cooperation",
          "reality testing",
          "common purpose",
          "learning from experience"
        ],
        "cluster:1": [
          "dependency",
          "idealized leader",
          "passivity",
          "helplessness"
        ],
        "cluster:2": [
          "fight-flight",
          "scapegoat",
          "self-preservation",
          "enemy"
        ],
        "cluster:3": [
          "pairing",
          "unborn leader",
          "hopeful expectation",
          "avoidance of the present"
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
        "totalLength": 228.087729525637
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:03.034Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-groups-other-task",
      "puzzleRevision": "fnv1a32:8d0fb26b",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:cooperation": {
          "x": 145.49,
          "y": 371.32
        },
        "term:reality testing": {
          "x": 360.68,
          "y": 200.98
        },
        "term:common purpose": {
          "x": 123.8,
          "y": 242.36
        },
        "term:learning from experience": {
          "x": 315.12,
          "y": 456.27
        },
        "term:dependency": {
          "x": 516.65,
          "y": 22
        },
        "term:idealized leader": {
          "x": 514.67,
          "y": 223.51
        },
        "term:passivity": {
          "x": 654.42,
          "y": 22
        },
        "term:helplessness": {
          "x": 746.82,
          "y": 95.16
        },
        "term:fight-flight": {
          "x": 610.02,
          "y": 598
        },
        "term:scapegoat": {
          "x": 433.94,
          "y": 598
        },
        "term:self-preservation": {
          "x": 477.03,
          "y": 374.79
        },
        "term:enemy": {
          "x": 337.88,
          "y": 597.77
        },
        "term:pairing": {
          "x": 772.25,
          "y": 204.05
        },
        "term:unborn leader": {
          "x": 657.81,
          "y": 214.77
        },
        "term:hopeful expectation": {
          "x": 874.79,
          "y": 290.06
        },
        "term:avoidance of the present": {
          "x": 771.69,
          "y": 446.62
        },
        "term:leader": {
          "x": 448.41,
          "y": 121.96
        },
        "term:hope": {
          "x": 598.59,
          "y": 302.15
        },
        "term:action": {
          "x": 366,
          "y": 318.86
        },
        "cluster:0": {
          "x": 253.29,
          "y": 296.02
        },
        "cluster:1": {
          "x": 588.17,
          "y": 111.67
        },
        "cluster:2": {
          "x": 515.25,
          "y": 512.91
        },
        "cluster:3": {
          "x": 681.54,
          "y": 327.19
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:14:05.781Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:13:57.411Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
