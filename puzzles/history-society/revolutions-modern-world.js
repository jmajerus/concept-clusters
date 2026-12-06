// Generated from content/puzzles/revolutions-modern-world.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "revolutions-modern-world",
  "title": "Revolutions of the modern world",
  "category": "history-society",
  "info": {
    "citations": [
      {
        "title": "Making Sense of World History",
        "author": "Szostak, Rick",
        "publisher": "Routledge",
        "year": "2021",
        "pages": "1190–1192"
      },
      {
        "title": "Revolutions: America, France, and Haiti",
        "author": "OpenStax",
        "publisher": "OpenStax",
        "year": "2022",
        "url": "https://openstax.org/books/world-history-volume-2/pages/7-3-revolutions-america-france-and-haiti"
      },
      {
        "title": "Internal Workings of the Soviet Union",
        "author": "Library of Congress",
        "publisher": "Revelations from the Russian Archives",
        "url": "https://www.loc.gov/exhibits/archives/intn.html"
      },
      {
        "title": "Conseil exécutif provisoire",
        "author": "Archives nationales",
        "url": "https://rdf.archives-nationales.culture.gouv.fr/garance/entities/agent/051693/?lang=en"
      }
    ]
  },
  "clusters": [
    {
      "id": "american-revolution",
      "name": "American Revolution",
      "color": "teal",
      "fact": "The American Revolution overthrew British colonial rule in the name of natural rights and self-governance, founding a republic.",
      "terms": [
        "independence",
        "natural rights",
        "republic",
        "taxation"
      ],
      "seeds": [
        "independence",
        "natural rights"
      ],
      "termInfo": {
        "independence": {
          "links": [
            {
              "href": "wiki:Independence"
            }
          ]
        },
        "natural rights": {
          "links": [
            {
              "href": "wiki:Natural rights and legal rights"
            }
          ]
        },
        "republic": {
          "links": [
            {
              "href": "wiki:Republic"
            }
          ]
        },
        "taxation": {
          "links": [
            {
              "href": "wiki:Tax"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:American Revolution"
          }
        ]
      }
    },
    {
      "id": "french-revolution",
      "name": "French Revolution",
      "color": "blue",
      "fact": "The French Revolution abolished the monarchy and created a republic. War and internal conflict led revolutionary authorities to exercise extraordinary powers during the Reign of Terror.",
      "terms": [
        "Estates-General",
        "guillotine",
        "Reign of Terror",
        "Declaration of the Rights of Man"
      ],
      "seeds": [
        "Estates-General",
        "guillotine"
      ],
      "termInfo": {
        "Estates-General": {
          "text": "France's traditional assembly of the three social estates (clergy, nobility, commoners) — its convening in 1789 triggered the Revolution.",
          "links": [
            {
              "href": "wiki:Estates General of 1789"
            }
          ]
        },
        "guillotine": {
          "links": [
            {
              "href": "wiki:Guillotine"
            }
          ]
        },
        "Reign of Terror": {
          "links": [
            {
              "href": "wiki:Reign of Terror"
            }
          ]
        },
        "Declaration of the Rights of Man": {
          "links": [
            {
              "href": "wiki:Declaration of the Rights of Man and of the Citizen"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:French Revolution"
          }
        ]
      }
    },
    {
      "id": "haitian-revolution",
      "name": "Haitian Revolution",
      "color": "amber",
      "fact": "The Haitian Revolution was the only successful slave revolt to found a nation, ending slavery in Saint-Domingue and establishing Haiti.",
      "terms": [
        "enslaved rebellion",
        "Toussaint Louverture",
        "Haitian independence",
        "Saint-Domingue"
      ],
      "seeds": [
        "enslaved rebellion",
        "Toussaint Louverture"
      ],
      "termInfo": {
        "enslaved rebellion": {
          "text": "An uprising by enslaved people against those who enslaved them — the Haitian Revolution is history's only one to succeed in founding a nation.",
          "links": [
            {
              "href": "wiki:Slave rebellion"
            }
          ]
        },
        "Toussaint Louverture": {
          "links": [
            {
              "href": "wiki:Toussaint Louverture"
            }
          ]
        },
        "Haitian independence": {
          "text": "Declared in 1804, ending French colonial rule and slavery in Saint-Domingue and founding Haiti.",
          "links": [
            {
              "href": "wiki:Haitian Declaration of Independence"
            }
          ]
        },
        "Saint-Domingue": {
          "links": [
            {
              "href": "wiki:Saint-Domingue"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Haitian Revolution"
          }
        ]
      }
    },
    {
      "id": "russian-revolution",
      "name": "Russian Revolution",
      "color": "magenta",
      "fact": "Revolution ended tsarist rule in 1917. The Bolsheviks overthrew the Provisional Government later that year and consolidated their power through civil war before the Soviet Union was established in 1922.",
      "terms": [
        "Bolsheviks",
        "Tsar",
        "Lenin",
        "October Revolution"
      ],
      "seeds": [
        "Bolsheviks",
        "Tsar"
      ],
      "termInfo": {
        "Bolsheviks": {
          "links": [
            {
              "href": "wiki:Bolsheviks"
            }
          ]
        },
        "Tsar": {
          "links": [
            {
              "href": "wiki:Tsar"
            }
          ]
        },
        "Lenin": {
          "links": [
            {
              "href": "wiki:Vladimir Lenin"
            }
          ]
        },
        "October Revolution": {
          "links": [
            {
              "href": "wiki:October Revolution"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Russian Revolution"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "enlightenment-ideals",
      "term": "Enlightenment ideals",
      "clusters": [
        0,
        1
      ],
      "fact": "Enlightenment ideals bridge the two: both revolutions drew on the same philosophy of natural rights and popular sovereignty, even as they produced very different outcomes.",
      "info": {
        "text": "The 18th-century intellectual movement that championed reason, natural rights, and popular sovereignty over inherited authority.",
        "links": [
          {
            "href": "wiki:Age of Enlightenment"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "natural rights",
        "Declaration of the Rights of Man"
      ]
    },
    {
      "id": "abolition-of-slavery",
      "term": "abolition of slavery",
      "clusters": [
        1,
        2
      ],
      "fact": "The uprising in Saint-Domingue put emancipation on the revolutionary agenda. Local commissioners proclaimed emancipation in 1793, and France’s National Convention abolished slavery in the colonies in 1794.",
      "info": {
        "links": [
          {
            "href": "wiki:Abolitionism"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Declaration of the Rights of Man",
        "enslaved rebellion"
      ]
    },
    {
      "id": "provisional-government",
      "term": "provisional government",
      "clusters": [
        1,
        3
      ],
      "fact": "France’s provisional executive council took over executive duties after Louis XVI was suspended in 1792. Russia’s Provisional Government took power after tsarist rule ended in 1917 and was later overthrown by the Bolsheviks.",
      "info": {
        "links": [
          {
            "href": "wiki:Provisional government"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        null,
        "Bolsheviks"
      ]
    }
  ],
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Four revolutions and the problem of political authority",
    "summary": "Compare what changed in America, France, Haiti, and Russia, and whose freedom was at stake.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Each of these revolutions challenged a political order and created new institutions. They began under different conditions and gave different answers to the question of who could exercise power.\n\nIn the **American Revolution**, disputes over taxation and political representation helped turn resistance within the British Empire into a claim for **independence**. The 1776 Declaration invoked **natural rights** and government by consent. Independence cleared the way for a republic, with public offices in place of hereditary monarchy. Slavery and other exclusions persisted within the new order.\n\nIn **France**, a fiscal crisis brought the **Estates-General**, a body representing the clergy, nobility, and Third Estate, together in 1789. The Declaration of the Rights of Man and of the Citizen asserted liberty and equality before the law. After the king’s suspension in 1792, a provisional executive council took over executive duties. Later that year the National Convention abolished the monarchy and established a republic. During the **Reign of Terror**, revolutionary authorities used extraordinary powers amid war and internal conflict.\n\nIn **Saint-Domingue**, enslaved people rose up in 1791. Their struggle pushed the question of liberty beyond the declarations made in Paris. France’s National Convention abolished slavery in the colonies in 1794. Toussaint Louverture became a leading figure, and after France sent forces to reassert control, others carried the struggle to Haitian independence in 1804.\n\nIn **Russia**, revolution ended tsarist rule in 1917. The **Provisional Government** governed amid continuing war and challenges from councils of workers and soldiers. Lenin’s **Bolsheviks** overthrew it in the October Revolution. Civil war followed, and the Soviet Union was established in 1922.\n\nTo compare the outcomes, distinguish a declaration of rights, a transfer of governing power, and a change in people’s legal status. Each answers a different question about what the revolution accomplished."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Sonnet 5)"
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
      "puzzleId": "revolutions-modern-world",
      "puzzleRevision": "fnv1a32:303108ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:independence": {
          "x": 345.53,
          "y": 171.9,
          "pinned": false
        },
        "term:natural rights": {
          "x": 277.55,
          "y": 61.21,
          "pinned": false
        },
        "term:republic": {
          "x": 394.33,
          "y": 72.19,
          "pinned": false
        },
        "term:taxation": {
          "x": 454.38,
          "y": 150.14,
          "pinned": false
        },
        "term:Estates-General": {
          "x": 199.1,
          "y": 582.49,
          "pinned": false
        },
        "term:guillotine": {
          "x": 73.2,
          "y": 597,
          "pinned": false
        },
        "term:Reign of Terror": {
          "x": 79.32,
          "y": 470.46,
          "pinned": false
        },
        "term:Declaration of the Rights of Man": {
          "x": 260.84,
          "y": 396.43,
          "pinned": false
        },
        "term:enslaved rebellion": {
          "x": 605.39,
          "y": 320.74,
          "pinned": false
        },
        "term:Toussaint Louverture": {
          "x": 754.11,
          "y": 398.23,
          "pinned": false
        },
        "term:Haitian independence": {
          "x": 607.98,
          "y": 153.07,
          "pinned": false
        },
        "term:Saint-Domingue": {
          "x": 733.23,
          "y": 244.54,
          "pinned": false
        },
        "term:Bolsheviks": {
          "x": 450.25,
          "y": 467.92,
          "pinned": false
        },
        "term:Tsar": {
          "x": 488.07,
          "y": 551.91,
          "pinned": false
        },
        "term:Lenin": {
          "x": 508.98,
          "y": 392.94,
          "pinned": false
        },
        "term:October Revolution": {
          "x": 585.22,
          "y": 486.18,
          "pinned": false
        },
        "term:Enlightenment ideals": {
          "x": 197.8,
          "y": 194.23,
          "pinned": false
        },
        "term:abolition of slavery": {
          "x": 441.4,
          "y": 285.71,
          "pinned": false
        },
        "term:provisional government": {
          "x": 363.53,
          "y": 588.84,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3222.64,
        "score": 3222.6407257809506
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:26:08.000Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "revolutions-modern-world",
      "puzzleRevision": "fnv1a32:303108ad",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 816.72,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 525,
          "y": 577.25,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 218.75,
          "pinned": false
        },
        "cluster:3": {
          "x": 233.28,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:Enlightenment ideals": {
          "x": 796.51,
          "y": 539.67,
          "pinned": false
        },
        "term:abolition of slavery": {
          "x": 505.2,
          "y": 378.2,
          "pinned": false
        },
        "term:provisional government": {
          "x": 253.49,
          "y": 539.67,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "independence",
          "natural rights",
          "republic",
          "taxation"
        ],
        "cluster:1": [
          "Estates-General",
          "guillotine",
          "Reign of Terror",
          "Declaration of the Rights of Man"
        ],
        "cluster:2": [
          "enslaved rebellion",
          "Toussaint Louverture",
          "Haitian independence",
          "Saint-Domingue"
        ],
        "cluster:3": [
          "Bolsheviks",
          "Tsar",
          "Lenin",
          "October Revolution"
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
        "totalLength": 355.7551681585994
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:26:10.878Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "revolutions-modern-world",
      "puzzleRevision": "fnv1a32:303108ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:independence": {
          "x": 316.72,
          "y": 22
        },
        "term:natural rights": {
          "x": 352.39,
          "y": 118.73
        },
        "term:republic": {
          "x": 236.88,
          "y": 87.57
        },
        "term:taxation": {
          "x": 593.02,
          "y": 22
        },
        "term:Estates-General": {
          "x": 552.18,
          "y": 359.01
        },
        "term:guillotine": {
          "x": 624.24,
          "y": 419.79
        },
        "term:Reign of Terror": {
          "x": 568.14,
          "y": 213.2
        },
        "term:Declaration of the Rights of Man": {
          "x": 839.2,
          "y": 222.87
        },
        "term:enslaved rebellion": {
          "x": 311.47,
          "y": 385.29
        },
        "term:Toussaint Louverture": {
          "x": 529.94,
          "y": 598
        },
        "term:Haitian independence": {
          "x": 345.99,
          "y": 598
        },
        "term:Saint-Domingue": {
          "x": 693.48,
          "y": 598
        },
        "term:Bolsheviks": {
          "x": 288.97,
          "y": 173.8
        },
        "term:Tsar": {
          "x": 205.45,
          "y": 346.08
        },
        "term:Lenin": {
          "x": 287.74,
          "y": 341.28
        },
        "term:October Revolution": {
          "x": 76.7,
          "y": 216.89
        },
        "term:Enlightenment ideals": {
          "x": 642.91,
          "y": 65.5
        },
        "term:abolition of slavery": {
          "x": 657.58,
          "y": 469.92
        },
        "term:provisional government": {
          "x": 413.4,
          "y": 274.4
        },
        "cluster:0": {
          "x": 471.78,
          "y": 22
        },
        "cluster:1": {
          "x": 692.77,
          "y": 301.11
        },
        "cluster:2": {
          "x": 432.5,
          "y": 455.65
        },
        "cluster:3": {
          "x": 239.81,
          "y": 223.63
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:26:13.386Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:26:05.270Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
