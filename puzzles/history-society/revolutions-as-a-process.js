// Generated from content/puzzles/revolutions-as-a-process.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "revolutions-as-a-process",
  "title": "Revolutions as a process",
  "category": "history-society",
  "info": {
    "text": "Revolutions develop through interacting crises, mobilization, institutional change, conflict, and state-building rather than following one universal sequence.",
    "links": [
      {
        "href": "wiki:Revolution"
      }
    ],
    "citations": [
      {
        "title": "Making Sense of World History",
        "author": "Szostak, Rick",
        "publisher": "Routledge",
        "year": "2021",
        "pages": "1169–1171, 1190–1192"
      },
      {
        "title": "The Haitian Revolution: Symbol and Heritage",
        "author": "Bibliothèque nationale de France",
        "publisher": "Patrimoines partagés",
        "url": "https://heritage.bnf.fr/france-ameriques/en/haitian-revolution-symbol-and-heritage"
      }
    ]
  },
  "clusters": [
    {
      "id": "crisis-of-the-old-order",
      "name": "Crisis of the old order",
      "color": "teal",
      "fact": "Revolutionary situations often combine state weakness with hardship, exclusion, and war, but the balance among those pressures differs sharply from one society to another.",
      "terms": [
        "fiscal crisis",
        "food shortage",
        "political exclusion",
        "imperial war"
      ],
      "seeds": [
        "fiscal crisis",
        "food shortage"
      ],
      "termInfo": {
        "fiscal crisis": {
          "text": "A breakdown in a government's ability to raise revenue, service debt, or sustain expected spending.",
          "links": [
            {
              "href": "wiki:Fiscal crisis"
            }
          ]
        },
        "food shortage": {
          "text": "A condition in which available food is insufficient, inaccessible, or sharply more expensive for part of a population.",
          "links": [
            {
              "href": "wiki:Food security"
            }
          ]
        },
        "political exclusion": {
          "text": "The denial or severe restriction of participation, representation, rights, or public power to particular groups.",
          "links": [
            {
              "href": "wiki:Political participation"
            }
          ]
        },
        "imperial war": {
          "text": "War involving empires, colonies, or struggles for control across imperial boundaries.",
          "links": [
            {
              "href": "wiki:Imperialism"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Revolutionary situation"
          }
        ]
      }
    },
    {
      "id": "political-mobilization",
      "name": "Political mobilization",
      "color": "blue",
      "fact": "Ideas become revolutionary forces through communication, assembly, organization, and collective action rather than through dissatisfaction alone.",
      "terms": [
        "pamphlet networks",
        "popular assemblies",
        "slave uprising",
        "revolutionary party"
      ],
      "seeds": [
        "popular assemblies",
        "revolutionary party"
      ],
      "termInfo": {
        "pamphlet networks": {
          "text": "The production and circulation of short printed arguments through writers, printers, sellers, clubs, and readers.",
          "links": [
            {
              "href": "wiki:Pamphlet"
            }
          ]
        },
        "popular assemblies": {
          "text": "Gatherings in which citizens, workers, soldiers, or local communities debate, decide, petition, or organize collectively.",
          "links": [
            {
              "href": "wiki:Popular assembly"
            }
          ]
        },
        "slave uprising": {
          "text": "Collective armed or organized resistance by enslaved people against slavery and those enforcing it.",
          "links": [
            {
              "href": "wiki:Slave rebellion"
            }
          ]
        },
        "revolutionary party": {
          "text": "A political organization committed to taking or transforming state power through revolutionary change.",
          "links": [
            {
              "href": "wiki:Political party"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Collective action"
          }
        ]
      }
    },
    {
      "id": "social-and-institutional-transformation",
      "name": "Social and institutional transformation",
      "color": "amber",
      "fact": "Revolutionary programs become concrete when they change legal status, property, landholding, institutions, and control over economic resources.",
      "terms": [
        "abolition of privilege",
        "emancipation",
        "land redistribution",
        "nationalization"
      ],
      "seeds": [
        "emancipation",
        "nationalization"
      ],
      "termInfo": {
        "abolition of privilege": {
          "text": "The removal of inherited legal exemptions, status rights, or feudal obligations attached to estates or social orders.",
          "links": [
            {
              "href": "wiki:August Decrees"
            }
          ]
        },
        "emancipation": {
          "text": "The legal liberation of a person or group from slavery, serfdom, or another subordinated status.",
          "links": [
            {
              "href": "wiki:Emancipation"
            }
          ]
        },
        "land redistribution": {
          "text": "The transfer or reallocation of land to change patterns of ownership, tenancy, or access.",
          "links": [
            {
              "href": "wiki:Land reform"
            }
          ]
        },
        "nationalization": {
          "text": "The transfer of privately owned assets or industries into public or state ownership.",
          "links": [
            {
              "href": "wiki:Nationalization"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Social revolution"
          }
        ]
      }
    },
    {
      "id": "consolidation-and-aftermath",
      "name": "Consolidation and aftermath",
      "color": "magenta",
      "fact": "After an old regime breaks, constitutions, armed resistance, civil conflict, and new elites shape which revolutionary aims survive and how power is institutionalized.",
      "terms": [
        "constitution",
        "counterrevolution",
        "civil war",
        "new governing elite"
      ],
      "seeds": [
        "constitution",
        "civil war"
      ],
      "termInfo": {
        "constitution": {
          "text": "A fundamental framework defining political institutions, powers, procedures, and often rights.",
          "links": [
            {
              "href": "wiki:Constitution"
            }
          ]
        },
        "counterrevolution": {
          "text": "Organized action intended to reverse, defeat, or substantially limit a revolution.",
          "links": [
            {
              "href": "wiki:Counter-revolution"
            }
          ]
        },
        "civil war": {
          "text": "Sustained armed conflict among organized groups within a state or former state.",
          "links": [
            {
              "href": "wiki:Civil war"
            }
          ]
        },
        "new governing elite": {
          "text": "A newly ascendant group that occupies influential political, military, or administrative positions after a transfer of power.",
          "links": [
            {
              "href": "wiki:Political class"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:State-building"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "legitimacy-crisis",
      "term": "legitimacy crisis",
      "clusters": [
        0,
        1
      ],
      "fact": "A legitimacy crisis connects structural breakdown with mobilization when existing rulers and institutions lose enough acceptance that alternatives become thinkable and collective action expands.",
      "info": {
        "text": "A condition in which substantial groups no longer accept the rightfulness or authority of existing political institutions.",
        "links": [
          {
            "href": "wiki:Legitimacy (political)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "political exclusion",
        "popular assemblies"
      ]
    },
    {
      "id": "mass-politics",
      "term": "mass politics",
      "clusters": [
        1,
        2
      ],
      "fact": "Mass politics connects mobilization with transformation because assemblies, movements, parties, and armed groups press demands that revolutionary institutions attempt to enact.",
      "info": {
        "text": "Political participation and organization involving large populations beyond a narrow governing elite.",
        "links": [
          {
            "href": "wiki:Mass politics"
          }
        ]
      },
      "relationKind": "dynamic"
    },
    {
      "id": "revolutionary-state",
      "term": "revolutionary state",
      "clusters": [
        2,
        3
      ],
      "fact": "A revolutionary state connects institutional transformation with consolidation by turning new laws, property arrangements, and political claims into enforceable administration and authority.",
      "info": {
        "text": "A state whose institutions and legitimacy are reorganized through a revolution and tasked with defending or implementing its program.",
        "links": [
          {
            "href": "wiki:Revolution"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "constitution"
      ]
    }
  ],
  "lenses": [
    {
      "id": "french-revolution-profile",
      "prompt": "Which concepts describe the French Revolution's fiscal and subsistence crises, political mobilization, and early institutional transformation?",
      "explanation": "The French Revolution grew from a fiscal and political crisis intensified by food hardship, moved through representative and popular assemblies, abolished legal privileges, and repeatedly attempted to create constitutional government.",
      "targets": [
        "fiscal crisis",
        "food shortage",
        "political exclusion",
        "popular assemblies",
        "abolition of privilege",
        "constitution"
      ],
      "reasons": {
        "fiscal crisis": "The monarchy's debt and inability to reform taxation helped force the calling of the Estates-General.",
        "food shortage": "Poor harvests and high bread prices sharpened popular distress and political unrest.",
        "political exclusion": "Legal privilege and unequal representation limited political power across estates and social groups.",
        "popular assemblies": "The Estates-General, National Assembly, sections, clubs, and crowds became arenas of revolutionary mobilization.",
        "abolition of privilege": "The August Decrees attacked feudal dues and legal privileges of the old order.",
        "constitution": "Revolutionary governments repeatedly tried to establish new constitutional arrangements."
      }
    },
    {
      "id": "haitian-revolution-profile",
      "prompt": "Which concepts describe the Haitian Revolution's racial and colonial exclusion, international war, slave uprising, emancipation, and state formation?",
      "explanation": "The Haitian Revolution emerged from slavery and racial hierarchy in a colonial society, became entangled with wars among empires, achieved emancipation and independence, and produced new constitutional and governing orders.",
      "targets": [
        "political exclusion",
        "imperial war",
        "slave uprising",
        "emancipation",
        "constitution",
        "new governing elite"
      ],
      "reasons": {
        "political exclusion": "Enslaved people and free people of color faced radically unequal legal and political status in Saint-Domingue.",
        "imperial war": "French, Spanish, and British conflict shaped alliances and military struggle in the colony.",
        "slave uprising": "The mass uprising that began in 1791 transformed the political possibilities of the revolution.",
        "emancipation": "The destruction of slavery became a defining achievement of the revolution.",
        "constitution": "Leaders drafted constitutional frameworks while negotiating autonomy, authority, and relations with France.",
        "new governing elite": "Military and political leaders built new institutions and hierarchies during and after the struggle for independence."
      }
    },
    {
      "id": "russian-revolution-profile",
      "prompt": "Which concepts describe the Russian Revolution's wartime crisis, party-led seizure of power, economic transformation, civil war, and new ruling order?",
      "explanation": "World War I and acute shortages weakened the imperial state; the Bolshevik Party seized power, nationalized major assets, prevailed through civil war, and helped form a new political elite and state structure.",
      "targets": [
        "food shortage",
        "imperial war",
        "revolutionary party",
        "nationalization",
        "civil war",
        "new governing elite"
      ],
      "reasons": {
        "food shortage": "Urban scarcity and failures in wartime supply intensified unrest in 1917.",
        "imperial war": "The costs and defeats of World War I destabilized the empire and provisional government.",
        "revolutionary party": "The Bolsheviks organized around a party capable of contesting and seizing state power.",
        "nationalization": "The revolutionary government transferred major banks, industries, and other assets into state ownership.",
        "civil war": "Armed conflict between Red, White, nationalist, peasant, and foreign forces shaped the emerging regime.",
        "new governing elite": "Party and state institutions elevated a new group of political and administrative leaders."
      }
    },
    {
      "id": "shared-revolutionary-patterns",
      "prompt": "Which concepts appeared in more than one of the French, Haitian, and Russian revolutionary profiles?",
      "explanation": "The profiles overlap without becoming identical: material hardship, exclusion, international war, constitutional experimentation, and the formation of new elites recur in different combinations and with very different meanings.",
      "targets": [
        "food shortage",
        "political exclusion",
        "imperial war",
        "constitution",
        "new governing elite"
      ],
      "reasons": {
        "food shortage": "Food hardship appears in the French and Russian profiles.",
        "political exclusion": "Political exclusion appears in the French and Haitian profiles, though the legal and racial structures were profoundly different.",
        "imperial war": "International and imperial warfare appears in the Haitian and Russian profiles.",
        "constitution": "Constitution-making appears in the French and Haitian profiles.",
        "new governing elite": "New ruling groups appear in the Haitian and Russian profiles."
      }
    },
    {
      "id": "new-political-order",
      "prompt": "Which concepts directly dismantle an old legal-economic order or construct a new governing one?",
      "explanation": "Revolutions transform institutions through legal abolition, emancipation, redistribution, changes in ownership, constitutional design, and the creation of a state able to enforce the new order.",
      "targets": [
        "abolition of privilege",
        "emancipation",
        "land redistribution",
        "nationalization",
        "constitution",
        "revolutionary state"
      ],
      "reasons": {
        "abolition of privilege": "It removes inherited legal distinctions and obligations from the old regime.",
        "emancipation": "It ends a status of legal bondage or subordination.",
        "land redistribution": "It changes who controls a central productive resource.",
        "nationalization": "It transfers assets or industries into state ownership.",
        "constitution": "It defines institutions, powers, rights, and procedures for a new political order.",
        "revolutionary state": "It gives organized authority to the revolution's institutional program."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Compare revolutions as historical cases, recurring processes, and sources of later political institutions.",
      "links": [
        {
          "href": "wiki:Political revolution"
        }
      ]
    },
    "entries": [
      {
        "id": "revolutions-modern-world",
        "reason": "Reorganize the same broad subject by historical case and compare what becomes visible when cases, rather than processes, form the clusters.",
        "via": [
          "revolution",
          "mass politics"
        ]
      },
      {
        "id": "authoritarian-regimes",
        "reason": "Examine how some states emerging from crisis and mass mobilization later concentrated coercive and political power.",
        "via": [
          "revolutionary state",
          "new governing elite"
        ]
      },
      {
        "id": "democracy-history",
        "reason": "Trace how constitutions, assemblies, and political participation developed beyond revolutionary moments.",
        "via": [
          "constitution",
          "popular assemblies"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "How a revolution takes shape",
    "summary": "Distinguish the pressures, collective action, institutional changes, and struggles that reshape a political order.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A government can survive shortages or a crisis in its finances. A revolutionary situation emerges when pressures such as these weaken its ability to govern and enough people begin to treat a different order as possible. A **legitimacy crisis** occurs when existing institutions lose acceptance as rightful authorities. In France, royal debt and disputes over taxation helped bring the Estates-General together in 1789. What followed depended on how people organized and what they demanded.\n\n**Mobilization** turns grievances into collective pressure. Pamphlet networks let arguments travel. Assemblies and parties coordinate demands. In Saint-Domingue, organized action by enslaved people made emancipation a political force. Popular participation in public struggles over power is a form of **mass politics**. Participants may agree that an existing order should end while pursuing different visions for what comes next.\n\n**Transformation** occurs when these demands change legal status, ownership, or institutions. **Emancipation** ends an imposed condition of enslavement. Land redistribution changes who holds land, and **nationalization** transfers private assets to state ownership. The ability to carry out a decree depends on administration and authority. A **revolutionary state** has to collect resources, enforce decisions, and establish who can act in its name.\n\nAfter a regime breaks, constitutions may formalize new authority, while **counterrevolution**, civil war, or struggles among allies can change which reforms survive. These processes overlap. A crisis can deepen after mobilization begins, and a new government can face challenges to its legitimacy as it consolidates power. Compare revolutions by asking who organized, what actually changed, and which changes held."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
      },
      {
        "name": "Codex (GPT-6.2 Sol)",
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
      "puzzleId": "revolutions-as-a-process",
      "puzzleRevision": "fnv1a32:2bff83f1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:fiscal crisis": {
          "x": 897.05,
          "y": 404.22,
          "pinned": false
        },
        "term:food shortage": {
          "x": 897.05,
          "y": 274.32,
          "pinned": false
        },
        "term:political exclusion": {
          "x": 763.22,
          "y": 339.29,
          "pinned": false
        },
        "term:imperial war": {
          "x": 796.33,
          "y": 481.11,
          "pinned": false
        },
        "term:pamphlet networks": {
          "x": 388.67,
          "y": 84.5,
          "pinned": false
        },
        "term:popular assemblies": {
          "x": 490.23,
          "y": 205.87,
          "pinned": false
        },
        "term:slave uprising": {
          "x": 635.68,
          "y": 174.39,
          "pinned": false
        },
        "term:revolutionary party": {
          "x": 546.61,
          "y": 51.29,
          "pinned": false
        },
        "term:abolition of privilege": {
          "x": 197.99,
          "y": 454.06,
          "pinned": false
        },
        "term:emancipation": {
          "x": 256.08,
          "y": 310.26,
          "pinned": false
        },
        "term:land redistribution": {
          "x": 110.81,
          "y": 299.83,
          "pinned": false
        },
        "term:nationalization": {
          "x": 214,
          "y": 184.04,
          "pinned": false
        },
        "term:constitution": {
          "x": 521.42,
          "y": 429.06,
          "pinned": false
        },
        "term:counterrevolution": {
          "x": 572.65,
          "y": 558.64,
          "pinned": false
        },
        "term:civil war": {
          "x": 634.52,
          "y": 444.43,
          "pinned": false
        },
        "term:new governing elite": {
          "x": 414.25,
          "y": 527.68,
          "pinned": false
        },
        "term:legitimacy crisis": {
          "x": 603.46,
          "y": 316.43,
          "pinned": false
        },
        "term:mass politics": {
          "x": 345.3,
          "y": 220.24,
          "pinned": false
        },
        "term:revolutionary state": {
          "x": 392.44,
          "y": 361.4,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3134.82,
        "score": 3134.821897091446
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:30:54.813Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "revolutions-as-a-process",
      "puzzleRevision": "fnv1a32:2bff83f1",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 759.04,
          "y": 241.44,
          "pinned": false
        },
        "cluster:1": {
          "x": 759.04,
          "y": 554.56,
          "pinned": false
        },
        "cluster:2": {
          "x": 290.96,
          "y": 554.56,
          "pinned": false
        },
        "cluster:3": {
          "x": 290.96,
          "y": 241.44,
          "pinned": false
        }
      },
      "bridges": {
        "term:legitimacy crisis": {
          "x": 759.04,
          "y": 398,
          "pinned": false
        },
        "term:mass politics": {
          "x": 525,
          "y": 554.56,
          "pinned": false
        },
        "term:revolutionary state": {
          "x": 290.96,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "fiscal crisis",
          "food shortage",
          "political exclusion",
          "imperial war"
        ],
        "cluster:1": [
          "pamphlet networks",
          "popular assemblies",
          "slave uprising",
          "revolutionary party"
        ],
        "cluster:2": [
          "abolition of privilege",
          "emancipation",
          "land redistribution",
          "nationalization"
        ],
        "cluster:3": [
          "constitution",
          "counterrevolution",
          "civil war",
          "new governing elite"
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
        "totalLength": 354.5638159684044
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:30:57.441Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "revolutions-as-a-process",
      "puzzleRevision": "fnv1a32:2bff83f1",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:fiscal crisis": {
          "x": 727.01,
          "y": 479.83
        },
        "term:food shortage": {
          "x": 680.04,
          "y": 598
        },
        "term:political exclusion": {
          "x": 400.42,
          "y": 598
        },
        "term:imperial war": {
          "x": 549.69,
          "y": 598
        },
        "term:pamphlet networks": {
          "x": 101.32,
          "y": 459.13
        },
        "term:popular assemblies": {
          "x": 249.11,
          "y": 525.37
        },
        "term:slave uprising": {
          "x": 69.33,
          "y": 312.93
        },
        "term:revolutionary party": {
          "x": 79.85,
          "y": 157.13
        },
        "term:abolition of privilege": {
          "x": 262.28,
          "y": 22
        },
        "term:emancipation": {
          "x": 420.38,
          "y": 22
        },
        "term:land redistribution": {
          "x": 569.63,
          "y": 22
        },
        "term:nationalization": {
          "x": 727.83,
          "y": 22
        },
        "term:constitution": {
          "x": 630.48,
          "y": 304.36
        },
        "term:counterrevolution": {
          "x": 830.21,
          "y": 127.57
        },
        "term:civil war": {
          "x": 911.65,
          "y": 214.89
        },
        "term:new governing elite": {
          "x": 879.97,
          "y": 500.13
        },
        "term:legitimacy crisis": {
          "x": 384.14,
          "y": 437.08
        },
        "term:mass politics": {
          "x": 227.46,
          "y": 180.36
        },
        "term:revolutionary state": {
          "x": 668.49,
          "y": 160.92
        },
        "cluster:0": {
          "x": 561.95,
          "y": 448.62
        },
        "cluster:1": {
          "x": 231.92,
          "y": 342.88
        },
        "cluster:2": {
          "x": 440.3,
          "y": 215.66
        },
        "cluster:3": {
          "x": 802.99,
          "y": 318.89
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:30:59.525Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:30:52.271Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
