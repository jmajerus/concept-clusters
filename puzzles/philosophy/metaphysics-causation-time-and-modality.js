// Generated from content/puzzles/metaphysics-causation-time-and-modality.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "metaphysics-causation-time-and-modality",
  "title": "How the World Holds Together — Causation, Time, and Possibility",
  "category": "philosophy",
  "subcategories": {
    "philosophy": "metaphysics"
  },
  "info": {
    "citations": [
      {
        "title": "Cause and Explanation in Ancient Philosophy",
        "author": "Ross, Alberto (ed.)",
        "publisher": "Taylor & Francis",
        "year": "2024",
        "pages": "Chapter 5 ('Cause and Explanation in Aristotle') and Chapter 10 ('Theories of Causation in Early Stoicism')"
      },
      {
        "title": "Philosophy of Science",
        "author": "Schurz, Gerhard",
        "publisher": "Taylor & Francis",
        "year": "2026",
        "pages": "Sections 3.6, 3.10, 6.5, and 6.6 ('Lawlikeness' and 'Causality')"
      },
      {
        "title": "Zen Time",
        "author": "Steineck, Raji C.",
        "publisher": "SUNY Press",
        "year": "2025",
        "pages": "Chapter 1 ('From uji to Philosophy and Back')"
      },
      {
        "title": "Causality",
        "url": "https://en.wikipedia.org/wiki/Causality"
      },
      {
        "title": "Philosophy of space and time",
        "url": "https://en.wikipedia.org/wiki/Philosophy_of_space_and_time"
      },
      {
        "title": "Free will",
        "url": "https://en.wikipedia.org/wiki/Free_will"
      },
      {
        "title": "Modal logic",
        "url": "https://en.wikipedia.org/wiki/Modal_logic"
      }
    ]
  },
  "clusters": [
    {
      "id": "theories-of-causation",
      "name": "Theories of Causation",
      "color": "teal",
      "fact": "Accounts of causation range from Aristotle's four explanatory principles and inherent causal powers to empiricist regularities, counterfactual dependence, physical mark transmission, and surgical intervention.",
      "terms": [
        "Aristotle's four causes",
        "Humean regularity",
        "counterfactual causation",
        "causal process theory",
        "interventionism",
        "causal powers"
      ],
      "seeds": [
        "Aristotle's four causes",
        "Humean regularity"
      ],
      "termInfo": {
        "Aristotle's four causes": {
          "text": "Aristotle's four explanatory principles (aitiai) answering 'why?' — material (what it is made of), formal (its structure), efficient (what initiates change), and final (its end or purpose).",
          "links": [
            {
              "href": "wiki:Four causes"
            }
          ]
        },
        "Humean regularity": {
          "text": "The empiricist view, inspired by David Hume, that causation consists in constant conjunction and regular succession of event-types without any hidden necessary connection.",
          "links": [
            {
              "href": "wiki:Regularity theory"
            }
          ]
        },
        "causal powers": {
          "text": "The realist view that objects possess intrinsic dispositional capacities — such as fragility or electric charge — whose manifestation directly produces causal effects.",
          "links": [
            {
              "href": "wiki:Disposition"
            }
          ]
        },
        "causal process theory": "Wesley Salmon's physical account distinguishing genuine causal processes (which transmit marks or conserved quantities through spacetime) from mere pseudo-processes like a moving shadow.",
        "counterfactual causation": {
          "text": "David Lewis's analysis defining singular causation by difference-making: event A caused B when B would not have occurred in the nearest possible worlds where A failed to occur.",
          "links": [
            {
              "href": "wiki:Counterfactual conditional"
            }
          ]
        },
        "interventionism": {
          "text": "James Woodward's non-reductive account treating X as a cause of Y when an idealized surgical intervention on X would systematically alter the probability or value of Y.",
          "links": [
            {
              "href": "wiki:Causal inference"
            }
          ]
        }
      },
      "info": {
        "text": "Rival metaphysical analyses of what makes one event or factor genuinely produce another rather than merely precede it.",
        "links": [
          {
            "href": "wiki:Causality"
          }
        ]
      }
    },
    {
      "id": "metaphysics-of-time",
      "name": "The Metaphysics of Time",
      "color": "blue",
      "fact": "Theories of time ask whether past, present, and future mark an objective moving boundary of existence or merely perspectives on a tenseless four-dimensional block where every moment is equally real.",
      "terms": [
        "presentism",
        "eternalism",
        "A-series and B-series",
        "growing block theory"
      ],
      "seeds": [
        "presentism",
        "eternalism"
      ],
      "termInfo": {
        "A-series and B-series": {
          "text": "J. M. E. McTaggart's distinction between tensed temporal positions (past, present, future) and tenseless relational orderings (earlier than, simultaneous with, later than).",
          "links": [
            {
              "href": "wiki:The Unreality of Time"
            }
          ]
        },
        "eternalism": {
          "text": "The block-universe ontology holding that past, present, and future events all exist equally, so 'now' is a perspective indexical much like 'here'.",
          "links": [
            {
              "href": "wiki:Eternalism (philosophy of time)"
            }
          ]
        },
        "growing block theory": {
          "text": "The temporal ontology holding that both the fixed past and the advancing present exist, while the future does not yet exist until it comes into being.",
          "links": [
            {
              "href": "wiki:Growing block universe"
            }
          ]
        },
        "presentism": {
          "text": "The temporal ontology holding that only presently existing objects and events are real; past events no longer exist and future events do not yet exist.",
          "links": [
            {
              "href": "wiki:Philosophical presentism"
            }
          ]
        }
      },
      "info": {
        "text": "Ontological debates over whether time objectively passes and which temporal regions — past, present, or future — truly exist.",
        "links": [
          {
            "href": "wiki:Philosophy of space and time"
          }
        ]
      }
    },
    {
      "id": "modality-and-necessity",
      "name": "Modality and Necessity",
      "color": "amber",
      "fact": "Modal metaphysics analyzes what makes a claim necessary, contingent, or possible — debating whether other possible worlds are concrete realities or abstract constructs, and separating natural law from absolute necessity.",
      "terms": [
        "possible worlds",
        "modal realism",
        "actualism",
        "nomological necessity",
        "de re and de dicto"
      ],
      "seeds": [
        "possible worlds",
        "modal realism"
      ],
      "termInfo": {
        "actualism": {
          "text": "The view that only the actual world concretely exists, so talk of other 'possible worlds' refers to abstract entities such as maximal consistent sets of propositions or unrealized states of affairs.",
          "links": [
            {
              "href": "wiki:Actualism"
            }
          ]
        },
        "de re and de dicto": {
          "text": "The modal scope distinction between necessity attaching to a proposition as a whole (de dicto) and necessity belonging to an individual thing's own essential property (de re).",
          "links": [
            {
              "href": "wiki:De dicto and de re"
            }
          ]
        },
        "modal realism": {
          "text": "David Lewis's thesis that every logically possible world is a concrete physical universe just as real as our own, merely spatiotemporally isolated from it.",
          "links": [
            {
              "href": "wiki:Modal realism"
            }
          ]
        },
        "nomological necessity": "Necessity relative to the laws of nature — holding in every physically lawful world, yet narrower than metaphysical or logical necessity because nature's laws could have been different.",
        "possible worlds": {
          "text": "Complete, coherent ways the entire cosmos might have been, used in modal logic and metaphysics to give truth conditions for necessity, possibility, and counterfactuals.",
          "links": [
            {
              "href": "wiki:Possible world"
            }
          ]
        }
      },
      "info": {
        "text": "The metaphysics of possibility, necessity, and contingency, and what grounds truths about how reality could have been otherwise.",
        "links": [
          {
            "href": "wiki:Modal logic"
          }
        ]
      }
    },
    {
      "id": "free-will-and-agency",
      "name": "Free Will and Agency",
      "color": "magenta",
      "fact": "Positions on free will divide over whether moral agency can coexist with a causally fixed world, whether genuine choice requires indeterministic alternatives, or whether neither determinism nor randomness supports ultimate responsibility.",
      "terms": [
        "compatibilism",
        "metaphysical libertarianism",
        "hard incompatibilism"
      ],
      "seeds": [
        "compatibilism",
        "metaphysical libertarianism"
      ],
      "termInfo": {
        "compatibilism": {
          "text": "The view — traced from early Stoics like Chrysippus through Hume to contemporary philosophy — that free will is compatible with causal determinism when actions flow from an agent's own uncoerced motives and reasons.",
          "links": [
            {
              "href": "wiki:Compatibilism"
            }
          ]
        },
        "hard incompatibilism": {
          "text": "The view that genuine free will and basic desert moral responsibility are impossible whether the universe is deterministic or indeterministic.",
          "links": [
            {
              "href": "wiki:Incompatibilism"
            }
          ]
        },
        "metaphysical libertarianism": {
          "text": "The incompatibilist view that humans genuinely possess free will, which therefore requires causal indeterminism or irreducible agent causation at the moment of choice.",
          "links": [
            {
              "href": "wiki:Libertarianism (metaphysics)"
            }
          ]
        }
      },
      "info": {
        "text": "Metaphysical stances on whether human agents possess free will and moral responsibility in relation to determinism and indeterminism.",
        "links": [
          {
            "href": "wiki:Free will"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "laws-of-nature",
      "term": "laws of nature",
      "clusters": [
        0,
        2
      ],
      "fact": "Laws of nature sit between causation and modality: Humean regularity accounts treat laws as concise summaries of observed patterns, whereas necessitarians treat laws as governing relations that separate genuine nomological necessity from accidental generalizations.",
      "info": {
        "text": "The general principles that govern or summarize regular physical behavior, distinguishing what must happen physically from mere coincidence.",
        "links": [
          {
            "href": "wiki:Scientific law"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "Humean regularity",
        "nomological necessity"
      ]
    },
    {
      "id": "arrow-of-time",
      "term": "arrow of time",
      "clusters": [
        0,
        1
      ],
      "fact": "The arrow of time links causal asymmetry (causes precede effects) to temporal ontology — asking whether time's past-to-future direction reflects an intrinsic flow of becoming or thermodynamic entropy gradients within a tenseless universe.",
      "info": {
        "text": "The asymmetric directionality of time from past to future, linked to both thermodynamic entropy and the priority of cause over effect.",
        "links": [
          {
            "href": "wiki:Arrow of time"
          }
        ]
      },
      "relationKind": "cross-cutting"
    },
    {
      "id": "causal-determinism",
      "term": "causal determinism",
      "clusters": [
        0,
        3
      ],
      "fact": "Causal determinism — the thesis that prior world-states and natural laws uniquely fix every future event — turns the structure of physical causation into the central challenge for free will and moral responsibility.",
      "info": {
        "text": "The doctrine that every event, including human decisions, is necessitated by antecedent conditions together with the laws of nature.",
        "links": [
          {
            "href": "wiki:Determinism"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "open-future",
      "term": "open future",
      "clusters": [
        1,
        3
      ],
      "fact": "Whether the future is ontologically open — affirmed by presentism and the growing block theory yet challenged by eternalism's fixed block universe — directly shapes whether agents face genuinely unsettled alternatives.",
      "info": "The metaphysical thesis that future outcomes are not yet ontologically settled, leaving genuine branching possibilities ahead of the present.",
      "relationKind": "foundation",
      "idealTerms": [
        "growing block theory",
        "metaphysical libertarianism"
      ]
    }
  ],
  "lenses": [
    {
      "id": "reductive-empiricist-causation",
      "prompt": "Which two theories of causation analyze causal links without appealing to intrinsic Aristotelian powers, physical mark transmission, or non-reductive interventions — reducing causation either to constant regularities or to difference-making across nearest worlds?",
      "explanation": "Both Humean regularity theory and Lewis's counterfactual causation aim to analyze causal relations without positing irreducible causal powers — reducing causation either to regular succession of event-types or to difference-making across nearest possible worlds. Causal powers explicitly posit intrinsic dispositions, Aristotle's four causes form a broader fourfold explanatory typology, causal process theory appeals to physical mark/energy transmission, and Woodward's interventionism is explicitly non-reductive because intervention itself is a causal notion.",
      "label": "Regularity and Counterfactual Accounts",
      "targets": [
        "Humean regularity",
        "counterfactual causation"
      ]
    },
    {
      "id": "unsettled-future-ontologies",
      "prompt": "Which two temporal ontologies deny that future events already exist alongside the present — holding either that only the present is real or that reality accumulates as the present advances?",
      "explanation": "Presentism holds that only the present exists, and growing block theory holds that past and present exist while the future does not yet exist — so both deny that future events are already real. Eternalism treats past, present, and future as equally real; A-series and B-series is McTaggart's distinction between tensed and tenseless orderings rather than an existential ontology; and open future names the resulting thesis of an unsettled future rather than one of the two rival temporal ontologies.",
      "label": "Ontologies Without a Real Future",
      "targets": [
        "presentism",
        "growing block theory"
      ]
    },
    {
      "id": "incompatibilist-stances",
      "prompt": "Which two positions on free will agree that genuine free will cannot coexist with causal determinism — even though one affirms human freedom and the other denies it?",
      "explanation": "Metaphysical libertarianism and hard incompatibilism both accept incompatibilism — the thesis that free will cannot coexist with causal determinism — while parting company over whether humans actually possess free will (libertarians affirm it via indeterminism; hard incompatibilists deny it under both determinism and randomness). Compatibilism rejects incompatibilism, and causal determinism names the physical thesis itself rather than a stance on freedom.",
      "label": "Incompatibilist Stances on Freedom",
      "targets": [
        "metaphysical libertarianism",
        "hard incompatibilism"
      ]
    },
    {
      "id": "possible-worlds-apparatus",
      "prompt": "Which four concepts explicitly introduce, contest the ontological status of, or apply possible worlds — spanning modal apparatus, concrete-versus-abstract accounts of worlds, and Lewis's nearest-world semantics for singular causation?",
      "explanation": "Possible worlds provide the semantic apparatus of modal metaphysics; modal realism and actualism are the two rival ontological accounts of whether those worlds are concrete universes or abstract representations; and counterfactual causation uses similarity orderings over nearest possible worlds (David Lewis) to define singular causation. Nomological necessity and de re and de dicto are modal distinctions rather than ontological stances on possible worlds or nearest-world causal semantics.",
      "label": "Possible-Worlds Semantics and Ontology",
      "targets": [
        "possible worlds",
        "modal realism",
        "actualism",
        "counterfactual causation"
      ]
    },
    {
      "id": "causal-bridges-to-time-and-agency",
      "prompt": "Which two concepts connect physical causation directly to neighboring metaphysical debates — one asserting that prior states and laws fix every future event, the other linking causal priority to the past-to-future direction of time?",
      "explanation": "Causal determinism carries physical causation directly into the free-will debate by asking whether prior states and laws fix every future action, while the arrow of time links causal priority (causes before effects) to the past-to-future direction of time. Laws of nature separate nomological necessity from accidental regularities rather than tying causation to agency or temporal direction, and open future concerns whether future truths are unsettled rather than causal fixation or temporal asymmetry.",
      "label": "Causal Constraints on Time and Agency",
      "targets": [
        "causal determinism",
        "arrow of time"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "metaphysics-being-universals-and-identity",
        "reason": "Steps back to the entities themselves — asking what concrete substances, shared properties, and persisting objects are before examining how they interact."
      },
      {
        "id": "metaphysics-mind-and-world",
        "reason": "Applies causal closure, mental causation, and ontological dependence to the mind-body problem and consciousness."
      },
      {
        "id": "induction-and-abduction",
        "reason": "Examines how we infer causal hypotheses and lawlike generalizations from finite empirical evidence."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Causation, time, possibility, and the problem of agency",
    "summary": "Examine how causation, temporal ontology, modal possibility, and free will interlock across four core debates in metaphysics.",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "It is one thing to catalogue what objects exist; it is another to explain how events bind together across time and how reality could have unfolded otherwise. Metaphysics links four tightly connected questions here: what makes one event *cause* another, what kind of existence past and future moments have, what grounds *possibility* and *necessity*, and whether human agency survives if prior causes fix what comes next.\r\n\r\n## Theories of Causation\r\n\r\nAncient philosophy treated causation broadly as explanation. As Alberto Ross outlines in *Cause and Explanation in Ancient Philosophy*, **Aristotle's four causes** (*aitiai*) answer four distinct \"why?\" questions: the material out of which something is made, the formal structure that organizes it, the efficient agent that initiates change, and the final end toward which it aims. Modern science narrowed \"cause\" largely to efficient production, prompting David Hume's empiricist challenge: we observe one event regularly following another, never a visible thread of necessary connection. **Humean regularity** theories therefore analyze causation as lawlike regular succession.\r\n\r\nLater philosophers found pure regularities too thin to distinguish real causes from joint effects of a common cause, inspiring four major alternatives surveyed in Gerhard Schurz's *Philosophy of Science*:\r\n- **Counterfactual causation** (David Lewis) defines singular causation by difference-making: event *A* caused *B* if *B* would not have occurred in the nearest possible worlds where *A* did not occur.\r\n- **Causal process theory** (Wesley Salmon) grounds causation in physical processes that transmit marks or conserved quantities through spacetime, separating real signals from mere moving shadows.\r\n- **Interventionism** (James Woodward) abandons reductive empiricism altogether, defining *X* as a cause of *Y* whenever a surgical intervention on *X* would change *Y*.\r\n- **Causal powers** return closer to Aristotle, arguing that objects possess intrinsic dispositional capacities — such as fragility or electric charge — whose exercise produces effects directly.\r\n\r\n::: {.sidebar .example}\r\n**Laws vs. Accidents:** In *Philosophy of Science*, Gerhard Schurz contrasts *\"All bodies attract each other\"* with *\"All apples in this basket are red.\"* Both are true universal statements, yet only the first carries **nomological necessity** and supports counterfactuals (*if a green apple were placed in this basket, it would not turn red*). Distinguishing genuine **laws of nature** from local accidents is where causation meets modality.\r\n:::\r\n\r\n## Time, Modality, and Necessity\r\n\r\nTime enters causal metaphysics immediately through the **arrow of time** — the asymmetry by which causes precede effects and closed physical systems move toward higher entropy. Yet philosophers disagree sharply over what time *is*. Following J. M. E. McTaggart's distinction between the **A-series and B-series**, tensed descriptions (*past, present, future*) shift continually while tenseless orderings (*earlier than, later than*) stay fixed. Three temporal ontologies divide the terrain: **presentism** holds that only the present exists; **eternalism** views past, present, and future as equally real regions of a four-dimensional block universe; and **growing block theory** keeps the past and advancing present real while leaving the future nonexistent until it arrives. (Comparative work such as Raji C. Steineck's *Zen Time* reminds us that process-based traditions also challenge static chronometric models of time.)\r\n\r\nModal metaphysics asks what makes claims about what *must* or *might* happen true. Philosophers model necessity and possibility via **possible worlds** — complete, coherent ways reality could have been. **Modal realism** (David Lewis) takes those worlds literally as concrete universes causally isolated from ours, whereas **actualism** insists only our actual world concretely exists and treats other possible worlds as abstract representations. Within modal statements, **de re and de dicto** separate necessity belonging to a proposition as a whole from necessity attaching to an individual thing's own essence, while **nomological necessity** marks what follows from natural laws rather than absolute logical necessity.\r\n\r\n## Determinism and Human Agency\r\n\r\nWhen natural laws and prior states are combined into **causal determinism** — the thesis that the complete past plus the laws of nature uniquely fix one future — causation collides directly with agency. **Compatibilism** (with roots reaching back to early Stoics like Chrysippus) replies that freedom consists in acting from one's own uncoerced reasons and character, which determinism need not destroy. **Metaphysical libertarianism** disagrees, insisting that genuine freedom demands an **open future** and indeterministic alternatives at the point of decision. **Hard incompatibilism** agrees that determinism excludes free will, yet argues that sheer randomness cannot rescue ultimate moral responsibility either.\r\n\r\n::: {.note .insight}\r\nYour theory of causation quietly reshapes your view of laws, time, and freedom: treat laws as mere summaries of events and determinism looks less like an iron force; treat the cosmos as an eternal block and an ontologically open future becomes far harder to defend.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity (Gemini 4 Neon)",
        "kind": "generative",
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
      "puzzleId": "metaphysics-causation-time-and-modality",
      "puzzleRevision": "fnv1a32:5c0bfb2c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Aristotle's four causes": {
          "x": 313.46,
          "y": 332.69,
          "pinned": false
        },
        "term:Humean regularity": {
          "x": 483.48,
          "y": 295.72,
          "pinned": false
        },
        "term:counterfactual causation": {
          "x": 278.21,
          "y": 525.54,
          "pinned": false
        },
        "term:causal process theory": {
          "x": 458.12,
          "y": 585.82,
          "pinned": false
        },
        "term:interventionism": {
          "x": 124.5,
          "y": 450.97,
          "pinned": false
        },
        "term:causal powers": {
          "x": 440.91,
          "y": 431.68,
          "pinned": false
        },
        "term:presentism": {
          "x": 533.39,
          "y": 172.37,
          "pinned": false
        },
        "term:eternalism": {
          "x": 614.28,
          "y": 248.36,
          "pinned": false
        },
        "term:A-series and B-series": {
          "x": 665.78,
          "y": 111.68,
          "pinned": false
        },
        "term:growing block theory": {
          "x": 507.43,
          "y": 32.26,
          "pinned": false
        },
        "term:possible worlds": {
          "x": 703.81,
          "y": 364.88,
          "pinned": false
        },
        "term:modal realism": {
          "x": 814.69,
          "y": 443.99,
          "pinned": false
        },
        "term:actualism": {
          "x": 721.97,
          "y": 242.63,
          "pinned": false
        },
        "term:nomological necessity": {
          "x": 682.35,
          "y": 524.85,
          "pinned": false
        },
        "term:de re and de dicto": {
          "x": 841.6,
          "y": 300.85,
          "pinned": false
        },
        "term:compatibilism": {
          "x": 66.48,
          "y": 173.69,
          "pinned": false
        },
        "term:metaphysical libertarianism": {
          "x": 241.91,
          "y": 140.07,
          "pinned": false
        },
        "term:hard incompatibilism": {
          "x": 85,
          "y": 23,
          "pinned": false
        },
        "term:laws of nature": {
          "x": 572.34,
          "y": 411.1,
          "pinned": false
        },
        "term:arrow of time": {
          "x": 412.97,
          "y": 171.89,
          "pinned": false
        },
        "term:causal determinism": {
          "x": 139.41,
          "y": 299.76,
          "pinned": false
        },
        "term:open future": {
          "x": 362.07,
          "y": 23.08,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4197.94,
        "score": 4197.942412043735
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-25T12:18:19.989Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-causation-time-and-modality",
      "puzzleRevision": "fnv1a32:5c0bfb2c",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 620.54,
          "y": 166.04,
          "pinned": false
        },
        "cluster:1": {
          "x": 819.29,
          "y": 380.94,
          "pinned": false
        },
        "cluster:2": {
          "x": 140.71,
          "y": 255.06,
          "pinned": false
        },
        "cluster:3": {
          "x": 339.46,
          "y": 469.96,
          "pinned": false
        }
      },
      "bridges": {
        "term:laws of nature": {
          "x": 354.76,
          "y": 221.27,
          "pinned": false
        },
        "term:arrow of time": {
          "x": 646.37,
          "y": 347.03,
          "pinned": false
        },
        "term:causal determinism": {
          "x": 454.13,
          "y": 328.72,
          "pinned": false
        },
        "term:open future": {
          "x": 553.51,
          "y": 436.16,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Aristotle's four causes",
          "Humean regularity",
          "counterfactual causation",
          "causal process theory",
          "interventionism",
          "causal powers"
        ],
        "cluster:1": [
          "presentism",
          "eternalism",
          "A-series and B-series",
          "growing block theory"
        ],
        "cluster:2": [
          "possible worlds",
          "modal realism",
          "actualism",
          "nomological necessity",
          "de re and de dicto"
        ],
        "cluster:3": [
          "compatibilism",
          "metaphysical libertarianism",
          "hard incompatibilism"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "interventionism",
          "Aristotle's four causes",
          "counterfactual causation",
          "Humean regularity",
          "causal process theory",
          "causal powers"
        ],
        "cluster:1": [
          "eternalism",
          "A-series and B-series",
          "growing block theory",
          "presentism"
        ],
        "cluster:2": [
          "actualism",
          "possible worlds",
          "nomological necessity",
          "de re and de dicto",
          "modal realism"
        ],
        "cluster:3": [
          "compatibilism",
          "metaphysical libertarianism",
          "hard incompatibilism"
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
        "totalLength": 893.8512137754356
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-25T12:18:20.021Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-causation-time-and-modality",
      "puzzleRevision": "fnv1a32:5c0bfb2c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Aristotle's four causes": {
          "x": 198.09,
          "y": 187.22
        },
        "term:Humean regularity": {
          "x": 554.76,
          "y": 145.15
        },
        "term:counterfactual causation": {
          "x": 95.6,
          "y": 22
        },
        "term:causal process theory": {
          "x": 285.38,
          "y": 22
        },
        "term:interventionism": {
          "x": 452.29,
          "y": 22
        },
        "term:causal powers": {
          "x": 590.93,
          "y": 22
        },
        "term:presentism": {
          "x": 115.59,
          "y": 598
        },
        "term:eternalism": {
          "x": 51.53,
          "y": 483.07
        },
        "term:A-series and B-series": {
          "x": 86.15,
          "y": 335.67
        },
        "term:growing block theory": {
          "x": 347.93,
          "y": 598
        },
        "term:possible worlds": {
          "x": 813.42,
          "y": 22
        },
        "term:modal realism": {
          "x": 899.05,
          "y": 125.76
        },
        "term:actualism": {
          "x": 911.65,
          "y": 243.92
        },
        "term:nomological necessity": {
          "x": 602.91,
          "y": 307.4
        },
        "term:de re and de dicto": {
          "x": 883.3,
          "y": 375.52
        },
        "term:compatibilism": {
          "x": 851.05,
          "y": 571.47
        },
        "term:metaphysical libertarianism": {
          "x": 528.77,
          "y": 503.47
        },
        "term:hard incompatibilism": {
          "x": 699.13,
          "y": 598
        },
        "term:laws of nature": {
          "x": 693.53,
          "y": 95.41
        },
        "term:arrow of time": {
          "x": 282.72,
          "y": 329.64
        },
        "term:causal determinism": {
          "x": 433.77,
          "y": 335.41
        },
        "term:open future": {
          "x": 364.64,
          "y": 457.65
        },
        "cluster:0": {
          "x": 385.44,
          "y": 168.82
        },
        "cluster:1": {
          "x": 206.72,
          "y": 477.02
        },
        "cluster:2": {
          "x": 776.58,
          "y": 238.44
        },
        "cluster:3": {
          "x": 729.59,
          "y": 434.15
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-25T12:18:20.051Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-25T12:18:19.952Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
