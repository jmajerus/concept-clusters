// Generated from content/puzzles/metaphysics-being-universals-and-identity.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "metaphysics-being-universals-and-identity",
  "title": "What Exists and What Persists — Substance, Universals, and Identity",
  "category": "philosophy",
  "subcategories": {
    "philosophy": "metaphysics"
  },
  "info": {
    "citations": [
      {
        "title": "The Problems of Philosophy",
        "author": "Russell, Bertrand",
        "year": "1912",
        "pages": "Chapter IX, 'The World of Universals'"
      },
      {
        "title": "An Essay Concerning Human Understanding",
        "author": "Locke, John",
        "year": "1690",
        "pages": "Book II, Chapter XXVII ('Of Identity and Diversity') and Book III, Chapter VI"
      },
      {
        "title": "The Metaphysics of Experience: A Companion to Whitehead's Process and Reality",
        "author": "Kraus, Elizabeth M.",
        "publisher": "Fordham University Press",
        "year": "1998",
        "pages": "Chapter 1, 'Process Philosophy and Its Problems'"
      },
      {
        "title": "Metaphysics",
        "author": "Aristotle",
        "pages": "Books VII–VIII (Zeta–Eta)"
      },
      {
        "title": "Substance theory",
        "url": "https://en.wikipedia.org/wiki/Substance_theory"
      },
      {
        "title": "Problem of universals",
        "url": "https://en.wikipedia.org/wiki/Problem_of_universals"
      },
      {
        "title": "Identity (philosophy)",
        "url": "https://en.wikipedia.org/wiki/Identity_(philosophy)"
      }
    ]
  },
  "clusters": [
    {
      "id": "substance-bundles-process",
      "name": "Substance, Bundles, and Process",
      "color": "teal",
      "fact": "Theories of concrete objects disagree over whether an individual thing is matter organized by form, a bare bearer beneath its traits, a bundle of qualities with no hidden core, or an unfolding process.",
      "terms": [
        "hylomorphism",
        "bundle theory",
        "substratum",
        "process ontology",
        "essence and accident"
      ],
      "seeds": [
        "hylomorphism",
        "bundle theory"
      ],
      "termInfo": {
        "bundle theory": {
          "text": "The empiricist view, associated with David Hume, that an object has no hidden underlying core — it is simply a co-occurring bundle of its properties.",
          "links": [
            {
              "href": "wiki:Bundle theory"
            }
          ]
        },
        "essence and accident": {
          "text": "The Aristotelian and Lockean distinction between properties a thing must keep to remain what it is (essential) and traits it can gain or lose while remaining the same entity (accidental).",
          "links": [
            {
              "href": "wiki:Essence"
            }
          ]
        },
        "hylomorphism": {
          "text": "Aristotle's doctrine that every concrete physical substance is a compound of matter (hyle) organized by a unifying form (morphe).",
          "links": [
            {
              "href": "wiki:Hylomorphism"
            }
          ]
        },
        "process ontology": {
          "text": "The metaphysical framework, championed by Alfred North Whitehead, that treats dynamic events and unfolding processes — rather than static independent substances — as the fundamental constituents of reality.",
          "links": [
            {
              "href": "wiki:Process philosophy"
            }
          ]
        },
        "substratum": "A bare underlying bearer — John Locke's 'something I know not what' — postulated to support an object's properties and individuate it from qualitatively identical things."
      },
      "info": {
        "text": "Competing accounts of what makes an ordinary concrete object — a tree, a statue, or a person — an individual thing.",
        "links": [
          {
            "href": "wiki:Substance theory"
          }
        ]
      }
    },
    {
      "id": "problem-of-universals",
      "name": "The Problem of Universals",
      "color": "blue",
      "fact": "When two objects share a trait such as whiteness or triangularity, ontologies split between timeless transcendent Forms, universals existing only within their instances, particularized tropes, and names applied to particulars alone.",
      "terms": [
        "Platonic realism",
        "nominalism",
        "immanent realism",
        "trope theory"
      ],
      "seeds": [
        "Platonic realism",
        "nominalism"
      ],
      "termInfo": {
        "Platonic realism": {
          "text": "The ante rem realist view that universals (Plato's Forms) subsist independently outside space and time, even apart from any physical particulars that partake of them.",
          "links": [
            {
              "href": "wiki:Theory of forms"
            }
          ]
        },
        "immanent realism": {
          "text": "The Aristotelian in re realist position that universals are real repeatable features of the world, yet exist only insofar as they are instantiated in concrete particulars.",
          "links": [
            {
              "href": "wiki:Moderate realism"
            }
          ]
        },
        "nominalism": {
          "text": "The view that only particular things exist; general terms like 'whiteness' or 'justice' are names, concepts, or classes rather than repeatable abstract entities.",
          "links": [
            {
              "href": "wiki:Nominalism"
            }
          ]
        },
        "trope theory": {
          "text": "The ontology holding that properties exist, but only as non-repeatable particulars ('tropes') — this apple's own individual redness is distinct from another apple's redness.",
          "links": [
            {
              "href": "wiki:Trope (philosophy)"
            }
          ]
        }
      },
      "info": {
        "text": "The debate over whether shared properties and relations exist as repeatable universals or whether only concrete particulars exist.",
        "links": [
          {
            "href": "wiki:Problem of universals"
          }
        ]
      }
    },
    {
      "id": "identity-and-persistence",
      "name": "Identity and Persistence Over Time",
      "color": "amber",
      "fact": "Explaining how a changing object remains one and the same entity requires separating numerical from qualitative sameness, deciding between 3D endurance and 4D temporal parts, and identifying what preserves personal identity.",
      "terms": [
        "Ship of Theseus",
        "Leibniz's Law",
        "endurantism",
        "perdurantism",
        "psychological continuity",
        "numerical vs. qualitative identity"
      ],
      "seeds": [
        "Ship of Theseus",
        "Leibniz's Law"
      ],
      "termInfo": {
        "Leibniz's Law": {
          "text": "The principle of the indiscernibility of identicals: if x and y are literally the same entity, then every property true of x must be true of y — making change over time a puzzle to resolve.",
          "links": [
            {
              "href": "wiki:Identity of indiscernibles"
            }
          ]
        },
        "Ship of Theseus": {
          "text": "Plutarch's and Hobbes's classic persistence puzzle: if every plank of a ship is gradually replaced — and the discarded planks are reassembled into a second vessel — which ship, if either, is the original?",
          "links": [
            {
              "href": "wiki:Ship of Theseus"
            }
          ]
        },
        "endurantism": {
          "text": "The three-dimensionalist view that a persisting object is wholly present at each moment of its existence, rather than spread out in temporal slices.",
          "links": [
            {
              "href": "wiki:Endurantism"
            }
          ]
        },
        "numerical vs. qualitative identity": {
          "text": "The distinction between being literally one and the same object (numerical identity) and merely sharing exact likeness or identical properties (qualitative identity).",
          "links": [
            {
              "href": "wiki:Identity (philosophy)"
            }
          ]
        },
        "perdurantism": {
          "text": "The four-dimensionalist view that persisting objects are spacetime worms composed of distinct temporal parts, much as a road has spatial segments.",
          "links": [
            {
              "href": "wiki:Perdurantism"
            }
          ]
        },
        "psychological continuity": {
          "text": "John Locke's criterion of personal identity, holding that sameness of person consists in overlapping continuity of consciousness and memory rather than sameness of immaterial or bodily substance.",
          "links": [
            {
              "href": "wiki:Personal identity"
            }
          ]
        }
      },
      "info": {
        "text": "How an entity can undergo change in its materials, qualities, or experiences and yet remain strictly the same thing across time.",
        "links": [
          {
            "href": "wiki:Identity (philosophy)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "instantiation",
      "term": "instantiation",
      "clusters": [
        0,
        1
      ],
      "fact": "Instantiation is the tie by which a concrete particular exhibits a property or universal — forcing substance theorists, realists, and bundle theorists alike to explain what binds a thing to its qualities without triggering an infinite regress.",
      "info": {
        "text": "The metaphysical relation between a particular object and the universal or property it exemplifies.",
        "links": [
          {
            "href": "wiki:Instantiation principle"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "mereology",
      "term": "mereology",
      "clusters": [
        0,
        2
      ],
      "fact": "Mereology, the formal theory of parts and wholes, links how concrete objects are composed to whether replacing their parts — as in the Ship of Theseus — preserves or destroys the original object.",
      "info": {
        "text": "The study of part-whole relations, composition, and whether an object is strictly identical to the sum of its parts.",
        "links": [
          {
            "href": "wiki:Mereology"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "Ship of Theseus"
      ]
    },
    {
      "id": "resemblance",
      "term": "resemblance",
      "clusters": [
        1,
        2
      ],
      "fact": "Resemblance recurs across both debates: nominalists invoke similarity to eliminate universals — provoking Bertrand Russell's regress arguing that resemblance itself must be a universal — while identity theory separates exact qualitative likeness from numerical sameness.",
      "info": "Similarity among distinct particulars — proposed as a nominalist substitute for shared universals, and contrasted with strict numerical identity.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        "nominalism",
        "numerical vs. qualitative identity"
      ]
    }
  ],
  "lenses": [
    {
      "id": "anti-universal-ontologies",
      "prompt": "Which two theories of properties deny that abstract, repeatable universals exist at all, building reality solely out of particular entities?",
      "explanation": "Nominalism holds that only concrete particulars exist and general words name classes or resemblances rather than repeatable universals; trope theory likewise rejects repeatable universals, treating each instance of a property (this apple's redness) as its own unique particular. Platonic realism and immanent realism both affirm genuine repeatable universals, while bundle theory is an account of objects that can be formulated with either universals or tropes.",
      "label": "Rejecting Repeatable Universals",
      "targets": [
        "nominalism",
        "trope theory"
      ]
    },
    {
      "id": "rejecting-bare-substance",
      "prompt": "Which two accounts of concrete objects explicitly reject an unchanging underlying substratum that carries properties from beneath?",
      "explanation": "Bundle theory eliminates any hidden substratum by reducing an object to a collection of co-occurring properties, while process ontology (following Alfred North Whitehead) replaces static, self-sufficient substances with dynamic, interrelated events. Substratum theory posits the bare bearer directly, hylomorphism retains enduring matter-form substance, and essence and accident presupposes a substance whose essential traits outlast accidental change; trope theory concerns properties rather than specifying whether objects need a substratum.",
      "label": "Beyond the Bare Bearer",
      "targets": [
        "bundle theory",
        "process ontology"
      ]
    },
    {
      "id": "persistence-frameworks",
      "prompt": "Which two rival frameworks explain how an ordinary object persists through change — either by being wholly present at every moment or by stretching across time through distinct temporal parts?",
      "explanation": "Endurantism (3D) holds that a persisting object is wholly present at each instant it exists, whereas perdurantism (4D) treats persisting objects as extended across time via distinct temporal stages. The Ship of Theseus is a test case rather than a persistence framework, Leibniz's Law is a logical principle of identity, numerical vs. qualitative identity distinguishes senses of sameness, and psychological continuity is specifically a criterion for personal identity rather than ordinary objects generally.",
      "label": "3D vs. 4D Persistence",
      "targets": [
        "endurantism",
        "perdurantism"
      ]
    },
    {
      "id": "structural-relations",
      "prompt": "Which two structural relations — tying a property to a particular, or tying parts to a whole — connect theories of how concrete objects are constituted to puzzles about universals and persistence?",
      "explanation": "Instantiation governs how a particular bears or exemplifies a property (connecting substance/bundle ontologies to the problem of universals), while mereology governs how parts compose a whole (connecting object constitution to persistence puzzles like the Ship of Theseus). Resemblance is a comparative similarity relation between particulars rather than a property-to-bearer or part-to-whole relation, and Leibniz's Law is an identity criterion rather than a composition or exemplification tie.",
      "label": "Composition and Property Ties",
      "targets": [
        "instantiation",
        "mereology"
      ]
    },
    {
      "id": "aristotelian-immanent-ontology",
      "prompt": "Which three concepts jointly form Aristotle's immanent ontology — treating concrete things as matter-form compounds with essential versus accidental traits, and locating universals solely inside those concrete things rather than in a separate realm?",
      "explanation": "Aristotle's metaphysics links object constitution directly to the problem of universals: hylomorphism analyzes each concrete substance as matter organized by form, essence and accident distinguishes traits constitutive of that form from changeable ones, and immanent realism insists those shared forms exist only within their physical instances rather than in a separate transcendent realm. Platonic realism places forms outside space and time, substratum and bundle theory belong to early modern empiricist debates, and process ontology rejects Aristotelian substance in favor of events.",
      "label": "Aristotle's Immanent Substances",
      "targets": [
        "hylomorphism",
        "essence and accident",
        "immanent realism"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "metaphysics-causation-time-and-modality",
        "reason": "Moves from what entities exist and persist to how events cause one another, how time flows or stands still, and what makes possibilities real."
      },
      {
        "id": "metaphysics-mind-and-world",
        "reason": "Applies substance, property, and identity distinctions directly to the mind-body problem and subjective consciousness."
      },
      {
        "id": "philosophy-branches",
        "reason": "Places metaphysics alongside epistemology, ethics, and logic across the broader map of philosophy."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What makes a thing real — and keeps it the same?",
    "summary": "Explore three foundational ontological questions: how concrete objects are constituted, whether shared properties are real universals, and how anything persists through change.",
    "estimatedMinutes": 4,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\r\nThus all truths involve universals, and all knowledge of truths involves acquaintance with universals.\r\n\r\n— Bertrand Russell, *The Problems of Philosophy*\r\n:::\r\n\r\nEvery ordinary sentence hides a nest of metaphysical commitments. Say that *the oak outside your window is green, and it is the same oak you climbed ten years ago*. Three distinct questions open immediately. What kind of entity is the oak itself? What is the *greenness* it shares with other leaves? And how can a tree that has shed its leaves and replaced its cells remain strictly the same tree?\r\n\r\n## What Concrete Objects Are Made Of\r\n\r\nClassical metaphysics starts from the idea of **substance**. Under Aristotle's **hylomorphism**, an individual living thing or artifact is a unified compound of matter (*hylē*) organized by an active form (*morphē*). That picture pairs naturally with the distinction between **essence and accident**: an entity has essential traits it cannot lose without ceasing to be what it is, alongside accidental traits that come and go.\r\n\r\nModern empiricists grew suspicious of an unseen core hiding beneath observable qualities. John Locke reluctantly spoke of a **substratum** — a \"something I know not what\" supporting an object's attributes. David Hume went further, rejecting any bare bearer altogether: under **bundle theory**, an object is nothing over and above a co-occurring bundle of properties. A century and a half later, Alfred North Whitehead challenged the premise common to both Aristotelian and Cartesian substance theories — the assumption that fundamental realities are static, self-sufficient things requiring nothing else to exist. In **process ontology**, as Elizabeth Kraus explains in *The Metaphysics of Experience*, reality consists fundamentally of dynamic, interrelated events rather than enduring static lumps.\r\n\r\n::: {.note .definition}\r\n**Instantiation** names the metaphysical tie by which a particular object exhibits a property or universal. Whether you treat an oak as a hylomorphic substance, a bare substratum, or a bundle of qualities, you must explain what binds the tree to its greenness.\r\n:::\r\n\r\n## The Problem of Universals\r\n\r\nTwo white sheets of paper are two distinct particulars, yet both are white. What makes them share a trait? **Platonic realism** answers that universals — Plato's Forms — subsist independently outside space and time; Bertrand Russell argued in *The Problems of Philosophy* that while physical objects *exist* in time, universals like relations (*Edinburgh is north of London*) timelessly *subsist*. **Immanent realism**, following Aristotle, agrees that universals are real repeatable features of the world, yet insists they exist only within their concrete instances, never in a separate realm.\r\n\r\n**Nominalism** rejects repeatable universals altogether: only particulars exist, and general words group them by naming or **resemblance**. Russell pressed a famous objection against pure resemblance nominalism: if white things are grouped merely by resembling a sample patch, the relation of *resemblance* itself recurs across countless pairs — smuggling a universal back in through the back door. **Trope theory** offers a middle path: properties are real constituents of the world, yet each instance is an unrepeatable particular (this sheet's specific whiteness is numerically distinct from the other sheet's).\r\n\r\n## Identity and Persistence Over Time\r\n\r\nChange sharpens ontology into a paradox. By **Leibniz's Law** (the indiscernibility of identicals), if *x* and *y* are literally the same thing, they must share every property. Yet the sapling of ten years ago was short, while today's oak is tall. To handle persistence, philosophers first separate **numerical vs. qualitative identity**: two mass-produced coins can be qualitatively identical (exact likenesses) without being numerically one coin, while one person changes qualitatively over a lifetime while remaining numerically one person.\r\n\r\nPart-whole theory — **mereology** — brings the puzzle to a head in the **Ship of Theseus**: if every timber of a ship is gradually replaced and the old planks are reassembled into a second vessel, mereological identity and spatio-temporal continuity point to different ships. Two broad accounts of persistence respond. **Endurantism** treats objects as three-dimensional entities wholly present at every instant they exist. **Perdurantism** treats them as four-dimensional worms made of distinct temporal parts — so the short sapling and the tall oak are different temporal stages of one extended entity, dissolving the contradiction with Leibniz's Law. For persons specifically, John Locke argued in *An Essay Concerning Human Understanding* that personal identity tracks neither immaterial soul nor bodily matter, but **psychological continuity** — the thread of consciousness and memory linking past actions to a present self.\r\n\r\n::: {.note .insight}\r\nEvery theory of concrete objects quietly commits you to a stance on properties and persistence: reject an underlying substance and you must explain what holds a bundle together; tie an object strictly to its current parts and the Ship of Theseus cannot survive a single repair.\r\n:::"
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
      "puzzleId": "metaphysics-being-universals-and-identity",
      "puzzleRevision": "fnv1a32:b663d021",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:hylomorphism": {
          "x": 545.22,
          "y": 453.03,
          "pinned": false
        },
        "term:bundle theory": {
          "x": 621.22,
          "y": 351.6,
          "pinned": false
        },
        "term:substratum": {
          "x": 451.36,
          "y": 523.36,
          "pinned": false
        },
        "term:process ontology": {
          "x": 564.07,
          "y": 587.91,
          "pinned": false
        },
        "term:essence and accident": {
          "x": 690.07,
          "y": 487.05,
          "pinned": false
        },
        "term:Platonic realism": {
          "x": 541.07,
          "y": 207.53,
          "pinned": false
        },
        "term:nominalism": {
          "x": 513.74,
          "y": 80.54,
          "pinned": false
        },
        "term:immanent realism": {
          "x": 642.38,
          "y": 98.54,
          "pinned": false
        },
        "term:trope theory": {
          "x": 675.28,
          "y": 230.7,
          "pinned": false
        },
        "term:Ship of Theseus": {
          "x": 239.33,
          "y": 461.41,
          "pinned": false
        },
        "term:Leibniz's Law": {
          "x": 227.32,
          "y": 597,
          "pinned": false
        },
        "term:endurantism": {
          "x": 339.17,
          "y": 544.5,
          "pinned": false
        },
        "term:perdurantism": {
          "x": 122.72,
          "y": 525.48,
          "pinned": false
        },
        "term:psychological continuity": {
          "x": 97.6,
          "y": 366.05,
          "pinned": false
        },
        "term:numerical vs. qualitative identity": {
          "x": 307.78,
          "y": 271,
          "pinned": false
        },
        "term:instantiation": {
          "x": 492.05,
          "y": 337.97,
          "pinned": false
        },
        "term:mereology": {
          "x": 385.2,
          "y": 438.18,
          "pinned": false
        },
        "term:resemblance": {
          "x": 402.62,
          "y": 106.65,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2987.31,
        "score": 2987.311794249185
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-25T12:14:27.357Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-being-universals-and-identity",
      "puzzleRevision": "fnv1a32:b663d021",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 196.1,
          "pinned": false
        },
        "cluster:1": {
          "x": 236.71,
          "y": 378.95,
          "pinned": false
        },
        "cluster:2": {
          "x": 723.29,
          "y": 378.95,
          "pinned": false
        }
      },
      "bridges": {
        "term:instantiation": {
          "x": 413.51,
          "y": 342.68,
          "pinned": false
        },
        "term:mereology": {
          "x": 653.69,
          "y": 161.88,
          "pinned": false
        },
        "term:resemblance": {
          "x": 454.13,
          "y": 389.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "hylomorphism",
          "bundle theory",
          "substratum",
          "process ontology",
          "essence and accident"
        ],
        "cluster:1": [
          "Platonic realism",
          "nominalism",
          "immanent realism",
          "trope theory"
        ],
        "cluster:2": [
          "Ship of Theseus",
          "Leibniz's Law",
          "endurantism",
          "perdurantism",
          "psychological continuity",
          "numerical vs. qualitative identity"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "substratum",
          "bundle theory",
          "essence and accident",
          "process ontology",
          "hylomorphism"
        ],
        "cluster:1": [
          "trope theory",
          "immanent realism",
          "Platonic realism",
          "nominalism"
        ],
        "cluster:2": [
          "perdurantism",
          "Ship of Theseus",
          "numerical vs. qualitative identity",
          "psychological continuity",
          "Leibniz's Law",
          "endurantism"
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
        "totalLength": 633.3880515030847
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:33:41.648Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-being-universals-and-identity",
      "puzzleRevision": "fnv1a32:b663d021",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:hylomorphism": {
          "x": 381.99,
          "y": 22
        },
        "term:bundle theory": {
          "x": 512.68,
          "y": 22
        },
        "term:substratum": {
          "x": 637.32,
          "y": 24.12
        },
        "term:process ontology": {
          "x": 753.14,
          "y": 91.42
        },
        "term:essence and accident": {
          "x": 788.31,
          "y": 253.19
        },
        "term:Platonic realism": {
          "x": 847.36,
          "y": 446.58
        },
        "term:nominalism": {
          "x": 546.93,
          "y": 471.29
        },
        "term:immanent realism": {
          "x": 864.84,
          "y": 598
        },
        "term:trope theory": {
          "x": 534.3,
          "y": 598
        },
        "term:Ship of Theseus": {
          "x": 390.52,
          "y": 157.89
        },
        "term:Leibniz's Law": {
          "x": 151.05,
          "y": 455.98
        },
        "term:endurantism": {
          "x": 54.65,
          "y": 373.32
        },
        "term:perdurantism": {
          "x": 57.8,
          "y": 151.75
        },
        "term:psychological continuity": {
          "x": 173,
          "y": 35.49
        },
        "term:numerical vs. qualitative identity": {
          "x": 357.38,
          "y": 491.35
        },
        "term:instantiation": {
          "x": 632.4,
          "y": 380.89
        },
        "term:mereology": {
          "x": 401.68,
          "y": 285.29
        },
        "term:resemblance": {
          "x": 501.6,
          "y": 362.17
        },
        "cluster:0": {
          "x": 583.3,
          "y": 196.97
        },
        "cluster:1": {
          "x": 693,
          "y": 541.44
        },
        "cluster:2": {
          "x": 215.14,
          "y": 266.33
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:33:28.662Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-25T12:14:27.339Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
