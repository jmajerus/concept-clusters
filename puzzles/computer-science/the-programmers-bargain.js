// Generated from content/puzzles/the-programmers-bargain.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "the-programmers-bargain",
  "title": "The Programmer's Bargain",
  "category": "science-technology-society",
  "categories": [
    "science-technology-society",
    "computer-science"
  ],
  "subcategories": {
    "science-technology-society": "technology-work-control"
  },
  "info": {
    "text": "How moving applications into the browser changed programming leverage, professional expertise, and the balance between domain design and delivery plumbing.",
    "links": [
      {
        "href": "wiki:Software engineering"
      }
    ]
  },
  "clusters": [
    {
      "id": "mature-application-leverage",
      "name": "Mature application leverage",
      "color": "teal",
      "fact": "Desktop RAD environments let programmers construct substantial interfaces from inspectable, reusable components whose behavior, configuration, and data connections were visible at design time.",
      "terms": [
        "visual form designer",
        "component palette",
        "property inspector",
        "design-time data binding"
      ],
      "seeds": [
        "visual form designer",
        "component palette"
      ],
      "termInfo": {
        "visual form designer": {
          "text": "A design surface where forms and controls can be placed, sized, aligned, and connected without manually coding every layout operation.",
          "links": [
            {
              "href": "wiki:Graphical user interface builder"
            }
          ]
        },
        "component palette": {
          "text": "An integrated catalogue of reusable visual and nonvisual components available for placement in an application.",
          "links": [
            {
              "href": "wiki:Software component"
            }
          ]
        },
        "property inspector": {
          "text": "A design-time panel for viewing and changing the typed properties and event connections of the selected component.",
          "links": [
            {
              "href": "wiki:Integrated development environment"
            }
          ]
        },
        "design-time data binding": {
          "text": "Connecting controls to datasets, fields, or data sources through design tools before the application runs.",
          "links": [
            {
              "href": "wiki:Data binding"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Rapid application development"
          }
        ]
      }
    },
    {
      "id": "object-oriented-craft",
      "name": "Object-oriented craft",
      "color": "blue",
      "fact": "Object-oriented analysis asked programmers to organize software around domain responsibilities, stable abstractions, encapsulated invariants, and recurring forms of collaboration.",
      "terms": [
        "domain model",
        "encapsulation",
        "inheritance",
        "design patterns"
      ],
      "seeds": [
        "encapsulation",
        "inheritance"
      ],
      "termInfo": {
        "domain model": {
          "text": "A representation of the meaningful entities, relationships, behavior, and rules within the problem domain.",
          "links": [
            {
              "href": "wiki:Domain model"
            }
          ]
        },
        "encapsulation": {
          "text": "Keeping state and behavior together behind an interface that protects internal representation and invariants.",
          "links": [
            {
              "href": "wiki:Encapsulation (computer programming)"
            }
          ]
        },
        "inheritance": {
          "text": "Defining a new class in terms of an existing class so selected structure and behavior can be reused or specialized.",
          "links": [
            {
              "href": "wiki:Inheritance (object-oriented programming)"
            }
          ]
        },
        "design patterns": {
          "text": "Named, reusable arrangements of responsibilities and collaborations for recurring software design problems.",
          "links": [
            {
              "href": "wiki:Software design pattern"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Object-oriented analysis and design"
          }
        ]
      }
    },
    {
      "id": "web-reconstruction-work",
      "name": "Web reconstruction work",
      "color": "amber",
      "fact": "Early web applications required programmers to reconstruct application continuity and interaction from documents, requests, style rules, scripts, and browser behavior that did not form a complete application environment.",
      "terms": [
        "hand-coded controls",
        "session state",
        "browser workarounds",
        "request plumbing"
      ],
      "seeds": [
        "session state",
        "browser workarounds"
      ],
      "termInfo": {
        "hand-coded controls": {
          "text": "Application controls assembled from markup, style rules, scripting, accessibility attributes, state, and event handling rather than supplied as one integrated component.",
          "links": [
            {
              "href": "wiki:Web widget"
            }
          ]
        },
        "session state": {
          "text": "Server- or client-maintained data used to preserve continuity across otherwise separate web requests.",
          "links": [
            {
              "href": "wiki:Session (computer science)"
            }
          ]
        },
        "browser workarounds": {
          "text": "Special-case code or styling used to compensate for differences, defects, or missing behavior in browser implementations.",
          "links": [
            {
              "href": "wiki:Cross-browser"
            }
          ]
        },
        "request plumbing": {
          "text": "Code that transports, validates, reconstructs, and synchronizes application data across client-server request boundaries.",
          "links": [
            {
              "href": "wiki:Request–response"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Web development"
          }
        ]
      }
    },
    {
      "id": "new-measures-of-competence",
      "name": "New measures of competence",
      "color": "magenta",
      "fact": "As delivery moved to the web, professional value shifted toward coordinating browsers, frameworks, client-server stacks, build systems, and deployment pipelines—often displacing older forms of application leverage.",
      "terms": [
        "cross-browser compatibility",
        "stack integration",
        "deployment automation",
        "framework fluency"
      ],
      "seeds": [
        "cross-browser compatibility",
        "framework fluency"
      ],
      "termInfo": {
        "cross-browser compatibility": {
          "text": "Making an application behave acceptably across browsers that differ in supported features, rendering, defaults, or implementation details.",
          "links": [
            {
              "href": "wiki:Cross-browser"
            }
          ]
        },
        "stack integration": {
          "text": "Coordinating the client, server, data, build, authentication, testing, and hosting layers needed by a web application.",
          "links": [
            {
              "href": "wiki:Solution stack"
            }
          ]
        },
        "deployment automation": {
          "text": "Automating the building, testing, packaging, configuration, and release of software into its operating environment.",
          "links": [
            {
              "href": "wiki:Continuous deployment"
            }
          ]
        },
        "framework fluency": {
          "text": "Practical mastery of a framework's component model, lifecycle, state rules, build conventions, and surrounding ecosystem.",
          "links": [
            {
              "href": "wiki:Web framework"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Web development"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "lost-leverage",
      "term": "lost leverage",
      "clusters": [
        0,
        2
      ],
      "fact": "Tasks once delegated to visual designers, component libraries, property systems, and integrated data tools returned as markup, styling, scripting, state management, and custom control behavior.",
      "info": {
        "text": "A reduction in the amount of finished behavior a programmer can obtain from one concept, component, or tool operation.",
        "links": [
          {
            "href": "wiki:Programming tool"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "visual form designer",
        "hand-coded controls"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "displaced-expertise",
      "term": "displaced expertise",
      "clusters": [
        1,
        3
      ],
      "fact": "Skills in domain modeling and component design remained valuable, but hiring and project success increasingly rewarded knowledge of changing browsers, delivery stacks, frameworks, and deployment conventions.",
      "info": {
        "text": "Knowledge that retains intellectual value while losing status or market demand because the surrounding platform changes.",
        "links": [
          {
            "href": "wiki:Technological change"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "domain model",
        "framework fluency"
      ]
    },
    {
      "id": "frameworks",
      "term": "frameworks",
      "clusters": [
        2,
        3
      ],
      "fact": "Web frameworks restored components, binding, routing, state management, and application structure, while making framework selection and continual ecosystem learning part of the programmer's burden.",
      "info": {
        "text": "Reusable application structure and conventions that supply capabilities not integrated into the underlying platform as one complete environment.",
        "links": [
          {
            "href": "wiki:Web framework"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "hand-coded controls",
        "framework fluency"
      ],
      "direction": {
        "kind": "outward"
      }
    }
  ],
  "lenses": [
    {
      "id": "reduce-incidental-work",
      "prompt": "Which concepts reduce routine construction or coordination work so programmers can operate at a higher level?",
      "explanation": "Integrated RAD tools, object-oriented encapsulation, and later frameworks all seek leverage by packaging recurring machinery. Their historical reputations differ, but each reduces work that would otherwise be repeated by individual programmers.",
      "targets": [
        "visual form designer",
        "component palette",
        "property inspector",
        "design-time data binding",
        "encapsulation",
        "frameworks"
      ],
      "reasons": {
        "visual form designer": "It replaces manual geometry and wiring with direct visual composition.",
        "component palette": "It makes reusable controls and services available as ready-made building blocks.",
        "property inspector": "It exposes configuration without requiring every setting to be expressed through handwritten code.",
        "design-time data binding": "It connects controls and data sources through inspectable tooling rather than repeated plumbing.",
        "encapsulation": "It packages state and behavior behind a stable interface.",
        "frameworks": "They supply recurring application structure that the underlying web platform does not provide as one integrated environment."
      }
    },
    {
      "id": "application-structure",
      "prompt": "Which concepts primarily help express application structure and reusable behavior rather than deployment mechanics?",
      "explanation": "These concepts help programmers represent responsibilities, reusable behavior, and application structure. Frameworks and component systems can support that work, although they may also introduce their own delivery conventions.",
      "targets": [
        "component palette",
        "domain model",
        "encapsulation",
        "inheritance",
        "design patterns",
        "frameworks"
      ],
      "reasons": {
        "component palette": "Reusable components embody behavior and interaction patterns as application building blocks.",
        "domain model": "It represents the entities, relationships, and rules of the problem being solved.",
        "encapsulation": "It keeps responsibilities and invariants together behind an interface.",
        "inheritance": "It can express families of related behavior through extension of an existing abstraction.",
        "design patterns": "Patterns provide reusable forms for recurring design problems.",
        "frameworks": "Frameworks supply large-scale application structure and extension points."
      }
    },
    {
      "id": "delivery-environment-work",
      "prompt": "Which concepts primarily concern making an application function across the web delivery environment?",
      "explanation": "This work is real and often difficult, but much of it concerns browsers, requests, build systems, servers, and deployment rather than the application's subject matter.",
      "targets": [
        "browser workarounds",
        "request plumbing",
        "cross-browser compatibility",
        "stack integration",
        "deployment automation",
        "framework fluency"
      ],
      "reasons": {
        "browser workarounds": "They compensate for differences or limitations in browser behavior.",
        "request plumbing": "It moves and reconstructs application data across stateless request boundaries.",
        "cross-browser compatibility": "It keeps behavior usable across differing browser implementations.",
        "stack integration": "It coordinates the client, server, data, build, and hosting layers.",
        "deployment automation": "It packages and releases the application through its operating infrastructure.",
        "framework fluency": "It is knowledge of the conventions and lifecycle of the chosen web ecosystem."
      }
    },
    {
      "id": "ecosystem-obsolescence",
      "prompt": "Which concepts explicitly name expertise tied to one generation of visual tooling, browser behavior, or framework conventions?",
      "explanation": "Expertise can lose market value because its surrounding toolchain disappears. That happened to visual RAD skills, but browser- and framework-specific knowledge can be equally perishable when implementations and ecosystems change.",
      "targets": [
        "visual form designer",
        "property inspector",
        "design-time data binding",
        "browser workarounds",
        "cross-browser compatibility",
        "framework fluency"
      ],
      "reasons": {
        "visual form designer": "Skill with a particular visual composition environment can be devalued when that environment ceases to be a common delivery target.",
        "property inspector": "Knowledge of a design-time property system depends on the component environment that exposes it.",
        "design-time data binding": "Its practical form depends strongly on the visual tools and data components of a particular development environment.",
        "browser workarounds": "Expertise in one generation of browser defects can vanish when implementations or compatibility layers change.",
        "cross-browser compatibility": "The specific knowledge required changes as browser engines, standards, and support baselines change.",
        "framework fluency": "Knowledge tied to a framework can depreciate rapidly when that ecosystem loses adoption or changes its conventions."
      }
    },
    {
      "id": "still-missing-or-fragmented",
      "prompt": "Which specific tools or recurring programmer tasks reveal that mainstream web development still lacks an integrated equivalent to mature desktop RAD environments?",
      "explanation": "Web tools have recreated reusable components, binding, visual builders, and sophisticated debugging in many separate products. Mainstream web development still lacks one stable, platform-wide environment that integrates visual construction, component configuration, data binding, application structure, and extension without requiring programmers to assemble and continually relearn the larger stack.",
      "targets": [
        "visual form designer",
        "component palette",
        "property inspector",
        "design-time data binding",
        "hand-coded controls",
        "framework fluency"
      ],
      "reasons": {
        "visual form designer": "Visual builders exist, but they are not a normal interoperable foundation of mainstream web application development.",
        "component palette": "Libraries are plentiful, yet remain divided by framework, design system, licensing model, and version.",
        "property inspector": "Browser tools inspect rendered elements, but do not generally offer one design-time object model for configuring complete application components.",
        "design-time data binding": "Modern binding is powerful but is usually expressed through framework-specific code and conventions rather than an integrated visual environment.",
        "hand-coded controls": "Routine controls still often require coordinating markup, styles, scripts, accessibility attributes, state, and event behavior.",
        "framework fluency": "Continual framework expertise is partly required because the underlying platform does not itself supply a complete coherent application environment."
      }
    }
  ],
  "relatedPuzzles": {
    "info": {
      "text": "Place changes in programming craft beside the web's institutional bargain and its canonical self-description."
    },
    "entries": [
      {
        "id": "the-webs-bargain",
        "reason": "Connect programmers' increased reconstruction work to the organizational rewards and user costs that drove the migration.",
        "via": [
          "cost shifting",
          "centralized deployment",
          "lost leverage"
        ]
      },
      {
        "id": "the-web-canon",
        "reason": "Compare the platform's progressive-capability narrative with what programmers still had to rebuild around it.",
        "via": [
          "web APIs",
          "browser mediation",
          "frameworks"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Building the same form twice",
    "estimatedMinutes": 2,
    "content": {
      "mediaType": "text/markdown",
      "text": "Imagine building an order form in a desktop rapid application development environment. A visual form designer lets you place a control from a component palette, edit its properties in an inspector and bind it to data before running the application. An experienced developer can spend time deciding which orders are valid. A domain model represents those rules, and encapsulation keeps them close to the code that maintains them.\n\nMove the form to an early web stack. A button press may now require request handling, reconstruction of session state and workarounds for browser differences. The order rules still matter, but delivering the same visible behavior can demand skills the desktop tools previously bundled into a component.\n\nFrameworks can restore some of that leverage by supplying standard controls and conventions. They also make framework fluency, stack integration and deployment automation valuable skills. The bargain is visible in the form itself. A feature that looks identical to its user can shift a developer's day from modeling an order to keeping the interface, server and deployment in agreement."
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
        "name": "Claude"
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
      "puzzleId": "the-programmers-bargain",
      "puzzleRevision": "fnv1a32:db6aff4c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:visual form designer": {
          "x": 476.68,
          "y": 434.34,
          "pinned": false
        },
        "term:component palette": {
          "x": 452.15,
          "y": 597,
          "pinned": false
        },
        "term:property inspector": {
          "x": 347.57,
          "y": 327.32,
          "pinned": false
        },
        "term:design-time data binding": {
          "x": 302.72,
          "y": 501.94,
          "pinned": false
        },
        "term:domain model": {
          "x": 692.47,
          "y": 172.9,
          "pinned": false
        },
        "term:encapsulation": {
          "x": 747.86,
          "y": 286.9,
          "pinned": false
        },
        "term:inheritance": {
          "x": 871.07,
          "y": 296.61,
          "pinned": false
        },
        "term:design patterns": {
          "x": 825.49,
          "y": 174.98,
          "pinned": false
        },
        "term:hand-coded controls": {
          "x": 649.73,
          "y": 408.9,
          "pinned": false
        },
        "term:session state": {
          "x": 713.56,
          "y": 543.32,
          "pinned": false
        },
        "term:browser workarounds": {
          "x": 815.41,
          "y": 434.84,
          "pinned": false
        },
        "term:request plumbing": {
          "x": 844.73,
          "y": 590.35,
          "pinned": false
        },
        "term:cross-browser compatibility": {
          "x": 364.09,
          "y": 138.29,
          "pinned": false
        },
        "term:stack integration": {
          "x": 187.08,
          "y": 79.26,
          "pinned": false
        },
        "term:deployment automation": {
          "x": 196.96,
          "y": 246.66,
          "pinned": false
        },
        "term:framework fluency": {
          "x": 495.4,
          "y": 270.85,
          "pinned": false
        },
        "term:lost leverage": {
          "x": 583.67,
          "y": 542.23,
          "pinned": false
        },
        "term:displaced expertise": {
          "x": 556.25,
          "y": 121.36,
          "pinned": false
        },
        "term:frameworks": {
          "x": 628.45,
          "y": 271.18,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3418.36,
        "score": 3418.36314864944
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:32:50.361Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "the-programmers-bargain",
      "puzzleRevision": "fnv1a32:db6aff4c",
      "board": {
        "width": 1050,
        "height": 780
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 254.65,
          "y": 398,
          "pinned": false
        },
        "cluster:1": {
          "x": 795.35,
          "y": 398,
          "pinned": false
        },
        "cluster:2": {
          "x": 525,
          "y": 227.64,
          "pinned": false
        },
        "cluster:3": {
          "x": 525,
          "y": 568.36,
          "pinned": false
        }
      },
      "bridges": {
        "term:lost leverage": {
          "x": 316.29,
          "y": 239.28,
          "pinned": false
        },
        "term:displaced expertise": {
          "x": 756.34,
          "y": 579.35,
          "pinned": false
        },
        "term:frameworks": {
          "x": 525,
          "y": 398,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "visual form designer",
          "component palette",
          "property inspector",
          "design-time data binding"
        ],
        "cluster:1": [
          "domain model",
          "encapsulation",
          "inheritance",
          "design patterns"
        ],
        "cluster:2": [
          "hand-coded controls",
          "session state",
          "browser workarounds",
          "request plumbing"
        ],
        "cluster:3": [
          "cross-browser compatibility",
          "stack integration",
          "deployment automation",
          "framework fluency"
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
        "totalLength": 334.3535160735958
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-10-08T00:32:53.185Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "the-programmers-bargain",
      "puzzleRevision": "fnv1a32:db6aff4c",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:visual form designer": {
          "x": 551.74,
          "y": 212.37
        },
        "term:component palette": {
          "x": 843.02,
          "y": 134.8
        },
        "term:property inspector": {
          "x": 883.3,
          "y": 289.71
        },
        "term:design-time data binding": {
          "x": 861.63,
          "y": 483.69
        },
        "term:domain model": {
          "x": 537.33,
          "y": 373.32
        },
        "term:encapsulation": {
          "x": 737.65,
          "y": 598
        },
        "term:inheritance": {
          "x": 481.22,
          "y": 598
        },
        "term:design patterns": {
          "x": 339.27,
          "y": 598
        },
        "term:hand-coded controls": {
          "x": 389.01,
          "y": 145.75
        },
        "term:session state": {
          "x": 201.49,
          "y": 141.88
        },
        "term:browser workarounds": {
          "x": 281.5,
          "y": 22
        },
        "term:request plumbing": {
          "x": 697.41,
          "y": 22
        },
        "term:cross-browser compatibility": {
          "x": 155.78,
          "y": 598
        },
        "term:stack integration": {
          "x": 73.55,
          "y": 433.21
        },
        "term:deployment automation": {
          "x": 101.17,
          "y": 265.23
        },
        "term:framework fluency": {
          "x": 412.21,
          "y": 308.5
        },
        "term:lost leverage": {
          "x": 699.24,
          "y": 162.65
        },
        "term:displaced expertise": {
          "x": 429.19,
          "y": 473.41
        },
        "term:frameworks": {
          "x": 279.39,
          "y": 239.23
        },
        "cluster:0": {
          "x": 705.2,
          "y": 340.54
        },
        "cluster:1": {
          "x": 601.85,
          "y": 515.5
        },
        "cluster:2": {
          "x": 522.56,
          "y": 22
        },
        "cluster:3": {
          "x": 249.19,
          "y": 401.84
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "overlaps": 0
      },
      "source": "auto",
      "savedAt": "2026-10-08T00:32:55.827Z"
    }
  },
  "board": {
    "sizeFactor": 1,
    "source": "auto",
    "savedAt": "2026-10-08T00:32:47.961Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
