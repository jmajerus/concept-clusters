// Generated from content/puzzles/the-web-canon.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-web-canon",
  "title": "The Web Canon",
  "category": "computer-science",
  "info": {
    "text": "The web platform's standard account of its rise: immediate distribution, a browser security boundary, and native-like capabilities progressively reintroduced through standardized APIs.",
    "links": [
      {
        "href": "wiki:Web application"
      }
    ]
  },
  "clusters": [
    {
      "id": "web-reach-and-deployment",
      "name": "Web reach and deployment",
      "color": "teal",
      "fact": "The web lowers distribution friction: a shareable URL can open one server-side version across many systems, while the service operator—not each user—usually controls when that version changes or disappears.",
      "terms": [
        "shareable URL",
        "zero-install launch",
        "server-side updates",
        "browser-based portability"
      ],
      "seeds": [
        "shareable URL",
        "zero-install launch"
      ],
      "termInfo": {
        "shareable URL": {
          "text": "A web address that can open an application directly and be copied, bookmarked, or linked from another document.",
          "links": [
            {
              "href": "wiki:URL"
            }
          ]
        },
        "zero-install launch": {
          "text": "Running software through a browser without first performing a conventional operating-system installation.",
          "links": [
            {
              "href": "wiki:Web application"
            }
          ]
        },
        "server-side updates": {
          "text": "Changing the application on the service side so visitors receive the served version rather than installing an update package themselves.",
          "links": [
            {
              "href": "wiki:Software deployment"
            }
          ]
        },
        "browser-based portability": {
          "text": "Targeting browser standards to reach multiple operating systems, while still accounting for differences among browsers, devices, and supported APIs.",
          "links": [
            {
              "href": "wiki:Cross-platform software"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Web application"
          }
        ]
      }
    },
    {
      "id": "native-application-affordances",
      "name": "Native application affordances",
      "color": "blue",
      "fact": "Installed applications can receive durable access to project files, run long jobs under operating-system scheduling, use vendor GPU stacks, draw on a broad native codec ecosystem, and integrate dedicated control hardware more directly.",
      "terms": [
        "operating-system file access",
        "OS-scheduled background work",
        "vendor GPU interfaces",
        "native codec ecosystem",
        "dedicated control hardware"
      ],
      "seeds": [
        "operating-system file access",
        "OS-scheduled background work"
      ],
      "termInfo": {
        "operating-system file access": {
          "text": "File and directory access granted through operating-system facilities, often retained for complex projects across sessions.",
          "links": [
            {
              "href": "wiki:File system"
            }
          ]
        },
        "OS-scheduled background work": {
          "text": "Long-running work—such as rendering, transcoding, indexing, or analysis—managed by the operating system even when the main window is not foregrounded.",
          "links": [
            {
              "href": "wiki:Background process"
            }
          ]
        },
        "vendor GPU interfaces": {
          "text": "Platform- or vendor-specific graphics and compute interfaces, such as Metal, CUDA, or ROCm, used for specialized GPU workloads.",
          "links": [
            {
              "href": "wiki:General-purpose computing on graphics processing units"
            }
          ]
        },
        "native codec ecosystem": {
          "text": "Operating-system, licensed, bundled, and hardware-assisted decoding and encoding combined with container, color, metadata, and media-I/O support.",
          "links": [
            {
              "href": "wiki:Codec"
            }
          ]
        },
        "dedicated control hardware": {
          "text": "Specialized keyboards, grading panels, audio consoles, and other devices designed for rapid, low-latency control of a professional application.",
          "links": [
            {
              "href": "wiki:Control surface"
            },
            {
              "href": "https://www.blackmagicdesign.com/products/davinciresolve"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Desktop application"
          },
          {
            "href": "https://www.blackmagicdesign.com/products/davinciresolve"
          }
        ]
      }
    },
    {
      "id": "browser-security-boundary",
      "name": "Browser security boundary",
      "color": "amber",
      "fact": "Because a browser may execute code from any visited site, it confines each origin, asks before granting sensitive access, limits origin storage, and may suspend or discard work according to browser policy.",
      "terms": [
        "same-origin sandbox",
        "permission prompts",
        "origin storage quotas",
        "browser-controlled lifetime"
      ],
      "seeds": [
        "same-origin sandbox",
        "permission prompts"
      ],
      "termInfo": {
        "same-origin sandbox": {
          "text": "Isolation of a site's code and data by origin, preventing unrestricted access to other sites and to the local system.",
          "links": [
            {
              "href": "wiki:Sandbox (computer security)"
            }
          ]
        },
        "permission prompts": {
          "text": "Browser-mediated approval requested before a site can use selected files, devices, sensors, or other sensitive capabilities.",
          "links": [
            {
              "href": "wiki:Privilege (computing)"
            }
          ]
        },
        "origin storage quotas": {
          "text": "Browser-defined limits and eviction policies governing how much site-scoped data a web application can retain locally.",
          "links": [
            {
              "href": "wiki:Disk quota"
            }
          ]
        },
        "browser-controlled lifetime": {
          "text": "The browser's authority to throttle, freeze, suspend, or discard pages and workers as tabs move into the background or resources become constrained.",
          "links": [
            {
              "href": "https://developer.chrome.com/docs/web-platform/page-lifecycle-api"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Browser security"
          }
        ]
      }
    },
    {
      "id": "capabilities-added-through-web-apis",
      "name": "Capabilities added through web APIs",
      "color": "magenta",
      "fact": "In the web platform's standard account, newer APIs progressively recover file, background, GPU, media, and device capabilities while preserving browser mediation.",
      "terms": [
        "File System Access API",
        "service workers",
        "WebGPU",
        "WebCodecs",
        "WebHID"
      ],
      "seeds": [
        "service workers",
        "WebGPU"
      ],
      "termInfo": {
        "File System Access API": {
          "text": "A permission-mediated browser API for reading and writing user-selected files and directories where supported.",
          "links": [
            {
              "href": "https://developer.mozilla.org/en-US/docs/Web/API/File_System_API"
            }
          ]
        },
        "service workers": {
          "text": "Event-driven workers that can intercept requests, serve cached resources offline, and perform a limited set of background tasks.",
          "links": [
            {
              "href": "wiki:Service worker"
            }
          ]
        },
        "WebGPU": {
          "text": "A browser API exposing a portable, compartmentalized interface to GPU rendering and general-purpose computation.",
          "links": [
            {
              "href": "wiki:WebGPU"
            }
          ]
        },
        "WebCodecs": {
          "text": "Low-level browser interfaces to the audio and video encoders and decoders that a particular implementation makes available.",
          "links": [
            {
              "href": "https://www.w3.org/TR/webcodecs/"
            }
          ]
        },
        "WebHID": {
          "text": "A permission-gated API that lets supporting browsers communicate with selected human-interface devices not covered by higher-level web APIs.",
          "links": [
            {
              "href": "https://developer.mozilla.org/en-US/docs/Web/API/WebHID_API"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Web API"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "installation-boundary",
      "term": "installation boundary",
      "clusters": [
        0,
        1
      ],
      "fact": "Web delivery treats software as remotely supplied content opened through a browser; native delivery installs an application into the operating system, accepting more setup in exchange for a more durable local presence.",
      "info": {
        "text": "The line between software delivered as site content and software installed as an operating-system application.",
        "links": [
          {
            "href": "wiki:Software distribution"
          }
        ]
      },
      "idealTerms": [
        "zero-install launch",
        "operating-system file access"
      ]
    },
    {
      "id": "untrusted-code-model",
      "term": "untrusted code model",
      "clusters": [
        0,
        2
      ],
      "fact": "Opening software from a link is practical at internet scale because browsers assume site code may be hostile and isolate it; the security model enabling immediate access also limits what the application may do.",
      "info": {
        "text": "The assumption that code obtained from a remote site must not receive ordinary local privileges merely because a user opened the page.",
        "links": [
          {
            "href": "wiki:Sandbox (computer security)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "shareable URL",
        "same-origin sandbox"
      ]
    },
    {
      "id": "browser-mediation",
      "term": "browser mediation",
      "clusters": [
        2,
        3
      ],
      "fact": "The browser grants web APIs only within its permission, lifecycle, storage, security, and compatibility rules; adding an API can narrow a capability gap without removing the boundary.",
      "info": {
        "text": "The browser's role as an intermediary that defines which local capabilities web code can request and under what conditions.",
        "links": [
          {
            "href": "wiki:Web API"
          }
        ]
      },
      "relationKind": "dynamic"
    }
  ],
  "lenses": [
    {
      "id": "untrusted-code-consequences",
      "prompt": "Which concepts are enabled by, or follow from, treating site-delivered code as potentially untrusted?",
      "explanation": "The browser can open remotely supplied software with little ceremony because it does not grant that software ordinary native authority. A shareable URL and zero-install launch depend on an isolation model expressed through the same-origin sandbox and permission prompts.",
      "targets": [
        "shareable URL",
        "zero-install launch",
        "same-origin sandbox",
        "permission prompts",
        "untrusted code model"
      ],
      "reasons": {
        "shareable URL": "A browser can follow a link to code from an unfamiliar publisher because that code begins inside a constrained environment.",
        "zero-install launch": "Avoiding a conventional installation is practical only because opening a site does not automatically grant installed-application privileges.",
        "same-origin sandbox": "The sandbox isolates each site's code and data from other origins and from unrestricted system access.",
        "permission prompts": "Sensitive capabilities are granted selectively rather than assumed merely because the page is running.",
        "untrusted code model": "This bridge names the security assumption connecting immediate distribution with browser confinement."
      }
    },
    {
      "id": "native-web-capability-pairs",
      "prompt": "Which concepts form three native-capability and web-API pairs for demanding media work?",
      "explanation": "Operating-system file access pairs with the File System Access API, vendor GPU interfaces with WebGPU, and a native codec ecosystem with WebCodecs. The pairing shows what the newer APIs are trying to make possible; it does not imply equal breadth, predictability, or performance.",
      "targets": [
        "operating-system file access",
        "vendor GPU interfaces",
        "native codec ecosystem",
        "File System Access API",
        "WebGPU",
        "WebCodecs"
      ],
      "reasons": {
        "operating-system file access": "Installed software can receive durable access to complex local project trees through operating-system facilities.",
        "vendor GPU interfaces": "Native applications can target platform and vendor GPU stacks for specialized, sustained processing.",
        "native codec ecosystem": "Native media tools can combine operating-system, licensed, bundled, and hardware codecs with container and I/O support.",
        "File System Access API": "This API gives cooperating browsers a permission-mediated way to work with user-selected files and directories.",
        "WebGPU": "WebGPU exposes a standardized, sandboxed GPU interface for rendering and computation.",
        "WebCodecs": "WebCodecs exposes browser-supported encoders and decoders at a lower level than ordinary media elements."
      }
    },
    {
      "id": "local-continuity",
      "prompt": "Which concepts help work remain locally available or continue without an active page-server exchange?",
      "explanation": "Installed applications can hold durable project access and run long jobs under operating-system scheduling. File access APIs and service workers recover parts of local continuity for web applications, but within browser permission, storage, event, and lifetime rules.",
      "targets": [
        "operating-system file access",
        "OS-scheduled background work",
        "File System Access API",
        "service workers"
      ],
      "reasons": {
        "operating-system file access": "An installed application can reopen an established local project through operating-system file facilities.",
        "OS-scheduled background work": "The operating system can continue a native job even when its main window is not in the foreground.",
        "File System Access API": "A web application can work with user-approved local files instead of requiring every operation to pass through a server.",
        "service workers": "A service worker can serve cached resources offline and handle certain event-driven tasks when the page is not active."
      }
    },
    {
      "id": "authority-and-control",
      "prompt": "Which concepts leave the browser or service operator with continuing control over code, access, storage, or lifetime?",
      "explanation": "A service operator normally chooses the deployed web version, while the browser decides how permissions, storage limits, process lifetime, and exposed capabilities are applied. The web distributes authority differently; convenience for access does not automatically mean control for the user.",
      "targets": [
        "server-side updates",
        "permission prompts",
        "origin storage quotas",
        "browser-controlled lifetime",
        "browser mediation"
      ],
      "reasons": {
        "server-side updates": "The operator can replace the served application without each user choosing to install that particular revision.",
        "permission prompts": "The browser decides how and when sensitive access may be requested, remembered, or revoked.",
        "origin storage quotas": "The browser limits and may manage how much origin-scoped storage a site can retain.",
        "browser-controlled lifetime": "The browser may throttle, suspend, or discard page and worker activity according to its own policies.",
        "browser mediation": "This bridge names the browser's continuing role between web code and local capabilities."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Continue from the web's canonical self-explanation to the interests and experiences it leaves less visible."
    },
    "entries": [
      {
        "id": "the-webs-bargain",
        "reason": "Examine who gained from browser delivery, who absorbed its costs, and which native powers were displaced.",
        "via": [
          "distribution",
          "browser mediation",
          "control"
        ]
      },
      {
        "id": "the-programmers-bargain",
        "reason": "Follow the same migration from platform capabilities into its effects on programming leverage and professional craft.",
        "via": [
          "abstraction",
          "components",
          "frameworks"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Why a browser asks permission",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "A shareable URL can launch a drawing editor across operating systems. The publisher can update it centrally, and the user can try it without a conventional installation. Opening a link also means running code selected by someone else. The browser mediates what that code may do through origin boundaries, permission prompts, storage limits and control over its lifetime.\n\nConsider saving a drawing. An installed editor may already have access to project files through the operating system. A browser editor can request access to a user-selected file through a supported File System Access API. The selected file, permission and browser implementation all matter. Saving data under the site's origin instead gives it a different lifetime and quota.\n\nSimilar distinctions apply to computation and devices. WebGPU exposes graphics computation, WebCodecs provides media primitives, and WebHID can mediate access to eligible peripherals. Service workers can respond to particular events, but the browser controls when they run. For each capability, ask who grants access, what resource the grant covers and how long the application can rely on it."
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
        "name": "Codex (GPT-6.2 Astra)",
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
      "puzzleId": "the-web-canon",
      "puzzleRevision": "fnv1a32:fcbff0ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:shareable URL": {
          "x": 236.27,
          "y": 219.08,
          "pinned": false
        },
        "term:zero-install launch": {
          "x": 111.57,
          "y": 300.26,
          "pinned": false
        },
        "term:server-side updates": {
          "x": 283.39,
          "y": 76.38,
          "pinned": false
        },
        "term:browser-based portability": {
          "x": 100.75,
          "y": 114,
          "pinned": false
        },
        "term:operating-system file access": {
          "x": 278.16,
          "y": 403.61,
          "pinned": false
        },
        "term:OS-scheduled background work": {
          "x": 419.82,
          "y": 577.66,
          "pinned": false
        },
        "term:vendor GPU interfaces": {
          "x": 218.42,
          "y": 597,
          "pinned": false
        },
        "term:native codec ecosystem": {
          "x": 619.11,
          "y": 527.61,
          "pinned": false
        },
        "term:dedicated control hardware": {
          "x": 494.03,
          "y": 372.59,
          "pinned": false
        },
        "term:same-origin sandbox": {
          "x": 557.97,
          "y": 193.94,
          "pinned": false
        },
        "term:permission prompts": {
          "x": 721.38,
          "y": 213.21,
          "pinned": false
        },
        "term:origin storage quotas": {
          "x": 665.82,
          "y": 51.67,
          "pinned": false
        },
        "term:browser-controlled lifetime": {
          "x": 468.71,
          "y": 23,
          "pinned": false
        },
        "term:File System Access API": {
          "x": 850.18,
          "y": 330.19,
          "pinned": false
        },
        "term:service workers": {
          "x": 775.63,
          "y": 476.88,
          "pinned": false
        },
        "term:WebGPU": {
          "x": 859.58,
          "y": 554.23,
          "pinned": false
        },
        "term:WebCodecs": {
          "x": 898.87,
          "y": 467.46,
          "pinned": false
        },
        "term:WebHID": {
          "x": 742.15,
          "y": 586.01,
          "pinned": false
        },
        "term:installation boundary": {
          "x": 88.15,
          "y": 472.63,
          "pinned": false
        },
        "term:untrusted code model": {
          "x": 388.03,
          "y": 211.42,
          "pinned": false
        },
        "term:browser mediation": {
          "x": 677.32,
          "y": 365.2,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4238.96,
        "score": 4238.96073228124
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:32:04.831Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-web-canon",
      "puzzleRevision": "fnv1a32:fcbff0ad",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 525,
          "y": 577.11,
          "pinned": false
        },
        "cluster:1": {
          "x": 209.47,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 218.89,
          "pinned": false
        },
        "cluster:3": {
          "x": 840.53,
          "y": 398,
          "pinned": false
        }
      },
      "bridges": {
        "term:installation boundary": {
          "x": 271.07,
          "y": 583.72,
          "pinned": false
        },
        "term:untrusted code model": {
          "x": 525,
          "y": 398,
          "pinned": false
        },
        "term:browser mediation": {
          "x": 756.31,
          "y": 234.91,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "shareable URL",
          "zero-install launch",
          "server-side updates",
          "browser-based portability"
        ],
        "cluster:1": [
          "operating-system file access",
          "OS-scheduled background work",
          "vendor GPU interfaces",
          "native codec ecosystem",
          "dedicated control hardware"
        ],
        "cluster:2": [
          "same-origin sandbox",
          "permission prompts",
          "origin storage quotas",
          "browser-controlled lifetime"
        ],
        "cluster:3": [
          "File System Access API",
          "service workers",
          "WebGPU",
          "WebCodecs",
          "WebHID"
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
        "totalLength": 359.0897357820642
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:32:07.935Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-web-canon",
      "puzzleRevision": "fnv1a32:fcbff0ad",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:shareable URL": {
          "x": 408.59,
          "y": 124.3
        },
        "term:zero-install launch": {
          "x": 623.71,
          "y": 60.15
        },
        "term:server-side updates": {
          "x": 666.86,
          "y": 22
        },
        "term:browser-based portability": {
          "x": 282.83,
          "y": 22
        },
        "term:operating-system file access": {
          "x": 621.18,
          "y": 400.06
        },
        "term:OS-scheduled background work": {
          "x": 851.8,
          "y": 22
        },
        "term:vendor GPU interfaces": {
          "x": 873.85,
          "y": 378.52
        },
        "term:native codec ecosystem": {
          "x": 870.7,
          "y": 198.93
        },
        "term:dedicated control hardware": {
          "x": 798,
          "y": 553.5
        },
        "term:same-origin sandbox": {
          "x": 493.38,
          "y": 361.68
        },
        "term:permission prompts": {
          "x": 405.88,
          "y": 598
        },
        "term:origin storage quotas": {
          "x": 227.84,
          "y": 598
        },
        "term:browser-controlled lifetime": {
          "x": 591.06,
          "y": 598
        },
        "term:File System Access API": {
          "x": 89.3,
          "y": 29.87
        },
        "term:service workers": {
          "x": 175.4,
          "y": 472.39
        },
        "term:WebGPU": {
          "x": 201.42,
          "y": 110.98
        },
        "term:WebCodecs": {
          "x": 48.35,
          "y": 452.53
        },
        "term:WebHID": {
          "x": 38.9,
          "y": 131.91
        },
        "term:installation boundary": {
          "x": 519.82,
          "y": 199.17
        },
        "term:untrusted code model": {
          "x": 448.43,
          "y": 278.65
        },
        "term:browser mediation": {
          "x": 292.98,
          "y": 361.68
        },
        "cluster:0": {
          "x": 483.82,
          "y": 22
        },
        "cluster:1": {
          "x": 751.32,
          "y": 245.04
        },
        "cluster:2": {
          "x": 426.05,
          "y": 480.08
        },
        "cluster:3": {
          "x": 130.25,
          "y": 270.14
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:32:10.333Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:32:02.623Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
