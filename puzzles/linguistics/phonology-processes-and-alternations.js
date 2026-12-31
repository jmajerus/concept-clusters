// Generated from content/puzzles/phonology-processes-and-alternations.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "phonology-processes-and-alternations",
  "title": "When Sounds Meet — Connected Speech, Phonological Rules, and Accent Systems",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "phonetics-phonology"
  },
  "info": {
    "text": "Explores how connected-speech processes reshape sounds across boundaries, how underlying representations and feature-based natural classes explain systematic alternations, and how regional accents differ structurally.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "David Hornsby",
        "publisher": "Hodder & Stoughton (Teach Yourself)",
        "year": "2014",
        "pages": "Ch. 5, 'Laying the foundations: sound systems in language' (e-book file pp. 72–81)"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Edmund Weiner & Sylvia Chalker",
        "publisher": "Oxford University Press",
        "year": "1994",
        "pages": "Entries 'assimilation', 'elision', 'intrusive r', 'liaison', 'linking r', 'metathesis', 'sandhi' (e-book file pp. 56, 159, 249, 264, 267, 279, 405)"
      },
      {
        "title": "Extrafamilial reconstruction: diachronic loanword phonology and the linguistic history of Sakhalin (in Beyond Recorded History, eds. Cynthia Allen, Harold Koch, Don Daniels & Uta Reinöhl)",
        "author": "Martijn Knapen",
        "publisher": "De Gruyter Mouton",
        "year": "2026",
        "pages": "Ch. 3 §3.3.1, 'Segmental and phonotactic adaptation' (e-book file pp. 91–93)"
      }
    ]
  },
  "clusters": [
    {
      "id": "connected-speech-processes",
      "name": "Connected-Speech Processes",
      "color": "teal",
      "fact": "In fluent speech, neighboring sounds systematically modify, drop, insert, reorder, or merge across syllable and word boundaries rather than keeping their isolated dictionary pronunciations.",
      "terms": [
        "assimilation",
        "elision",
        "epenthesis",
        "metathesis",
        "sandhi"
      ],
      "seeds": [
        "assimilation",
        "elision"
      ],
      "termInfo": {
        "assimilation": {
          "text": "A sound becomes more similar to a neighboring sound—regressively anticipating the next sound (ten more -> [tem]), progressively following a prior sound (plural -s as [s] in taps vs. [z] in tabs), or coalescing two sounds into one (could you -> [kʊdʒu]).",
          "links": [
            {
              "href": "wiki:Assimilation (phonology)"
            }
          ]
        },
        "elision": {
          "text": "The omission of a speech sound or unstressed syllable in connected speech or historical change—such as cluster reduction in handbag and next please, or weak-vowel loss in camera and medicine.",
          "links": [
            {
              "href": "wiki:Elision"
            }
          ]
        },
        "epenthesis": {
          "text": "The insertion of an extra vowel or consonant to break up an awkward or phonotactically disallowed cluster, as when Japanese adapts English group as guruupu and text as tekisuto.",
          "links": [
            {
              "href": "wiki:Epenthesis"
            }
          ]
        },
        "metathesis": {
          "text": "The transposition of neighboring sounds within a word, attested historically in three/third and work/wrought and in contemporary variants such as ask/aks and wasp/waps.",
          "links": [
            {
              "href": "wiki:Metathesis (linguistics)"
            }
          ]
        },
        "sandhi": {
          "text": "Sound alterations triggered specifically at the junction of morphemes (internal sandhi) or adjacent words in an utterance (external sandhi), named from the Sanskrit grammarians' term for 'joining'.",
          "links": [
            {
              "href": "wiki:Sandhi"
            }
          ]
        }
      },
      "info": {
        "text": "Regular articulatory and phonological adjustments that reshape segments when words are spoken in continuous sequences.",
        "links": [
          {
            "href": "wiki:Connected speech"
          }
        ]
      }
    },
    {
      "id": "phonological-representations",
      "name": "Underlying Structure and Neutralization",
      "color": "blue",
      "fact": "When a phonemic contrast collapses in a specific environment or silent segments resurface before vowels, phonologists separate an abstract underlying representation from its context-dependent surface forms.",
      "terms": [
        "underlying representation",
        "neutralization",
        "archiphoneme",
        "biuniqueness condition"
      ],
      "seeds": [
        "underlying representation",
        "neutralization"
      ],
      "termInfo": {
        "archiphoneme": {
          "text": "Nikolai Trubetzkoy's Prague School symbol (written as a capital letter such as N) representing the shared properties of phonemes whose opposition is neutralized in a given context.",
          "links": [
            {
              "href": "wiki:Phoneme"
            }
          ]
        },
        "biuniqueness condition": {
          "text": "The classic structuralist assumption that every allophone must map unambiguously to one and only one phoneme—an assumption challenged by neutralization cases such as German final [t] in Rad and Rat.",
          "links": [
            {
              "href": "wiki:Phoneme"
            }
          ]
        },
        "neutralization": {
          "text": "The suspension of a phonemic opposition in a particular environment, such as the loss of the /d/–/t/ voicing contrast word-finally in German or the /m/–/n/–/ŋ/ place contrast before English oral stops.",
          "links": [
            {
              "href": "wiki:Phonological rule"
            }
          ]
        },
        "underlying representation": {
          "text": "The abstract phonological form stored for a morpheme or word (such as German /rad/ for Rad or French /vazə/ for vase) from which surface pronunciations derive via regular rules.",
          "links": [
            {
              "href": "wiki:Underlying representation"
            }
          ]
        }
      },
      "info": {
        "text": "Theoretical tools for capturing what speakers systematically know about a word's sound form even when surface pronunciation hides a contrast.",
        "links": [
          {
            "href": "wiki:Underlying representation"
          }
        ]
      }
    },
    {
      "id": "features-and-classes",
      "name": "Distinctive Features and Natural Classes",
      "color": "amber",
      "fact": "Decomposing phonemes into shared articulatory features and syllable-assignment principles allows phonological rules to apply to entire families of sounds rather than arbitrary lists.",
      "terms": [
        "distinctive feature",
        "natural class",
        "homorganicity",
        "maximum onset principle"
      ],
      "seeds": [
        "distinctive feature",
        "natural class"
      ],
      "termInfo": {
        "distinctive feature": {
          "text": "An elementary binary or articulatory property (such as ±[voice], ±[nasal], or ±[continuant]) that distinguishes phonemes and lets rules state compact generalizations.",
          "links": [
            {
              "href": "wiki:Distinctive feature"
            }
          ]
        },
        "homorganicity": {
          "text": "Sharing the same place of articulation, as in English nasal-plus-stop clusters where the nasal automatically matches the following consonant (input [mp], increase [ŋk], invade [ɱv]).",
          "links": [
            {
              "href": "wiki:Homorganic consonant"
            }
          ]
        },
        "maximum onset principle": {
          "text": "The rule assigning as many medial consonants as phonotactics allow to the following syllable's onset (e.g., express -> /ɛk.sprɛs/, carry -> /ka.ri/ vs. orchard -> /ɔːr.tʃəd/), predicting where coda rules apply.",
          "links": [
            {
              "href": "wiki:Syllable"
            }
          ]
        },
        "natural class": {
          "text": "A group of sounds sharing one or more feature specifications (such as all voiced obstruents or all nasals) that behave alike in phonological rules—explaining why [h] and [ŋ] cannot form a single English phoneme despite complementary distribution.",
          "links": [
            {
              "href": "wiki:Natural class"
            }
          ]
        }
      },
      "info": {
        "text": "Generalizations over shared phonetic properties and syllable boundaries that explain why groups of sounds pattern together.",
        "links": [
          {
            "href": "wiki:Distinctive feature"
          }
        ]
      }
    },
    {
      "id": "accent-system-differences",
      "name": "How Accent Systems Differ",
      "color": "magenta",
      "fact": "Regional accents of the same language diverge along three structural dimensions: differences in phoneme inventory, differences in where shared phonemes occur, and purely phonetic differences in how a shared phoneme is realized.",
      "terms": [
        "inventory difference",
        "realizational difference",
        "distributional difference",
        "rhoticity"
      ],
      "seeds": [
        "inventory difference",
        "realizational difference"
      ],
      "termInfo": {
        "distributional difference": {
          "text": "Two accents share the same phonemes but assign them to different words or syllable positions—such as Northern England /a/ versus Southern England /ɑː/ in past, laugh, and dance, or coda /r/ retention.",
          "links": [
            {
              "href": "wiki:Phonology"
            }
          ]
        },
        "inventory difference": {
          "text": "One accent possesses a phonemic contrast that another lacks, such as Southern England's /ʌ/–/ʊ/ split (cud vs. could) or Scottish English's extra velar fricative /x/ (loch vs. lock).",
          "links": [
            {
              "href": "wiki:Phoneme"
            }
          ]
        },
        "realizational difference": {
          "text": "Two accents share the same phonemes and distributions but pronounce a phoneme differently without affecting word contrasts—such as English /r/ realized as [ɹ], tapped/trilled [r], or uvular [ʁ].",
          "links": [
            {
              "href": "wiki:Allophone"
            }
          ]
        },
        "rhoticity": {
          "text": "Whether an accent retains /r/ in non-prevocalic (coda) positions like car and park (rhotic North American and West Country English) or deletes it except before vowels (non-rhotic RP and Australian English).",
          "links": [
            {
              "href": "wiki:Rhoticity in English"
            }
          ]
        }
      },
      "info": {
        "text": "A three-way phonological framework for comparing accents by separating systemic contrast changes from positional and phonetic variation.",
        "links": [
          {
            "href": "wiki:Accent (sociolinguistics)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "liaison",
      "term": "liaison",
      "clusters": [
        0,
        1
      ],
      "fact": "Liaison links a word-final consonant across a word boundary onto a following vowel-initial word (as in French les amis [lezami] or English car of the year), serving simultaneously as a connected-speech sandhi phenomenon and as classic evidence for latent segments in underlying representations.",
      "info": {
        "text": "The sounding of an otherwise silent word-final consonant when the next word begins with a vowel, revealing underlying segments that deletion rules hide before consonants or pauses.",
        "links": [
          {
            "href": "wiki:Liaison (French)"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "sandhi",
        "underlying representation"
      ]
    },
    {
      "id": "final-obstruent-devoicing",
      "term": "final-obstruent devoicing",
      "clusters": [
        1,
        2
      ],
      "fact": "Word-final devoicing of voiced obstruents (as in German Rad [rat] 'wheel' vs. plural Räder [ʁɛːdɐ]) collapses a phonemic contrast against the biuniqueness condition while demonstrating why phonology writes one rule over a natural class using a single distinctive feature (C[+voice] -> C[-voice] / _ ##).",
      "info": {
        "text": "A systematic rule neutralizing the voicing contrast of obstruents at the end of a word or syllable, shared by German, Dutch, Russian, and Polish.",
        "links": [
          {
            "href": "wiki:Final-obstruent devoicing"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "neutralization",
        "natural class"
      ]
    },
    {
      "id": "intrusive-r",
      "term": "intrusive r",
      "clusters": [
        0,
        3
      ],
      "fact": "In non-rhotic accents, the distributional loss of coda /r/ except before vowels produces a word-boundary sandhi pattern that speakers extend by epenthesis into vowel-to-vowel hiatuses that never contained a historical r (as in law-r-and order or India-r-and Pakistan).",
      "info": {
        "text": "An epenthetic /r/ inserted between a non-high final vowel and a following vowel in non-rhotic accents despite having no historical or orthographic r.",
        "links": [
          {
            "href": "wiki:Linking and intrusive R"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "epenthesis",
        "rhoticity"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 0
      }
    }
  ],
  "lenses": [
    {
      "id": "segment-count-and-order",
      "prompt": "Which connected-speech processes alter the presence or sequence of segments—by deleting a sound, inserting a sound absent from the base form, or swapping two sounds' positions—rather than modifying a sound's features?",
      "explanation": "Elision removes a sound or syllable (handbag, camera), epenthesis inserts a segment to repair disallowed clusters (guruupu), intrusive r inserts an unetymological /r/ across vowel hiatus (law-r-and order), and metathesis transposes two existing sounds' order (ask/aks). Assimilation changes articulatory features without adding, deleting, or reordering segments; sandhi is a general boundary-modification umbrella; and liaison surfaces a latent underlying consonant rather than inserting a non-etymological one.",
      "label": "Deletion, Insertion, or Reordering",
      "targets": [
        "elision",
        "epenthesis",
        "metathesis",
        "intrusive r"
      ],
      "reasons": {
        "elision": "Deletes a consonant, weak vowel, or syllable from a word or phrase.",
        "epenthesis": "Inserts a new segment (such as a vowel breaking up a foreign consonant cluster).",
        "intrusive r": "Inserts an unetymological /r/ segment to resolve vowel-to-vowel hiatus in non-rhotic accents.",
        "metathesis": "Transposes the order of two neighboring segments without changing their identities."
      }
    },
    {
      "id": "systemic-accent-differences",
      "prompt": "Within accent comparison, which terms name differences that alter a variety's phoneme stock or where phonemes can occur (rather than purely phonetic realization differences)?",
      "explanation": "Inventory differences add or remove phonemic oppositions (such as /ʌ/–/ʊ/ or /x/–/k/), distributional differences assign shared phonemes to different lexical sets or syllable positions, and rhoticity is a canonical distributional difference governing where /r/ can appear. Realizational differences alter only the phonetic quality of a phoneme ([ɹ] vs. [r] vs. [ʁ]) without changing the phoneme stock or its positions.",
      "label": "Systemic vs. Phonetic Accent Axes",
      "targets": [
        "inventory difference",
        "distributional difference",
        "rhoticity"
      ],
      "reasons": {
        "distributional difference": "Changes which lexical sets or syllable positions host shared phonemes.",
        "inventory difference": "Adds or removes a phonemic contrast from an accent's stock.",
        "rhoticity": "A major distributional parameter determining whether /r/ occurs in coda position."
      }
    },
    {
      "id": "breaking-biuniqueness",
      "prompt": "Which concepts in phonological theory directly address the collapse of a one-to-one phone-to-phoneme mapping—naming the assumption that breaks, the collapse itself, the abstract representation or symbol that resolves it, and the German devoicing rule that famously triggers it?",
      "explanation": "German final-obstruent devoicing (Rad/Rat both surfacing as [rat]) breaks the biuniqueness condition by causing neutralization of the voicing contrast; phonologists resolve the one-to-one mapping failure either with an abstract underlying representation (/rad/ vs. /rat/) or a Prague School archiphoneme. Assimilation and homorganicity describe contextual feature sharing rather than the theoretical crisis of one-to-one phonemic mapping itself.",
      "label": "Resolving Neutralized Contrasts",
      "targets": [
        "biuniqueness condition",
        "neutralization",
        "underlying representation",
        "archiphoneme",
        "final-obstruent devoicing"
      ],
      "reasons": {
        "archiphoneme": "Trubetzkoy's capital-letter symbol representing the neutralized position without arbitrarily picking one phoneme.",
        "biuniqueness condition": "The one-to-one allophone-to-phoneme assumption that neutralization violates.",
        "final-obstruent devoicing": "The classic German word-final rule (Rad/Rat -> [rat]) that breaks biuniqueness.",
        "neutralization": "The environment-specific suspension of a phonemic contrast.",
        "underlying representation": "The abstract lexical sound form (/rad/ vs. /rat/) that preserves the contrast beneath identical surface [t]."
      }
    },
    {
      "id": "nasal-cluster-synthesis",
      "prompt": "In English clusters like input ([mp]), increase ([ŋk]), and invade ([ɱv]), the nasal always matches the following consonant's place of articulation. Which five concepts account for this pattern—naming the sound-modification process, the shared-place rule, the sound family it targets, the contrast collapse, and the Prague School symbol for the neutralized nasal?",
      "explanation": "In input [mp], increase [ŋk], and invade [ɱv], regressive place assimilation aligns the nasal to the following consonant via the homorganicity rule over the natural class of nasals; because the nasal's place is wholly predictable, the /m/–/n/–/ŋ/ opposition undergoes neutralization, which Trubetzkoy's Prague School writes as the nasal archiphoneme N. Underlying representation and distinctive feature sit one level further back (defining features or lexical storage) rather than naming the five specific elements asked for here.",
      "label": "Anatomy of Nasal Place Assimilation",
      "targets": [
        "assimilation",
        "homorganicity",
        "natural class",
        "neutralization",
        "archiphoneme"
      ],
      "reasons": {
        "archiphoneme": "The Prague School symbol (N) representing the neutralized nasal position.",
        "assimilation": "The connected-speech process by which the nasal adopts the following consonant's place of articulation.",
        "homorganicity": "The shared-place constraint aligning nasal and following obstruent (mp, ŋk, ɱv).",
        "natural class": "The family of nasals ([+nasal]) that patterns together under the homorganicity rule.",
        "neutralization": "The suspension of the /m/–/n/–/ŋ/ phonemic contrast in pre-obstruent position."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "When Sounds Meet in Real Speech",
    "summary": "How neighboring sounds reshape each other in connected speech, why phonologists posit underlying representations and feature-based natural classes, and how accents differ structurally.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Dictionaries present words as neat, unchanging strings of sounds, as if speech were assembled from rigid alphabet tiles. In real conversation, however, neighboring segments constantly reshape one another across syllables and word boundaries, and those surface shifts follow surprisingly orderly phonological rules.\r\n\r\n## How Connected Speech Reshapes Words\r\n\r\nWhen sounds meet in fluent utterance, five fundamental adjustments recur across languages. In **assimilation**, one sound takes on an articulatory trait of a neighbor—anticipating a following sound (*ten more* becoming `[tem mɔː]`), echoing a preceding sound (the English plural *-s* surfacing as `[s]` in *taps* but `[z]` in *tabs*), or fusing two adjacent sounds into a third (*could you* merging `/dj/` into `[dʒ]`). In **elision**, a sound or unstressed syllable drops out (*handbag*, *next please*, *cam(e)ra*). In **epenthesis**, a speaker inserts a vowel or consonant to repair a sequence that native phonotactics forbid—as when Japanese breaks up English consonant clusters by adapting *group* as *guruupu* and *text* as *tekisuto*. In **metathesis**, neighboring sounds swap positions (giving historical pairs like *three* and *third* alongside dialectal *ask/aks*). When such modifications are governed specifically by the meeting of morpheme or word boundaries, linguists use the Sanskrit grammarians' term **sandhi**—and when an otherwise silent word-final consonant surfaces before a following vowel, as in French *les amis* `[lezami]` or English *car of the year*, it is called **liaison**.\r\n\r\n## Underlying Structure, Neutralization, and Natural Classes\r\n\r\nSurface pronunciation alone can hide deep grammatical order. In German, *Rad* ('wheel') and *Rat* ('council') are both pronounced `[rat]` in isolation, yet their plurals—*Räder* `[ʁɛːdɐ]` versus *Räte* `[ʁɛːtə]`—reveal that *Rad* still carries a voiced `/d/` underneath. Cases like this challenge the classic **biuniqueness condition** (the assumption that every surface allophone belongs to one and only one phoneme). The Prague School linguist Nikolai Trubetzkoy resolved the puzzle through **neutralization**: in word-final position, German suspends the voicing contrast, while generative phonology models *Rad* with an **underlying representation** `/rad/` acted on by a rule of **final-obstruent devoicing**. Similarly, before English oral stops (*input* `[mp]`, *increase* `[ŋk]`, *invade* `[ɱv]`), the place contrast among nasals is neutralized into a single nasal **archiphoneme** `N` governed by **homorganicity** (matching the following stop's place of articulation).\r\n\r\n::: {.note .insight}\r\nPhonological rules rarely target arbitrary lists of individual sounds. By decomposing phonemes into **distinctive features** (such as `±[voice]` or `±[continuant]`), German final devoicing collapses from a list of separate consonant changes into a single statement over a **natural class**: `C[+voice] → C[-voice] / _ ##`.\r\n:::\r\n\r\nSyllable boundaries also govern where rules apply. Under the **maximum onset principle**, consonants between vowels are assigned to the following syllable's onset whenever the language's phonotactics permit. That explains why non-rhotic British English speakers pronounce the `/r/` in *carry* (`/ka.ri/`, onset position) while dropping it in *orchard* (`/ɔːr.tʃəd/`, forced into coda position because English forbids `*/rtʃ/` onsets), and why *wool* has a dark `[ɫ]` while *woolly* (`/wʊ.li/`) restores a clear `[l]`.\r\n\r\n## Comparing Accent Systems Structurally\r\n\r\nEveryone speaks with an accent, and phonologists separate accent differences into three structural types rather than treating them as deviations from a norm. An **inventory difference** adds or removes a phonemic contrast—Southern England distinguishes *cud* `/ʌ/` from *could* `/ʊ/` and Scottish English distinguishes *loch* `/x/` from *lock* `/k/`, whereas other varieties lack those extra phonemes. A **distributional difference** deploys the exact same phonemes in different words or positions: Northern and Southern England both have `/a/` and `/ɑː/`, yet assign them differently in *past*, *laugh*, and *dance*, just as **rhoticity** separates North American and West Country English (which keep coda `/r/` in *car* and *park*) from non-rhotic accents (which keep `/r/` only before vowels). Finally, a **realizational difference** alters only how a shared phoneme is phonetically articulated—whether `/r/` is approximant `[ɹ]`, trilled `[r]`, or uvular `[ʁ]`—without changing a single word contrast.\r\n\r\n::: {.sidebar .example}\r\n**How accent distribution feeds connected speech:** Non-rhotic speakers delete coda `/r/` before consonants and pauses but retain it in liaison before vowels (*far away*, *car of the year*). Once that pattern becomes an active hiatus-breaking sandhi rule, many speakers extend it by epenthesis into vowel boundaries that never had a written *r*—producing **intrusive r** in *law-r-and order* or *India-r-and Pakistan*.\r\n:::"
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
      "puzzleId": "phonology-processes-and-alternations",
      "puzzleRevision": "fnv1a32:6b0463c6",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:assimilation": {
          "x": 631.24,
          "y": 455.11,
          "pinned": false
        },
        "term:elision": {
          "x": 714.03,
          "y": 524.22,
          "pinned": false
        },
        "term:epenthesis": {
          "x": 529.93,
          "y": 514.21,
          "pinned": false
        },
        "term:metathesis": {
          "x": 624.55,
          "y": 572.23,
          "pinned": false
        },
        "term:sandhi": {
          "x": 594.96,
          "y": 356.9,
          "pinned": false
        },
        "term:underlying representation": {
          "x": 481.13,
          "y": 266.03,
          "pinned": false
        },
        "term:neutralization": {
          "x": 610.19,
          "y": 154.08,
          "pinned": false
        },
        "term:archiphoneme": {
          "x": 350.44,
          "y": 166.04,
          "pinned": false
        },
        "term:biuniqueness condition": {
          "x": 472.34,
          "y": 70.16,
          "pinned": false
        },
        "term:distinctive feature": {
          "x": 743.81,
          "y": 226.43,
          "pinned": false
        },
        "term:natural class": {
          "x": 868.21,
          "y": 144.79,
          "pinned": false
        },
        "term:homorganicity": {
          "x": 884.94,
          "y": 273.6,
          "pinned": false
        },
        "term:maximum onset principle": {
          "x": 786.59,
          "y": 401.57,
          "pinned": false
        },
        "term:inventory difference": {
          "x": 397.44,
          "y": 461.73,
          "pinned": false
        },
        "term:realizational difference": {
          "x": 284.38,
          "y": 313.3,
          "pinned": false
        },
        "term:distributional difference": {
          "x": 212.06,
          "y": 502.28,
          "pinned": false
        },
        "term:rhoticity": {
          "x": 340.66,
          "y": 588.98,
          "pinned": false
        },
        "term:liaison": {
          "x": 519.9,
          "y": 409.69,
          "pinned": false
        },
        "term:final-obstruent devoicing": {
          "x": 737.32,
          "y": 39.94,
          "pinned": false
        },
        "term:intrusive r": {
          "x": 451.37,
          "y": 597,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3390.52,
        "score": 3390.519299323675
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-29T00:15:58.512Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "phonology-processes-and-alternations",
      "puzzleRevision": "fnv1a32:6b0463c6",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 182.3,
          "pinned": false
        },
        "cluster:1": {
          "x": 781.18,
          "y": 318,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 453.7,
          "pinned": false
        },
        "cluster:3": {
          "x": 178.82,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:liaison": {
          "x": 610.69,
          "y": 298.19,
          "pinned": false
        },
        "term:final-obstruent devoicing": {
          "x": 726.76,
          "y": 482.02,
          "pinned": false
        },
        "term:intrusive r": {
          "x": 289.61,
          "y": 154.06,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "assimilation",
          "elision",
          "epenthesis",
          "metathesis",
          "sandhi"
        ],
        "cluster:1": [
          "underlying representation",
          "neutralization",
          "archiphoneme",
          "biuniqueness condition"
        ],
        "cluster:2": [
          "distinctive feature",
          "natural class",
          "homorganicity",
          "maximum onset principle"
        ],
        "cluster:3": [
          "inventory difference",
          "realizational difference",
          "distributional difference",
          "rhoticity"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "elision",
          "metathesis",
          "assimilation",
          "epenthesis",
          "sandhi"
        ],
        "cluster:1": [
          "archiphoneme",
          "biuniqueness condition",
          "underlying representation",
          "neutralization"
        ],
        "cluster:2": [
          "homorganicity",
          "maximum onset principle",
          "distinctive feature",
          "natural class"
        ],
        "cluster:3": [
          "rhoticity",
          "distributional difference",
          "realizational difference",
          "inventory difference"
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
        "totalLength": 755.7779419936835
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:20:00.155Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "phonology-processes-and-alternations",
      "puzzleRevision": "fnv1a32:6b0463c6",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:assimilation": {
          "x": 122.67,
          "y": 102.98
        },
        "term:elision": {
          "x": 98.69,
          "y": 29.01
        },
        "term:epenthesis": {
          "x": 262.98,
          "y": 116.75
        },
        "term:metathesis": {
          "x": 399.86,
          "y": 118.81
        },
        "term:sandhi": {
          "x": 476.55,
          "y": 25.01
        },
        "term:underlying representation": {
          "x": 707.35,
          "y": 42.68
        },
        "term:neutralization": {
          "x": 825.75,
          "y": 237.52
        },
        "term:archiphoneme": {
          "x": 890.17,
          "y": 44.05
        },
        "term:biuniqueness condition": {
          "x": 534.51,
          "y": 233.5
        },
        "term:distinctive feature": {
          "x": 602.11,
          "y": 574.95
        },
        "term:natural class": {
          "x": 466.35,
          "y": 405.66
        },
        "term:homorganicity": {
          "x": 388.9,
          "y": 575.12
        },
        "term:maximum onset principle": {
          "x": 789.41,
          "y": 520.05
        },
        "term:inventory difference": {
          "x": 83,
          "y": 205.12
        },
        "term:realizational difference": {
          "x": 125.66,
          "y": 477.27
        },
        "term:distributional difference": {
          "x": 308.62,
          "y": 306.65
        },
        "term:rhoticity": {
          "x": 175.02,
          "y": 255.9
        },
        "term:liaison": {
          "x": 551.75,
          "y": 106.15
        },
        "term:final-obstruent devoicing": {
          "x": 684.46,
          "y": 319.63
        },
        "term:intrusive r": {
          "x": 320.4,
          "y": 201.3
        },
        "cluster:0": {
          "x": 306.56,
          "y": 27.01
        },
        "cluster:1": {
          "x": 675.91,
          "y": 169.57
        },
        "cluster:2": {
          "x": 449.5,
          "y": 480.72
        },
        "cluster:3": {
          "x": 136.34,
          "y": 391.54
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:19:53.196Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-29T00:15:58.490Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
