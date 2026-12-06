// Generated from content/puzzles/social-media-hygiene.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "social-media-hygiene",
  "title": "Social media hygiene",
  "category": "media-information-literacy",
  "subcategories": {
    "media-information-literacy": "verification-fact-checking"
  },
  "info": {
    "links": [
      {
        "href": "https://newslit.org/news-and-research/eight-tips-to-google-like-a-pro/",
        "label": "Eight Tips to Google Like a Pro"
      }
    ]
  },
  "clusters": [
    {
      "id": "manipulative-sharing-cues",
      "name": "Manipulative sharing cues",
      "color": "teal",
      "fact": "Some posts pressure people to react or repost before reflecting, using emotional urgency, engagement bait, unattributed copying or shame about refusing to share.",
      "terms": [
        "emotional urgency",
        "engagement traps",
        "copy-and-paste posts",
        "share-shaming"
      ],
      "seeds": [
        "emotional urgency",
        "copy-and-paste posts"
      ],
      "termInfo": {
        "copy-and-paste posts": {
          "text": "Blocks of text repeatedly reposted without a stable link to an author, publication, date or original context.",
          "links": [
            {
              "href": "wiki:Copypasta"
            },
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        },
        "emotional urgency": {
          "text": "Language designed to trigger an immediate emotional reaction and make pausing for verification feel unnecessary or disloyal.",
          "links": [
            {
              "href": "wiki:Appeal to emotion"
            },
            {
              "href": "https://newslit.org/news-and-research/should-you-share-it/"
            }
          ]
        },
        "engagement traps": {
          "text": "Posts constructed mainly to provoke clicks, likes, comments or shares, often so an account can increase reach or profit from attention.",
          "links": [
            {
              "href": "wiki:Clickbait"
            },
            {
              "href": "https://newslit.org/news-and-research/what-is-engagement-bait/"
            }
          ]
        },
        "share-shaming": {
          "text": "Pressuring readers to repost by implying that sharing proves they care, while declining to share suggests indifference or disloyalty.",
          "links": [
            {
              "href": "wiki:Guilt trip"
            },
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Media literacy"
          },
          {
            "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
          }
        ]
      }
    },
    {
      "id": "check-the-claim",
      "name": "Check the claim",
      "color": "blue",
      "fact": "Verification means tracing a claim to its origin and checking whether its quoted experts, images and words are authentic and represented accurately.",
      "terms": [
        "original source",
        "authority claims",
        "reverse image search",
        "quote search"
      ],
      "seeds": [
        "original source",
        "reverse image search"
      ],
      "termInfo": {
        "authority claims": {
          "text": "Assertions that a person or organization should be believed because of a title, credential or reputation; the identity, relevant expertise and supporting evidence still need checking.",
          "links": [
            {
              "href": "wiki:Argument from authority"
            },
            {
              "href": "https://guides.library.cornell.edu/english1183ac23/evaluate"
            }
          ]
        },
        "original source": {
          "text": "The earliest available document, post, recording, image or firsthand account from which a circulating claim was derived.",
          "links": [
            {
              "href": "wiki:Primary source"
            },
            {
              "href": "https://newslit.org/news-and-research/the-sift-dangerous-memes-ai-pikachu/"
            }
          ]
        },
        "quote search": {
          "text": "Searching distinctive quoted words to locate earlier appearances, fuller context, or evidence that the quotation was altered or misattributed.",
          "links": [
            {
              "href": "https://zerotwo.ai/quote-finder",
              "label": "Quote Finder"
            },
            {
              "href": "https://quoteinvestigator.com/",
              "label": "Quote Investigator"
            }
          ]
        },
        "reverse image search": {
          "text": "Searching with an image rather than keywords to locate earlier uses, related versions and the image’s original context.",
          "links": [
            {
              "href": "wiki:Reverse image search"
            },
            {
              "href": "https://newslit.org/news-and-research/reverse-image-search/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Fact-checking"
          },
          {
            "href": "https://newslit.org/news-and-research/fact-check-it/"
          }
        ]
      }
    },
    {
      "id": "judge-trust-wisely",
      "name": "Judge trust wisely",
      "color": "amber",
      "fact": "Trusting the person who shared something is not the same as trusting the information itself; evidence, relevant expertise, transparency and accountability matter more than familiarity or polished presentation.",
      "terms": [
        "relational trust",
        "informational trust",
        "institutional sources",
        "story polish"
      ],
      "seeds": [
        "relational trust",
        "informational trust"
      ],
      "termInfo": {
        "informational trust": {
          "text": "Confidence in a claim that is earned through evidence, relevant expertise, transparent sourcing and willingness to correct errors.",
          "links": [
            {
              "href": "wiki:Information quality"
            },
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        },
        "institutional sources": {
          "text": "Trusted institutional sources: organizations that produce information through established standards, specialized expertise and accountable processes; they are not infallible, but their methods can be examined.",
          "links": [
            {
              "href": "https://libraries.vsc.edu/research/sources",
              "label": "Sources of Information"
            },
            {
              "href": "https://guides.library.cornell.edu/english1183ac23/evaluate"
            }
          ]
        },
        "relational trust": {
          "text": "Confidence that grows from familiarity, affection, shared identity or a history with the person who shared the information.",
          "links": [
            {
              "href": "wiki:Trust (social science)"
            },
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        },
        "story polish": {
          "text": "Professional design, fluent narration or emotional storytelling that can make a claim feel credible without supplying reliable evidence.",
          "links": [
            {
              "href": "wiki:Transportation theory (psychology)"
            },
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Trust (social science)"
          },
          {
            "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
          }
        ]
      }
    },
    {
      "id": "responsible-sharing",
      "name": "Responsible sharing",
      "color": "magenta",
      "fact": "Responsible sharing is a discipline of care: pausing before sharing interrupts the impulse to forward without thinking, and gently correcting someone who has passed along something wrong extends that care to others -- not to prove anyone right, but to keep each other from being misled.",
      "terms": [
        "pause before sharing",
        "gentle correction"
      ],
      "seeds": [
        "pause before sharing"
      ],
      "termInfo": {
        "pause before sharing": {
          "text": "A brief moment of reflection before forwarding, interrupting the emotional impulse to share without thinking -- a stance toward information as much as a technique, and the habit the other practices depend on.",
          "links": [
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            },
            {
              "href": "https://newslit.org/news-and-research/should-you-share-it/"
            }
          ]
        },
        "gentle correction": {
          "text": "Caring enough to tell someone that what they passed along may be wrong, kindly and without trying to win -- the aim is to help keep each other from being misled, not to prove you were right.",
          "links": [
            {
              "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "provenance",
      "term": "provenance",
      "clusters": [
        0,
        1
      ],
      "fact": "Provenance bridges sharing cues and verification: copy-and-paste posts often erase where a claim originated, while tracing the original source restores the context needed to evaluate it.",
      "info": {
        "text": "The documented origin and transmission history of an item or claim—where it came from, who handled it and how it reached its current form.",
        "links": [
          {
            "href": "wiki:Provenance"
          },
          {
            "href": "https://newslit.org/news-and-research/eight-tips-to-google-like-a-pro/"
          }
        ]
      },
      "conceptId": "provenance",
      "relationKind": "evaluation",
      "idealTerms": [
        "copy-and-paste posts",
        "original source"
      ]
    },
    {
      "id": "source-credibility",
      "term": "source credibility",
      "clusters": [
        1,
        2
      ],
      "fact": "Source credibility bridges verification and trust: relevant expertise, evidence, transparency and accountability justify informational trust, while confidence or familiarity alone do not.",
      "info": {
        "text": "The degree to which a source merits belief based on qualities such as expertise, trustworthiness, evidence, transparency and accountability.",
        "links": [
          {
            "href": "wiki:Source credibility"
          },
          {
            "href": "https://guides.library.cornell.edu/english1183ac23/evaluate"
          }
        ]
      },
      "relationKind": "evaluation",
      "idealTerms": [
        "authority claims",
        "informational trust"
      ]
    }
  ],
  "lenses": [
    {
      "id": "borrowed-credibility",
      "prompt": "Which concepts make a post feel credible because of who or what stands behind it, rather than because of evidence?",
      "explanation": "A claimed expert, a polished presentation, and a friend who shared it all lend a post credibility it has not earned; institutional sources and informational trust are the contrast, because their credibility rests on standards and evidence that can be examined.",
      "targets": [
        "authority claims",
        "story polish",
        "relational trust"
      ],
      "reasons": {
        "authority claims": "A title or credential is invoked, but the expert's identity and evidence have not been checked.",
        "story polish": "Professional design and fluent storytelling make a claim feel solid without supplying evidence.",
        "relational trust": "Familiarity with the person who shared it stands in for any look at the claim itself."
      }
    },
    {
      "id": "run-a-search",
      "prompt": "Which concepts are specific searches you can run to expose reused or altered material, rather than judgments about a source?",
      "explanation": "A reverse image search and a quote search each take a distinctive piece of the post and look for earlier or fuller appearances; the original source is what such a search aims to reach, not the search itself.",
      "targets": [
        "reverse image search",
        "quote search"
      ],
      "reasons": {
        "reverse image search": "Searches with the picture itself to find where else and when it appeared.",
        "quote search": "Searches distinctive quoted words to find earlier appearances, fuller context, or signs of alteration."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "media-literacy",
        "reason": "Media literacy explains why false information spreads and which habits resist it; this puzzle is the applied side, the specific practices to run before you share.",
        "via": [
          "reverse image search",
          "original source"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "optional",
    "title": "Before You Begin: Sharing Responsibly",
    "summary": "Why people pass along false information with good intentions, and the small habits that come before the share.",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "## Sharing responsibly\r\n\r\nMost people who pass along something false are not trying to deceive anyone. They are reacting to a post that felt urgent, familiar, or moving, and the share button is one tap away. That is why the habits that help most are small and come before the share: a moment to pause, a quick look at where a claim came from, and the discipline of asking whether you trust the person who sent it or the information itself.\r\n\r\nNone of this requires suspicion of everyone you know. Trusting people is a strength. The aim is to trust information on its own evidence, and to care enough about the people around you to correct a mistake gently when you spot one -- not to win an argument, but to keep each other from being misled.\r\n\r\n**Before you start:** think of the last post that made you feel something strongly. What would you have noticed if you had waited a minute?"
    },
    "links": [
      {
        "href": "https://blog.majerus.us/media-hygiene-a-quick-guide/",
        "label": "Media Hygiene: A Practical Guide"
      },
      {
        "href": "https://newslit.org/news-and-research/should-you-share-it/",
        "label": "News Literacy Project: Should you share it?"
      }
    ]
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "generative assistance",
        "kind": "generative"
      },
      {
        "name": "Claude Code (Sonnet 5.5)",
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
      "puzzleId": "social-media-hygiene",
      "puzzleRevision": "fnv1a32:09dab2d3",
      "board": {
        "width": 640,
        "height": 460
      },
      "nodes": {
        "term:emotional urgency": {
          "x": 302.8,
          "y": 387.97,
          "pinned": false
        },
        "term:engagement traps": {
          "x": 443.37,
          "y": 437,
          "pinned": false
        },
        "term:copy-and-paste posts": {
          "x": 412.85,
          "y": 268.38,
          "pinned": false
        },
        "term:share-shaming": {
          "x": 188.62,
          "y": 437,
          "pinned": false
        },
        "term:original source": {
          "x": 405.11,
          "y": 23,
          "pinned": false
        },
        "term:authority claims": {
          "x": 318.07,
          "y": 137.22,
          "pinned": false
        },
        "term:reverse image search": {
          "x": 555,
          "y": 23,
          "pinned": false
        },
        "term:quote search": {
          "x": 275.55,
          "y": 23,
          "pinned": false
        },
        "term:relational trust": {
          "x": 72.4,
          "y": 201.51,
          "pinned": false
        },
        "term:informational trust": {
          "x": 212.27,
          "y": 254.34,
          "pinned": false
        },
        "term:institutional sources": {
          "x": 88.15,
          "y": 364.1,
          "pinned": false
        },
        "term:story polish": {
          "x": 59.8,
          "y": 23,
          "pinned": false
        },
        "term:pause before sharing": {
          "x": 555,
          "y": 195.29,
          "pinned": false
        },
        "term:gentle correction": {
          "x": 564.45,
          "y": 359.44,
          "pinned": false
        },
        "term:provenance": {
          "x": 445.29,
          "y": 130.08,
          "pinned": false
        },
        "term:source credibility": {
          "x": 169.68,
          "y": 95.6,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 2551.77,
        "score": 2551.7721558749167
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:26:45.587Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "social-media-hygiene",
      "puzzleRevision": "fnv1a32:09dab2d3",
      "board": {
        "width": 960,
        "height": 620
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 139.41,
          "y": 318,
          "pinned": false
        },
        "cluster:1": {
          "x": 480,
          "y": 159.85,
          "pinned": false
        },
        "cluster:2": {
          "x": 480,
          "y": 476.15,
          "pinned": false
        },
        "cluster:3": {
          "x": 820.59,
          "y": 318,
          "pinned": false
        }
      },
      "bridges": {
        "term:provenance": {
          "x": 320.42,
          "y": 264.79,
          "pinned": false
        },
        "term:source credibility": {
          "x": 584,
          "y": 318,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "emotional urgency",
          "engagement traps",
          "copy-and-paste posts",
          "share-shaming"
        ],
        "cluster:1": [
          "original source",
          "authority claims",
          "reverse image search",
          "quote search"
        ],
        "cluster:2": [
          "relational trust",
          "informational trust",
          "institutional sources",
          "story polish"
        ],
        "cluster:3": [
          "pause before sharing",
          "gentle correction"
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
        "totalLength": 227.15876275447917
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:26:48.167Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "social-media-hygiene",
      "puzzleRevision": "fnv1a32:09dab2d3",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:emotional urgency": {
          "x": 361.32,
          "y": 23.46
        },
        "term:engagement traps": {
          "x": 386.67,
          "y": 304.27
        },
        "term:copy-and-paste posts": {
          "x": 636.42,
          "y": 22
        },
        "term:share-shaming": {
          "x": 319.64,
          "y": 168.87
        },
        "term:original source": {
          "x": 885.84,
          "y": 155.24
        },
        "term:authority claims": {
          "x": 731.49,
          "y": 157.12
        },
        "term:reverse image search": {
          "x": 851.13,
          "y": 445.13
        },
        "term:quote search": {
          "x": 900.01,
          "y": 295.46
        },
        "term:relational trust": {
          "x": 581.95,
          "y": 593.99
        },
        "term:informational trust": {
          "x": 308.09,
          "y": 449.15
        },
        "term:institutional sources": {
          "x": 409.77,
          "y": 598
        },
        "term:story polish": {
          "x": 636.53,
          "y": 461.21
        },
        "term:pause before sharing": {
          "x": 113.5,
          "y": 155.27
        },
        "term:gentle correction": {
          "x": 92.27,
          "y": 407.62
        },
        "term:provenance": {
          "x": 795.34,
          "y": 36.48
        },
        "term:source credibility": {
          "x": 600.98,
          "y": 314.8
        },
        "cluster:0": {
          "x": 494.71,
          "y": 155.85
        },
        "cluster:1": {
          "x": 759.86,
          "y": 306.28
        },
        "cluster:2": {
          "x": 487.06,
          "y": 439.79
        },
        "cluster:3": {
          "x": 221.56,
          "y": 297.96
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:26:50.288Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:26:42.875Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
