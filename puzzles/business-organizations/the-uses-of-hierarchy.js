// Generated from content/puzzles/the-uses-of-hierarchy.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-uses-of-hierarchy",
  "title": "The Uses of Hierarchy",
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
    "text": "Elliott Jaques's two-part, self-contradicting account of organizational hierarchy: an unconscious defence against primitive anxiety in his early work, and a rational allocation of authority to task complexity in his later work -- which he came to insist was the whole explanation.",
    "links": [
      {
        "href": "wiki:Elliott Jaques"
      }
    ],
    "citations": [
      {
        "title": "Social Systems as a Defence against Persecutory and Depressive Anxiety",
        "author": "Elliott Jaques",
        "publisher": "In M. Klein, P. Heimann, and R. Money-Kyrle (eds.), New Directions in Psycho-Analysis, Tavistock Publications",
        "year": "1955",
        "pages": "478-498"
      },
      {
        "title": "Requisite Organization: A Total System for Effective Managerial Organization and Managerial Leadership for the 21st Century",
        "author": "Elliott Jaques",
        "publisher": "Cason Hall & Co. (2nd ed.)",
        "year": "1996"
      },
      {
        "title": "Why the Psychoanalytic Approach to Understanding Organizations Is Dysfunctional",
        "author": "Elliott Jaques",
        "publisher": "Human Relations, 48",
        "year": "1995",
        "pages": "343-349"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-social-defence",
      "name": "Social Defence",
      "color": "teal",
      "fact": "In 1955, Jaques argued that institutions do double duty: alongside their stated task, members unconsciously use them to manage primitive anxiety inherited from early psychic life -- splitting the world into good and bad, and projecting the unbearable parts of themselves into roles, rituals, and structures, so that persecutory anxiety (fear of attack) and depressive anxiety (fear of one's own destructiveness) become collective problems instead of private ones.",
      "terms": [
        "persecutory anxiety",
        "depressive anxiety",
        "splitting",
        "projection",
        "institutionalized ritual"
      ],
      "seeds": [
        "splitting",
        "projection"
      ],
      "termInfo": {
        "depressive anxiety": "The Kleinian fear that one's own aggression has damaged, or will damage, someone one also loves and depends on -- distinct from persecutory anxiety's fear of being attacked.",
        "institutionalized ritual": "A routine, procedure, or fixed way of doing a task that persists because it manages anxiety, whether or not it's the most efficient way to get the task done.",
        "persecutory anxiety": "The Kleinian fear of attack from a bad, threatening object -- in Jaques's application, a dread institutions can structure themselves to absorb on their members' behalf."
      },
      "info": "The claim, argued in 1955 and later renounced by its own author, that institutions unconsciously help their members manage primitive anxiety."
    },
    {
      "id": "cluster-requisite-hierarchy",
      "name": "Requisite Hierarchy",
      "color": "amber",
      "fact": "Decades later, Jaques argued the same hierarchy could be built on an entirely rational footing: matching each level of authority to the actual complexity of the work -- measurable, he claimed, by the longest span of time a person operates on their own judgment before a superior can assess the outcome -- and to accountability that actually matches the authority granted. Get the number of levels right, he found, and pay that people intuitively feel is fair follows almost automatically.",
      "terms": [
        "felt-fair pay",
        "levels of work complexity",
        "time-span of discretion",
        "matched authority and accountability",
        "manager-once-removed"
      ],
      "seeds": [
        "felt-fair pay",
        "levels of work complexity"
      ],
      "termInfo": {
        "manager-once-removed": "A manager's own manager, assigned a specific check on that manager's hiring, promotion, and assessment decisions -- a second, more distant judgment meant to counteract any one manager's bias.",
        "matched authority and accountability": "Jaques's requirement that a role's formal authority and the accountability it's held to be set at the same level -- holding someone accountable for outcomes they lack the authority to control produces mistrust rather than performance, in his account.",
        "time-span of discretion": "The longest period a role-holder works on their own judgment before a superior can assess whether the outcome was acceptable -- Jaques's proposed objective measure of how complex a role actually is."
      },
      "info": {
        "text": "Jaques's later claim that the number of hierarchical levels an organization needs is an objective, measurable fact about the complexity of its work, not a matter of taste or tradition.",
        "links": [
          {
            "href": "wiki:Requisite organization"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-hierarchy",
      "term": "hierarchy",
      "clusters": [
        0,
        1
      ],
      "fact": "Jaques didn't just leave these two accounts in tension -- he later renounced the first one outright, arguing in 1995 that structural design fully explains what he had once attributed to unconscious defence, and that psychoanalytic readings of organizations were actively unhelpful. This board holds both claims rather than resolving them: the same hierarchy, built to his own later specification, can still be doing anxiety-management work its designer came to insist wasn't real.",
      "info": "The single structure both accounts are describing -- read by early Jaques as a shared defence, and by later Jaques as a rational allocation of authority to complexity.",
      "relationKind": "contrast",
      "idealTerms": [
        null,
        "levels of work complexity"
      ]
    }
  ],
  "lenses": [
    {
      "id": "unconscious-sense",
      "prompt": "Which concepts describe something people register accurately without being able to explain how they know it?",
      "explanation": "Jaques treated both halves of his career as evidence for a similar underlying claim: people carry accurate registrations of their situation that run ahead of any formal account of it -- dread they can't fully name in the 1955 paper, fair pay they can't fully justify in the later one -- well before any system puts a label on it.",
      "targets": [
        "persecutory anxiety",
        "depressive anxiety",
        "felt-fair pay"
      ],
      "reasons": {
        "depressive anxiety": "Felt long before anyone names its institutional source.",
        "felt-fair pay": "Jaques found employees could rank pay fairness accurately by intuition alone, without being told the underlying formula.",
        "persecutory anxiety": "Felt long before anyone names its institutional source."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What Hierarchy Does",
    "summary": "Two accounts of organizational hierarchy: social defence against anxiety and the design of authority around work.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "A hospital assigns decisions to nurses, ward managers, and senior administrators. A chain of authority can coordinate work across these roles. But why does a particular chain take the shape it does, and why do people hold on to its routines? Elliott Jaques offered two strikingly different answers over his career.\r\n\r\n## An organization can contain anxiety\r\n\r\nIn his 1955 account of social defence, Jaques drew on psychoanalytic ideas to suggest that people may unconsciously use institutions to manage anxiety as well as to accomplish their stated work. The institution gives fears and conflicts a shared form: a role, a procedure, or a recurring way of treating other people.\r\n\r\n::: {.note .definition}\r\nA **social defence** is an arrangement people collectively use, often without awareness, to protect themselves from anxiety. It may also serve a practical purpose; its existence alone does not establish which purpose explains it.\r\n:::\r\n\r\nIn the Kleinian vocabulary Jaques used, **persecutory anxiety** is fear of being attacked by a threatening other. **Depressive anxiety** concerns fear that one's own aggression has damaged, or might damage, someone one also loves or depends on. These terms describe a theory of emotional life, not diagnoses of everyone in an organization.\r\n\r\nTwo mechanisms matter to the argument. **Splitting** separates experience into sharply good and bad parts; **projection** attributes an unwanted feeling or impulse to someone else. A group might, for example, experience its own anger as a threat coming entirely from an allegedly hostile superior. Such an interpretation is a hypothesis about a relationship, not something an observer can infer from disagreement alone.\r\n\r\n::: {.sidebar .example}\r\nImagine a ward where a difficult decision always travels through several layers of approval. Those checks may protect patients, clarify responsibility, or meet a legal requirement. They might also help staff avoid the anxiety of owning a decision. To distinguish these possibilities, one would need to examine the work, the consequences of the steps, and the experiences of the people involved.\r\n:::\r\n\r\nAn **institutionalized ritual** is a settled routine that can persist partly because it contains anxiety, even when another procedure might perform the task more efficiently. Social defence directs attention to what a structure does for its members emotionally, including effects nobody intended.\r\n\r\n## Authority can be designed around work\r\n\r\nJaques's later theory of **requisite organization** asks a different question: what hierarchy is suited to the complexity of the work? In this account, levels of work complexity warrant distinct levels of managerial responsibility. A sound hierarchy makes clear who is accountable for which outcomes and gives each role the authority needed to carry them out.\r\n\r\n::: {.note .definition}\r\n**Time-span of discretion** is Jaques's proposed measure of a role's complexity: the longest time over which the role-holder must exercise judgment on a task before its outcome can be assessed. It describes a feature of work in his theory, rather than a stopwatch measure of a person's worth.\r\n:::\r\n\r\nA task completed and assessed by the end of a shift has a different horizon from a programme whose results become clear years later. Jaques proposed using such differences to think about levels of work. He also argued that people have a sense of **felt-fair pay** associated with the level of responsibility they carry. These are parts of his theory, not automatic proofs that any particular pay scale or number of layers is fair.\r\n\r\n**Matched authority and accountability** addresses an everyday problem: a manager should not be held answerable for an outcome while lacking the authority the role needs to influence it. Jaques also assigned a role to the **manager-once-removed**—a person's manager's manager—in reviewing decisions about people. The extra perspective is intended to provide a check on the immediate manager's judgment.\r\n\r\n## Two questions about the same structure\r\n\r\nThe earlier account asks what a hierarchy may help people feel or avoid; the later account asks whether its levels, authority, and responsibilities fit the work. Jaques eventually rejected the psychoanalytic approach to organizations. The two perspectives therefore represent a change in his thinking, as well as different questions a reader can bring to the same workplace.\r\n\r\n::: {.note .insight}\r\nA structure can be evaluated for how it coordinates work and examined for its emotional effects. Neither question answers the other by itself.\r\n:::\r\n\r\nA layer of approval might be well designed for a complex task and still shape how people cope with responsibility. Equally, a plausible story about anxiety does not establish that a layer is unnecessary. The useful habit is to specify the claim being made and ask what evidence could test it."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
      },
      {
        "name": "Codex (GPT-6.1 Terra)",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "the-uses-of-hierarchy",
      "puzzleRevision": "fnv1a32:deb200e2",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:persecutory anxiety": {
          "x": 558.15,
          "y": 437,
          "pinned": false
        },
        "term:depressive anxiety": {
          "x": 344.34,
          "y": 307.85,
          "pinned": false
        },
        "term:splitting": {
          "x": 475.69,
          "y": 328.95,
          "pinned": false
        },
        "term:projection": {
          "x": 420.01,
          "y": 421.21,
          "pinned": false
        },
        "term:institutionalized ritual": {
          "x": 542.4,
          "y": 192.54,
          "pinned": false
        },
        "term:felt-fair pay": {
          "x": 234.39,
          "y": 212.34,
          "pinned": false
        },
        "term:levels of work complexity": {
          "x": 160.33,
          "y": 412.36,
          "pinned": false
        },
        "term:time-span of discretion": {
          "x": 362.73,
          "y": 114.51,
          "pinned": false
        },
        "term:matched authority and accountability": {
          "x": 147.56,
          "y": 23,
          "pinned": false
        },
        "term:manager-once-removed": {
          "x": 85,
          "y": 238.36,
          "pinned": false
        },
        "term:hierarchy": {
          "x": 313.41,
          "y": 437,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1934.23,
        "score": 1934.2291623913998
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:21.393Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-uses-of-hierarchy",
      "puzzleRevision": "fnv1a32:deb200e2",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 656.06,
          "y": 250.86,
          "pinned": false
        },
        "cluster:1": {
          "x": 303.94,
          "y": 385.14,
          "pinned": false
        }
      },
      "bridges": {
        "term:hierarchy": {
          "x": 516.77,
          "y": 354.77,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "persecutory anxiety",
          "depressive anxiety",
          "splitting",
          "projection",
          "institutionalized ritual"
        ],
        "cluster:1": [
          "felt-fair pay",
          "levels of work complexity",
          "time-span of discretion",
          "matched authority and accountability",
          "manager-once-removed"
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
        "totalLength": 107.42381436636973
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:24.135Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-uses-of-hierarchy",
      "puzzleRevision": "fnv1a32:deb200e2",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:persecutory anxiety": {
          "x": 238.41,
          "y": 152.96
        },
        "term:depressive anxiety": {
          "x": 335.94,
          "y": 22
        },
        "term:splitting": {
          "x": 490.68,
          "y": 250.97
        },
        "term:projection": {
          "x": 478.34,
          "y": 22
        },
        "term:institutionalized ritual": {
          "x": 595.21,
          "y": 132.03
        },
        "term:felt-fair pay": {
          "x": 266.88,
          "y": 298.34
        },
        "term:levels of work complexity": {
          "x": 377.4,
          "y": 389.79
        },
        "term:time-span of discretion": {
          "x": 112.72,
          "y": 576.86
        },
        "term:matched authority and accountability": {
          "x": 480.86,
          "y": 441.39
        },
        "term:manager-once-removed": {
          "x": 319.19,
          "y": 598
        },
        "term:hierarchy": {
          "x": 384.29,
          "y": 268.22
        },
        "cluster:0": {
          "x": 420.06,
          "y": 143.7
        },
        "cluster:1": {
          "x": 251,
          "y": 449.98
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:14:27.384Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:14:18.515Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
