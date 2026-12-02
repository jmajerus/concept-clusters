// Generated from content/puzzles/higher-law.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "higher-law",
  "title": "Higher Law",
  "category": "peace-conflict-studies",
  "categories": [
    "peace-conflict-studies",
    "political-science",
    "philosophy"
  ],
  "subcategories": {
    "peace-conflict-studies": "nonviolence-civil-resistance",
    "philosophy": "political-philosophy"
  },
  "info": {
    "text": "Henry David Thoreau's 1849 argument for civil disobedience: that individual conscience, grounded in a transcendentalist faith in intuition and nature over tradition and law, outranks the state -- tested against his own night in jail for refusing to pay a tax that funded slavery and the Mexican War.",
    "links": [
      {
        "href": "wiki:Henry David Thoreau"
      }
    ],
    "citations": [
      {
        "title": "Resistance to Civil Government",
        "author": "Henry David Thoreau",
        "publisher": "In Aesthetic Papers, edited by Elizabeth P. Peabody",
        "year": "1849",
        "url": "https://en.wikisource.org/wiki/Aesthetic_Papers/Resistance_to_Civil_Government"
      },
      {
        "title": "Walden, or Life in the Woods",
        "author": "Henry David Thoreau",
        "publisher": "Ticknor and Fields",
        "year": "1854",
        "pages": "“Economy” and “Where I Lived, and What I Lived For”",
        "url": "https://www.gutenberg.org/ebooks/205"
      }
    ]
  },
  "clusters": [
    {
      "id": "civil-disobedience",
      "name": "Civil Disobedience",
      "color": "teal",
      "fact": "In 1846 Thoreau spent a single night in jail rather than pay a poll tax that helped fund slavery and the Mexican War, and turned the experience into an argument that unjust laws exist precisely to be broken: a citizen's task is to act as a counter-friction against an unjust machine rather than cooperate with it, since enough people simply withholding cooperation -- as with the tax -- would already amount to a genuinely peaceable revolution.",
      "terms": [
        "the poll tax",
        "peaceable revolution",
        "counter-friction",
        "unjust laws"
      ],
      "seeds": [
        "the poll tax",
        "peaceable revolution"
      ],
      "termInfo": {
        "unjust laws": {
          "links": [
            {
              "href": "wiki:Rule according to higher law"
            }
          ]
        }
      },
      "info": {
        "text": "Thoreau's 1849 argument, drafted after his own night in jail, that a citizen's conscience can and should override an unjust law, and that withheld cooperation -- not violence -- is the real engine of a peaceable revolution.",
        "links": [
          {
            "href": "wiki:Civil Disobedience (essay)"
          }
        ]
      }
    },
    {
      "id": "walden",
      "name": "Walden",
      "color": "olive",
      "fact": "Thoreau moved to a self-built cabin at Walden Pond in 1845 to test how little a person actually needs: the opening chapter, Economy, catalogues exactly what he spent to live there, arguing that reducing one's wants to the true necessaries of life -- a kind of voluntary poverty -- was the precondition for living deliberately rather than merely getting by.",
      "terms": [
        "voluntary poverty",
        "to live deliberately",
        "economy",
        "the necessaries of life"
      ],
      "seeds": [
        "voluntary poverty",
        "to live deliberately"
      ],
      "info": {
        "text": "Thoreau's two-year experiment in reducing his own material needs to a bare minimum, recorded as an argument that simplicity clears room for a genuinely examined life.",
        "links": [
          {
            "href": "wiki:Walden"
          }
        ]
      }
    },
    {
      "id": "the-ground-of-conscience",
      "name": "The Ground of Conscience",
      "color": "magenta",
      "fact": "Thoreau's civil disobedience rests on a transcendentalist premise, not just a personal preference: conscience carries real authority because each person has direct, intuitive access to moral truth, discovered less through scripture or tradition than through attentive contact with nature and confident self-reliance on one's own judgment.",
      "terms": [
        "conscience",
        "self-reliance",
        "intuition",
        "nature as teacher"
      ],
      "seeds": [
        "conscience",
        "self-reliance"
      ],
      "info": {
        "text": "The transcendentalist premise underneath Thoreau's politics: that each person has direct, intuitive access to moral truth, which is what gives individual conscience real authority in the first place.",
        "links": [
          {
            "href": "wiki:Transcendentalism"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-a-higher-law",
      "term": "a higher law",
      "clusters": [
        2,
        0
      ],
      "fact": "Civil disobedience only makes sense if conscience actually outranks the law, and that ranking is exactly what transcendentalism supplies: because moral truth is directly, intuitively knowable to each person, conscience becomes a higher law an unjust civil one cannot override, licensing exactly the kind of unilateral, single-person defiance Thoreau practiced over the poll tax.",
      "relationKind": "dynamic",
      "idealTerms": [
        "conscience",
        "unjust laws"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 0
      }
    },
    {
      "id": "bridge-attention",
      "term": "attention",
      "clusters": [
        1,
        2
      ],
      "fact": "Living deliberately at Walden was not only about spending less: reducing his wants to bare necessities was Thoreau's way of clearing enough attention to actually notice what nature and his own intuition had to teach him -- the same transcendentalist premise that grounds his political conscience.",
      "relationKind": "foundation"
    },
    {
      "id": "bridge-little-to-lose",
      "term": "little to lose",
      "clusters": [
        1,
        0
      ],
      "fact": "Voluntary poverty was not separate from his politics, it enabled them: having reduced his needs to almost nothing, Thoreau had correspondingly little the state could threaten to take away, which is part of what made a single night in jail a bearable, even clarifying, price for defying the poll tax.",
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    }
  ],
  "lenses": [
    {
      "id": "acts-of-subtraction",
      "prompt": "Which of these are acts of withdrawal or refusal, rather than something built or added?",
      "explanation": "Voluntary poverty, counter-friction, and refusing the poll tax are all acts of subtraction rather than addition: Thoreau's method, in both his economy and his politics, was to withdraw his own participation -- from unnecessary want, and from an unjust government's machinery -- rather than to build some alternative structure to replace either one.",
      "targets": [
        "voluntary poverty",
        "counter-friction",
        "the poll tax"
      ],
      "reasons": {
        "counter-friction": "An act of withholding cooperation rather than building an alternative to the machine it slows.",
        "the poll tax": "The specific object of his refusal: not building a protest movement, simply declining to pay.",
        "voluntary poverty": "Reducing material wants is itself a subtraction, not an addition -- less needed, less to defend."
      }
    },
    {
      "id": "the-source-not-the-act",
      "prompt": "Which of these explain why conscience carries authority in the first place, rather than describing what conscience leads someone to actually do?",
      "explanation": "Intuition, nature as teacher, and attention are all about the source of moral knowledge, not what someone does once they have it: intuition is the transcendentalist faculty said to perceive truth directly, nature is where that perception gets exercised and confirmed, and attention is the deliberate clearing-away Thoreau practiced at Walden specifically to make that perception possible in the first place.",
      "targets": [
        "intuition",
        "nature as teacher",
        "attention"
      ],
      "reasons": {
        "attention": "The deliberate clearing-away of distraction that makes genuine perception possible in the first place.",
        "intuition": "The transcendentalist faculty said to perceive moral truth directly, without tradition or authority to mediate it.",
        "nature as teacher": "Where that intuitive perception gets exercised and, Thoreau believed, confirmed."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "What obedience lends to an unjust law",
    "summary": "Thoreau’s night in jail and his experiment at Walden illuminate the difference between holding a conviction and giving it force in daily life.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A person can judge a law unjust and still help keep it in force. That is the problem Henry David Thoreau takes up in the essay published in 1849 as *Resistance to Civil Government*. He asks what one person owes when the law enlists that person in an injustice their own judgment can recognize.\n\n## What the poll tax meant\n\nIn 1846, while living at Walden Pond, Thoreau spent a night in the Concord jail over his refusal to pay a **poll tax**. In the essay he places the refusal against slavery and the war with Mexico. He explains that he had no quarrel with a particular item on the tax bill and that he did pay the highway tax. What he was withdrawing was allegiance. The distinction matters because he is asking what he helps authorize by cooperating, even where he cannot follow the path of each dollar.\n\nThoreau imagines the state as a machine. Some injustices call for judgment about how to change it. When it requires you to become an agent of injustice toward someone else, he argues that you owe a more immediate refusal. **Counter-friction** is the resistance a person can offer by withholding their own cooperation. A **peaceable revolution** would require many people to do that, including officials willing to give up their own part in carrying out the policy. The essay moves from one person’s decision to a question about what a government can do when people cease to lend it their ordinary help.\n\n## What it takes to live deliberately\n\nAt Walden, Thoreau keeps an account of what his cabin and daily life cost. **Economy** asks how much of a life must be traded for what a person has come to regard as necessary. His experiment in **voluntary poverty** gives him more room to observe, judge, and decide which obligations to accept. Attention to nature is part of that practice. It makes **self-reliance** a discipline of seeing and testing what matters, even when habit or neighbors say the matter has already been settled.\n\nThis is where the experiment in living and the argument for refusing meet. Calling **conscience** a **higher law** is a claim about which judgment should govern an action when public authority and moral responsibility conflict. Thoreau even warns that refusal can harden into obstinacy. Acting on conscience requires attending to the particular thing one is being asked to do, the people it will affect, and the cost one is prepared to bear for refusing."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude"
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
      "puzzleId": "higher-law",
      "puzzleRevision": "fnv1a32:1be85253",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:the poll tax": {
          "x": 212.54,
          "y": 163.49,
          "pinned": false
        },
        "term:peaceable revolution": {
          "x": 113.63,
          "y": 52.32,
          "pinned": false
        },
        "term:counter-friction": {
          "x": 72.4,
          "y": 208.36,
          "pinned": false
        },
        "term:unjust laws": {
          "x": 182.6,
          "y": 282.87,
          "pinned": false
        },
        "term:voluntary poverty": {
          "x": 366.47,
          "y": 145.23,
          "pinned": false
        },
        "term:to live deliberately": {
          "x": 498.87,
          "y": 242.92,
          "pinned": false
        },
        "term:economy": {
          "x": 381.15,
          "y": 23,
          "pinned": false
        },
        "term:the necessaries of life": {
          "x": 518.48,
          "y": 60.53,
          "pinned": false
        },
        "term:conscience": {
          "x": 273.79,
          "y": 355.78,
          "pinned": false
        },
        "term:self-reliance": {
          "x": 184.93,
          "y": 437,
          "pinned": false
        },
        "term:intuition": {
          "x": 375.23,
          "y": 307.2,
          "pinned": false
        },
        "term:nature as teacher": {
          "x": 379.13,
          "y": 437,
          "pinned": false
        },
        "term:a higher law": {
          "x": 87.19,
          "y": 356.36,
          "pinned": false
        },
        "term:attention": {
          "x": 288.25,
          "y": 248.92,
          "pinned": false
        },
        "term:little to lose": {
          "x": 268.05,
          "y": 37.86,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2508.04,
        "score": 2508.041778490374
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:21:40.732Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "higher-law",
      "puzzleRevision": "fnv1a32:1be85253",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 687.6,
          "y": 377.75,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 198.51,
          "pinned": false
        },
        "cluster:2": {
          "x": 272.4,
          "y": 377.75,
          "pinned": false
        }
      },
      "bridges": {
        "term:a higher law": {
          "x": 480,
          "y": 377.75,
          "pinned": false
        },
        "term:attention": {
          "x": 302.66,
          "y": 214.59,
          "pinned": false
        },
        "term:little to lose": {
          "x": 679.97,
          "y": 191.96,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "the poll tax",
          "peaceable revolution",
          "counter-friction",
          "unjust laws"
        ],
        "cluster:1": [
          "voluntary poverty",
          "to live deliberately",
          "economy",
          "the necessaries of life"
        ],
        "cluster:2": [
          "conscience",
          "self-reliance",
          "intuition",
          "nature as teacher"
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
        "totalLength": 413.93900606697395
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:21:43.797Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "higher-law",
      "puzzleRevision": "fnv1a32:1be85253",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:the poll tax": {
          "x": 298.97,
          "y": 559.45
        },
        "term:peaceable revolution": {
          "x": 153.8,
          "y": 511.74
        },
        "term:counter-friction": {
          "x": 142.37,
          "y": 346.72
        },
        "term:unjust laws": {
          "x": 417.68,
          "y": 471.13
        },
        "term:voluntary poverty": {
          "x": 220.45,
          "y": 211.73
        },
        "term:to live deliberately": {
          "x": 143.72,
          "y": 61.67
        },
        "term:economy": {
          "x": 274.66,
          "y": 22
        },
        "term:the necessaries of life": {
          "x": 421.14,
          "y": 24.24
        },
        "term:conscience": {
          "x": 534.12,
          "y": 490.74
        },
        "term:self-reliance": {
          "x": 827.22,
          "y": 365.98
        },
        "term:intuition": {
          "x": 790.85,
          "y": 481.7
        },
        "term:nature as teacher": {
          "x": 693.16,
          "y": 573.32
        },
        "term:a higher law": {
          "x": 496.99,
          "y": 375.19
        },
        "term:attention": {
          "x": 502.11,
          "y": 257.15
        },
        "term:little to lose": {
          "x": 358.2,
          "y": 270.21
        },
        "cluster:0": {
          "x": 289.67,
          "y": 406.77
        },
        "cluster:1": {
          "x": 342.92,
          "y": 156.23
        },
        "cluster:2": {
          "x": 661.19,
          "y": 395.01
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:21:47.453Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:21:38.081Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
