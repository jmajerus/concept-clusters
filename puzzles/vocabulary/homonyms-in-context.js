// Generated from content/puzzles/homonyms-in-context.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "homonyms-in-context",
  "title": "Homonyms in Context",
  "category": "vocabulary",
  "info": "Use linguistic diagnostics—not spelling alone—to distinguish overlap in form, relations among senses, and the contextual evidence that selects an interpretation.",
  "clusters": [
    {
      "id": "form-overlap",
      "name": "Form Overlap",
      "color": "teal",
      "fact": "These labels classify how distinct lexemes share spelling, pronunciation, or both; the narrower labels specify which channel overlaps.",
      "terms": [
        "homonym",
        "homophone",
        "homograph",
        "heteronym"
      ],
      "seeds": [
        "homonym",
        "homophone"
      ]
    },
    {
      "id": "sense-relations",
      "name": "Sense Relations",
      "color": "blue",
      "fact": "These labels distinguish multiple senses by semantic relatedness: homonymy treats them as separate lexemes, polysemy as related senses of one lexeme, and a contronym has established senses that point in opposite directions.",
      "terms": [
        "polysemy",
        "homonymy",
        "contronym"
      ],
      "seeds": [
        "polysemy",
        "homonymy"
      ]
    },
    {
      "id": "contextual-resolution",
      "name": "Contextual Resolution",
      "color": "amber",
      "fact": "These concepts describe evidence or operations that make a lexical reading fit a sentence: recurring neighbors, grammatical frame, semantic compatibility, and the act of choosing among readings.",
      "terms": [
        "collocation",
        "syntactic frame",
        "selectional restriction",
        "disambiguation"
      ],
      "seeds": [
        "collocation",
        "syntactic frame"
      ]
    }
  ],
  "bridges": [
    {
      "id": "ambiguity",
      "term": "ambiguity",
      "clusters": [
        0,
        1
      ],
      "fact": "Shared form and multiple senses can create lexical ambiguity: the analyst must decide whether competing readings reflect different lexemes or related senses.",
      "info": "Ambiguity is an interpretive condition, not proof of homonymy; the relation among senses still has to be diagnosed."
    },
    {
      "id": "context",
      "term": "context",
      "clusters": [
        1,
        2
      ],
      "fact": "Context supplies the evidence that lets an analyst compare senses and select the reading licensed by a particular utterance.",
      "info": "Collocations, syntactic frames, and semantic compatibility can resolve an ambiguity without changing the word form."
    }
  ],
  "lenses": [
    {
      "id": "homophone-diagnostic",
      "prompt": "Site and cite have different spellings but the same pronunciation. Which term names this relationship?",
      "explanation": "Homophones share pronunciation but differ in spelling and meaning.",
      "targets": [
        "homophone"
      ],
      "reasons": {
        "homophone": "Site and cite are pronounced alike even though their spellings and meanings differ."
      }
    },
    {
      "id": "heteronym-diagnostic",
      "prompt": "Lead has the same spelling but different pronunciations in its two senses. Which term names this relationship?",
      "explanation": "A heteronym is a homograph whose pronunciation changes with its sense: lead is pronounced LEED as a metal and LED as a guide.",
      "targets": [
        "heteronym"
      ],
      "reasons": {
        "heteronym": "Lead keeps one spelling but changes pronunciation when it means a metal versus when it means to guide."
      }
    },
    {
      "id": "homonymy-diagnostic",
      "prompt": "Bank has a river-edge sense and a financial-institution sense that are conventionally treated as separate lexemes. Which term names that relation?",
      "explanation": "Homonymy treats identical or similar forms as separate lexemes with unrelated senses.",
      "targets": [
        "homonymy"
      ],
      "reasons": {
        "homonymy": "The river and financial senses of bank are conventionally analyzed as separate lexemes."
      }
    },
    {
      "id": "polysemy-diagnostic",
      "prompt": "Paper can mean a material, a document, or an academic article; these senses are connected extensions of one lexeme. Which term names that relation?",
      "explanation": "Polysemy treats multiple related senses as belonging to one lexeme.",
      "targets": [
        "polysemy"
      ],
      "reasons": {
        "polysemy": "Paper's material, document, and scholarly-article senses form a connected semantic network."
      }
    },
    {
      "id": "collocation-diagnostic",
      "prompt": "Words such as lifted and beam favor the machine reading of crane, while nesting and marsh favor the bird reading. Which term names this evidence from recurring word partners?",
      "explanation": "Collocation is the evidence supplied by words that regularly occur together.",
      "targets": [
        "collocation"
      ],
      "reasons": {
        "collocation": "Lifted/beam and nesting/marsh are recurring lexical partners that favor different readings of crane."
      }
    },
    {
      "id": "syntactic-frame-diagnostic",
      "prompt": "Crane appears in a transitive lifting construction in one sentence and a nesting construction in another. Which term names the grammatical pattern that helps select a sense?",
      "explanation": "A syntactic frame is the grammatical pattern of a word and its arguments or complements.",
      "targets": [
        "syntactic frame"
      ],
      "reasons": {
        "syntactic frame": "The lifting example and the nesting example place crane in different grammatical patterns."
      }
    },
    {
      "id": "selectional-restriction-diagnostic",
      "prompt": "The verb lift is compatible with a machine acting on a beam, while nest is compatible with a bird in a marsh. Which term names these semantic-type constraints on a predicate's arguments?",
      "explanation": "Selectional restrictions are the semantic-type preferences or constraints that predicates impose on their arguments.",
      "targets": [
        "selectional restriction"
      ],
      "reasons": {
        "selectional restriction": "The predicates and their arguments favor a machine in the lifting event and a bird in the nesting event."
      }
    },
    {
      "id": "contronym-diagnostic",
      "prompt": "Sanction can mean authorize or penalize, with senses that point in opposite directions. Which term names this lexical phenomenon?",
      "explanation": "A contronym is a form with established senses that point in opposite directions.",
      "targets": [
        "contronym"
      ],
      "reasons": {
        "contronym": "Sanction has established senses that mean approval and penalty."
      }
    },
    {
      "id": "ambiguity-diagnostic",
      "prompt": "Before context resolves sanction, the form permits more than one plausible reading. Which term names this interpretive condition?",
      "explanation": "Ambiguity is the condition in which more than one interpretation remains possible.",
      "targets": [
        "ambiguity"
      ],
      "reasons": {
        "ambiguity": "Sanction permits more than one plausible interpretation until contextual evidence narrows it."
      }
    },
    {
      "id": "disambiguation-diagnostic",
      "prompt": "Using context to decide whether sanction means authorize or penalize is what process? Which term names that process?",
      "explanation": "Disambiguation is the process of selecting the intended sense of an ambiguous form.",
      "targets": [
        "disambiguation"
      ],
      "reasons": {
        "disambiguation": "The reader uses context to select the intended sense of sanction."
      }
    }
  ],
  "lensMode": "sequential",
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Before You Begin",
    "summary": "Sense relations and context shape lexical ambiguity.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "Lexical ambiguity is not a single phenomenon. Homographs share spelling; homophones share pronunciation; and heteronyms are homographs whose pronunciations differ. Homonymy treats competing senses as belonging to separate lexemes, while polysemy treats them as related senses of one lexeme. Contronyms are a special case in which a single form has opposing senses.\r\n\r\nIn serious reading, context often narrows an interpretation before a dictionary does. Collocation, grammatical pattern, and the kinds of arguments a predicate permits can all make one sense more plausible than another. The goal is to name those distinctions precisely and use them to explain how a reader resolves an ambiguous form."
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
        "name": "Codex (GPT-5.6 Luna)",
        "reasoning": "max"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "homonyms-in-context",
      "puzzleRevision": "fnv1a32:0805fa82",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:homonym": {
          "x": 451.22,
          "y": 150.79,
          "pinned": false
        },
        "term:homophone": {
          "x": 529.3,
          "y": 210.67,
          "pinned": false
        },
        "term:homograph": {
          "x": 539.04,
          "y": 106.42,
          "pinned": false
        },
        "term:heteronym": {
          "x": 448.66,
          "y": 52.44,
          "pinned": false
        },
        "term:polysemy": {
          "x": 408.36,
          "y": 342.64,
          "pinned": false
        },
        "term:homonymy": {
          "x": 380.64,
          "y": 437,
          "pinned": false
        },
        "term:contronym": {
          "x": 479.73,
          "y": 414.87,
          "pinned": false
        },
        "term:collocation": {
          "x": 303.61,
          "y": 263.7,
          "pinned": false
        },
        "term:syntactic frame": {
          "x": 334.67,
          "y": 137.57,
          "pinned": false
        },
        "term:selectional restriction": {
          "x": 172.6,
          "y": 180.66,
          "pinned": false
        },
        "term:disambiguation": {
          "x": 204.07,
          "y": 342.16,
          "pinned": false
        },
        "term:ambiguity": {
          "x": 412.3,
          "y": 241.16,
          "pinned": false
        },
        "term:context": {
          "x": 315.32,
          "y": 367.74,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1634.47,
        "score": 1634.4734584419996
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:01:49.632Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "homonyms-in-context",
      "puzzleRevision": "fnv1a32:0805fa82",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 694.83,
          "y": 382.14,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 189.72,
          "pinned": false
        },
        "cluster:2": {
          "x": 265.17,
          "y": 382.14,
          "pinned": false
        }
      },
      "bridges": {
        "term:ambiguity": {
          "x": 561.54,
          "y": 296.65,
          "pinned": false
        },
        "term:context": {
          "x": 361.87,
          "y": 260.06,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "homonym",
          "homophone",
          "homograph",
          "heteronym"
        ],
        "cluster:1": [
          "polysemy",
          "homonymy",
          "contronym"
        ],
        "cluster:2": [
          "collocation",
          "syntactic frame",
          "selectional restriction",
          "disambiguation"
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
        "totalLength": 195.74661500077156
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T02:01:52.082Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "homonyms-in-context",
      "puzzleRevision": "fnv1a32:0805fa82",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:homonym": {
          "x": 567.09,
          "y": 22
        },
        "term:homophone": {
          "x": 669.48,
          "y": 22
        },
        "term:homograph": {
          "x": 759.85,
          "y": 82.37
        },
        "term:heteronym": {
          "x": 756.54,
          "y": 191.02
        },
        "term:polysemy": {
          "x": 793.4,
          "y": 376.08
        },
        "term:homonymy": {
          "x": 779.33,
          "y": 483
        },
        "term:contronym": {
          "x": 693.63,
          "y": 548.58
        },
        "term:collocation": {
          "x": 342.31,
          "y": 558.51
        },
        "term:syntactic frame": {
          "x": 211.01,
          "y": 584.77
        },
        "term:selectional restriction": {
          "x": 120.88,
          "y": 438.63
        },
        "term:disambiguation": {
          "x": 199.72,
          "y": 289.64
        },
        "term:ambiguity": {
          "x": 637.02,
          "y": 285.06
        },
        "term:context": {
          "x": 479.71,
          "y": 412.59
        },
        "cluster:0": {
          "x": 616.71,
          "y": 157.69
        },
        "cluster:1": {
          "x": 657.23,
          "y": 412.55
        },
        "cluster:2": {
          "x": 309.27,
          "y": 409.33
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T02:01:54.895Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T02:01:46.828Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
