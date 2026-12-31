// Generated from content/puzzles/semantics-lexical-relations.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "semantics-lexical-relations",
  "title": "How Words Map Meaning — Lexical Sense Relations and Conceptual Structure",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "semantics-pragmatics"
  },
  "info": {
    "text": "How words anchor their meanings through networks of hierarchy, opposition, domain fields, encyclopedic frames, and cognitive category structure.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 9 (Semantics: the meaning of 'meaning')"
      },
      {
        "title": "Linguistics for Legal Interpretation",
        "author": "Carney, Terrence R.",
        "publisher": "UJ Press",
        "year": "2023",
        "pages": "Chapter 3 (Understanding Word Relations, pp. 43-77)",
        "url": "https://ujonlinepress.uj.ac.za/index.php/ujp/catalog/book/174"
      },
      {
        "title": "Significance in Language",
        "author": "Feist, Jim",
        "publisher": "Routledge",
        "year": "2022",
        "pages": "Chapters 2-3 (Semantic Structure; Senses: Their Types of Meaning)"
      },
      {
        "title": "Compositionality and Concepts in Linguistics and Psychology",
        "author": "Hampton, James A., and Yoad Winter (eds.)",
        "publisher": "Springer",
        "year": "2017",
        "url": "https://link.springer.com/book/10.1007/978-3-319-45977-6"
      },
      {
        "title": "Hypernymy and hyponymy",
        "url": "https://en.wikipedia.org/wiki/Hypernymy_and_hyponymy"
      },
      {
        "title": "Opposite",
        "url": "https://en.wikipedia.org/wiki/Opposite"
      },
      {
        "title": "Lexical semantics",
        "url": "https://en.wikipedia.org/wiki/Lexical_semantics"
      },
      {
        "title": "Prototype theory",
        "url": "https://en.wikipedia.org/wiki/Prototype_theory"
      }
    ]
  },
  "clusters": [
    {
      "id": "hierarchy-and-inclusion",
      "name": "Hierarchy & Inclusion",
      "color": "teal",
      "fact": "Lexical hierarchies organize vocabulary along two distinct vertical axes of inclusion: class membership ('kind of' relations linking hypernyms, hyponyms, and sibling co-hyponyms) and physical composition ('part of' relations linking meronyms to their holonyms).",
      "terms": [
        "hyponymy",
        "meronymy",
        "hypernymy",
        "co-hyponymy",
        "holonymy"
      ],
      "seeds": [
        "hyponymy",
        "meronymy"
      ],
      "termInfo": {
        "co-hyponymy": {
          "text": "The horizontal relation between sibling lexemes that share the same immediate superordinate — such as starling, robin, and penguin as co-hyponyms of bird.",
          "links": [
            {
              "href": "wiki:Hypernymy and hyponymy"
            }
          ]
        },
        "holonymy": {
          "text": "The inverse of meronymy, naming the whole relative to its constituent parts — hand is the holonym of finger, and body is the holonym of arm.",
          "links": [
            {
              "href": "wiki:Meronymy and holonymy"
            }
          ]
        },
        "hypernymy": {
          "text": "The superordinate relation naming a broader inclusive class over its specific members — bird is the hypernym of starling, robin, and ostrich, and poultry is the hypernym of chicken, duck, and goose.",
          "links": [
            {
              "href": "wiki:Hypernymy and hyponymy"
            }
          ]
        },
        "hyponymy": {
          "text": "Specific-to-general class inclusion defined by one-way entailment: 'The cat ate a starling' entails 'The cat ate a bird' in all possible worlds, making starling a hyponym of bird.",
          "links": [
            {
              "href": "wiki:Hypernymy and hyponymy"
            }
          ]
        },
        "meronymy": {
          "text": "A part-whole lexical relation ('X is part of Y', 'Y has X'), such as finger to hand or roof to house — distinct from hyponymy because a tail is part of a dog, whereas a dog is a kind of animal.",
          "links": [
            {
              "href": "wiki:Meronymy and holonymy"
            }
          ]
        }
      },
      "info": {
        "text": "Vertical relations of inclusion in the lexicon, distinguishing taxonomic kind-of hierarchies from part-whole composition.",
        "links": [
          {
            "href": "wiki:Hypernymy and hyponymy"
          }
        ]
      }
    },
    {
      "id": "lexical-oppositions",
      "name": "Lexical Oppositions",
      "color": "blue",
      "fact": "Opposite words are never totally unrelated — they share a conceptual dimension while contrasting in four logically distinct ways: scalar continua, either-or partitions, paired perspectives, and directional reversals.",
      "terms": [
        "gradable antonymy",
        "complementary antonymy",
        "relational converse",
        "reversive"
      ],
      "seeds": [
        "gradable antonymy",
        "complementary antonymy"
      ],
      "termInfo": {
        "complementary antonymy": {
          "text": "Mutually exclusive binary opposites (alive/dead, true/false, employed/unemployed) with no middle ground: negating one entails the other ('not dead' entails 'alive').",
          "links": [
            {
              "href": "wiki:Opposite"
            }
          ]
        },
        "gradable antonymy": {
          "text": "Opposite poles along a shared continuum (long/short, hot/cold) that accept comparatives and degree modifiers: affirming one negates the other, but 'not tall' does not entail 'short'.",
          "links": [
            {
              "href": "wiki:Opposite"
            }
          ]
        },
        "relational converse": {
          "text": "Paired perspective terms describing the same relationship from opposite vantage points, where one implies the other (buy/sell, teacher/pupil, employer/employee, above/below).",
          "links": [
            {
              "href": "wiki:Opposite"
            }
          ]
        },
        "reversive": {
          "text": "Directional opposites in which one term denotes undoing or reversing the change of state or motion denoted by the other (tie/untie, enter/exit, remember/forget).",
          "links": [
            {
              "href": "wiki:Opposite"
            }
          ]
        }
      },
      "info": {
        "text": "Four distinct logical patterns of semantic opposition hidden under the everyday label 'antonym'.",
        "links": [
          {
            "href": "wiki:Opposite"
          }
        ]
      }
    },
    {
      "id": "lexical-networks",
      "name": "Similarity, Fields, and Frames",
      "color": "amber",
      "fact": "Words never live in isolation: lexemes cluster into overlapping fields, diverge subtly in register and grammar as partial synonyms, leave cross-linguistic lexical gaps, and activate rich encyclopedic frames of background knowledge.",
      "terms": [
        "partial synonymy",
        "semantic field",
        "semantic frame",
        "lexical gap"
      ],
      "seeds": [
        "partial synonymy",
        "semantic field"
      ],
      "termInfo": {
        "lexical gap": {
          "text": "An empty cell in a language's semantic field where no single lexeme exists for a concept another language lexicalizes — as French lacks a single word for English shallow (using peu profond) and English lacks a single verb spanning Japanese suu ('smoke' and 'sip').",
          "links": [
            {
              "href": "wiki:Accidental gap"
            }
          ]
        },
        "partial synonymy": {
          "text": "Near-identical words that overlap in core sense but fail total interchangeability in grammar, collocation, or register — conceal cannot replace hide in 'hide and seek' or intransitively, and drunk, wasted, and inebriated split by register.",
          "links": [
            {
              "href": "wiki:Synonym"
            }
          ]
        },
        "semantic field": {
          "text": "A set of interrelated lexemes carving up a shared conceptual domain, such as color vocabularies (English green/blue/grey versus Welsh glas and Russian goluboi/sinii) or cooking verbs.",
          "links": [
            {
              "href": "wiki:Semantic field"
            }
          ]
        },
        "semantic frame": {
          "text": "Charles Fillmore's structured scene of real-world knowledge and participant roles evoked by a word — buy and sell activate a commercial transaction frame, and bachelor presupposes a marriageable-society frame that excludes the Pope.",
          "links": [
            {
              "href": "wiki:Frame semantics (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "Horizontal similarity, domain partitioning, and encyclopedic scene structures across the mental lexicon.",
        "links": [
          {
            "href": "wiki:Lexical semantics"
          }
        ]
      }
    },
    {
      "id": "conceptual-models",
      "name": "Category & Concept Models",
      "color": "magenta",
      "fact": "Semanticists debate how word meanings are represented in the mind: classical componential analysis decomposes lexemes into binary semantic features, whereas prototype theory, family resemblance, and fuzzy boundaries model categories as graded and context-sensitive.",
      "terms": [
        "componential analysis",
        "prototype",
        "semantic feature",
        "family resemblance",
        "fuzzy boundary"
      ],
      "seeds": [
        "componential analysis",
        "prototype"
      ],
      "termInfo": {
        "componential analysis": {
          "text": "Decomposing lexemes into bundles of binary meaning components — such as man as +[HUMAN], +[ADULT], +[MALE] — on the model of phonological distinctive features.",
          "links": [
            {
              "href": "wiki:Componential analysis"
            }
          ]
        },
        "family resemblance": {
          "text": "Wittgenstein's observation (from Philosophical Investigations on the word game) that category members often share an overlapping web of traits rather than a single checklist common to every member.",
          "links": [
            {
              "href": "wiki:Family resemblance"
            }
          ]
        },
        "fuzzy boundary": {
          "text": "Graded, indeterminate borders between neighboring categories — as in Labov's experiments on where cup becomes mug — showing that lexical membership rarely obeys rigid all-or-nothing rules.",
          "links": [
            {
              "href": "wiki:Fuzzy concept"
            }
          ]
        },
        "prototype": {
          "text": "The most typical or representative exemplar of a category (robin over penguin for bird), diagnosed by Radford's 'strictly speaking' test ('Strictly speaking, a penguin is a bird' sounds natural, whereas '?Strictly speaking, a robin is a bird' labors the obvious).",
          "links": [
            {
              "href": "wiki:Prototype theory"
            }
          ]
        },
        "semantic feature": {
          "text": "An atomic meaning component (such as ±[ANIMATE], ±[ADULT], or ±[CAUSE]) used to formalize sense relations and systematic lexical contrasts, though proliferating into ad hoc labels for specific words like assassinate.",
          "links": [
            {
              "href": "wiki:Semantic feature"
            }
          ]
        }
      },
      "info": {
        "text": "Competing models of lexical meaning: necessary-and-sufficient binary features versus graded, prototype-centered categories.",
        "links": [
          {
            "href": "wiki:Prototype theory"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "basic-level-category",
      "term": "basic-level category",
      "clusters": [
        0,
        3
      ],
      "fact": "Vertical lexical taxonomies meet cognitive categorization at the basic-level category: the middle tier (apple, dog, chair) between broad superordinates (fruit) and specialized subordinates (Golden Delicious) is learned first, anchors prototypes, and grounds ordinary meaning.",
      "info": {
        "text": "Eleanor Rosch's cognitively privileged middle tier in a lexical taxonomy — more informative than abstract superordinates and easier to process than specialized subordinates.",
        "links": [
          {
            "href": "wiki:Prototype theory"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "prototype"
      ]
    },
    {
      "id": "metonymy",
      "term": "metonymy",
      "clusters": [
        0,
        2
      ],
      "fact": "Metonymy turns structural associations into referential shorthand — recruiting either a part-whole meronymic link ('my car is empty' for its fuel tank; 'lack of feet' for customers) or a wider semantic frame ('the White House' for the presidency; 'the bottle' for alcohol) to stand for an associated referent.",
      "info": {
        "text": "Referring to one entity by naming a closely associated part, container, place, or institutional symbol within the same conceptual domain.",
        "links": [
          {
            "href": "wiki:Metonymy"
          }
        ]
      },
      "idealTerms": [
        "meronymy",
        "semantic frame"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "markedness",
      "term": "markedness",
      "clusters": [
        1,
        2
      ],
      "fact": "Markedness introduces asymmetry into both antonym pairs and near-synonym fields: in gradable pairs one pole is the neutral default ('How long is it?', '77 years old') while its partner is stylistically marked ('77 years young'), just as core lexemes contrast with register- or attitude-marked near synonyms.",
      "info": {
        "text": "An asymmetry in which one member of a lexical pair or set serves as the neutral default while another carries extra stylistic, register, or scalar specification.",
        "links": [
          {
            "href": "wiki:Markedness"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "gradable antonymy",
        "partial synonymy"
      ]
    }
  ],
  "lenses": [
    {
      "id": "negation-logic",
      "prompt": "Which two kinds of lexical opposition differ specifically in whether negating one term entails the other?",
      "explanation": "Both gradable and complementary antonyms contrast along a single dimension, but they obey different negation logic: negating a complementary ('not dead') entails its opposite ('alive'), whereas negating a gradable antonym ('not tall') leaves a middle range open and does not entail 'short'. Converses describe paired roles in the same situation, and reversives undo an action or state change.",
      "targets": [
        "gradable antonymy",
        "complementary antonymy"
      ],
      "reasons": {
        "complementary antonymy": "Splits a domain into an exclusive binary partition where negating one member entails the other ('not true' entails 'false').",
        "gradable antonymy": "Occupies opposite poles of a continuum where affirming one negates the other, but negating one ('not long') does not entail its opposite ('short')."
      }
    },
    {
      "id": "vertical-inclusion-axes",
      "prompt": "Which four terms name the two distinct vertical axes of lexical inclusion — class membership ('kind of') and physical composition ('part of')?",
      "explanation": "Vertical inclusion splits into two distinct axes: hyponymy and hypernymy express class inclusion ('a starling is a kind of bird'), while meronymy and holonymy express physical part-whole composition ('a finger is part of a hand'). Co-hyponymy is a horizontal sibling relation at the same tier, and basic-level category names a cognitively privileged tier within a taxonomy rather than one of the two inclusion axes themselves.",
      "targets": [
        "hyponymy",
        "hypernymy",
        "meronymy",
        "holonymy"
      ],
      "reasons": {
        "holonymy": "Names the upward direction of physical composition: the whole that contains its meronyms ('hand' relative to 'finger').",
        "hypernymy": "Names the upward direction of class inclusion: the superordinate category enclosing its hyponyms ('bird' relative to 'starling').",
        "hyponymy": "Names the downward direction of class inclusion: a specific member entailed by its superordinate class ('starling' under 'bird').",
        "meronymy": "Names the downward direction of physical composition: a constituent part of a larger whole ('finger' of 'hand')."
      }
    },
    {
      "id": "graded-category-models",
      "prompt": "Which four concepts explain category membership through graded typicality, overlapping traits, indeterminate borders, or cognitively privileged taxonomic tiers (Rosch and Wittgenstein), rather than binary feature checklists?",
      "explanation": "Rosch's prototype theory and Wittgenstein's family resemblance replaced rigid binary checklists (componential analysis and semantic features) with graded typicality, overlapping traits, fuzzy category borders, and the cognitively privileged basic-level tier. Semantic frames capture encyclopedic background scenes and roles rather than graded typicality structure.",
      "targets": [
        "prototype",
        "family resemblance",
        "fuzzy boundary",
        "basic-level category"
      ],
      "reasons": {
        "basic-level category": "Names Rosch's cognitively privileged middle taxonomic tier ('apple', 'chair') where prototypes anchor and ordinary-meaning categorization operates.",
        "family resemblance": "Wittgenstein's model in which category members (such as different 'games') cohere via overlapping webs of traits rather than one universal checklist.",
        "fuzzy boundary": "Captures the graded, indeterminate transition zones between neighboring categories (such as Labov's cup-to-mug boundary) that rigid checklists cannot draw cleanly.",
        "prototype": "Names the best or most typical exemplar around which graded category membership is organized ('robin' over 'penguin' for 'bird')."
      }
    },
    {
      "id": "asymmetry-and-association",
      "prompt": "Which three concepts capture how speakers rely on a neutral-versus-marked default asymmetry, referential shorthand via an associated entity, or an entire background scene evoked by one word?",
      "explanation": "All three concepts show meaning operating through structured asymmetries or real-world associations: markedness treats one pole or register choice as the neutral default against a marked alternative; metonymy uses a contiguous part or symbol as referential shorthand; and a semantic frame invokes an entire scene of encyclopedic roles behind a single word. Meronymy by itself is a literal part-whole relation, and a semantic field maps the lexical inventory of a domain rather than an encyclopedic scenario.",
      "targets": [
        "markedness",
        "metonymy",
        "semantic frame"
      ],
      "reasons": {
        "markedness": "Captures default-versus-marked asymmetries across gradable antonyms ('How long?' vs. 'How short?') and register-differentiated near synonyms.",
        "metonymy": "Uses a closely associated part, container, or institutional symbol ('the White House', 'the bottle') as referential shorthand for another entity.",
        "semantic frame": "Invokes an entire structured scene of encyclopedic roles and expectations (such as a commercial transaction or marriage eligibility) from a single word."
      }
    },
    {
      "id": "entailment-tested-relations",
      "prompt": "Which three sense relations are formally diagnosed by how sentences containing them entail each other — one-way specific-to-general entailment, bidirectional negation entailment, and scalar negation that fails to entail the opposite?",
      "explanation": "Truth-conditional entailment separates three core sense relations across hierarchy and opposition: hyponymy holds by one-way class entailment ('ate a starling' entails 'ate a bird'), complementary antonymy by bidirectional negation entailment ('not dead' entails 'alive'), and gradable antonymy by asymmetric entailment where affirming one pole negates the other but 'not tall' does not entail 'short'. Hypernymy names the entailed superordinate rather than the downward specific-to-general relation, and relational converses swap paired perspectives rather than testing negation.",
      "targets": [
        "hyponymy",
        "complementary antonymy",
        "gradable antonymy"
      ],
      "reasons": {
        "complementary antonymy": "Diagnosed by bidirectional negation entailment: negating either term entails the other ('not dead' entails 'alive') with no middle ground.",
        "gradable antonymy": "Diagnosed by asymmetric scalar entailment: affirming one pole entails negating the other, but negating one ('not tall') does not entail its opposite ('short').",
        "hyponymy": "Diagnosed by one-way specific-to-general entailment across all possible worlds ('The cat ate a starling' entails 'The cat ate a bird', but not vice versa)."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "semantics-sentence-meaning",
        "reason": "Move from word-level sense networks to how words combine into sentences, thematic roles, truth conditions, and structural ambiguity."
      },
      {
        "id": "meaning-beyond-words",
        "reason": "See how context-dependent pragmatic inference (implicature, speech acts, deixis, presupposition) layers atop the lexical meanings mapped here."
      },
      {
        "id": "homonyms-in-context",
        "reason": "Compare lexical sense networks with form-overlap diagnostics (homonymy, polysemy, homophony, and contextual disambiguation)."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Words Live in Networks, Not Boxes",
    "summary": "How lexical semantics maps word meaning through taxonomic and part-whole hierarchies, four logical types of opposition, semantic fields and Fillmore's frames, and the debate between binary semantic features and prototype-centered categories.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Native speakers can usually judge grammatical form with ease — everyone knows *I readed* is not English — yet ask two speakers to define an everyday word like *cup* or *game*, and certainty dissolves. Leonard Bloomfield called the statement of meanings \"the weak point in language study.\" Because definitions in isolation are slippery, lexical semanticists study a word's **sense** by mapping its systematic relationships to other words in the mental lexicon and by asking how speakers mentally organize categories.\r\n\r\n## Vertical Axes: Kinds and Parts\r\n\r\nTwo distinct hierarchies run vertically through any vocabulary. The first is taxonomic class inclusion: **hyponymy** links a specific term (*starling*) to a broader superordinate class, its **hypernym** (*bird*), with sibling terms at the same tier forming **co-hyponyms** (*starling*, *robin*, *penguin*). Hyponymy is defined by one-way entailment across all possible worlds: if *the cat ate a starling* is true, *the cat ate a bird* must be true, though not the reverse. Courts rely on this logic when interpreting statutory lists like \"chicken, duck, goose, turkey ... or any other bird,\" where the superordinate *poultry* constrains what counts as a valid hyponym.\r\n\r\nThe second vertical axis is physical composition: **meronymy** expresses a part-whole relationship (*finger* to *hand*, *roof* to *house*), with the whole named the **holonym**. The two axes are easily confused but logically separate: a dog is a *kind* of animal (hyponymy), not a part of one, whereas a tail is a *part* of a dog (meronymy). Meronymy also admits optional parts — *eyes* are necessary to a *face*, whereas a *yard* is not necessary to a *house*.\r\n\r\n## Four Logics of Opposition\r\n\r\nEveryday speech lumps every contrast under \"antonym,\" hiding four distinct logical relationships that all depend on sharing a common dimension first (*hot* and *cold* both share temperature). **Gradable antonyms** (*long*/*short*, *tall*/*short*) sit at opposite poles of a continuum: affirming one negates the other, yet negating one does not entail the other (*not tall* leaves room for medium height). They also show **markedness**, with one neutral default pole (*How long is it?*, *20 miles long*) and one stylistically marked pole — the asymmetry behind comedian Joan Rivers's retort when introduced as \"77 years young\": \"And here's Vanessa Feltz and she's 350 pounds thin.\"\r\n\r\nBy contrast, **complementary antonyms** (*alive*/*dead*, *true*/*false*, *employed*/*unemployed*) split a domain into two mutually exclusive halves with no middle ground: *not dead* entails *alive*. **Relational converses** (*buy*/*sell*, *teacher*/*pupil*, *employer*/*employee*, *above*/*below*) describe the exact same relation from opposite perspectives, so the existence of one entails the other. Finally, **reversives** (*tie*/*untie*, *enter*/*exit*, *remember*/*forget*) name directional undoing of a motion or state change rather than simple negation.\r\n\r\n## Similarity, Fields, Frames, and Metonymy\r\n\r\nJust as pure opposition splits into finer types, absolute synonymy is vanishingly rare. Almost all synonyms are **partial synonyms** whose interchangeability breaks down in syntax, collocation, or register: *conceal* can substitute for *hide* in *hide the truth*, yet *conceal* cannot be used intransitively (*the kids are concealing in the cupboard*) and no child plays *conceal and seek*. Likewise, *drunk*, *wasted*, and *inebriated* share a core sense while marking conversational, informal, and formal registers.\r\n\r\nAt a wider scale, lexemes partition shared conceptual domains into **semantic fields** that never align one-to-one across languages: Welsh *glas* spans parts of English *green*, *blue*, and *grey*; Russian splits English *blue* into *goluboi* (light) and *sinii* (dark). Where one language lacks a single lexeme for a concept another lexicalizes — French using *peu profond* for *shallow*, or English lacking a single verb covering Japanese *suu* ('to smoke' and 'to sip') — linguists identify a **lexical gap**.\r\n\r\nCharles Fillmore's **semantic frames** show that words also invoke structured scenes of encyclopedic background knowledge: *buy*, *sell*, *price*, and *interest* all presuppose a commercial transaction frame, and *bachelor* presupposes a social frame of marriage eligibility that explains why speakers do not call the Pope a bachelor. When speakers use one closely linked element as referential shorthand for another — recruiting either a part-whole meronym (*my car is empty* for its tank, *a lack of feet* for customers) or a frame-associated symbol (*the White House* for the presidency, *the bottle* for alcohol) — the device is **metonymy**.\r\n\r\n## Features Versus Prototypes\r\n\r\nHow are these lexical meanings stored in the mind? **Componential analysis**, modeled on phonological distinctive features, decomposes lexemes into binary **semantic features** (`man` = `+[HUMAN]`, `+[ADULT]`, `+[MALE]`), neatly capturing hyponymy (a hyponym adds features to its hypernym) and proportional pairs (*dog/puppy*, *woman/girl*). Yet feature checklists soon run out of universal primes: distinguishing *assassinate* from *kill* forces ad hoc features like `+[IMPORTANT PUBLIC FIGURE]`, and rigid Aristotelian checklists struggle to decide whether a bar stool is a *chair*.\r\n\r\nExperiments by Brent Berlin, Paul Kay, William Labov, and Eleanor Rosch — alongside Ludwig Wittgenstein's analysis of *game* — led to a graded cognitive model. Categories are organized around **prototypes**, their best exemplars (*robin* over *penguin* for *bird*), diagnosed by Radford's \"strictly speaking\" test: *Strictly speaking, a penguin is a bird* sounds natural, whereas *Strictly speaking, a robin is a bird* labors the obvious. Members hold together through **family resemblance** across **fuzzy boundaries** (*cup* shading into *mug*), and vertical taxonomies pivot around a cognitively privileged **basic-level category** (*apple*, *dog*, *chair*) — the middle tier children learn first, speakers use most often, and courts treat as ordinary meaning.\r\n\r\n::: {.note .insight}\r\nWord meaning is neither a sealed dictionary box nor a free-for-all: lexemes take their shape from vertical hierarchies, logical oppositions, cultural fields and frames, and prototype-centered categories with fuzzy edges.\r\n:::"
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
      "puzzleId": "semantics-lexical-relations",
      "puzzleRevision": "fnv1a32:e38f8a1a",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:hyponymy": {
          "x": 205.63,
          "y": 414.67,
          "pinned": false
        },
        "term:meronymy": {
          "x": 171.01,
          "y": 322.57,
          "pinned": false
        },
        "term:hypernymy": {
          "x": 105.17,
          "y": 399.87,
          "pinned": false
        },
        "term:co-hyponymy": {
          "x": 252.06,
          "y": 512.01,
          "pinned": false
        },
        "term:holonymy": {
          "x": 145.93,
          "y": 492.88,
          "pinned": false
        },
        "term:gradable antonymy": {
          "x": 573.91,
          "y": 268.83,
          "pinned": false
        },
        "term:complementary antonymy": {
          "x": 634.95,
          "y": 109.26,
          "pinned": false
        },
        "term:relational converse": {
          "x": 734.78,
          "y": 255.6,
          "pinned": false
        },
        "term:reversive": {
          "x": 657.83,
          "y": 367.97,
          "pinned": false
        },
        "term:partial synonymy": {
          "x": 375.25,
          "y": 210.34,
          "pinned": false
        },
        "term:semantic field": {
          "x": 409.97,
          "y": 72.13,
          "pinned": false
        },
        "term:semantic frame": {
          "x": 233.34,
          "y": 223.19,
          "pinned": false
        },
        "term:lexical gap": {
          "x": 288.77,
          "y": 109.21,
          "pinned": false
        },
        "term:componential analysis": {
          "x": 529.85,
          "y": 430.63,
          "pinned": false
        },
        "term:prototype": {
          "x": 451.31,
          "y": 311.74,
          "pinned": false
        },
        "term:semantic feature": {
          "x": 426.08,
          "y": 558.33,
          "pinned": false
        },
        "term:family resemblance": {
          "x": 686.93,
          "y": 497.81,
          "pinned": false
        },
        "term:fuzzy boundary": {
          "x": 566.12,
          "y": 584.66,
          "pinned": false
        },
        "term:basic-level category": {
          "x": 340.59,
          "y": 396.36,
          "pinned": false
        },
        "term:metonymy": {
          "x": 117.27,
          "y": 240.14,
          "pinned": false
        },
        "term:markedness": {
          "x": 495.55,
          "y": 161.31,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3230.94,
        "score": 3230.9404017288407
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-21T12:14:17.600Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "semantics-lexical-relations",
      "puzzleRevision": "fnv1a32:e38f8a1a",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 534.01,
          "y": 171.99,
          "pinned": true
        },
        "cluster:1": {
          "x": 885.11,
          "y": 351.01,
          "pinned": true
        },
        "cluster:2": {
          "x": 530,
          "y": 505.98,
          "pinned": false
        },
        "cluster:3": {
          "x": 188.91,
          "y": 348,
          "pinned": true
        }
      },
      "bridges": {
        "term:basic-level category": {
          "x": 270.3,
          "y": 172.85,
          "pinned": false
        },
        "term:metonymy": {
          "x": 530,
          "y": 348,
          "pinned": false
        },
        "term:markedness": {
          "x": 700.92,
          "y": 442.3,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "hyponymy",
          "meronymy",
          "hypernymy",
          "co-hyponymy",
          "holonymy"
        ],
        "cluster:1": [
          "gradable antonymy",
          "complementary antonymy",
          "relational converse",
          "reversive"
        ],
        "cluster:2": [
          "partial synonymy",
          "semantic field",
          "semantic frame",
          "lexical gap"
        ],
        "cluster:3": [
          "componential analysis",
          "prototype",
          "semantic feature",
          "family resemblance",
          "fuzzy boundary"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "holonymy",
          "hypernymy",
          "co-hyponymy",
          "hyponymy",
          "meronymy"
        ],
        "cluster:1": [
          "reversive",
          "complementary antonymy",
          "relational converse",
          "gradable antonymy"
        ],
        "cluster:2": [
          "semantic frame",
          "partial synonymy",
          "semantic field",
          "lexical gap"
        ],
        "cluster:3": [
          "prototype",
          "semantic feature",
          "componential analysis",
          "family resemblance",
          "fuzzy boundary"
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
        "totalLength": 653.3310658459234
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:52:51.346Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "semantics-lexical-relations",
      "puzzleRevision": "fnv1a32:e38f8a1a",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:hyponymy": {
          "x": 732.62,
          "y": 52
        },
        "term:meronymy": {
          "x": 538.13,
          "y": 216.35
        },
        "term:hypernymy": {
          "x": 478.08,
          "y": 52
        },
        "term:co-hyponymy": {
          "x": 780.46,
          "y": 147.89
        },
        "term:holonymy": {
          "x": 692.79,
          "y": 220.14
        },
        "term:gradable antonymy": {
          "x": 932.44,
          "y": 591.59
        },
        "term:complementary antonymy": {
          "x": 915.69,
          "y": 283.38
        },
        "term:relational converse": {
          "x": 756,
          "y": 345.67
        },
        "term:reversive": {
          "x": 991.71,
          "y": 405.65
        },
        "term:partial synonymy": {
          "x": 634.89,
          "y": 419.2
        },
        "term:semantic field": {
          "x": 647.39,
          "y": 628
        },
        "term:semantic frame": {
          "x": 346.08,
          "y": 470.29
        },
        "term:lexical gap": {
          "x": 381.57,
          "y": 629.35
        },
        "term:componential analysis": {
          "x": 96.07,
          "y": 430.65
        },
        "term:prototype": {
          "x": 317.31,
          "y": 230.21
        },
        "term:semantic feature": {
          "x": 279.48,
          "y": 387.03
        },
        "term:family resemblance": {
          "x": 179.8,
          "y": 115.29
        },
        "term:fuzzy boundary": {
          "x": 447.92,
          "y": 311.11
        },
        "term:basic-level category": {
          "x": 418.27,
          "y": 150.56
        },
        "term:metonymy": {
          "x": 598.59,
          "y": 320.13
        },
        "term:markedness": {
          "x": 720.42,
          "y": 538.58
        },
        "cluster:0": {
          "x": 601.36,
          "y": 106.13
        },
        "cluster:1": {
          "x": 889.86,
          "y": 482.62
        },
        "cluster:2": {
          "x": 525.66,
          "y": 529.4
        },
        "cluster:3": {
          "x": 190.68,
          "y": 301.47
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:52:29.053Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-27T09:52:03.335Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
