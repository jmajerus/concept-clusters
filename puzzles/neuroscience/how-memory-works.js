// Generated from content/puzzles/how-memory-works.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "how-memory-works",
  "title": "How memory works",
  "category": "neuroscience",
  "info": {
    "text": "Memory is not one faculty: information flows through processing stages, divides into conscious and performance-shown long-term systems, and each system runs on its own brain structures.",
    "links": [
      {
        "href": "https://en.wikipedia.org/wiki/Atkinson%E2%80%93Shiffrin_memory_model"
      }
    ],
    "citations": [
      {
        "title": "Memory systems of the brain: A brief history and current perspective",
        "author": "Larry R. Squire",
        "year": "2004",
        "pages": "171–177",
        "url": "https://whoville.ucsd.edu/PDFs/384_Squire_%20NeurobiolLearnMem2004.pdf"
      },
      {
        "title": "Working Memory",
        "author": "Baddeley, Alan D., and Graham J. Hitch",
        "publisher": "Psychology of Learning and Motivation",
        "year": "1974",
        "pages": "47–89",
        "url": "https://www.sciencedirect.com/science/article/pii/S0079742108604521"
      },
      {
        "title": "Human Memory: A Proposed System and Its Control Processes",
        "author": "Atkinson, Richard C., and Richard M. Shiffrin",
        "publisher": "Psychology of Learning and Motivation",
        "year": "1968",
        "pages": "89–195",
        "url": "https://doi.org/10.1016/S0079-7421(08)60422-3"
      }
    ]
  },
  "clusters": [
    {
      "id": "stages",
      "name": "Stages of memory",
      "color": "teal",
      "fact": "A classic model distinguishes very brief sensory memory, limited short-term retention, and longer-lasting memory. Rehearsal and chunking can help people keep information available for a current task.",
      "terms": [
        "short-term memory",
        "sensory memory",
        "rehearsal",
        "chunking"
      ],
      "seeds": [
        "short-term memory",
        "sensory memory"
      ],
      "termInfo": {
        "chunking": "Grouping items into meaningful units so more fits in limited short-term capacity.",
        "rehearsal": "Repeating or elaborating material to hold it in the short-term store or move it onward.",
        "sensory memory": "The briefest store: raw sights and sounds lingering a fraction of a second.",
        "short-term memory": "Holds a few items for seconds; rehearsal keeps them alive and chunking stretches capacity."
      },
      "info": {
        "text": "The Atkinson–Shiffrin modal model: memory as stores in sequence, with Baddeley and Hitch reframing the short-term store as active working memory.",
        "links": [
          {
            "href": "https://en.wikipedia.org/wiki/Atkinson%E2%80%93Shiffrin_memory_model"
          }
        ]
      }
    },
    {
      "id": "systems",
      "name": "Long-term memory systems",
      "color": "blue",
      "fact": "Long-term memory divides into explicit memory you can consciously recall — episodic events and semantic facts — and implicit memory shown through performance: skills, priming, and conditioning.",
      "terms": [
        "episodic memory",
        "semantic memory",
        "explicit memory",
        "implicit memory",
        "procedural memory",
        "priming",
        "classical conditioning"
      ],
      "seeds": [
        "episodic memory",
        "semantic memory"
      ],
      "termInfo": {
        "classical conditioning": "Learning to associate a neutral cue with an outcome, as in Pavlov's bell predicting food.",
        "episodic memory": "Memory for personally experienced events, recalled with their time and place.",
        "explicit memory": "Memories you can consciously recall and state — episodic plus semantic. Also called declarative memory.",
        "implicit memory": "Memory shown through performance rather than recollection: skills, priming, conditioning. Also called nondeclarative memory.",
        "priming": "Prior exposure changing later responses without conscious recall — a word seen earlier comes to mind faster.",
        "procedural memory": "Memory for skills and habits, built gradually and hard to put into words — riding a bicycle.",
        "semantic memory": "General knowledge — facts, meanings, concepts — detached from where they were learned."
      },
      "info": {
        "text": "Squire's taxonomy: declarative (explicit) versus nondeclarative (implicit) long-term memory.",
        "links": [
          {
            "href": "https://whoville.ucsd.edu/PDFs/384_Squire_%20NeurobiolLearnMem2004.pdf"
          }
        ]
      }
    },
    {
      "id": "structures",
      "name": "Structures that implement memory",
      "color": "amber",
      "fact": "Different memory functions rely on interacting brain regions. Medial temporal lobe structures, including the hippocampus, contribute to forming new declarative memories. The striatum and cerebellum contribute to different kinds of skills and learning, the amygdala to emotional learning, and prefrontal and other cortical regions to working memory.",
      "terms": [
        "hippocampus",
        "amygdala",
        "medial temporal lobe",
        "cerebellum",
        "striatum",
        "prefrontal cortex",
        "neocortex"
      ],
      "seeds": [
        "hippocampus",
        "amygdala"
      ],
      "termInfo": {
        "amygdala": "Tags memories with emotion; central to fear learning and emotional associations.",
        "cerebellum": "Tunes simple conditioning and procedural skills; active in priming and association learning.",
        "hippocampus": "Forms new declarative memories and holds them while systems consolidation moves them to cortex.",
        "medial temporal lobe": "The hippocampus plus surrounding cortices; its loss destroys new declarative formation.",
        "neocortex": "The eventual home of consolidated declarative memories and the seat of priming effects.",
        "prefrontal cortex": "Maintains task-relevant information in working memory through sustained firing.",
        "striatum": "The basal ganglia nucleus that builds habits and stimulus–response skills."
      },
      "info": {
        "text": "Each system runs on its own hardware; lesions dissociate them — medial-temporal damage destroys declarative formation but spares skills.",
        "links": [
          {
            "href": "https://psychology.pressbooks.tru.ca/chapter/10-4-biology-of-memory/"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "term": "long-term memory",
      "clusters": [
        0,
        1
      ],
      "fact": "The classic store model distinguishes long-term retention from brief storage. The explicit–implicit distinction asks a different question about lasting memory: whether it can be recalled consciously or is expressed through performance.",
      "info": "The pipeline's endpoint and the taxonomy's root: everything the systems cluster divides lives in this store.",
      "relationKind": "cross-cutting"
    },
    {
      "term": "working memory",
      "clusters": [
        0,
        2
      ],
      "fact": "Working memory keeps information available while it guides reasoning or action. Prefrontal and other brain regions contribute in ways that depend on the task.",
      "info": {
        "text": "Baddeley's active short-term system, maintained by sustained prefrontal firing (Goldman-Rakic).",
        "links": [
          {
            "href": "https://www.frontiersin.org/journals/systems-neuroscience/articles/10.3389/fnsys.2015.00173/full"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "prefrontal cortex"
      ]
    }
  ],
  "lenses": [
    {
      "id": "conscious-recollection",
      "prompt": "Which long-term memories can you consciously recall and talk about?",
      "explanation": "Explicit (declarative) memory is conscious recollection: episodic events and semantic facts. The implicit family — procedural skills, priming, conditioning — shows in performance, not recall; and the long-term memory bridge names the whole store, not a recallable kind.",
      "targets": [
        "explicit memory",
        "episodic memory",
        "semantic memory"
      ]
    },
    {
      "id": "skill-structures",
      "prompt": "Which nodes make up the procedural-skill system — the kind itself and the structures that run it?",
      "explanation": "Procedural memory is the skill system, and it runs on the striatum with cerebellar tuning. The hippocampus and medial temporal lobe form declarative memories, the amygdala handles emotional associations, and prefrontal cortex holds working memory; priming and conditioning are implicit but not skills. The long-term memory bridge names the store everything sits in, not part of the skill system.",
      "targets": [
        "procedural memory",
        "striatum",
        "cerebellum"
      ]
    },
    {
      "id": "two-ideas-at-once",
      "prompt": "Which nodes belong to two ideas at once?",
      "explanation": "Long-term memory is both the pipeline's destination and the taxonomy's subject; working memory is both a processing stage and prefrontal cortex's job. Every other term sits in exactly one cluster.",
      "targets": [
        "long-term memory",
        "working memory"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "how-memories-last-and-fail",
        "reason": "Continue to consolidation and forgetting: how traces stabilize over hours and years, and how formation and access each fail."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Remembering for a moment, a fact, or a skill",
    "summary": "Distinguish temporary mental use from lasting knowledge and skills, and connect both to brain systems.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "You glance at a phone number, hold it in mind while dialing, and later remember who gave it to you. You can also know how to ride a bicycle without having to recall the episode in which you learned. These examples draw on several kinds of memory.\n\nIn a classic model, **sensory memory** briefly retains information from a sight or sound. **Short-term memory** holds a limited amount of information for immediate use. **Rehearsal**, such as repeating digits, can keep information available. **Chunking** groups separate items into units, such as a familiar area code. **Working memory** is the limited capacity for keeping information available while using it, as when you track your place while dialing or work out a calculation. It depends on interacting brain systems, including prefrontal and other cortical regions.\n\n**Long-term memory** includes **explicit memory**, information available to conscious recall. **Episodic memory** concerns particular experiences, such as where you met a friend. **Semantic memory** concerns facts and concepts, such as what a phone number is. **Implicit memory** shows up through what a person does. It includes learned skills and habits (**procedural memory**), **priming**, in which prior exposure changes a later response, and some forms of **classical conditioning**, in which one cue comes to predict another event.\n\nThe **hippocampus** and nearby **medial temporal lobe** structures are important for forming new explicit memories, while distributed regions of the **neocortex** contribute to representing lasting knowledge. The **striatum** contributes to habit learning, the **cerebellum** to some motor learning and conditioning, and the **amygdala** to emotional learning. Several systems can contribute to what looks like one act of remembering."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Muse Code (Spark 1.3)",
        "reasoning": "max"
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
      "puzzleId": "how-memory-works",
      "puzzleRevision": "fnv1a32:5e6b0076",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:short-term memory": {
          "x": 275.52,
          "y": 369.59,
          "pinned": false
        },
        "term:sensory memory": {
          "x": 189.62,
          "y": 251.97,
          "pinned": false
        },
        "term:rehearsal": {
          "x": 145.73,
          "y": 364.13,
          "pinned": false
        },
        "term:chunking": {
          "x": 184.64,
          "y": 457.93,
          "pinned": false
        },
        "term:episodic memory": {
          "x": 536.11,
          "y": 472.47,
          "pinned": false
        },
        "term:semantic memory": {
          "x": 466.96,
          "y": 597,
          "pinned": false
        },
        "term:explicit memory": {
          "x": 615.18,
          "y": 353.93,
          "pinned": false
        },
        "term:implicit memory": {
          "x": 746.94,
          "y": 408.22,
          "pinned": false
        },
        "term:procedural memory": {
          "x": 617.46,
          "y": 597,
          "pinned": false
        },
        "term:priming": {
          "x": 653.22,
          "y": 478.75,
          "pinned": false
        },
        "term:classical conditioning": {
          "x": 452.24,
          "y": 330.92,
          "pinned": false
        },
        "term:hippocampus": {
          "x": 584.27,
          "y": 132.74,
          "pinned": false
        },
        "term:amygdala": {
          "x": 514.31,
          "y": 50.37,
          "pinned": false
        },
        "term:medial temporal lobe": {
          "x": 728.13,
          "y": 109.98,
          "pinned": false
        },
        "term:cerebellum": {
          "x": 615.34,
          "y": 23,
          "pinned": false
        },
        "term:striatum": {
          "x": 560.15,
          "y": 237.85,
          "pinned": false
        },
        "term:prefrontal cortex": {
          "x": 450.84,
          "y": 160.07,
          "pinned": false
        },
        "term:neocortex": {
          "x": 661.54,
          "y": 232.39,
          "pinned": false
        },
        "term:long-term memory": {
          "x": 378.35,
          "y": 481.46,
          "pinned": false
        },
        "term:working memory": {
          "x": 324.41,
          "y": 232.38,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3073.53,
        "score": 3073.5312565244717
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T05:35:16.080Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "how-memory-works",
      "puzzleRevision": "fnv1a32:5e6b0076",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 462.27,
          "pinned": false
        },
        "cluster:1": {
          "x": 771.96,
          "y": 245.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 188.04,
          "y": 245.87,
          "pinned": false
        }
      },
      "bridges": {
        "term:long-term memory": {
          "x": 655.83,
          "y": 426.13,
          "pinned": false
        },
        "term:working memory": {
          "x": 406.08,
          "y": 324.22,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "short-term memory",
          "sensory memory",
          "rehearsal",
          "chunking"
        ],
        "cluster:1": [
          "episodic memory",
          "semantic memory",
          "explicit memory",
          "implicit memory",
          "procedural memory",
          "priming",
          "classical conditioning"
        ],
        "cluster:2": [
          "hippocampus",
          "amygdala",
          "medial temporal lobe",
          "cerebellum",
          "striatum",
          "prefrontal cortex",
          "neocortex"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "rehearsal",
          "short-term memory",
          "sensory memory",
          "chunking"
        ],
        "cluster:1": [
          "priming",
          "semantic memory",
          "explicit memory",
          "classical conditioning",
          "procedural memory",
          "episodic memory",
          "implicit memory"
        ],
        "cluster:2": [
          "striatum",
          "neocortex",
          "hippocampus",
          "medial temporal lobe",
          "prefrontal cortex",
          "cerebellum",
          "amygdala"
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
        "totalLength": 343.68523820833104
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-01T05:35:16.101Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "how-memory-works",
      "puzzleRevision": "fnv1a32:5e6b0076",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:short-term memory": {
          "x": 316.49,
          "y": 596.58
        },
        "term:sensory memory": {
          "x": 176.91,
          "y": 542.25
        },
        "term:rehearsal": {
          "x": 136.54,
          "y": 424.5
        },
        "term:chunking": {
          "x": 188.14,
          "y": 332.42
        },
        "term:episodic memory": {
          "x": 234.55,
          "y": 136.25
        },
        "term:semantic memory": {
          "x": 237.48,
          "y": 59.08
        },
        "term:explicit memory": {
          "x": 370.92,
          "y": 23.44
        },
        "term:implicit memory": {
          "x": 517.35,
          "y": 22
        },
        "term:procedural memory": {
          "x": 670.08,
          "y": 22
        },
        "term:priming": {
          "x": 748.52,
          "y": 87.72
        },
        "term:classical conditioning": {
          "x": 691.63,
          "y": 179.62
        },
        "term:hippocampus": {
          "x": 787.7,
          "y": 283.27
        },
        "term:amygdala": {
          "x": 891.3,
          "y": 325.37
        },
        "term:medial temporal lobe": {
          "x": 866.8,
          "y": 463.39
        },
        "term:cerebellum": {
          "x": 815.34,
          "y": 578.61
        },
        "term:striatum": {
          "x": 685.69,
          "y": 592.3
        },
        "term:prefrontal cortex": {
          "x": 470.03,
          "y": 506.32
        },
        "term:neocortex": {
          "x": 580.77,
          "y": 581.5
        },
        "term:long-term memory": {
          "x": 323.96,
          "y": 296.22
        },
        "term:working memory": {
          "x": 468.6,
          "y": 356.85
        },
        "cluster:0": {
          "x": 285.28,
          "y": 444.02
        },
        "cluster:1": {
          "x": 462.91,
          "y": 185.26
        },
        "cluster:2": {
          "x": 656.11,
          "y": 416.74
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T05:45:13.439Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-01T05:35:16.057Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
