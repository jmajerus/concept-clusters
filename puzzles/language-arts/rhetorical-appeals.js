// Generated from content/puzzles/rhetorical-appeals.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "rhetorical-appeals",
  "title": "Rhetorical appeals",
  "category": "language-arts",
  "info": {
    "text": "Aristotle's three artistic proofs — ethos, pathos, and logos — are the means of persuasion a speech itself can produce. Kairos is the occasion: whether this is the time for those proofs to land.",
    "links": [
      {
        "href": "wiki:Modes of persuasion"
      }
    ],
    "citations": [
      {
        "title": "Aristotle’s Rhetoric",
        "author": "Christof Rapp",
        "publisher": "Stanford Encyclopedia of Philosophy",
        "year": "2022",
        "pages": "§2, §5",
        "url": "https://plato.stanford.edu/entries/aristotle-rhetoric/"
      },
      {
        "title": "Rhetoric",
        "author": "Aristotle",
        "publisher": "Internet Classics Archive, translated by W. Rhys Roberts",
        "pages": "Book I, Chapter 2",
        "url": "https://classics.mit.edu/Aristotle/rhetoric.1.i.html"
      },
      {
        "title": "Elements of Rhetorical Situations",
        "author": "Purdue Online Writing Lab",
        "publisher": "Purdue University",
        "url": "https://owl.purdue.edu/owl/general_writing/academic_writing/rhetorical_situation/elements_of_rhetorical_situations.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "ethos",
      "name": "Ethos",
      "color": "teal",
      "fact": "Ethos persuades through the speaker's credibility and character: the audience's sense that this person is worth believing on this subject.",
      "terms": [
        "credibility",
        "character",
        "speaker's goodwill"
      ],
      "seeds": [
        "credibility",
        "character"
      ],
      "termInfo": {
        "character": "The moral person the speech presents the speaker as being. Aristotle held that this character has to come through in the speech itself, not from a prior reputation.",
        "credibility": "The audience's judgment that the speaker can be believed on this subject — Aristotle's first job for ethos.",
        "speaker's goodwill": "Eunoia: the speaker seeming to wish the audience well. Together with practical wisdom and virtue, it is one of Aristotle's three sources of ethos — a quality of the speaker, not a feeling stirred in the hearers."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Modes of persuasion#Ethos"
          }
        ]
      }
    },
    {
      "id": "pathos",
      "name": "Pathos",
      "color": "blue",
      "fact": "Pathos persuades by putting the audience into an emotional state, so they judge from sympathy rather than from a cool distance.",
      "terms": [
        "emotion",
        "sympathy",
        "loaded language"
      ],
      "seeds": [
        "emotion",
        "sympathy"
      ],
      "termInfo": {
        "emotion": "A feeling that changes how people judge. Aristotle's point is not that speeches should be tearful, but that hearers do not decide the same way when they are angry, afraid, or pleased.",
        "loaded language": {
          "text": "Words chosen to provoke feeling rather than to name a thing neutrally — a local technique of pathos, not a property of the speaker or of the argument's structure.",
          "links": [
            {
              "href": "wiki:Loaded language"
            }
          ]
        },
        "sympathy": "Fellow-feeling with someone else's situation — one English descendant of pathos, and a common target of emotional appeal."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Modes of persuasion#Pathos"
          }
        ]
      }
    },
    {
      "id": "logos",
      "name": "Logos",
      "color": "amber",
      "fact": "Logos persuades through the argument itself — reasoning and evidence that prove, or seem to prove, the claim.",
      "terms": [
        "reasoning",
        "evidence",
        "enthymeme"
      ],
      "seeds": [
        "reasoning",
        "evidence"
      ],
      "termInfo": {
        "enthymeme": {
          "text": "Aristotle's distinctive form of rhetorical proof: a rhetorical syllogism, often with a premise left for the audience to supply.",
          "links": [
            {
              "href": "wiki:Enthymeme"
            }
          ]
        },
        "evidence": "The material a claim is asked to rest on — facts, figures, and other support offered as proof inside the argument.",
        "reasoning": "The inferential structure of the speech: connecting a conclusion to facts or to convictions the audience already holds."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Modes of persuasion#Logos"
          }
        ]
      }
    },
    {
      "id": "kairos",
      "name": "Kairos",
      "color": "magenta",
      "fact": "Kairos is the occasion of persuasion: whether this is the time and situation for the speech to land, rather than a proof the speech itself produces.",
      "terms": [
        "timing",
        "occasion",
        "opportune moment"
      ],
      "seeds": [
        "timing",
        "occasion"
      ],
      "termInfo": {
        "occasion": "The situation that makes this speech fitting or unfitting: the event, place, and audience already gathered, not a proof invented inside the speech.",
        "opportune moment": "The window when those proofs can actually land — kairos as the right time, not merely a time.",
        "timing": "When the speech happens — clock time, not the order of the argument or the pacing of a feeling."
      },
      "info": {
        "links": [
          {
            "href": "wiki:Modes of persuasion#Kairos"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "artistic-proofs",
      "term": "artistic proofs",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "Aristotle's artistic proofs are the three means of persuasion a speech itself can produce: the speaker's character, the audience's emotions, and the argument. Naming only two would describe a different pair, not that triad.",
      "info": {
        "links": [
          {
            "href": "wiki:Modes of persuasion"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "character",
        "emotion",
        "reasoning"
      ]
    }
  ],
  "lenses": [
    {
      "id": "the-occasion",
      "prompt": "Which terms name when or where the speech is given, not a proof the speech produces?",
      "explanation": "Kairos is the occasion: timing, the situation, and the window when a speech can land. Those are not artistic proofs — they are whether this is the time for those proofs.",
      "label": "Occasion",
      "color": "magenta",
      "targets": [
        "timing",
        "occasion",
        "opportune moment"
      ]
    },
    {
      "id": "the-speaker",
      "prompt": "Which terms name how the audience is asked to see the speaker?",
      "explanation": "Ethos is the speaker as the speech presents them: credibility, character, and goodwill. Emotion in the hearers is pathos; it is not a view of the speaker.",
      "label": "The speaker",
      "color": "teal",
      "targets": [
        "credibility",
        "character",
        "speaker's goodwill"
      ]
    },
    {
      "id": "the-argument",
      "prompt": "Which terms belong to the argument's structure and support?",
      "explanation": "Logos is the argument itself: reasoning, evidence, and the enthymeme. Loaded language provokes feeling; it is a technique of pathos, not the argument's structure.",
      "label": "The argument",
      "color": "amber",
      "targets": [
        "reasoning",
        "evidence",
        "enthymeme"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How a case persuades an audience",
    "summary": "Distinguish ethos, pathos, and logos, and see how the occasion shapes all three.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine someone asking a town council to improve a crossing near a school. They explain how they observed the crossing, describe what it feels like to cross there at dismissal, and present counts of the people who use it. Each part can contribute something different to the same case.\n\n**Ethos** is the credibility and character an audience finds in a speaker. A speaker can demonstrate competence, fairness, and **goodwill** by explaining how observations were made and acknowledging what those observations can support. **Pathos** appeals to the audience’s emotions. A story about a child trying to cross a busy road may make a concern easier to imagine. A description can invite sympathy, anger, or hope, and **loaded language** can steer how a listener feels about the subject.\n\n**Logos** concerns the reasoning in the case. An argument connects evidence to a conclusion. An **enthymeme** is a rhetorical argument that often relies on a premise the audience can supply. “Hundreds of children cross here each week, so this crossing should be a priority” relies on the idea that frequent use by children matters when deciding which crossings to improve.\n\nAristotle treats ethos, pathos, and logos as **artistic proofs**, means of persuasion that a speaker can develop through the speech. **Kairos** concerns the occasion. The same evidence may have a different effect during a budget hearing than after a decision has already been made. Timing gives the audience a chance to hear and act on a case. The force of the speech depends on how its appeals fit that moment."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Cursor (Grok 4.6)",
        "model": "Cursor Grok 4.6",
        "reasoning": "high"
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
      "puzzleId": "rhetorical-appeals",
      "puzzleRevision": "fnv1a32:7eab021e",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:credibility": {
          "x": 300.64,
          "y": 50.12,
          "pinned": false
        },
        "term:character": {
          "x": 272.9,
          "y": 157.59,
          "pinned": false
        },
        "term:speaker's goodwill": {
          "x": 164.6,
          "y": 80.3,
          "pinned": false
        },
        "term:emotion": {
          "x": 216.08,
          "y": 237.93,
          "pinned": false
        },
        "term:sympathy": {
          "x": 128.1,
          "y": 274.39,
          "pinned": false
        },
        "term:loaded language": {
          "x": 217.4,
          "y": 355.22,
          "pinned": false
        },
        "term:reasoning": {
          "x": 452.88,
          "y": 258.23,
          "pinned": false
        },
        "term:evidence": {
          "x": 471.66,
          "y": 358.02,
          "pinned": false
        },
        "term:enthymeme": {
          "x": 551.03,
          "y": 294.67,
          "pinned": false
        },
        "term:timing": {
          "x": 398.48,
          "y": 23,
          "pinned": false
        },
        "term:occasion": {
          "x": 487.71,
          "y": 45.71,
          "pinned": false
        },
        "term:opportune moment": {
          "x": 407.61,
          "y": 139.84,
          "pinned": false
        },
        "term:artistic proofs": {
          "x": 329.62,
          "y": 267.4,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1642.72,
        "score": 1642.7224829564684
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:36:00.766Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "rhetorical-appeals",
      "puzzleRevision": "fnv1a32:7eab021e",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 219.23,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 186.87,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 449.13,
          "pinned": false
        },
        "cluster:3": {
          "x": 740.77,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:artistic proofs": {
          "x": 421.08,
          "y": 318,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "credibility",
          "character",
          "speaker's goodwill"
        ],
        "cluster:1": [
          "emotion",
          "sympathy",
          "loaded language"
        ],
        "cluster:2": [
          "reasoning",
          "evidence",
          "enthymeme"
        ],
        "cluster:3": [
          "timing",
          "occasion",
          "opportune moment"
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
        "totalLength": 174.16895883762174
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:36:03.658Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "rhetorical-appeals",
      "puzzleRevision": "fnv1a32:7eab021e",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:credibility": {
          "x": 478.74,
          "y": 82.01
        },
        "term:character": {
          "x": 508.24,
          "y": 306.09
        },
        "term:speaker's goodwill": {
          "x": 616.05,
          "y": 123.17
        },
        "term:emotion": {
          "x": 595.36,
          "y": 252.25
        },
        "term:sympathy": {
          "x": 798.23,
          "y": 196.97
        },
        "term:loaded language": {
          "x": 816.49,
          "y": 320.08
        },
        "term:reasoning": {
          "x": 497.81,
          "y": 414.25
        },
        "term:evidence": {
          "x": 583.52,
          "y": 598
        },
        "term:enthymeme": {
          "x": 476.33,
          "y": 598
        },
        "term:timing": {
          "x": 206.04,
          "y": 446.33
        },
        "term:occasion": {
          "x": 148.55,
          "y": 365.93
        },
        "term:opportune moment": {
          "x": 181.74,
          "y": 242.72
        },
        "term:artistic proofs": {
          "x": 618,
          "y": 371.42
        },
        "cluster:0": {
          "x": 508.45,
          "y": 210
        },
        "cluster:1": {
          "x": 685.66,
          "y": 274.55
        },
        "cluster:2": {
          "x": 512.92,
          "y": 509.15
        },
        "cluster:3": {
          "x": 291.76,
          "y": 334.54
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:36:05.920Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:35:58.221Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
