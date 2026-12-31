// Generated from content/puzzles/morphology-grammatical-categories.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "morphology-grammatical-categories",
  "title": "What Grammar Marks — Nominal, Verbal, and Clause-Level Categories",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "morphology-syntax"
  },
  "info": {
    "text": "What meanings languages force speakers to encode in grammar — from multi-valued number, noun classes, and classifiers to tense, aspect, mood, voice, government, pro-drop, and differential object marking.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapters 6 and 7 (Grammatical categories; Government and agreement)"
      },
      {
        "title": "When Languages Die",
        "author": "Harrison, K. David",
        "publisher": "Oxford University Press",
        "year": "2007",
        "pages": "Chapter 7 (Worlds within Words)"
      },
      {
        "title": "Language: An Introduction to the Study of Speech",
        "author": "Sapir, Edward",
        "year": "1921",
        "pages": "Chapters IV and V"
      },
      {
        "title": "Grammatical category",
        "url": "https://en.wikipedia.org/wiki/Grammatical_category"
      },
      {
        "title": "Verb",
        "url": "https://en.wikipedia.org/wiki/Verb"
      },
      {
        "title": "Morphosyntactic alignment",
        "url": "https://en.wikipedia.org/wiki/Morphosyntactic_alignment"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Chalker, Sylvia, and Edmund Weiner",
        "publisher": "Oxford University Press",
        "year": "1994"
      }
    ]
  },
  "clusters": [
    {
      "id": "nominal-categories",
      "name": "Nominal Categories & Classification",
      "color": "teal",
      "fact": "Languages require speakers to track different properties of nouns and referents — encoding syntactic role, multi-valued quantity, grammatical noun classes, discourse identifiability, or physical shape whenever a noun is named or counted.",
      "terms": [
        "grammatical case",
        "grammatical gender",
        "grammatical number",
        "definiteness",
        "numeral classifier"
      ],
      "seeds": [
        "grammatical case",
        "grammatical gender"
      ],
      "termInfo": {
        "definiteness": {
          "text": "A grammatical category indicating whether a noun phrase refers to an identifiable referent in discourse — marked by English articles, Swedish noun suffixes (flicka-n 'the girl'), or Hungarian verbal agreement.",
          "links": [
            {
              "href": "wiki:Definiteness"
            }
          ]
        },
        "grammatical case": {
          "text": "Inflectional marking on nouns, pronouns, or adjectives indicating their syntactic or spatial role in a clause — from six core cases in Latin and Russian to 14+ in Finnish and stacked spatial-motion case chains in Tabasaran (cal-i-q-an-di).",
          "links": [
            {
              "href": "wiki:Grammatical case"
            }
          ]
        },
        "grammatical gender": {
          "text": "A noun-classification system whose classes trigger agreement on other words — motivated formally (Italian -o/-a), semantically (Tamil, Dyirbal's four classes), or across ten classes as in Chichewa, often with little tie to biological sex.",
          "links": [
            {
              "href": "wiki:Grammatical gender"
            }
          ]
        },
        "grammatical number": {
          "text": "Inflectional encoding of quantity — far broader than English singular/plural, ranging from unmarked systems like Pirahã to Bayso's general/singular/paucal/plural and Sursurunga's five-way singular/dual/trial/quadral/plural pronouns.",
          "links": [
            {
              "href": "wiki:Grammatical number"
            }
          ]
        },
        "numeral classifier": {
          "text": "A grammatical element sorting counted nouns by shape, animacy, or substance — mandatory between number and noun in Cantonese (two faai leaf) and fused into 26 distinct counting series in Nivkh.",
          "links": [
            {
              "href": "wiki:Classifier (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "Inflectional and classificatory categories associated primarily with nouns, pronouns, and noun phrases.",
        "links": [
          {
            "href": "wiki:Grammatical category"
          }
        ]
      }
    },
    {
      "id": "verbal-categories",
      "name": "Verbal Categories",
      "color": "blue",
      "fact": "Verbs encode far more than when an event happened: inflectional and auxiliary systems track whether an action is ongoing or complete, presented as fact or hypothesis, and how semantic roles align with clause positions.",
      "terms": [
        "grammatical aspect",
        "grammatical mood",
        "grammatical tense",
        "grammatical voice"
      ],
      "seeds": [
        "grammatical aspect",
        "grammatical mood"
      ],
      "termInfo": {
        "grammatical aspect": {
          "text": "A verbal category describing the internal temporal contour of an event — whether ongoing/habitual (imperfective) or bounded/completed (perfective), as systematically marked in Russian verbs and English progressive/perfect constructions.",
          "links": [
            {
              "href": "wiki:Grammatical aspect"
            }
          ]
        },
        "grammatical mood": {
          "text": "A verbal category signaling speaker stance or clause force — such as indicative for assertion, imperative for command, and the Romance subjunctive for doubt or hypothesis (French Je crains qu'il soit malade).",
          "links": [
            {
              "href": "wiki:Grammatical mood"
            }
          ]
        },
        "grammatical tense": {
          "text": "A verbal category locating an event in time relative to the moment of speech (past, present, future), distinguished by linguists from aspectual duration or completion.",
          "links": [
            {
              "href": "wiki:Grammatical tense"
            }
          ]
        },
        "grammatical voice": {
          "text": "A verbal category regulating how semantic roles such as agent and patient map onto grammatical subject and object — including active, passive (Latin -ur), and middle voice (Fox -o(ht)-).",
          "links": [
            {
              "href": "wiki:Voice (grammar)"
            }
          ]
        }
      },
      "info": {
        "text": "Grammatical categories expressed on verbs and verb phrases to locate events in time, contour, reality status, and participant perspective.",
        "links": [
          {
            "href": "wiki:Verb"
          }
        ]
      }
    },
    {
      "id": "clause-marking-strategies",
      "name": "Clause-Level Marking Strategies",
      "color": "amber",
      "fact": "Beyond storing features on individual words, grammars deploy clause-level mechanisms that fix the form a dependent must take, omit redundant pronouns, selectively flag prominent objects, or register multiple arguments on the verb.",
      "terms": [
        "government (rection)",
        "pro-drop",
        "differential object marking",
        "polypersonal agreement"
      ],
      "seeds": [
        "government (rection)",
        "pro-drop"
      ],
      "termInfo": {
        "differential object marking": {
          "text": "Marking only a subset of direct objects — typically those high in animacy or definiteness — as in Spanish, where animate direct objects require a (buscando a su hermano vs. buscando una solución).",
          "links": [
            {
              "href": "wiki:Differential object marking"
            }
          ]
        },
        "government (rection)": {
          "text": "A syntactic dependency in which one word requires a particular grammatical form on another — such as Latin in requiring the ablative for location (in urbe) but the accusative for direction (in urbem). Unlike agreement, the two words do not share a matching feature: the preposition itself has no case.",
          "links": [
            {
              "href": "wiki:Government (linguistics)"
            }
          ]
        },
        "polypersonal agreement": {
          "text": "Verbal inflection that agrees simultaneously with more than one argument — such as Hungarian verbs marking both subject and direct-object definiteness (olvas-nak vs. olvas-sák) or Chinook verbs encoding subject and objects together.",
          "links": [
            {
              "href": "wiki:Polypersonal agreement"
            }
          ]
        },
        "pro-drop": {
          "text": "The grammatical omission of overt subject pronouns, typically when verbal person-number endings already identify the subject, common across Romance languages (Spanish hablo español, Italian parlano italiano).",
          "links": [
            {
              "href": "wiki:Pro-drop language"
            }
          ]
        }
      },
      "info": {
        "text": "Clause-level morphosyntactic mechanisms that govern how nominal and verbal categories are assigned, triggered, or omitted across a sentence.",
        "links": [
          {
            "href": "wiki:Morphosyntactic alignment"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "grammatical-person",
      "term": "grammatical person",
      "clusters": [
        0,
        1
      ],
      "fact": "Grammatical person distinguishes speaker (first), addressee (second), and others (third) on pronouns and nominals, while simultaneously appearing as verb endings in inflectional paradigms — linking discourse participants directly to the verb's morphology.",
      "info": {
        "text": "The grammatical distinction among speaker (first person), addressee (second person), and other referents (third person), encoded across both pronouns and verb paradigms.",
        "links": [
          {
            "href": "wiki:Grammatical person"
          }
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "animacy",
      "term": "animacy",
      "clusters": [
        0,
        2
      ],
      "fact": "Animacy — how sentient or alive a referent is — shapes nominal gender and noun-class systems (as in Tamil, Dyirbal, and English pronouns) and directly triggers clause-level marking rules such as Spanish differential object marking (buscando a su hermano vs. buscando una solución).",
      "info": {
        "text": "A grammaticalized semantic scale ranking referents by sentience and life (such as human, animate, and inanimate), influencing noun classes, pronouns, and object marking.",
        "links": [
          {
            "href": "wiki:Animacy"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "grammatical gender",
        "differential object marking"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "head-marking",
      "term": "head-marking",
      "clusters": [
        1,
        2
      ],
      "fact": "Marking grammatical relations directly on the clause's verbal head rather than solely on noun dependents connects rich verbal inflection to strategies like pro-drop and polypersonal agreement, as seen in Spanish, Hungarian, and Chinook.",
      "info": {
        "text": "A morphosyntactic pattern in which grammatical relations between a head and its dependents are morphologically marked on the head itself — such as on a verb rather than on its noun arguments.",
        "links": [
          {
            "href": "wiki:Head-marking language"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "polypersonal agreement"
      ]
    }
  ],
  "lenses": [
    {
      "id": "time-and-contour",
      "prompt": "Which two verbal categories concern the timing or internal temporal unfolding of an event, rather than speaker stance or participant alignment?",
      "explanation": "Grammatical tense locates an event in time relative to speech, and grammatical aspect marks its internal temporal contour (ongoing, habitual, or completed). Grammatical mood expresses speaker stance or clause force (such as assertion, command, or hypothesis), while grammatical voice reorganizes how agents and patients map onto grammatical subject and object.",
      "targets": [
        "grammatical tense",
        "grammatical aspect"
      ]
    },
    {
      "id": "noun-classification-systems",
      "prompt": "Which two formal nominal systems sort nouns into inherent classes or mandatory counting groups rather than marking syntactic role, quantity, or discourse identifiability?",
      "explanation": "Grammatical gender (noun classes such as Italian -o/-a, Chichewa's ten classes, or Dyirbal's four classes) and numeral classifiers (such as Cantonese shape classifiers or Nivkh's 26 counting series) are formal nominal classification systems sorting nouns into groups. Animacy is an underlying semantic scale that motivates several rules, while case marks syntactic/spatial role, number marks quantity, and definiteness marks discourse identifiability.",
      "targets": [
        "grammatical gender",
        "numeral classifier"
      ]
    },
    {
      "id": "verb-carried-arguments",
      "prompt": "Which three terms describe clause-level marking strategies or patterns where participant information is carried directly on the verb rather than solely on noun dependents?",
      "explanation": "Pro-drop relies on verbal person-number endings to recover an omitted subject, polypersonal agreement registers multiple arguments (such as subject and object definiteness in Hungarian) on the verb, and head-marking is the overarching pattern of encoding clause relations on the verb itself. Government requires a particular form on a dependent (such as the case a Latin preposition demands of its noun), and differential object marking flags the direct object noun phrase rather than the verb.",
      "targets": [
        "pro-drop",
        "polypersonal agreement",
        "head-marking"
      ]
    },
    {
      "id": "preposition-case-government",
      "prompt": "Latin in takes one noun form for location (in urbe) and another for direction (in urbem). Which two terms name the marking that changes on the noun and the dependency by which the preposition requires it?",
      "explanation": "Grammatical case is the marking that changes on the noun (ablative urbe, accusative urbem), and government (rection) is the dependency by which the preposition requires that case. This is not agreement, because the preposition has no case of its own for the noun to match. Differential object marking depends on properties of the object itself, such as animacy, and grammatical gender is a fixed class of the noun that stays the same in both phrases.",
      "targets": [
        "grammatical case",
        "government (rection)"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "morphology-processes-and-typology",
        "reason": "See the affixes, internal changes, and language types that carry the categories on this board."
      },
      {
        "id": "syntax-valency-and-clauses",
        "reason": "Follow case, voice, and agreement into the clause, where verbs select their arguments and build larger sentences."
      },
      {
        "id": "morphemes-and-sentences",
        "reason": "Return to the basics of inflection, word order, and agreement inside phrases and sentences."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Each Language's Mandatory Checklist",
    "summary": "How languages divide mandatory grammatical information across nominal categories, verbal categories, and clause-level marking strategies such as government, pro-drop, and differential object marking.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Every language can express almost any thought, yet languages differ sharply in which details their grammar *forces* speakers to specify every time they open their mouths. English makes you choose between singular and plural on count nouns (*one lion*, *two lions*), while leaving the object's shape or the speaker's exact source of evidence optional. Other languages flip those obligations entirely.\r\n\r\n## What Grammar Marks on Nouns\r\n\r\nAmong nominal categories, **grammatical case** signals a noun's syntactic or spatial role directly on the word. English retains only pronoun remnants (*she* vs. *her*), whereas Latin and Russian distinguish six cases, Finnish over fourteen, and Tabasaran in the Caucasus stacks core ergative and spatial-motion suffixes onto a single noun (*cal-i-q-an-di*, 'from the direction of behind the wall'). **Grammatical number** is equally varied: Greville Corbett notes that Indo-European's two-way singular/plural split occupies only one corner of typological space. Pirahã lacks grammatical number altogether; Bayso in Ethiopia offers an unmarked general form alongside singular, paucal ('a few'), and plural; and Sursurunga pronouns distinguish five values — singular, dual, trial, quadral, and plural.\r\n\r\n**Grammatical gender** — often better called noun classification — sorts nouns into classes that trigger agreement on modifiers. Despite traditional labels, gender need not track biological sex: German *Mädchen* ('girl') is neuter, the word for 'sun' is masculine in Spanish (*sol*), feminine in German (*Sonne*), and neuter in Russian (*solntse*), and Dutch and Swedish merge masculine and feminine into a common gender opposed to neuter. Italian gender is largely formal (*-o* vs. *-a*), Chichewa maintains ten classes, and Dyirbal divides nouns into four semantically anchored classes whose second class famously unites women, fire, water, and dangerous things. **Numeral classifiers** perform a parallel sorting job whenever speakers count: Cantonese requires a classifier between number and noun (*two faai leaf* for flat objects, *five gau rock* for chunks), and Siberian Nivkh fuses classifiers into twenty-six distinct number series. Meanwhile, **definiteness** marks whether a referent is identifiable in discourse — via separate articles in English, noun suffixes in Swedish (*flicka-n*, 'the girl'), or verb agreement in Hungarian.\r\n\r\n## What Grammar Marks on Verbs\r\n\r\nSchool grammar often lumps every English verb combination under \"tense,\" but linguists separate four distinct verbal categories. **Grammatical tense** locates an event in time relative to the moment of speech (*write* vs. *wrote*). **Grammatical aspect** tracks an event's internal temporal contour — ongoing or habitual (imperfective) versus bounded and completed (perfective), a distinction marked more consistently than tense in Russian and expressed periphrastically in English progressive (*was writing*) and perfect (*has written*) forms. **Grammatical mood** signals speaker attitude or clause force: indicative for assertion, imperative for command, and the Romance subjunctive for doubt or hypothesis (French *Je crains qu'il soit malade*, 'I fear he may be ill'). **Grammatical voice** reorganizes how semantic roles such as agent and patient map onto subject and object — encompassing active, passive (Latin *-ur*), and middle voice (such as Fox *-o(ht)-* for actions done for oneself).\r\n\r\nBridging nouns and verbs is **grammatical person** (first, second, third), which identifies discourse participants on pronouns and is simultaneously echoed in verbal inflectional paradigms.\r\n\r\n## How Categories Distribute Across the Clause\r\n\r\nOnce categories exist, grammars differ in how they deploy them across a sentence. In agreement, words match: in Spanish *el libro pequeño* and *la casa pequeña*, the article and adjective take the gender and number of their noun. **Government (rection)** works differently, because one word requires a form on another without sharing it: Latin *in* governs the ablative for location (*in urbe*) and the accusative for direction (*in urbem*), though the preposition has no case of its own. **Animacy** shapes not only noun classes (Tamil, Dyirbal, English *he/she* vs. *it*) but also **differential object marking**, as in Spanish *está buscando una solución* versus *está buscando a su hermano*, where an animate direct object requires the marker *a*.\r\n\r\nFinally, **head-marking** languages place relational morphology directly on the verb rather than solely on noun dependents. When verbal person-number endings are rich enough to identify the subject on their own, **pro-drop** languages like Spanish (*hablo español*) and Italian (*parlano italiano*) omit overt subject pronouns. Taking head-marking further, **polypersonal agreement** encodes multiple arguments on the verb at once: Hungarian verbs shift suffixes according to whether their direct object is indefinite (*olvas-nak*, 'they are reading a book') or definite (*olvas-sák*, 'they are reading the book'), and Chinook packs both subject and objects into a single verbal prefix chain.\r\n\r\n::: {.note .insight}\r\nGrammatical categories are not decorative extras; they are each language's mandatory checklist. Where one language enforces tense and number, another enforces aspect, animacy, object definiteness, or twenty-six counting classes.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
        "reasoning": "high"
      },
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
      "puzzleId": "morphology-grammatical-categories",
      "puzzleRevision": "fnv1a32:d2917f81",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:grammatical case": {
          "x": 283.98,
          "y": 483.26,
          "pinned": false
        },
        "term:grammatical gender": {
          "x": 435.45,
          "y": 516.55,
          "pinned": false
        },
        "term:grammatical number": {
          "x": 129.32,
          "y": 471.71,
          "pinned": false
        },
        "term:definiteness": {
          "x": 203.69,
          "y": 593.26,
          "pinned": false
        },
        "term:numeral classifier": {
          "x": 223.33,
          "y": 340.51,
          "pinned": false
        },
        "term:grammatical aspect": {
          "x": 516.59,
          "y": 273.28,
          "pinned": false
        },
        "term:grammatical mood": {
          "x": 375.45,
          "y": 208.99,
          "pinned": false
        },
        "term:grammatical tense": {
          "x": 495.9,
          "y": 116.38,
          "pinned": false
        },
        "term:grammatical voice": {
          "x": 639.87,
          "y": 174.06,
          "pinned": false
        },
        "term:government (rection)": {
          "x": 875,
          "y": 492.97,
          "pinned": false
        },
        "term:pro-drop": {
          "x": 787.37,
          "y": 597,
          "pinned": false
        },
        "term:differential object marking": {
          "x": 679.28,
          "y": 481.63,
          "pinned": false
        },
        "term:polypersonal agreement": {
          "x": 808.08,
          "y": 325.57,
          "pinned": false
        },
        "term:grammatical person": {
          "x": 383.03,
          "y": 363.91,
          "pinned": false
        },
        "term:animacy": {
          "x": 531.67,
          "y": 434.03,
          "pinned": false
        },
        "term:head-marking": {
          "x": 653.51,
          "y": 312.74,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2927.56,
        "score": 2927.558113084008
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T12:16:49.153Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "morphology-grammatical-categories",
      "puzzleRevision": "fnv1a32:d2917f81",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 703.85,
          "y": 256.48,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 441.05,
          "pinned": false
        },
        "cluster:2": {
          "x": 256.15,
          "y": 256.48,
          "pinned": false
        }
      },
      "bridges": {
        "term:grammatical person": {
          "x": 688.09,
          "y": 444.93,
          "pinned": false
        },
        "term:animacy": {
          "x": 454.13,
          "y": 245.76,
          "pinned": false
        },
        "term:head-marking": {
          "x": 493.72,
          "y": 296.72,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "grammatical case",
          "grammatical gender",
          "grammatical number",
          "definiteness",
          "numeral classifier"
        ],
        "cluster:1": [
          "grammatical aspect",
          "grammatical mood",
          "grammatical tense",
          "grammatical voice"
        ],
        "cluster:2": [
          "government (rection)",
          "pro-drop",
          "differential object marking",
          "polypersonal agreement"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "grammatical case",
          "numeral classifier",
          "grammatical number",
          "grammatical gender",
          "definiteness"
        ],
        "cluster:1": [
          "grammatical voice",
          "grammatical aspect",
          "grammatical tense",
          "grammatical mood"
        ],
        "cluster:2": [
          "government (rection)",
          "differential object marking",
          "polypersonal agreement",
          "pro-drop"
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
        "totalLength": 608.0453557616952
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T12:16:49.173Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "morphology-grammatical-categories",
      "puzzleRevision": "fnv1a32:d2917f81",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:grammatical case": {
          "x": 305.28,
          "y": 598
        },
        "term:grammatical gender": {
          "x": 424.82,
          "y": 293.33
        },
        "term:grammatical number": {
          "x": 146.23,
          "y": 598
        },
        "term:definiteness": {
          "x": 57.8,
          "y": 484.99
        },
        "term:numeral classifier": {
          "x": 76.7,
          "y": 248.11
        },
        "term:grammatical aspect": {
          "x": 256.04,
          "y": 25.21
        },
        "term:grammatical mood": {
          "x": 414.95,
          "y": 22
        },
        "term:grammatical tense": {
          "x": 588.22,
          "y": 22
        },
        "term:grammatical voice": {
          "x": 746.45,
          "y": 32.28
        },
        "term:government (rection)": {
          "x": 877,
          "y": 515.28
        },
        "term:pro-drop": {
          "x": 755.43,
          "y": 583.19
        },
        "term:differential object marking": {
          "x": 479.69,
          "y": 531.33
        },
        "term:polypersonal agreement": {
          "x": 711.85,
          "y": 204.28
        },
        "term:grammatical person": {
          "x": 300.61,
          "y": 184.53
        },
        "term:animacy": {
          "x": 521.88,
          "y": 377.95
        },
        "term:head-marking": {
          "x": 569.97,
          "y": 276.45
        },
        "cluster:0": {
          "x": 234.77,
          "y": 399.26
        },
        "cluster:1": {
          "x": 500.45,
          "y": 151.43
        },
        "cluster:2": {
          "x": 687.88,
          "y": 422.17
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-20T12:16:49.192Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-20T12:16:49.126Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
