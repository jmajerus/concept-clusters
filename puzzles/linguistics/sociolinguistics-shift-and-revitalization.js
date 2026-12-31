// Generated from content/puzzles/sociolinguistics-shift-and-revitalization.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sociolinguistics-shift-and-revitalization",
  "title": "When Languages Fade — Shift, Endangerment, and Revitalization",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "sociolinguistics"
  },
  "info": {
    "text": "Why communities abandon ancestral tongues, what ecological and cultural knowledge erodes when languages fall silent, and how documentation and immersion programs work to revive them.",
    "links": [
      {
        "href": "wiki:Sociolinguistics"
      }
    ],
    "citations": [
      {
        "title": "When Languages Die: The Extinction of the World's Languages and the Erosion of Human Knowledge",
        "author": "K. David Harrison",
        "publisher": "Oxford University Press",
        "year": "2007"
      },
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "David Hornsby",
        "publisher": "John Murray Press",
        "year": "2014"
      },
      {
        "title": "Language shift",
        "url": "https://en.wikipedia.org/wiki/Language_shift"
      },
      {
        "title": "Endangered language",
        "url": "https://en.wikipedia.org/wiki/Endangered_language"
      },
      {
        "title": "Language revitalization",
        "url": "https://en.wikipedia.org/wiki/Language_revitalization"
      },
      {
        "title": "Traditional ecological knowledge",
        "url": "https://en.wikipedia.org/wiki/Traditional_ecological_knowledge"
      },
      {
        "title": "The Long-Dead Native Language Wopânâak is Revived",
        "author": "Justin Shatwell",
        "publisher": "New England magazine",
        "year": "2012",
        "url": "https://newengland.com/article/features/wampanoag-language"
      }
    ]
  },
  "clusters": [
    {
      "id": "shift-and-erosion",
      "name": "Language Shift & Fluency Erosion",
      "color": "teal",
      "fact": "Languages rarely disappear overnight: communities gradually abandon an ancestral tongue as a dominant language encroaches on public and private settings, breaking transmission to children and eroding fluency among isolated speakers.",
      "terms": [
        "language shift",
        "language attrition",
        "domain loss",
        "intergenerational transmission",
        "heritage speaker",
        "semi-speaker"
      ],
      "seeds": [
        "language shift",
        "language attrition"
      ],
      "termInfo": {
        "domain loss": "The progressive contraction of social settings in which a minority language is used—retreating from government, schooling, and trade until only home conversation or ritual remains.",
        "heritage speaker": {
          "text": "A person raised in a household where a minority or ancestral language is spoken who becomes dominant in the surrounding majority language, often retaining stronger comprehension than active fluency.",
          "links": [
            {
              "href": "wiki:Heritage language"
            }
          ]
        },
        "intergenerational transmission": "The natural passing of a language from parents and elders to children in daily life—the primary diagnostic of whether a language will survive.",
        "language attrition": {
          "text": "The gradual forgetting of vocabulary, idioms, and grammatical rules within an individual speaker caused by isolation and lack of everyday conversational partners.",
          "links": [
            {
              "href": "wiki:Language attrition"
            }
          ]
        },
        "language shift": {
          "text": "The community-wide transition from speaking an ancestral language to speaking a socially or economically dominant language across generations, as in post-war Oberwart, Austria.",
          "links": [
            {
              "href": "wiki:Language shift"
            }
          ]
        },
        "semi-speaker": {
          "text": "An imperfect speaker of an obsolescent language who commands passive comprehension or partial grammatical competence after community-wide transmission has faltered.",
          "links": [
            {
              "href": "wiki:Speaker types"
            }
          ]
        }
      },
      "info": {
        "text": "The social and individual processes by which a community transfers to a dominant language and fluency in the ancestral tongue erodes.",
        "links": [
          {
            "href": "wiki:Language shift"
          }
        ]
      }
    },
    {
      "id": "endangerment-and-loss",
      "name": "Endangerment, Obsolescence & Loss",
      "color": "blue",
      "fact": "Demographic pressure, stigma, and coercive state policies push threatened languages along a steep slope from vulnerability to moribundity and silence—though communities increasingly view dormant tongues as sleeping rather than dead.",
      "terms": [
        "endangered language",
        "language death",
        "moribund language",
        "sleeping language",
        "linguicide"
      ],
      "seeds": [
        "endangered language",
        "language death"
      ],
      "termInfo": {
        "endangered language": {
          "text": "A living language at risk of falling out of use as its speakers shift to a dominant tongue—a category covering roughly 40 percent of the world's languages.",
          "links": [
            {
              "href": "wiki:Endangered language"
            }
          ]
        },
        "language death": {
          "text": "The point at which a language loses its last native speakers in a living community—whether through gradual shift, as in Cornish and Manx, or sudden catastrophe.",
          "links": [
            {
              "href": "wiki:Language death"
            }
          ]
        },
        "linguicide": "The deliberate suppression or destruction of a language through state bans, forced relocation, or punitive schooling aimed at assimilating minority speakers.",
        "moribund language": "A language no longer being learned by children as a native mother tongue, leaving only aging generations of fluent speakers.",
        "sleeping language": "A dormant language with no living native speakers that communities regard as recoverable from historical archives and field notes rather than permanently extinct, such as Tunica, or Wampanoag before its revival."
      },
      "info": {
        "text": "Stages of linguistic vulnerability and disappearance, from endangered and moribund status to language death or coercive suppression.",
        "links": [
          {
            "href": "wiki:Endangered language"
          }
        ]
      }
    },
    {
      "id": "diversity-and-knowledge",
      "name": "Diversity & Embedded Knowledge",
      "color": "amber",
      "fact": "Linguistic diversity is concentrated in small indigenous communities whose unwritten languages encode generations of ecological observation, oral history, and unique grammatical lineages found nowhere else.",
      "terms": [
        "linguistic diversity",
        "oral tradition",
        "traditional ecological knowledge",
        "language isolate"
      ],
      "seeds": [
        "linguistic diversity",
        "oral tradition"
      ],
      "termInfo": {
        "language isolate": {
          "text": "A natural language with no demonstrable genealogical relatives—such as Basque in Western Europe—whose disappearance erases an entire unique branch of human linguistic history.",
          "links": [
            {
              "href": "wiki:Language isolate"
            }
          ]
        },
        "linguistic diversity": "The variety of distinct languages and families across a region, heavily concentrated in small communities—as in Vanuatu's 109 languages among roughly 200,000 inhabitants.",
        "oral tradition": {
          "text": "Histories, laws, poetry, and ecological lore carried across generations by spoken memory and performance, vulnerable to rapid loss when transmission breaks.",
          "links": [
            {
              "href": "wiki:Oral tradition"
            }
          ]
        },
        "traditional ecological knowledge": {
          "text": "Place-specific classifications of species, landscapes, and lifeways packaged efficiently in local vocabulary—such as Siberian Tofa and Todzhu terms specifying a reindeer's age, sex, and rideability in one word.",
          "links": [
            {
              "href": "wiki:Traditional ecological knowledge"
            }
          ]
        }
      },
      "info": {
        "text": "The uneven global distribution of languages and the irreplaceable ecological and historical knowledge embedded inside threatened tongues.",
        "links": [
          {
            "href": "wiki:Traditional ecological knowledge"
          }
        ]
      }
    },
    {
      "id": "documentation-and-renewal",
      "name": "Documentation & Revitalization",
      "color": "magenta",
      "fact": "While outsiders cannot save a language without its speakers, linguists and communities partner to record endangered tongues in natural use and build immersion programs that bring dormant or declining languages back into daily life.",
      "terms": [
        "language documentation",
        "language revitalization",
        "language reclamation",
        "language nest",
        "master-apprentice program"
      ],
      "seeds": [
        "language documentation",
        "language revitalization"
      ],
      "termInfo": {
        "language documentation": {
          "text": "The creation of a lasting, annotated audio, video, and textual record of a language in natural community use before fluent speakers pass away.",
          "links": [
            {
              "href": "wiki:Language documentation"
            }
          ]
        },
        "language nest": {
          "text": "An early-childhood immersion setting—pioneered by Māori kōhanga reo in New Zealand—where fluent elders speak exclusively the ancestral language with preschoolers.",
          "links": [
            {
              "href": "wiki:Language nest"
            }
          ]
        },
        "language reclamation": "Community-led revival of a sleeping or severely disrupted language using archival texts, dictionaries, and field recordings to restore heritage speech, as in Wampanoag and Cornish.",
        "language revitalization": {
          "text": "Community and institutional efforts to halt language decline, restore prestige, and rebuild everyday transmission—exemplified by Welsh and Catalan.",
          "links": [
            {
              "href": "wiki:Language revitalization"
            }
          ]
        },
        "master-apprentice program": {
          "text": "A one-on-one immersion method pairing a fluent elder with a dedicated adult learner during daily activities without translating through the dominant language, pioneered in California.",
          "links": [
            {
              "href": "wiki:Master-Apprentice Language Learning Program"
            }
          ]
        }
      },
      "info": {
        "text": "Methods for recording endangered languages and restoring active community use, from archival documentation to elder-child immersion.",
        "links": [
          {
            "href": "wiki:Language revitalization"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "leaky-diglossia",
      "term": "leaky diglossia",
      "clusters": [
        0,
        1
      ],
      "fact": "When economic or social change breaks stable diglossia and lets a dominant language leak into formerly protected home domains, gradual domain loss tips a community toward moribundity and language death.",
      "info": {
        "text": "The breakdown of stable functional separation between High and Low varieties, allowing a dominant language to overtake intimate and community domains.",
        "links": [
          {
            "href": "wiki:Diglossia"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "domain loss",
        "language death"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    },
    {
      "id": "knowledge-erosion",
      "term": "knowledge erosion",
      "clusters": [
        1,
        2
      ],
      "fact": "When unwritten languages fall moribund and lose their last speakers, place-specific ecological classifications, calendars, and oral histories vanish alongside the vocabulary that packaged them.",
      "info": "The loss of accumulated ecological, taxonomic, and cultural knowledge that occurs when a speech community abandons an unwritten ancestral language.",
      "relationKind": "dynamic",
      "idealTerms": [
        "language death",
        "traditional ecological knowledge"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "orthography",
      "term": "orthography",
      "clusters": [
        2,
        3
      ],
      "fact": "Developing a practical orthography turns fragile oral tradition into 'sticky' written records that preserve embedded knowledge and supply teaching materials for revitalization and reclamation.",
      "info": {
        "text": "A standardized writing system and spelling convention that lets an unwritten language be recorded, taught, and transmitted beyond face-to-face memory.",
        "links": [
          {
            "href": "wiki:Orthography"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "oral tradition",
        "language documentation"
      ],
      "direction": {
        "kind": "outward"
      }
    },
    {
      "id": "immersion",
      "term": "immersion",
      "clusters": [
        3,
        0
      ],
      "fact": "Protected immersion settings—from elder-led preschool nests to adult pairings—counter domain loss directly by creating daily spaces where only the ancestral tongue is spoken, restarting intergenerational transmission.",
      "info": {
        "text": "Teaching or community practice conducted exclusively in a target language so learners acquire active fluency through everyday interaction.",
        "links": [
          {
            "href": "wiki:Language immersion"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "language nest",
        "intergenerational transmission"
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
      "id": "speaker-profiles",
      "prompt": "Which two terms name profiles of individual speakers whose proficiency in an ancestral language is partial or asymmetric relative to the surrounding majority language?",
      "explanation": "Both heritage speakers and semi-speakers describe individuals whose competence in an ancestral language is partial or overshadowed by a dominant surrounding language. Language attrition is a process of forgetting rather than a speaker profile, and moribund or sleeping languages describe whole languages rather than individual speakers.",
      "label": "Partial-fluency speaker profiles",
      "targets": [
        "heritage speaker",
        "semi-speaker"
      ],
      "reasons": {
        "heritage speaker": "Raised with an ancestral language at home while growing dominant in the surrounding majority language, often with stronger comprehension than active speech.",
        "semi-speaker": "An imperfect speaker of an obsolescent language retaining passive understanding or partial grammar after community transmission weakens."
      }
    },
    {
      "id": "vitality-ladder",
      "prompt": "Which three terms classify a language's demographic status along the spectrum of threat—from still spoken under pressure, to no longer learned by children, to dormant with no living native speakers?",
      "explanation": "Endangered, moribund, and sleeping languages form a demographic vitality ladder: living under pressure, no longer acquired by children, and dormant with no living native speakers yet potentially recoverable. Language death names the terminal event rather than a recoverable or threatened status, and language isolate classifies genealogical relatedness rather than endangerment.",
      "label": "Demographic threat statuses",
      "targets": [
        "endangered language",
        "moribund language",
        "sleeping language"
      ],
      "reasons": {
        "endangered language": "A living language still spoken today but threatened as speakers shift toward a dominant tongue.",
        "moribund language": "A language no longer being learned by children as a native mother tongue, spoken only by older generations.",
        "sleeping language": "A dormant language with no living native speakers that communities view as recoverable from archival records."
      }
    },
    {
      "id": "immersion-methods",
      "prompt": "Which three terms name immersion-centered practices or programs designed to rebuild active fluency—whether the overarching method itself, preschool elder-child spaces, or one-on-one adult learner pairings?",
      "explanation": "Immersion is the core principle of speaking exclusively in the target language, and language nests (elder-preschool) and master-apprentice programs (elder-adult) are the two flagship immersion models built to restart active transmission. Language documentation records usage rather than teaching via immersion, while revitalization and reclamation are broader umbrella movements.",
      "label": "Immersion-centered renewal methods",
      "targets": [
        "immersion",
        "language nest",
        "master-apprentice program"
      ],
      "reasons": {
        "immersion": "The core practice of conducting daily interaction exclusively in the target language to build active fluency.",
        "language nest": "An early-childhood immersion space where fluent elders speak only the ancestral language with preschoolers.",
        "master-apprentice program": "A one-on-one immersion pairing between a fluent elder and an adult learner during everyday routines."
      }
    },
    {
      "id": "shift-cascade",
      "prompt": "Which three terms trace the causal sequence by which stable bilingualism unravels—starting when a dominant tongue invades previously protected settings, shrinking the minority language's uses, until the community transfers to the dominant tongue across generations?",
      "explanation": "Stable bilingualism unravels through leaky diglossia (when a dominant language breaks into protected domains), producing domain loss (the shrinking of settings where the minority tongue is spoken), and culminating in community-wide language shift across generations. Language attrition happens within an individual rather than across community domains, and linguicide denotes deliberate coercion rather than the erosion of bilingual balance.",
      "label": "How stable bilingualism unravels",
      "targets": [
        "leaky diglossia",
        "domain loss",
        "language shift"
      ],
      "reasons": {
        "domain loss": "The progressive shrinking of social settings in which the minority language continues to be used.",
        "language shift": "The resulting community-wide transfer from the ancestral tongue to the dominant language across generations.",
        "leaky diglossia": "The initial breakdown of functional separation that allows the dominant language to invade protected home and local domains."
      }
    },
    {
      "id": "child-transmission-threshold",
      "prompt": "Which two terms directly mark the presence and absence of child acquisition—one naming the natural transmission of a language from parents to children, and the other classifying a language that children have stopped learning as a mother tongue?",
      "explanation": "Intergenerational transmission—parents and elders passing a tongue to children in daily life—is the primary engine of linguistic vitality, while a moribund language marks the crossing of that threshold once children stop acquiring it as a native mother tongue. Language nest names an immersion program rather than natural parent-to-child transmission, and sleeping language denotes a dormant tongue with no living native speakers at all.",
      "label": "The generational threshold",
      "targets": [
        "intergenerational transmission",
        "moribund language"
      ],
      "reasons": {
        "intergenerational transmission": "Names the everyday passing of a language from parents and elders to children, the decisive indicator of linguistic vitality.",
        "moribund language": "Classifies a language once children cease learning it as their native mother tongue, leaving only older speakers."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "sociolinguistics-contact-and-creoles",
        "reason": "Step back to see the broader range of language-contact outcomes—borrowing, areal convergence, pidgins, and creoles—before asymmetric contact tips into shift."
      },
      {
        "id": "sociolinguistics-standardization-and-policy",
        "reason": "Examine how national standards, prescriptivism, and state language planning can either marginalize minority languages or grant them official protection."
      },
      {
        "id": "language-in-society",
        "reason": "Review diglossia, overt and covert prestige, and speech communities—the everyday social dynamics that underpin both language maintenance and shift."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Why Languages Disappear—and How Communities Bring Them Back",
    "summary": "How leaky diglossia and domain loss drive language shift, what ecological and cultural knowledge vanishes with moribund tongues, and how documentation and immersion revive threatened languages.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "Of the roughly 6,900 languages spoken at the turn of the twenty-first century, demographic trends put nearly half at risk of falling silent within a century. Languages do not die of natural old age or structural inadequacy; as K. David Harrison puts it, they are crowded out when speakers abandon them under economic, political, and social pressure. This lesson traces how communities shift away from ancestral tongues, what knowledge erodes when they do, and how linguists and communities work to document and revive threatened languages.\r\n\r\n## From Leaky Diglossia to Language Shift\r\n\r\nMultilingual communities can remain stable for centuries when each language owns distinct social settings. Trouble begins with **leaky diglossia**: economic or political change elevates the dominant tongue so that it invades intimate domains once reserved for the minority language. In the Austrian border town of Oberwart, Susan Gal documented how four centuries of stable German–Hungarian bilingualism unraveled after World War II once salaried industrial work (associated with German) outstripped peasant farming (associated with Hungarian) in status. Younger residents began using German even with neighbors and parents, leaving Hungarian restricted to elders and prayer.\r\n\r\nThat progressive shrinkage of settings is **domain loss**, driving community-wide **language shift**. The decisive hinge is **intergenerational transmission**—whether parents and elders still pass the tongue to children in daily life. Harrison notes that children as young as six or seven act as acute social barometers, sensing stigma around their elders' speech and switching to the dominant language. As transmission falters, younger cohorts become **heritage speakers** (dominant in the majority language, with uneven active fluency) or **semi-speakers** with mostly passive understanding. Meanwhile, isolated last speakers suffer individual **language attrition**: without daily conversational partners—like Siberia's Ös speakers surrounded by Russian—even lifelong native speakers begin forgetting idioms and grammatical rules.\r\n\r\n## Endangerment, Moribundity, and Coercion\r\n\r\nRoughly 40 percent of the world's languages are now classified as **endangered languages**, a proportion far steeper than threatened bird or mammal species. Once children stop acquiring a tongue as a mother tongue, linguists call it a **moribund language**; its survival is then tied to the lifespan of aging elders. In some cases decline is hastened by **linguicide**—deliberate state policies of suppression, forced relocation, or punitive schooling, as when Tofa children in Siberia were beaten for failing to answer in Russian.\r\n\r\nWhen the last native speaker dies—like Ned Maddrell for Manx in 1974, or the last Lenape speakers in Oklahoma by 2004—linguists speak of **language death**. Yet many indigenous communities reject the finality of \"extinction,\" preferring the term **sleeping language** for tongues such as Tunica that lost their last native speakers but may yet be awakened from archival records. Wampanoag, silent for well over a century, has already woken: a child has been raised speaking it since 2004.\r\n\r\n::: {.epigraph}\r\nWhen you lose a language, you lose a culture, intellectual wealth, a work of art. It's like dropping a bomb on a museum, the Louvre.\r\n\r\n— Ken Hale, quoted in K. David Harrison, *When Languages Die*\r\n:::\r\n\r\n## Linguistic Diversity and Embedded Knowledge\r\n\r\nGlobal **linguistic diversity** is starkly uneven: the ten largest languages account for over half of humanity, while the smallest half of the world's tongues—more than 3,500 languages—are spoken by just 0.2 percent of the global population. Tiny island or sparse indigenous regions like Vanuatu (109 languages among roughly 200,000 people) harbor more linguistic diversity than all of Western Europe, where Basque stands as the sole surviving **language isolate** with no known genealogical relatives.\r\n\r\nBecause most endangered languages lack widespread writing, their disappearance triggers severe **knowledge erosion**. Generations of **oral tradition** and **traditional ecological knowledge**—plant medicines, seasonal calendars, mental maps, and folk taxonomies—exist primarily in spoken memory. Harrison contrasts Siberian Tofa reindeer herders who shifted to Russian with neighboring Todzhu herders who kept their ancestral tongue: a nine-year-old Todzhu child can single out a male deer in its first mating season with one word (*döngür*), whereas a young Tofa herder who speaks only Russian needs an entire sentence for what Tofa elders call simply *chary*, a five-year-old castrated male that can be ridden. Writing makes knowledge \"sticky\"; without a **practical orthography** or living speakers, unwritten ecological genius can vanish in a single generation.\r\n\r\n::: {.note .insight}\r\nA dictionary or grammar book on a shelf is like a stuffed dodo in a museum: indispensable as a record, yet no substitute for a living speech community using a language in everyday life.\r\n:::\r\n\r\n## Documentation, Revitalization, and Reclamation\r\n\r\nOutsiders cannot \"save\" a language on their own, because a living language exists only in a community of speakers. Field linguists therefore prioritize **language documentation**—recording natural speech, stories, and ecological knowledge on audio and video with full transcription while elders are still alive—often alongside community **orthography** work so records remain usable.\r\n\r\nHalting decline requires community-driven **language revitalization** (as achieved by Catalan after the Franco era and by Welsh through broadcasting and Welsh-medium education) or **language reclamation** when waking a sleeping tongue from archives (as in Cornish and Wampanoag). Because reversing shift depends on restoring active daily use rather than classroom translation alone, successful programs lean on **immersion**. Two influential models lead the way: the **language nest** (pioneered by Māori *kōhanga reo* in New Zealand), where fluent elders care for preschoolers exclusively in the ancestral tongue, and the **master-apprentice program** (pioneered in California), which pairs a fluent elder one-on-one with an adult learner through everyday routines until a new generation of speakers can carry the language forward."
    },
    "article": {
      "url": "https://essay.majerus.us/when-languages-fade-shift-knowledge-erosion-and-the-work-of-revival/",
      "title": "When Languages Fade: Shift, Knowledge Erosion, and the Work of Revival",
      "summary": "How dominant tongues and institutional power crowd out ancestral speech, what unwritten ecological and historical knowledge fades with last speakers, and how orthography, schoolscapes, landscape pedagogy, and immersion rebuild living fluency.",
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
      "puzzleId": "sociolinguistics-shift-and-revitalization",
      "puzzleRevision": "fnv1a32:682436db",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:language shift": {
          "x": 848.24,
          "y": 509.05,
          "pinned": false
        },
        "term:language attrition": {
          "x": 981.2,
          "y": 575.83,
          "pinned": false
        },
        "term:domain loss": {
          "x": 737.75,
          "y": 607.28,
          "pinned": false
        },
        "term:intergenerational transmission": {
          "x": 820.69,
          "y": 324.49,
          "pinned": false
        },
        "term:heritage speaker": {
          "x": 987.6,
          "y": 420.88,
          "pinned": false
        },
        "term:semi-speaker": {
          "x": 853.78,
          "y": 639.6,
          "pinned": false
        },
        "term:endangered language": {
          "x": 561.1,
          "y": 516.05,
          "pinned": false
        },
        "term:language death": {
          "x": 619.45,
          "y": 375.8,
          "pinned": false
        },
        "term:moribund language": {
          "x": 483.45,
          "y": 657,
          "pinned": false
        },
        "term:sleeping language": {
          "x": 400.08,
          "y": 526.79,
          "pinned": false
        },
        "term:linguicide": {
          "x": 615.81,
          "y": 644.21,
          "pinned": false
        },
        "term:linguistic diversity": {
          "x": 85,
          "y": 262.94,
          "pinned": false
        },
        "term:oral tradition": {
          "x": 115.2,
          "y": 110.84,
          "pinned": false
        },
        "term:traditional ecological knowledge": {
          "x": 262.34,
          "y": 378.56,
          "pinned": false
        },
        "term:language isolate": {
          "x": 72.4,
          "y": 437.43,
          "pinned": false
        },
        "term:language documentation": {
          "x": 397.26,
          "y": 207.21,
          "pinned": false
        },
        "term:language revitalization": {
          "x": 441.66,
          "y": 23,
          "pinned": false
        },
        "term:language reclamation": {
          "x": 262.63,
          "y": 62.69,
          "pinned": false
        },
        "term:language nest": {
          "x": 544.11,
          "y": 266.13,
          "pinned": false
        },
        "term:master-apprentice program": {
          "x": 618.81,
          "y": 113.78,
          "pinned": false
        },
        "term:leaky diglossia": {
          "x": 711.95,
          "y": 480,
          "pinned": false
        },
        "term:knowledge erosion": {
          "x": 464.58,
          "y": 385.7,
          "pinned": false
        },
        "term:orthography": {
          "x": 216.66,
          "y": 200.89,
          "pinned": false
        },
        "term:immersion": {
          "x": 661.38,
          "y": 262.92,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4596.23,
        "score": 4596.230334344359
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T10:00:40.262Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sociolinguistics-shift-and-revitalization",
      "puzzleRevision": "fnv1a32:682436db",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 881.07,
          "y": 326.68,
          "pinned": false
        },
        "cluster:1": {
          "x": 576.22,
          "y": 509.94,
          "pinned": false
        },
        "cluster:2": {
          "x": 178.93,
          "y": 369.32,
          "pinned": false
        },
        "cluster:3": {
          "x": 483.78,
          "y": 186.06,
          "pinned": false
        }
      },
      "bridges": {
        "term:leaky diglossia": {
          "x": 824.81,
          "y": 514.48,
          "pinned": false
        },
        "term:knowledge erosion": {
          "x": 360.56,
          "y": 487.71,
          "pinned": false
        },
        "term:orthography": {
          "x": 257.82,
          "y": 204.15,
          "pinned": false
        },
        "term:immersion": {
          "x": 671.71,
          "y": 282.24,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "language shift",
          "language attrition",
          "domain loss",
          "intergenerational transmission",
          "heritage speaker",
          "semi-speaker"
        ],
        "cluster:1": [
          "endangered language",
          "language death",
          "moribund language",
          "sleeping language",
          "linguicide"
        ],
        "cluster:2": [
          "linguistic diversity",
          "oral tradition",
          "traditional ecological knowledge",
          "language isolate"
        ],
        "cluster:3": [
          "language documentation",
          "language revitalization",
          "language reclamation",
          "language nest",
          "master-apprentice program"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "semi-speaker",
          "heritage speaker",
          "intergenerational transmission",
          "language attrition",
          "language shift",
          "domain loss"
        ],
        "cluster:1": [
          "linguicide",
          "moribund language",
          "endangered language",
          "sleeping language",
          "language death"
        ],
        "cluster:2": [
          "oral tradition",
          "traditional ecological knowledge",
          "linguistic diversity",
          "language isolate"
        ],
        "cluster:3": [
          "language reclamation",
          "language revitalization",
          "master-apprentice program",
          "language documentation",
          "language nest"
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
        "totalLength": 1114.1089470227798
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-20T10:00:40.290Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sociolinguistics-shift-and-revitalization",
      "puzzleRevision": "fnv1a32:682436db",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:language shift": {
          "x": 476.98,
          "y": 108.75
        },
        "term:language attrition": {
          "x": 577.9,
          "y": 209.24
        },
        "term:domain loss": {
          "x": 711.73,
          "y": 165.45
        },
        "term:intergenerational transmission": {
          "x": 300.42,
          "y": 22
        },
        "term:heritage speaker": {
          "x": 785.16,
          "y": 96.25
        },
        "term:semi-speaker": {
          "x": 466.13,
          "y": 67
        },
        "term:endangered language": {
          "x": 980.15,
          "y": 102.8
        },
        "term:language death": {
          "x": 769.61,
          "y": 393.8
        },
        "term:moribund language": {
          "x": 865,
          "y": 45
        },
        "term:sleeping language": {
          "x": 831.63,
          "y": 227.3
        },
        "term:linguicide": {
          "x": 980.87,
          "y": 607.8
        },
        "term:linguistic diversity": {
          "x": 776.3,
          "y": 586.56
        },
        "term:oral tradition": {
          "x": 592.71,
          "y": 383.59
        },
        "term:traditional ecological knowledge": {
          "x": 448.05,
          "y": 658
        },
        "term:language isolate": {
          "x": 613.91,
          "y": 619.11
        },
        "term:language documentation": {
          "x": 109.2,
          "y": 578.99
        },
        "term:language revitalization": {
          "x": 248.67,
          "y": 244.61
        },
        "term:language reclamation": {
          "x": 434.97,
          "y": 306
        },
        "term:language nest": {
          "x": 590.92,
          "y": 306
        },
        "term:master-apprentice program": {
          "x": 98.75,
          "y": 376.19
        },
        "term:leaky diglossia": {
          "x": 660.41,
          "y": 264.8
        },
        "term:knowledge erosion": {
          "x": 923.31,
          "y": 658
        },
        "term:orthography": {
          "x": 480.84,
          "y": 469.31
        },
        "term:immersion": {
          "x": 384.71,
          "y": 170.36
        },
        "cluster:0": {
          "x": 655.87,
          "y": 22
        },
        "cluster:1": {
          "x": 936.05,
          "y": 316.53
        },
        "cluster:2": {
          "x": 656.77,
          "y": 513.68
        },
        "cluster:3": {
          "x": 298.34,
          "y": 465.59
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-12-20T10:00:41.818Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "auto",
    "savedAt": "2026-12-20T10:00:40.237Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
