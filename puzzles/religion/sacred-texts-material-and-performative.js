// Generated from content/puzzles/sacred-texts-material-and-performative.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "sacred-texts-material-and-performative",
  "title": "Beyond Silent Reading — Voice, Object, and Ritual in Living Scripture",
  "category": "religion",
  "subcategories": {
    "religion": "sacred-texts"
  },
  "info": {
    "text": "Why silent reading is only one way communities live with scripture: sonic recitation, physical book formats and visual craft, iconic and devotional presence, and ritual rules of care and disposal.",
    "citations": [
      {
        "title": "The Routledge Handbook of Material Religion (eds. Pooyan Tamimi Arab, S. Brent Rodríguez-Plate, and Jennifer Scheper Hughes)",
        "author": "Katja Rakow",
        "publisher": "Routledge / Taylor & Francis",
        "year": "2024",
        "pages": "Ch. 2.1, Books in Religious Studies: From Relentless Textualism to Embodied Practices, pp. 143–158"
      },
      {
        "title": "The Routledge Handbook of Material Religion (eds. Pooyan Tamimi Arab, S. Brent Rodríguez-Plate, and Jennifer Scheper Hughes)",
        "author": "Emiko Stock",
        "publisher": "Routledge / Taylor & Francis",
        "year": "2024",
        "pages": "Ch. 2.2, Of Manuscripts That Can't Be Read and Roads That Can't Be Seen, pp. 159–177"
      },
      {
        "title": "The Routledge Handbook of Material Religion (eds. Pooyan Tamimi Arab, S. Brent Rodríguez-Plate, and Jennifer Scheper Hughes)",
        "author": "Patrick Eisenlohr",
        "publisher": "Routledge / Taylor & Francis",
        "year": "2024",
        "pages": "Ch. 4.3, Sonic Religion: The Analysis of Atmospheric Half-Things, pp. 466–478"
      },
      {
        "title": "Understanding Our Mind",
        "author": "Thich Nhat Hanh",
        "publisher": "Parallax Press",
        "year": "2011",
        "pages": "Glossary note on the Tipitaka (palm leaves in three baskets)"
      },
      {
        "title": "Manmade Wonders of the World",
        "author": "DK Publishing",
        "publisher": "DK Publishing",
        "year": "2022",
        "pages": "Harmandir Sahib / Golden Temple (Guru Granth Sahib)"
      },
      {
        "title": "History of books — Wikipedia on scrolls, codices, and book formats",
        "url": "https://en.wikipedia.org/wiki/History_of_books"
      },
      {
        "title": "Guru Granth Sahib — Wikipedia on Sikh scripture as living guru",
        "url": "https://en.wikipedia.org/wiki/Guru_Granth_Sahib"
      },
      {
        "title": "Genizah — Wikipedia on sacred manuscript storage and disposal",
        "url": "https://en.wikipedia.org/wiki/Genizah"
      },
      {
        "title": "Religious music — Wikipedia on liturgical chant and sacred sound",
        "url": "https://en.wikipedia.org/wiki/Religious_music"
      }
    ]
  },
  "clusters": [
    {
      "id": "sonic",
      "name": "Sonic & Performative Scripture",
      "color": "teal",
      "fact": "For most of human history, sacred texts lived primarily as voiced sound — performed through Islamic tajwid, Jewish cantillation, metered Vedic chanting, monastic lectio divina, and whole-book scriptural memorization.",
      "terms": [
        "tajwid",
        "cantillation",
        "vedic chanting",
        "lectio divina",
        "scriptural memorization"
      ],
      "seeds": [
        "tajwid",
        "cantillation"
      ],
      "termInfo": {
        "cantillation": {
          "text": "Ritual chanting of Hebrew scripture guided by melodic notation marks (te'amim) that simultaneously govern musical phrasing and grammatical punctuation.",
          "links": [
            {
              "href": "wiki:Hebrew cantillation"
            }
          ]
        },
        "tajwid": {
          "text": "The codified Islamic art and phonetic discipline governing exact pronunciation, pacing, and melodic recitation of the Qur'an.",
          "links": [
            {
              "href": "wiki:Tajwid"
            }
          ]
        },
        "lectio divina": {
          "text": "Traditional monastic Christian \"sacred reading\" that moves slowly from vocalized reading through meditation and prayer to contemplation.",
          "links": [
            {
              "href": "wiki:Lectio Divina"
            }
          ]
        },
        "scriptural memorization": {
          "text": "Internalizing an entire sacred text in living memory and voice, as practiced by a hafiz of the Qur'an or monastic reciters of the Pali Tipitaka.",
          "links": [
            {
              "href": "wiki:Hafiz (Quran)"
            }
          ]
        },
        "vedic chanting": {
          "text": "Strictly metered oral recitation of Sanskrit Vedic hymns using pitch accents and permutation patterns designed to preserve sound with exact fidelity across millennia.",
          "links": [
            {
              "href": "wiki:Vedic chant"
            }
          ]
        }
      },
      "info": {
        "text": "How scriptures function as oral-aural events engaging breath, melody, memory, and listening bodies rather than silent reading alone.",
        "links": [
          {
            "href": "wiki:Religious music"
          }
        ]
      }
    },
    {
      "id": "formats",
      "name": "Physical Formats & Visual Craft",
      "color": "blue",
      "fact": "A scripture's physical medium shapes how communities encounter it before a single word is decoded — from scroll, codex, and palm-leaf manuscript to illuminated manuscripts, red-ink rubrics, and smartphone digital scripture.",
      "terms": [
        "scroll",
        "codex",
        "palm-leaf manuscript",
        "illuminated manuscript",
        "rubric",
        "digital scripture"
      ],
      "seeds": [
        "scroll",
        "codex"
      ],
      "termInfo": {
        "codex": {
          "text": "A book of bound pages sewn along one edge; early Christians favored it from the second century, and it largely replaced the scroll between about 100 and 600 CE, offering durability, portability, two-sided writing, and quick cross-referencing.",
          "links": [
            {
              "href": "wiki:Codex"
            }
          ]
        },
        "rubric": {
          "text": "Text marked in red ink — from medieval liturgical manuscripts to nineteenth-century Red-Letter Bibles — using visual paratext to guide ritual action or spotlight sacred speech before semantic reading.",
          "links": [
            {
              "href": "wiki:Rubric"
            }
          ]
        },
        "scroll": {
          "text": "A continuous rolled sheet of parchment, papyrus, or paper — still required for the liturgical Jewish Torah and traditionally used for East Asian Buddhist sutras.",
          "links": [
            {
              "href": "wiki:Scroll"
            }
          ]
        },
        "digital scripture": "Sacred texts delivered through smartphone apps and screens — offering rapid cross-translation search while unsettling semiotic ideologies that tie divine presence to a dedicated printed book.",
        "illuminated manuscript": {
          "text": "A hand-copied sacred book embellished with gold leaf, intricate borders, and miniature painting to honor the text as a precious visual artifact.",
          "links": [
            {
              "href": "wiki:Illuminated manuscript"
            }
          ]
        },
        "palm-leaf manuscript": {
          "text": "Inscribed dried palm leaves strung together on cords — the classical South and Southeast Asian medium used to record the Pali Tipitaka (\"three baskets\") and Hindu scriptures.",
          "links": [
            {
              "href": "wiki:Palm-leaf manuscript"
            }
          ]
        }
      },
      "info": {
        "text": "The material containers, writing supports, visual paratexts, and digital interfaces whose affordances shape how believers read and use sacred texts.",
        "links": [
          {
            "href": "wiki:History of books"
          }
        ]
      }
    },
    {
      "id": "iconic",
      "name": "Iconic Presence & Devotional Objects",
      "color": "amber",
      "fact": "Religious communities often engage scripture as a tangible conduit of sacred power even without silent reading — displaying an iconic book, attending enthroned scripture like the Guru Granth Sahib, wearing a textual amulet, or drinking ingested scripture.",
      "terms": [
        "iconic book",
        "enthroned scripture",
        "textual amulet",
        "ingested scripture"
      ],
      "seeds": [
        "iconic book",
        "enthroned scripture"
      ],
      "termInfo": {
        "enthroned scripture": {
          "text": "Treating a sacred book as a living sovereign or divine presence — exemplified by the Sikh Guru Granth Sahib, installed on a throne, fanned, offered prayers, and put to rest each night.",
          "links": [
            {
              "href": "wiki:Guru Granth Sahib"
            }
          ]
        },
        "iconic book": "A sacred text ritualized primarily as a visible, venerated symbol of authority and divine presence — held aloft, paraded, or kept unopened — corresponding to James W. Watts's iconic dimension of scripture.",
        "ingested scripture": "Writing sacred verses in edible ink such as saffron, washing the ink into water, and drinking it as healing medicine (related rites burn a written talisman into water) — a bodily textual practice documented across Muslim and East Asian traditions.",
        "textual amulet": {
          "text": "Portable or wearable sacred verses — such as Jewish mezuzot and tefillin, Buddhist dharani charms, or Qur'anic talismans — deployed to guard bodies and thresholds.",
          "links": [
            {
              "href": "wiki:Amulet"
            }
          ]
        }
      },
      "info": {
        "text": "How physical books, unread manuscripts, and inscribed verses mediate divine presence through public display, sovereign veneration, protection, and bodily ingestion.",
        "links": [
          {
            "href": "wiki:Guru Granth Sahib"
          }
        ]
      }
    },
    {
      "id": "care",
      "name": "Ritual Care & Boundaries",
      "color": "magenta",
      "fact": "Because sacred words inhabit vulnerable matter, communities hedge them with embodied rules — scribal discipline during manufacture, ritual purity before handling, and reverent retirement in a genizah when worn out.",
      "terms": [
        "genizah",
        "ritual purity",
        "scribal discipline"
      ],
      "seeds": [
        "genizah",
        "ritual purity"
      ],
      "termInfo": {
        "genizah": {
          "text": "A designated synagogue storeroom for worn-out sacred manuscripts and fragments bearing the divine name, holding them for reverent burial rather than profane disposal.",
          "links": [
            {
              "href": "wiki:Genizah"
            }
          ]
        },
        "ritual purity": {
          "text": "Prescribed bodily preparation — such as Islamic wudu ablution before touching a mushaf or keeping sacred books elevated off the floor — marking the physical boundary around holy words.",
          "links": [
            {
              "href": "wiki:Ritual purification"
            }
          ]
        },
        "scribal discipline": {
          "text": "Sacred copying rules — such as a Jewish sofer's ritual immersion, inspected parchment, and error rules — treating the physical manufacture of scripture as a devotional discipline.",
          "links": [
            {
              "href": "wiki:Sofer"
            }
          ]
        }
      },
      "info": {
        "text": "The embodied protocols governing how human hands produce, purify themselves to touch, store, and retire sacred material texts.",
        "links": [
          {
            "href": "wiki:Genizah"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "mushaf",
      "term": "mushaf",
      "clusters": [
        0,
        1
      ],
      "fact": "In Islamic practice, the mushaf — the bound physical codex mediating the Qur'anic text — is explicitly distinguished from the Qur'an's primary identity as an oral-aural recitation performed through tajwid.",
      "info": {
        "text": "The written or printed physical codex of the Qur'an, distinguished from the Qur'an as spoken, memorized recitation.",
        "links": [
          {
            "href": "wiki:Mushaf"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "tajwid",
        "codex"
      ]
    },
    {
      "id": "sacred-calligraphy",
      "term": "sacred calligraphy",
      "clusters": [
        1,
        2
      ],
      "fact": "Sacred calligraphy elevates written letters beyond plain legibility into a visually venerated devotional presence — transforming scrolls, codices, and architectural inscriptions into iconic embodiments of divine words.",
      "info": {
        "text": "Devotional script traditions that turn letterforms themselves into objects of beauty, meditation, and sacred presence.",
        "links": [
          {
            "href": "wiki:Islamic calligraphy"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "illuminated manuscript",
        "iconic book"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "sefer-torah",
      "term": "sefer torah",
      "clusters": [
        1,
        2,
        3
      ],
      "fact": "A kosher Sefer Torah binds three dimensions into one artifact: it must take the handwritten parchment scroll format, is dressed and paraded in worship as an iconic presence, and is governed by strict scribal discipline, pointer-only reading, and genizah retirement.",
      "info": {
        "text": "The handwritten Jewish Torah scroll uniting physical scroll format, liturgical iconicity, and strict ritual law.",
        "links": [
          {
            "href": "wiki:Torah scroll"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "scroll",
        "iconic book",
        "scribal discipline"
      ]
    }
  ],
  "lenses": [
    {
      "id": "ritual-vocalization-arts",
      "prompt": "Which three practices prescribe rhythmic, phonetic, or musical rules for vocalizing scripture aloud in ritual recitation?",
      "explanation": "Tajwid (Islamic Qur'anic recitation), cantillation (Jewish melodic chanting with te'amim), and Vedic chanting (metered Sanskrit pitch recitation) all prescribe rhythmic, phonetic, or musical rules for vocalizing scripture. Lectio divina is a slow contemplative monastic reading practice, and scriptural memorization focuses on retaining the whole text in memory rather than musical vocalization rules.",
      "targets": [
        "tajwid",
        "cantillation",
        "vedic chanting"
      ]
    },
    {
      "id": "premodern-book-formats",
      "prompt": "Which three terms name distinct physical book formats or writing carriers used before printing to hold handwritten scriptures?",
      "explanation": "Scroll, codex, and palm-leaf manuscript are distinct premodern physical book formats that carried handwritten scriptures across Mediterranean, Middle Eastern, and South/Southeast Asian traditions. Illuminated manuscript names decorative embellishment, rubric names red-ink paratext, and digital scripture is a modern electronic medium.",
      "targets": [
        "scroll",
        "codex",
        "palm-leaf manuscript"
      ]
    },
    {
      "id": "bodily-contact-devotion",
      "prompt": "Which two practices bring sacred words into direct protective or healing contact with the human body — either worn on the body or dissolved and swallowed?",
      "explanation": "Textual amulets place sacred verses on or near the body for protection (as in mezuzot, tefillin, or dharani charms), while ingested scripture washes verses written in edible ink such as saffron into water so they can be drunk for healing. Iconic book and enthroned scripture operate through public display and sovereign veneration rather than wearable or swallowed contact.",
      "targets": [
        "textual amulet",
        "ingested scripture"
      ]
    },
    {
      "id": "oral-quran-vs-physical-codex",
      "prompt": "Which three concepts anchor the Islamic distinction between the Qur'an as melodically recited speech and the bound physical book that carries its written text?",
      "explanation": "In Islamic practice, tajwid governs the Qur'an's primary identity as voiced oral-aural recitation, while the mushaf is the bound physical codex explicitly named apart from that oral text. Spanning sonic performance and book format, these three terms anchor the Islamic distinction between recited scripture and its physical codex container.",
      "targets": [
        "tajwid",
        "mushaf",
        "codex"
      ],
      "reasons": {
        "codex": "The bound-page book format that a physical mushaf takes.",
        "mushaf": "The written or printed physical codex of the Qur'an, named apart from oral recitation.",
        "tajwid": "The phonetic and melodic art governing the Qur'an's primary oral-aural recitation."
      }
    },
    {
      "id": "material-practice-bridges",
      "prompt": "Which three concepts directly link physical book-craft to a scripture's wider religious life — separating a written codex from oral recitation, turning script into visual devotion, and uniting scroll format with iconic veneration and ritual law?",
      "explanation": "Mushaf distinguishes the bound written codex of the Qur'an from oral recitation; sacred calligraphy elevates written craft into visual devotional presence; and Sefer Torah binds kosher scroll format, iconic procession, and strict scribal and genizah law into one object. Each links physical book-craft directly to wider religious practice.",
      "targets": [
        "mushaf",
        "sacred calligraphy",
        "sefer torah"
      ]
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "sacred-texts-canon-and-transmission",
        "reason": "Explore how communities first authorize, canonize, copy, and translate the scriptures whose material and sonic lives appear here."
      },
      {
        "id": "sacred-texts-hermeneutics-and-exegesis",
        "reason": "Compare the performative and iconic dimensions of scripture with the semantic methods — commentary, exegesis, and hermeneutics — used to interpret its words."
      },
      {
        "id": "religion-ritual-practice",
        "reason": "Place sacred books, chants, and purity rules alongside the wider embodied practices of pilgrimage, fasting, altars, and sacred time."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "Modern readers often assume that encountering scripture means sitting alone in silence, scanning printed lines to extract abstract ideas. Yet historian of reading Paul Saenger and scholar of religion Katja Rakow remind us that solitary, silent reading is a remarkably recent habit. For most of human history, and for millions of believers today, reading and interpreting content has been only one — and often a minority — way of engaging a sacred book.\r\n\r\n::: {.epigraph}\r\nFor the majority of religious practitioners, reciting, displaying, performing, venerating, or ritually manipulating sacred texts were often more important than the study of texts and their contents.\r\n\r\n— Katja Rakow, *The Routledge Handbook of Material Religion*\r\n:::\r\n\r\nScholar James W. Watts captures this breadth in a three-dimensional model of scripture: alongside the **semantic** dimension (meaning and interpretation), communities ritualize sacred texts in a **performative** dimension (recitation, chanting, dramatization, calligraphy) and an **iconic** dimension (displaying, processing, venerating, and handling the physical object).\r\n\r\n## Voiced Presence: Sonic and Performative Scripture\r\n\r\nLong before silent typography made letters feel invisible, sacred texts functioned as what William Graham calls \"oral-aural texts\" — living in breath, melody, and listening bodies. In Islam, the Qur'an exists primarily as recited speech governed by **tajwid**, the phonetic art of precise, melodic recitation, while whole-book **scriptural memorization** (*hifz*) inscribes the revelation into living voices. Judaism channels scripture through **cantillation** (*te'amim*), chanting marks that unite music and grammar; Hinduism preserves the Vedas through strictly metered **Vedic chanting**; and Christian monasticism cultivated **lectio divina**, turning slow vocalized reading into contemplative prayer. As Patrick Eisenlohr argues in his work on sonic religion, religious sound creates felt bodily atmospheres that surpass verbal paraphrase alone.\r\n\r\n## Material Containers and Visual Craft\r\n\r\nEven when scripture is written down, its container is never neutral. Early Christians favored the bound **codex** over the rolled **scroll** from the second century onward, prizing its durability, portability, two-sided parchment, and rapid cross-referencing, and by about 600 CE the codex had largely displaced the scroll. South and Southeast Asian Buddhists inscribed the Pali *Tipitaka* onto cords of **palm-leaf manuscripts** stored in three baskets. The physical book of the Qur'an — the **mushaf** — is explicitly named apart from the oral Qur'an it mediates.\r\n\r\nVisual design shapes reverence before a reader decodes a single sentence. **Illuminated manuscripts** surround sacred words with gold leaf and pigment; **sacred calligraphy** turns script itself into devotional art; and **rubrics** — red-ink markings stretching from medieval liturgical books to nineteenth-century Red-Letter Bibles — guide action and spotlight sacred speech visually. Today, **digital scripture** on smartphones multiplies translations and searchability while unsettling established beliefs (\"semiotic ideologies\") about whether a multipurpose glowing screen can carry the ritual heft of a dedicated printed book.\r\n\r\n## Beyond Reading: Iconic and Bodily Encounters\r\n\r\nScripture often acts powerfully even when left unopened — or unreadable, as Emiko Stock documents among Cambodian Chams who revere ancestral manuscripts whose script no one can decipher. As an **iconic book**, a closed Bible held aloft in a megachurch declaration or a velvet-clad Torah paraded through a synagogue signals divine presence through sight and gesture. Sikhism carries this reverence to its fullest expression in **enthroned scripture**: the *Guru Granth Sahib* is installed on a throne, fanned, addressed as a living guru, and put to rest each night. Elsewhere, sacred words touch the body directly as **textual amulets** (such as *mezuzot* or *dharani* charms) or **ingested scripture** — verses written in saffron ink, washed into water, and drunk for healing.\r\n\r\n## Guarding Sacred Matter: Ritual Care and Disposal\r\n\r\nBecause holy words inhabit fragile parchment, paper, and ink, communities guard their entire material life cycle. **Scribal discipline** turns copying into a ritual act: a Jewish *sofer* undergoes ritual immersion and follows strict error rules when inscribing a kosher **Sefer Torah**, an artifact uniting scroll format, iconic veneration, and ritual law. **Ritual purity** rules — such as *wudu* ablution before handling a *mushaf* or keeping holy books off the floor — draw a bodily boundary around sacred objects. And when a sacred scroll or fragment wears out, it cannot simply be thrown away: a synagogue **genizah** preserves worn writings bearing God's name until they can be reverently buried.\r\n\r\n::: {.note .insight}\r\nAll scripture is material and embodied: whether chanted aloud, illuminated in gold, carried on a smartphone, enthroned in a temple, or retired to a genizah, how a community handles its sacred text teaches as much as what the words say.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/beyond-silent-reading-voice-object-and-ritual-in-living-scripture/",
      "title": "Beyond Silent Reading: Voice, Object, and Ritual in Living Scripture",
      "summary": "An extended Sacred Texts lesson moving beyond textualism to explore James W. Watts's three dimensions of scripture, oral-aural recitation, scrolls and codices, visual paratexts, smartphone semiotic ideologies, enthroned and unread sacred books, and embodied protocols of scribal care and disposal.",
      "estimatedMinutes": 9
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Google Antigravity",
        "kind": "generative"
      },
      {
        "name": "Claude (Opus 5.6)",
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
      "puzzleId": "sacred-texts-material-and-performative",
      "puzzleRevision": "fnv1a32:20de4250",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:tajwid": {
          "x": 820.47,
          "y": 370.32,
          "pinned": false
        },
        "term:cantillation": {
          "x": 900.2,
          "y": 302.48,
          "pinned": false
        },
        "term:vedic chanting": {
          "x": 721.11,
          "y": 320.87,
          "pinned": false
        },
        "term:lectio divina": {
          "x": 897.05,
          "y": 446.16,
          "pinned": false
        },
        "term:scriptural memorization": {
          "x": 740.31,
          "y": 484.29,
          "pinned": false
        },
        "term:scroll": {
          "x": 705.9,
          "y": 134.54,
          "pinned": false
        },
        "term:codex": {
          "x": 730.54,
          "y": 213.43,
          "pinned": false
        },
        "term:palm-leaf manuscript": {
          "x": 783.69,
          "y": 30.53,
          "pinned": false
        },
        "term:illuminated manuscript": {
          "x": 597.54,
          "y": 217.04,
          "pinned": false
        },
        "term:rubric": {
          "x": 793.63,
          "y": 160.05,
          "pinned": false
        },
        "term:digital scripture": {
          "x": 620.04,
          "y": 47.68,
          "pinned": false
        },
        "term:iconic book": {
          "x": 470.53,
          "y": 318.82,
          "pinned": false
        },
        "term:enthroned scripture": {
          "x": 439.53,
          "y": 457.9,
          "pinned": false
        },
        "term:textual amulet": {
          "x": 380.44,
          "y": 229.67,
          "pinned": false
        },
        "term:ingested scripture": {
          "x": 307.68,
          "y": 359.46,
          "pinned": false
        },
        "term:genizah": {
          "x": 200.64,
          "y": 31.96,
          "pinned": false
        },
        "term:ritual purity": {
          "x": 167.01,
          "y": 137.74,
          "pinned": false
        },
        "term:scribal discipline": {
          "x": 307.65,
          "y": 99.89,
          "pinned": false
        },
        "term:mushaf": {
          "x": 808.35,
          "y": 252.24,
          "pinned": false
        },
        "term:sacred calligraphy": {
          "x": 589.8,
          "y": 390.86,
          "pinned": false
        },
        "term:sefer torah": {
          "x": 467.85,
          "y": 137.87,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3243.32,
        "score": 3243.3248688547483
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-23T12:21:57.485Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "sacred-texts-material-and-performative",
      "puzzleRevision": "fnv1a32:20de4250",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 804.09,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 459.23,
          "pinned": false
        },
        "cluster:2": {
          "x": 155.91,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 480,
          "y": 176.77,
          "pinned": false
        }
      },
      "bridges": {
        "term:mushaf": {
          "x": 612.19,
          "y": 316.55,
          "pinned": false
        },
        "term:sacred calligraphy": {
          "x": 244.42,
          "y": 462.16,
          "pinned": false
        },
        "term:sefer torah": {
          "x": 346.1,
          "y": 307.28,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "tajwid",
          "cantillation",
          "vedic chanting",
          "lectio divina",
          "scriptural memorization"
        ],
        "cluster:1": [
          "scroll",
          "codex",
          "palm-leaf manuscript",
          "illuminated manuscript",
          "rubric",
          "digital scripture"
        ],
        "cluster:2": [
          "iconic book",
          "enthroned scripture",
          "textual amulet",
          "ingested scripture"
        ],
        "cluster:3": [
          "genizah",
          "ritual purity",
          "scribal discipline"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "cantillation",
          "vedic chanting",
          "scriptural memorization",
          "lectio divina",
          "tajwid"
        ],
        "cluster:1": [
          "codex",
          "scroll",
          "illuminated manuscript",
          "palm-leaf manuscript",
          "digital scripture",
          "rubric"
        ],
        "cluster:2": [
          "textual amulet",
          "enthroned scripture",
          "ingested scripture",
          "iconic book"
        ],
        "cluster:3": [
          "genizah",
          "scribal discipline",
          "ritual purity"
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
        "totalLength": 984.2925461936567
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-27T09:45:29.347Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "sacred-texts-material-and-performative",
      "puzzleRevision": "fnv1a32:20de4250",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:tajwid": {
          "x": 791.59,
          "y": 22
        },
        "term:cantillation": {
          "x": 310.7,
          "y": 22
        },
        "term:vedic chanting": {
          "x": 329.68,
          "y": 118.45
        },
        "term:lectio divina": {
          "x": 681.35,
          "y": 71.95
        },
        "term:scriptural memorization": {
          "x": 600.79,
          "y": 133.02
        },
        "term:scroll": {
          "x": 569.7,
          "y": 254.82
        },
        "term:codex": {
          "x": 909.22,
          "y": 230.54
        },
        "term:palm-leaf manuscript": {
          "x": 745.73,
          "y": 204.13
        },
        "term:illuminated manuscript": {
          "x": 687.95,
          "y": 422.47
        },
        "term:rubric": {
          "x": 601.74,
          "y": 363.24
        },
        "term:digital scripture": {
          "x": 860.24,
          "y": 475.63
        },
        "term:iconic book": {
          "x": 443.02,
          "y": 349.77
        },
        "term:enthroned scripture": {
          "x": 237.01,
          "y": 592.06
        },
        "term:textual amulet": {
          "x": 124.04,
          "y": 456.94
        },
        "term:ingested scripture": {
          "x": 521.22,
          "y": 598
        },
        "term:genizah": {
          "x": 66.77,
          "y": 221.87
        },
        "term:ritual purity": {
          "x": 77.39,
          "y": 357.03
        },
        "term:scribal discipline": {
          "x": 129.2,
          "y": 106.88
        },
        "term:mushaf": {
          "x": 898.39,
          "y": 110.97
        },
        "term:sacred calligraphy": {
          "x": 615.04,
          "y": 502.55
        },
        "term:sefer torah": {
          "x": 331.69,
          "y": 219.83
        },
        "cluster:0": {
          "x": 496.02,
          "y": 35.16
        },
        "cluster:1": {
          "x": 769.37,
          "y": 315.23
        },
        "cluster:2": {
          "x": 363.38,
          "y": 452.97
        },
        "cluster:3": {
          "x": 221.03,
          "y": 290.56
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-27T09:45:43.408Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-12-23T12:21:57.458Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
