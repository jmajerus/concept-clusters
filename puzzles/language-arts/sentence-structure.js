// Generated from content/puzzles/sentence-structure.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sentence-structure",
  "title": "English sentence structure",
  "category": "language-arts",
  "info": {
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 7"
      },
      {
        "title": "Proofreading for Errors",
        "author": "Purdue Online Writing Lab",
        "publisher": "Purdue University",
        "url": "https://owl.purdue.edu/owl/general_writing/the_writing_process/proofreading/proofreading_for_errors.html"
      }
    ]
  },
  "clusters": [
    {
      "id": "nouns",
      "name": "Nouns",
      "color": "teal",
      "fact": "Nouns name people, places, things, and ideas — they are the anchors of every sentence.",
      "terms": [
        "subject",
        "object",
        "pronoun"
      ],
      "seeds": [
        "subject",
        "object"
      ],
      "termInfo": {
        "subject": {
          "text": "The part of a sentence that performs the verb's action, or that the sentence is about.",
          "links": [
            {
              "href": "wiki:Subject (grammar)"
            }
          ]
        },
        "object": {
          "text": "The part of a sentence that receives the verb's action.",
          "links": [
            {
              "href": "wiki:Object (grammar)"
            }
          ]
        },
        "pronoun": {
          "links": [
            {
              "href": "wiki:Pronoun"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Noun"
          }
        ]
      }
    },
    {
      "id": "verbs",
      "name": "Verbs",
      "color": "blue",
      "fact": "Verbs express actions, states, or occurrences and give a sentence its energy.",
      "terms": [
        "tense",
        "predicate",
        "infinitive",
        "auxiliary verb"
      ],
      "seeds": [
        "tense",
        "predicate"
      ],
      "termInfo": {
        "tense": {
          "text": "How a verb shows when an action happens — past, present, or future.",
          "links": [
            {
              "href": "wiki:Grammatical tense"
            }
          ]
        },
        "predicate": {
          "text": "Everything in a sentence besides the subject — usually built around the verb.",
          "links": [
            {
              "href": "wiki:Predicate (grammar)"
            }
          ]
        },
        "auxiliary verb": {
          "text": "A helping verb (like \"have\" or \"will\") that combines with a main verb to show tense, mood, or voice.",
          "links": [
            {
              "href": "wiki:Auxiliary verb"
            }
          ]
        },
        "infinitive": {
          "links": [
            {
              "href": "wiki:Infinitive"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Verb"
          }
        ]
      }
    },
    {
      "id": "modifiers",
      "name": "Modifiers",
      "color": "amber",
      "fact": "Modifiers — adjectives and adverbs — add detail and precision by describing other words.",
      "terms": [
        "adjective",
        "adverb",
        "clause",
        "prepositional phrase"
      ],
      "seeds": [
        "adjective",
        "adverb"
      ],
      "termInfo": {
        "adjective": {
          "links": [
            {
              "href": "wiki:Adjective"
            }
          ]
        },
        "adverb": {
          "links": [
            {
              "href": "wiki:Adverb"
            }
          ]
        },
        "clause": {
          "links": [
            {
              "href": "wiki:Clause"
            }
          ]
        },
        "prepositional phrase": {
          "text": "A group of words starting with a preposition (like \"in the garden\") that modifies another part of the sentence.",
          "links": [
            {
              "href": "wiki:Adpositional phrase"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Grammatical modifier"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "agreement",
      "term": "agreement",
      "clusters": [
        0,
        1
      ],
      "fact": "Agreement bridges the two: subject and verb must match in number, tying nouns and verbs into a grammatical unit.",
      "info": {
        "text": "The rule that a sentence's parts must match in form — like a subject and verb agreeing in number.",
        "links": [
          {
            "href": "wiki:Agreement (linguistics)"
          }
        ]
      },
      "idealTerms": [
        "subject",
        "predicate"
      ]
    },
    {
      "id": "phrase",
      "term": "phrase",
      "clusters": [
        0,
        2
      ],
      "fact": "Phrase bridges the two: a noun phrase pairs a noun with its modifiers, showing how the two word classes build meaning together.",
      "info": {
        "links": [
          {
            "href": "wiki:Phrase"
          }
        ]
      },
      "idealTerms": [
        null,
        "adjective"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "What words are and what they do in a sentence",
    "summary": "Use one sentence to distinguish word classes, sentence roles, phrases, and clauses.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Consider the sentence *The small dog has quietly followed the children along the path.* The word *dog* is a **noun**. The whole phrase *the small dog* is the **subject**. The phrase *the children* is the **direct object**, identifying whom the dog followed. A **pronoun** can take the place of a noun phrase. Here, *it* could stand for *the small dog*, and *them* could stand for *the children*.\n\nThe main **verb** is *followed*. The **auxiliary verb** *has* works with it to form *has followed*, the present perfect. **Tense** helps locate an event or state in time. The **predicate** is the part that says something about the subject. Here it includes the verb group, the object, and details such as where the following happened. An **infinitive** appears in *to follow*. The base form also follows some auxiliaries, as in *can follow*.\n\n**Modifiers** add detail. The **adjective** *small* describes the dog, while the **adverb** *quietly* describes how it followed. A **phrase** can contain a head word and other words that work with it. For instance, *along the path* is a **prepositional phrase**. It begins with *along* and tells where the action happened. A **clause** has a verb at its center. In *when the gate opens*, *the gate* is the subject and *opens* is the verb. The clause can give the timing of another event.\n\n**Agreement** connects a subject to the form of a finite verb. Change *the small dog* to *the small dogs*, and *has* becomes *have*. A word’s class, its role in the sentence, and the words grouped with it tell us different things about the sentence’s structure."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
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
      "puzzleId": "sentence-structure",
      "puzzleRevision": "fnv1a32:4c91187c",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:subject": {
          "x": 302.04,
          "y": 102.44,
          "pinned": false
        },
        "term:object": {
          "x": 223.95,
          "y": 145.03,
          "pinned": false
        },
        "term:pronoun": {
          "x": 222.45,
          "y": 56.1,
          "pinned": false
        },
        "term:tense": {
          "x": 242.81,
          "y": 262.99,
          "pinned": false
        },
        "term:predicate": {
          "x": 325.21,
          "y": 304.13,
          "pinned": false
        },
        "term:infinitive": {
          "x": 147.96,
          "y": 271.58,
          "pinned": false
        },
        "term:auxiliary verb": {
          "x": 223.82,
          "y": 369.16,
          "pinned": false
        },
        "term:adjective": {
          "x": 472.74,
          "y": 23,
          "pinned": false
        },
        "term:adverb": {
          "x": 567.99,
          "y": 23.6,
          "pinned": false
        },
        "term:clause": {
          "x": 582.63,
          "y": 108.14,
          "pinned": false
        },
        "term:prepositional phrase": {
          "x": 464.46,
          "y": 162.07,
          "pinned": false
        },
        "term:agreement": {
          "x": 310.45,
          "y": 200.48,
          "pinned": false
        },
        "term:phrase": {
          "x": 383.97,
          "y": 60.11,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1517.65,
        "score": 1517.649974229088
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:55.414Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sentence-structure",
      "puzzleRevision": "fnv1a32:4c91187c",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 442.53,
          "pinned": false
        },
        "cluster:1": {
          "x": 262.68,
          "y": 255.73,
          "pinned": false
        },
        "cluster:2": {
          "x": 697.32,
          "y": 255.73,
          "pinned": false
        }
      },
      "bridges": {
        "term:agreement": {
          "x": 419.38,
          "y": 329.23,
          "pinned": false
        },
        "term:phrase": {
          "x": 562.79,
          "y": 338.42,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "subject",
          "object",
          "pronoun"
        ],
        "cluster:1": [
          "tense",
          "predicate",
          "infinitive",
          "auxiliary verb"
        ],
        "cluster:2": [
          "adjective",
          "adverb",
          "clause",
          "prepositional phrase"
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
        "totalLength": 184.4871448355157
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:21:58.224Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sentence-structure",
      "puzzleRevision": "fnv1a32:4c91187c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:subject": {
          "x": 495.54,
          "y": 200.06
        },
        "term:object": {
          "x": 425.98,
          "y": 22
        },
        "term:pronoun": {
          "x": 534.28,
          "y": 22
        },
        "term:tense": {
          "x": 687.41,
          "y": 561.31
        },
        "term:predicate": {
          "x": 528.46,
          "y": 408.57
        },
        "term:infinitive": {
          "x": 595.21,
          "y": 598
        },
        "term:auxiliary verb": {
          "x": 467.61,
          "y": 598
        },
        "term:adjective": {
          "x": 354.83,
          "y": 321.12
        },
        "term:adverb": {
          "x": 266.13,
          "y": 548.52
        },
        "term:clause": {
          "x": 183.15,
          "y": 503.22
        },
        "term:prepositional phrase": {
          "x": 165.35,
          "y": 370.51
        },
        "term:agreement": {
          "x": 512.02,
          "y": 301.12
        },
        "term:phrase": {
          "x": 404.1,
          "y": 234.97
        },
        "cluster:0": {
          "x": 480.13,
          "y": 104.9
        },
        "cluster:1": {
          "x": 543.54,
          "y": 504.86
        },
        "cluster:2": {
          "x": 301.37,
          "y": 415.76
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:22:00.652Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:21:52.811Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
