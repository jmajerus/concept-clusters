// Generated from content/puzzles/metaphysics-mind-and-world.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "metaphysics-mind-and-world",
  "title": "Mind and World — Dualism, Physicalism, and Consciousness",
  "category": "philosophy",
  "subcategories": {
    "philosophy": "metaphysics"
  },
  "info": {
    "citations": [
      {
        "title": "Introducing consciousness",
        "author": "The Open University",
        "publisher": "The Open University",
        "year": "2016",
        "pages": "Section 4 ('The problem of consciousness', §§4.1–4.4)"
      },
      {
        "title": "Information—Consciousness—Reality",
        "author": "Glattfelder, James B.",
        "publisher": "Springer International Publishing",
        "year": "2019",
        "pages": "Chapter 11 ('Subjective Consciousness: What am I?')"
      },
      {
        "title": "The Problems of Philosophy",
        "author": "Russell, Bertrand",
        "year": "1912",
        "pages": "Chapter IV ('Idealism')"
      },
      {
        "title": "The Philosophy Book",
        "author": "Buckingham, Will (ed.)",
        "publisher": "DK Publishing",
        "year": "2024",
        "pages": "'What is it like to be a bat? • Thomas Nagel'"
      },
      {
        "title": "Notes on Complexity",
        "author": "Theise, Neil",
        "year": "2023",
        "pages": "Chapter 9 ('The \"Hard Problem of Consciousness\"')"
      },
      {
        "title": "Mind–body dualism",
        "url": "https://en.wikipedia.org/wiki/Mind%E2%80%93body_dualism"
      },
      {
        "title": "Physicalism",
        "url": "https://en.wikipedia.org/wiki/Physicalism"
      },
      {
        "title": "Monism",
        "url": "https://en.wikipedia.org/wiki/Monism"
      },
      {
        "title": "Philosophy of mind",
        "url": "https://en.wikipedia.org/wiki/Philosophy_of_mind"
      }
    ]
  },
  "clusters": [
    {
      "id": "dualism-varieties",
      "name": "Varieties of Dualism",
      "color": "teal",
      "fact": "Dualist ontologies deny that mentality reduces to basic physics — splitting between two distinct substances or irreducible mental properties, and debating whether conscious states cause physical behavior or ride passively atop brain activity.",
      "terms": [
        "substance dualism",
        "property dualism",
        "interactionism",
        "epiphenomenalism"
      ],
      "seeds": [
        "substance dualism",
        "property dualism"
      ],
      "termInfo": {
        "epiphenomenalism": {
          "text": "The view that physical brain processes cause conscious experiences, but conscious states themselves exert zero causal power back on the physical world — like steam rising from an engine.",
          "links": [
            {
              "href": "wiki:Epiphenomenalism"
            }
          ]
        },
        "interactionism": {
          "text": "The dualist thesis — famously challenged by Princess Elisabeth in correspondence with Descartes — that non-physical mental states and physical bodily events causally affect one another in both directions.",
          "links": [
            {
              "href": "wiki:Interactionism (philosophy of mind)"
            }
          ]
        },
        "property dualism": {
          "text": "The view that while only physical substances exist, certain organized physical systems possess genuinely non-physical mental properties that cannot be reduced to or realized solely by basic physics.",
          "links": [
            {
              "href": "wiki:Property dualism"
            }
          ]
        },
        "substance dualism": "René Descartes's view that reality comprises two fundamentally distinct kinds of substance — unextended thinking minds (res cogitans) and spatially extended physical matter (res extensa)."
      },
      "info": {
        "text": "Positions holding that mental substances or mental properties are fundamentally distinct from basic physical entities and properties.",
        "links": [
          {
            "href": "wiki:Mind–body dualism"
          }
        ]
      }
    },
    {
      "id": "physicalism-varieties",
      "name": "Varieties of Physicalism",
      "color": "blue",
      "fact": "Physicalist frameworks hold that everything concrete is physical — ranging from strict neural type-identity and eliminativism to functionalism and non-reductive physicalism built around multiple realizability.",
      "terms": [
        "mind-brain identity theory",
        "functionalism",
        "non-reductive physicalism",
        "eliminative materialism",
        "multiple realizability"
      ],
      "seeds": [
        "mind-brain identity theory",
        "functionalism"
      ],
      "termInfo": {
        "eliminative materialism": {
          "text": "The radical physicalist view that everyday folk-psychological concepts like beliefs, desires, or qualia are mistaken prescientific constructs that a mature neuroscience will eliminate rather than reduce.",
          "links": [
            {
              "href": "wiki:Eliminative materialism"
            }
          ]
        },
        "functionalism": {
          "text": "The theory defining mental states not by their internal material makeup, but by the causal roles they play mediating sensory inputs, other mental states, and behavioral outputs.",
          "links": [
            {
              "href": "wiki:Functionalism (philosophy of mind)"
            }
          ]
        },
        "mind-brain identity theory": {
          "text": "Strong type-physicalism holding that each type of mental state (such as pain) is strictly identical to a single type of physical brain state (such as C-fiber firing).",
          "links": [
            {
              "href": "wiki:Type physicalism"
            }
          ]
        },
        "multiple realizability": {
          "text": "Hilary Putnam's observation that the same mental state — such as pain or belief — can be realized by very different physical substrates across humans, octopuses, or silicon hardware.",
          "links": [
            {
              "href": "wiki:Multiple realizability"
            }
          ]
        },
        "non-reductive physicalism": "The widely held weak property physicalism maintaining that every concrete mental event is realized in physical states without mental types reducing neatly to single physical types."
      },
      "info": {
        "text": "Positions holding that everything that exists — including minds and mental properties — is physical, reduced to or realized in basic physical states.",
        "links": [
          {
            "href": "wiki:Physicalism"
          }
        ]
      }
    },
    {
      "id": "non-materialist-monisms",
      "name": "Idealism, Panpsychism, and Neutral Monism",
      "color": "amber",
      "fact": "Non-materialist monisms avoid splitting reality into two substances without reducing mind to dead matter — treating reality as fundamentally mental, ubiquitously proto-experiential, or built from a single neutral substrate.",
      "terms": [
        "idealism",
        "panpsychism",
        "neutral monism"
      ],
      "seeds": [
        "idealism",
        "panpsychism"
      ],
      "termInfo": {
        "idealism": {
          "text": "The metaphysical thesis — famously defended by George Berkeley and examined in Bertrand Russell's The Problems of Philosophy — that reality is fundamentally mental or dependent on minds and ideas.",
          "links": [
            {
              "href": "wiki:Idealism"
            }
          ]
        },
        "neutral monism": {
          "text": "The view, developed by William James and Bertrand Russell, that both mind and matter are different organizational patterns of a single underlying reality that is intrinsically neither mental nor physical.",
          "links": [
            {
              "href": "wiki:Neutral monism"
            }
          ]
        },
        "panpsychism": {
          "text": "The view that consciousness or rudimentary proto-experiential quality is a fundamental, ubiquitous feature of physical reality rather than an accidental latecomer restricted to complex brains.",
          "links": [
            {
              "href": "wiki:Panpsychism"
            }
          ]
        }
      },
      "info": {
        "text": "Single-substance ontologies that reject both Cartesian dualism and reductive materialism by placing mind, experience, or a neutral base at the foundation of reality.",
        "links": [
          {
            "href": "wiki:Monism"
          }
        ]
      }
    },
    {
      "id": "puzzles-of-consciousness",
      "name": "The Consciousness Challenges",
      "color": "magenta",
      "fact": "Consciousness and thought resist standard physical models through raw subjective feels, intentional directedness, thought experiments like Mary's Room and philosophical zombies, and the explanatory gap at the core of the hard problem.",
      "terms": [
        "hard problem of consciousness",
        "qualia",
        "philosophical zombies",
        "Mary's Room",
        "intentionality",
        "explanatory gap"
      ],
      "seeds": [
        "hard problem of consciousness",
        "qualia"
      ],
      "termInfo": {
        "Mary's Room": {
          "text": "Frank Jackson's knowledge argument: if a color scientist locked in a monochrome room learns every physical fact about vision yet still learns something new upon first seeing red, physical facts appear incomplete.",
          "links": [
            {
              "href": "wiki:Knowledge argument"
            }
          ]
        },
        "explanatory gap": {
          "text": "Joseph Levine's observation that even knowing every neural correlate of pain leaves an unbridged conceptual gulf explaining why those physical firings feel painful rather than blank.",
          "links": [
            {
              "href": "wiki:Explanatory gap"
            }
          ]
        },
        "hard problem of consciousness": {
          "text": "David Chalmers's distinction between 'easy' functional problems (discrimination, report, attention) and the hard problem of explaining how and why physical processing is accompanied by subjective experience at all.",
          "links": [
            {
              "href": "wiki:Hard problem of consciousness"
            }
          ]
        },
        "intentionality": {
          "text": "Franz Brentano's hallmark of the mental: the 'aboutness' by which thoughts, beliefs, and perceptions are directed toward objects, states of affairs, or nonexistent things beyond themselves.",
          "links": [
            {
              "href": "wiki:Intentionality"
            }
          ]
        },
        "philosophical zombies": {
          "text": "Conceivable molecule-for-molecule physical duplicates of conscious humans that behave identically yet experience complete inner darkness — used to test whether physical facts logically entail consciousness.",
          "links": [
            {
              "href": "wiki:Philosophical zombie"
            }
          ]
        },
        "qualia": {
          "text": "The intrinsic, first-person felt qualities of conscious experience — Thomas Nagel's 'what it is like' to taste coffee, feel a sharp ache, or see vivid crimson.",
          "links": [
            {
              "href": "wiki:Qualia"
            }
          ]
        }
      },
      "info": {
        "text": "The phenomena, arguments, and thought experiments that make subjective experience and mental representation uniquely difficult for physical metaphysics.",
        "links": [
          {
            "href": "wiki:Philosophy of mind"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "supervenience",
      "term": "supervenience",
      "clusters": [
        0,
        1
      ],
      "fact": "Supervenience — no mental difference without a physical difference — is embraced by both non-reductive physicalists and many property dualists, who disagree sharply over whether that dependence holds with metaphysical necessity or merely as a contingent law of nature.",
      "info": {
        "text": "The asymmetric dependence relation stating that two systems cannot differ in their mental properties without differing in their underlying physical properties.",
        "links": [
          {
            "href": "wiki:Supervenience"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "property dualism",
        "non-reductive physicalism"
      ]
    },
    {
      "id": "reductive-explanation",
      "term": "reductive explanation",
      "clusters": [
        1,
        3
      ],
      "fact": "Strong naturalism expects every high-level phenomenon to yield to reductive functional explanation, whereas the hard problem and explanatory gap argue that subjective experience resists explanation in purely structural and functional terms.",
      "info": {
        "text": "Accounting for a higher-level phenomenon wholly in terms of the structure, mechanisms, and causal roles of its lower-level physical components.",
        "links": [
          {
            "href": "wiki:Reductionism"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "functionalism",
        "explanatory gap"
      ]
    },
    {
      "id": "combination-problem",
      "term": "combination problem",
      "clusters": [
        2,
        3
      ],
      "fact": "While panpsychism sidesteps generating experience out of wholly non-conscious matter, the combination problem asks how countless micro-experiences could ever fuse into a unified human subject with cohesive qualia.",
      "info": "The central challenge for panpsychism: explaining how elementary experiential features of basic matter combine to form unified macro-level human consciousness.",
      "relationKind": "evaluation",
      "idealTerms": [
        "panpsychism",
        "hard problem of consciousness"
      ]
    }
  ],
  "lenses": [
    {
      "id": "flexible-physicalism",
      "prompt": "Which three physicalist concepts allow a mental state like pain to occur across different physical substrates — rejecting both strict neural type-identity and the elimination of folk-mental states?",
      "explanation": "Functionalism defines mental states by causal roles rather than hardware, multiple realizability shows that identical mental kinds can arise in different physical substrates, and non-reductive physicalism treats mental tokens as physically realized without collapsing mental types into one neural blueprint. Mind-brain identity theory insists on strict neural type-identity, eliminative materialism discards folk-mental states rather than realizing them across architectures, and supervenience is a dependence relation debated across both dualism and physicalism.",
      "label": "Realizing Mind Across Architectures",
      "targets": [
        "functionalism",
        "non-reductive physicalism",
        "multiple realizability"
      ]
    },
    {
      "id": "anti-physicalist-thought-experiments",
      "prompt": "Which two classic thought experiments challenge physicalism by imagining either a physically identical creature with complete inner darkness or a complete vision scientist encountering red for the first time?",
      "explanation": "Philosophical zombies test physicalism by imagining a physically identical human duplicate devoid of subjective experience, while Mary's Room (Frank Jackson's knowledge argument) tests physicalism by imagining a complete vision scientist encountering red for the first time. Qualia and intentionality are features of mental states, while the hard problem of consciousness and explanatory gap name broader philosophical problems rather than thought experiments.",
      "label": "Consciousness Thought Experiments",
      "targets": [
        "philosophical zombies",
        "Mary's Room"
      ]
    },
    {
      "id": "one-stuff-irreducible-mind",
      "prompt": "Which two rival ontologies — paired directly across the supervenience debate — reject immaterial souls and strict type-identity reduction alike, yet disagree over whether mental properties are fundamentally distinct from basic physical ones?",
      "explanation": "Property dualism and non-reductive physicalism share substance physicalism (no immaterial Cartesian souls) and reject strict type-identity reduction — sitting on opposite sides of the supervenience debate over whether mental properties are fundamentally distinct from basic physics or wholly realized in physical states. Substance dualism posits an immaterial mind, mind-brain identity theory is type-reductive, functionalism defines states by causal role (compatible in principle with multiple ontologies), and interactionism and epiphenomenalism concern mental-physical causation rather than this property-ontology divide.",
      "label": "One Physical Stuff, Opposite Sides of Supervenience",
      "targets": [
        "property dualism",
        "non-reductive physicalism"
      ]
    },
    {
      "id": "explanatory-hurdles-synthesis",
      "prompt": "Which four concepts explicitly name the explanatory standard or explanatory hurdles surrounding consciousness — strong naturalism's functional reduction, the conceptual gulf between neural mechanism and feeling, Chalmers's overarching problem of subjective experience, and panpsychism's puzzle of fusing micro-subjects?",
      "explanation": "Reductive explanation sets the strong-naturalist standard of accounting for high-level phenomena purely via lower-level structure and function; the explanatory gap names the resulting conceptual gulf between neural mechanism and felt experience; the hard problem of consciousness frames Chalmers's overarching puzzle of why physical processing feels like anything at all; and the combination problem poses panpsychism's mirror hurdle of fusing micro-experiences into one unified conscious subject. Qualia and intentionality are phenomena rather than explanatory hurdles, Mary's Room and philosophical zombies are thought experiments, and supervenience is a dependence relation.",
      "label": "Explanatory Standards and Bottlenecks",
      "targets": [
        "reductive explanation",
        "explanatory gap",
        "hard problem of consciousness",
        "combination problem"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "metaphysics-being-universals-and-identity",
        "reason": "Builds the underlying vocabulary of substances, properties, universals, and personal identity that the mind-body debate relies on."
      },
      {
        "id": "metaphysics-causation-time-and-modality",
        "reason": "Explores causal laws, counterfactuals, and determinism — the exact backdrop behind mental causation, epiphenomenalism, and supervenience."
      },
      {
        "id": "philosophy-branches",
        "reason": "Connects metaphysics of mind to epistemology, ethics, and logic across the broader structure of philosophy."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How subjective experience fits into the physical world",
    "summary": "Compare dualism, physicalism, and non-materialist monisms against the core metaphysical challenges of consciousness, qualia, and mental causation.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\r\nIn essence, the hard problem of consciousness is the challenge of explaining how and why we have phenomenal experiences (qualia).\r\n\r\n— James B. Glattfelder, *Information—Consciousness—Reality*\r\n:::\r\n\r\nEvery other object in the physical world can be mapped from the outside: mass, charge, circuitry, metabolism. Yet when you taste espresso or feel a sudden jolt of pain, there is an unmistakable *inside* — what Thomas Nagel called \"something it is like\" to be a conscious creature. The mind-body problem asks how that inner life fits into a universe described by physics.\r\n\r\n## Dualism: Mind Beyond Basic Physics\r\n\r\n**Substance dualism**, articulated by René Descartes, cuts reality cleanly into two kinds of stuff: spatially extended physical matter and unextended thinking minds. If minds and bodies are distinct substances, however, how can a non-physical decision move a physical arm? **Interactionism** defends two-way causal exchange despite that puzzle, while **epiphenomenalism** concedes physical causal closure and treats conscious feelings as real yet causally powerless byproducts of brain activity — like the whistle of a steam locomotive.\r\n\r\nMost contemporary philosophers accept substance physicalism (\"if you took away all the atoms, nothing would be left behind,\" as The Open University's *Introducing consciousness* notes). Even then, **property dualism** argues that organized physical brains generate genuinely non-physical mental properties over and above basic physical facts: fixing every atom in the universe still requires an extra, contingent law of nature to attach conscious feelings to neural patterns.\r\n\r\n## Physicalism and Multiple Realizability\r\n\r\n**Physicalism** responds that once basic physical facts are fixed, all facts are fixed. The strongest early version, **mind-brain identity theory**, identified each mental type (pain) with one specific neural type. **Multiple realizability** broke that rigid match: if octopuses, humans, or hypothetical silicon minds can all experience pain using entirely different hardware, mental types cannot equal a single neural kind.\r\n\r\nTwo more flexible physicalisms emerged. **Functionalism** defines mental states by their causal roles linking inputs, internal states, and outputs; **non-reductive physicalism** (weak property physicalism) holds that every mental token is realized in physical states without mental kinds reducing cleanly to one physical blueprint. At the opposite extreme, **eliminative materialism** argues that everyday concepts of belief or raw feeling are prescientific myths that neuroscience will discard rather than explain. Across the border between physicalism and property dualism sits **supervenience**: both camps typically accept that no mental change happens without a physical change, yet disagree over whether that link is metaphysically necessary or merely a contingent natural law.\r\n\r\n## Non-Materialist Monisms\r\n\r\nWhat if both Cartesian dualism and reductive materialism start from a false premise about dead matter? Three single-substrate alternatives reframe the debate:\r\n- **Idealism** (examined in Bertrand Russell's *The Problems of Philosophy*) treats minds and ideas as the sole fundamental reality, making physical objects patterns within or dependent upon experience.\r\n- **Panpsychism** keeps the physical universe real while proposing that elementary consciousness or proto-experience is an intrinsic feature of basic physical reality all the way down.\r\n- **Neutral monism** (William James, Bertrand Russell) holds that mind and matter are two ways of organizing a single deeper substrate that is intrinsically neither mental nor physical.\r\n\r\n## Why Consciousness Remains So Stubborn\r\n\r\nFour linked challenges explain why the mind-body debate stays alive despite rapid advances in neuroscience. First, experience has **qualia** (felt subjective qualities) and **intentionality** (the \"aboutness\" by which thoughts aim at objects beyond themselves). Second, as David Chalmers framed the **hard problem of consciousness**, even solving every \"easy\" functional problem — attention, report, sensory discrimination — leaves an **explanatory gap** between objective neural processing and felt experience, challenging strong naturalism's demand for **reductive explanation**. Third, two famous thought experiments sharpen that gap: **Mary's Room** asks whether a color-deprived neuroscientist who knows every physical fact about color vision still discovers a new fact upon first seeing red, and **philosophical zombies** ask whether a physically identical duplicate with no inner life is genuinely conceivable. Finally, non-materialist alternatives face their own hurdle: the **combination problem** asks panpsychists how billions of microscopic experiential specks could ever fuse into one unified human point of view.\r\n\r\n::: {.note .insight}\r\nEvery metaphysics of mind buys clarity at a price: substance dualism struggles with mental-physical interaction, physicalism faces the explanatory gap of qualia, and panpsychism trades the hard problem of generating mind from dead matter for the combination problem of building one mind out of many.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/mind-and-world-dualism-physicalism-and-the-stubbornness-of-consciousness/",
      "title": "Mind and World: Dualism, Physicalism, and the Stubbornness of Consciousness",
      "summary": "An extended Metaphysics lesson tracing the mind-body problem across dualism, physicalism, and non-materialist monisms — weighing qualia, Mary's Room, philosophical zombies, and the combination problem.",
      "estimatedMinutes": 8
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
      "puzzleId": "metaphysics-mind-and-world",
      "puzzleRevision": "fnv1a32:7e280dfa",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:substance dualism": {
          "x": 628.85,
          "y": 167.63,
          "pinned": false
        },
        "term:property dualism": {
          "x": 765.2,
          "y": 100.57,
          "pinned": false
        },
        "term:interactionism": {
          "x": 645.72,
          "y": 23,
          "pinned": false
        },
        "term:epiphenomenalism": {
          "x": 511.58,
          "y": 71,
          "pinned": false
        },
        "term:mind-brain identity theory": {
          "x": 595.93,
          "y": 348.11,
          "pinned": false
        },
        "term:functionalism": {
          "x": 427.36,
          "y": 375.86,
          "pinned": false
        },
        "term:non-reductive physicalism": {
          "x": 791.62,
          "y": 275.74,
          "pinned": false
        },
        "term:eliminative materialism": {
          "x": 756.11,
          "y": 471.74,
          "pinned": false
        },
        "term:multiple realizability": {
          "x": 581.84,
          "y": 546.79,
          "pinned": false
        },
        "term:idealism": {
          "x": 345.17,
          "y": 455.08,
          "pinned": false
        },
        "term:panpsychism": {
          "x": 292.67,
          "y": 549.29,
          "pinned": false
        },
        "term:neutral monism": {
          "x": 419.37,
          "y": 545.92,
          "pinned": false
        },
        "term:hard problem of consciousness": {
          "x": 240.71,
          "y": 232.69,
          "pinned": false
        },
        "term:qualia": {
          "x": 243.84,
          "y": 74.47,
          "pinned": false
        },
        "term:philosophical zombies": {
          "x": 110.81,
          "y": 73.46,
          "pinned": false
        },
        "term:Mary's Room": {
          "x": 67.53,
          "y": 215.82,
          "pinned": false
        },
        "term:intentionality": {
          "x": 92.04,
          "y": 340.17,
          "pinned": false
        },
        "term:explanatory gap": {
          "x": 357.29,
          "y": 87,
          "pinned": false
        },
        "term:supervenience": {
          "x": 897.05,
          "y": 145.41,
          "pinned": false
        },
        "term:reductive explanation": {
          "x": 445.92,
          "y": 221.88,
          "pinned": false
        },
        "term:combination problem": {
          "x": 214.48,
          "y": 430.16,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3917.43,
        "score": 3917.427352725025
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-25T12:19:35.824Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-mind-and-world",
      "puzzleRevision": "fnv1a32:7e280dfa",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 530,
          "y": 180.23,
          "pinned": true
        },
        "cluster:1": {
          "x": 850.32,
          "y": 349,
          "pinned": true
        },
        "cluster:2": {
          "x": 550.04,
          "y": 529.8,
          "pinned": true
        },
        "cluster:3": {
          "x": 209.68,
          "y": 348,
          "pinned": false
        }
      },
      "bridges": {
        "term:supervenience": {
          "x": 729.96,
          "y": 181.55,
          "pinned": false
        },
        "term:reductive explanation": {
          "x": 555.87,
          "y": 358.72,
          "pinned": false
        },
        "term:combination problem": {
          "x": 330.04,
          "y": 514.45,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "substance dualism",
          "property dualism",
          "interactionism",
          "epiphenomenalism"
        ],
        "cluster:1": [
          "mind-brain identity theory",
          "functionalism",
          "non-reductive physicalism",
          "eliminative materialism",
          "multiple realizability"
        ],
        "cluster:2": [
          "idealism",
          "panpsychism",
          "neutral monism"
        ],
        "cluster:3": [
          "hard problem of consciousness",
          "qualia",
          "philosophical zombies",
          "Mary's Room",
          "intentionality",
          "explanatory gap"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "interactionism",
          "substance dualism",
          "epiphenomenalism",
          "property dualism"
        ],
        "cluster:1": [
          "multiple realizability",
          "non-reductive physicalism",
          "mind-brain identity theory",
          "eliminative materialism",
          "functionalism"
        ],
        "cluster:2": [
          "idealism",
          "neutral monism",
          "panpsychism"
        ],
        "cluster:3": [
          "Mary's Room",
          "explanatory gap",
          "hard problem of consciousness",
          "philosophical zombies",
          "intentionality",
          "qualia"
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
        "totalLength": 1168.8363242634305
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-25T20:51:49.455Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "metaphysics-mind-and-world",
      "puzzleRevision": "fnv1a32:7e280dfa",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:substance dualism": {
          "x": 251.73,
          "y": 143.14
        },
        "term:property dualism": {
          "x": 486.3,
          "y": 104.1
        },
        "term:interactionism": {
          "x": 380.49,
          "y": 204.68
        },
        "term:epiphenomenalism": {
          "x": 150.6,
          "y": 58.01
        },
        "term:mind-brain identity theory": {
          "x": 904.09,
          "y": 360.86
        },
        "term:functionalism": {
          "x": 701.54,
          "y": 335.81
        },
        "term:non-reductive physicalism": {
          "x": 695.89,
          "y": 181.57
        },
        "term:eliminative materialism": {
          "x": 859.06,
          "y": 89.48
        },
        "term:multiple realizability": {
          "x": 945.7,
          "y": 183.09
        },
        "term:idealism": {
          "x": 698.97,
          "y": 554.42
        },
        "term:panpsychism": {
          "x": 909.9,
          "y": 552.85
        },
        "term:neutral monism": {
          "x": 518.59,
          "y": 573.89
        },
        "term:hard problem of consciousness": {
          "x": 483.1,
          "y": 470.26
        },
        "term:qualia": {
          "x": 85.79,
          "y": 548.21
        },
        "term:philosophical zombies": {
          "x": 257.95,
          "y": 314.25
        },
        "term:Mary's Room": {
          "x": 236.98,
          "y": 568.89
        },
        "term:intentionality": {
          "x": 114.1,
          "y": 385.46
        },
        "term:explanatory gap": {
          "x": 403.36,
          "y": 391.52
        },
        "term:supervenience": {
          "x": 658.57,
          "y": 100.76
        },
        "term:reductive explanation": {
          "x": 506.78,
          "y": 285.75
        },
        "term:combination problem": {
          "x": 752.85,
          "y": 462.13
        },
        "cluster:0": {
          "x": 385.41,
          "y": 48.99
        },
        "cluster:1": {
          "x": 843.05,
          "y": 259.66
        },
        "cluster:2": {
          "x": 711.36,
          "y": 648.04
        },
        "cluster:3": {
          "x": 199.84,
          "y": 461.96
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-25T20:51:30.178Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-25T20:50:57.115Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
