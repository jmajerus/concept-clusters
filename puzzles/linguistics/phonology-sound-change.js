// Generated from content/puzzles/phonology-sound-change.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "phonology-sound-change",
  "title": "How Sound Systems Shift — Phonetic Law, Mergers, Splits, and Chain Shifts",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "phonetics-phonology"
  },
  "info": {
    "text": "Examines how sound systems transform across generations through regular sound laws, phonemic splits and mergers, vowel chain shifts, articulatory erosion balanced by analogy, and community diffusion.",
    "citations": [
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "David Hornsby",
        "publisher": "Hodder & Stoughton (Teach Yourself)",
        "year": "2014",
        "pages": "Ch. 2, 'Nineteenth-century philology' & Ch. 13, 'Mechanisms of language change' (e-book file pp. 32–36, 202–213)"
      },
      {
        "title": "Language: An Introduction to the Study of Speech",
        "author": "Edward Sapir",
        "publisher": "Harcourt, Brace (e-book edition)",
        "year": "2011",
        "pages": "Ch. VIII, 'Language as a Historical Product: Phonetic Law' (e-book file pp. 74–79)"
      },
      {
        "title": "Non-Ideal Foundations of Language",
        "author": "Jessica Keiser",
        "publisher": "Routledge",
        "year": "2023",
        "pages": "Ch. 2 §2.4.1–2.4.2, 'The Northern Cities Shift' & 'Martha's Vineyard' (e-book file pp. 30–31)"
      },
      {
        "title": "Extrafamilial reconstruction: diachronic loanword phonology and the linguistic history of Sakhalin (in Beyond Recorded History, eds. Cynthia Allen, Harold Koch, Don Daniels & Uta Reinöhl)",
        "author": "Martijn Knapen",
        "publisher": "De Gruyter Mouton",
        "year": "2026",
        "pages": "Ch. 3 §3.3, 'Loanword phonology' (e-book file pp. 91–97)"
      }
    ]
  },
  "clusters": [
    {
      "id": "sound-laws-and-reconstruction",
      "name": "Sound Laws and Comparative Evidence",
      "color": "teal",
      "fact": "Historical linguists reconstruct unrecorded ancestral sound systems by tracking systematic cross-linguistic correspondences and testing exceptionless-tending sound laws against apparent counterexamples.",
      "terms": [
        "Neogrammarian hypothesis",
        "Grimm's Law",
        "Verner's Law",
        "comparative reconstruction",
        "sound correspondence"
      ],
      "seeds": [
        "Neogrammarian hypothesis",
        "Grimm's Law"
      ],
      "termInfo": {
        "Grimm's Law": {
          "text": "The regular Proto-Indo-European to Germanic consonant shift turning voiceless stops [p, t, k] into fricatives [f, θ, x/h] (Latin canis vs. English hound) and voiced stops [b, d, g] into voiceless stops [p, t, k] (Latin duo vs. English two).",
          "links": [
            {
              "href": "wiki:Grimm's law"
            }
          ]
        },
        "Neogrammarian hypothesis": {
          "text": "The late-nineteenth-century thesis (Osthoff and Brugmann, 1878) that mechanical sound laws apply without exception across every word meeting the same phonetic condition within a speech community.",
          "links": [
            {
              "href": "wiki:Neogrammarian school"
            }
          ]
        },
        "Verner's Law": {
          "text": "Karl Verner's conditioning rule explaining apparent exceptions to Grimm's Law by showing that Proto-Indo-European stress placement determined whether medial fricatives became voiced.",
          "links": [
            {
              "href": "wiki:Verner's law"
            }
          ]
        },
        "comparative reconstruction": {
          "text": "The procedure of working backward from regular sound correspondences across basic vocabulary in sister languages to hypothesize forms in an unattested ancestor such as Proto-Indo-European.",
          "links": [
            {
              "href": "wiki:Comparative method"
            }
          ]
        },
        "sound correspondence": {
          "text": "A recurring match between sounds in cognate words across related languages (such as Latin /p/ matching Germanic /f/ in pater/father and piscis/fish) that signals shared descent rather than chance.",
          "links": [
            {
              "href": "wiki:Comparative method"
            }
          ]
        }
      },
      "info": {
        "text": "The foundational methods and classic laws used to trace how descendant languages diverged from a common ancestor.",
        "links": [
          {
            "href": "wiki:Historical linguistics"
          }
        ]
      }
    },
    {
      "id": "systemic-reorganizations",
      "name": "Structural Realignments of Sound Space",
      "color": "blue",
      "fact": "Diachronic sound changes can collapse or multiply a language's phonemic contrasts or trigger cascading chain shifts across vowel space to keep distinct words perceptually separated.",
      "terms": [
        "phonemic merger",
        "Great Vowel Shift",
        "phonemic split",
        "drag chain",
        "push chain",
        "Northern Cities Shift"
      ],
      "seeds": [
        "phonemic merger",
        "Great Vowel Shift"
      ],
      "termInfo": {
        "Great Vowel Shift": {
          "text": "The fifteenth-to-seventeenth-century transformation of English long vowels—diphthongizing high /iː, uː/ (bite, house) and raising mid /eː, oː, aː/ (beet, boot, mate)—that explains much of English's spelling-sound mismatch.",
          "links": [
            {
              "href": "wiki:Great Vowel Shift"
            }
          ]
        },
        "Northern Cities Shift": {
          "text": "A documented twentieth-century vowel chain shift across the Great Lakes region (from Milwaukee to Syracuse) in which shifting one short vowel triggered a domino rotation across neighboring vowels, linked by sociolinguists to social differentiation.",
          "links": [
            {
              "href": "wiki:Inland Northern American English"
            }
          ]
        },
        "drag chain": {
          "text": "A chain shift initiated when one sound vacates its articulatory slot (as when English /iː/ and /uː/ diphthongized), leaving empty space into which lower neighboring vowels (/eː, oː/) move up.",
          "links": [
            {
              "href": "wiki:Chain shift"
            }
          ]
        },
        "phonemic merger": {
          "text": "The collapse of two formerly distinct phonemes into one—such as the loss of the /ʍ/–/w/ distinction (which/witch, whales/Wales) in most varieties of English, or ten Classical Greek vowels merging into Modern Greek /i/.",
          "links": [
            {
              "href": "wiki:Phonological change"
            }
          ]
        },
        "phonemic split": {
          "text": "The divergence of one earlier phoneme into two distinct phonemes—such as the seventeenth-century FOOT–STRUT split that gave Southern England a new /ʌ/–/ʊ/ contrast (cud vs. could) absent in Northern England.",
          "links": [
            {
              "href": "wiki:Phonological change"
            }
          ]
        },
        "push chain": {
          "text": "A chain shift initiated when one sound encroaches on a neighbor's articulatory space (as when English /aː/ in mate raised toward [ɛː]), forcing the threatened vowel (beat) to move away to preserve contrast.",
          "links": [
            {
              "href": "wiki:Chain shift"
            }
          ]
        }
      },
      "info": {
        "text": "System-level rearrangements in which sound changes alter the number of contrasts or shift whole series of vowels in sequence.",
        "links": [
          {
            "href": "wiki:Chain shift"
          }
        ]
      }
    },
    {
      "id": "articulatory-and-structural-drivers",
      "name": "Articulatory Erosion and Structural Pressures",
      "color": "amber",
      "fact": "Internal sound change frequently reflects speakers reducing articulatory effort or shedding low-yield contrasts, while analogy periodically repairs the grammatical irregularities left behind by blind phonetic erosion.",
      "terms": [
        "vowel reduction",
        "analogy",
        "intervocalic weakening",
        "cluster simplification",
        "low functional load"
      ],
      "seeds": [
        "vowel reduction",
        "analogy"
      ],
      "termInfo": {
        "analogy": {
          "text": "A paradigm-leveling force that realigns irregular forms with regular patterns after sound change disrupts the link between sound and meaning—such as extending the -s plural from Old English stanas ('stones') to ship.",
          "links": [
            {
              "href": "wiki:Analogy"
            }
          ]
        },
        "cluster simplification": {
          "text": "The loss or assimilation of consonants inside complex clusters to ease articulation in speech, as in handbag > [hambag], sixth > [sɪkθ], and textbook > [tɛksbʊk].",
          "links": [
            {
              "href": "wiki:Cluster reduction"
            }
          ]
        },
        "intervocalic weakening": {
          "text": "The progressive voicing, spirantization, or loss of voiceless stops between vowels to maintain continuous airflow—illustrated from Latin to Spanish and French in aqua > agua, sapere > savoir, and mater > mère.",
          "links": [
            {
              "href": "wiki:Lenition"
            }
          ]
        },
        "low functional load": {
          "text": "A phonemic contrast that distinguishes very few word pairs (such as English /ʍ/ vs. /w/ in whales/Wales), making it a prime candidate for merger with little communicative cost.",
          "links": [
            {
              "href": "wiki:Functional load"
            }
          ]
        },
        "vowel reduction": {
          "text": "The weakening of unstressed vowels toward central schwa [ə] or complete deletion, which eroded Latin masculine -us and feminine -a endings in French (murus > mur, sala > salle).",
          "links": [
            {
              "href": "wiki:Vowel reduction"
            }
          ]
        }
      },
      "info": {
        "text": "Articulatory economy, contrast yield, and morphological repair forces operating inside a language's sound system.",
        "links": [
          {
            "href": "wiki:Sound change"
          }
        ]
      }
    },
    {
      "id": "diffusion-and-social-dynamics",
      "name": "Diffusion, Contact, and Social Spread",
      "color": "magenta",
      "fact": "Sound innovations do not transform every word or speaker overnight: they diffuse word by word, converge or level out during dialect contact, and speed up or stall depending on community network ties and social identity.",
      "terms": [
        "lexical diffusion",
        "accommodation",
        "dialect levelling",
        "actuation problem",
        "social network density"
      ],
      "seeds": [
        "lexical diffusion",
        "accommodation"
      ],
      "termInfo": {
        "accommodation": {
          "text": "Speakers' unconscious tendency to converge their pronunciation toward interlocutors they view favorably—for instance, Britons living in the United States adopting flapped intervocalic [ɾ] in better and matter.",
          "links": [
            {
              "href": "wiki:Communication accommodation theory"
            }
          ]
        },
        "actuation problem": {
          "text": "William Labov's foundational puzzle of why a particular sound change happens in a specific place at a specific time rather than elsewhere or earlier.",
          "links": [
            {
              "href": "wiki:Language change"
            }
          ]
        },
        "dialect levelling": {
          "text": "The reduction of competing regional variants in dialect contact (such as new towns or urban migration), retaining forms with the widest currency across the input varieties while pruning minority variants.",
          "links": [
            {
              "href": "wiki:Dialect levelling"
            }
          ]
        },
        "lexical diffusion": {
          "text": "The gradual spread of a sound change through the vocabulary word by word rather than hitting all phonetically eligible words at once—visible in English vacillation between /uː/ and /ʊ/ in roof, soot, and hoop.",
          "links": [
            {
              "href": "wiki:Lexical diffusion"
            }
          ]
        },
        "social network density": {
          "text": "Lesley Milroy's measure of how closely interconnected a community's ties are: dense, multiplex networks resist change (keeping Faroese conservative), whereas loose-knit networks with many weak ties accelerate innovation (as in Danish).",
          "links": [
            {
              "href": "wiki:Social network (sociolinguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "How sound changes spread across lexicons, dialects, and differently structured speech communities.",
        "links": [
          {
            "href": "wiki:Variation (linguistics)"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "phonetic-drift",
      "term": "phonetic drift",
      "clusters": [
        0,
        2
      ],
      "fact": "Edward Sapir showed that slow, directional phonetic drift—such as Germanic initial-syllable stress driving final-syllable erosion and parallel vowel mutation in English and German—gradually works through analogous words until historical linguists read its completed track as a regular sound law.",
      "info": {
        "text": "A long-term directional tendency in pronunciation that can carry separated sister languages (such as English and German) through strikingly parallel sound shifts centuries apart.",
        "links": [
          {
            "href": "wiki:Sound change"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Neogrammarian hypothesis",
        "vowel reduction"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    },
    {
      "id": "conditioned-sound-change",
      "term": "conditioned sound change",
      "clusters": [
        2,
        1
      ],
      "fact": "Unlike an unconditioned shift that relabels every token of a phoneme uniformly, a conditioned sound change triggered by neighboring sounds (such as *o fronting to *ö only before *i in early Germanic *foti > feet) rearranges the phonological system by producing phonemic splits and mergers.",
      "info": {
        "text": "A sound change restricted to a specific phonetic environment, altering the distribution of contrasts in a language's phoneme inventory.",
        "links": [
          {
            "href": "wiki:Phonological change"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "phonemic split"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 1
      }
    },
    {
      "id": "loanword-phonology",
      "term": "loanword phonology",
      "clusters": [
        0,
        3
      ],
      "fact": "Borrowed words undergo systematic native adaptation and community conventionalization (as in Sakhalin Amuric–Tungusic–Ainuic and English–Japanese loans), generating near-regular affinal sound correspondences that historical linguists must distinguish from inherited cognates.",
      "info": {
        "text": "The study of how recipient languages systematically reshape foreign words to fit native phoneme inventories and phonotactics, leaving layered sound correspondences in the historical record.",
        "links": [
          {
            "href": "wiki:Loanword"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "sound correspondence",
        null
      ]
    }
  ],
  "lenses": [
    {
      "id": "effort-and-inventory-reduction",
      "prompt": "Which four terms name sound changes that either cut articulatory effort in speech (weakening vowels, intervocalic stops, or consonant clusters) or shrink a phoneme inventory by collapsing two contrasts into one?",
      "explanation": "Vowel reduction weakens unstressed vowels toward schwa or loss, intervocalic weakening softens or drops stops between vowels (Latin mater > French mère), cluster simplification trims complex consonant groups (handbag > hambag), and phonemic merger shrinks the phoneme inventory by collapsing two contrasts into one (which/witch). Phonemic split adds a contrast, analogy repairs morphological paradigms rather than cutting articulatory effort, and dialect levelling is an external dialect-contact filter rather than an internal articulatory or merger mechanism.",
      "label": "Articulatory Erosion and Contrast Collapse",
      "targets": [
        "vowel reduction",
        "intervocalic weakening",
        "cluster simplification",
        "phonemic merger"
      ],
      "reasons": {
        "cluster simplification": "Reduces complex consonant sequences (e.g., handbag -> [hambag]) to ease articulation.",
        "intervocalic weakening": "Voices, spirantizes, or deletes stops between vowels (Latin aqua > agua, mater > mère) to preserve continuous airflow.",
        "phonemic merger": "Collapses two previously distinct phonemes into one, shrinking the phoneme inventory.",
        "vowel reduction": "Weakens unstressed vowels toward schwa or complete deletion (Latin murus > French mur)."
      }
    },
    {
      "id": "vowel-chain-shifts",
      "prompt": "Which four terms specifically name the two causal directions of a vowel chain shift and the two historical or ongoing English vowel chain shifts examined here?",
      "explanation": "Drag chain (a vacated slot pulling neighboring vowels in) and push chain (an encroaching vowel forcing a neighbor aside) name the two causal directions of a vowel chain shift; the Great Vowel Shift exemplifies a completed historical chain shift combining both mechanisms, while the Northern Cities Shift exemplifies a documented ongoing vowel chain shift in the Great Lakes region. Grimm's Law is a consonant shift rather than a vowel chain shift.",
      "label": "Vowel Chain-Shift Dynamics",
      "targets": [
        "drag chain",
        "push chain",
        "Great Vowel Shift",
        "Northern Cities Shift"
      ],
      "reasons": {
        "Great Vowel Shift": "Completed Early Modern English long-vowel shift combining drag-chain and push-chain stages.",
        "Northern Cities Shift": "Ongoing Great Lakes short-vowel chain shift documented since the 1960s.",
        "drag chain": "Chain shift initiated when a departing vowel leaves space into which a neighboring vowel moves.",
        "push chain": "Chain shift initiated when a moving vowel crowds a neighbor and forces it out of the way."
      }
    },
    {
      "id": "beyond-exceptionless-laws",
      "prompt": "The Neogrammarian hypothesis proposed exceptionless sound laws. Which five concepts name (1) the stress-conditioned law explaining Grimm's Law exceptions, (2) paradigm repair countering blind erosion, (3) word-by-word uneven spread, (4) Labov's puzzle of why a change starts in one place and time, and (5) contact-borrowed correspondences outside genetic descent?",
      "explanation": "Verner's Law resolved apparent exceptions to Grimm's Law via PIE stress placement; analogy repairs irregular paradigms left by blind sound change; lexical diffusion shows changes spreading word by word rather than hitting every eligible word simultaneously; the actuation problem asks why a shift starts in a specific place and time; and loanword phonology introduces borrowed affinal correspondences outside genetic sound laws. The Neogrammarian hypothesis, Grimm's Law, comparative reconstruction, and sound correspondence form the core sound-law framework rather than its exceptions, limits, or contact counter-cases.",
      "label": "Exceptions, Diffusion, and Puzzles of Sound Law",
      "targets": [
        "Verner's Law",
        "analogy",
        "lexical diffusion",
        "actuation problem",
        "loanword phonology"
      ],
      "reasons": {
        "Verner's Law": "Explained apparent exceptions to Grimm's Law through ancestral Indo-European stress position.",
        "actuation problem": "William Labov's puzzle of why a given sound change triggers in one particular place and time.",
        "analogy": "Restores regular sound-meaning links across grammatical paradigms when sound change disrupts them.",
        "lexical diffusion": "Demonstrates that a sound change can move gradually through the lexicon word by word.",
        "loanword phonology": "Generates near-regular borrowed correspondences through contact conventionalization rather than inherited sound laws."
      }
    },
    {
      "id": "social-contact-forces",
      "prompt": "Which five concepts explain how speaker interaction, community network structure, language contact, or social-identity differentiation shapes the spread or direction of sound change—including a modern American vowel shift linked to social divergence?",
      "explanation": "Accommodation captures speaker-to-speaker accent convergence; dialect levelling captures the pruning of minority variants in dialect contact; social network density explains why close-knit communities resist external change while loose-knit networks accelerate it; the Northern Cities Shift shows a modern chain shift linked to social divergence; and loanword phonology depends on community conventionalization across language contact. Lexical diffusion and the actuation problem apply to internal as well as external change without specifically naming community interaction or contact dynamics.",
      "label": "Community, Contact, and Social Spread",
      "targets": [
        "accommodation",
        "dialect levelling",
        "social network density",
        "Northern Cities Shift",
        "loanword phonology"
      ],
      "reasons": {
        "Northern Cities Shift": "Documented Great Lakes vowel shift hypothesized to reflect social differentiation during mid-twentieth-century demographic change.",
        "accommodation": "Unconscious pronunciation convergence between speakers in contact.",
        "dialect levelling": "Selection of widely shared variants and loss of minority forms in dialect-mixing settings.",
        "loanword phonology": "Community conventionalization of adapted foreign sounds during language contact.",
        "social network density": "Dense multiplex ties slow external change (Faroese), while loose weak-tie networks speed it up (Danish)."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How Sound Systems Shift Over Time",
    "summary": "How sound systems evolve through sound laws, phonemic splits and mergers, vowel chain shifts, articulatory erosion and analogy, and community diffusion.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "No spoken language stands still. Across generations, entire series of consonants and vowels drift, merge, split, and rotate—reshaping grammar and leaving spelling behind as a fossil record of earlier pronunciation.\r\n\r\n## Sound Laws and Comparative Evidence\r\n\r\nModern historical phonology began when eighteenth- and nineteenth-century philologists noticed that similarities across Sanskrit, Greek, Latin, and the Germanic languages were too systematic to be coincidence. Regular **sound correspondences**—such as Latin `/p/` matching Germanic `/f/` in *pater/father* and *piscis/fish*—allowed scholars to practice **comparative reconstruction**, working backward to unattested ancestors like Proto-Indo-European. Jakob Grimm codified the Germanic consonant rotation as **Grimm's Law** (Proto-Indo-European voiceless stops `[p, t, k]` shifting to fricatives `[f, θ, x/h]`, and voiced stops `[b, d, g]` becoming voiceless `[p, t, k]`). Pushing for scientific rigor, the late-nineteenth-century **Neogrammarian hypothesis** (Osthoff and Brugmann, 1878) proposed that mechanical sound laws apply without exception to every word meeting the same phonetic condition. Apparent counterexamples to Grimm's Law were famously explained by a second law—**Verner's Law**, conditioned by ancestral stress position—or by grammatical **analogy**.\r\n\r\n## Articulatory Erosion, Drift, and Structural Realignment\r\n\r\nWhy do sounds move in the first place? Many internal changes reduce articulatory effort: unstressed vowels undergo **vowel reduction** toward schwa or complete deletion (turning Latin *murus* into French *mur*), complex consonant groups undergo **cluster simplification** (*handbag* > `[hambag]`), and voiceless stops between vowels undergo **intervocalic weakening** (Latin *aqua* > Spanish *agua*, *sapere* > French *savoir*, *mater* > French *mère*). Contrasts with **low functional load**—distinguishing very few minimal pairs, like English `/ʍ/` versus `/w/` in *whales/Wales*—readily undergo **phonemic merger**. Meanwhile, **analogy** acts as a housekeeping force, repairing paradigms that blind sound erosion scrambles (extending the regular *-s* plural from Old English *stanas* 'stones' to nouns like *ship*).\r\n\r\nEdward Sapir showed that slow, directional **phonetic drift** can carry separated sister languages down parallel tracks for centuries: early Germanic initial-syllable stress drove unstressed final-syllable loss and conditioned vowel fronting (*foti* > *feet*, *fuossi* > *Füsse*) in both English and German hundreds of years apart. Crucially, Sapir distinguished unconditioned shifts (which merely relabel a sound) from **conditioned sound change**, which depends on neighboring sounds and rearranges the phoneme inventory through **phonemic splits** (like the seventeenth-century Southern English FOOT–STRUT split creating `/ʌ/` vs. `/ʊ/`) and mergers.\r\n\r\n::: {.note .insight}\r\nNot all sound changes shrink inventories. In a vowel chain shift, one shifting vowel either vacates a space into which lower vowels rise (**drag chain**) or crowds a neighbor and forces it out of the way (**push chain**), preserving contrast spacing across the vowel system.\r\n:::\r\n\r\nThe **Great Vowel Shift** of fifteenth-to-seventeenth-century English combined both dynamics: high long `/iː/` and `/uː/` diphthongized (*bite*, *house*), dragging `/eː/` and `/oː/` upward (*beet*, *boot*), while `/aː/` (*mate*) raised and pushed `/ɛː/` (*beat*) ahead of it.\r\n\r\n## Social Diffusion, Contact, and the Actuation Problem\r\n\r\nDialect geography and variationist sociolinguistics complicated the neat Neogrammarian picture. Sound changes in progress often show **lexical diffusion**, spreading unevenly word by word (as in modern vacillation between `/uː/` and `/ʊ/` in *roof*, *soot*, and *hoop*). When speakers of different dialects meet, **accommodation** pulls their accents toward one another and **dialect levelling** prunes minority variants in favor of widely shared ones. Community structure governs pace: as Lesley Milroy showed, high **social network density** (dense, multiplex ties) keeps isolated varieties like Faroese conservative, whereas loose-knit networks rich in weak ties accelerate simplification as in Danish.\r\n\r\nEven harder is William Labov's **actuation problem**: why does a given shift ignite in one place and moment rather than another? Sometimes social identity overrides communicative efficiency altogether. On Martha's Vineyard, local fishers revived older vowels to mark island solidarity against mainlanders; across the Great Lakes, the ongoing **Northern Cities Shift** rotated short vowels in a chain shift that sociolinguists have linked to social differentiation during mid-twentieth-century demographic change. Finally, **loanword phonology** bridges historical reconstruction and social contact: as communities conventionalize borrowed vocabulary (for example, English loans in Japanese or Tungusic loans in Amur Nivkh), they create near-regular *affinal* correspondences that historical linguists must carefully separate from genetic inheritance."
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
      "puzzleId": "phonology-sound-change",
      "puzzleRevision": "fnv1a32:809f88c4",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:Neogrammarian hypothesis": {
          "x": 393.5,
          "y": 178.82,
          "pinned": false
        },
        "term:Grimm's Law": {
          "x": 414.43,
          "y": 23,
          "pinned": false
        },
        "term:Verner's Law": {
          "x": 521.64,
          "y": 76.68,
          "pinned": false
        },
        "term:comparative reconstruction": {
          "x": 249.98,
          "y": 25.92,
          "pinned": false
        },
        "term:sound correspondence": {
          "x": 210.4,
          "y": 214.71,
          "pinned": false
        },
        "term:phonemic merger": {
          "x": 749.38,
          "y": 151.52,
          "pinned": false
        },
        "term:Great Vowel Shift": {
          "x": 884.45,
          "y": 89.1,
          "pinned": false
        },
        "term:phonemic split": {
          "x": 649.59,
          "y": 54.25,
          "pinned": false
        },
        "term:drag chain": {
          "x": 769.13,
          "y": 23,
          "pinned": false
        },
        "term:push chain": {
          "x": 729.67,
          "y": 285.85,
          "pinned": false
        },
        "term:Northern Cities Shift": {
          "x": 871.85,
          "y": 256.33,
          "pinned": false
        },
        "term:vowel reduction": {
          "x": 592.95,
          "y": 453.52,
          "pinned": false
        },
        "term:analogy": {
          "x": 654.15,
          "y": 353.52,
          "pinned": false
        },
        "term:intervocalic weakening": {
          "x": 484.34,
          "y": 577.09,
          "pinned": false
        },
        "term:cluster simplification": {
          "x": 673.11,
          "y": 597,
          "pinned": false
        },
        "term:low functional load": {
          "x": 752.22,
          "y": 438.65,
          "pinned": false
        },
        "term:lexical diffusion": {
          "x": 222.64,
          "y": 383.26,
          "pinned": false
        },
        "term:accommodation": {
          "x": 358.15,
          "y": 339.48,
          "pinned": false
        },
        "term:dialect levelling": {
          "x": 231.79,
          "y": 589.3,
          "pinned": false
        },
        "term:actuation problem": {
          "x": 342.97,
          "y": 481.16,
          "pinned": false
        },
        "term:social network density": {
          "x": 91.3,
          "y": 492.3,
          "pinned": false
        },
        "term:phonetic drift": {
          "x": 489.59,
          "y": 360.16,
          "pinned": false
        },
        "term:conditioned sound change": {
          "x": 587.5,
          "y": 224.01,
          "pinned": false
        },
        "term:loanword phonology": {
          "x": 78.7,
          "y": 318.17,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4359.02,
        "score": 4359.024809107308
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-29T00:18:46.417Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "phonology-sound-change",
      "puzzleRevision": "fnv1a32:809f88c4",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 844.11,
          "y": 367.21,
          "pinned": false
        },
        "cluster:1": {
          "x": 200.86,
          "y": 318.77,
          "pinned": true
        },
        "cluster:2": {
          "x": 488.65,
          "y": 493.93,
          "pinned": false
        },
        "cluster:3": {
          "x": 564.34,
          "y": 188.04,
          "pinned": true
        }
      },
      "bridges": {
        "term:phonetic drift": {
          "x": 636.53,
          "y": 358.51,
          "pinned": false
        },
        "term:conditioned sound change": {
          "x": 256.1,
          "y": 507.53,
          "pinned": false
        },
        "term:loanword phonology": {
          "x": 803.9,
          "y": 188.47,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Neogrammarian hypothesis",
          "Grimm's Law",
          "Verner's Law",
          "comparative reconstruction",
          "sound correspondence"
        ],
        "cluster:1": [
          "phonemic merger",
          "Great Vowel Shift",
          "phonemic split",
          "drag chain",
          "push chain",
          "Northern Cities Shift"
        ],
        "cluster:2": [
          "vowel reduction",
          "analogy",
          "intervocalic weakening",
          "cluster simplification",
          "low functional load"
        ],
        "cluster:3": [
          "lexical diffusion",
          "accommodation",
          "dialect levelling",
          "actuation problem",
          "social network density"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Verner's Law",
          "sound correspondence",
          "comparative reconstruction",
          "Neogrammarian hypothesis",
          "Grimm's Law"
        ],
        "cluster:1": [
          "push chain",
          "phonemic merger",
          "Northern Cities Shift",
          "Great Vowel Shift",
          "phonemic split",
          "drag chain"
        ],
        "cluster:2": [
          "vowel reduction",
          "intervocalic weakening",
          "cluster simplification",
          "low functional load",
          "analogy"
        ],
        "cluster:3": [
          "accommodation",
          "dialect levelling",
          "social network density",
          "lexical diffusion",
          "actuation problem"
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
        "totalLength": 710.697931306953
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:18:29.906Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "phonology-sound-change",
      "puzzleRevision": "fnv1a32:809f88c4",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:Neogrammarian hypothesis": {
          "x": 576.06,
          "y": 260.69
        },
        "term:Grimm's Law": {
          "x": 385.07,
          "y": 52
        },
        "term:Verner's Law": {
          "x": 693.31,
          "y": 171.01
        },
        "term:comparative reconstruction": {
          "x": 715.05,
          "y": 33.97
        },
        "term:sound correspondence": {
          "x": 449.46,
          "y": 192.06
        },
        "term:phonemic merger": {
          "x": 841.09,
          "y": 173.24
        },
        "term:Great Vowel Shift": {
          "x": 785.16,
          "y": 431.62
        },
        "term:phonemic split": {
          "x": 945.9,
          "y": 582.71
        },
        "term:drag chain": {
          "x": 766.61,
          "y": 247.52
        },
        "term:push chain": {
          "x": 993.57,
          "y": 430.76
        },
        "term:Northern Cities Shift": {
          "x": 960.92,
          "y": 118.13
        },
        "term:vowel reduction": {
          "x": 584.49,
          "y": 459.28
        },
        "term:analogy": {
          "x": 371.52,
          "y": 465.24
        },
        "term:intervocalic weakening": {
          "x": 240.65,
          "y": 623.99
        },
        "term:cluster simplification": {
          "x": 714.7,
          "y": 622.99
        },
        "term:low functional load": {
          "x": 466.04,
          "y": 628
        },
        "term:lexical diffusion": {
          "x": 123.55,
          "y": 52
        },
        "term:accommodation": {
          "x": 86.9,
          "y": 501.78
        },
        "term:dialect levelling": {
          "x": 102.51,
          "y": 384.68
        },
        "term:actuation problem": {
          "x": 230.09,
          "y": 487.35
        },
        "term:social network density": {
          "x": 123.27,
          "y": 206.02
        },
        "term:phonetic drift": {
          "x": 481.26,
          "y": 363.24
        },
        "term:conditioned sound change": {
          "x": 768.78,
          "y": 517.14
        },
        "term:loanword phonology": {
          "x": 323.6,
          "y": 119.23
        },
        "cluster:0": {
          "x": 619.81,
          "y": 90.89
        },
        "cluster:1": {
          "x": 889.34,
          "y": 342.93
        },
        "cluster:2": {
          "x": 474.51,
          "y": 555.03
        },
        "cluster:3": {
          "x": 298.11,
          "y": 277.72
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:18:13.483Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-30T17:17:27.603Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
