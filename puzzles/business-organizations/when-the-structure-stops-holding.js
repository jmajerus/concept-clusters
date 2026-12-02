// Generated from content/puzzles/when-the-structure-stops-holding.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "when-the-structure-stops-holding",
  "title": "When the Structure Stops Holding",
  "category": "business-organizations",
  "categories": [
    "business-organizations",
    "psychology"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Larry Hirschhorn's account of how groups turn real work-risk into something bearable through boundaries, what they fall back on when that fails, and why postindustrial organizations lose the old bureaucratic defenses that used to do this work automatically.",
    "links": [
      {
        "href": "https://www.cfar.com/hirschhorn/"
      }
    ],
    "citations": [
      {
        "title": "The Workplace Within: Psychodynamics of Organizational Life",
        "author": "Larry Hirschhorn",
        "publisher": "MIT Press",
        "year": "1988",
        "pages": "Especially pp. 3, 10, and 57",
        "url": "https://mitpress.mit.edu/9780262081696/the-workplace-within/"
      },
      {
        "title": "The Primary Risk",
        "author": "Larry Hirschhorn",
        "publisher": "Human Relations, 52(1)",
        "year": "1999",
        "pages": "5–23",
        "url": "https://journals.sagepub.com/doi/10.1177/001872679905200102"
      },
      {
        "title": "The New Boundaries of the “Boundaryless” Company",
        "author": "Larry Hirschhorn and Thomas Gilmore",
        "publisher": "Harvard Business Review",
        "year": "1992",
        "url": "https://hbr.org/1992/05/the-new-boundaries-of-the-boundaryless-company"
      },
      {
        "title": "Reworking Authority: Leading and Following in the Post-Modern Organization",
        "author": "Larry Hirschhorn",
        "publisher": "MIT Press",
        "year": "1998",
        "url": "https://mitpress.mit.edu/9780262581738/reworking-authority/"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-primary-risk",
      "name": "Primary Risk and Boundary",
      "color": "teal",
      "fact": "Hirschhorn starts from a distinction Bion and Jaques don't quite make: some anxiety in work is neurotic, produced by unconscious fantasy, but some is primary risk -- the real, unavoidable danger of doing anything that actually matters, whose outcome genuinely isn't guaranteed. Clear task and authority boundaries let a group take on that real risk together instead of dissolving it into defense; a reparative culture goes further, letting members acknowledge both their aggression and their dependency in the same relationship instead of splitting the two apart.",
      "terms": [
        "primary risk",
        "task boundary",
        "authority boundary",
        "reparative culture"
      ],
      "seeds": [
        "primary risk",
        "task boundary"
      ],
      "termInfo": {
        "authority boundary": "The line marking who has legitimate standing to decide a given question -- distinct from the task boundary, which marks what the work itself does and doesn't include.",
        "reparative culture": "Hirschhorn's proposed alternative to defensive splitting: a way of relating that lets people acknowledge both aggression and dependency toward the same other person, rather than assigning one to an idealized figure and the other to a devalued one."
      },
      "info": {
        "text": "The real, unavoidable risk in doing meaningful work, and the boundaries that let a group take it on together instead of defending against it."
      }
    },
    {
      "id": "cluster-social-defenses",
      "name": "Social Defenses",
      "color": "amber",
      "fact": "When boundaries fail to hold the anxiety, Hirschhorn catalogs three ways groups defend against it instead of working through it: falling into Bion's basic-assumption behavior, forming a covert coalition -- an unspoken alliance, often crossing the org chart, organized around avoiding a shared threat rather than around the stated task -- or ritualizing a procedure so thoroughly that performing it correctly quietly replaces thinking about what it's for.",
      "terms": [
        "basic assumption behavior",
        "covert coalition",
        "organizational ritual",
        "denial"
      ],
      "seeds": [
        "organizational ritual",
        "denial"
      ],
      "termInfo": {
        "basic assumption behavior": "Bion's term for a group unconsciously organizing around dependency, fight-flight, or pairing instead of its actual task -- one of three defense types in Hirschhorn's typology, not the whole of it.",
        "covert coalition": "An unofficial alliance -- sometimes among people who'd otherwise have little in common, including across levels of the hierarchy -- that forms specifically to manage a shared anxiety, and can undermine the group's stated task without ever being named or discussed.",
        "organizational ritual": "A procedure performed so exactly, and so often, that getting the form right quietly substitutes for asking whether it still serves the task at all."
      },
      "info": {
        "text": "Hirschhorn's typology of what a group falls back on when its boundaries stop containing the anxiety of real work."
      }
    },
    {
      "id": "cluster-postindustrial-bargain",
      "name": "The Postindustrial Bargain",
      "color": "magenta",
      "fact": "Hirschhorn's larger historical argument is that postindustrial organizations -- flatter, team-based, matrixed, with authority spread across shifting project relationships instead of a fixed chain of command -- strip away the very structural defenses Jaques described. Bureaucratic hierarchy used to absorb anxiety on people's behalf; matrix management and its diffuse, overlapping lines of authority don't. What has to fill that gap, in Hirschhorn's account, is personal authority: the capacity to lead through relationship and demonstrated judgment rather than through the automatic authority a fixed rung on the ladder used to supply.",
      "terms": [
        "postindustrial organization",
        "matrix management",
        "eroded structural defense",
        "personal authority"
      ],
      "seeds": [
        "matrix management",
        "postindustrial organization"
      ],
      "termInfo": {
        "eroded structural defense": "Hirschhorn's claim that flatter, team-based organizations dismantle the rigid bureaucratic roles that used to absorb anxiety on their members' behalf, whether or not anything replaces that function.",
        "matrix management": "A structure in which employees report along two or more lines at once -- a functional manager and a project manager, say -- trading a single clear chain of command for flexibility.",
        "personal authority": "Authority earned and continually renewed through relationship, competence, and trust, rather than granted automatically by a fixed position in a hierarchy -- what Hirschhorn argues has to substitute for eroded structural defenses."
      },
      "info": {
        "text": "Hirschhorn's claim that flatter, team-based organizations strip away the old bureaucratic defenses, and what has to replace them."
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-anxiety",
      "term": "anxiety",
      "clusters": [
        0,
        1
      ],
      "fact": "Boundaries and primary risk are Hirschhorn's account of anxiety worked through; social defenses are what takes over when that structure isn't there, or doesn't hold. The same anxious material either gets bounded and used, or gets defended against and acted out instead.",
      "info": {
        "text": "The same underlying anxiety, either contained and worked with or defended against and acted out."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "task boundary",
        "basic assumption behavior"
      ]
    },
    {
      "id": "bridge-structure",
      "term": "structure",
      "clusters": [
        2,
        1
      ],
      "fact": "As bureaucratic structure erodes, the informal defenses don't disappear along with it -- they proliferate, filling the gap the old rigid roles used to fill. A covert coalition or a clung-to ritual is easier to find precisely where fixed structural authority has stopped doing that containing work automatically.",
      "info": {
        "text": "What happens to the informal defenses once the formal structure that used to make them less necessary breaks down."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "eroded structural defense",
        "covert coalition"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "bridge-authority",
      "term": "authority",
      "clusters": [
        0,
        2
      ],
      "fact": "Authority means something different depending on the organizational form: a fixed authority boundary tells you who decides because of the role they occupy, while personal authority in a postindustrial organization has to be earned and re-earned through relationship and demonstrated judgment, since the role alone no longer settles the question.",
      "info": {
        "text": "Who gets to decide, and what makes that legitimate -- a fixed line versus an ongoing relationship."
      },
      "relationKind": "contrast",
      "idealTerms": [
        "authority boundary",
        "personal authority"
      ]
    }
  ],
  "lenses": [
    {
      "id": "relational-not-fixed",
      "prompt": "Which concepts depend on an ongoing relationship rather than being settled once and for all?",
      "explanation": "None of these can simply be established and then assumed stable. A reparative culture has to keep re-acknowledging both aggression and dependency as relationships evolve; a covert coalition holds together only as long as its unspoken members keep quietly reinforcing it; and personal authority has to be continually earned and re-earned through demonstrated judgment, unlike a title that, once granted, doesn't need renewing.",
      "targets": [
        "reparative culture",
        "covert coalition",
        "personal authority"
      ],
      "reasons": {
        "covert coalition": "Held together only by its members' continued, unspoken participation.",
        "personal authority": "Must be re-earned through relationship and judgment, not granted permanently by a role.",
        "reparative culture": "Sustained by ongoing acknowledgment, not established once by policy."
      }
    },
    {
      "id": "when-structure-cant-help",
      "prompt": "Which concepts describe what fixed structural authority used to do automatically, its disappearance, or what fills the gap it leaves?",
      "explanation": "This is Hirschhorn's postindustrial claim in miniature. A task boundary is what used to do this containing work automatically; eroded structural defense names its disappearance in flatter, matrixed organizations; and what fills the resulting gap is either an improvised defense like covert coalition or something meant to actually replace the lost structure -- personal authority, earned rather than assumed. All four describe positions in one story, not four separate ideas.",
      "targets": [
        "task boundary",
        "eroded structural defense",
        "covert coalition",
        "personal authority"
      ],
      "reasons": {
        "covert coalition": "One thing that fills the gap -- an improvised defense rather than an actual replacement.",
        "eroded structural defense": "Names the disappearance of that automatic containment in flatter, matrixed organizations.",
        "personal authority": "The other thing that can fill the gap -- meant to actually replace, not just improvise around, the lost structure.",
        "task boundary": "What used to do this containing work automatically, before it eroded."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Who carries the risk now?",
    "summary": "Larry Hirschhorn on the anxiety that belongs to the work, the ways organizations defend against it, and what changes when authority is shared across teams.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A manufacturer that has always earned its living selling machines is considering a shift into servicing them. Under the old arrangement, sales could close an order and hand it over. The new work needs sales, engineering, and service staff to stay responsible for what happens at a customer’s site. A decision about what business to be in is also a decision about who will have to depend on whom.\n\n## The risk belongs to the work\n\nLarry Hirschhorn calls the risk of committing to a task at a strategic turning point the **primary risk**. The manufacturer might make the wrong choice. Making either choice can also mean giving up work and identities people value. Hirschhorn’s study of workplace anxiety starts with what is at stake in the work itself. His earlier book describes sales and manufacturing managers who answer a real uncertainty about demand by blaming the department they need to work with.\n\nA **task boundary** makes clear which work a team owns. An **authority boundary** makes clear what it can decide and what it must negotiate with others. The service team might own the response to an equipment failure and have authority to dispatch a technician. Changing the terms of a customer’s contract could require sales and service to decide together. The boundary gives the people involved somewhere to take a real uncertainty and someone with whom to think about it.\n\n## When the work gets harder to discuss\n\nA **social defense** can ease anxiety while leaving its source untouched. A **covert coalition** might form when managers quietly protect one another from having to acknowledge a backlog. In **organizational ritual**, a weekly review keeps its familiar shape even after the numbers that would show the problem stop being discussed. Through **denial**, each team can treat the backlog as somebody else’s concern. Bion’s **basic assumption behavior** may show up if everyone waits for a senior manager to resolve a problem that needs their combined judgment.\n\nA **reparative culture** gives people a way to acknowledge what has happened between them and recover the ability to work together. Sales can be angry at service for missing a deadline and still admit how much it depends on service’s knowledge. Acknowledging both gives the two groups a chance to repair a relationship they still need.\n\n## Authority after the old protections weaken\n\nIn a **matrix**, staff may answer to both a project lead and a functional manager. As fixed reporting lines lose some of their force, so do the forms of protection those lines could provide. The authority to act may have to be secured across roles. **Personal authority** shows up when people exercise judgment openly, recognize their dependence on others’ expertise, and can be challenged without dropping the work. A structurally flatter organization may ask more of its members precisely where the old hierarchy let them refer a difficult decision elsewhere."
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
      "puzzleId": "when-the-structure-stops-holding",
      "puzzleRevision": "fnv1a32:6a5ac746",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:primary risk": {
          "x": 456.48,
          "y": 262.51,
          "pinned": false
        },
        "term:task boundary": {
          "x": 564.23,
          "y": 196.29,
          "pinned": false
        },
        "term:authority boundary": {
          "x": 449.55,
          "y": 437,
          "pinned": false
        },
        "term:reparative culture": {
          "x": 561.3,
          "y": 341.39,
          "pinned": false
        },
        "term:basic assumption behavior": {
          "x": 479.4,
          "y": 23,
          "pinned": false
        },
        "term:covert coalition": {
          "x": 371.41,
          "y": 159,
          "pinned": false
        },
        "term:organizational ritual": {
          "x": 281.68,
          "y": 23,
          "pinned": false
        },
        "term:denial": {
          "x": 153.84,
          "y": 57.98,
          "pinned": false
        },
        "term:postindustrial organization": {
          "x": 107.05,
          "y": 403.78,
          "pinned": false
        },
        "term:matrix management": {
          "x": 249.6,
          "y": 286.98,
          "pinned": false
        },
        "term:eroded structural defense": {
          "x": 100.75,
          "y": 192.26,
          "pinned": false
        },
        "term:personal authority": {
          "x": 288.86,
          "y": 437,
          "pinned": false
        },
        "term:anxiety": {
          "x": 595.95,
          "y": 94.26,
          "pinned": false
        },
        "term:structure": {
          "x": 246.18,
          "y": 156.8,
          "pinned": false
        },
        "term:authority": {
          "x": 370.21,
          "y": 335.38,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2662.06,
        "score": 2662.0623469617844
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:36.994Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "when-the-structure-stops-holding",
      "puzzleRevision": "fnv1a32:6a5ac746",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 752.1,
          "y": 250.02,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 453.95,
          "pinned": false
        },
        "cluster:2": {
          "x": 207.9,
          "y": 250.02,
          "pinned": false
        }
      },
      "bridges": {
        "term:anxiety": {
          "x": 671.2,
          "y": 407.14,
          "pinned": false
        },
        "term:structure": {
          "x": 417.49,
          "y": 278.45,
          "pinned": false
        },
        "term:authority": {
          "x": 532,
          "y": 250.02,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "primary risk",
          "task boundary",
          "authority boundary",
          "reparative culture"
        ],
        "cluster:1": [
          "basic assumption behavior",
          "covert coalition",
          "organizational ritual",
          "denial"
        ],
        "cluster:2": [
          "postindustrial organization",
          "matrix management",
          "eroded structural defense",
          "personal authority"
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
        "totalLength": 454.7033142656312
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:39.903Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "when-the-structure-stops-holding",
      "puzzleRevision": "fnv1a32:6a5ac746",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:primary risk": {
          "x": 292.28,
          "y": 22
        },
        "term:task boundary": {
          "x": 312.68,
          "y": 148.42
        },
        "term:authority boundary": {
          "x": 589.65,
          "y": 188.31
        },
        "term:reparative culture": {
          "x": 641.45,
          "y": 22
        },
        "term:basic assumption behavior": {
          "x": 349.62,
          "y": 315.91
        },
        "term:covert coalition": {
          "x": 347.56,
          "y": 497.1
        },
        "term:organizational ritual": {
          "x": 209.68,
          "y": 594.06
        },
        "term:denial": {
          "x": 94.83,
          "y": 442.82
        },
        "term:postindustrial organization": {
          "x": 854.95,
          "y": 436.25
        },
        "term:matrix management": {
          "x": 712.35,
          "y": 562.34
        },
        "term:eroded structural defense": {
          "x": 517.11,
          "y": 560.86
        },
        "term:personal authority": {
          "x": 749.35,
          "y": 231.24
        },
        "term:anxiety": {
          "x": 458.2,
          "y": 208.5
        },
        "term:structure": {
          "x": 480.59,
          "y": 405.95
        },
        "term:authority": {
          "x": 507.56,
          "y": 297.81
        },
        "cluster:0": {
          "x": 457.09,
          "y": 55.81
        },
        "cluster:1": {
          "x": 212.13,
          "y": 428.68
        },
        "cluster:2": {
          "x": 641.97,
          "y": 388.67
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:14:42.394Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:14:34.339Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
