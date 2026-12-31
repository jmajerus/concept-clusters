// Generated from content/puzzles/art-canon-power-and-reproduction.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "art-canon-power-and-reproduction",
  "title": "Politics of the Image — Canons, Reproduction, and Critical Art History",
  "category": "art",
  "subcategories": {
    "art": "representation-and-interpretation"
  },
  "info": {
    "text": "Examine how art-historical canons, reproduction technologies, and power structures frame what viewers see—from Renaissance academic treatises and Enlightenment historicism through Walter Benjamin's aura and museum facsimiles to feminist, postcolonial, and psychoanalytic critiques.",
    "links": [
      {
        "href": "wiki:Art history",
        "label": "Art history"
      },
      {
        "href": "wiki:The Work of Art in the Age of Mechanical Reproduction",
        "label": "The Work of Art in the Age of Mechanical Reproduction"
      },
      {
        "href": "wiki:Feminist art criticism",
        "label": "Feminist art criticism"
      }
    ],
    "citations": [
      {
        "title": "A Degree in a Book: Art History",
        "author": "John Finlay",
        "publisher": "Arcturus Publishing",
        "year": "2023",
        "pages": "Ch. 1 ('Visual Politics'), Ch. 3 ('Whose Renaissance Is It Anyway? Women Artists and Subjects'), Ch. 4 ('The Real and the Ideal in Art', 'Alberti's De Pictura', 'Giorgio Vasari's Lives', 'Artistic Theory in the Academy – from Bellori to Reynolds'), Ch. 7 ('The Origins of Art Theory', 'Aesthetics: From Kant to Freud', 'Psychoanalysis and Art History'), Ch. 9 ('The Imaginary Orient'), Glossary"
      },
      {
        "title": "The proliferation of aura: Facsimiles, authenticity and digital objects. In The Routledge Handbook of Museums, Media and Communication, ed. Kirsten Drotner, Vince Dziekan, Ross Parry & Kim Christian Schrøder",
        "author": "Sarah Kenderdine & Andrew Yip",
        "publisher": "Routledge",
        "year": "2019",
        "pages": "Ch. V.2 ('The proliferation of aura: Facsimiles, authenticity and digital objects')"
      },
      {
        "title": "The Onlife Manifesto: Being Human in a Hyperconnected Era",
        "author": "Luciano Floridi (ed.)",
        "publisher": "Springer",
        "year": "2015",
        "pages": "Ch. 4 §§5.2–5.3 ('The Loss of the Aura', 'The Digital Aura')"
      },
      {
        "title": "ArtSpeak",
        "author": "Robert Atkins",
        "publisher": "Abbeville Publishing Group",
        "year": "2013",
        "pages": "Terms: 'Feminist Art'"
      },
      {
        "title": "Art, Research, Philosophy",
        "author": "Clive Cazeaux",
        "publisher": "Routledge",
        "year": "2017",
        "pages": "Ch. 1 ('The particularity of the senses')"
      }
    ]
  },
  "clusters": [
    {
      "id": "classical-theory-and-historicism",
      "name": "Academic Theory & Historicism",
      "color": "teal",
      "fact": "Early European art theory moved from Renaissance and academic rules of perfected nature and biographical genius to Enlightenment aesthetics and historicist accounts of cultural change.",
      "terms": [
        "ideal beauty",
        "Vasarian teleology",
        "academic invention and decorum",
        "aesthetic judgment",
        "art-historical historicism"
      ],
      "seeds": [
        "ideal beauty",
        "Vasarian teleology"
      ],
      "termInfo": {
        "Vasarian teleology": {
          "text": "Giorgio Vasari's influential model in Lives of the Most Excellent Painters, Sculptors and Architects (1550/1568), framing art history as an organic life cycle of progressive technical mastery culminating in Renaissance naturalism and genius, always threatened by decline (Finlay, Ch. 4 & Ch. 7).",
          "links": [
            {
              "href": "wiki:Giorgio Vasari",
              "label": "Giorgio Vasari"
            }
          ]
        },
        "academic invention and decorum": {
          "text": "In Bellori's and Reynolds's academic treatises, 'invention' meant staging morally elevating subjects from myth, history, or scripture rather than modern originality, while 'decorum' demanded visual dignity appropriate to subject and era (Finlay, Ch. 4).",
          "links": [
            {
              "href": "wiki:Joshua Reynolds",
              "label": "Joshua Reynolds"
            }
          ]
        },
        "aesthetic judgment": {
          "text": "Alexander Gottlieb Baumgarten's Aesthetica (1750) and Immanuel Kant's Critique of Judgment (1790) elevated sensory cognition (aisthesis) and taste into an autonomous mode of knowing alongside rational logic, challenging academic rules of universal beauty (Finlay, Ch. 7; Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:Critique of Judgment",
              "label": "Critique of Judgment"
            }
          ]
        },
        "art-historical historicism": {
          "text": "The shift initiated by Johann Joachim Winckelmann's periodization of classical art and sharpened by Johann Gottfried Herder (1777), treating artistic styles as evolving expressions of specific historical societies rather than timeless universal standards (Finlay, Ch. 4 & Ch. 7).",
          "links": [
            {
              "href": "wiki:Johann Joachim Winckelmann",
              "label": "Johann Joachim Winckelmann"
            }
          ]
        },
        "ideal beauty": {
          "text": "The Renaissance and academic doctrine—from Alberti's De Pictura and Bellori's Idea to Joshua Reynolds's Discourses—that artists must improve upon imperfect individual nature by selecting and synthesizing perfected forms modeled on classical antiquity (Finlay, Ch. 4).",
          "links": [
            {
              "href": "wiki:Academic art",
              "label": "Academic art"
            }
          ]
        }
      },
      "info": {
        "text": "Foundational European art treatises, academic norms of idealized beauty, and the Enlightenment turn toward aesthetic judgment and cultural history.",
        "links": [
          {
            "href": "wiki:Aesthetics",
            "label": "Aesthetics"
          }
        ]
      }
    },
    {
      "id": "visual-politics-and-reproduction",
      "name": "Visual Politics & Reproduction",
      "color": "blue",
      "fact": "Visual politics examines how photographic and digital reproduction, display contexts, and heritage facsimiles reshape an artwork's singular presence, institutional authority, and social function.",
      "terms": [
        "aura",
        "mechanical reproduction",
        "cult value vs. exhibition value",
        "ways of seeing",
        "migration of the aura",
        "constructivist authenticity"
      ],
      "seeds": [
        "aura",
        "mechanical reproduction"
      ],
      "termInfo": {
        "aura": {
          "text": "Walter Benjamin's term for an original artwork's unique presence in time and space—'the unique phenomenon of a distance, however close it may be'—rooted in its singular material history and ritual tradition (Finlay, Ch. 1; Floridi, Ch. 4 §5.2; Kenderdine & Yip, Ch. V.2).",
          "links": [
            {
              "href": "wiki:Walter Benjamin",
              "label": "Walter Benjamin"
            }
          ]
        },
        "constructivist authenticity": {
          "text": "Archaeological and heritage theory—advanced by Siân Jones alongside Cornelius Holtorf's 'pastness' and Alois Riegl's 'age value'—holding that authenticity arises through relationships among objects, communities, and perceptible historical traces rather than raw original matter alone (Kenderdine & Yip, Ch. V.2).",
          "links": [
            {
              "href": "wiki:Alois Riegl",
              "label": "Alois Riegl"
            }
          ]
        },
        "cult value vs. exhibition value": "Walter Benjamin's polarity contrasting artworks anchored in ritual and absorbed individual contemplation (cult value) with mass-reproduced works designed for collective, distracted public viewing and political display (exhibition value) (Floridi, Ch. 4 §5.2).",
        "mechanical reproduction": {
          "text": "Photographic and mass-production technologies that replace a singular site-bound original with infinite copies, detaching artworks from ritual authority, multiplying their viewing contexts, and turning visual circulation into a political question (Finlay, Ch. 1; Floridi, Ch. 4 §5.2).",
          "links": [
            {
              "href": "wiki:The Work of Art in the Age of Mechanical Reproduction",
              "label": "The Work of Art in the Age of Mechanical Reproduction"
            }
          ]
        },
        "migration of the aura": "Bruno Latour and Adam Lowe's counter-thesis to Benjamin: high-fidelity facsimiles and digital reconstructions (such as Mogao Cave AR installations or Palmyra arch replicas) extend an original's cultural biography and enhance, rather than destroy, its aura (Kenderdine & Yip, Ch. V.2).",
        "ways of seeing": {
          "text": "John Berger's argument (1972) that looking is never politically neutral: what we see is always filtered through learned cultural assumptions—beauty, truth, genius, civilization, form, status, and taste—and altered when reproduction brings paintings into new settings (Finlay, Ch. 1).",
          "links": [
            {
              "href": "wiki:Ways of Seeing",
              "label": "Ways of Seeing"
            }
          ]
        }
      },
      "info": {
        "text": "How photography, mass circulation, museum display, and digital facsimiles transform an artwork's presence and authenticity.",
        "links": [
          {
            "href": "wiki:The Work of Art in the Age of Mechanical Reproduction",
            "label": "The Work of Art in the Age of Mechanical Reproduction"
          }
        ]
      }
    },
    {
      "id": "gender-power-and-canon-critique",
      "name": "Gender, Power & Canon Critique",
      "color": "amber",
      "fact": "Critical art history interrogates how patriarchal norms, imperial fantasies, institutional hierarchies, and unconscious desire structure who is represented, who looks, and whose art enters history.",
      "terms": [
        "feminist art history",
        "Orientalism",
        "craft vs. high art hierarchy",
        "women in frames",
        "primitivism",
        "psychoanalytic art criticism"
      ],
      "seeds": [
        "feminist art history",
        "Orientalism"
      ],
      "termInfo": {
        "Orientalism": {
          "text": "Edward Said's concept, applied to nineteenth-century painting by Linda Nochlin ('The Imaginary Orient'), exposing how European painters like Gérôme and Ingres framed the Islamic East as a timeless, eroticized 'Other' under imperial power—countered by artists such as Osman Hamdi-Bey (Finlay, Ch. 9 & Glossary).",
          "links": [
            {
              "href": "wiki:Orientalism",
              "label": "Orientalism"
            }
          ]
        },
        "primitivism": {
          "text": "Early twentieth-century European modernists' appropriation of African and Oceanic artefacts (then labelled l'art nègre), casting non-Western cultures as pre-rational vitality—an attitude reinforced by Freud's Totem and Taboo and now critiqued for colonial stereotyping (Finlay, Ch. 7, Ch. 11 & Glossary).",
          "links": [
            {
              "href": "wiki:Primitivism",
              "label": "Primitivism"
            }
          ]
        },
        "craft vs. high art hierarchy": "The gendered institutional ranking—challenged by feminist artists and historians in the 1970s—that elevated academic history painting above quilts, textiles, miniatures, still lifes, and decorative arts traditionally open to women (Atkins, 'Feminist Art'; Finlay, Ch. 3).",
        "feminist art history": {
          "text": "Critical scholarship exposing institutionalized sexism in art academies (such as excluding women from life-drawing classes), questioning male-centered histories of genius, and recovering overlooked women artists and gender dynamics (Finlay, Ch. 3 & Ch. 4; Atkins, 'Feminist Art').",
          "links": [
            {
              "href": "wiki:Feminist art criticism",
              "label": "Feminist art criticism"
            }
          ]
        },
        "psychoanalytic art criticism": {
          "text": "Sigmund Freud's method (applied to Leonardo da Vinci and Michelangelo) reading artworks as sublimations of repressed unconscious wishes and childhood memory—widely influential yet critiqued by feminists and historians for neglecting patronage and social context (Finlay, Ch. 7).",
          "links": [
            {
              "href": "wiki:Sigmund Freud",
              "label": "Sigmund Freud"
            }
          ]
        },
        "women in frames": "Art historian Patricia Simons's analysis of Quattrocento Italian profile portraits—such as Ghirlandaio's Giovanna Tornabuoni—showing how jewels, crests, and framing turned elite women into lineage-stamped objects for male viewing (Finlay, Ch. 3)."
      },
      "info": {
        "text": "Critical frameworks exposing how gender exclusion, imperial ideology, and unconscious drives shape both artistic canons and visual representation.",
        "links": [
          {
            "href": "wiki:Feminist art criticism",
            "label": "Feminist art criticism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-artistic-canon",
      "term": "artistic canon",
      "clusters": [
        0,
        2
      ],
      "fact": "Academic treatises from Vasari and Bellori to Winckelmann and Reynolds codified a normative European canon of ideal beauty and male academic training that feminist and postcolonial art historians later exposed as exclusionary.",
      "info": "How normative European standards of ideal beauty and male academic training became the central target of feminist and postcolonial art history.",
      "relationKind": "contrast"
    },
    {
      "id": "bridge-positioned-gaze",
      "term": "positioned gaze",
      "clusters": [
        1,
        2
      ],
      "fact": "John Berger's claim that ways of seeing are never politically neutral connects the framing of reproduced and exhibited artworks directly to Patricia Simons's \"women in frames\" and Linda Nochlin's critique of the imperialist Orientalist gaze.",
      "info": "How Berger's politics of non-neutral looking links reproduction and exhibition framing to gendered and imperial viewing.",
      "relationKind": "cross-cutting"
    }
  ],
  "lenses": [
    {
      "id": "pre-enlightenment-academic-norms",
      "prompt": "Which three terms belong to Renaissance and classical academic art doctrine—before Enlightenment aesthetics and historicism challenged timeless classical rules?",
      "explanation": "Ideal beauty (Alberti, Bellori, Reynolds), Vasarian teleology (progressive mastery of classical naturalism), and academic invention and decorum codified Renaissance and academic norms. Aesthetic judgment (Baumgarten, Kant) and art-historical historicism (Winckelmann, Herder) represent the eighteenth-century Enlightenment shift that challenged timeless rules, while artistic canon spans both academic codification and later ideological critique.",
      "label": "Academic Doctrine Before Historicism",
      "targets": [
        "ideal beauty",
        "Vasarian teleology",
        "academic invention and decorum"
      ]
    },
    {
      "id": "benjamin-reproduction-thesis",
      "prompt": "Which three concepts originate directly in Walter Benjamin's analysis of how photographic and mass technologies alter an original artwork's presence and social function?",
      "explanation": "Walter Benjamin introduced aura (singular presence in time and space), analyzed mechanical reproduction's shattering of tradition, and contrasted ritual-bound cult value with mass-accessible exhibition value. Ways of seeing is John Berger's 1972 argument, while migration of the aura (Latour and Lowe) and constructivist authenticity (Jones, Holtorf, Riegl) are later museum and heritage counter-arguments.",
      "label": "Benjamin's Reproduction Thesis",
      "targets": [
        "aura",
        "mechanical reproduction",
        "cult value vs. exhibition value"
      ]
    },
    {
      "id": "counter-aura-heritage-models",
      "prompt": "Which two concepts from museum and heritage theory directly challenge Walter Benjamin's thesis that copies necessarily destroy an original artwork's aura and authenticity?",
      "explanation": "Latour and Lowe's migration of the aura argues that high-fidelity facsimiles extend an original's cultural biography and enhance its aura, while Siân Jones's constructivist authenticity (alongside Holtorf's pastness and Riegl's age value) grounds authenticity in community relationships and perceptible historical traces rather than raw original matter alone.",
      "label": "Rethinking Aura & Authenticity",
      "targets": [
        "migration of the aura",
        "constructivist authenticity"
      ]
    },
    {
      "id": "politics-of-the-gaze",
      "prompt": "Which five concepts—spanning visual politics and critical art history—name specific frameworks or tropes of non-neutral viewing: Berger's politics of looking, the framing of Quattrocento women, imperial fantasies of the East, colonial appropriation of non-Western art, and the link uniting them?",
      "explanation": "John Berger's ways of seeing established that looking is never politically neutral; positioned gaze links that premise directly to Patricia Simons's women in frames (Quattrocento profile portraits shaped for male viewing), Edward Said and Linda Nochlin's Orientalism (imperial fantasies of the East), and primitivism (colonial appropriation of African and Oceanic artefacts). Feminist art history names the broader disciplinary movement rather than one specific viewing construct.",
      "label": "The Politics of Non-Neutral Viewing",
      "targets": [
        "ways of seeing",
        "positioned gaze",
        "women in frames",
        "Orientalism",
        "primitivism"
      ]
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "art-reading-form-and-signs",
        "reason": "Pairs the institutional, media, and ideological frameworks here with the close analytical methods of formalism, Panofskyan iconology, and visual semiotics, completing the cross-cutting themes of original vs. copy, visual culture, and theory vs. methodology."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Politics of the Image: Canons, Reproduction, and Critical Art History",
    "summary": "How Renaissance academic norms, Enlightenment historicism, photographic and digital reproduction, and feminist, postcolonial, and psychoanalytic critiques reshape what artworks mean and whose art enters history.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\r\n\"The relationship between what we see and what we know is never settled. The way we see things is affected by what we know or what we believe.\"\r\n\r\n— John Berger, *Ways of Seeing*, quoted in John Finlay, *A Degree in a Book: Art History*\r\n:::\r\n\r\nClose visual analysis—reading brushwork, motifs, and sign systems—never happens in a vacuum. Long before a viewer stands in front of a painting, academic treatises, museum collections, photographic reproductions, and cultural hierarchies have already shaped which works survive, where they are seen, and from whose vantage point they are judged.\r\n\r\n## From Academic Canons to Enlightenment Historicism\r\n\r\nEarly European art theory sought timeless rules rather than cultural history. From Leon Battista Alberti's *De Pictura* (1435) and Giovanni Pietro Bellori's *Idea* (1672) to Sir Joshua Reynolds's *Discourses on Art* (1769–70), academic writers championed **ideal beauty**—improving upon imperfect individual nature by selecting and synthesizing perfected forms modeled on classical antiquity. Under **academic invention and decorum**, \"invention\" meant staging morally elevating subjects from scripture, myth, or ancient history rather than pursuing modern originality, while decorum required visual dignity appropriate to subject and era. Meanwhile, Giorgio Vasari's *Lives* (1550/1568) established **Vasarian teleology**, casting art history as an organic rise-and-decline progression of individual genius conquering naturalism.\r\n\r\nEighteenth-century philosophy cracked that timeless academic model from two directions. Alexander Gottlieb Baumgarten's *Aesthetica* (1750) and Immanuel Kant's *Critique of Judgment* (1790) defined **aesthetic judgment** (*aisthesis*, or sensory cognition) as an independent faculty of knowing alongside rational logic, challenging fixed rules of beauty. At the same time, Johann Joachim Winckelmann's periodization of classical art and Johann Gottfried Herder's 1777 critique of Winckelmann inaugurated **art-historical historicism**, arguing that artistic styles evolve out of specific historical societies rather than striving toward one eternal standard.\r\n\r\n## Visual Politics, Reproduction, and Contested Authenticity\r\n\r\nIn the twentieth century, photography and mass print transformed not only how art is studied but what an original artwork means. Walter Benjamin argued that every singular original carries an **aura**—\"the unique phenomenon of a distance, however close it may be\"—anchored in its irreplaceable presence in time and space and its ritual history. **Mechanical reproduction** shatters that singularity, pulling artworks out of churches and palaces and shifting them along Benjamin's polarity of **cult value vs. exhibition value**: away from absorbed, ritual-bound contemplation toward collective, distracted public display and political use.\r\n\r\nJohn Berger carried Benjamin's argument into television and art criticism in **ways of seeing** (1972), insisting that looking is never politically neutral. Every glance is filtered through learned assumptions—beauty, truth, genius, civilization, form, status, and taste—and when a camera reproduces a fresco, its singular meaning multiplies and fragments across millions of viewing contexts.\r\n\r\n::: {.sidebar .example}\r\n**Do Copies Destroy Aura—or Extend It?**\r\n\r\nMuseum and heritage scholars Sarah Kenderdine and Andrew Yip challenge the claim that reproduction only erodes authenticity. Drawing on Bruno Latour and Adam Lowe's **migration of the aura**, they examine high-fidelity facsimiles such as an augmented-reality reconstruction of a Tang Dynasty Mogao cave and 3D-carved replicas of Palmyra's destroyed Arch of Triumph. Far from diluting the original, well-crafted copies extend an artwork's cultural biography and renew public attachment to it. Similarly, archaeologist Siân Jones's **constructivist authenticity**—alongside Cornelius Holtorf's \"pastness\" and Alois Riegl's \"age value\"—argues that authenticity is built through relationships among objects, communities, and perceptible historical traces rather than raw original matter alone.\r\n:::\r\n\r\n## Gender, Power, and Critiques of the Canon and Gaze\r\n\r\nThe classical **artistic canon** forged by Vasari, Bellori, Winckelmann, and Reynolds hardened into a European, predominantly male standard of perfection. **Feminist art history** exposed how academies systematically barred women from life-drawing classes—leaving even Royal Academy founding members such as Angelica Kauffmann marginalized—and overturned the **craft vs. high art hierarchy** that ranked academic history painting above quilts, miniatures, textiles, and still lifes traditionally practiced by women.\r\n\r\nCritics also traced how a **positioned gaze** operates inside artworks themselves. Patricia Simons's concept of **women in frames** showed how Quattrocento Italian profile portraits (such as Ghirlandaio's *Giovanna Tornabuoni*) displayed elite women adorned with their husbands' family crests as objects of lineage and male viewing. On an imperial scale, Edward Said and Linda Nochlin analyzed **Orientalism** in nineteenth-century European paintings by Jean-Léon Gérôme and Ingres—visual fantasies of a timeless, eroticized East countered by Ottoman painter-scholar Osman Hamdi-Bey—while critics of **primitivism** examined how early European modernists appropriated African and Oceanic artefacts (*l'art nègre*) as symbols of pre-rational vitality. Alongside these social critiques, Sigmund Freud's **psychoanalytic art criticism** read artworks as sublimations of repressed unconscious drives and childhood memory—an influential lens that feminist and social historians later challenged for sidelining patronage, gender politics, and historical context.\r\n\r\n::: {.note .insight}\r\nInterpreting an artwork means questioning not only what appears on the canvas, but the canons that canonized it, the reproductions that circulate it, and the social positions from which viewers are invited to look.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/politics-of-the-image-canons-reproduction-and-critical-art-history/",
      "title": "Politics of the Image: Canons, Reproduction, and Critical Art History",
      "summary": "How Renaissance academic canons, Enlightenment historicism, Walter Benjamin's aura, digital museum facsimiles, and feminist, postcolonial, and psychoanalytic critiques reshape how art is seen and valued.",
      "estimatedMinutes": 10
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
      "puzzleId": "art-canon-power-and-reproduction",
      "puzzleRevision": "fnv1a32:27250dc6",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:ideal beauty": {
          "x": 657.09,
          "y": 477.43,
          "pinned": false
        },
        "term:Vasarian teleology": {
          "x": 531.16,
          "y": 410.86,
          "pinned": false
        },
        "term:academic invention and decorum": {
          "x": 835.37,
          "y": 426.07,
          "pinned": false
        },
        "term:aesthetic judgment": {
          "x": 733.8,
          "y": 597,
          "pinned": false
        },
        "term:art-historical historicism": {
          "x": 539.75,
          "y": 597,
          "pinned": false
        },
        "term:aura": {
          "x": 247.16,
          "y": 315.68,
          "pinned": true
        },
        "term:mechanical reproduction": {
          "x": 249.02,
          "y": 194.47,
          "pinned": false
        },
        "term:cult value vs. exhibition value": {
          "x": 141.3,
          "y": 493.27,
          "pinned": false
        },
        "term:ways of seeing": {
          "x": 68.42,
          "y": 164.46,
          "pinned": true
        },
        "term:migration of the aura": {
          "x": 88.15,
          "y": 288.35,
          "pinned": false
        },
        "term:constructivist authenticity": {
          "x": 342.93,
          "y": 381.16,
          "pinned": false
        },
        "term:feminist art history": {
          "x": 602.68,
          "y": 206.36,
          "pinned": false
        },
        "term:Orientalism": {
          "x": 478.25,
          "y": 282.06,
          "pinned": false
        },
        "term:craft vs. high art hierarchy": {
          "x": 525.61,
          "y": 23,
          "pinned": false
        },
        "term:women in frames": {
          "x": 764.94,
          "y": 249.87,
          "pinned": false
        },
        "term:primitivism": {
          "x": 357.31,
          "y": 52.27,
          "pinned": false
        },
        "term:psychoanalytic art criticism": {
          "x": 745.48,
          "y": 67.47,
          "pinned": false
        },
        "term:artistic canon": {
          "x": 665.95,
          "y": 347.93,
          "pinned": false
        },
        "term:positioned gaze": {
          "x": 414.68,
          "y": 168.81,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3587.18,
        "score": 3587.178138289203
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T15:41:09.978Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "art-canon-power-and-reproduction",
      "puzzleRevision": "fnv1a32:27250dc6",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 801.16,
          "y": 406.67,
          "pinned": false
        },
        "cluster:1": {
          "x": 208.84,
          "y": 406.67,
          "pinned": false
        },
        "cluster:2": {
          "x": 505,
          "y": 185.67,
          "pinned": false
        }
      },
      "bridges": {
        "term:artistic canon": {
          "x": 708.23,
          "y": 241.01,
          "pinned": false
        },
        "term:positioned gaze": {
          "x": 301.77,
          "y": 241.01,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "ideal beauty",
          "Vasarian teleology",
          "academic invention and decorum",
          "aesthetic judgment",
          "art-historical historicism"
        ],
        "cluster:1": [
          "aura",
          "mechanical reproduction",
          "cult value vs. exhibition value",
          "ways of seeing",
          "migration of the aura",
          "constructivist authenticity"
        ],
        "cluster:2": [
          "feminist art history",
          "Orientalism",
          "craft vs. high art hierarchy",
          "women in frames",
          "primitivism",
          "psychoanalytic art criticism"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "ideal beauty",
          "aesthetic judgment",
          "academic invention and decorum",
          "art-historical historicism",
          "Vasarian teleology"
        ],
        "cluster:1": [
          "ways of seeing",
          "mechanical reproduction",
          "cult value vs. exhibition value",
          "constructivist authenticity",
          "migration of the aura",
          "aura"
        ],
        "cluster:2": [
          "Orientalism",
          "feminist art history",
          "craft vs. high art hierarchy",
          "psychoanalytic art criticism",
          "women in frames",
          "primitivism"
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
        "totalLength": 250.25480567752783
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T15:42:07.474Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "art-canon-power-and-reproduction",
      "puzzleRevision": "fnv1a32:27250dc6",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:ideal beauty": {
          "x": 464.13,
          "y": 107.05
        },
        "term:Vasarian teleology": {
          "x": 101.7,
          "y": 37
        },
        "term:academic invention and decorum": {
          "x": 435.88,
          "y": 205.24
        },
        "term:aesthetic judgment": {
          "x": 105.91,
          "y": 157.75
        },
        "term:art-historical historicism": {
          "x": 576.85,
          "y": 37
        },
        "term:aura": {
          "x": 865.78,
          "y": 339.51
        },
        "term:mechanical reproduction": {
          "x": 664.42,
          "y": 255.44
        },
        "term:cult value vs. exhibition value": {
          "x": 744.27,
          "y": 512.33
        },
        "term:ways of seeing": {
          "x": 547.53,
          "y": 346.93
        },
        "term:migration of the aura": {
          "x": 898.85,
          "y": 418.23
        },
        "term:constructivist authenticity": {
          "x": 872.94,
          "y": 233.77
        },
        "term:feminist art history": {
          "x": 548.71,
          "y": 613
        },
        "term:Orientalism": {
          "x": 203.76,
          "y": 485.44
        },
        "term:craft vs. high art hierarchy": {
          "x": 142.22,
          "y": 359.07
        },
        "term:women in frames": {
          "x": 388.41,
          "y": 352.92
        },
        "term:primitivism": {
          "x": 79.65,
          "y": 487.4
        },
        "term:psychoanalytic art criticism": {
          "x": 133.2,
          "y": 613
        },
        "term:artistic canon": {
          "x": 259.63,
          "y": 224.79
        },
        "term:positioned gaze": {
          "x": 503.49,
          "y": 474.37
        },
        "cluster:0": {
          "x": 301.64,
          "y": 37
        },
        "cluster:1": {
          "x": 670.7,
          "y": 397.04
        },
        "cluster:2": {
          "x": 348.6,
          "y": 562.4
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 1,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T15:42:01.918Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-30T15:41:19.542Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
