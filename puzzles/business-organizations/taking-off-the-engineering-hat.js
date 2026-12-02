// Generated from content/puzzles/taking-off-the-engineering-hat.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "taking-off-the-engineering-hat",
  "title": "Taking Off the Engineering Hat",
  "category": "business-organizations",
  "categories": [
    "business-organizations",
    "psychology"
  ],
  "subcategories": {
    "psychology": "psychoanalysis"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Howard Schwartz's account of organizational narcissism: how identifying with a fantasy of institutional perfection can require an organization to suppress the very evidence that would tell it the fantasy is false.",
    "links": [
      {
        "href": "http://www.sba.oakland.edu/faculty/schwartz/Challenger.htm"
      }
    ],
    "citations": [
      {
        "title": "On the Psychodynamics of Organizational Disaster: The Case of the Space Shuttle Challenger",
        "author": "Howard S. Schwartz",
        "publisher": "Columbia Journal of World Business, 22(1)",
        "year": "1987",
        "pages": "59-67",
        "url": "https://www.researchgate.net/publication/40955166_On_the_psychodynamics_of_organizational_disaster_The_case_of_the_space_shuttle_Challenger"
      },
      {
        "title": "Narcissistic Process and Corporate Decay: The Theory of the Organizational Ideal",
        "author": "Howard S. Schwartz",
        "publisher": "New York University Press",
        "year": "1990",
        "pages": "Chs. 2 and 4–6",
        "url": "https://www.jstor.org/stable/j.ctt9qfxqm"
      },
      {
        "title": "On the Psychodynamics of Organizational Totalitarianism",
        "author": "Howard S. Schwartz",
        "publisher": "Journal of Management, 13(1)",
        "year": "1987",
        "pages": "41-54",
        "url": "https://journals.sagepub.com/doi/10.1177/014920638701300104"
      },
      {
        "title": "Report of the Presidential Commission on the Space Shuttle Challenger Accident",
        "author": "Presidential Commission on the Space Shuttle Challenger Accident",
        "publisher": "U.S. Government Printing Office",
        "year": "1986",
        "pages": "Vol. 1, ch. 5, especially pp. 91–94",
        "url": "https://www.nasa.gov/history/rogersrep/v1ch5.htm"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-organization-ideal",
      "name": "The Organization Ideal",
      "color": "teal",
      "fact": "Schwartz's organization ideal is a collective substitute for Freud's ego ideal -- the internal standard everyone measures short of and feels shame about. Identifying with an organization imagined as perfect offers a shortcut back to the earliest fantasy of all, what Schwartz calls the return to narcissism: being the effortless center of a loving world. Since no real organization is actually perfect, the fantasy survives by treating advancement as attainment -- believing that whoever sits higher in the hierarchy is, by definition, closer to the ideal.",
      "terms": [
        "organization ideal",
        "ego ideal",
        "return to narcissism",
        "advancement as attainment"
      ],
      "seeds": [
        "organization ideal",
        "ego ideal"
      ],
      "termInfo": {
        "advancement as attainment": "The belief, required to keep the organization ideal alive despite the organization's real imperfections, that people further up the hierarchy have gotten measurably closer to the ideal than the people below them.",
        "ego ideal": "Freud's term for the internalized image of who one ought to be -- a standard the self measures against and typically falls short of, generating shame. Schwartz's organization ideal offers a way to borrow this function from a collective fantasy instead of bearing it individually.",
        "return to narcissism": "Schwartz's name, after Freud, for the earliest and most primitive fantasy available to the psyche: being at the center of a loving world with no need or lack unmet. Impossible to actually achieve as an adult, but available as fantasy through identification with something imagined as perfect."
      },
      "info": "Schwartz's claim that organizations offer members a collective fantasy of perfection to identify with, in place of the individual ego ideal they can never fully live up to on their own."
    },
    {
      "id": "cluster-organizational-totalitarianism",
      "name": "Organizational Totalitarianism",
      "color": "amber",
      "fact": "When the organization ideal is threatened, Schwartz argued, organizations can respond with organizational totalitarianism: repressing dissent and punishing anyone who names the gap between the fantasy and the facts. The people doing the actual physical work usually keep some real contact with it; the further a role sits from that contact -- and the more invested it is in the ideal -- the more prone it is to loss of reality testing, dismissing or withholding whatever information doesn't fit.",
      "terms": [
        "organizational totalitarianism",
        "loss of reality testing",
        "repressed dissent",
        "distance from reality"
      ],
      "seeds": [
        "organizational totalitarianism",
        "repressed dissent"
      ],
      "termInfo": {
        "distance from reality": "How structurally and physically removed a role is from the actual work being done -- which Schwartz found correlated with how much reality-testing capacity that role retained. Engineers close to the hardware kept more of it than executives further from it.",
        "loss of reality testing": "The abandonment of ordinary reality-checking -- comparing belief against evidence -- in favor of maintaining the organization ideal, which Schwartz found concentrated most heavily among those furthest from the work itself and most invested in its perfection.",
        "repressed dissent": "Disagreement or bad news treated as a threat to be silenced rather than information to be evaluated, since acknowledging it would mean acknowledging the organization ideal is false."
      },
      "info": {
        "text": "Schwartz's account of what an organization does to defend the organization ideal once it's been threatened by disconfirming evidence or dissent.",
        "links": [
          {
            "href": "http://www.sba.oakland.edu/faculty/schwartz/Challenger.htm"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "bridge-role",
      "term": "role",
      "clusters": [
        0,
        1
      ],
      "fact": "Schwartz's clearest illustration is the night before the Challenger launch, when Morton-Thiokol's vice president of engineering was asked, in effect, to \"take off his engineering hat and put on his management hat.\" The engineering role stayed in contact with the O-ring data; the management role was committed to protecting NASA's self-image as reliable and operational. He switched, reversed the engineers' unanimous no-launch recommendation, and the organization ideal survived one more day at the cost of seven astronauts.",
      "info": {
        "text": "The same person can occupy either role -- one still testing belief against evidence, one committed to protecting the ideal -- and which role is active determines which cluster's logic governs the decision."
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "advancement as attainment",
        "distance from reality"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 1
      }
    }
  ],
  "lenses": [
    {
      "id": "not-finding-out",
      "prompt": "Which concepts describe something that becomes harder to challenge specifically because challenging it would mean admitting the ideal is false?",
      "explanation": "All three protect the same thing from being tested. Dissent gets repressed because it might prove the ideal false; reality testing gets lost because updating on evidence would mean the same thing; and advancement gets treated as attainment so that someone, somewhere in the hierarchy, can keep embodying the ideal for everyone else's faith in it to rest on. Each is a different move in service of not finding out.",
      "targets": [
        "repressed dissent",
        "loss of reality testing",
        "advancement as attainment"
      ],
      "reasons": {
        "advancement as attainment": "Required so that someone, somewhere in the hierarchy, can keep embodying the ideal for everyone else.",
        "loss of reality testing": "Abandoned specifically where confirming it would mean disconfirming the ideal.",
        "repressed dissent": "Silenced specifically because it might disconfirm the ideal."
      }
    },
    {
      "id": "further-up-further-from",
      "prompt": "Which concepts describe something that gets stronger, not weaker, the higher up the hierarchy you go?",
      "explanation": "Schwartz's account inverts the usual assumption that authority tracks competence or being well-informed. The higher a role sits, the more it's expected to embody the organization ideal, the more invested it becomes in protecting that fantasy against disconfirming evidence, and the more power it has to enforce that protection on everyone below it. Reality-testing capacity and positional power move in opposite directions.",
      "targets": [
        "advancement as attainment",
        "loss of reality testing",
        "organizational totalitarianism"
      ],
      "reasons": {
        "advancement as attainment": "The premise the other two build on: higher position is treated as closer to the ideal.",
        "loss of reality testing": "Concentrated most heavily in roles most invested in, and most rewarded for, protecting the ideal.",
        "organizational totalitarianism": "Requires the power that comes with higher position to actually enforce."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Another route to the same puzzle: how organizations manage not to know what they already know."
    },
    "entries": [
      {
        "id": "moral-disengagement-and-moral-inversion",
        "reason": "Compare Schwartz's psychoanalytic account of NASA's self-deception with Bandura's account of how harm gets reframed and responsibility displaced -- two very different explanations for how organizations manage to look away from what they already know.",
        "via": [
          "reality denial",
          "suppressed dissent"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "When bad news threatens belonging",
    "summary": "How Howard S. Schwartz explains an organization’s investment in its own perfection, and what that interpretation adds to the record of the Challenger launch decision.",
    "estimatedMinutes": 3,
    "content": {
      "mediaType": "text/markdown",
      "text": "A safety standard can give an engineer grounds to interrupt a launch. A belief that the organization already embodies the standard can make the same interruption feel like disloyalty. Howard S. Schwartz’s account of the **organization ideal** asks how a standard that should expose failings can end up protecting an organization from seeing them.\n\n## The promise of the organization ideal\n\nSchwartz starts from Freud’s **ego ideal**, the standard against which a person judges who they are and how they fall short. An organization can offer a collective answer to that private shortfall. If the institution is imagined as perfect, belonging to it can feel like a way to share in its perfection. Schwartz calls the wish behind that promise a **return to narcissism**, a wish to occupy a secure and cherished place in a world arranged around oneself.\n\nAn actual organization will disappoint that wish. Schwartz describes one way to keep it alive as **advancement as attainment**. Rank comes to indicate closeness to the ideal. The idea of perfection can then be encountered in a superior’s judgment, and disagreeing with the judgment can feel like forfeiting one’s own standing in the institution. Schwartz uses **organizational totalitarianism** for the pattern in which leaders’ understanding of the institution is imposed as the standard by which members must understand themselves and their work.\n\n## What changed in the launch discussion\n\nOn the evening of January 27, 1986, Morton Thiokol initially recommended delaying *Challenger*’s launch. Its engineers were concerned about how seals in the solid rocket boosters would perform in the forecast cold. During a private management discussion, senior executive Jerry Mason asked Bob Lund, the vice president for engineering, to assess the decision from his role as a manager. Thiokol’s management reversed the recommendation while engineers remained opposed. The Rogers Commission found that key NASA decision-makers had been unaware of the initial recommendation and the continuing objections. The shuttle broke apart after launch the next morning, and all seven crew members died.\n\nThe Commission traced the decision through testimony and records. Schwartz uses that record to ask what a change of **role** could do to the force of the evidence. The engineering question concerned what the hardware could be expected to do under those conditions. In his interpretation, the organization’s commitment to appearing reliable made it harder for managers to recognize evidence of their own fallibility. **Reality testing** breaks down when evidence can be gathered and voiced yet still fail to change the decision. Distance from the work increases that possibility when people with authority hear only what has survived the passage upward.\n\nAn organization’s ideals can guide scrutiny if they give people standing to raise unwelcome facts. In Schwartz’s account, the organization ideal demands that the facts confirm what authority already represents. The revealing question is what happens to a warning after someone has spoken it."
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
      "puzzleId": "taking-off-the-engineering-hat",
      "puzzleRevision": "fnv1a32:caa4aefc",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:organization ideal": {
          "x": 78.7,
          "y": 153.03,
          "pinned": false
        },
        "term:ego ideal": {
          "x": 50.92,
          "y": 23,
          "pinned": false
        },
        "term:return to narcissism": {
          "x": 191.34,
          "y": 28.88,
          "pinned": false
        },
        "term:advancement as attainment": {
          "x": 231.53,
          "y": 254.29,
          "pinned": false
        },
        "term:organizational totalitarianism": {
          "x": 523.5,
          "y": 222.33,
          "pinned": false
        },
        "term:loss of reality testing": {
          "x": 534.37,
          "y": 437,
          "pinned": false
        },
        "term:repressed dissent": {
          "x": 380.28,
          "y": 356.2,
          "pinned": false
        },
        "term:distance from reality": {
          "x": 351.97,
          "y": 103.6,
          "pinned": false
        },
        "term:role": {
          "x": 368.59,
          "y": 229.24,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 1698.6,
        "score": 1698.604492313993
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:14:58.300Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "taking-off-the-engineering-hat",
      "puzzleRevision": "fnv1a32:caa4aefc",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 640.73,
          "y": 254.55,
          "pinned": false
        },
        "cluster:1": {
          "x": 319.27,
          "y": 381.45,
          "pinned": false
        }
      },
      "bridges": {
        "term:role": {
          "x": 509.85,
          "y": 390.06,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "organization ideal",
          "ego ideal",
          "return to narcissism",
          "advancement as attainment"
        ],
        "cluster:1": [
          "organizational totalitarianism",
          "loss of reality testing",
          "repressed dissent",
          "distance from reality"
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
        "totalLength": 81.9178698206391
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:15:01.126Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "taking-off-the-engineering-hat",
      "puzzleRevision": "fnv1a32:caa4aefc",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:organization ideal": {
          "x": 245.31,
          "y": 22
        },
        "term:ego ideal": {
          "x": 550.17,
          "y": 22
        },
        "term:return to narcissism": {
          "x": 693.25,
          "y": 23.28
        },
        "term:advancement as attainment": {
          "x": 462.31,
          "y": 274.1
        },
        "term:organizational totalitarianism": {
          "x": 845.49,
          "y": 284.28
        },
        "term:loss of reality testing": {
          "x": 855.52,
          "y": 503
        },
        "term:repressed dissent": {
          "x": 706.26,
          "y": 598
        },
        "term:distance from reality": {
          "x": 649.07,
          "y": 198.93
        },
        "term:role": {
          "x": 529.24,
          "y": 147.23
        },
        "cluster:0": {
          "x": 413.25,
          "y": 80.32
        },
        "cluster:1": {
          "x": 640.74,
          "y": 411.41
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:15:04.029Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:14:55.408Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
