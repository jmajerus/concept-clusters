// Generated from content/puzzles/semantics-sentence-meaning.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "semantics-sentence-meaning",
  "title": "How Sentences Build Meaning — Thematic Roles, Compositionality, and Truth",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "semantics-pragmatics"
  },
  "info": {
    "text": "How words assemble into sentence meaning: thematic participant roles, compositional rules and their limits, truth-conditional relations, structural and scalar indeterminacy, and non-propositional layers.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 9 (Semantics: the meaning of 'meaning') and Chapter 10 (Pragmatics: saying what you mean)"
      },
      {
        "title": "Linguistics for Legal Interpretation",
        "author": "Carney, Terrence R.",
        "publisher": "UJ Press",
        "year": "2023",
        "pages": "Chapter 2 (Understanding Meaning, pp. 19-40)",
        "url": "https://ujonlinepress.uj.ac.za/index.php/ujp/catalog/book/174"
      },
      {
        "title": "Compositionality and Concepts in Linguistics and Psychology",
        "author": "Hampton, James A., and Yoad Winter (eds.)",
        "publisher": "Springer",
        "year": "2017",
        "pages": "Introduction and Chapter 8 (Lai et al., Complement Coercion)",
        "url": "https://link.springer.com/book/10.1007/978-3-319-45977-6"
      },
      {
        "title": "Generative Grammar: An Introductory Handbook",
        "author": "Sasi, M. M.",
        "year": "2025",
        "pages": "Chapter V (Theta Theory, pp. 98-103)"
      },
      {
        "title": "Significance in Language",
        "author": "Feist, Jim",
        "publisher": "Routledge",
        "year": "2022",
        "pages": "Chapter 3 (Senses: Their Types of Meaning)"
      },
      {
        "title": "Theta role",
        "url": "https://en.wikipedia.org/wiki/Theta_role"
      },
      {
        "title": "Principle of compositionality",
        "url": "https://en.wikipedia.org/wiki/Principle_of_compositionality"
      },
      {
        "title": "Truth-conditional semantics",
        "url": "https://en.wikipedia.org/wiki/Truth-conditional_semantics"
      },
      {
        "title": "Syntactic ambiguity",
        "url": "https://en.wikipedia.org/wiki/Syntactic_ambiguity"
      },
      {
        "title": "Connotation",
        "url": "https://en.wikipedia.org/wiki/Connotation"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Chalker, Sylvia, and Edmund Weiner",
        "publisher": "Oxford University Press",
        "year": "1994"
      },
      {
        "title": "Decision 5 StR 71/15 (30 June 2015)",
        "author": "Bundesgerichtshof (German Federal Court of Justice)",
        "year": "2015",
        "url": "https://hrr-strafrecht.de/hrr/5/15/5-71-15.pdf"
      }
    ]
  },
  "clusters": [
    {
      "id": "thematic-roles",
      "name": "Thematic Roles",
      "color": "teal",
      "fact": "Predicates assign semantic participant roles (theta roles) to their arguments — distinguishing who deliberately acts, who feels or perceives, what is affected or moved, what tool is used, and the origin and destination of transfer, regardless of grammatical subject or object position.",
      "terms": [
        "agent",
        "patient",
        "theme",
        "experiencer",
        "instrument",
        "goal",
        "source"
      ],
      "seeds": [
        "agent",
        "patient"
      ],
      "termInfo": {
        "agent": {
          "text": "The deliberate, volitional initiator who performs an action — such as 'the boy' in 'The boy hit the girl' or 'Joseph' in 'Joseph rushed towards the hospital'.",
          "links": [
            {
              "href": "wiki:Agent (grammar)"
            }
          ]
        },
        "experiencer": {
          "text": "An animate participant who undergoes a perception, emotion, or mental state without deliberately initiating an action — such as 'John' in 'John likes gardening' or 'the man' in 'The man believed in God'.",
          "links": [
            {
              "href": "wiki:Thematic relation"
            }
          ]
        },
        "goal": {
          "text": "The destination or recipient toward which an action or entity moves — such as 'the hospital' in 'Joseph rushed towards the hospital' or 'the beggar' in 'John gave the beggar some money'.",
          "links": [
            {
              "href": "wiki:Thematic relation"
            }
          ]
        },
        "instrument": {
          "text": "The tool or means by which an action is carried out — such as 'the key' in 'She opened the door with the key' or 'The key opened the door'.",
          "links": [
            {
              "href": "wiki:Thematic relation"
            }
          ]
        },
        "patient": {
          "text": "The entity directly affected, acted upon, or altered by an event — such as 'the girl' in 'The boy hit the girl'.",
          "links": [
            {
              "href": "wiki:Patient (grammar)"
            }
          ]
        },
        "source": {
          "text": "The origin or starting point from which an entity moves or is transferred — such as 'a supermarket' in 'Sali bought her cosmetics from a supermarket'.",
          "links": [
            {
              "href": "wiki:Thematic relation"
            }
          ]
        },
        "theme": {
          "text": "The entity that is moved, located, or perceived without undergoing direct physical change — such as 'the bird' in 'The child noticed the bird' or 'some money' in 'Raju gave some money to his grandmother'.",
          "links": [
            {
              "href": "wiki:Thematic relation"
            }
          ]
        }
      },
      "info": {
        "text": "Semantic participant roles assigned by verbs to their arguments to encode who does what to whom in an event.",
        "links": [
          {
            "href": "wiki:Theta role"
          }
        ]
      }
    },
    {
      "id": "composition-and-limits",
      "name": "Compositionality & Its Limits",
      "color": "blue",
      "fact": "Sentence semantics starts from the principle of compositionality — building complex meanings from parts and syntax — yet natural language tests that principle through non-compositional idioms, type-shifting complement coercion, and semantic anomalies where meanings clash.",
      "terms": [
        "principle of compositionality",
        "idiom",
        "complement coercion",
        "semantic anomaly"
      ],
      "seeds": [
        "principle of compositionality",
        "idiom"
      ],
      "termInfo": {
        "complement coercion": "A process, classically analyzed as semantic type-shifting, triggered when an aspectual verb expecting an event combines with an entity noun phrase — as 'John began the book' is construed as 'began reading (or writing) the book', incurring measurable reading-time and cortical processing cost.",
        "idiom": {
          "text": "A phrasal lexeme whose conventional meaning cannot be computed from its component words — such as 'kick the bucket' meaning 'to die'.",
          "links": [
            {
              "href": "wiki:Idiom"
            }
          ]
        },
        "principle of compositionality": {
          "text": "The foundational semantic principle (associated with Frege and Montague) that the meaning of a complex expression is determined by the meanings of its parts and the syntactic rules combining them.",
          "links": [
            {
              "href": "wiki:Principle of compositionality"
            }
          ]
        },
        "semantic anomaly": {
          "text": "A syntactically grammatical sentence whose combined lexical meanings clash with semantic requirements — such as 'The pelican read the newspaper' or 'He severed the water'.",
          "links": [
            {
              "href": "wiki:Selection (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "How complex meanings assemble from words and syntax, and where strict literal composition bends or fails.",
        "links": [
          {
            "href": "wiki:Principle of compositionality"
          }
        ]
      }
    },
    {
      "id": "sentential-truth-relations",
      "name": "Truth-Conditional Sentence Relations",
      "color": "amber",
      "fact": "Declarative sentences express truth-evaluable propositions whose logical relationships — shared truth conditions in paraphrase, necessary truth in tautology, and inescapable falsity in contradiction — can be mapped independently of particular conversational settings.",
      "terms": [
        "truth conditions",
        "contradiction",
        "paraphrase",
        "tautology",
        "proposition"
      ],
      "seeds": [
        "truth conditions",
        "contradiction"
      ],
      "termInfo": {
        "contradiction": {
          "text": "A sentence or pair of sentences whose truth conditions clash so that it cannot be true in any situation — such as 'This bachelor is married' or asserting 'John is alive' and 'John is dead' simultaneously.",
          "links": [
            {
              "href": "wiki:Contradiction"
            }
          ]
        },
        "paraphrase": {
          "text": "Two distinct sentences that share identical truth conditions (mutual entailment), expressing the same core proposition in different words or grammatical structures.",
          "links": [
            {
              "href": "wiki:Paraphrase"
            }
          ]
        },
        "proposition": {
          "text": "The abstract, truth-evaluable semantic content shared across different sentences or clause moods — 'You will go home', 'Go home!', and 'Are you going home?' all share the same propositional core.",
          "links": [
            {
              "href": "wiki:Proposition"
            }
          ]
        },
        "tautology": {
          "text": "A sentence guaranteed to be true solely by its linguistic form and meaning regardless of empirical facts — such as 'Business is business' or 'Either it is raining or it is not raining'.",
          "links": [
            {
              "href": "wiki:Tautology (language)"
            }
          ]
        },
        "truth conditions": {
          "text": "The exact state of affairs that must obtain in the world for a declarative sentence to be true — the foundation of formal sentential semantics.",
          "links": [
            {
              "href": "wiki:Truth condition"
            }
          ]
        }
      },
      "info": {
        "text": "Logical and truth-conditional properties linking whole declarative sentences and the propositions they express.",
        "links": [
          {
            "href": "wiki:Truth-conditional semantics"
          }
        ]
      }
    },
    {
      "id": "sentential-indeterminacy",
      "name": "Ambiguity & Vagueness",
      "color": "magenta",
      "fact": "Sentences fail to yield a single sharp meaning for two fundamentally different reasons: ambiguity offers two or more distinct readings via syntactic attachment or operator scope, whereas vagueness offers a single reading with fuzzy, continuum-like borders.",
      "terms": [
        "structural ambiguity",
        "vagueness",
        "scope ambiguity"
      ],
      "seeds": [
        "structural ambiguity",
        "vagueness"
      ],
      "termInfo": {
        "scope ambiguity": {
          "text": "Multiple readings arising from how quantifiers, negation, or focus adverbs take scope over a clause — compare 'John eats breakfast on Mondays only', 'On Mondays, John eats breakfast only', and 'Only John eats breakfast on Mondays'.",
          "links": [
            {
              "href": "wiki:Scope (formal semantics)"
            }
          ]
        },
        "structural ambiguity": {
          "text": "Multiple meanings produced by competing syntactic groupings of the exact same words — as 'John shoots [the man with the gun]' differs from 'John shoots the man [with the gun]'.",
          "links": [
            {
              "href": "wiki:Syntactic ambiguity"
            }
          ]
        },
        "vagueness": {
          "text": "A single interpretation with fuzzy, continuum-like borders ('tall', 'child', or whether cremated dental gold counts as 'ashes') that context alone cannot neatly resolve into discrete alternatives.",
          "links": [
            {
              "href": "wiki:Vagueness"
            }
          ]
        }
      },
      "info": {
        "text": "Sentence-level sources of interpretive indeterminacy: structural attachment, operator scope, and continuum-like vagueness.",
        "links": [
          {
            "href": "wiki:Syntactic ambiguity"
          }
        ]
      }
    },
    {
      "id": "non-propositional-meaning",
      "name": "Non-Propositional Meaning",
      "color": "olive",
      "fact": "Much of human language operates outside truth-conditional evaluation: connotation colors words with cultural attitudes, expressive meaning signals speaker feeling, and phatic communion sustains social bonds without conveying factual claims.",
      "terms": [
        "connotation",
        "expressive meaning",
        "phatic communion"
      ],
      "seeds": [
        "connotation",
        "expressive meaning"
      ],
      "termInfo": {
        "connotation": {
          "text": "Cultural, evaluative, or emotional associations layered atop literal denotation — as 'liberal' carries contrasting evaluative charges across British English, American English, and French 'libéral'.",
          "links": [
            {
              "href": "wiki:Connotation"
            }
          ]
        },
        "expressive meaning": "Affective or attitudinal meaning signaling a speaker's feelings or incredulity rather than truth-evaluable facts — such as 'Good grief!' or stressed 'He's running for PRESIDENT?!'.",
        "phatic communion": {
          "text": "Socially oriented utterances ('How are you?', 'Good morning!') whose primary job is signaling community membership and keeping social channels open rather than transmitting factual propositions.",
          "links": [
            {
              "href": "wiki:Phatic expression"
            }
          ]
        }
      },
      "info": {
        "text": "Evaluative, affective, and social layers of meaning that cannot be reduced to true-or-false propositions.",
        "links": [
          {
            "href": "wiki:Connotation"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "theta-criterion",
      "term": "theta criterion",
      "clusters": [
        0,
        1
      ],
      "fact": "The theta criterion enforces a one-to-one mapping between arguments and thematic roles: leaving an obligatory role unfilled (*The magician opened) yields ungrammaticality, while giving a role to an incompatible argument ('The desk smiled') leaves a grammatical sentence that is semantically anomalous.",
      "info": {
        "text": "The generative-grammar constraint requiring every argument to receive one and only one thematic role, and every thematic role in a verb's grid to be assigned to one argument.",
        "links": [
          {
            "href": "wiki:Theta criterion"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "semantic anomaly"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "logical-form",
      "term": "logical form",
      "clusters": [
        1,
        3
      ],
      "fact": "Because compositional meaning depends on hierarchical structure rather than flat word strings, logical form supplies the disambiguated structural representation that separates competing syntactic attachments and quantifier scopes for interpretation.",
      "info": {
        "text": "The level of grammatical representation that makes syntactic grouping and quantifier/operator scope explicit for compositional semantic interpretation.",
        "links": [
          {
            "href": "wiki:Logical form (linguistics)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "principle of compositionality",
        "scope ambiguity"
      ]
    },
    {
      "id": "graded-truth",
      "term": "graded truth",
      "clusters": [
        2,
        3
      ],
      "fact": "Classical truth conditions divide propositions sharply into true or false, whereas vagueness creates borderline cases ('tall', 'wooden bike', or whether cremated dental gold counts as 'ashes') where speakers assign graded truth rather than binary verdicts.",
      "info": {
        "text": "Degrees of truth between strictly true and strictly false that emerge when vague predicates or typicality effects meet truth-value judgments.",
        "links": [
          {
            "href": "wiki:Fuzzy logic"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "truth conditions",
        "vagueness"
      ]
    },
    {
      "id": "denotation",
      "term": "denotation",
      "clusters": [
        2,
        4
      ],
      "fact": "Denotation anchors the literal, world-directed core that fixes a sentence's truth conditions, serving as the neutral baseline against which connotation, expressive tone, and phatic rituals layer evaluative or social meaning without altering literal truth.",
      "info": {
        "text": "The literal, descriptive link between a linguistic expression and the entities or states of affairs it picks out, grounding truth-conditional meaning.",
        "links": [
          {
            "href": "wiki:Denotation"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "truth conditions",
        "connotation"
      ]
    }
  ],
  "lenses": [
    {
      "id": "volition-vs-experience",
      "prompt": "Which two thematic roles distinguish an animate participant who deliberately initiates an action from an animate participant who passively feels, perceives, or holds a mental state?",
      "explanation": "Both agent and experiencer are typically animate participants, and both frequently appear as grammatical subjects, but they play opposite semantic parts: an agent deliberately initiates an action ('The boy hit the girl'), whereas an experiencer passively feels, perceives, or holds a mental state ('John likes gardening'). Patient and theme need not be animate and are acted upon or moved, while source, goal, and instrument mark paths or tools.",
      "targets": [
        "agent",
        "experiencer"
      ],
      "reasons": {
        "agent": "Names the deliberate, volitional initiator who performs an action ('the boy' in 'The boy hit the girl').",
        "experiencer": "Names the animate participant who undergoes a perception, emotion, or mental state without deliberately initiating an action ('John' in 'John likes gardening')."
      }
    },
    {
      "id": "transfer-endpoints",
      "prompt": "Which two thematic roles name the starting origin and the ending destination (or recipient) of a movement or transfer event?",
      "explanation": "Source and goal define the two endpoints of a directional path or transfer: source is where the entity moves from ('from a supermarket'), and goal is where it moves to or who receives it ('towards the hospital', 'to the beggar'). Theme names the entity traveling along the path rather than an endpoint, and instrument names the tool used.",
      "targets": [
        "source",
        "goal"
      ],
      "reasons": {
        "goal": "Names the destination or recipient toward which an action or entity moves ('towards the hospital', 'to the beggar').",
        "source": "Names the origin or starting point from which an entity moves or is transferred ('from a supermarket')."
      }
    },
    {
      "id": "form-fixed-truth",
      "prompt": "Which two sentential relations have truth values fixed purely by linguistic form and meaning — always true or always false regardless of empirical facts?",
      "explanation": "Tautologies are guaranteed true and contradictions are guaranteed false purely by linguistic form and meaning, independent of empirical facts. Paraphrase relates two sentences that share contingent truth conditions (both true or both false together), while semantic anomaly fails semantic coherence rather than having a logically fixed truth value.",
      "targets": [
        "tautology",
        "contradiction"
      ],
      "reasons": {
        "contradiction": "Guaranteed false in every possible world because its truth conditions clash ('This bachelor is married').",
        "tautology": "Guaranteed true in every possible world by linguistic form alone ('Business is business'; 'Either it is raining or it is not raining')."
      }
    },
    {
      "id": "beyond-literal-composition",
      "prompt": "Which three concepts operate outside straightforward word-by-word truth-conditional composition — an unanalyzable phrasal unit, an entity-to-event type-shifting inference, and a social pleasantry conveying no factual claim?",
      "explanation": "All three concepts show meaning escaping straightforward word-by-word truth-conditional computation: an idiom stores an unanalyzable phrasal sense ('kick the bucket'), complement coercion inserts an unstated event via type-shifting ('John began the book'), and phatic communion ('How are you?') maintains social rapport without making a factual proposition. Expressive meaning and connotation add affective or evaluative layers rather than matching these three mechanisms.",
      "targets": [
        "idiom",
        "complement coercion",
        "phatic communion"
      ],
      "reasons": {
        "complement coercion": "Rescues a verb-complement mismatch ('John began the book') by coercing an entity noun phrase into an inferred event ('began reading/writing the book').",
        "idiom": "Stores a conventional phrasal meaning ('kick the bucket' = 'to die') that cannot be computed compositionally from its individual words.",
        "phatic communion": "Uses ritual utterances ('How are you?', 'Good morning!') to maintain social bonds rather than transmit truth-evaluable propositional content."
      }
    },
    {
      "id": "hierarchical-ambiguity-and-lf",
      "prompt": "Which three concepts specifically arise when a single surface sentence admits multiple syntactic-attachment or operator-hierarchy readings, or name the formal representational level that disambiguates them?",
      "explanation": "Structural ambiguity (competing phrase attachments like 'shoots [the man with the gun]' vs. 'shoots the man [with the gun]') and scope ambiguity (competing quantifier or adverb hierarchies) both arise when one surface string maps onto multiple hierarchical readings; logical form is the formal representation that separates and disambiguates those readings for compositional interpretation. Vagueness involves fuzzy borders on a single reading rather than multiple hierarchical structures.",
      "targets": [
        "structural ambiguity",
        "scope ambiguity",
        "logical form"
      ],
      "reasons": {
        "logical form": "Provides the disambiguated structural representation that makes syntactic grouping and quantifier scope explicit for compositional interpretation.",
        "scope ambiguity": "Arises when quantifiers, negation, or focus adverbs ('only', 'every', 'some') can take scope over different parts of a single clause.",
        "structural ambiguity": "Arises when one string of words allows competing syntactic bracketings ('the man with the gun' as object modifier vs. instrument adjunct)."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "semantics-lexical-relations",
        "reason": "Step down to word-level sense relations (hyponymy, antonyms, frames, prototypes) before words combine into propositions."
      },
      {
        "id": "pragmatics-interaction-and-politeness",
        "reason": "Move from sentence-level truth conditions to how speakers manage face, relevance, and turn-taking in live conversation."
      },
      {
        "id": "meaning-beyond-words",
        "reason": "Explore how Gricean implicature, speech acts, deixis, and presupposition layer context-bound meaning onto the propositions built here."
      },
      {
        "id": "syntax-valency-and-clauses",
        "reason": "See the grammar underneath: how a predicator's valency sets the arguments that thematic roles then label."
      },
      {
        "id": "sense-and-reference",
        "reason": "Follow Frege from compositional meaning to the distinction between an expression's sense and what it refers to."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From Words to Propositions — and Beyond",
    "summary": "How sentences construct meaning through thematic roles and the theta criterion, compositionality and its limits (idioms, complement coercion, semantic anomaly), truth-conditional relations, structural and scope ambiguity versus vagueness, and non-propositional meaning.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "Word meanings alone cannot explain how speakers understand sentences they have never heard before. *The dog chased the cat* and *The cat chased the dog* use the exact same words yet describe opposite events. Moving from lexical semantics to **sentential semantics** means asking how syntax assigns participant roles, how individual word meanings compose into truth-evaluable propositions, where literal composition bends or breaks, and what layers of meaning lie outside truth and falsity altogether.\r\n\r\n## Thematic Roles: Who Does What to Whom\r\n\r\nGrammatical labels like \"subject\" and \"object\" tell us where a noun phrase sits in a clause, not what semantic part it plays in the event. In *The boy hit the girl*, *the boy* is the **agent** (the deliberate initiator of the action) and *the girl* is the **patient** (the entity directly affected by it). Yet in *The child noticed the bird*, the bird undergoes no physical change, so semanticists classify it as a **theme** (the entity moved, located, or perceived). And in *John likes gardening* or *The man believed in God*, the grammatical subject does not deliberately act at all: *John* is an **experiencer**, an animate participant undergoing a mental state or perception.\r\n\r\nOther core roles track tools and paths: an **instrument** (*the key* in *She opened the door with the key*, or even as grammatical subject in *The key opened the door*) names the means used to perform an action, while **source** and **goal** mark the starting origin and destination or recipient of a transfer (*Sali bought her cosmetics from a supermarket*; *John gave the beggar some money*). In generative grammar, the **theta criterion** links these roles directly to sentence well-formedness: every syntactic argument must receive one and only one thematic role, and every role in a verb's lexical grid must be filled. Leaving out an obligatory theme (*The magician opened*) makes a sentence ungrammatical, while giving an inanimate noun an agent role (*The desk smiled*) leaves it grammatical but anomalous.\r\n\r\n## Compositionality and Its Limits\r\n\r\nFormal semantics is anchored by the **principle of compositionality** (associated with Gottlob Frege and Richard Montague): the meaning of a complex expression is determined by the meanings of its parts and the syntactic rules combining them. This principle explains linguistic productivity — how finite vocabularies generate infinitely many understandable sentences.\r\n\r\nYet everyday language constantly tests strict word-by-word composition. An **idiom** such as *kick the bucket* ('to die') behaves as a single phrasal lexeme whose conventional sense cannot be computed from *kick* and *bucket*. In **complement coercion**, an aspectual verb expecting an event takes an entity noun phrase — *John began the book* — and, on the classic type-shifting analysis, the hearer must shift *the book* into an event ('began reading' or 'began writing the book'), a resolution that self-paced reading and neuroimaging studies show carries measurable processing cost. And when combined meanings violate a predicate's semantic requirements — *The pelican read the newspaper* or *He severed the water* — the sentence stays syntactically grammatical while producing **semantic anomaly**.\r\n\r\n## Propositions and Truth-Conditional Relations\r\n\r\nA declarative sentence expresses a **proposition** — an abstract, truth-evaluable core that can persist across different clause moods (*You will go home*, *Go home!*, and *Are you going home?* share one propositional content). Formal semanticists define a sentence's literal meaning through its **truth conditions**: the exact states of affairs that must hold in the world for the sentence to be true.\r\n\r\nComparing truth conditions reveals three classic sentential relations. Two sentences are **paraphrases** when they share identical truth conditions (mutual entailment). A **contradiction** (*This bachelor is married*, or claiming someone is both alive and dead) has clashing truth conditions that can never be satisfied in any world. By contrast, a **tautology** (*Business is business*; *Either it is raining or it is not raining*) is guaranteed true by linguistic form alone — which is why, in conversation, uttering a tautology prompts listeners to look past its empty literal truth for an implied point.\r\n\r\n## Ambiguity, Vagueness, and Logical Form\r\n\r\nEven literal sentence meaning is frequently indeterminate, and courts and linguists separate two distinct causes. **Structural ambiguity** arises when one string of words permits two different syntactic groupings: *John shoots [the man with the gun]* (the man is holding a gun) versus *John shoots the man [with the gun]* (John uses a gun as an instrument). **Scope ambiguity** arises when quantifiers, negation, or focus adverbs interact differently with the rest of the clause — notice how moving *only* shifts meaning across *John eats breakfast on Mondays only*, *On Mondays, John eats breakfast only*, and *Only John eats breakfast on Mondays*. Formal semantics represents these competing readings at **logical form**, the disambiguated structural level that separates attachments and operator scopes for compositional interpretation.\r\n\r\n**Vagueness** is fundamentally different. A vague expression (*tall*, *child*) has a single interpretation whose borders shade along a continuum rather than splitting into discrete syntactic trees. Context resolves *bank* or *with the gun*, yet context cannot make *ashes* razor-sharp — as two German regional courts famously discovered when reaching opposite verdicts on whether cremated dental gold counted as *ash remains*, a split that lasted until Germany's Federal Court of Justice ruled in 2015 that it did. Where classical truth conditions demand strict true-or-false answers, vagueness and typicality effects produce **graded truth** judgments (experimental studies find speakers far more willing to call a partly wooden bicycle a *wooden bike* than to call an equally wooden frame a *wooden frame*).\r\n\r\n## Meaning Beyond Truth Conditions\r\n\r\nFinally, **denotation** — the literal, world-directed core that anchors truth conditions — is never the whole of meaning. **Connotation** adds cultural and evaluative charge: *liberal* carries markedly different political connotations across British English, American English, and French *libéral*. **Expressive meaning** conveys speaker feeling or incredulity without changing truth conditions (*Good grief!*, or stressed *He's running for PRESIDENT?!*). And **phatic communion** (*How are you?*, *Good morning!*) uses words to open social channels and affirm community membership rather than transmit factual propositions at all.\r\n\r\n::: {.note .insight}\r\nSentence meaning is built by combining lexical denotations with syntactic structure and thematic roles — yet real utterances stretch strict compositionality through idioms, coercion, scope, vagueness, and non-propositional social and expressive layers.\r\n:::"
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
        "name": "Claude (Opus 5.5)",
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
      "puzzleId": "semantics-sentence-meaning",
      "puzzleRevision": "fnv1a32:771724a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:agent": {
          "x": 449.77,
          "y": 612.2,
          "pinned": false
        },
        "term:patient": {
          "x": 407.18,
          "y": 686.97,
          "pinned": false
        },
        "term:theme": {
          "x": 370.32,
          "y": 609.5,
          "pinned": false
        },
        "term:experiencer": {
          "x": 463.86,
          "y": 514.81,
          "pinned": false
        },
        "term:instrument": {
          "x": 508.73,
          "y": 687,
          "pinned": false
        },
        "term:goal": {
          "x": 590.19,
          "y": 644.03,
          "pinned": false
        },
        "term:source": {
          "x": 530.85,
          "y": 591.13,
          "pinned": false
        },
        "term:principle of compositionality": {
          "x": 113.35,
          "y": 269.39,
          "pinned": false
        },
        "term:idiom": {
          "x": 37.75,
          "y": 404.74,
          "pinned": false
        },
        "term:complement coercion": {
          "x": 144.91,
          "y": 466.08,
          "pinned": false
        },
        "term:semantic anomaly": {
          "x": 272.59,
          "y": 372.58,
          "pinned": false
        },
        "term:truth conditions": {
          "x": 799.9,
          "y": 240.54,
          "pinned": false
        },
        "term:contradiction": {
          "x": 752.51,
          "y": 109.5,
          "pinned": false
        },
        "term:paraphrase": {
          "x": 870.88,
          "y": 131.73,
          "pinned": false
        },
        "term:tautology": {
          "x": 889.42,
          "y": 330.26,
          "pinned": false
        },
        "term:proposition": {
          "x": 932.35,
          "y": 227.91,
          "pinned": false
        },
        "term:structural ambiguity": {
          "x": 497.38,
          "y": 94.93,
          "pinned": false
        },
        "term:vagueness": {
          "x": 636.67,
          "y": 91,
          "pinned": false
        },
        "term:scope ambiguity": {
          "x": 342.73,
          "y": 128.45,
          "pinned": false
        },
        "term:connotation": {
          "x": 647.43,
          "y": 419.67,
          "pinned": false
        },
        "term:expressive meaning": {
          "x": 786.69,
          "y": 414.81,
          "pinned": false
        },
        "term:phatic communion": {
          "x": 698.63,
          "y": 542.48,
          "pinned": false
        },
        "term:theta criterion": {
          "x": 334.38,
          "y": 504.48,
          "pinned": false
        },
        "term:logical form": {
          "x": 209.9,
          "y": 120.86,
          "pinned": false
        },
        "term:graded truth": {
          "x": 665.32,
          "y": 201.49,
          "pinned": false
        },
        "term:denotation": {
          "x": 693.68,
          "y": 315.31,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4001.13,
        "score": 4001.126808461016
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-21T12:42:59.757Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "semantics-sentence-meaning",
      "puzzleRevision": "fnv1a32:771724a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 550,
          "y": 169.04,
          "pinned": false
        },
        "cluster:1": {
          "x": 958.45,
          "y": 303.06,
          "pinned": false
        },
        "cluster:2": {
          "x": 297.57,
          "y": 519.92,
          "pinned": false
        },
        "cluster:3": {
          "x": 802.43,
          "y": 519.92,
          "pinned": false
        },
        "cluster:4": {
          "x": 141.55,
          "y": 303.06,
          "pinned": false
        }
      },
      "bridges": {
        "term:theta criterion": {
          "x": 764.94,
          "y": 210.18,
          "pinned": false
        },
        "term:logical form": {
          "x": 754.79,
          "y": 359.45,
          "pinned": false
        },
        "term:graded truth": {
          "x": 524.13,
          "y": 530.64,
          "pinned": false
        },
        "term:denotation": {
          "x": 123.48,
          "y": 451.29,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "agent",
          "patient",
          "theme",
          "experiencer",
          "instrument",
          "goal",
          "source"
        ],
        "cluster:1": [
          "principle of compositionality",
          "idiom",
          "complement coercion",
          "semantic anomaly"
        ],
        "cluster:2": [
          "truth conditions",
          "contradiction",
          "paraphrase",
          "tautology",
          "proposition"
        ],
        "cluster:3": [
          "structural ambiguity",
          "vagueness",
          "scope ambiguity"
        ],
        "cluster:4": [
          "connotation",
          "expressive meaning",
          "phatic communion"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "goal",
          "agent",
          "patient",
          "experiencer",
          "instrument",
          "source",
          "theme"
        ],
        "cluster:1": [
          "semantic anomaly",
          "principle of compositionality",
          "complement coercion",
          "idiom"
        ],
        "cluster:2": [
          "tautology",
          "proposition",
          "truth conditions",
          "contradiction",
          "paraphrase"
        ],
        "cluster:3": [
          "scope ambiguity",
          "structural ambiguity",
          "vagueness"
        ],
        "cluster:4": [
          "phatic communion",
          "expressive meaning",
          "connotation"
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
        "totalLength": 1052.2349382579985
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-21T12:42:59.784Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "semantics-sentence-meaning",
      "puzzleRevision": "fnv1a32:771724a8",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:agent": {
          "x": 783.85,
          "y": 110.24
        },
        "term:patient": {
          "x": 861.43,
          "y": 66.12
        },
        "term:theme": {
          "x": 925.25,
          "y": 129.19
        },
        "term:experiencer": {
          "x": 1025.95,
          "y": 158.25
        },
        "term:instrument": {
          "x": 1045.45,
          "y": 282.28
        },
        "term:goal": {
          "x": 935.23,
          "y": 347.92
        },
        "term:source": {
          "x": 1012.45,
          "y": 378.82
        },
        "term:principle of compositionality": {
          "x": 607.4,
          "y": 325.16
        },
        "term:idiom": {
          "x": 889.24,
          "y": 571.64
        },
        "term:complement coercion": {
          "x": 850.4,
          "y": 688
        },
        "term:semantic anomaly": {
          "x": 923.23,
          "y": 459.82
        },
        "term:truth conditions": {
          "x": 371.28,
          "y": 345.87
        },
        "term:contradiction": {
          "x": 699.36,
          "y": 688
        },
        "term:paraphrase": {
          "x": 576.02,
          "y": 688
        },
        "term:tautology": {
          "x": 345.08,
          "y": 688
        },
        "term:proposition": {
          "x": 270.75,
          "y": 603.1
        },
        "term:structural ambiguity": {
          "x": 581.68,
          "y": 22
        },
        "term:vagueness": {
          "x": 548.83,
          "y": 164.08
        },
        "term:scope ambiguity": {
          "x": 675.56,
          "y": 148.36
        },
        "term:connotation": {
          "x": 237.46,
          "y": 373.64
        },
        "term:expressive meaning": {
          "x": 107.11,
          "y": 314.18
        },
        "term:phatic communion": {
          "x": 96.4,
          "y": 126.6
        },
        "term:theta criterion": {
          "x": 823.3,
          "y": 348.98
        },
        "term:logical form": {
          "x": 793.81,
          "y": 215.06
        },
        "term:graded truth": {
          "x": 452.45,
          "y": 232.59
        },
        "term:denotation": {
          "x": 275.96,
          "y": 485.24
        },
        "cluster:0": {
          "x": 925.23,
          "y": 240.68
        },
        "cluster:1": {
          "x": 738.83,
          "y": 519.27
        },
        "cluster:2": {
          "x": 465.36,
          "y": 539.06
        },
        "cluster:3": {
          "x": 412.83,
          "y": 81.67
        },
        "cluster:4": {
          "x": 259.52,
          "y": 205.23
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-21T12:42:59.809Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "auto",
    "savedAt": "2026-12-21T12:42:59.713Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
