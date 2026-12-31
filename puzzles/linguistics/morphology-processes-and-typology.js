// Generated from content/puzzles/morphology-processes-and-typology.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "morphology-processes-and-typology",
  "title": "How Languages Build Words — Morphological Processes and Types",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "morphology-syntax"
  },
  "info": {
    "text": "How the world's languages assemble words far beyond English prefixes and suffixes — from infixes, reduplication, and internal sound mutations to the two orthogonal typological continua of synthesis and fusion.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "Hornsby, David",
        "publisher": "John Murray Press",
        "year": "2014",
        "pages": "Chapter 6 (Building words: morphology)"
      },
      {
        "title": "Language: An Introduction to the Study of Speech",
        "author": "Sapir, Edward",
        "year": "1921",
        "pages": "Chapters IV and VI"
      },
      {
        "title": "When Languages Die",
        "author": "Harrison, K. David",
        "publisher": "Oxford University Press",
        "year": "2007",
        "pages": "Chapter 7 (Worlds within Words)"
      },
      {
        "title": "Affix",
        "url": "https://en.wikipedia.org/wiki/Affix"
      },
      {
        "title": "Nonconcatenative morphology",
        "url": "https://en.wikipedia.org/wiki/Nonconcatenative_morphology"
      },
      {
        "title": "Morphological typology",
        "url": "https://en.wikipedia.org/wiki/Morphological_typology"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Chalker, Sylvia, and Edmund Weiner",
        "publisher": "Oxford University Press",
        "year": "1994"
      },
      {
        "title": "Infix",
        "url": "https://en.wikipedia.org/wiki/Infix"
      }
    ]
  },
  "clusters": [
    {
      "id": "extended-affixation",
      "name": "Beyond Prefix & Suffix",
      "color": "teal",
      "fact": "Beyond ordinary prefixes and suffixes, languages build words by inserting affixes inside roots, flanking stems from both sides, copying part or all of a word, or letting a meaningful zero contrast with overt endings.",
      "terms": [
        "reduplication",
        "infix",
        "circumfix",
        "zero morpheme"
      ],
      "seeds": [
        "reduplication",
        "infix"
      ],
      "termInfo": {
        "circumfix": {
          "text": "A two-part affix that attaches simultaneously to both the start and end of a stem as a single morphological unit, as in German regular past participles ge-...-t (lernen → gelernt).",
          "links": [
            {
              "href": "wiki:Circumfix"
            }
          ]
        },
        "infix": {
          "text": "An affix inserted directly inside a root or stem — productively used in Bontoc Igorot (kayu 'wood' → kinayu 'gathered wood') and Tagalog (bato 'stone' → binato 'stoned'), and informally in English emphatic expressions (abso-bloody-lutely).",
          "links": [
            {
              "href": "wiki:Infix"
            }
          ]
        },
        "reduplication": {
          "text": "Repeating all or part of a root to mark plurality, repetition, intensity, counting classes, or even negation — as in Tuvan halyr halyr ('run repeatedly') and kyp-kyzyl ('intensely red'), Squamish numerals, and Eleme verb negation.",
          "links": [
            {
              "href": "wiki:Reduplication"
            }
          ]
        },
        "zero morpheme": {
          "text": "A meaningful absence of an overt affix within an inflectional paradigm where other forms carry realized endings, such as Russian genitive plural knig-Ø or English plural sheep-Ø.",
          "links": [
            {
              "href": "wiki:Null morpheme"
            }
          ]
        }
      },
      "info": {
        "text": "Word-building operations that insert, wrap, copy, or contrastively leave empty an affixal slot on an intact stem.",
        "links": [
          {
            "href": "wiki:Affix"
          }
        ]
      }
    },
    {
      "id": "non-concatenative",
      "name": "Internal & Non-Concatenative Change",
      "color": "blue",
      "fact": "Many languages mark grammar or derive words without chaining affixes onto an intact stem — instead mutating internal vowels or consonants, weaving vowels through a consonantal skeleton, shifting stress or tone, or replacing a root outright.",
      "terms": [
        "ablaut",
        "suppletion",
        "umlaut",
        "consonant mutation",
        "templatic morphology",
        "suprasegmental shift"
      ],
      "seeds": [
        "ablaut",
        "suppletion"
      ],
      "termInfo": {
        "ablaut": {
          "text": "Systematic internal vowel alternation marking grammatical or lexical contrasts, as in English strong verbs (sing, sang, sung), Greek leipo/leloipa, and Navajo tense stems.",
          "links": [
            {
              "href": "wiki:Apophony"
            }
          ]
        },
        "consonant mutation": {
          "text": "Grammatical alteration of a word's consonant without adding an affix, such as Breton initial lenition marking feminine gender (taol → an daol, bras → vras), Irish initial mutations, Fulani plurals, and English house (/s/ noun vs. /z/ verb).",
          "links": [
            {
              "href": "wiki:Consonant mutation"
            }
          ]
        },
        "suppletion": {
          "text": "Replacing a stem with a historically unrelated root inside the same inflectional paradigm, such as English go/went, be/was/were, and good/better.",
          "links": [
            {
              "href": "wiki:Suppletion"
            }
          ]
        },
        "suprasegmental shift": {
          "text": "Using stress placement or pitch/tone alone to signal a grammatical or word-class contrast, as in English noun/verb pairs ('refund vs. re'fund, 'extract vs. ex'tract), Navajo person-marking stress, and tonal verb/noun contrasts in Ewe and Chinese.",
          "links": [
            {
              "href": "wiki:Prosody (linguistics)"
            }
          ]
        },
        "templatic morphology": {
          "text": "Root-and-pattern morphology weaving variable vocalic melodies into a fixed consonantal skeleton, as in Arabic k-t-b (kitāb 'book', kutub 'books', kātib 'writer', kataba 'he wrote') and Hebrew sh-m-r.",
          "links": [
            {
              "href": "wiki:Nonconcatenative morphology"
            }
          ]
        },
        "umlaut": {
          "text": "Front-vowel mutation historically conditioned by a following front vowel that survived as an independent plural or derivational marker, as in English foot/feet, mouse/mice, and German Vogel/Vögel.",
          "links": [
            {
              "href": "wiki:Germanic umlaut"
            }
          ]
        }
      },
      "info": {
        "text": "Grammatical and derivational processes that modify a root internally, shift its prosody, or substitute a distinct stem rather than concatenating separate affixes.",
        "links": [
          {
            "href": "wiki:Nonconcatenative morphology"
          }
        ]
      }
    },
    {
      "id": "index-of-synthesis",
      "name": "Index of Synthesis",
      "color": "amber",
      "fact": "One typological axis measures how many morphemes a language packs into a single word — a quantitative continuum running from economical analytic languages to clause-packing polysynthetic ones.",
      "terms": [
        "analytic language",
        "polysynthetic language",
        "synthetic language"
      ],
      "seeds": [
        "analytic language",
        "polysynthetic language"
      ],
      "termInfo": {
        "analytic language": {
          "text": "A language with a low morpheme-to-word ratio that expresses grammatical relations primarily through word order and separate function words rather than bound inflections — exemplified by Mandarin Chinese and, relatively speaking, Modern English.",
          "links": [
            {
              "href": "wiki:Analytic language"
            }
          ]
        },
        "polysynthetic language": {
          "text": "An extreme synthetic type that builds clause-sized 'sentence-words' from long strings of bound morphemes and incorporated arguments, as in Tiwi (pitiwuliyondjirrurlimpirrani), Inuit, Chinook, and Nootka.",
          "links": [
            {
              "href": "wiki:Polysynthetic language"
            }
          ]
        },
        "synthetic language": {
          "text": "A language with a higher morpheme-to-word ratio whose words bind multiple grammatical markers onto stems, as in Latin, Russian, Arabic, Turkish, and Finnish.",
          "links": [
            {
              "href": "wiki:Synthetic language"
            }
          ]
        }
      },
      "info": {
        "text": "Sapir's and Bloomfield's quantitative continuum tracking the ratio of morphemes to words, independent of how cleanly those morphemes segment.",
        "links": [
          {
            "href": "wiki:Morphological typology"
          }
        ]
      }
    },
    {
      "id": "index-of-fusion",
      "name": "Index of Fusion",
      "color": "magenta",
      "fact": "A second, independent typological axis measures how cleanly morphemes segment and map onto meanings — from uninflected isolating words, to one-to-one agglutinative blocks, to bundled fusional endings.",
      "terms": [
        "isolating language",
        "agglutinative language",
        "fusional language"
      ],
      "seeds": [
        "isolating language",
        "agglutinative language"
      ],
      "termInfo": {
        "agglutinative language": {
          "text": "A language that chains discrete affixes onto stems in a roughly one-form-to-one-meaning sequence, as in Turkish yap-ıyor-sun-uz ('make-PROG-2-PL', 'you all are making'), Hungarian, and Finnish.",
          "links": [
            {
              "href": "wiki:Agglutinative language"
            }
          ]
        },
        "fusional language": {
          "text": "A language whose affixes routinely bundle several grammatical categories into a single indivisible marker — as in Spanish habl-é (-é marking first person, singular, and past together), Latin, and Russian.",
          "links": [
            {
              "href": "wiki:Fusional language"
            }
          ]
        },
        "isolating language": {
          "text": "A language with little or no bound inflectional morphology, where words tend to be single invariant morphemes and grammatical relations rely on word order, particles, and context (e.g., Mandarin, Vietnamese).",
          "links": [
            {
              "href": "wiki:Isolating language"
            }
          ]
        }
      },
      "info": {
        "text": "The typological dimension tracking morpheme-boundary transparency and whether each affix encodes one grammatical category or bundles several together.",
        "links": [
          {
            "href": "wiki:Morphological typology"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "discontinuous-morpheme",
      "term": "discontinuous morpheme",
      "clusters": [
        0,
        1
      ],
      "fact": "Both circumfixes (like German ge-...-t in gelernt) and Semitic consonantal roots (like Arabic k-t-b in kitāb, kutub, and kātib) split a single meaningful unit across non-adjacent segments of a word, complicating the textbook picture of morphemes as neat beads on a string.",
      "info": "A morpheme whose segments do not sit consecutively in the word, either because an affix flanks a stem from both sides or because a consonantal root interleaves with vowels.",
      "relationKind": "cross-cutting",
      "idealTerms": [
        "circumfix",
        "templatic morphology"
      ]
    },
    {
      "id": "noun-incorporation",
      "term": "noun incorporation",
      "clusters": [
        0,
        2
      ],
      "fact": "When a verb swallows a noun root directly into its own word structure — as in Iroquois 'I-meat-eat' or Sora poo-pung-koon-t-am ('I will stab you in the belly with a knife') — word-internal assembly pushes a language toward the polysynthetic pole of the synthesis continuum.",
      "info": {
        "text": "The morphological integration of a nominal argument — such as a direct object or instrument — directly into a verb stem to form a single complex word.",
        "links": [
          {
            "href": "wiki:Incorporation (linguistics)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "polysynthetic language"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "cumulative-exponence",
      "term": "cumulative exponence",
      "clusters": [
        2,
        3
      ],
      "fact": "Synthesis measures how many grammatical features pack into a word, whereas fusion measures how cleanly they segment: cumulative exponence — one indivisible marker encoding several categories at once, like Spanish -é (first-person + singular + past) — is what makes a synthetic language fusional rather than agglutinative.",
      "info": "A one-to-many form-to-meaning mapping in which a single unanalyzable inflectional marker simultaneously expresses multiple grammatical categories.",
      "relationKind": "foundation",
      "idealTerms": [
        "synthetic language",
        "fusional language"
      ]
    },
    {
      "id": "morpheme-boundary",
      "term": "morpheme boundary",
      "clusters": [
        1,
        3
      ],
      "fact": "Agglutinative languages preserve crisp morpheme boundaries where each affix cuts away cleanly, whereas fusional endings and non-concatenative changes like umlaut or Breton consonant mutation blur or erase those boundaries so no separate segment carries the grammatical mark.",
      "info": "The dividing line between root and affix — sharp and transparent in agglutinative words, blurred in fusional ones, and absent altogether in pure internal modification.",
      "idealTerms": [
        "consonant mutation",
        "agglutinative language"
      ]
    }
  ],
  "lenses": [
    {
      "id": "root-segment-alternation",
      "prompt": "Which non-concatenative processes mark grammar by altering vowels or consonants inside a root, rather than replacing the root with an unrelated word or changing only stress or pitch?",
      "explanation": "Ablaut, umlaut, consonant mutation, and templatic morphology all mark grammar by altering vowels or consonants inside a root (or weaving vowels through a consonantal skeleton). Suppletion replaces the entire root with an unrelated stem (go/went), suprasegmental shift changes only stress or tone without altering segments, and affixal processes like infixation insert a separate morpheme rather than mutating the root's own sounds.",
      "targets": [
        "ablaut",
        "umlaut",
        "consonant mutation",
        "templatic morphology"
      ]
    },
    {
      "id": "one-to-many-mapping",
      "prompt": "Which two terms specifically characterize a one-to-many mapping in which a single indivisible affix encodes several grammatical categories at once?",
      "explanation": "Fusional languages are defined by cumulative exponence: a single indivisible inflectional marker simultaneously encodes multiple grammatical categories (like Spanish -é for first-person, singular, and past). Agglutinative languages use one-to-one affixation, isolating languages avoid bound inflection, and analytic, synthetic, and polysynthetic measure how many morphemes a word packs rather than whether each affix bundles multiple categories.",
      "targets": [
        "fusional language",
        "cumulative exponence"
      ]
    },
    {
      "id": "lean-word-types",
      "prompt": "Which two language types keep words morphologically lean, relying primarily on word order and separate function words rather than bound inflection?",
      "explanation": "Analytic language (on the index of synthesis) and isolating language (on the index of fusion) both occupy the morphologically lean end of their respective continua: words carry little or no bound inflection, leaving grammatical relations to word order and separate function words. Synthetic, polysynthetic, agglutinative, and fusional languages all rely on bound grammatical morphology.",
      "targets": [
        "analytic language",
        "isolating language"
      ]
    },
    {
      "id": "clause-packing-words",
      "prompt": "Which two terms describe how a single verb-centered word can absorb nominal arguments and grammatical markers to do the work of an entire clause?",
      "explanation": "Polysynthetic languages build clause-sized 'sentence-words' from bound morphemes, and noun incorporation — in which a verb absorbs a nominal object or instrument root directly into its word structure (as in Iroquois or Sora) — is a signature mechanism driving that word-level clause packing. Ordinary synthetic and agglutinative languages bind multiple grammatical markers onto words without folding full nominal arguments into verbal sentence-words.",
      "targets": [
        "polysynthetic language",
        "noun incorporation"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "morphemes-and-sentences",
        "reason": "Start with roots, stems, prefixes, suffixes, inflection, and derivation — the ordinary affixation this board goes beyond."
      },
      {
        "id": "morphology-grammatical-categories",
        "reason": "Move from how words are built to what those forms mark: case, gender, number, tense, aspect, mood, and voice."
      },
      {
        "id": "sociolinguistics-contact-and-creoles",
        "reason": "See how contact and adult learning strip away irregular inflection, pushing some languages toward the analytic end of the synthesis scale."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Words Beyond Beads on a String",
    "summary": "How languages build words through infixes, circumfixes, reduplication, zero morphemes, noun incorporation, and internal sound changes — and how morphological typology separates synthesis from fusion.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\r\nEvery language can and must express the fundamental syntactic relations even though there is not a single affix to be found in its vocabulary.\r\n\r\n— Edward Sapir, *Language*\r\n:::\r\n\r\nEnglish makes word-building look deceptively simple: bolt a prefix onto the front, tack a suffix onto the back, or weld two free words into a compound. As Leonard Bloomfield observed, however, languages differ more dramatically in morphology than in syntax. Looking across the world's languages reveals a far wider toolkit of grammatical processes — and two distinct ways of classifying how whole languages package meaning into words.\r\n\r\n## Beyond Prefixes and Suffixes\r\n\r\nEven among languages that add or repeat overt segments, prefixes and suffixes are only the beginning. An **infix** inserts a bound element directly inside a root: in Bontoc Igorot, *-in-* turns *kayu* ('wood') into *kinayu* ('gathered wood'), while Tagalog slips the same *-in-* into *bato* ('stone') to give *binato* ('stoned') and English borrows the pattern informally for emphasis (*abso-bloody-lutely*). A **circumfix** flanks a stem from both sides as one coordinated unit, as in German regular past participles (*lernen* → *ge-lern-t*). **Reduplication** repeats all or part of a root: Tuvan doubles verbs for repetition (*halyr halyr*, 'run repeatedly') and partially doubles adjectives for intensity (*kyp-kyzyl*, 'intensely red'); Squamish reduplicates numerals to distinguish counting people from animals or things; and Eleme in Nigeria even doubles part of a verb to negate it.\r\n\r\nSometimes meaningful marking consists of *nothing* at all. When Russian feminine nouns take distinct case endings across a paradigm except in the genitive plural (*knig-Ø*), or when English plurals like *sheep* and *deer* stand beside regular *-s* plurals, linguists posit a **zero morpheme**: an empty slot that carries grammatical meaning precisely because it contrasts with realized affixes elsewhere in the system. And in **noun incorporation**, a verb does not merely take an affix — it swallows a noun root outright, as in Iroquois *I-meat-eat* or Sora *poo-pung-koon-t-am* ('I will stab you in the belly with a knife'), where compressed roots for 'belly' and 'knife' sit inside a single verbal word.\r\n\r\n## When Grammar Changes the Inside of a Word\r\n\r\nNot all morphology works by bolting segments onto an intact stem. In **non-concatenative** processes, grammar reaches inside the word or replaces it outright. **Ablaut** shifts internal vowels systematically (*sing*, *sang*, *sung*; Navajo tense stems), while **umlaut** preserves an older phonetic fronting of a root vowel as an active plural or derivational marker (*foot/feet*, *mouse/mice*, German *Vogel/Vögel*). **Consonant mutation** alters a word's consonant directly: in Breton, initial lenition marks feminine gender (*taol* 'table' → *an daol*, *bras* 'big' → *vras*) without adding a single affix, and English retains a trace in voiceless-noun/voiced-verb pairs (*house* /s/ vs. *to house* /z/).\r\n\r\nIn Semitic **templatic morphology**, a fixed consonantal skeleton such as Arabic *k-t-b* ('writing') or Hebrew *sh-m-r* ('guarding') interleaves with changing vowel melodies to yield *kitāb* ('book'), *kutub* ('books'), *kātib* ('writer'), and *kataba* ('he wrote'). Like a German circumfix, a Semitic root is a **discontinuous morpheme**: one meaningful unit spread across non-adjacent segments. Grammar can also rely on **suprasegmental shift** — changing stress (*'refund* noun vs. *re'fund* verb) or pitch/tone (Ewe and Chinese noun/verb doublets) — or resort to **suppletion**, swapping in a historically unrelated root inside one paradigm (*go/went*, *be/was/were*, *good/better*).\r\n\r\n## Two Independent Axes of Morphological Typology\r\n\r\nNineteenth-century linguists often sorted languages into a single ladder of \"isolating,\" \"agglutinative,\" and \"inflecting\" types — sometimes adding \"polysynthetic\" at the end and wrongly treating Latin-style inflection as a peak of development. Edward Sapir dismantled that hierarchy and showed that two separate questions are at stake.\r\n\r\nThe **index of synthesis** is purely quantitative: how many morphemes tend to pack into one word? An **analytic language** (such as Mandarin Chinese, or relatively speaking Modern English) keeps words lean and handles relations through word order and separate function words. A **synthetic language** (Latin, Russian, Arabic, Turkish) binds multiple grammatical elements onto stems. A **polysynthetic language** (Tiwi, Inuit, Chinook, Nootka) takes synthesis to an extreme, assembling clause-sized \"sentence-words\" — such as Tiwi *pitiwuliyondjirrurlimpirrani* ('they would carry the dead wallaby on their shoulders') — often reinforced by noun incorporation.\r\n\r\nThe **index of fusion** asks a different question: how cleanly do morphemes segment and map onto meanings? An **isolating language** (Mandarin, Vietnamese) uses invariant roots with virtually no bound inflection. An **agglutinative language** (Turkish, Hungarian, Finnish) chains affixes with sharp **morpheme boundaries** and a one-form-to-one-meaning correspondence: Turkish *yap-ıyor-sun-uz* ('make-PROG-2-PL') allocates one block to each grammatical fact. A **fusional language** (Spanish, Latin, Russian) relies on **cumulative exponence**, folding several categories into one indivisible marker — Spanish *-é* in *habl-é* simultaneously marks first person, singular, and past, and cannot be sliced into three separate pieces.\r\n\r\n::: {.note .insight}\r\nSynthesis and fusion vary independently, and every real language sits along continua rather than in a rigid box. English is fairly analytic yet retains fusional endings (*-s* marking third-person, singular, and present), umlaut plurals (*feet*), ablaut verbs (*sang*), and suppletion (*went*).\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/words-beyond-beads-on-a-string-morphological-processes-and-typological-axes/",
      "title": "Words Beyond Beads on a String: Morphological Processes and Typological Axes",
      "summary": "An extended morphology lesson moving beyond English prefixes and suffixes to explore non-concatenative word-building, discontinuous morphemes, noun incorporation, and Edward Sapir's distinction between the index of synthesis and the index of fusion.",
      "estimatedMinutes": 11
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
      "puzzleId": "morphology-processes-and-typology",
      "puzzleRevision": "fnv1a32:066debb0",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:reduplication": {
          "x": 710.04,
          "y": 38.02,
          "pinned": false
        },
        "term:infix": {
          "x": 814.75,
          "y": 38,
          "pinned": false
        },
        "term:circumfix": {
          "x": 681.41,
          "y": 176.82,
          "pinned": true
        },
        "term:zero morpheme": {
          "x": 810.82,
          "y": 135.78,
          "pinned": true
        },
        "term:ablaut": {
          "x": 638.95,
          "y": 499.09,
          "pinned": false
        },
        "term:suppletion": {
          "x": 710.98,
          "y": 432.04,
          "pinned": false
        },
        "term:umlaut": {
          "x": 625.59,
          "y": 612,
          "pinned": false
        },
        "term:consonant mutation": {
          "x": 522.43,
          "y": 544.02,
          "pinned": false
        },
        "term:templatic morphology": {
          "x": 576.39,
          "y": 385.24,
          "pinned": false
        },
        "term:suprasegmental shift": {
          "x": 748.32,
          "y": 569.55,
          "pinned": false
        },
        "term:analytic language": {
          "x": 225.16,
          "y": 86.05,
          "pinned": false
        },
        "term:polysynthetic language": {
          "x": 393.4,
          "y": 56.33,
          "pinned": false
        },
        "term:synthetic language": {
          "x": 318.9,
          "y": 162.46,
          "pinned": true
        },
        "term:isolating language": {
          "x": 103.7,
          "y": 419.16,
          "pinned": true
        },
        "term:agglutinative language": {
          "x": 166.48,
          "y": 488.58,
          "pinned": true
        },
        "term:fusional language": {
          "x": 244.14,
          "y": 354.69,
          "pinned": true
        },
        "term:discontinuous morpheme": {
          "x": 725.55,
          "y": 283.96,
          "pinned": false
        },
        "term:noun incorporation": {
          "x": 560.11,
          "y": 110.2,
          "pinned": true
        },
        "term:cumulative exponence": {
          "x": 167.44,
          "y": 260.69,
          "pinned": true
        },
        "term:morpheme boundary": {
          "x": 380.46,
          "y": 474.09,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3303.64,
        "score": 3303.6401128235016
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-22T22:03:35.665Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "morphology-processes-and-typology",
      "puzzleRevision": "fnv1a32:066debb0",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 509.01,
          "y": 159.56,
          "pinned": true
        },
        "cluster:1": {
          "x": 166.58,
          "y": 288.91,
          "pinned": true
        },
        "cluster:2": {
          "x": 862.46,
          "y": 309.95,
          "pinned": true
        },
        "cluster:3": {
          "x": 505,
          "y": 478.38,
          "pinned": false
        }
      },
      "bridges": {
        "term:discontinuous morpheme": {
          "x": 417.85,
          "y": 316.82,
          "pinned": true
        },
        "term:noun incorporation": {
          "x": 611.54,
          "y": 315.46,
          "pinned": false
        },
        "term:cumulative exponence": {
          "x": 740.23,
          "y": 479.23,
          "pinned": false
        },
        "term:morpheme boundary": {
          "x": 270.44,
          "y": 485.74,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "reduplication",
          "infix",
          "circumfix",
          "zero morpheme"
        ],
        "cluster:1": [
          "ablaut",
          "suppletion",
          "umlaut",
          "consonant mutation",
          "templatic morphology",
          "suprasegmental shift"
        ],
        "cluster:2": [
          "analytic language",
          "polysynthetic language",
          "synthetic language"
        ],
        "cluster:3": [
          "isolating language",
          "agglutinative language",
          "fusional language"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "infix",
          "reduplication",
          "zero morpheme",
          "circumfix"
        ],
        "cluster:1": [
          "ablaut",
          "templatic morphology",
          "suprasegmental shift",
          "suppletion",
          "consonant mutation",
          "umlaut"
        ],
        "cluster:2": [
          "analytic language",
          "polysynthetic language",
          "synthetic language"
        ],
        "cluster:3": [
          "isolating language",
          "agglutinative language",
          "fusional language"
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
        "totalLength": 1198.7980937646435
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-22T22:03:10.392Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "morphology-processes-and-typology",
      "puzzleRevision": "fnv1a32:066debb0",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:reduplication": {
          "x": 571.15,
          "y": 613
        },
        "term:infix": {
          "x": 446.06,
          "y": 611
        },
        "term:circumfix": {
          "x": 604.12,
          "y": 541.12
        },
        "term:zero morpheme": {
          "x": 314.5,
          "y": 613
        },
        "term:ablaut": {
          "x": 912.67,
          "y": 124.81
        },
        "term:suppletion": {
          "x": 933.5,
          "y": 224.55
        },
        "term:umlaut": {
          "x": 946.1,
          "y": 394.6
        },
        "term:consonant mutation": {
          "x": 785.35,
          "y": 117.01
        },
        "term:templatic morphology": {
          "x": 553.56,
          "y": 369.53
        },
        "term:suprasegmental shift": {
          "x": 914.02,
          "y": 483.17
        },
        "term:analytic language": {
          "x": 89.53,
          "y": 266.49
        },
        "term:polysynthetic language": {
          "x": 198.9,
          "y": 450.84
        },
        "term:synthetic language": {
          "x": 257.93,
          "y": 283.05
        },
        "term:isolating language": {
          "x": 485.81,
          "y": 37
        },
        "term:agglutinative language": {
          "x": 583.72,
          "y": 188.83
        },
        "term:fusional language": {
          "x": 301.96,
          "y": 61.3
        },
        "term:discontinuous morpheme": {
          "x": 715.23,
          "y": 454.44
        },
        "term:noun incorporation": {
          "x": 171.5,
          "y": 553.88
        },
        "term:cumulative exponence": {
          "x": 279.28,
          "y": 183.85
        },
        "term:morpheme boundary": {
          "x": 664.1,
          "y": 53.03
        },
        "cluster:0": {
          "x": 436.2,
          "y": 508.24
        },
        "cluster:1": {
          "x": 789.35,
          "y": 301.58
        },
        "cluster:2": {
          "x": 129,
          "y": 375.93
        },
        "cluster:3": {
          "x": 428.27,
          "y": 138.21
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-22T22:02:26.450Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-22T22:02:29.467Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
