// Generated from content/puzzles/designed-not-to-choose.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "designed-not-to-choose",
  "title": "Designed not to choose",
  "category": "psychology",
  "categories": [
    "psychology",
    "business-organizations"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Isabel Menzies Lyth's study of a nursing service under strain, and the discovery that an institution can restructure itself -- without anyone deciding to -- so that the anxiety which would otherwise force a choice gets absorbed by the structure before any single person has to make one.",
    "citations": [
      {
        "title": "A Case Study in the Functioning of Social Systems as a Defence against Anxiety: A Report on a Study of the Nursing Service of a General Hospital",
        "author": "Isabel E. P. Menzies",
        "publisher": "Human Relations, vol. 13",
        "year": "1960",
        "pages": "pp. 95-121"
      },
      {
        "title": "The Workplace Within: Psychodynamics of Organizational Life",
        "author": "Hirschhorn, Larry",
        "publisher": "MIT Press",
        "year": "1990",
        "pages": "p. 47"
      },
      {
        "title": "Nurses under Stress (three articles summarising the nursing study)",
        "author": "Menzies, Isabel E. P.",
        "publisher": "Nursing Times, February 1961; reprinted by John Whitwell",
        "year": "1961",
        "url": "https://www.johnwhitwell.co.uk/miscellaneous/nurses-under-stress-isabel-menzies-lyth-for-the-nursing-times/"
      },
      {
        "title": "Containing Anxiety in Institutions: Selected Essays, Volume 1",
        "author": "Menzies Lyth, Isabel",
        "publisher": "Free Association Books",
        "year": "1988"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-underneath",
      "name": "The anxiety underneath",
      "color": "teal",
      "fact": "Menzies Lyth drew on Melanie Klein's account of infantile anxiety to explain what she found: close, repeated contact with suffering and death stirs feelings of a violence and intensity most adult life never requires anyone to face. The individual mind has its own old defenses against this -- splitting the frightening into pieces, projecting it outward, denying it is happening at all. None of this is unique to nursing. Nursing simply requires it constantly, of everyone, at once.",
      "terms": [
        "primitive anxiety",
        "projection",
        "splitting"
      ],
      "seeds": [
        "primitive anxiety",
        "projection"
      ],
      "termInfo": {
        "primitive anxiety": "Fear of a violence and intensity Menzies Lyth traced to infancy -- ordinarily long outgrown, but reawakened by sustained closeness to suffering and death.",
        "projection": "Placing an unbearable feeling outside the self, onto someone else, so it can be managed from a safer distance. An individual defense, operating in one mind at a time.",
        "splitting": "Dividing something too threatening to hold as one whole into separate, more bearable pieces. Klein's term for an infant defense that persists, in adult form, well into later life."
      },
      "info": "The primitive, Kleinian-rooted anxiety that intimate contact with suffering and death stirs up, and the individual mind's own old defenses against feeling the whole of it."
    },
    {
      "id": "cluster-defence",
      "name": "The social defence system",
      "color": "blue",
      "fact": "Menzies Lyth was careful about what she was and was not claiming: an institution does not have a psyche of its own. What she found instead was something stranger -- impersonal structures, existing independently of whoever currently holds a given post, that let each new occupant lean on the same defenses the last one did. Task lists, checklists, and clinical distance were not chosen by any nurse in particular. They were simply what the role already came with.",
      "terms": [
        "ritual task performance",
        "depersonalization",
        "checks and counter-checks",
        "task splitting"
      ],
      "seeds": [
        "ritual task performance",
        "depersonalization"
      ],
      "termInfo": {
        "checks and counter-checks": "Having a second, sometimes a third, person verify a decision already made. Reads as diligence. Functions as diffusion: once several people have glanced at the same chart, no one of them carries it alone.",
        "depersonalization": "Reducing a patient to their condition or bed number rather than engaging them as a person -- distance achieved through language, applied automatically, by everyone, without any single decision to be unkind.",
        "ritual task performance": "Following a fixed procedure exactly, in fixed order, regardless of the particular patient in front of you. Removes the need to exercise judgment, and with it, the anxiety of having judged.",
        "task splitting": "Dividing the total care one patient needs into separate tasks, carried out by different nurses, so that no single nurse holds the whole relationship -- or the whole of what it costs to hold it."
      },
      "info": "The impersonal, structural defenses built into the role itself -- inherited by whoever fills it, chosen by no one currently in it."
    },
    {
      "id": "cluster-cost",
      "name": "The cost of the defence",
      "color": "amber",
      "fact": "None of this made the anxiety go away. Menzies Lyth's central, uncomfortable finding was that these defenses generated a further layer of anxiety on top of the original -- guilt, doubt, and frustration about a system nobody could quite explain or defend -- and that the more the system leaned on ritual, the more rigid and harder to change it became. The hospital she studied was, by its own senior staff's account, edging toward a genuine breakdown in its ability to train anyone at all.",
      "terms": [
        "secondary anxiety",
        "diffusion of responsibility",
        "rigidity"
      ],
      "seeds": [
        "secondary anxiety",
        "diffusion of responsibility"
      ],
      "termInfo": {
        "diffusion of responsibility": "Spreading a decision across enough people, or enough procedure, that no single person has to carry the full weight of having made it.",
        "rigidity": "The system's tendency to become less adaptable over time, not more -- since any change threatens to strip away defenses everyone has come, unconsciously, to depend on.",
        "secondary anxiety": "Anxiety produced by the defenses themselves -- guilt, doubt, and frustration at a system nobody chose and nobody can quite justify -- layered on top of whatever anxiety the defenses were meant to relieve."
      },
      "info": "What the defenses actually produced, measured against what they were meant to produce: not less anxiety, but a system generating more of it, and getting more rigid as it did."
    },
    {
      "id": "cluster-containment",
      "name": "What containment would require",
      "color": "magenta",
      "fact": "Menzies Lyth's own conclusion, set out for nurses in 1961, was structural: the real solution lay in restructuring how nursing work and training were organised, with closer support for students as a more immediate, secondary step. Containment, the term she later adopted from Bion, names what that restructuring is for: a role designed to hold and work through the anxiety it provokes, where the system she studied required the anxiety to be denied and left the people in it to manage on their own.",
      "terms": [
        "containment",
        "redesigning the role",
        "acknowledging the anxiety"
      ],
      "seeds": [
        "containment",
        "redesigning the role"
      ],
      "termInfo": {
        "acknowledging the anxiety": "Treating the anxiety as a real and reasonable response to a real situation, rather than something a properly professional nurse should not be feeling.",
        "containment": "Bion's term, which Menzies Lyth adopted: an environment structured to actually hold and metabolize anxiety, rather than one that requires it to be denied in order to function.",
        "redesigning the role": "Changing the structure of the job itself -- what a nurse's task actually is -- rather than asking the people already in it to cope better with a design nobody chose."
      },
      "info": "What Menzies Lyth argued would actually help: restructuring the work itself, so that the role can hold the anxiety it provokes."
    }
  ],
  "bridges": [
    {
      "id": "bridge-institutionalized-splitting",
      "term": "institutionalized splitting",
      "clusters": [
        0,
        1
      ],
      "fact": "Splitting starts as something one mind does under pressure -- dividing an unbearable whole into safer, smaller pieces. Menzies Lyth's finding was that the identical move gets built into the institution itself: nursing care is carved into discrete tasks, so that no single nurse holds the whole of any one patient's suffering. Nobody chose this on any given morning. Whoever takes the job inherits the split already made.",
      "info": "The same defensive move -- dividing a threatening whole into manageable pieces -- appearing first in one mind, then built into the structure everyone inherits.",
      "relationKind": "dynamic",
      "idealTerms": [
        "splitting",
        "task splitting"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "bridge-kidney-in-bed-14",
      "term": "the liver in bed 10",
      "clusters": [
        0,
        1
      ],
      "fact": "Menzies recorded nurses speaking of a patient as \"the liver in bed 10\", a habit they themselves disliked and kept up anyway. Calling a patient by their condition rather than their name is not a failure of compassion. Sustained, undefended contact with another person's suffering and mortality is not something most people can do indefinitely at close range. Shrinking the person down to something smaller and more manageable is what makes staying in the room possible at all -- at a cost measured in exactly what got shrunk.",
      "info": "How unmanageable anxiety about another person's suffering gets handled by making that person smaller -- a condition, a bed number, a task.",
      "relationKind": "dynamic",
      "idealTerms": [
        "primitive anxiety",
        "depersonalization"
      ]
    },
    {
      "id": "bridge-exit-of-the-capable",
      "term": "exit of the capable",
      "clusters": [
        2,
        3
      ],
      "fact": "In a 1961 summary of her study for nurses, Menzies Lyth explained that the system's habit of keeping students on simple, closely supervised tasks held back the better students most, and that a significant number of them could not tolerate it and gave up training. Leaving is the one response available to someone inside a structure that no one in her position has the power to redesign. Containment would have made staying survivable. Absent it, leaving was the only form the choice could take.",
      "info": "What the most capable people actually did, in the absence of any structural alternative: they left.",
      "relationKind": "dynamic",
      "idealTerms": [
        "diffusion of responsibility",
        "redesigning the role"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "nobody-chose",
      "prompt": "Which of these operate below the level of any single person's decision -- inherited by whoever holds the role, rather than chosen by them?",
      "explanation": "Menzies Lyth was careful on this exact point: a social defence is not a psychic defense at large scale. It is something impersonal, built into the role, inherited by whoever fills it rather than chosen by them. These operate below the level of any individual decision. Projection is the excluded case, and the distinction is the one she insisted on -- it is something one particular mind does, not a structure everyone entering the role finds already in place.",
      "targets": [
        "depersonalization",
        "checks and counter-checks",
        "task splitting",
        "diffusion of responsibility",
        "rigidity"
      ],
      "reasons": {
        "checks and counter-checks": "A structure applied to everyone, regardless of who is checking whom.",
        "depersonalization": "Language everyone in the role ends up using, without anyone having decided to.",
        "diffusion of responsibility": "Achieved by the structure itself, not by any one person's choice to share the weight.",
        "rigidity": "A property the whole system acquires over time, not a decision anyone in it makes.",
        "task splitting": "The task list is handed to a new nurse on day one, made by nobody currently doing the work."
      }
    },
    {
      "id": "meant-to-relieve",
      "prompt": "Which of these are things the system does in order to relieve anxiety, rather than a consequence of having done them?",
      "explanation": "Everything Menzies Lyth catalogued here was doing a job: managing anxiety that would otherwise be unbearable to sit with, hour after hour. That the job came at a cost does not mean it wasn't a job. Rigidity is the excluded case, and the distinction matters: it is what these defenses left behind over time, not a further defense anyone deployed on purpose.",
      "targets": [
        "ritual task performance",
        "depersonalization",
        "task splitting",
        "diffusion of responsibility"
      ],
      "reasons": {
        "depersonalization": "Makes repeated contact with suffering bearable by shrinking who is suffering.",
        "diffusion of responsibility": "The direct aim, not merely a side effect: nobody carries a life-or-death judgment alone.",
        "ritual task performance": "Removes the anxiety of judgment by removing the need to judge.",
        "task splitting": "No nurse holds the whole of any one patient's decline, so no nurse holds the whole of what it costs to witness it."
      }
    },
    {
      "id": "the-structure-not-the-person",
      "prompt": "Which of these are about changing the structure itself, rather than something an individual within it could do alone?",
      "explanation": "Menzies Lyth concluded that the fix had to be the design itself: worn-down people cannot be asked to cope their way out of a structure nobody chose. Exit of the capable is the excluded case on purpose: leaving is exactly the individual response available when the structure does not change. It is the alternative to redesign, not a form of it -- and it is what the most capable people actually did, absent any other route.",
      "targets": [
        "containment",
        "redesigning the role",
        "acknowledging the anxiety",
        "task splitting"
      ],
      "reasons": {
        "acknowledging the anxiety": "A stance the organisation takes toward what the role provokes, not a coping skill for the person in it.",
        "containment": "An environment built to hold anxiety, which no single nurse can build around herself alone.",
        "redesigning the role": "Names the structural target directly: the job, not the person doing it.",
        "task splitting": "Undoing it is a redesign decision -- restoring whole-patient care is not something one nurse can grant herself."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "A job built to avoid a feeling",
    "summary": "Isabel Menzies Lyth's study of hospital nursing: how the anxiety of close contact with suffering gets built into the organisation of the work as social defences, what those defences cost, and why she concluded that the work itself had to be restructured.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "In the late 1950s the nursing service of a London teaching hospital asked the Tavistock Institute for help with what looked like an administrative problem: how to allocate its student nurses to work on the wards. Most of the hospital's nurses were students, and about a third of them never finished their training, most leaving of their own accord. The psychoanalyst Isabel Menzies (later Menzies Lyth) treated the allocation problem as a symptom. Her 1960 report, now a founding text in the study of organisations, found a way of working that existed largely to protect nurses from what the work made them feel.\r\n\r\n## The anxiety underneath\r\n\r\nNursing means close, repeated contact with suffering and death. Drawing on the psychoanalyst Melanie Klein, Menzies argued that the nurse's real situation closely resembles the frightening fantasies of earliest infancy, and so stirs **primitive anxiety**: fear of a violence and intensity that adult life rarely calls up. The mind has old defences against such feelings. **Splitting** divides something too threatening to hold as a whole into separate, more bearable pieces. **Projection** places an unbearable feeling outside oneself, onto someone else, where it can be managed at a distance. None of this is peculiar to nurses. Their work simply demands it constantly, of everyone, at once.\r\n\r\n## The social defence system\r\n\r\nMenzies was careful about her claim. An institution has no mind of its own. What she found were impersonal structures that outlast whoever holds each post, so that every new nurse leans on the same defences as the last.\r\n\r\n**Task splitting** divides the care one patient needs into separate jobs done by different nurses, so that no single nurse holds the whole relationship, or the whole of what it costs. This is **institutionalized splitting**: the move one mind makes under pressure, built into the duty rota. **Ritual task performance** means following a fixed procedure in a fixed order, whatever the patient in front of you needs, which removes the need to judge and with it the anxiety of having judged. **Checks and counter-checks** have a second or third person verify a decision already made. They look like diligence and work as dilution: once several people have looked at the chart, none of them carries it alone.\r\n\r\n**Depersonalization** reduces a patient to a bed number or a diagnosis. Menzies recorded nurses referring to a patient as **\"the liver in bed 10\"**. The nurses themselves disliked the habit, and it persisted, because shrinking the person is what makes it possible to keep returning to the bedside, at a cost measured in exactly what was shrunk.\r\n\r\nNo nurse chose any of this. It came with the role.\r\n\r\n::: {.note .definition}\r\nA **social defence** is a feature of how work is organised, such as a procedure, a division of labour, or a habit of speech, that serves less to get the work done than to protect the people doing it from the feelings the work arouses.\r\n:::\r\n\r\n## The cost of the defence\r\n\r\nThe defences did not make the anxiety go away. Menzies's most uncomfortable finding was that they produced **secondary anxiety** of their own: guilt, doubt, and frustration about a system nobody had chosen and nobody could quite justify. **Diffusion of responsibility**, spreading each decision across enough people and procedure that no one bore its full weight, left nurses unsure what they were answerable for. And the more a system leans on defences this primitive, Menzies argued, the greater its **rigidity**: resistance to change is strongest exactly there, since any change threatens protections everyone has come, without knowing it, to depend on.\r\n\r\nThe cost fell hardest on the most capable. In a 1961 series for *Nursing Times*, Menzies explained that the system's habit of keeping students on simple, closely supervised tasks held back the better students most, and that a significant number of them could not tolerate it and gave up training. That **exit of the capable** was the one response open to someone with no power to change how the work was organised.\r\n\r\n## What containment would require\r\n\r\nMenzies's own conclusion was structural. Writing for nurses in 1961, she argued that the real solution lay in restructuring how nursing work and training were organised, with closer support for students as a more immediate step. She later took up the psychoanalyst Wilfred Bion's term **containment**, and her collected papers appeared as *Containing Anxiety in Institutions* (1988). An institution contains anxiety when its structure can hold and work through what the work provokes. The system she studied required the anxiety to be denied.\r\n\r\nContainment begins with **acknowledging the anxiety**: treating it as a reasonable response to a real situation. The organisational psychologist Larry Hirschhorn, building on her work, argues that such anxiety \"reflects real threats to professional identity.\" It ends in **redesigning the role**: changing what the job is, so the people in it are no longer left to manage alone what its design keeps provoking.\r\n\r\n::: {.note .insight}\r\nAn organisation can be built to keep people from feeling what the work makes them feel. That protection has a price: the defences generate anxiety of their own, harden against change, and drive out many of the people best able to do the work.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude",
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
      "puzzleId": "designed-not-to-choose",
      "puzzleRevision": "fnv1a32:9f686583",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:primitive anxiety": {
          "x": 108.04,
          "y": 194.86,
          "pinned": false
        },
        "term:projection": {
          "x": 53.5,
          "y": 278.6,
          "pinned": false
        },
        "term:splitting": {
          "x": 50.35,
          "y": 129.24,
          "pinned": false
        },
        "term:ritual task performance": {
          "x": 344.88,
          "y": 23,
          "pinned": false
        },
        "term:depersonalization": {
          "x": 382.51,
          "y": 168.18,
          "pinned": false
        },
        "term:checks and counter-checks": {
          "x": 539.25,
          "y": 23,
          "pinned": false
        },
        "term:task splitting": {
          "x": 237.38,
          "y": 119.41,
          "pinned": false
        },
        "term:secondary anxiety": {
          "x": 113.39,
          "y": 356.69,
          "pinned": false
        },
        "term:diffusion of responsibility": {
          "x": 266.99,
          "y": 437,
          "pinned": false
        },
        "term:rigidity": {
          "x": 47.2,
          "y": 437,
          "pinned": false
        },
        "term:containment": {
          "x": 583.35,
          "y": 362.08,
          "pinned": false
        },
        "term:redesigning the role": {
          "x": 412.66,
          "y": 332.32,
          "pinned": false
        },
        "term:acknowledging the anxiety": {
          "x": 539.25,
          "y": 211.96,
          "pinned": false
        },
        "term:institutionalized splitting": {
          "x": 107.05,
          "y": 23,
          "pinned": false
        },
        "term:the kidney in bed 14": {
          "x": 251.97,
          "y": 269.95,
          "pinned": false
        },
        "term:exit of the capable": {
          "x": 517.76,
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
        "totalLength": 2889.2,
        "score": 2889.1958477387575
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:13:07.678Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "designed-not-to-choose",
      "puzzleRevision": "fnv1a32:e168061d",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 189.45,
          "y": 358.97,
          "pinned": false
        },
        "cluster:1": {
          "x": 395.99,
          "y": 176.32,
          "pinned": false
        },
        "cluster:2": {
          "x": 770.55,
          "y": 277.03,
          "pinned": false
        },
        "cluster:3": {
          "x": 564.01,
          "y": 459.68,
          "pinned": false
        }
      },
      "bridges": {
        "term:institutionalized splitting": {
          "x": 137.5,
          "y": 203.35,
          "pinned": false
        },
        "term:the liver in bed 10": {
          "x": 388.88,
          "y": 363.81,
          "pinned": false
        },
        "term:exit of the capable": {
          "x": 541.64,
          "y": 316.31,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "primitive anxiety",
          "projection",
          "splitting"
        ],
        "cluster:1": [
          "ritual task performance",
          "depersonalization",
          "checks and counter-checks",
          "task splitting"
        ],
        "cluster:2": [
          "secondary anxiety",
          "diffusion of responsibility",
          "rigidity"
        ],
        "cluster:3": [
          "containment",
          "redesigning the role",
          "acknowledging the anxiety"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "splitting",
          "primitive anxiety",
          "projection"
        ],
        "cluster:1": [
          "task splitting",
          "checks and counter-checks",
          "ritual task performance",
          "depersonalization"
        ],
        "cluster:2": [
          "rigidity",
          "diffusion of responsibility",
          "secondary anxiety"
        ],
        "cluster:3": [
          "redesigning the role",
          "acknowledging the anxiety",
          "containment"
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
        "totalLength": 789.0419213703838
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-10T19:05:30.183Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "designed-not-to-choose",
      "puzzleRevision": "fnv1a32:e168061d",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:primitive anxiety": {
          "x": 235.54,
          "y": 115.15
        },
        "term:projection": {
          "x": 264.75,
          "y": 28.01
        },
        "term:splitting": {
          "x": 453.62,
          "y": 108.37
        },
        "term:ritual task performance": {
          "x": 840.49,
          "y": 375.32
        },
        "term:depersonalization": {
          "x": 605.98,
          "y": 326.85
        },
        "term:checks and counter-checks": {
          "x": 715.23,
          "y": 483.14
        },
        "term:task splitting": {
          "x": 879.87,
          "y": 127.32
        },
        "term:secondary anxiety": {
          "x": 360.6,
          "y": 297.96
        },
        "term:diffusion of responsibility": {
          "x": 517.28,
          "y": 584.97
        },
        "term:rigidity": {
          "x": 551.98,
          "y": 443.71
        },
        "term:containment": {
          "x": 65.67,
          "y": 404.72
        },
        "term:redesigning the role": {
          "x": 109.05,
          "y": 578.96
        },
        "term:acknowledging the anxiety": {
          "x": 127.81,
          "y": 293.52
        },
        "term:institutionalized splitting": {
          "x": 720.45,
          "y": 33.02
        },
        "term:the liver in bed 10": {
          "x": 488.05,
          "y": 196.93
        },
        "term:exit of the capable": {
          "x": 315.92,
          "y": 530.32
        },
        "cluster:0": {
          "x": 472.92,
          "y": 36.03
        },
        "cluster:1": {
          "x": 755.32,
          "y": 233.37
        },
        "cluster:2": {
          "x": 428.45,
          "y": 391.1
        },
        "cluster:3": {
          "x": 204.16,
          "y": 473.02
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-10T19:07:10.503Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:13:05.376Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
