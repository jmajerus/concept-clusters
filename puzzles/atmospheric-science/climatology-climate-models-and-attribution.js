// Generated from content/puzzles/climatology-climate-models-and-attribution.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "climatology-climate-models-and-attribution",
  "title": "Simulating Earth's Climate — Model Hierarchy, Parameterization, and Attribution",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "climatology"
  },
  "info": {
    "text": "How climate models translate physical conservation laws across a hierarchy of complexity, approximate subgrid physics, evaluate biases against observations and paleoclimate, and attribute modern climate change.",
    "citations": [
      {
        "title": "Introduction to Climate Science, Chapters 7–8: Models and Impacts",
        "author": "Andreas Schmittner",
        "publisher": "Oregon State University",
        "year": "2018",
        "pages": "135–164",
        "url": "https://open.oregonstate.education/climatescience/"
      },
      {
        "title": "Chapter 3: Human Influence on the Climate System, in Climate Change 2021: The Physical Science Basis",
        "author": "Veronika Eyring et al. (IPCC AR6 WGI)",
        "publisher": "Cambridge University Press",
        "year": "2021",
        "pages": "423–552",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-3/"
      },
      {
        "title": "The Proportionality of Global Warming to Cumulative Carbon Emissions",
        "author": "H. Damon Matthews, Nathan P. Gillett, Peter A. Stott & Kirsten Zickfeld",
        "publisher": "Nature 459",
        "year": "2009",
        "pages": "829–832"
      },
      {
        "title": "Contribution of Antarctica to Past and Future Sea-Level Rise",
        "author": "Robert M. DeConto & David Pollard",
        "publisher": "Nature 531",
        "year": "2016",
        "pages": "591–597"
      },
      {
        "title": "Multistability and Critical Thresholds of the Greenland Ice Sheet",
        "author": "Alexander Robinson, Reinhard Calov & Andrey Ganopolski",
        "publisher": "Nature Climate Change 2",
        "year": "2012",
        "pages": "429–432"
      }
    ]
  },
  "clusters": [
    {
      "id": "physical-core-and-numerics",
      "name": "Physical Core and Forward Integration",
      "color": "teal",
      "fact": "Climate models synthesize physical theory in computer code by solving conservation laws for energy, momentum, and mass across three-dimensional grid boxes. Starting from initial and boundary conditions, forward time-stepping updates prognostic variables step by step without assimilating observations.",
      "terms": [
        "conservation laws",
        "grid boxes",
        "prognostic variables",
        "boundary conditions",
        "forward time-stepping"
      ],
      "seeds": [
        "conservation laws",
        "grid boxes"
      ],
      "termInfo": {
        "boundary conditions": {
          "text": "Prescribed external inputs that constrain a climate simulation, including top-of-atmosphere solar radiation, greenhouse-gas concentrations, mountain topography, and seafloor bathymetry.",
          "links": [
            {
              "href": "wiki:Boundary value problem"
            }
          ]
        },
        "conservation laws": {
          "text": "Budget equations enforcing conservation of energy (thermodynamics), momentum (Newton's laws with Coriolis rotation), and mass (air, water, and carbon) across the climate system.",
          "links": [
            {
              "href": "wiki:Conservation law"
            }
          ]
        },
        "forward time-stepping": {
          "text": "Advancing prognostic variables from one time step to the next solely from prior states and inter-box fluxes; finer grids and faster winds require smaller time steps for numerical stability.",
          "links": [
            {
              "href": "wiki:Courant–Friedrichs–Lewy condition"
            }
          ]
        },
        "grid boxes": {
          "text": "Discrete three-dimensional cells dividing the atmosphere and ocean (typically ~100–200 km wide and 20–30 layers deep in global models) across which advection exchanges heat, moisture, and momentum.",
          "links": [
            {
              "href": "wiki:General circulation model"
            }
          ]
        },
        "prognostic variables": {
          "text": "Core state quantities—such as air temperature, specific humidity, ocean salinity, and 3D wind or current velocities—computed forward in time inside every model grid box.",
          "links": [
            {
              "href": "wiki:Primitive equations"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Climate model",
            "label": "Climate model"
          },
          {
            "href": "https://open.oregonstate.education/climatescience/",
            "label": "Schmittner, Introduction to Climate Science (Ch. 7–8)"
          }
        ]
      }
    },
    {
      "id": "model-hierarchy",
      "name": "Hierarchy of Climate Models",
      "color": "blue",
      "fact": "No single simulation serves every scientific question, so climatologists work across a hierarchy of models trading spatial detail against run length—from zero- and one-dimensional energy balance and radiative-convective models to intermediate complexity models, coupled General Circulation Models, interactive-carbon Earth System Models, and nested regional climate models.",
      "terms": [
        "Energy Balance Model",
        "General Circulation Model",
        "radiative-convective model",
        "intermediate complexity model",
        "Earth System Model",
        "regional climate model"
      ],
      "seeds": [
        "Energy Balance Model",
        "General Circulation Model"
      ],
      "termInfo": {
        "Earth System Model": {
          "text": "A coupled 3D climate model extended with interactive biogeochemistry (land and ocean carbon cycles) so it can be driven directly by anthropogenic carbon emissions rather than prescribed CO₂ concentrations.",
          "links": [
            {
              "href": "wiki:Earth system science",
              "label": "Earth system science"
            }
          ]
        },
        "Energy Balance Model": {
          "text": "A zero-dimensional (global) or one-dimensional (latitudinal) model solving radiative energy budgets with simple diffusive heat transport to clarify core climate mechanisms rapidly.",
          "links": [
            {
              "href": "wiki:Climate model"
            }
          ]
        },
        "General Circulation Model": {
          "text": "A three-dimensional coupled atmosphere–ocean–land–sea-ice model resolving large-scale winds, ocean currents, and surface energy and water fluxes across the globe.",
          "links": [
            {
              "href": "wiki:General circulation model"
            }
          ]
        },
        "intermediate complexity model": {
          "text": "A simplified 2D or zonally averaged coupled model (EMIC) often incorporating biogeochemistry and ice sheets, computationally light enough to run for tens of thousands to millions of years.",
          "links": [
            {
              "href": "wiki:Climate model"
            }
          ]
        },
        "radiative-convective model": {
          "text": "A one-dimensional vertical atmospheric column model calculating wavelength-dependent radiative transfer paired with convective adjustment of the tropospheric lapse rate.",
          "links": [
            {
              "href": "wiki:Climate model"
            }
          ]
        },
        "regional climate model": {
          "text": "A finer-resolution dynamical model nested over a specific region to capture sharp topography and local climate, constrained at its edges by boundary conditions from a global model.",
          "links": [
            {
              "href": "wiki:Climate model"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:General circulation model",
            "label": "General circulation model"
          }
        ]
      }
    },
    {
      "id": "evaluation-and-uncertainty",
      "name": "Evaluation, Bias, and Ensembles",
      "color": "amber",
      "fact": "Before trusting climate projections, scientists evaluate models against modern observations, deep-ocean heat uptake, and ancient climates like the Last Glacial Maximum. Multi-model means outperform individual models, systematic biases expose unresolved physics, and observational uncertainty sets the benchmark ceiling for precipitation and clouds.",
      "terms": [
        "multi-model mean",
        "systematic model bias",
        "paleoclimate hindcasting",
        "observational uncertainty"
      ],
      "seeds": [
        "multi-model mean",
        "systematic model bias"
      ],
      "termInfo": {
        "multi-model mean": {
          "text": "The average across an ensemble of independent models (such as CMIP6), which generally agrees with observed surface temperatures within ~1 °C across most of Earth by canceling individual random errors.",
          "links": [
            {
              "href": "wiki:Coupled Model Intercomparison Project"
            }
          ]
        },
        "observational uncertainty": {
          "text": "Spread among independent observational datasets—especially for global precipitation and cloud radiative effects—setting a practical limit on how closely models can match measurements.",
          "links": [
            {
              "href": "wiki:Global surface temperature",
              "label": "Global surface temperature"
            }
          ]
        },
        "paleoclimate hindcasting": {
          "text": "Evaluating model skill on climates radically different from today, such as reproducing Last Glacial Maximum ~4–5 °C cooling, polar amplification, and land–sea temperature contrast.",
          "links": [
            {
              "href": "wiki:Paleoclimatology"
            }
          ]
        },
        "systematic model bias": {
          "text": "Recurring offsets shared across models—such as warm biases in coarse coastal upwelling zones or a double Intertropical Convergence Zone—pointing to unresolved grid-scale or cloud physics.",
          "links": [
            {
              "href": "wiki:Climate model"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Coupled Model Intercomparison Project",
            "label": "Coupled Model Intercomparison Project (CMIP)"
          }
        ]
      }
    },
    {
      "id": "attribution-scenarios-and-thresholds",
      "name": "Attribution, Projections, and Thresholds",
      "color": "magenta",
      "fact": "Validated climate models answer three applied questions: detection and attribution separates human-driven warming from natural forcings; Shared Socioeconomic Pathways map conditional future projections alongside committed change and cumulative carbon budgets; and threshold analyses identify nonlinear tipping points in ice sheets and ocean overturning.",
      "terms": [
        "detection and attribution",
        "Shared Socioeconomic Pathways",
        "committed climate change",
        "cumulative carbon budget",
        "tipping points"
      ],
      "seeds": [
        "detection and attribution",
        "Shared Socioeconomic Pathways"
      ],
      "termInfo": {
        "Shared Socioeconomic Pathways": {
          "text": "IPCC AR6 scenario framework (from SSP1-1.9 to SSP5-8.5) combining socioeconomic storylines with year-2100 radiative forcing levels to generate conditional climate projections rather than single predictions.",
          "links": [
            {
              "href": "wiki:Shared Socioeconomic Pathways"
            }
          ]
        },
        "committed climate change": {
          "text": "Unavoidable near-term warming and sea-level rise already baked into the climate system by past emissions and slow ocean heat uptake, causing mid-century trajectories to overlap across scenarios.",
          "links": [
            {
              "href": "wiki:Climate inertia"
            }
          ]
        },
        "cumulative carbon budget": {
          "text": "The near-linear relationship between total cumulative carbon emissions and global mean warming (~1 °C per 500 GtC), tying temperature targets directly to remaining allowable emissions.",
          "links": [
            {
              "href": "wiki:Carbon budget"
            }
          ]
        },
        "detection and attribution": {
          "text": "Using model ensembles forced with natural-only versus natural-plus-anthropogenic drivers to show whether observed warming is statistically unusual (detection) and establish human influence (attribution).",
          "links": [
            {
              "href": "wiki:Causes of climate change",
              "label": "Causes of climate change"
            }
          ]
        },
        "tipping points": {
          "text": "Critical climate thresholds—such as Greenland ice-sheet elevation–mass-balance collapse or West Antarctic grounding-line instability—beyond which change becomes rapid and practically irreversible.",
          "links": [
            {
              "href": "wiki:Tipping points in the climate system"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Causes of climate change",
            "label": "Causes of climate change"
          },
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-3/",
            "label": "IPCC AR6 WGI Ch. 3 — Human Influence on the Climate System"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "subgrid-parameterization",
      "term": "subgrid parameterization",
      "clusters": [
        0,
        2
      ],
      "fact": "Processes smaller than a model's grid boxes—such as individual clouds, convective updrafts, and ocean eddies—cannot be resolved explicitly and must be approximated through subgrid parameterization; imperfect parameterizations explain why climate models show larger biases in precipitation and clouds than in temperature.",
      "info": {
        "text": "Mathematical approximation representing unresolved subgrid processes (clouds, convection, turbulence, ocean eddies) as functions of resolved grid-box variables.",
        "links": [
          {
            "href": "wiki:Parametrization (atmospheric modeling)"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "grid boxes",
        "systematic model bias"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "model-coupler",
      "term": "model coupler",
      "clusters": [
        0,
        1
      ],
      "fact": "Because atmospheric, ocean, land, and ice components run on different spatial grids and time steps, a model coupler maps heat, water, carbon, and momentum fluxes conservatively between them—turning standalone physical codes into coupled General Circulation and Earth System Models.",
      "info": {
        "text": "Software layer that interpolates and maps energy, water, momentum, and carbon fluxes conservatively across mismatched atmosphere, ocean, land, and ice grids.",
        "links": [
          {
            "href": "wiki:Climate model"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "conservation laws",
        "General Circulation Model"
      ]
    },
    {
      "id": "equilibration-timescale",
      "term": "equilibration timescale",
      "clusters": [
        1,
        3
      ],
      "fact": "Because the deep ocean equilibrates over roughly a millennium and continental ice sheets over tens of thousands of years, most century-scale high-resolution GCMs omit interactive ice sheets while intermediate complexity models simulate millennial equilibration, committed sea-level rise, and ice-sheet tipping points.",
      "info": {
        "text": "Characteristic response time of each climate reservoir—seconds to days for air, ~1,000 years for the deep ocean, and tens of thousands of years for ice sheets—governing which models can simulate which long-term risks.",
        "links": [
          {
            "href": "wiki:Climate inertia"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "intermediate complexity model",
        "tipping points"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "internal-climate-variability",
      "term": "internal climate variability",
      "clusters": [
        2,
        3
      ],
      "fact": "Unforced year-to-year and decadal swings such as El Niño generate internal climate variability in single simulations; averaging across a multi-model mean filters out that natural noise so detection and attribution studies can isolate forced climate trends.",
      "info": {
        "text": "Natural unforced fluctuations arising inside the coupled ocean–atmosphere system (such as ENSO) even when external radiative forcings remain constant.",
        "links": [
          {
            "href": "wiki:Climate variability and change"
          }
        ]
      },
      "relationKind": "contrast",
      "idealTerms": [
        "multi-model mean",
        "detection and attribution"
      ]
    }
  ],
  "lenses": [
    {
      "id": "three-dimensional-dynamical-models",
      "prompt": "Which three model types in the hierarchy explicitly simulate three-dimensional atmospheric or coupled fluid circulation across grid boxes (rather than collapsing space into 0D, 1D, or zonally averaged simplifications)?",
      "explanation": "General Circulation Models, Earth System Models (coupled GCMs plus interactive biogeochemistry), and nested regional climate models all solve three-dimensional dynamical fluid equations across spatial grid boxes. Energy Balance Models (0D/1D), radiative-convective models (1D vertical), and intermediate complexity models (2D/zonally averaged) simplify spatial dimensions to trade detail for speed and run length.",
      "label": "3D dynamical models",
      "targets": [
        "General Circulation Model",
        "Earth System Model",
        "regional climate model"
      ],
      "reasons": {
        "Earth System Model": "Extends a full 3D coupled GCM with interactive land and ocean carbon cycles.",
        "General Circulation Model": "Solves full 3D atmosphere, ocean, land, and sea-ice dynamics on global grid boxes.",
        "regional climate model": "Solves high-resolution 3D dynamical equations over a bounded continental domain."
      }
    },
    {
      "id": "why-models-disagree-and-err",
      "prompt": "Which terms on the board name sources of uncertainty, natural noise, or structural error encountered when comparing climate model outputs against observations?",
      "explanation": "Even when conservation laws are exact, individual simulations depart from observations because subgrid parameterization introduces approximate parameters (especially for clouds and convection), systematic model bias reflects recurring structural errors (such as coarse upwelling zones or a double ITCZ), internal climate variability adds unforced year-to-year noise (like ENSO), and observational uncertainty limits agreement across rainfall and cloud datasets.",
      "label": "Sources of error & spread",
      "targets": [
        "subgrid parameterization",
        "systematic model bias",
        "observational uncertainty",
        "internal climate variability"
      ],
      "reasons": {
        "internal climate variability": "Unforced chaotic ocean–atmosphere fluctuations (like ENSO) that cause individual model runs to differ from a given observed year.",
        "observational uncertainty": "Spread across independent observational datasets—especially for precipitation and clouds—setting a benchmark ceiling.",
        "subgrid parameterization": "Uncertain empirical formulas approximating clouds, convection, and eddies smaller than a model's grid boxes.",
        "systematic model bias": "Persistent structural offsets shared across models, such as warm coastal upwelling biases or a double ITCZ."
      }
    },
    {
      "id": "separating-signal-from-noise",
      "prompt": "How do climatologists verify model skill and establish that recent warming is human-caused rather than natural fluctuation? Select the terms on the board that form that evaluation-and-attribution workflow.",
      "explanation": "Testing whether observed warming is human-caused combines the multi-model mean (canceling random single-model errors across CMIP ensembles), paleoclimate hindcasting (verifying model skill on out-of-sample states like the Last Glacial Maximum), internal climate variability (characterizing unforced natural swings in natural-only runs), and detection and attribution (comparing natural-only versus natural-plus-anthropogenic ensembles against observations).",
      "label": "Testing & attribution workflow",
      "targets": [
        "multi-model mean",
        "paleoclimate hindcasting",
        "internal climate variability",
        "detection and attribution"
      ],
      "reasons": {
        "detection and attribution": "Formally compares natural-only versus natural-plus-anthropogenic ensembles to detect unusual warming and attribute its cause.",
        "internal climate variability": "Quantifies the range of unforced natural swings that natural-only simulations produce without human forcing.",
        "multi-model mean": "Averages independent ensemble members to cancel random individual errors and reveal the forced signal.",
        "paleoclimate hindcasting": "Tests whether models reproduce radically different past climates like the Last Glacial Maximum before trusting attribution and projections."
      }
    },
    {
      "id": "slow-earth-system-futures",
      "prompt": "Which terms on the board capture why long-term climate outcomes reach beyond century-scale physical atmosphere runs—spanning interactive-carbon and millennial models, slow reservoir clocks, baked-in inertia, and irreversible thresholds?",
      "explanation": "Long-term climate trajectories extend far beyond century-scale atmospheric simulations: Earth System Models add interactive carbon feedbacks, intermediate complexity models run across tens of thousands of years, equilibration timescales (~1,000 years for the deep ocean; millennia for ice sheets) dictate reservoir lag, committed climate change captures already baked-in warming and sea-level rise, and tipping points mark irreversible thresholds in ice sheets and overturning circulation.",
      "label": "Long-term Earth system risks",
      "targets": [
        "Earth System Model",
        "intermediate complexity model",
        "equilibration timescale",
        "committed climate change",
        "tipping points"
      ],
      "reasons": {
        "Earth System Model": "Adds interactive land and ocean carbon cycles beyond physical atmosphere–ocean dynamics.",
        "committed climate change": "Near-term warming and sea-level rise already locked in by past emissions and slow ocean heat uptake.",
        "equilibration timescale": "Multi-century deep-ocean and multi-millennial ice-sheet adjustment clocks that outlast standard GCM runs.",
        "intermediate complexity model": "Simplified coupled model capable of running tens of thousands to millions of years to simulate slow ice-sheet and carbon evolution.",
        "tipping points": "Critical thresholds beyond which positive feedbacks drive practically irreversible transitions in ice sheets or circulation."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "climatology-energy-balance-and-feedbacks",
        "reason": "See the radiative transfer, forcing, and feedback equations that every Energy Balance and General Circulation Model solves."
      },
      {
        "id": "climatology-paleoclimate-and-ice-ages",
        "reason": "Explore the Last Glacial Maximum and 800,000-year paleoclimate records used to hindcast and evaluate climate model skill."
      },
      {
        "id": "climate-change-and-the-atmosphere",
        "reason": "Inspect the tropospheric warming, stratospheric cooling, moisture, and extreme-weather fingerprints projected by coupled models."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Simulating Earth's Climate",
    "summary": "How climate models solve physical conservation laws across a hierarchy of complexity, parameterize subgrid clouds and eddies, evaluate biases against observations and paleoclimate, and attribute human influence.",
    "estimatedMinutes": 7,
    "content": {
      "mediaType": "text/markdown",
      "text": "A climate model is not a statistical curve fit to past weather; it is a computer synthesis of fundamental physics. By discretizing the atmosphere, ocean, land, and cryosphere and stepping physical budget equations forward in time, models let climatologists run controlled experiments on Earth—testing what caused twentieth-century warming and mapping how different future emission pathways unfold.\r\n\r\n## From Conservation Laws to Forward Integration\r\n\r\nEvery dynamical climate model rests on **conservation laws**: energy conservation (thermodynamics), momentum conservation (Newton's laws on a rotating sphere, including the Coriolis force), and mass conservation for air, water, and carbon. To solve those equations numerically, the atmosphere and ocean are divided into three-dimensional **grid boxes**—typically ~100–200 km horizontally with 20 to 30 vertical levels in global centennial models. Inside each box, the code tracks **prognostic variables** such as temperature, specific humidity, ocean salinity, and three-dimensional velocity, exchanging them across box walls via advection.\r\n\r\nGiven initial states and prescribed **boundary conditions**—incident solar radiation, greenhouse-gas concentrations, mountain topography, and seafloor bathymetry—the model advances through **forward time-stepping**: computing fluxes between boxes, updating every prognostic variable at time t₂ from t₁ alone (without feeding in observations), and repeating. Numerical stability ties time-step length to fluid speed and grid size: fast winds require atmospheric time steps of seconds to minutes, slower ocean currents permit minutes to hours, and creeping ice sheets allow year-long steps.\r\n\r\n## A Hierarchy of Climate Models\r\n\r\nBecause finer resolution multiplies computing costs and petabyte storage demands, climatologists maintain a hierarchy of models matched to different questions:\r\n\r\n- An **Energy Balance Model** (0D global or 1D latitudinal) solves radiative energy budgets with simple diffusive meridional heat transport, clarifying core warming physics transparently.\r\n- A **radiative-convective model** resolves vertical atmospheric columns—ranging from benchmark wavelength-by-wavelength line-by-line codes to faster band models—pairing radiative transfer with convective lapse-rate adjustment.\r\n- An **intermediate complexity model** (EMIC) couples simplified 2D or zonally averaged ocean–atmosphere physics with biogeochemistry and land ice, running cheaply across tens of thousands to millions of years.\r\n- A **General Circulation Model** (GCM) simulates full 3D coupled atmosphere, ocean, land surface, and sea-ice dynamics. Because those components use different grids and time steps, a **model coupler** interpolates and maps surface heat, water, and momentum fluxes conservatively between them.\r\n- An **Earth System Model** (ESM) extends a coupled GCM with interactive land and ocean carbon cycles, allowing direct forcing by carbon emissions rather than prescribed CO₂ concentrations.\r\n- A **regional climate model** nests finer resolution over one continent to resolve steep mountain terrain, while inheriting large-scale boundary conditions (and any boundary biases) from a global model.\r\n\r\n## Subgrid Parameterization, Bias, and Model Evaluation\r\n\r\nProcesses smaller than a global grid box—individual cumulus clouds, convective updrafts, turbulence, and ocean eddies—cannot be resolved directly and must be approximated by **subgrid parameterization**: empirical formulas relating unresolved fluxes to resolved grid-box variables. Parameter values are never known perfectly, making cloud and convection parameterizations the primary source of spread in climate sensitivity and rainfall projections.\r\n\r\nModels are tested rigorously against modern observations, ocean heat-content trends, and **paleoclimate hindcasting** (such as reproducing Last Glacial Maximum ~4–5 °C cooling, polar amplification, and land–sea warming contrast). Averaging independent models across CMIP generations produces a **multi-model mean** that typically matches observed surface temperatures within ±1 °C across most of Earth. Persistent **systematic model bias**—such as warm biases in poorly resolved coastal upwelling zones or a double Intertropical Convergence Zone in the tropical Pacific—points directly to unresolved physics, while **observational uncertainty** across independent rainfall and cloud datasets defines the practical ceiling for evaluation.\r\n\r\n::: {.note .insight}\r\nClimate models simulate temperature and top-of-the-atmosphere outgoing longwave radiation with far higher skill than precipitation or shortwave cloud reflection—precisely because rainfall and clouds depend most heavily on subgrid parameterizations.\r\n:::\r\n\r\n## Attribution, Scenarios, and Thresholds\r\n\r\nValidated models answer three distinct applied questions. First, **detection and attribution** compares ensembles driven only by natural forcings (solar and volcanic cycles plus unforced **internal climate variability** like El Niño) against ensembles adding human greenhouse gases and aerosols: natural-only runs capture volcanic dips and year-to-year noise but fail completely to reproduce post-1970 warming, whereas natural-plus-anthropogenic runs match both the global trend and spatial fingerprints (Arctic amplification and stronger land warming).\r\n\r\nSecond, future runs are conditional *projections* rather than unconditional predictions because future emissions are unknown. IPCC AR6 frames them via **Shared Socioeconomic Pathways** (SSPs), pairing socioeconomic narratives with year-2100 radiative forcing—from rapid mitigation (SSP1-1.9 and SSP1-2.6) to fossil-fueled growth (SSP5-8.5). Even if emissions diverge sharply today, **committed climate change** from past emissions and slow ocean heat uptake keeps mid-century sea-level trajectories nearly identical across scenarios, while long-term warming scales almost linearly with a **cumulative carbon budget** (~1 °C per 500 GtC emitted).\r\n\r\nThird, because each reservoir has its own **equilibration timescale** (~1,000 years for the deep ocean; tens of thousands of years for continental ice sheets), century-scale GCMs rarely include interactive ice sheets. Dedicated ice-sheet and intermediate-complexity simulations reveal nonlinear **tipping points**: positive feedbacks such as Greenland's elevation–mass-balance feedback or West Antarctic ice-shelf buttressing loss and grounding-line retreat can trigger hysteresis and irreversible multi-meter sea-level rise unfolding over centuries to millennia once critical warming thresholds are crossed."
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
      "puzzleId": "climatology-climate-models-and-attribution",
      "puzzleRevision": "fnv1a32:ede7f589",
      "board": {
        "width": 1180,
        "height": 760
      },
      "nodes": {
        "term:conservation laws": {
          "x": 246.04,
          "y": 292.73,
          "pinned": false
        },
        "term:grid boxes": {
          "x": 373.45,
          "y": 254.46,
          "pinned": false
        },
        "term:prognostic variables": {
          "x": 294.83,
          "y": 135.59,
          "pinned": false
        },
        "term:boundary conditions": {
          "x": 95.35,
          "y": 350.53,
          "pinned": false
        },
        "term:forward time-stepping": {
          "x": 123.04,
          "y": 178.75,
          "pinned": false
        },
        "term:Energy Balance Model": {
          "x": 305.63,
          "y": 584.17,
          "pinned": false
        },
        "term:General Circulation Model": {
          "x": 385.8,
          "y": 412.21,
          "pinned": false
        },
        "term:radiative-convective model": {
          "x": 188.11,
          "y": 737,
          "pinned": false
        },
        "term:intermediate complexity model": {
          "x": 507.77,
          "y": 593.01,
          "pinned": false
        },
        "term:Earth System Model": {
          "x": 374.7,
          "y": 736.97,
          "pinned": false
        },
        "term:regional climate model": {
          "x": 115.15,
          "y": 551.76,
          "pinned": false
        },
        "term:multi-model mean": {
          "x": 645.69,
          "y": 199.85,
          "pinned": false
        },
        "term:systematic model bias": {
          "x": 566.17,
          "y": 343.88,
          "pinned": false
        },
        "term:paleoclimate hindcasting": {
          "x": 817,
          "y": 134.12,
          "pinned": false
        },
        "term:observational uncertainty": {
          "x": 648.04,
          "y": 23,
          "pinned": false
        },
        "term:detection and attribution": {
          "x": 856.53,
          "y": 536.32,
          "pinned": false
        },
        "term:Shared Socioeconomic Pathways": {
          "x": 941.56,
          "y": 737,
          "pinned": false
        },
        "term:committed climate change": {
          "x": 977.54,
          "y": 374.13,
          "pinned": false
        },
        "term:cumulative carbon budget": {
          "x": 1057.9,
          "y": 556.38,
          "pinned": false
        },
        "term:tipping points": {
          "x": 687.93,
          "y": 508.59,
          "pinned": false
        },
        "term:subgrid parameterization": {
          "x": 481.27,
          "y": 142.98,
          "pinned": false
        },
        "term:model coupler": {
          "x": 219.39,
          "y": 432.7,
          "pinned": false
        },
        "term:equilibration timescale": {
          "x": 704.16,
          "y": 672.35,
          "pinned": false
        },
        "term:internal climate variability": {
          "x": 768.47,
          "y": 340.27,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5057.24,
        "score": 5057.236695860166
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-27T12:36:41.566Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "climatology-climate-models-and-attribution",
      "puzzleRevision": "fnv1a32:ede7f589",
      "board": {
        "width": 1180,
        "height": 760
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 752.22,
          "y": 200.94,
          "pinned": false
        },
        "cluster:1": {
          "x": 981.64,
          "y": 465.48,
          "pinned": false
        },
        "cluster:2": {
          "x": 198.36,
          "y": 310.52,
          "pinned": false
        },
        "cluster:3": {
          "x": 427.78,
          "y": 575.06,
          "pinned": false
        }
      },
      "bridges": {
        "term:subgrid parameterization": {
          "x": 420.14,
          "y": 200.57,
          "pinned": false
        },
        "term:model coupler": {
          "x": 770.85,
          "y": 373.01,
          "pinned": false
        },
        "term:equilibration timescale": {
          "x": 701.41,
          "y": 503.6,
          "pinned": false
        },
        "term:internal climate variability": {
          "x": 157.86,
          "y": 507.08,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "conservation laws",
          "grid boxes",
          "prognostic variables",
          "boundary conditions",
          "forward time-stepping"
        ],
        "cluster:1": [
          "Energy Balance Model",
          "General Circulation Model",
          "radiative-convective model",
          "intermediate complexity model",
          "Earth System Model",
          "regional climate model"
        ],
        "cluster:2": [
          "multi-model mean",
          "systematic model bias",
          "paleoclimate hindcasting",
          "observational uncertainty"
        ],
        "cluster:3": [
          "detection and attribution",
          "Shared Socioeconomic Pathways",
          "committed climate change",
          "cumulative carbon budget",
          "tipping points"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "grid boxes",
          "boundary conditions",
          "forward time-stepping",
          "prognostic variables",
          "conservation laws"
        ],
        "cluster:1": [
          "Energy Balance Model",
          "General Circulation Model",
          "radiative-convective model",
          "regional climate model",
          "intermediate complexity model",
          "Earth System Model"
        ],
        "cluster:2": [
          "systematic model bias",
          "observational uncertainty",
          "paleoclimate hindcasting",
          "multi-model mean"
        ],
        "cluster:3": [
          "tipping points",
          "cumulative carbon budget",
          "Shared Socioeconomic Pathways",
          "detection and attribution",
          "committed climate change"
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
        "totalLength": 1358.4468088298665
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-29T07:43:35.585Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "climatology-climate-models-and-attribution",
      "puzzleRevision": "fnv1a32:ede7f589",
      "board": {
        "width": 1180,
        "height": 760
      },
      "nodes": {
        "term:conservation laws": {
          "x": 687.29,
          "y": 516.31
        },
        "term:grid boxes": {
          "x": 941.74,
          "y": 385.5
        },
        "term:prognostic variables": {
          "x": 1086.03,
          "y": 499.42
        },
        "term:boundary conditions": {
          "x": 1066.66,
          "y": 721.04
        },
        "term:forward time-stepping": {
          "x": 828.97,
          "y": 725.03
        },
        "term:Energy Balance Model": {
          "x": 582.67,
          "y": 726.03
        },
        "term:General Circulation Model": {
          "x": 527.89,
          "y": 594.15
        },
        "term:radiative-convective model": {
          "x": 108.88,
          "y": 725.03
        },
        "term:intermediate complexity model": {
          "x": 396.41,
          "y": 467.76
        },
        "term:Earth System Model": {
          "x": 87.67,
          "y": 518.23
        },
        "term:regional climate model": {
          "x": 266.62,
          "y": 538.27
        },
        "term:multi-model mean": {
          "x": 739.8,
          "y": 27.76
        },
        "term:systematic model bias": {
          "x": 759.73,
          "y": 356.5
        },
        "term:paleoclimate hindcasting": {
          "x": 933.3,
          "y": 26.99
        },
        "term:observational uncertainty": {
          "x": 1073.27,
          "y": 103.38
        },
        "term:detection and attribution": {
          "x": 560.08,
          "y": 29.98
        },
        "term:Shared Socioeconomic Pathways": {
          "x": 122.3,
          "y": 235.01
        },
        "term:committed climate change": {
          "x": 107.57,
          "y": 37.96
        },
        "term:cumulative carbon budget": {
          "x": 337.28,
          "y": 32.97
        },
        "term:tipping points": {
          "x": 174.73,
          "y": 341.42
        },
        "term:subgrid parameterization": {
          "x": 1065.45,
          "y": 306.11
        },
        "term:model coupler": {
          "x": 682.22,
          "y": 655.09
        },
        "term:equilibration timescale": {
          "x": 484.64,
          "y": 347.92
        },
        "term:internal climate variability": {
          "x": 668.02,
          "y": 150.64
        },
        "cluster:0": {
          "x": 896.26,
          "y": 569.91
        },
        "cluster:1": {
          "x": 347.29,
          "y": 668.18
        },
        "cluster:2": {
          "x": 898.23,
          "y": 218.6
        },
        "cluster:3": {
          "x": 398.07,
          "y": 204.85
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-29T07:43:26.752Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "auto",
    "savedAt": "2026-12-27T12:36:41.528Z"
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
