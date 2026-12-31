// Generated from content/puzzles/disinfo-state-influence-operations.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "disinfo-state-influence-operations",
  "title": "Covert States and Information Warfare — Attribution, Active Measures, and Sharp Power",
  "category": "media-information-literacy",
  "subcategories": {
    "media-information-literacy": "propaganda-disinformation"
  },
  "info": {
    "text": "How states and intelligence services wage cross-border influence campaigns across overt-to-covert attribution tiers, strategic deception doctrines, covert tradecraft, and high-volume disruption.",
    "citations": [
      {
        "title": "Invisible Rulers: The People Who Turn Lies into Reality",
        "author": "Renée DiResta",
        "publisher": "PublicAffairs",
        "year": "2024",
        "pages": "Ch. 6 ('Agents of Influence')"
      },
      {
        "title": "Playing the Russian Disinformation Game: Information operations from Soviet tactics to Putin's sharp power (in Democracy and Fake News)",
        "author": "Francesco Bechis (eds. Serena Giusti & Elisa Piras)",
        "publisher": "Routledge",
        "year": "2020",
        "pages": "Ch. 9, pp. 119–131"
      },
      {
        "title": "Optimising Emotions, Incubating Falsehoods: How to Protect the Global Civic Body from Disinformation and Misinformation",
        "author": "Vian Bakir & Andrew McStay",
        "publisher": "Palgrave Macmillan",
        "year": "2022",
        "pages": "Ch. 4 ('The Nature and Circulation of False Information')",
        "url": "https://doi.org/10.1007/978-3-031-13551-4_4"
      },
      {
        "title": "The Russian 'Firehose of Falsehood' Propaganda Model: Why It Might Work and Options to Counter It",
        "author": "Christopher Paul & Miriam Matthews",
        "publisher": "RAND Corporation",
        "year": "2016",
        "url": "https://www.rand.org/pubs/perspectives/PE198.html"
      },
      {
        "title": "Sharp Power: Rising Authoritarian Influence",
        "author": "Juan Pablo Cardenal, Jacek Kucharczyk, Grigorij Mesežnikov & Gabriela Pleschová",
        "publisher": "National Endowment for Democracy",
        "year": "2017",
        "url": "https://www.ned.org/sharp-power-rising-authoritarian-influence-forum-report/"
      },
      {
        "title": "The Origins of Totalitarianism",
        "author": "Hannah Arendt",
        "publisher": "Harcourt, Brace & Co.",
        "year": "1951"
      },
      {
        "title": "This Is Not Propaganda: Adventures in the War Against Reality",
        "author": "Peter Pomerantsev",
        "publisher": "PublicAffairs",
        "year": "2020",
        "pages": "Ch. 3 ('The Greatest Information Blitzkrieg in History')"
      }
    ]
  },
  "clusters": [
    {
      "id": "attribution-spectrum",
      "name": "The Attribution Spectrum",
      "color": "teal",
      "fact": "Propaganda scholars classify state messaging along an attribution spectrum from overt official outlets to concealed proxies and actively misattributed impersonations.",
      "terms": [
        "white propaganda",
        "black propaganda",
        "gray propaganda",
        "front media",
        "state-affiliated broadcaster"
      ],
      "seeds": [
        "white propaganda",
        "black propaganda"
      ],
      "termInfo": {
        "black propaganda": {
          "text": "Information operations that actively misattribute their origin, posing as independent media or as authentic voices from inside the target community itself.",
          "links": [
            {
              "href": "wiki:Black propaganda"
            }
          ]
        },
        "front media": {
          "text": "Outlets covertly funded or directed by a state or intelligence service while presenting themselves to audiences as independent journalistic or civic platforms.",
          "links": [
            {
              "href": "wiki:Front organization"
            }
          ]
        },
        "gray propaganda": "Messaging whose state sponsorship is concealed or blurred enough to preserve plausible deniability, even though funding or personnel links may surface under investigation.",
        "state-affiliated broadcaster": {
          "text": "Publicly funded broadcast or digital outlets such as RT, Sputnik, or international state services whose editorial independence ranges from arm's-length charters to direct state control.",
          "links": [
            {
              "href": "wiki:State media"
            }
          ]
        },
        "white propaganda": {
          "text": "Overt, openly attributable state communication whose government sponsor and institutional agenda are declared rather than hidden.",
          "links": [
            {
              "href": "wiki:White propaganda"
            }
          ]
        }
      },
      "info": {
        "text": "How transparently or deceptively a state discloses its hand behind a message, outlet, or persona.",
        "links": [
          {
            "href": "wiki:Propaganda"
          }
        ]
      }
    },
    {
      "id": "doctrinal-pillars",
      "name": "Doctrinal Pillars of Information Warfare",
      "color": "blue",
      "fact": "State information-warfare doctrines treat perception shaping as an ongoing strategic instrument, uniting covert disruption, military-political camouflage, and indirect decision steering.",
      "terms": [
        "active measures",
        "sharp power",
        "maskirovka",
        "reflexive control",
        "continuous information warfare"
      ],
      "seeds": [
        "active measures",
        "sharp power"
      ],
      "termInfo": {
        "active measures": {
          "text": "Covert political-warfare operations—historically Soviet aktivnye meropriyatiya, glossed by George Kennan as 'measures short of war'—designed to weaken adversary resilience across information, political, and economic spheres.",
          "links": [
            {
              "href": "wiki:Active measures"
            }
          ]
        },
        "continuous information warfare": "The doctrinal view—central to Russian military thought—that information competition is a permanent peacetime condition requiring no formal casus belli, rather than an episodic wartime tactic.",
        "maskirovka": {
          "text": "A transversal doctrine of camouflage, concealment, and strategic deception designed to warp an adversary's picture of forces, intentions, and political presence.",
          "links": [
            {
              "href": "wiki:Russian military deception"
            }
          ]
        },
        "reflexive control": {
          "text": "Conveying specially prepared information to an adversary so that target leaders voluntarily choose the course of action the initiator desires.",
          "links": [
            {
              "href": "wiki:Reflexive control"
            }
          ]
        },
        "sharp power": {
          "text": "Authoritarian influence that pierces and penetrates the open political and information environments of democracies to gain leverage, rather than attracting through Joseph Nye's soft power.",
          "links": [
            {
              "href": "wiki:Sharp power"
            }
          ]
        }
      },
      "info": {
        "text": "Strategic frameworks that govern how states conceptualize deception, peacetime influence competition, and adversary decision-making.",
        "links": [
          {
            "href": "wiki:Information warfare"
          }
        ]
      }
    },
    {
      "id": "covert-tradecraft",
      "name": "Covert Operational Tradecraft",
      "color": "amber",
      "fact": "Intelligence services and their proxies inject deceptive narratives through recruited insiders, compromised archives, fabricated local outlets, and long-cultivated persona accounts.",
      "terms": [
        "agent of influence",
        "hack-and-leak operation",
        "kompromat",
        "cloned local news site",
        "infiltrated persona account",
        "selective intelligence leak"
      ],
      "seeds": [
        "agent of influence",
        "hack-and-leak operation"
      ],
      "termInfo": {
        "agent of influence": {
          "text": "A credible insider—such as a journalist, scholar, artist, or official—recruited or aligned to surreptitiously advance a foreign state's narrative inside a target society.",
          "links": [
            {
              "href": "wiki:Agent of influence"
            }
          ]
        },
        "cloned local news site": "A fabricated website mimicking the branding, URL, or civic identity of a real local outlet to give a planted hoax or state narrative familiar hometown credibility.",
        "hack-and-leak operation": "Exfiltrating genuine private documents via cyber intrusion and releasing them through cutouts or whistleblowing platforms, often flanked by misleading provenance or selective framing.",
        "infiltrated persona account": "A covert social media identity maintained over months to perform local slang, build faction trust, and agitate existing social rifts from inside a target community.",
        "kompromat": {
          "text": "Compromising material—authentic, embellished, or fabricated—collected on political figures or public voices to coerce compliance, deter dissent, or destroy credibility.",
          "links": [
            {
              "href": "wiki:Kompromat"
            }
          ]
        },
        "selective intelligence leak": "Authorized, partial disclosure of classified assessments by intelligence elites—in democracies as well as autocracies—to steer press framing while withholding contrary evidence."
      },
      "info": {
        "text": "Concrete operational methods used by intelligence agencies and proxy units to compromise targets, forge provenance, and embed inside foreign audiences.",
        "links": [
          {
            "href": "wiki:Covert operation"
          }
        ]
      }
    },
    {
      "id": "strategic-disruption",
      "name": "Strategic Disruption and Asymmetry",
      "color": "magenta",
      "fact": "Modern state disruption campaigns often flood open media spaces with contradictory volume to exhaust fact-checkers and induce cynicism rather than persuade audiences of one coherent story.",
      "terms": [
        "firehose of falsehood",
        "censorship through noise",
        "glaring openness asymmetry",
        "epistemic cynicism"
      ],
      "seeds": [
        "firehose of falsehood",
        "censorship through noise"
      ],
      "termInfo": {
        "censorship through noise": "Drowning out inconvenient reporting not by banning speech outright, but by flooding channels with conflicting versions and distractions until audiences cannot locate reliable facts.",
        "epistemic cynicism": "The disoriented posture induced by relentless contradiction—what Hannah Arendt described as believing everything and nothing at once, concluding that nothing can be verified as true.",
        "firehose of falsehood": {
          "text": "RAND's model of high-volume, multichannel, rapid, repetitive state propaganda characterized by shameless disregard for objective truth or internal consistency.",
          "links": [
            {
              "href": "wiki:Firehose of falsehood"
            }
          ]
        },
        "glaring openness asymmetry": "The structural imbalance exploited by sharp power: authoritarian states freely penetrate open democratic media ecosystems while sealing and censoring their own domestic information space."
      },
      "info": {
        "text": "High-volume and asymmetric strategies aimed at degrading verification, sowing fatigue, and exploiting open democratic media systems.",
        "links": [
          {
            "href": "wiki:Firehose of falsehood"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "disinformation-chain",
      "term": "disinformation chain",
      "clusters": [
        0,
        1
      ],
      "fact": "RAND's disinformation chain connects overt state broadcasters, semi-independent state-funded rings, and covert proxy outlets into a single continuous doctrinal apparatus.",
      "info": "A multi-ring architecture linking official intelligence agencies, publicly funded broadcasters such as RT and Sputnik, and deniable third-ring blogs or troll factories into one coordinated campaign.",
      "relationKind": "foundation",
      "idealTerms": [
        "state-affiliated broadcaster",
        "continuous information warfare"
      ]
    },
    {
      "id": "plausible-deniability",
      "term": "plausible deniability",
      "clusters": [
        0,
        2
      ],
      "fact": "Concealing state sponsorship along the gray-to-black spectrum and routing operations through cutouts, proxies, and cloned outlets converge to give governments plausible deniability.",
      "info": {
        "text": "The ability of state leaders or intelligence services to disclaim formal responsibility for an influence operation because attribution has been obscured through intermediaries or misattribution.",
        "links": [
          {
            "href": "wiki:Plausible deniability"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "gray propaganda",
        "cloned local news site"
      ],
      "direction": {
        "kind": "inward"
      }
    },
    {
      "id": "information-laundering",
      "term": "information laundering",
      "clusters": [
        2,
        3
      ],
      "fact": "Covertly planted claims move from proxy sites and forged leaks through repeated multichannel republication until their state origin disappears inside high-volume public noise.",
      "info": "The multi-step process of seeding a state-backed or fabricated claim into an obscure or proxy outlet and cycling it through successive publications until its covert origin is washed away.",
      "relationKind": "dynamic",
      "idealTerms": [
        "cloned local news site",
        "firehose of falsehood"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "active-impersonation",
      "prompt": "Which concepts specifically depend on impersonating an independent outlet or authentic community member—rather than declaring state ties, merely obscuring funding, or recruiting a real insider?",
      "explanation": "Black propaganda, front media, cloned local news sites, and infiltrated persona accounts all rely on active misattribution—impersonating an independent outlet or authentic community member. White propaganda and state-affiliated broadcasters disclose state ties, gray propaganda conceals sponsorship without fabricating a third-party identity, and an agent of influence is a real insider rather than a forged persona.",
      "label": "Active impersonation",
      "targets": [
        "black propaganda",
        "front media",
        "cloned local news site",
        "infiltrated persona account"
      ],
      "reasons": {
        "black propaganda": "Defined by active misattribution, posing as an independent or target-side source.",
        "cloned local news site": "Fabricates a lookalike hometown outlet to borrow local trust for a planted claim.",
        "front media": "Masquerades as an independent media or civic outlet while covertly directed by a state.",
        "infiltrated persona account": "Performs a fabricated local or factional identity online to speak from inside a target community."
      }
    },
    {
      "id": "perception-over-persuasion",
      "prompt": "Which operational concepts work primarily by warping an adversary's situational picture or drowning verification in contradictory volume, rather than persuading an audience of a single coherent argument?",
      "explanation": "Maskirovka, reflexive control, the firehose of falsehood, and censorship through noise operate directly on an opponent's perception or signal-to-noise ratio—warping what leaders think is happening or drowning out verification. Epistemic cynicism is the resulting audience state rather than an operational tactic, while active measures and sharp power span wider political and institutional tools.",
      "label": "Perception warping & noise",
      "targets": [
        "maskirovka",
        "reflexive control",
        "firehose of falsehood",
        "censorship through noise"
      ],
      "reasons": {
        "censorship through noise": "Suppresses reliable reporting by flooding channels with conflicting claims and distractions.",
        "firehose of falsehood": "Overwhelms audiences with rapid, multichannel, contradictory volume regardless of consistency.",
        "maskirovka": "Camouflages forces, intentions, and political presence to distort an opponent's perception.",
        "reflexive control": "Feeds tailored signals so adversaries voluntarily select the initiator's preferred decision."
      }
    },
    {
      "id": "real-material-weaponized",
      "prompt": "Which covert tradecraft methods rely primarily on weaponizing authentic records—stolen documents, compromising files, or classified assessments—rather than fabricating outlets or personas from scratch?",
      "explanation": "Hack-and-leak operations, kompromat, and selective intelligence leaks all leverage genuine underlying records—stolen internal emails, compromising personal files, or real classified assessments—shaped by timing, omission, or misleading provenance. Cloned news sites and infiltrated personas fabricate outlets or identities, while black propaganda often invents hoaxes outright.",
      "label": "Weaponizing real records",
      "targets": [
        "hack-and-leak operation",
        "kompromat",
        "selective intelligence leak"
      ],
      "reasons": {
        "hack-and-leak operation": "Releases authentic stolen documents through cutouts, often flanked by misleading provenance or framing.",
        "kompromat": "Deploys compromising personal or political records (often genuine or embellished) to coerce or discredit targets.",
        "selective intelligence leak": "Discloses selected authentic classified assessments to steer press narratives while withholding contrary evidence."
      }
    },
    {
      "id": "openness-asymmetry",
      "prompt": "Which two concepts specifically name the cross-border structural asymmetry between closed authoritarian information environments and open democratic public spheres?",
      "explanation": "Sharp power and glaring openness asymmetry directly describe the structural imbalance between closed authoritarian information regimes and open democratic media systems. Continuous information warfare concerns peacetime-versus-wartime timing rather than domestic-versus-foreign media openness.",
      "label": "Closed-vs-open asymmetry",
      "targets": [
        "sharp power",
        "glaring openness asymmetry"
      ],
      "reasons": {
        "glaring openness asymmetry": "Explicitly names how authoritarian states penetrate open democracies while sealing their own domestic media.",
        "sharp power": "Defines authoritarian influence that pierces and exploits open democratic institutions rather than persuading through soft-power attraction."
      }
    },
    {
      "id": "multi-stage-architectures",
      "prompt": "Which two multi-stage architectures connect overt, semi-official, or proxy outlets in sequence so state-backed narratives travel across channels without an obvious official stamp?",
      "explanation": "Both the disinformation chain and information laundering are multi-stage, multi-channel architectures that pass state-backed material across successive rings or outlets until its official origin is stripped away. Plausible deniability is the strategic condition those architectures protect, while front media and cloned sites are single outlets.",
      "label": "Multi-stage origin shielding",
      "targets": [
        "disinformation chain",
        "information laundering"
      ],
      "reasons": {
        "disinformation chain": "Links state intelligence, publicly funded broadcasters, and deniable proxy sites into a tiered distribution sequence.",
        "information laundering": "Cycles a covertly planted claim through successive proxy and secondary outlets until its state provenance disappears."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "hard-power-soft-power",
        "reason": "Compare how authoritarian sharp power pierces open societies against classical hard-power coercion and soft-power attraction in international relations."
      },
      {
        "id": "authoritarian-regimes",
        "reason": "See how 20th-century authoritarian states institutionalized domestic propaganda and censorship alongside the cross-border tradecraft mapped here."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "How State Influence Operations Work",
    "summary": "An orientation to how states and intelligence services run cross-border influence campaigns across attribution tiers, strategic deception doctrines, covert tradecraft, and high-volume disruption.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "State-sponsored disinformation is often imagined as a single ministry broadcasting obvious lies over state television. In reality, modern influence operations span a layered architecture that mixes transparent diplomacy, concealed cutouts, stolen authentic documents, and high-volume contradiction—and whose goal is frequently disorientation rather than persuasion.\r\n\r\n::: {.epigraph}\r\nIn an ever-changing, incomprehensible world the masses had reached the point where they would, at the same time, believe everything and nothing, think that everything was possible and that nothing was true.\r\n\r\n— Hannah Arendt, *The Origins of Totalitarianism*\r\n:::\r\n\r\n## How States Conceal—or Display—Their Hand\r\n\r\nPropaganda scholars map state communication along a monochromatic attribution spectrum. **White propaganda** speaks openly under a government banner, including a **state-affiliated broadcaster** whose funding is public even when its editorial autonomy varies sharply across regimes. **Gray propaganda** obscures sponsorship enough to preserve **plausible deniability**: funding or personnel ties exist, but an ordinary reader cannot tell at a glance who stands behind the outlet. **Black propaganda** goes further through active misattribution, using **front media** or fabricated voices that pose as independent journalism or as angry insiders from the target country itself—a craft ranging from Britain's WWII black-radio persona \"Der Chef\" to modern foreign-run meme pages.\r\n\r\n## Doctrine Beyond Wartime\r\n\r\nIn Western military usage, information operations have often been treated as episodic wartime tactics. Russian strategic thought, by contrast, frames **continuous information warfare** as a permanent peacetime instrument requiring no formal *casus belli*. Three Soviet-rooted pillars anchor this doctrine under the umbrella of **active measures** (*aktivnye meropriyatiya*, which George Kennan called \"measures short of war\"): disinformation, **maskirovka** (camouflage and deception spanning both military forces and political cover, such as unmarked troops), and **reflexive control**—supplying specially curated signals so an adversary voluntarily chooses the move the initiator wants. In the post-Cold War globalized media system, researchers at the National Endowment for Democracy coined **sharp power** to distinguish authoritarian influence that pierces and manipulates open societies from Joseph Nye's attraction-based soft power.\r\n\r\n::: {.sidebar .example}\r\n**Reflexive Control in Practice (2008):** During the August 2008 Russia–Georgia conflict, troop movements and civilian evacuations convinced Georgian leaders and European mediators that an imminent assault on Tbilisi would topple the government. Acting on that induced perception, EU mediation produced a ceasefire conceding Russian troop presence and expanded security zones—a textbook illustration of steering an opponent's voluntary decision rather than winning purely by kinetic force (Bechis, Ch. 9).\r\n:::\r\n\r\n## Covert Tradecraft and the Disinformation Chain\r\n\r\nIn practice, overt outlets and covert intelligence services operate as rings in a single **disinformation chain**. At the covert tier, operations rely on concrete tradecraft: recruiting a credible **agent of influence** inside target institutions; gathering **kompromat** (compromising material used to coerce or discredit); mounting a **hack-and-leak operation** that mixes authentic stolen records with misleading provenance; staging a **cloned local news site** to lend hometown legitimacy to a fabricated crisis; or cultivating an **infiltrated persona account** that performs local slang and partisan identity for months before stoking division. Nor is covert narrative shaping confined solely to autocracies: media scholarship documents how \"intelligence elites\" in liberal democracies also use a **selective intelligence leak**—releasing favorable classified excerpts while suppressing contrary assessments—to steer press coverage during security crises.\r\n\r\n::: {.sidebar .example}\r\n**From Hoax to Persona Craft (2014–2016):** On September 11, 2014, Russia's Internet Research Agency staged the #ColumbianChemicals hoax in Louisiana using cloned local news sites, doctored screenshots, and fake text alerts—only to be betrayed by Russian-inflected typos (\"New Orlean\") and brand-new accounts with no community trust. By late 2015, operators adapted by building long-running **infiltrated persona accounts** that embedded inside real American identity factions and pitted them against one another (DiResta, Ch. 6).\r\n:::\r\n\r\n## Winning Through Noise and Asymmetry\r\n\r\nOlder propaganda tried to make citizens believe one official story. Contemporary digital campaigns frequently pursue a different objective: **censorship through noise**. Under RAND's **firehose of falsehood** model, multichannel networks pump out rapid, repetitive, and mutually contradictory claims with shameless indifference to consistency. When a claim planted by covert tradecraft cycles through proxies and secondary outlets via **information laundering**, its state origin vanishes while verification capacity is overwhelmed. Authoritarian powers magnify this effect through a **glaring openness asymmetry**: freely penetrating democratic social platforms and newsrooms while censoring and walling off their own domestic public spheres.\r\n\r\n::: {.note .insight}\r\n**Key Takeaway:** A state disinformation campaign does not need you to believe its specific lie to succeed. If high-volume contradiction and laundered provenance push audiences into **epistemic cynicism**—concluding that all sources are equally corrupt and no fact can be trusted—the campaign has already weakened democratic accountability.\r\n:::"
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
      "puzzleId": "disinfo-state-influence-operations",
      "puzzleRevision": "fnv1a32:5d4a3b6d",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:white propaganda": {
          "x": 793.6,
          "y": 29.15,
          "pinned": false
        },
        "term:black propaganda": {
          "x": 645.04,
          "y": 23,
          "pinned": false
        },
        "term:gray propaganda": {
          "x": 710.19,
          "y": 152.37,
          "pinned": false
        },
        "term:front media": {
          "x": 926.46,
          "y": 23,
          "pinned": false
        },
        "term:state-affiliated broadcaster": {
          "x": 889.88,
          "y": 189,
          "pinned": false
        },
        "term:active measures": {
          "x": 625.87,
          "y": 576.29,
          "pinned": false
        },
        "term:sharp power": {
          "x": 502.6,
          "y": 616.98,
          "pinned": true
        },
        "term:maskirovka": {
          "x": 856.1,
          "y": 529.47,
          "pinned": false
        },
        "term:reflexive control": {
          "x": 765.68,
          "y": 627,
          "pinned": false
        },
        "term:continuous information warfare": {
          "x": 746.42,
          "y": 462.74,
          "pinned": true
        },
        "term:agent of influence": {
          "x": 337.05,
          "y": 452.42,
          "pinned": false
        },
        "term:hack-and-leak operation": {
          "x": 513.92,
          "y": 450.72,
          "pinned": false
        },
        "term:kompromat": {
          "x": 416.49,
          "y": 562.93,
          "pinned": false
        },
        "term:cloned local news site": {
          "x": 408.03,
          "y": 293.29,
          "pinned": false
        },
        "term:infiltrated persona account": {
          "x": 251.4,
          "y": 616.98,
          "pinned": true
        },
        "term:selective intelligence leak": {
          "x": 107.05,
          "y": 485.33,
          "pinned": false
        },
        "term:firehose of falsehood": {
          "x": 292.23,
          "y": 150.93,
          "pinned": false
        },
        "term:censorship through noise": {
          "x": 97.6,
          "y": 176.89,
          "pinned": false
        },
        "term:glaring openness asymmetry": {
          "x": 479.77,
          "y": 94.09,
          "pinned": false
        },
        "term:epistemic cynicism": {
          "x": 183.29,
          "y": 23,
          "pinned": false
        },
        "term:disinformation chain": {
          "x": 902.96,
          "y": 339.35,
          "pinned": true
        },
        "term:plausible deniability": {
          "x": 643.06,
          "y": 260.63,
          "pinned": true
        },
        "term:information laundering": {
          "x": 198.65,
          "y": 330.11,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4542.97,
        "score": 4542.972043556235
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:25:26.925Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-state-influence-operations",
      "puzzleRevision": "fnv1a32:5d4a3b6d",
      "board": {
        "width": 1060,
        "height": 680
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 187.87,
          "y": 193.09,
          "pinned": false
        },
        "cluster:1": {
          "x": 872.13,
          "y": 193.09,
          "pinned": false
        },
        "cluster:2": {
          "x": 872.13,
          "y": 502.91,
          "pinned": false
        },
        "cluster:3": {
          "x": 187.87,
          "y": 502.91,
          "pinned": false
        }
      },
      "bridges": {
        "term:disinformation chain": {
          "x": 504.13,
          "y": 182.38,
          "pinned": false
        },
        "term:plausible deniability": {
          "x": 502,
          "y": 348,
          "pinned": false
        },
        "term:information laundering": {
          "x": 502,
          "y": 502.91,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "white propaganda",
          "black propaganda",
          "gray propaganda",
          "front media",
          "state-affiliated broadcaster"
        ],
        "cluster:1": [
          "active measures",
          "sharp power",
          "maskirovka",
          "reflexive control",
          "continuous information warfare"
        ],
        "cluster:2": [
          "agent of influence",
          "hack-and-leak operation",
          "kompromat",
          "cloned local news site",
          "infiltrated persona account",
          "selective intelligence leak"
        ],
        "cluster:3": [
          "firehose of falsehood",
          "censorship through noise",
          "glaring openness asymmetry",
          "epistemic cynicism"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "front media",
          "white propaganda",
          "state-affiliated broadcaster",
          "black propaganda",
          "gray propaganda"
        ],
        "cluster:1": [
          "maskirovka",
          "active measures",
          "continuous information warfare",
          "reflexive control",
          "sharp power"
        ],
        "cluster:2": [
          "agent of influence",
          "cloned local news site",
          "infiltrated persona account",
          "selective intelligence leak",
          "hack-and-leak operation",
          "kompromat"
        ],
        "cluster:3": [
          "epistemic cynicism",
          "glaring openness asymmetry",
          "censorship through noise",
          "firehose of falsehood"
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
        "totalLength": 1573.447101492755
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T17:26:47.999Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "disinfo-state-influence-operations",
      "puzzleRevision": "fnv1a32:5d4a3b6d",
      "board": {
        "width": 1060,
        "height": 680
      },
      "nodes": {
        "term:white propaganda": {
          "x": 95.4,
          "y": 37
        },
        "term:black propaganda": {
          "x": 435.91,
          "y": 89.92
        },
        "term:gray propaganda": {
          "x": 498.75,
          "y": 245.2
        },
        "term:front media": {
          "x": 79.65,
          "y": 136.73
        },
        "term:state-affiliated broadcaster": {
          "x": 323.2,
          "y": 37
        },
        "term:active measures": {
          "x": 968.75,
          "y": 60.43
        },
        "term:sharp power": {
          "x": 775.33,
          "y": 253.77
        },
        "term:maskirovka": {
          "x": 948.13,
          "y": 248.04
        },
        "term:reflexive control": {
          "x": 787.65,
          "y": 60.16
        },
        "term:continuous information warfare": {
          "x": 606.16,
          "y": 147.69
        },
        "term:agent of influence": {
          "x": 760.38,
          "y": 420.13
        },
        "term:hack-and-leak operation": {
          "x": 942.55,
          "y": 512.98
        },
        "term:kompromat": {
          "x": 854.4,
          "y": 583.82
        },
        "term:cloned local news site": {
          "x": 514.34,
          "y": 430.75
        },
        "term:infiltrated persona account": {
          "x": 523.97,
          "y": 643
        },
        "term:selective intelligence leak": {
          "x": 749.91,
          "y": 643
        },
        "term:firehose of falsehood": {
          "x": 327.47,
          "y": 305.74
        },
        "term:censorship through noise": {
          "x": 265.53,
          "y": 627.97
        },
        "term:glaring openness asymmetry": {
          "x": 117.93,
          "y": 318.07
        },
        "term:epistemic cynicism": {
          "x": 123.86,
          "y": 567.61
        },
        "term:disinformation chain": {
          "x": 599.35,
          "y": 37
        },
        "term:plausible deniability": {
          "x": 586.15,
          "y": 325.04
        },
        "term:information laundering": {
          "x": 407.53,
          "y": 524.3
        },
        "cluster:0": {
          "x": 365.28,
          "y": 192.34
        },
        "cluster:1": {
          "x": 896.25,
          "y": 158.23
        },
        "cluster:2": {
          "x": 669.25,
          "y": 511.92
        },
        "cluster:3": {
          "x": 207.33,
          "y": 444.62
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T17:26:42.336Z"
    }
  },
  "board": {
    "sizeFactor": 1.1,
    "source": "author",
    "savedAt": "2026-12-30T17:25:32.474Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
