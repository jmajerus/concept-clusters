// Generated from content/puzzles/exit-voice-and-loyalty.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "exit-voice-and-loyalty",
  "title": "Exit, voice, and loyalty",
  "category": "economics",
  "categories": [
    "economics",
    "political-science",
    "sociology"
  ],
  "subcategories": {
    "economics": "political-economy",
    "political-science": "political-behavior",
    "sociology": "institutions-organizations"
  },
  "tags": [
    "book"
  ],
  "info": {
    "text": "Albert Hirschman's account of the two things a dissatisfied customer, member or citizen can do about a declining organisation -- leave, or speak up -- and the third thing that largely decides which of them happens.",
    "links": [
      {
        "href": "https://www.hup.harvard.edu/books/9780674276604"
      }
    ],
    "citations": [
      {
        "title": "Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States",
        "author": "Hirschman, Albert O.",
        "publisher": "Harvard University Press",
        "year": "1970"
      }
    ]
  },
  "clusters": [
    {
      "id": "cluster-decline",
      "name": "Decline and recovery",
      "color": "teal",
      "fact": "Hirschman begins from an assumption most analysis skips past: every organisation, given time, develops slack and its output deteriorates. Not through crisis or bad management particularly -- just through the ordinary tendency to stop straining once things are adequate. Decline is the normal condition rather than the exception, which makes the interesting question not how it is avoided but what pulls an organisation back from it.",
      "terms": [
        "slack",
        "quality deterioration",
        "recuperation"
      ],
      "seeds": [
        "slack",
        "quality deterioration"
      ],
      "termInfo": {
        "quality deterioration": "A decline in what the organisation actually delivers. Distinct from a price rise, and far harder for anyone to measure or prove.",
        "recuperation": "The process by which a declining organisation is pulled back toward what it could be. Hirschman's question throughout is which mechanisms manage this, and under what conditions.",
        "slack": "The unused capacity and tolerated inefficiency every organisation accumulates. Hirschman treats it as normal rather than pathological, which is what makes recovery a recurring problem rather than an emergency."
      },
      "info": "Hirschman's starting premise: that deterioration is the normal state of organisations, and something has to pull them back."
    },
    {
      "id": "cluster-leaving",
      "name": "Leaving",
      "color": "blue",
      "fact": "Exit is the economist's mechanism. A customer switches, revenue falls, management notices, quality recovers -- discipline without anyone having to say a word. Its great advantage is that it demands no articulation, no meeting, no confrontation. Its limitation is precisely the same feature: the organisation learns that someone left, and nothing whatever about why.",
      "terms": [
        "exit",
        "switching",
        "cost of exit"
      ],
      "seeds": [
        "exit",
        "switching"
      ],
      "termInfo": {
        "cost of exit": "What leaving would actually cost -- money, time, relationships, accumulated standing. The higher it runs, the less exit disciplines anything.",
        "exit": "Leaving the organisation: quitting, switching to a competitor, cancelling the subscription. The whole of the market's disciplinary mechanism.",
        "switching": "Moving to an alternative supplier or organisation. Available only where an alternative exists and the move is affordable."
      },
      "info": "The market's answer to dissatisfaction: take your custom, or yourself, somewhere else."
    },
    {
      "id": "cluster-speaking",
      "name": "Speaking up",
      "color": "amber",
      "fact": "Voice is the political scientist's mechanism, and it is costly in exactly the ways exit is cheap. It requires saying something, to someone, at some risk. But it carries information exit cannot: not merely that something is wrong, but what, and what would fix it. Hirschman's argument is that a system relying wholly on exit has optimised for the cheap signal and discarded the useful one.",
      "terms": [
        "voice",
        "complaint",
        "pressure from within"
      ],
      "seeds": [
        "voice",
        "complaint"
      ],
      "termInfo": {
        "complaint": "The individual instance of voice: one customer, one letter, one grievance raised.",
        "pressure from within": "Voice organised. Members acting together to change the organisation rather than each objecting alone.",
        "voice": "Staying and pressing for change rather than leaving. Complaint, petition, protest, or simply saying the thing out loud in a meeting."
      },
      "info": "The political answer to dissatisfaction: stay where you are and press for the thing to be put right."
    },
    {
      "id": "cluster-no-exit",
      "name": "Where leaving isn't an option",
      "color": "magenta",
      "fact": "Some things cannot be left, or can be left only at ruinous cost. There is no alternative national air supply, no competing police force for your street, no second currency for your savings. Where exit is unavailable the market's mechanism is simply not present, and voice is not one option among two -- it is the only one there is. Hirschman's point is that this describes a great deal more of ordinary life than economic theory had assumed.",
      "terms": [
        "public goods",
        "the state",
        "no substitute"
      ],
      "seeds": [
        "public goods",
        "the state"
      ],
      "termInfo": {
        "no substitute": "The condition underlying all of these: nowhere else to go, so dissatisfaction has no exit to drain into.",
        "public goods": "Things you receive whether or not you chose them -- air quality, public safety, the character of a neighbourhood. There is no version available to decline.",
        "the state": "The paradigm case. Exit exists in the form of emigration, but at a cost that puts it out of reach for most people most of the time."
      },
      "info": "The situations where the option to leave is absent, and everything therefore rests on speaking up."
    }
  ],
  "bridges": [
    {
      "id": "bridge-loyalty",
      "term": "loyalty",
      "clusters": [
        1,
        2
      ],
      "fact": "Loyalty is not sentiment in Hirschman's account. It is a mechanism with a job: it raises the effective cost of leaving, which keeps a member in place long enough that speaking up becomes worth the trouble. Without it, the people who care most leave first and quietly. With too much of it, they stay well past the point where anything they say can help. It is useful within a band, and the band is narrower than people assume.",
      "info": "Attachment that makes a member less likely to leave, and therefore more likely to speak up instead.",
      "relationKind": "dynamic",
      "idealTerms": [
        "cost of exit",
        "voice"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 2
      }
    },
    {
      "id": "bridge-lazy-monopolist",
      "term": "lazy monopolist",
      "clusters": [
        0,
        3
      ],
      "fact": "The usual worry about monopoly is extraction: high prices charged to captive buyers. Hirschman's worry is the opposite temperament. An organisation under no pressure may simply relax -- and may find the departure of its most demanding customers a relief rather than a warning, since what remains is a quieter clientele. Competition is supposed to prevent this. Where the available alternatives are equally slack, it does not.",
      "info": "An organisation insulated from exit that responds by relaxing rather than by extracting.",
      "relationKind": "dynamic",
      "idealTerms": [
        "slack",
        "no substitute"
      ]
    },
    {
      "id": "bridge-quality-conscious",
      "term": "exit of the quality-conscious",
      "clusters": [
        0,
        1
      ],
      "fact": "The customers quickest to notice deterioration are the same ones most likely to leave, and the most capable of making a complaint that lands. So the market's own mechanism removes, first and preferentially, exactly the people whose voice would have corrected the problem. The organisation loses its revenue and its best critics in the same movement, and those who remain are the least equipped to say what is wrong.",
      "info": "Hirschman's central irony: those most sensitive to decline leave first, taking their capacity to complain with them.",
      "relationKind": "contrast",
      "idealTerms": [
        "quality deterioration",
        "exit"
      ]
    }
  ],
  "lenses": [
    {
      "id": "does-rather-than-faces",
      "prompt": "Which of these name something a member or customer actually does, rather than a condition they find themselves in?",
      "explanation": "Hirschman's framework is often summarised as three parallel options, which is the one thing it is not. Two of the three are actions a person takes; the third is a disposition that determines which action they take. Loyalty is the excluded case and the distinction is the whole architecture of the book: nobody chooses loyalty in a moment of dissatisfaction the way they choose to complain or to cancel. It is already in place before the moment arrives, and it is what makes one of the other two thinkable.",
      "targets": [
        "exit",
        "switching",
        "voice",
        "complaint",
        "pressure from within"
      ],
      "reasons": {
        "complaint": "One person raising one grievance.",
        "exit": "Leaving is an act with a moment and a cost.",
        "pressure from within": "Voice organised into something collective.",
        "switching": "Taking your custom elsewhere.",
        "voice": "Saying the thing, at whatever risk saying it carries."
      }
    },
    {
      "id": "what-closes-the-door",
      "prompt": "Which of these make leaving harder, more costly, or impossible?",
      "explanation": "Everything here narrows or shuts the exit, and Hirschman's insight is that this is not simply bad. An organisation nobody can leave is unaccountable; an organisation everybody leaves at the first fault never learns what the fault was. The conditions gathered here are what create the space in which voice is worth using at all. Switching is the excluded case, and it is the exact inverse -- the move that is available precisely when none of these hold.",
      "targets": [
        "cost of exit",
        "loyalty",
        "public goods",
        "the state",
        "no substitute"
      ],
      "reasons": {
        "cost of exit": "The price of leaving, whatever form it takes.",
        "loyalty": "Raises that price from the inside, by attachment rather than by circumstance.",
        "no substitute": "Nowhere to go is the hardest closure of all.",
        "public goods": "You cannot decline the air or the neighbourhood.",
        "the state": "Exit exists as emigration, at a cost most people cannot pay."
      }
    },
    {
      "id": "why-competition-isnt-enough",
      "prompt": "Which of these are reasons that the freedom to leave fails, on its own, to correct a decline?",
      "explanation": "This is the argument the book was written to make. Competition is supposed to be self-correcting: dissatisfied customers leave, the firm notices, quality recovers. Each of these breaks that chain at a different link -- the organisation can absorb the loss, or prefers the quieter customers who remain, or the alternatives are no better, or the departing customers were the only ones who could have explained the problem. The cost of exit is excluded and the distinction matters: it explains why people fail to leave, not why leaving fails to fix anything.",
      "targets": [
        "slack",
        "lazy monopolist",
        "exit of the quality-conscious",
        "no substitute"
      ],
      "reasons": {
        "exit of the quality-conscious": "The market removes the critics before it removes the revenue.",
        "lazy monopolist": "Some organisations experience losing demanding customers as a relief.",
        "no substitute": "Leaving corrects nothing if the alternative is no better.",
        "slack": "There is enough spare capacity to absorb the lost revenue without noticing it."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Leaving, speaking up, and staying",
    "summary": "Albert O. Hirschman's account of how failing organisations recover: exit, the market's silent signal, and voice, the costly but informative one. It covers why the most demanding members leave first, what happens where leaving is impossible, and how loyalty keeps people in place long enough for voice to work.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "In 1970 the economist Albert O. Hirschman published a short book with a large question: when an organisation starts to fail the people who depend on it, what makes it get better? He meant every kind of organisation: a firm, a school, a political party, a government. His answer was that there are two basic ways to respond, and that economics and political science had each been studying only one of them.\r\n\r\n## Decline is normal\r\n\r\nHirschman starts from an assumption that most analysis skips. Every organisation, given time, accumulates **slack**: unused capacity, tolerated inefficiency, the habit of not straining once things are adequate. The usual result is **quality deterioration**, a decline in what the organisation actually delivers. That is harder to notice than a price rise and much harder to prove.\r\n\r\nIf decline is the normal condition, the interesting question is not how to avoid it but what brings an organisation back. Hirschman calls that return **recuperation**, and the rest of the book asks which forces produce it, and under what conditions.\r\n\r\n## Leaving\r\n\r\nThe first force is **exit**: quitting, cancelling, **switching** to a competitor. It is the economist's mechanism. Customers leave, revenue falls, management notices, and quality improves, without anyone having to say a word. Its strength is that it asks nothing of the person leaving: no meeting, no argument, no risk.\r\n\r\nIts weakness is the same thing. The organisation learns that someone left, and nothing about why. Exit also works only where an alternative exists and moving is affordable. The **cost of exit**, whether in money, time, relationships, or standing built up over years, can be high enough that leaving disciplines nothing at all.\r\n\r\n## Speaking up\r\n\r\nThe second force is **voice**: staying and pressing for change. It is the political scientist's mechanism. At its smallest it is a single **complaint**, one customer, one letter. Organised, it becomes **pressure from within**, members acting together to change the organisation rather than each objecting alone.\r\n\r\nVoice is costly where exit is cheap. It means saying something, to someone, at some risk. But it carries information exit cannot: not only that something is wrong, but what, and what would fix it.\r\n\r\n::: {.note .definition}\r\n**Exit** tells an organisation *that* it is failing. **Voice** can tell it *how*. Hirschman's complaint about a system that relies only on exit is that it keeps the cheap signal and throws away the useful one.\r\n:::\r\n\r\n## The wrong people leave first\r\n\r\nThe two mechanisms do not simply sit side by side. They interfere with each other. The customers quickest to notice that quality has slipped are usually the ones who care most about it, and the ones best able to complain in a way that lands. They are also the most likely to leave. Hirschman calls this the **exit of the quality-conscious**: competition removes, first and preferentially, the people whose voice would have fixed the problem. What remains is a clientele less able to say what is wrong.\r\n\r\nThis sets up Hirschman's least intuitive figure, the **lazy monopolist**. The familiar worry about monopoly is that it squeezes captive customers. Hirschman's worry is an organisation under so little pressure that it simply relaxes, and treats the departure of its most demanding customers as a relief rather than a warning. Competition is supposed to prevent this. Where the alternatives are equally slack, it doesn't.\r\n\r\n## Where leaving isn't an option\r\n\r\nSome things cannot be left, or can be left only at ruinous cost. **Public goods** such as clean air, public safety, or the character of a neighbourhood arrive whether you chose them or not. **The state** is the paradigm case: you can emigrate, but at a cost that puts it out of reach for most people most of the time. In each case there is **no substitute**, nowhere else to go. The market's mechanism is simply absent there, and voice is the only remedy left. Hirschman argued that this describes far more of ordinary life than economic theory had assumed.\r\n\r\n## Loyalty\r\n\r\nThe third term in the title is the one that holds the other two together. For Hirschman **loyalty** is not mainly a feeling; it is a mechanism with a job. It raises the effective cost of leaving, which keeps a member around long enough for voice to be worth the trouble. Without it, the people who care most leave first, and quietly. With too much of it, they stay long after anything they say can help.\r\n\r\n::: {.note .insight}\r\nLeaving and speaking up are not rival theories of how to fix a failing organisation; each needs the other. Exit gives voice its leverage, voice gives exit its meaning, and loyalty, in the right amount, keeps people in place long enough for voice to work.\r\n:::"
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "Claude (Opus 5.5)",
        "model": "Claude Opus 5.5",
        "reasoning": "medium"
      }
    ]
  }
});
puzzle.layout = {
  "schemaVersion": 1,
  "modes": {
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "exit-voice-and-loyalty",
      "puzzleRevision": "fnv1a32:964aaa6f",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:slack": {
          "x": 37.75,
          "y": 132.3,
          "pinned": false
        },
        "term:quality deterioration": {
          "x": 167.15,
          "y": 132,
          "pinned": false
        },
        "term:recuperation": {
          "x": 59.84,
          "y": 24.44,
          "pinned": false
        },
        "term:exit": {
          "x": 520.1,
          "y": 101.31,
          "pinned": false
        },
        "term:switching": {
          "x": 562.24,
          "y": 23,
          "pinned": false
        },
        "term:cost of exit": {
          "x": 508.86,
          "y": 199.05,
          "pinned": false
        },
        "term:voice": {
          "x": 602.25,
          "y": 347.96,
          "pinned": false
        },
        "term:complaint": {
          "x": 579.33,
          "y": 437,
          "pinned": false
        },
        "term:pressure from within": {
          "x": 475.6,
          "y": 344.08,
          "pinned": false
        },
        "term:public goods": {
          "x": 171.23,
          "y": 437,
          "pinned": false
        },
        "term:the state": {
          "x": 70.19,
          "y": 383.9,
          "pinned": false
        },
        "term:no substitute": {
          "x": 195.03,
          "y": 312.51,
          "pinned": false
        },
        "term:loyalty": {
          "x": 595.95,
          "y": 262.4,
          "pinned": false
        },
        "term:lazy monopolist": {
          "x": 69.25,
          "y": 260.31,
          "pinned": false
        },
        "term:exit of the quality-conscious": {
          "x": 368.51,
          "y": 90.99,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2129.7,
        "score": 2129.6962218132967
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:09:03.441Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "exit-voice-and-loyalty",
      "puzzleRevision": "fnv1a32:964aaa6f",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 480,
          "y": 178.63,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 457.37,
          "pinned": false
        },
        "cluster:2": {
          "x": 761.78,
          "y": 318,
          "pinned": false
        },
        "cluster:3": {
          "x": 198.22,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:loyalty": {
          "x": 640.79,
          "y": 435.73,
          "pinned": false
        },
        "term:lazy monopolist": {
          "x": 283.96,
          "y": 193.16,
          "pinned": false
        },
        "term:exit of the quality-conscious": {
          "x": 505.87,
          "y": 328.72,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "slack",
          "quality deterioration",
          "recuperation"
        ],
        "cluster:1": [
          "exit",
          "switching",
          "cost of exit"
        ],
        "cluster:2": [
          "voice",
          "complaint",
          "pressure from within"
        ],
        "cluster:3": [
          "public goods",
          "the state",
          "no substitute"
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
        "totalLength": 278.5420315970424
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T01:09:06.085Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "exit-voice-and-loyalty",
      "puzzleRevision": "fnv1a32:964aaa6f",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:slack": {
          "x": 303.38,
          "y": 456.01
        },
        "term:quality deterioration": {
          "x": 242.34,
          "y": 151.17
        },
        "term:recuperation": {
          "x": 114.7,
          "y": 306.9
        },
        "term:exit": {
          "x": 357,
          "y": 88.58
        },
        "term:switching": {
          "x": 421.24,
          "y": 22
        },
        "term:cost of exit": {
          "x": 600.93,
          "y": 137.05
        },
        "term:voice": {
          "x": 692.32,
          "y": 189.54
        },
        "term:complaint": {
          "x": 813.5,
          "y": 236.17
        },
        "term:pressure from within": {
          "x": 827.94,
          "y": 378.81
        },
        "term:public goods": {
          "x": 732.58,
          "y": 565.16
        },
        "term:the state": {
          "x": 619.83,
          "y": 598
        },
        "term:no substitute": {
          "x": 450.07,
          "y": 542.09
        },
        "term:loyalty": {
          "x": 603.08,
          "y": 248.9
        },
        "term:lazy monopolist": {
          "x": 408.02,
          "y": 408.38
        },
        "term:exit of the quality-conscious": {
          "x": 440.14,
          "y": 220.48
        },
        "cluster:0": {
          "x": 265.58,
          "y": 330.82
        },
        "cluster:1": {
          "x": 510.79,
          "y": 70.92
        },
        "cluster:2": {
          "x": 706.88,
          "y": 290.83
        },
        "cluster:3": {
          "x": 597.21,
          "y": 431.03
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T01:09:08.094Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T01:09:01.231Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
