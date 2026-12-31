// Generated from content/puzzles/art-reading-form-and-signs.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "art-reading-form-and-signs",
  "title": "Reading the Artwork — Formalism, Iconology, and Visual Semiotics",
  "category": "art",
  "subcategories": {
    "art": "representation-and-interpretation"
  },
  "info": {
    "text": "Explore how art historians, critics, and visual theorists analyze what lies inside an artwork—from connoisseurial attribution and modernist formalism through Panofsky's layered iconology to visual semiotics and deconstruction.",
    "links": [
      {
        "href": "wiki:Art history",
        "label": "Art history"
      },
      {
        "href": "wiki:Formalism (art)",
        "label": "Formalism (art)"
      },
      {
        "href": "wiki:Iconography",
        "label": "Iconography"
      }
    ],
    "citations": [
      {
        "title": "A Degree in a Book: Art History",
        "author": "John Finlay",
        "publisher": "Arcturus Publishing",
        "year": "2023",
        "pages": "Ch. 1 ('Formalism: The Styles of Art History', 'The Art of Describing: Iconography and Iconology'), Ch. 7 ('Form and Style: Heinrich Wölfflin's', 'Erwin Panofsky: Iconography–Iconology'), Glossary"
      },
      {
        "title": "Art, Research, Philosophy",
        "author": "Clive Cazeaux",
        "publisher": "Routledge",
        "year": "2017",
        "pages": "Ch. 1 ('The theories that wedge art and knowledge apart')"
      },
      {
        "title": "Visual Social Media: Reconciling iconography-iconology, multimodality and corpus linguistics? In Patterns in Language and Communication, ed. Sabine Arndt-Lappe, Claudia Wich-Reif & Katharina Zahner-Ritter",
        "author": "Marion G. Müller",
        "publisher": "De Gruyter",
        "year": "2026",
        "pages": "Section 4 ('Three approaches for analyzing patterns in VSM', §§4.1–4.2)"
      },
      {
        "title": "ArtSpeak",
        "author": "Robert Atkins",
        "publisher": "Abbeville Publishing Group",
        "year": "2013",
        "pages": "Terms: 'Formal/Formalism', 'Semiotics', 'Style'"
      }
    ]
  },
  "clusters": [
    {
      "id": "stylistic-analysis-and-attribution",
      "name": "Stylistic Analysis & Attribution",
      "color": "teal",
      "fact": "Comparative stylistic history authenticates works and tracks how shared visual conventions evolve across eras through close scrutiny of technique and formal polarities.",
      "terms": [
        "connoisseurship",
        "period style",
        "Wölfflin's stylistic pairs"
      ],
      "seeds": [
        "connoisseurship",
        "period style"
      ],
      "termInfo": {
        "connoisseurship": {
          "text": "Close visual authentication and dating of artworks—discerning who made a piece, when, and by what technical hand through sustained scrutiny of form and brushwork (Finlay, Ch. 1 & Glossary).",
          "links": [
            {
              "href": "wiki:Connoisseur",
              "label": "Connoisseurship"
            }
          ]
        },
        "Wölfflin's stylistic pairs": {
          "text": "Heinrich Wölfflin's comparative framework in Principles of Art History (1915), contrasting High Renaissance and Baroque seeing across five polarities: linear vs. painterly, plane vs. recession, closed vs. open form, multiplicity vs. unity, and absolute vs. relative clarity.",
          "links": [
            {
              "href": "wiki:Heinrich Wölfflin",
              "label": "Heinrich Wölfflin"
            }
          ]
        },
        "period style": {
          "text": "The shared visual characteristics—materials, composition, color, and formal conventions—that tie artworks to a particular historical era and make anachronistic forgeries detectable (Atkins, 'Style'; Finlay, Ch. 1).",
          "links": [
            {
              "href": "wiki:Style (visual arts)",
              "label": "Style (visual arts)"
            }
          ]
        }
      },
      "info": {
        "text": "Methods that authenticate authorship and trace shared visual conventions across historical periods.",
        "links": [
          {
            "href": "wiki:Style (visual arts)",
            "label": "Style (visual arts)"
          }
        ]
      }
    },
    {
      "id": "modernist-formalism",
      "name": "Modernist Formalism",
      "color": "blue",
      "fact": "Modernist formalism judges artworks on their own autonomous visual and medium-specific conditions, defending self-critical form against representational narrative and mass-produced imitation.",
      "terms": [
        "formalism",
        "significant form",
        "medium specificity",
        "aesthetic autonomy",
        "avant-garde vs. kitsch"
      ],
      "seeds": [
        "formalism",
        "significant form"
      ],
      "termInfo": {
        "formalism": {
          "text": "An interpretive and critical approach evaluating artworks primarily through observable visual structure—shape, color, surface, and composition—rather than narrative subject, artist biography, or social function (Atkins, 'Formal/Formalism'; Finlay, Glossary).",
          "links": [
            {
              "href": "wiki:Formalism (art)",
              "label": "Formalism (art)"
            }
          ]
        },
        "aesthetic autonomy": {
          "text": "The doctrine—from Kant's Critique of Judgment and nineteenth-century l'art pour l'art through Bell and Greenberg—that art operates as a self-contained domain judged on its own sensory and formal terms rather than external utility or ideology (Finlay, Ch. 7; Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:Art for art's sake",
              "label": "Art for art's sake"
            }
          ]
        },
        "avant-garde vs. kitsch": {
          "text": "Clement Greenberg's 1939 opposition between self-critical modernist innovation, which retreats into pure formal and medium-specific rigor, and mass-produced 'ersatz' culture that imitates academic effects for commercial consumption (Finlay, Ch. 1; Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:Avant-Garde and Kitsch",
              "label": "Avant-Garde and Kitsch"
            }
          ]
        },
        "medium specificity": {
          "text": "Clement Greenberg's modernist principle—modeled on Kantian self-criticism—that each art secures its legitimacy by testing and foregrounding the limiting conditions unique to its own medium, such as painting's flat surface (Finlay, Ch. 1; Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:Medium specificity",
              "label": "Medium specificity"
            }
          ]
        },
        "significant form": {
          "text": "Clive Bell's proposed essence of all visual art: specific combinations of lines, colors, and spatial relations that stir 'aesthetic emotion' without requiring any knowledge of real-world affairs or depicted narrative (Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:Significant form",
              "label": "Significant form"
            }
          ]
        }
      },
      "info": {
        "text": "Twentieth-century critical theories locating artistic value exclusively in visual form and medium conditions.",
        "links": [
          {
            "href": "wiki:Formalism (art)",
            "label": "Formalism (art)"
          }
        ]
      }
    },
    {
      "id": "panofskyan-iconology",
      "name": "Panofskyan Iconology",
      "color": "magenta",
      "fact": "Warburg and Panofsky's iconological method decodes artworks in three interacting strata, moving from factual motif recognition through conventional allegories to underlying cultural worldviews.",
      "terms": [
        "iconographical analysis",
        "iconological interpretation",
        "pre-iconographical description",
        "disguised symbolism"
      ],
      "seeds": [
        "iconographical analysis",
        "iconological interpretation"
      ],
      "termInfo": {
        "disguised symbolism": {
          "text": "Panofsky's term for everyday domestic objects—such as a skull, snuffed candle, hourglass (vanitas / memento mori), shoes, or fruit—concealing conventional moral or theological symbolism within naturalistic scenes (Finlay, Ch. 1).",
          "links": [
            {
              "href": "wiki:Vanitas",
              "label": "Vanitas"
            }
          ]
        },
        "iconographical analysis": {
          "text": "Panofsky's second stratum: identifying conventional motifs, stories, and allegories by linking visible imagery to textual and cultural traditions—such as recognizing a hat-lift as polite greeting or a hermit with books as St. Jerome (Finlay, Ch. 1 & Ch. 7; Müller, §4.1).",
          "links": [
            {
              "href": "wiki:Iconography",
              "label": "Iconography"
            }
          ]
        },
        "iconological interpretation": {
          "text": "Panofsky's third, synthetic stratum—building on Aby Warburg's 'critical iconology'—which reads visual imagery as a symptom of deeper religious, philosophical, class, and cultural attitudes of its society (Finlay, Ch. 1 & Ch. 7; Müller, §4.1).",
          "links": [
            {
              "href": "wiki:Iconology",
              "label": "Iconology"
            }
          ]
        },
        "pre-iconographical description": "Panofsky's first interpretive stratum: immediate factual and expressive recognition of natural objects, figures, and gestures—such as seeing a man lift his hat—before invoking specific cultural conventions (Finlay, Ch. 7)."
      },
      "info": {
        "text": "Warburg and Panofsky's layered method for moving from visible motifs to conventional allegories and cultural meaning.",
        "links": [
          {
            "href": "wiki:Erwin Panofsky",
            "label": "Erwin Panofsky"
          }
        ]
      }
    },
    {
      "id": "visual-meaning-and-critiques",
      "name": "Visual Meaning & Decoding Limits",
      "color": "olive",
      "fact": "Critics and visual-communication scholars test the boundaries of emblematic decoding by questioning neutral perception, recovering descriptive visual traditions, and separating producer intent from audience attribution.",
      "terms": [
        "art of describing",
        "the innocent eye",
        "intended vs. attributed meaning",
        "material vs. mental images"
      ],
      "seeds": [
        "art of describing",
        "the innocent eye"
      ],
      "termInfo": {
        "art of describing": {
          "text": "Svetlana Alpers's 1983 challenge to Italian-centered iconography, arguing that seventeenth-century Dutch painting belonged to a descriptive visual culture of maps, optics, and observation rather than concealed moral emblems (Finlay, Ch. 1).",
          "links": [
            {
              "href": "wiki:Svetlana Alpers",
              "label": "Svetlana Alpers"
            }
          ]
        },
        "intended vs. attributed meaning": "Visual-communication iconology's distinction between the meaning a producer intended to encode and the meanings viewers or later historical contexts actually attribute to an image (Müller, §4.1).",
        "material vs. mental images": {
          "text": "Aby Warburg's foundational distinction between visible physical or digital pictures (Abbilder) and the mental images (Denkbilder) they elicit by association with prior visual templates (Vor-Bilder), operating non-sequentially rather than like verbal grammar (Müller, §4.1).",
          "links": [
            {
              "href": "wiki:Aby Warburg",
              "label": "Aby Warburg"
            }
          ]
        },
        "the innocent eye": "The contested assumption—critiqued by art historian Anne D'Alleva against Panofsky's pre-iconographical stage—that any viewer can perceive raw visual facts cleanly before learned cultural codes (such as Māori tā moko genealogy) intervene (Finlay, Ch. 7)."
      },
      "info": {
        "text": "Challenges to emblematic decoding that emphasize cultural preconceptions, descriptive traditions, and non-textual visual logic.",
        "links": [
          {
            "href": "wiki:Visual culture",
            "label": "Visual culture"
          }
        ]
      }
    },
    {
      "id": "semiotics-and-deconstruction",
      "name": "Semiotics & Deconstruction",
      "color": "amber",
      "fact": "Visual semiotics and deconstruction treat artworks and mass media as culturally coded sign systems and unstable texts whose meanings arise from sign relations, multimodal discourse, and interpretive fissures.",
      "terms": [
        "visual semiotics",
        "signifier and signified",
        "deconstruction",
        "multimodality",
        "linguistic imperialism"
      ],
      "seeds": [
        "visual semiotics",
        "signifier and signified"
      ],
      "termInfo": {
        "deconstruction": {
          "text": "A semiotics-derived mode of critique—illustrated by Derrida and Geoffrey Batchen on Van Gogh's Shoes and by feminist/Conceptual artists—that exposes tensions between an artwork's ostensible content and the cultural or interpretive frameworks projected onto it (Atkins, 'Semiotics'; Finlay, Ch. 1).",
          "links": [
            {
              "href": "wiki:Deconstruction",
              "label": "Deconstruction"
            }
          ]
        },
        "multimodality": {
          "text": "A discourse-oriented approach (associated with Kress and van Leeuwen) that treats visual imagery alongside text, layout, and platform context as integrated semiotic modes constructing shared discourse (Müller, §4.2).",
          "links": [
            {
              "href": "wiki:Multimodality",
              "label": "Multimodality"
            }
          ]
        },
        "linguistic imperialism": {
          "text": "W.J.T. Mitchell's critique—echoed by iconologist Marion G. Müller—of privileging spoken and written language as the universal model of meaning and 'textualizing' images as though pictures obeyed verbal grammar (Müller, §4.2; Cazeaux, Ch. 1).",
          "links": [
            {
              "href": "wiki:W. J. T. Mitchell",
              "label": "W. J. T. Mitchell"
            }
          ]
        },
        "signifier and signified": {
          "text": "The binary components of a sign in semiotic analysis: the perceptible material form (signifier) paired with the mental concept or meaning it evokes (signified), famously tested in Joseph Kosuth's One and Three Chairs (Atkins, 'Semiotics'; Müller, §4.2).",
          "links": [
            {
              "href": "wiki:Signified and signifier",
              "label": "Signified and signifier"
            }
          ]
        },
        "visual semiotics": {
          "text": "The analysis of artworks, photographs, and mass media as systems of culturally constructed signs—drawn from Saussure, Barthes, and Eco—after Pop and Conceptual art defied pure formalist criticism (Atkins, 'Semiotics'; Müller, §4.2).",
          "links": [
            {
              "href": "wiki:Visual semiotics",
              "label": "Visual semiotics"
            }
          ]
        }
      },
      "info": {
        "text": "Sign-based and poststructuralist methods analyzing artworks as coded cultural systems and contested texts.",
        "links": [
          {
            "href": "wiki:Semiotics",
            "label": "Semiotics"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-form-and-content",
      "term": "form and content",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "Erwin Panofsky combined Wölfflin's stylistic analysis with Warburg's iconography while rejecting pure formalism, arguing that colour, line, light, and volume cannot be divorced from more-than-visual cultural meaning.",
      "info": "How formal visual choices and cultural symbolism interlock—the methodological fault line between stylistic/modernist formalism and iconology.",
      "relationKind": "cross-cutting"
    },
    {
      "id": "bridge-reading-images",
      "term": "reading images",
      "clusters": [
        3,
        4
      ],
      "fact": "Whether pictures can be \"read\" like texts divides visual-communication iconologists—who argue images trigger non-sequential associative pre-images—from semioticians and multimodality scholars who treat images as coded sign systems.",
      "info": "The methodological dispute over whether pictures operate through non-sequential visual association or text-like semiotic grammar.",
      "relationKind": "contrast"
    }
  ],
  "lenses": [
    {
      "id": "bell-greenberg-formalism",
      "prompt": "Which three terms name concepts coined or famously championed by Clive Bell or Clement Greenberg to defend modernist art's formal purity?",
      "explanation": "Clive Bell introduced significant form as the formal essence stirring aesthetic emotion, while Clement Greenberg championed medium specificity and avant-garde vs. kitsch to defend modernist self-criticism against mass imitation. Formalism names the broader analytical approach, aesthetic autonomy traces back to Kant and l'art pour l'art, and Wölfflin's stylistic pairs belong to comparative stylistic history.",
      "label": "Bell & Greenberg's Formalist Concepts",
      "targets": [
        "significant form",
        "medium specificity",
        "avant-garde vs. kitsch"
      ]
    },
    {
      "id": "panofsky-three-strata",
      "prompt": "Which three terms name Erwin Panofsky's three interacting levels of visual analysis—from factual object recognition to conventional motifs to cultural worldviews?",
      "explanation": "Panofsky's systematic method operates across three simultaneous strata: pre-iconographical description (factual and expressive recognition), iconographical analysis (conventional motifs and stories), and iconological interpretation (underlying cultural worldviews). Disguised symbolism is a specific pictorial strategy Panofsky studied rather than one of the three strata, while the innocent eye names Anne D'Alleva's critique of level one.",
      "label": "Panofsky's Three Strata",
      "targets": [
        "pre-iconographical description",
        "iconographical analysis",
        "iconological interpretation"
      ]
    },
    {
      "id": "methodological-critiques",
      "prompt": "Which four concepts explicitly expose a blind spot or projected assumption in how scholars decode images—questioning neutral perception, universal emblematic decoding, verbal-grammar analogies, or self-interested interpretive frameworks?",
      "explanation": "Each of these four concepts exposes a hidden bias in interpretive practice: the innocent eye questions whether pre-iconographical viewing is ever culturally neutral; art of describing challenges forcing Italian emblematic decoding onto Dutch visual culture; linguistic imperialism critiques imposing verbal grammar onto images; and deconstruction reveals how interpreters project their own frameworks onto works like Van Gogh's Shoes.",
      "label": "Critiques of Decoding Bias",
      "targets": [
        "the innocent eye",
        "art of describing",
        "linguistic imperialism",
        "deconstruction"
      ]
    },
    {
      "id": "visual-vs-verbal-debate",
      "prompt": "Which four concepts—including a bridge concept—directly frame the debate over whether visual images work through non-sequential visual association or language-derived multimodal discourse?",
      "explanation": "The bridge reading images names the dispute at the heart of Marion G. Müller and W.J.T. Mitchell's debate: multimodality (Kress and van Leeuwen) treats visuals and text as integrated semiotic discourse, while Warburg's material vs. mental images model argues pictures operate non-sequentially through associative pre-images and linguistic imperialism critiques textualizing visuals as though they obeyed spoken grammar.",
      "label": "Visual Association vs. Textual Models",
      "targets": [
        "reading images",
        "material vs. mental images",
        "multimodality",
        "linguistic imperialism"
      ]
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "art-canon-power-and-reproduction",
        "reason": "Moves from close analytical methods (formalism, iconology, semiotics) to the academic canons, reproduction politics, and feminist/postcolonial critiques that frame what gets seen and valued, picking up the cross-cutting connections of original vs. copy, visual culture, and theory vs. methodology."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Reading the Artwork: Formalism, Iconology, and Visual Semiotics",
    "summary": "How art historians, critics, and visual theorists analyze artworks through stylistic attribution, modernist formalism, Panofsky's three-level iconology, critiques of emblematic decoding, and visual semiotics.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "::: {.epigraph}\r\n\"In a work of art, 'form' cannot be divorced from 'content': the distribution of colour and lines, light and shade, volumes and planes, however delightful as a spectacle, must also be understood as carrying a more-than-visual meaning.\"\r\n\r\n— Erwin Panofsky, quoted in John Finlay, *A Degree in a Book: Art History*\r\n:::\r\n\r\nLooking closely at an artwork is never a single neutral procedure. Art historians, critics, and visual theorists choose among rival analytical methods, and each method determines what counts as evidence inside the picture—whether brushwork and surface geometry, concealed cultural motifs, or unstable sign systems.\r\n\r\n## Style, Attribution, and Formalist Autonomy\r\n\r\nOne tradition begins strictly with what is visible on the object itself. **Connoisseurship** trains the eye to authenticate and date an artwork by discerning an artist's technical hand, while **period style** tracks the shared visual conventions of an era—so tightly bound to their historical moment that even skillful later forgeries, such as Hans van Meegeren's twentieth-century \"Vermeers,\" eventually betray the look of their own age. Building a systematic comparative method from side-by-side slides, Heinrich Wölfflin mapped the shift from High Renaissance to Baroque vision through **Wölfflin's stylistic pairs**: linear versus painterly, plane versus recession, closed versus open form, multiplicity versus unity, and absolute versus relative clarity.\r\n\r\nTwentieth-century **modernist formalism** pushed visual focus from historical comparison into a normative theory of artistic value. Drawing on Immanuel Kant's *Critique of Judgment* and nineteenth-century *l'art pour l'art*, formalist critics championed **aesthetic autonomy**—the claim that art operates on its own sensory terms rather than serving religion, politics, or storytelling. Clive Bell argued that all genuine artworks share **significant form**, arrangements of line, color, and space that stir aesthetic emotion without requiring outside knowledge of the world. Clement Greenberg sharpened this stance into **medium specificity**, modeling modernist painting on Kantian self-criticism: each art preserves its identity by confronting the limiting conditions unique to its medium, such as painting's flat surface. In his 1939 essay on **avant-garde vs. kitsch**, Greenberg cast rigorous self-critical modernism as a defense of authentic visual culture against mass-produced \"ersatz\" imitation.\r\n\r\n## Panofsky's Layered Iconology\r\n\r\nWhere pure formalism walls off outside context, Aby Warburg and Erwin Panofsky insisted that **form and content** cannot be separated: formal choices carry cultural meaning. Panofsky organized visual decoding into three simultaneous levels:\r\n\r\n- **Pre-iconographical description** identifies factual objects, figures, and expressive gestures directly from everyday experience.\r\n- **Iconographical analysis** links those motifs to conventional stories, texts, and emblems—recognizing a hermit among books as Saint Jerome, or a skull and snuffed candle as *vanitas* and *memento mori*.\r\n- **Iconological interpretation** synthesizes visual and written sources to read the image as a symptom of deeper religious, philosophical, and social attitudes.\r\n\r\n::: {.sidebar .example}\r\n**Panofsky's Man with the Hat**\r\n\r\nSuppose an acquaintance greets you on the street by lifting his hat. Recognizing a man raising an object is *pre-iconographical description*. Understanding the gesture as a polite salutation—a Western custom descended from medieval chivalry—is *iconographical analysis*. Synthesizing the gesture with clues about the man's nationality, class, temperament, and historical milieu to build a cultural portrait is *iconological interpretation*.\r\n:::\r\n\r\nIn early Northern European painting, Panofsky showed how **disguised symbolism** embeds conventional theological or moral meaning inside seemingly ordinary domestic details such as shoes, fruits, or a small dog on a bed.\r\n\r\n## Testing the Limits of Emblematic Decoding\r\n\r\nLater scholars exposed three vulnerabilities in classical iconography. First, Anne D'Alleva challenged **the innocent eye**—the assumption that a viewer can ever perform a culturally neutral pre-iconographical scan before learned codes intervene. A viewer unfamiliar with Māori *tā moko* facial markings, for instance, cannot even parse what is depicted without cultural knowledge of lineage and status.\r\n\r\nSecond, Svetlana Alpers's **art of describing** rejected forcing Italian Renaissance narrative habits onto seventeenth-century Dutch painting, situating Dutch pictures instead within a descriptive visual culture of maps, lenses, and empirical observation. Third, modern visual-communication iconology—drawing on Aby Warburg and developed by Marion G. Müller—separates **intended vs. attributed meaning** (what a maker aimed to encode versus what audiences later read into an image) and distinguishes **material vs. mental images**: visible physical or digital pictures (*Abbilder*) trigger associative mental images (*Denkbilder*) anchored in prior visual templates (*Vor-Bilder*), rather than unfolding step by step like a sentence.\r\n\r\n## Semiotics, Deconstruction, and Reading Images\r\n\r\nWhen Pop Art and Conceptual Art incorporated comic strips, advertising, and everyday objects in the 1960s, pure formalism lost explanatory reach. Critics turned to **visual semiotics**—adapted from Ferdinand de Saussure, Roland Barthes, and Umberto Eco—which analyzes pictures as coded sign systems composed of **signifier and signified** (the material form paired with the concept it evokes, as dramatized in Joseph Kosuth's *One and Three Chairs*). **Multimodality** scholars such as Gunther Kress and Theo van Leeuwen extended this framework to analyze images, typography, and layout together as integrated discourse.\r\n\r\nYet the metaphor of **reading images** sparked a sharp methodological dispute. Iconologists like Müller and visual theorist W.J.T. Mitchell warned against **linguistic imperialism**—treating visual communication as though pictures possessed sequential grammar or sentence slots like spoken language. Meanwhile, **deconstruction** turned critical scrutiny back onto the interpreter: as Jacques Derrida and Geoffrey Batchen argued regarding Van Gogh's *Shoes*, every grand interpretive apparatus risks projecting the viewer's own assumptions into the picture.\r\n\r\n::: {.note .insight}\r\nEvery close-reading method illuminates one layer of an artwork while risking a blind spot elsewhere: formalism sharpens attention to medium and structure, iconology recovers cultural memory and symbolism, and semiotics exposes coded discourse—yet each method's limits are revealed where its neighbors begin.\r\n:::"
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
      "puzzleId": "art-reading-form-and-signs",
      "puzzleRevision": "fnv1a32:0c7ae85a",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:connoisseurship": {
          "x": 75.19,
          "y": 324.24,
          "pinned": false
        },
        "term:period style": {
          "x": 59.8,
          "y": 191.52,
          "pinned": false
        },
        "term:Wölfflin's stylistic pairs": {
          "x": 223.33,
          "y": 227.07,
          "pinned": false
        },
        "term:formalism": {
          "x": 173.85,
          "y": 563.02,
          "pinned": false
        },
        "term:significant form": {
          "x": 72.4,
          "y": 487.45,
          "pinned": false
        },
        "term:medium specificity": {
          "x": 78.73,
          "y": 656,
          "pinned": false
        },
        "term:aesthetic autonomy": {
          "x": 299.92,
          "y": 520.58,
          "pinned": false
        },
        "term:avant-garde vs. kitsch": {
          "x": 249.91,
          "y": 687,
          "pinned": false
        },
        "term:iconographical analysis": {
          "x": 375.61,
          "y": 360.44,
          "pinned": false
        },
        "term:iconological interpretation": {
          "x": 428.1,
          "y": 161.77,
          "pinned": false
        },
        "term:pre-iconographical description": {
          "x": 498.03,
          "y": 541.29,
          "pinned": false
        },
        "term:disguised symbolism": {
          "x": 555.41,
          "y": 347.27,
          "pinned": false
        },
        "term:art of describing": {
          "x": 714,
          "y": 441.45,
          "pinned": false
        },
        "term:the innocent eye": {
          "x": 684.53,
          "y": 590.51,
          "pinned": false
        },
        "term:intended vs. attributed meaning": {
          "x": 883.95,
          "y": 337.53,
          "pinned": false
        },
        "term:material vs. mental images": {
          "x": 862.87,
          "y": 564.09,
          "pinned": false
        },
        "term:visual semiotics": {
          "x": 736.11,
          "y": 158.35,
          "pinned": false
        },
        "term:signifier and signified": {
          "x": 902.63,
          "y": 120.23,
          "pinned": false
        },
        "term:deconstruction": {
          "x": 600.54,
          "y": 202.18,
          "pinned": false
        },
        "term:multimodality": {
          "x": 773.06,
          "y": 23.99,
          "pinned": false
        },
        "term:linguistic imperialism": {
          "x": 615.79,
          "y": 41.52,
          "pinned": false
        },
        "term:form and content": {
          "x": 196.2,
          "y": 405.3,
          "pinned": false
        },
        "term:reading images": {
          "x": 698.67,
          "y": 296.62,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4184.46,
        "score": 4184.456309899606
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-30T11:50:35.264Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "art-reading-form-and-signs",
      "puzzleRevision": "fnv1a32:0c7ae85a",
      "board": {
        "width": 1150,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 172.37,
          "y": 310.79,
          "pinned": false
        },
        "cluster:1": {
          "x": 623.66,
          "y": 155.54,
          "pinned": true
        },
        "cluster:2": {
          "x": 402.63,
          "y": 562.89,
          "pinned": true
        },
        "cluster:3": {
          "x": 977.63,
          "y": 310.79,
          "pinned": false
        },
        "cluster:4": {
          "x": 728.5,
          "y": 561.89,
          "pinned": true
        }
      },
      "bridges": {
        "term:form and content": {
          "x": 412.47,
          "y": 352.87,
          "pinned": true
        },
        "term:reading images": {
          "x": 1026.38,
          "y": 484.42,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "connoisseurship",
          "period style",
          "Wölfflin's stylistic pairs"
        ],
        "cluster:1": [
          "formalism",
          "significant form",
          "medium specificity",
          "aesthetic autonomy",
          "avant-garde vs. kitsch"
        ],
        "cluster:2": [
          "iconographical analysis",
          "iconological interpretation",
          "pre-iconographical description",
          "disguised symbolism"
        ],
        "cluster:3": [
          "art of describing",
          "the innocent eye",
          "intended vs. attributed meaning",
          "material vs. mental images"
        ],
        "cluster:4": [
          "visual semiotics",
          "signifier and signified",
          "deconstruction",
          "multimodality",
          "linguistic imperialism"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "period style",
          "Wölfflin's stylistic pairs",
          "connoisseurship"
        ],
        "cluster:1": [
          "formalism",
          "aesthetic autonomy",
          "avant-garde vs. kitsch",
          "medium specificity",
          "significant form"
        ],
        "cluster:2": [
          "iconographical analysis",
          "pre-iconographical description",
          "iconological interpretation",
          "disguised symbolism"
        ],
        "cluster:3": [
          "art of describing",
          "intended vs. attributed meaning",
          "material vs. mental images",
          "the innocent eye"
        ],
        "cluster:4": [
          "multimodality",
          "visual semiotics",
          "signifier and signified",
          "linguistic imperialism",
          "deconstruction"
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
        "totalLength": 586.9811946583285
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:29:13.583Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "art-reading-form-and-signs",
      "puzzleRevision": "fnv1a32:0c7ae85a",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:connoisseurship": {
          "x": 504.3,
          "y": 313.81
        },
        "term:period style": {
          "x": 496.22,
          "y": 72.56
        },
        "term:Wölfflin's stylistic pairs": {
          "x": 695.88,
          "y": 73.74
        },
        "term:formalism": {
          "x": 779.96,
          "y": 288.54
        },
        "term:significant form": {
          "x": 936.65,
          "y": 67.79
        },
        "term:medium specificity": {
          "x": 1062.2,
          "y": 378.12
        },
        "term:aesthetic autonomy": {
          "x": 817.35,
          "y": 174.23
        },
        "term:avant-garde vs. kitsch": {
          "x": 1045.63,
          "y": 169.68
        },
        "term:iconographical analysis": {
          "x": 1018.65,
          "y": 558.01
        },
        "term:iconological interpretation": {
          "x": 686.96,
          "y": 685.14
        },
        "term:pre-iconographical description": {
          "x": 942.82,
          "y": 682.15
        },
        "term:disguised symbolism": {
          "x": 894.47,
          "y": 440.55
        },
        "term:art of describing": {
          "x": 574.07,
          "y": 546.43
        },
        "term:the innocent eye": {
          "x": 441.55,
          "y": 441.55
        },
        "term:intended vs. attributed meaning": {
          "x": 173.08,
          "y": 680.89
        },
        "term:material vs. mental images": {
          "x": 440.45,
          "y": 686.13
        },
        "term:visual semiotics": {
          "x": 95.4,
          "y": 334.67
        },
        "term:signifier and signified": {
          "x": 277.56,
          "y": 53.47
        },
        "term:deconstruction": {
          "x": 390.86,
          "y": 161.78
        },
        "term:multimodality": {
          "x": 85.95,
          "y": 482.79
        },
        "term:linguistic imperialism": {
          "x": 114.3,
          "y": 147.76
        },
        "term:form and content": {
          "x": 677.44,
          "y": 398.84
        },
        "term:reading images": {
          "x": 261,
          "y": 413.05
        },
        "cluster:0": {
          "x": 602.09,
          "y": 214.58
        },
        "cluster:1": {
          "x": 944.97,
          "y": 319.89
        },
        "cluster:2": {
          "x": 786.94,
          "y": 572.6
        },
        "cluster:3": {
          "x": 324.51,
          "y": 531.18
        },
        "cluster:4": {
          "x": 238.1,
          "y": 254.23
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:28:59.001Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "author",
    "savedAt": "2026-12-30T17:28:17.156Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
