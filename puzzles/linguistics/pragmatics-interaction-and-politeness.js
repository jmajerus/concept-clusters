// Generated from content/puzzles/pragmatics-interaction-and-politeness.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "pragmatics-interaction-and-politeness",
  "title": "Keeping Face and Keeping Relevant — Politeness, Relevance, and Conversation",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "semantics-pragmatics"
  },
  "info": {
    "text": "How live human talk stays cooperative and intelligible: face management and politeness strategies, cognitive relevance and processing effort, and the sequential machinery of turns, pairs, and repair.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 10 (Pragmatics: saying what you mean)"
      },
      {
        "title": "Linguistics for Legal Interpretation",
        "author": "Carney, Terrence R.",
        "publisher": "UJ Press",
        "year": "2023",
        "pages": "Chapter 5 (Understanding Language Use, pp. 116-175)",
        "url": "https://ujonlinepress.uj.ac.za/index.php/ujp/catalog/book/174"
      },
      {
        "title": "Spatializing Language Studies (eds. Sébastien Dubreil, David Malinowski, and Hiram H. Maxim)",
        "author": "Ritchey, Elyse",
        "publisher": "Springer",
        "year": "2023",
        "pages": "Chapter 2 (Building the Politeness Repertoire Through the Linguistic Landscape)",
        "url": "https://link.springer.com/book/10.1007/978-3-031-39578-9"
      },
      {
        "title": "Politeness theory",
        "url": "https://en.wikipedia.org/wiki/Politeness_theory"
      },
      {
        "title": "Relevance theory",
        "url": "https://en.wikipedia.org/wiki/Relevance_theory"
      },
      {
        "title": "Conversation analysis",
        "url": "https://en.wikipedia.org/wiki/Conversation_analysis"
      }
    ]
  },
  "clusters": [
    {
      "id": "face-and-politeness",
      "name": "Politeness & Face Management",
      "color": "teal",
      "fact": "In Goffman's and Brown and Levinson's politeness theory, speakers constantly balance two competing face wants — approval and autonomy — choosing among bald, positive, negative, and off-record strategies according to social distance (D), relative power (P), and the size of the imposition (R).",
      "terms": [
        "positive face",
        "negative face",
        "face-threatening act",
        "positive politeness",
        "negative politeness",
        "off-record strategy",
        "bald on-record"
      ],
      "seeds": [
        "positive face",
        "negative face"
      ],
      "termInfo": {
        "bald on-record": {
          "text": "Performing a face-threatening act directly and without redressive softening ('Close the door!', urgent warnings, or clear institutional commands) when efficiency, urgency, or power asymmetry overrides face work.",
          "links": [
            {
              "href": "wiki:Politeness theory"
            }
          ]
        },
        "face-threatening act": {
          "text": "Any verbal or non-verbal act (request, order, criticism, complaint, refusal) that runs contrary to the speaker's or addressee's positive or negative face wants, weighted by power (P), social distance (D), and imposition ranking (R).",
          "links": [
            {
              "href": "wiki:Politeness theory"
            }
          ]
        },
        "negative face": {
          "text": "An individual's desire for autonomy, territory, and freedom from imposition — threatened whenever another speaker issues an order, request, or intrusive question.",
          "links": [
            {
              "href": "wiki:Face (sociological concept)"
            }
          ]
        },
        "negative politeness": {
          "text": "Avoidance-based deference strategies using formality, apologies, honorifics, hedges, or conditional modals ('Would you mind...?', 'Excusez-moi de vous déranger') to minimize imposition and leave the hearer room to opt out.",
          "links": [
            {
              "href": "wiki:Politeness theory"
            }
          ]
        },
        "off-record strategy": {
          "text": "Conveying a delicate act only by hint or implication ('This TV is pure quality' instead of asking its price; 'Brr, it's cold in here'), giving the speaker plausible deniability and the hearer an easy way to ignore the request.",
          "links": [
            {
              "href": "wiki:Politeness theory"
            }
          ]
        },
        "positive face": {
          "text": "An individual's desire to be liked, respected, approved of, and recognized as a valued member of a social group — threatened by criticism, disapproval, insults, or blunt refusal.",
          "links": [
            {
              "href": "wiki:Face (sociological concept)"
            }
          ]
        },
        "positive politeness": {
          "text": "Solidarity-oriented face work that affirms warmth, approval, shared goals, or in-group membership (compliments, inclusive 'we', joking, or affectionate address) to soften a potential threat.",
          "links": [
            {
              "href": "wiki:Politeness theory"
            }
          ]
        }
      },
      "info": {
        "text": "How speakers manage public self-image (face) and calibrate redressive strategies when speech acts threaten approval or autonomy.",
        "links": [
          {
            "href": "wiki:Politeness theory"
          }
        ]
      }
    },
    {
      "id": "relevance-theory",
      "name": "Relevance Theory",
      "color": "blue",
      "fact": "Sperber and Wilson's Relevance Theory replaces Grice's conversational maxims with an inferential cognitive economy: human minds seek maximum cognitive effects for minimal processing effort, following a path of least effort to recover explicatures and implied meanings and stopping once relevance is satisfied.",
      "terms": [
        "cognitive effect",
        "processing effort",
        "cognitive principle of relevance",
        "communicative principle of relevance",
        "explicature"
      ],
      "seeds": [
        "cognitive effect",
        "processing effort"
      ],
      "termInfo": {
        "cognitive effect": {
          "text": "The positive informational payoff achieved when new linguistic input interacts with existing mental context to yield a new conclusion, strengthen an existing assumption, or contradict and revise an old belief.",
          "links": [
            {
              "href": "wiki:Relevance theory"
            }
          ]
        },
        "cognitive principle of relevance": {
          "text": "Sperber and Wilson's first principle: human cognition is geared toward maximizing relevance, constantly filtering overwhelming sensory and linguistic input for the highest informational payoff.",
          "links": [
            {
              "href": "wiki:Relevance theory"
            }
          ]
        },
        "communicative principle of relevance": {
          "text": "Sperber and Wilson's second principle: every ostensive utterance automatically conveys a presumption of its own optimal relevance — promising enough cognitive payoff to justify the addressee's processing effort.",
          "links": [
            {
              "href": "wiki:Relevance theory"
            }
          ]
        },
        "explicature": {
          "text": "The pragmatically enriched, explicitly communicated proposition recovered by combining decoded linguistic form with contextual reference assignment, disambiguation, and enrichment (contrasted with implicature).",
          "links": [
            {
              "href": "wiki:Explicature"
            }
          ]
        },
        "processing effort": {
          "text": "The mental energy required to decode an utterance and retrieve the needed context; hearers follow a path of least effort and stop once expectations of relevance are satisfied, explaining both time-rounding and costly misreadings like confusing 'PJ Powers' (pyjamas) with a famous singer.",
          "links": [
            {
              "href": "wiki:Relevance theory"
            }
          ]
        }
      },
      "info": {
        "text": "Sperber and Wilson's cognitive-inferential pragmatics explaining comprehension through the balance of cognitive effects and processing effort.",
        "links": [
          {
            "href": "wiki:Relevance theory"
          }
        ]
      }
    },
    {
      "id": "conversation-structure",
      "name": "Conversation Structure",
      "color": "amber",
      "fact": "Conversation Analysis (founded by Sacks, Schegloff, and Jefferson) reveals that everyday talk is tightly ordered: participants coordinate floor changes at transition-relevance places, link utterances into adjacency pairs, hold or steer turns with fillers and discourse markers, and mend breakdowns through structured repair.",
      "terms": [
        "turn-taking",
        "adjacency pair",
        "transition-relevance place",
        "conversational repair",
        "discourse marker",
        "filler"
      ],
      "seeds": [
        "turn-taking",
        "adjacency pair"
      ],
      "termInfo": {
        "adjacency pair": {
          "text": "Two tightly linked consecutive utterances by different speakers where the first part makes a matching second part conditionally relevant (greeting–greeting, question–answer, offer–acceptance/refusal), often shaped by cultural convention.",
          "links": [
            {
              "href": "wiki:Adjacency pairs"
            }
          ]
        },
        "conversational repair": {
          "text": "The systematic procedures (self-initiated or other-initiated) by which participants detect and resolve troubles in speaking, hearing, or understanding without derailing the interaction.",
          "links": [
            {
              "href": "wiki:Conversation analysis"
            }
          ]
        },
        "discourse marker": {
          "text": "Expressions such as 'well', 'so', 'oh', 'I mean', and 'you know' that manage conversational flow, signal topic shifts or rephrasings, and cue turn transitions without changing literal truth conditions.",
          "links": [
            {
              "href": "wiki:Discourse marker"
            }
          ]
        },
        "filler": {
          "text": "Floor-holding sounds or phrases ('um', 'uh', 'actually') signaling that a speaker is pausing to formulate a thought rather than relinquishing their turn at talk.",
          "links": [
            {
              "href": "wiki:Filler (linguistics)"
            }
          ]
        },
        "transition-relevance place": {
          "text": "A syntactic, prosodic, or pragmatic completion point within a speaker's turn where another participant may legitimately take the conversational floor without interrupting.",
          "links": [
            {
              "href": "wiki:Turn-taking"
            }
          ]
        },
        "turn-taking": {
          "text": "The locally managed system of timing, prosody, gaze, and lexical cues by which interlocutors alternate speaking turns — a mechanism that also lets cross-examiners and interviewers steer answers.",
          "links": [
            {
              "href": "wiki:Turn-taking"
            }
          ]
        }
      },
      "info": {
        "text": "The sequential machinery of live spoken interaction: floor alternation, paired actions, discourse cues, and interactional repair.",
        "links": [
          {
            "href": "wiki:Conversation analysis"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "pre-sequence",
      "term": "pre-sequence",
      "clusters": [
        0,
        2
      ],
      "fact": "A pre-sequence — such as asking 'Are you doing anything Saturday night?' before issuing an invitation — inserts a preliminary adjacency pair into conversation structure so both participants can test the waters and avoid an explicit, face-threatening refusal.",
      "info": {
        "text": "A preliminary turn pair (such as a pre-request or pre-invitation) used to check whether conditions favor a potentially face-threatening main action before going on record.",
        "links": [
          {
            "href": "wiki:Conversation analysis"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "face-threatening act",
        "adjacency pair"
      ]
    },
    {
      "id": "preference-organization",
      "term": "preference organization",
      "clusters": [
        0,
        2
      ],
      "fact": "Within an adjacency pair, preferred responses (acceptances, agreements) arrive swiftly and plainly, whereas dispreferred responses (refusals, disagreements) arrive delayed, hedged, and mitigated ('I'm sorry, but...') precisely because rejecting an interlocutor threatens positive face.",
      "info": {
        "text": "The structural asymmetry in conversation analysis between swift, unmarked preferred second turns and delayed, mitigated dispreferred turns such as refusals.",
        "links": [
          {
            "href": "wiki:Conversation analysis"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "positive face",
        "adjacency pair"
      ]
    },
    {
      "id": "indirectness",
      "term": "indirectness",
      "clusters": [
        0,
        1
      ],
      "fact": "Indirect phrasing deliberately increases a hearer's processing effort compared to a blunt imperative, yet speakers choose it whenever the added social payoff — mitigating a face threat, showing deference, or leaving an off-record opt-out — outweighs that mental cost under optimal relevance.",
      "info": {
        "text": "Conveying an intention obliquely rather than literally, trading extra inferential processing effort for face protection and plausible deniability.",
        "links": [
          {
            "href": "wiki:Politeness theory"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "off-record strategy",
        "processing effort"
      ]
    },
    {
      "id": "common-ground",
      "term": "common ground",
      "clusters": [
        1,
        2
      ],
      "fact": "Both cognitive relevance and coordinated multi-turn talk rest on common ground: hearers combine new utterances with shared contextual assumptions to derive cognitive effects, while turn-by-turn interaction continuously updates and repairs what participants take as mutually known.",
      "info": {
        "text": "The mutually recognized background assumptions, memories, and prior talk that speakers rely on and update across a conversation.",
        "links": [
          {
            "href": "wiki:Pragmatics"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "cognitive effect",
        "conversational repair"
      ]
    }
  ],
  "lenses": [
    {
      "id": "dual-face-wants",
      "prompt": "Which two concepts name the dual underlying social wants every participant brings into an encounter — wanting approval and belonging versus wanting autonomy and freedom from imposition?",
      "explanation": "Positive face (the desire to be liked, respected, and included) and negative face (the desire for autonomy and freedom from imposition) name the two underlying social wants of every participant. Positive politeness and negative politeness name the linguistic strategies used to protect those wants, not the wants themselves.",
      "targets": [
        "positive face",
        "negative face"
      ],
      "reasons": {
        "negative face": "Names the want for autonomy, territory, and freedom from imposition.",
        "positive face": "Names the want to be liked, respected, approved of, and recognized as an in-group member."
      }
    },
    {
      "id": "relevance-tradeoff-variables",
      "prompt": "Which two variables trade off directly in Relevance Theory to determine how relevant an utterance is to a hearer?",
      "explanation": "In Relevance Theory, an utterance's relevance rises with greater cognitive effects (new conclusions, strengthened beliefs, or revised assumptions) and falls with greater processing effort. The cognitive and communicative principles of relevance state the overarching generalizations governing that tradeoff rather than naming the two tradeoff variables themselves.",
      "targets": [
        "cognitive effect",
        "processing effort"
      ],
      "reasons": {
        "cognitive effect": "Measures the positive informational payoff gained by combining the utterance with existing mental context.",
        "processing effort": "Measures the mental energy required to decode the utterance and access the context needed to interpret it."
      }
    },
    {
      "id": "floor-management-cues",
      "prompt": "Which three specific cues or structural points operate within the turn-taking system — marking a legitimate spot to switch speakers, holding the floor across a thinking pause, and signaling topic or transition shifts?",
      "explanation": "Within the overall turn-taking system, these three concepts do concrete floor-management work: a transition-relevance place marks where a listener may legitimately take the floor, a filler ('um', 'uh') holds the floor across a pause, and a discourse marker ('well', 'so', 'I mean') guides topic and turn transitions. Adjacency pairs link actions across speakers, and conversational repair fixes breakdowns.",
      "targets": [
        "transition-relevance place",
        "filler",
        "discourse marker"
      ],
      "reasons": {
        "discourse marker": "Expressions like 'well', 'so', and 'I mean' that signal topic shifts, rephrasings, and upcoming conversational transitions.",
        "filler": "Floor-holding vocalizations ('um', 'uh') that tell listeners the speaker is pausing to think rather than yielding the turn.",
        "transition-relevance place": "A syntactic, prosodic, or pragmatic completion point where another speaker may legitimately take the floor."
      }
    },
    {
      "id": "face-saving-cushions",
      "prompt": "Which three strategies or structures specifically cushion sensitive acts by avoiding going on record, probing with a preliminary exchange before asking, or delaying and apologizing for a dispreferred refusal?",
      "explanation": "All three give speakers and hearers a structured cushion around socially risky acts: an off-record strategy hints without stating the act explicitly, a pre-sequence ('Are you busy Saturday?') inserts a preliminary turn pair to test the waters first, and preference organization delays, hedges, and softens dispreferred refusals to protect positive face. Negative politeness softens an explicit on-record act rather than avoiding going on record.",
      "targets": [
        "off-record strategy",
        "pre-sequence",
        "preference organization"
      ],
      "reasons": {
        "off-record strategy": "Conveys a delicate request or judgment only by hint, preserving plausible deniability and an opt-out path.",
        "pre-sequence": "Inserts a preliminary adjacency pair ('Are you doing anything Saturday?') to check feasibility before risking a face-threatening invitation or request.",
        "preference organization": "Structures dispreferred second turns (refusals, disagreements) with delays, hedges, and apologies ('I'm sorry, but...') to soften the threat to positive face."
      }
    },
    {
      "id": "trouble-enrichment-and-cost",
      "prompt": "Which three concepts address how speakers and listeners handle interpretive work across frameworks — mending speaking or hearing breakdowns in talk, contextually enriching bare words into an explicit proposition, and trading extra processing effort for face-saving social payoff?",
      "explanation": "Spanning conversation structure, cognitive inference, and face work, these three concepts handle interpretive trouble and implicitness in live talk: conversational repair mends breakdowns in speaking or hearing across turns, explicature enriches decoded words with context to build an explicit proposition, and indirectness trades extra processing effort for face-saving social payoff. Common ground is the shared background resource they draw on rather than an active interpretive or repair mechanism.",
      "targets": [
        "conversational repair",
        "explicature",
        "indirectness"
      ],
      "reasons": {
        "conversational repair": "Fixes troubles in speaking, hearing, or understanding across turns without derailing the conversation.",
        "explicature": "Combines decoded linguistic form with contextual disambiguation and enrichment to recover the explicitly communicated proposition.",
        "indirectness": "Deliberately incurs extra processing effort compared to a blunt utterance in exchange for face protection, deference, or plausible deniability."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "meaning-beyond-words",
        "reason": "Pair politeness, Relevance Theory, and Conversation Analysis with classical Gricean implicature, speech acts, deixis, and presupposition."
      },
      {
        "id": "semantics-sentence-meaning",
        "reason": "Compare live interactional pragmatics with literal sentential semantics — thematic roles, compositionality, truth conditions, and ambiguity."
      },
      {
        "id": "semantics-lexical-relations",
        "reason": "Trace pragmatic nuance back to word-level sense relations, markedness, semantic frames, and prototypes."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "The Hidden Choreography of Everyday Talk",
    "summary": "How live interaction stays cooperative and intelligible across three pragmatic frameworks: Brown and Levinson's politeness and face theory, Sperber and Wilson's Relevance Theory, and Sacks, Schegloff, and Jefferson's Conversation Analysis.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "If conversation existed solely to transfer facts efficiently, speakers would blurt out blunt imperatives (*Shut the window!*, *Give me the salt!*) and never pause to say *um*, *well*, or *Would you terribly mind...?*. Yet ordinary interaction is saturated with hedges, hints, roundabouts, and split-second timing. Beyond classical Gricean maxims and speech acts, three major pragmatic frameworks explain why people talk this way: **politeness theory**, **Relevance Theory**, and **Conversation Analysis**.\r\n\r\n## Face and Politeness Strategies\r\n\r\nBuilding on sociologist Erving Goffman's concept of public self-image, Penelope Brown and Stephen Levinson proposed that every participant brings two competing wants into an encounter. **Positive face** is the desire to be liked, respected, and welcomed as an in-group member; **negative face** is the desire for autonomy and freedom from imposition. Everyday speech constantly generates **face-threatening acts** (FTAs): a direct order or request threatens the hearer's negative face, while criticism, disagreement, or refusal threatens positive face. How much softening a speaker supplies scales with three situational variables: relative **power (P)**, **social distance (D)**, and the cultural **ranking (R)** of the imposition.\r\n\r\nFaced with an FTA, speakers choose along a continuum of redressive strategies. A **bald on-record** utterance (*Close the door!*) skips softening altogether, fitting emergencies or sharp authority asymmetries. **Positive politeness** cushions a threat by affirming solidarity, compliments, or shared belonging (inclusive *we*, friendly address). **Negative politeness** respects the hearer's territory through formality, honorifics, hedges, apologies, and conditional modals (*Would you mind...?*, French *Excusez-moi de vous déranger, mais...*). An **off-record strategy** goes further still by hinting without stating the act explicitly (*This TV is pure quality* instead of asking its price), giving the speaker plausible deniability and the hearer an effortless exit. Critics such as Richard Watts and Geoffrey Leech note that politeness is not a static formula — the same phrasing (*Could I possibly interrupt?*) reads as deferential with strangers yet sarcastic among family — and varies sharply across individualistic and collectivist cultures.\r\n\r\n## Relevance Theory: Cognitive Economy in Interpretation\r\n\r\nWhile Brown and Levinson examine the social calculus of talk, Dan Sperber and Deirdre Wilson's **Relevance Theory** replaces Grice's four maxims with a single cognitive-inferential architecture. Under the **cognitive principle of relevance**, human minds naturally filter overwhelming input to maximize relevance. Under the **communicative principle of relevance**, every ostensive utterance arrives with a built-in guarantee of optimal relevance — promising enough informational payoff to justify the hearer's attention.\r\n\r\nRelevance is governed by a direct tradeoff between two variables: **cognitive effect** (deriving new conclusions, strengthening existing assumptions, or revising old beliefs) and **processing effort** (the mental energy needed to decode words and summon context). Hearers follow a path of least effort to recover both the enriched explicit proposition — the **explicature** — and implied meanings, stopping the moment their expectations of relevance are satisfied. That cognitive shortcut explains everyday precision (strangers asked *\"Do you have the time?\"* round to five minutes, yet give the exact minute once *\"I have an appointment at 4:00\"* raises the payoff) as well as real-world breakdowns — like South African readers immediately reading a liquor ad's *\"PJ Powers\"* as the famous singer rather than pyjama parties, stopping comprehension the instant the lowest-effort reading clicked.\r\n\r\nNotice how relevance directly intersects politeness through **indirectness**: indirect phrasing deliberately adds processing effort compared to a blunt command, yet speakers pay that cognitive tax whenever the extra social payoff — protecting face, signaling respect, or preserving an off-record opt-out — makes the indirect route optimally relevant.\r\n\r\n## The Sequential Machinery of Conversation\r\n\r\nFounded in the late 1960s and early 1970s by Harvey Sacks, Emanuel Schegloff, and Gail Jefferson, **Conversation Analysis** uncovers the micro-level choreography that keeps spoken talk running smoothly. **Turn-taking** coordinates who holds the floor via prosody, timing, gaze, and syntax, with speakers aiming for **transition-relevance places** — natural completion points where the next speaker may step in cleanly. (In courtrooms and police interviews, controlling turn-taking and question framing becomes an instrument of institutional power.) Within a turn, **fillers** (*um*, *uh*) hold the floor across thinking pauses so listeners do not jump in prematurely, while **discourse markers** (*well*, *so*, *oh*, *I mean*) signal topic shifts, rephrasings, and upcoming transitions.\r\n\r\nTurns also lock together into **adjacency pairs** — question–answer, greeting–greeting, offer–acceptance/refusal — where the first turn makes a matching reply conditionally relevant. Here conversation structure meets face work directly in two ways. First, **preference organization** creates an asymmetry inside adjacency pairs: preferred second turns (acceptances, agreements) arrive immediately and simply, whereas dispreferred turns (refusals, disagreements) arrive delayed, hedged, and prefaced with apologies (*I'm sorry, but...*) precisely to cushion the threat to the first speaker's positive face. Second, when a request is especially sensitive, speakers insert a **pre-sequence** (*\"Are you doing anything Saturday night?\"*) — a preliminary adjacency pair that lets both parties test the waters and back away without ever putting an explicit invitation or refusal on record. Finally, whenever speaking, hearing, or understanding falters, **conversational repair** mends the breakdown and keeps participants' **common ground** — the shared contextual backdrop fueling both relevance inference and multi-turn talk — aligned.\r\n\r\n::: {.note .insight}\r\nLive conversation balances three constant pressures at once: protecting each other's face, keeping cognitive payoff higher than processing effort, and coordinating turns, pairs, and repair in real time.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/keeping-face-and-keeping-relevant-the-hidden-choreography-of-everyday-talk/",
      "title": "Keeping Face and Keeping Relevant: The Hidden Choreography of Everyday Talk",
      "summary": "An extended pragmatics lesson moving beyond Grice's maxims to examine politeness and face theory with cross-cultural corpus evidence, Relevance Theory, Conversation Analysis, and Stalnaker's and non-ideal accounts of common ground.",
      "estimatedMinutes": 12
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
      "puzzleId": "pragmatics-interaction-and-politeness",
      "puzzleRevision": "fnv1a32:36c76110",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:positive face": {
          "x": 185.94,
          "y": 273.67,
          "pinned": false
        },
        "term:negative face": {
          "x": 62.95,
          "y": 315.29,
          "pinned": false
        },
        "term:face-threatening act": {
          "x": 337.64,
          "y": 265.72,
          "pinned": false
        },
        "term:positive politeness": {
          "x": 243.2,
          "y": 123.35,
          "pinned": false
        },
        "term:negative politeness": {
          "x": 81.85,
          "y": 167.67,
          "pinned": false
        },
        "term:off-record strategy": {
          "x": 242.47,
          "y": 411.3,
          "pinned": false
        },
        "term:bald on-record": {
          "x": 94.22,
          "y": 444.59,
          "pinned": false
        },
        "term:cognitive effect": {
          "x": 551.84,
          "y": 382.2,
          "pinned": false
        },
        "term:processing effort": {
          "x": 403.79,
          "y": 416.38,
          "pinned": false
        },
        "term:cognitive principle of relevance": {
          "x": 741.76,
          "y": 442.27,
          "pinned": false
        },
        "term:communicative principle of relevance": {
          "x": 526.92,
          "y": 592.56,
          "pinned": false
        },
        "term:explicature": {
          "x": 339.14,
          "y": 536.26,
          "pinned": false
        },
        "term:turn-taking": {
          "x": 693.48,
          "y": 123.97,
          "pinned": false
        },
        "term:adjacency pair": {
          "x": 574.1,
          "y": 166.5,
          "pinned": false
        },
        "term:transition-relevance place": {
          "x": 837.88,
          "y": 42.7,
          "pinned": false
        },
        "term:conversational repair": {
          "x": 793.89,
          "y": 233.75,
          "pinned": false
        },
        "term:discourse marker": {
          "x": 573.24,
          "y": 23,
          "pinned": false
        },
        "term:filler": {
          "x": 690.52,
          "y": 23,
          "pinned": false
        },
        "term:pre-sequence": {
          "x": 486.41,
          "y": 262.35,
          "pinned": false
        },
        "term:preference organization": {
          "x": 422.31,
          "y": 102.98,
          "pinned": false
        },
        "term:indirectness": {
          "x": 220.19,
          "y": 555.23,
          "pinned": false
        },
        "term:common ground": {
          "x": 645.32,
          "y": 278.87,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4272.54,
        "score": 4272.541675479409
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-21T12:45:23.427Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "pragmatics-interaction-and-politeness",
      "puzzleRevision": "fnv1a32:36c76110",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 856.6,
          "y": 235.17,
          "pinned": true
        },
        "cluster:1": {
          "x": 203.4,
          "y": 227.16,
          "pinned": true
        },
        "cluster:2": {
          "x": 517.98,
          "y": 486.5,
          "pinned": true
        }
      },
      "bridges": {
        "term:pre-sequence": {
          "x": 582.11,
          "y": 282.7,
          "pinned": false
        },
        "term:preference organization": {
          "x": 797.07,
          "y": 497.66,
          "pinned": false
        },
        "term:indirectness": {
          "x": 503.16,
          "y": 189.15,
          "pinned": true
        },
        "term:common ground": {
          "x": 263.52,
          "y": 475.03,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "positive face",
          "negative face",
          "face-threatening act",
          "positive politeness",
          "negative politeness",
          "off-record strategy",
          "bald on-record"
        ],
        "cluster:1": [
          "cognitive effect",
          "processing effort",
          "cognitive principle of relevance",
          "communicative principle of relevance",
          "explicature"
        ],
        "cluster:2": [
          "turn-taking",
          "adjacency pair",
          "transition-relevance place",
          "conversational repair",
          "discourse marker",
          "filler"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "negative face",
          "bald on-record",
          "positive politeness",
          "negative politeness",
          "off-record strategy",
          "face-threatening act",
          "positive face"
        ],
        "cluster:1": [
          "processing effort",
          "cognitive principle of relevance",
          "communicative principle of relevance",
          "explicature",
          "cognitive effect"
        ],
        "cluster:2": [
          "turn-taking",
          "adjacency pair",
          "conversational repair",
          "transition-relevance place",
          "discourse marker",
          "filler"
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
        "totalLength": 1557.9495432067342
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:51:04.860Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "pragmatics-interaction-and-politeness",
      "puzzleRevision": "fnv1a32:36c76110",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:positive face": {
          "x": 333.82,
          "y": 152.43
        },
        "term:negative face": {
          "x": 344.36,
          "y": 61.02
        },
        "term:face-threatening act": {
          "x": 463.83,
          "y": 263.28
        },
        "term:positive politeness": {
          "x": 520.29,
          "y": 55.01
        },
        "term:negative politeness": {
          "x": 723.71,
          "y": 52
        },
        "term:off-record strategy": {
          "x": 823.41,
          "y": 194.48
        },
        "term:bald on-record": {
          "x": 876.42,
          "y": 69.06
        },
        "term:cognitive effect": {
          "x": 553.91,
          "y": 628
        },
        "term:processing effort": {
          "x": 675.42,
          "y": 409.08
        },
        "term:cognitive principle of relevance": {
          "x": 898.22,
          "y": 400.31
        },
        "term:communicative principle of relevance": {
          "x": 913.67,
          "y": 593.94
        },
        "term:explicature": {
          "x": 714.32,
          "y": 630.51
        },
        "term:turn-taking": {
          "x": 261.8,
          "y": 627
        },
        "term:adjacency pair": {
          "x": 219.64,
          "y": 263.39
        },
        "term:transition-relevance place": {
          "x": 151.9,
          "y": 553.8
        },
        "term:conversational repair": {
          "x": 401.73,
          "y": 577.3
        },
        "term:discourse marker": {
          "x": 98.36,
          "y": 324.36
        },
        "term:filler": {
          "x": 113.13,
          "y": 413.79
        },
        "term:pre-sequence": {
          "x": 454.83,
          "y": 431.3
        },
        "term:preference organization": {
          "x": 142.45,
          "y": 121.96
        },
        "term:indirectness": {
          "x": 601.08,
          "y": 309.74
        },
        "term:common ground": {
          "x": 534.25,
          "y": 498.51
        },
        "cluster:0": {
          "x": 604.34,
          "y": 168.27
        },
        "cluster:1": {
          "x": 779.12,
          "y": 505.66
        },
        "cluster:2": {
          "x": 277.21,
          "y": 433.72
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:50:42.250Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-27T09:50:05.794Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
