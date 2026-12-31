// Generated from content/puzzles/climatology-energy-balance-and-feedbacks.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "climatology-energy-balance-and-feedbacks",
  "title": "Balancing the Planet's Heat — Radiation, Forcings, and Climate Feedbacks",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "climatology"
  },
  "info": {
    "text": "How Earth's top-of-atmosphere radiation balance sets global temperature, how external forcings knock that budget out of equilibrium, and how internal feedbacks determine climate sensitivity across timescales.",
    "citations": [
      {
        "title": "Introduction to Climate Science, Chapter 4: Theory",
        "author": "Andreas Schmittner",
        "publisher": "Oregon State University",
        "year": "2018",
        "pages": "52–79",
        "url": "https://open.oregonstate.education/climatescience/"
      },
      {
        "title": "Physical Geology, Chapter 19.1: What Makes the Climate Change?",
        "author": "Steven Earle",
        "publisher": "BCcampus",
        "year": "2015",
        "pages": "511–520",
        "url": "https://opentextbc.ca/geology/"
      },
      {
        "title": "Chapter 7: The Earth's Energy Budget, Climate Feedbacks, and Climate Sensitivity, in Climate Change 2021: The Physical Science Basis",
        "author": "Piers Forster et al. (IPCC AR6 WGI)",
        "publisher": "Cambridge University Press",
        "year": "2021",
        "pages": "923–1054",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/"
      },
      {
        "title": "Thermal Equilibrium of the Atmosphere with a Convective Adjustment",
        "author": "Syukuro Manabe & Robert F. Strickler",
        "publisher": "Journal of the Atmospheric Sciences 21(4)",
        "year": "1964",
        "pages": "361–385"
      },
      {
        "title": "An Assessment of Climate Feedbacks in Coupled Ocean–Atmosphere Models",
        "author": "Brian J. Soden & Isaac M. Held",
        "publisher": "Journal of Climate 19(14)",
        "year": "2006",
        "pages": "3354–3360"
      },
      {
        "title": "Earth's Global Energy Budget",
        "author": "Kevin E. Trenberth, John T. Fasullo & Jeffrey Kiehl",
        "publisher": "Bulletin of the American Meteorological Society 90(3)",
        "year": "2009",
        "pages": "311–324"
      }
    ]
  },
  "clusters": [
    {
      "id": "planetary-energy-budget",
      "name": "Planetary Energy Budget",
      "color": "teal",
      "fact": "Earth's baseline temperature is set by balancing incoming solar shortwave energy against reflected sunlight and outgoing thermal infrared emission. Without an infrared-absorbing atmosphere, Earth would radiate at a bare-rock equilibrium of about 255 K (−18 °C); greenhouse gases and clouds close much of the infrared spectrum outside the atmospheric window and lift the surface roughly 33 K warmer.",
      "terms": [
        "total solar irradiance",
        "planetary albedo",
        "emitted terrestrial radiation",
        "bare-rock emission temperature",
        "atmospheric window"
      ],
      "seeds": [
        "total solar irradiance",
        "planetary albedo"
      ],
      "termInfo": {
        "atmospheric window": {
          "text": "The relatively transparent infrared wavelength band around 8–12 μm through which thermal radiation from Earth's surface can escape directly to space without strong greenhouse-gas absorption.",
          "links": [
            {
              "href": "wiki:Atmospheric window"
            }
          ]
        },
        "bare-rock emission temperature": {
          "text": "The ~255 K (−18 °C) effective radiating temperature Earth would have without an infrared-absorbing atmosphere, where absorbed solar radiation equals blackbody thermal loss.",
          "links": [
            {
              "href": "wiki:Planetary equilibrium temperature"
            }
          ]
        },
        "emitted terrestrial radiation": {
          "text": "Thermal infrared radiation emitted to space by Earth's surface and atmosphere, scaling with the fourth power of absolute temperature under the Stefan–Boltzmann law.",
          "links": [
            {
              "href": "wiki:Outgoing longwave radiation"
            }
          ]
        },
        "planetary albedo": {
          "text": "The fraction of incoming solar radiation (~0.30 for Earth) reflected directly back to space by clouds, snow, ice, aerosols, and bright surfaces without warming the planet.",
          "links": [
            {
              "href": "wiki:Albedo"
            }
          ]
        },
        "total solar irradiance": {
          "text": "The incoming solar power (~1,361–1,370 W/m²) crossing a plane perpendicular to the Sun's rays; averaged over Earth's spherical surface, it supplies about 340–342 W/m² at the top of the atmosphere.",
          "links": [
            {
              "href": "wiki:Solar irradiance"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Earth's energy budget",
            "label": "Earth's energy budget"
          },
          {
            "href": "https://open.oregonstate.education/climatescience/",
            "label": "Schmittner, Introduction to Climate Science (Ch. 4)"
          }
        ]
      }
    },
    {
      "id": "external-climate-drivers",
      "name": "External Climate Drivers",
      "color": "blue",
      "fact": "External agents perturb Earth's radiative balance either by trapping more outgoing infrared radiation or by changing how much incoming sunlight is supplied or reflected. Over the industrial era, rising greenhouse gases dominate the net positive forcing, partly offset by cooling from anthropogenic aerosols, while explosive volcanic eruptions impose sharp multi-year cooling spikes and solar cycles contribute much smaller variations.",
      "terms": [
        "greenhouse gas forcing",
        "volcanic sulfate aerosols",
        "aerosol direct effect",
        "aerosol indirect effect",
        "solar irradiance variability",
        "land-use albedo change"
      ],
      "seeds": [
        "greenhouse gas forcing",
        "volcanic sulfate aerosols"
      ],
      "termInfo": {
        "aerosol direct effect": {
          "text": "Negative radiative forcing caused when suspended natural or industrial aerosol particles directly scatter and reflect incoming sunlight back to space.",
          "links": [
            {
              "href": "wiki:Aerosol"
            }
          ]
        },
        "aerosol indirect effect": {
          "text": "Cooling caused when aerosol particles act as cloud condensation nuclei, creating more numerous, smaller cloud droplets that make clouds brighter and longer-lived.",
          "links": [
            {
              "href": "wiki:Twomey effect"
            }
          ]
        },
        "greenhouse gas forcing": {
          "text": "Positive radiative forcing from rising infrared-absorbing gases such as CO₂ and CH₄; CO₂ forcing rises logarithmically (~3.7 W/m² per doubling) as central absorption bands saturate and line wings broaden.",
          "links": [
            {
              "href": "wiki:Greenhouse gas"
            }
          ]
        },
        "land-use albedo change": "Surface radiative forcing caused when deforestation, agriculture, or urbanization changes how much incoming sunlight the land surface reflects back to space.",
        "solar irradiance variability": {
          "text": "Small natural radiative forcing (~0.25 W/m² across the 11-year sunspot cycle or since the Maunder Minimum) arising from changes in the Sun's radiative output.",
          "links": [
            {
              "href": "wiki:Solar cycle",
              "label": "Solar cycle"
            }
          ]
        },
        "volcanic sulfate aerosols": {
          "text": "Episodic negative radiative forcing (up to −3 to −4 W/m² for 1–3 years) when explosive eruptions inject sulfur dioxide into the stratosphere, where it oxidizes into sunlight-reflecting sulfuric acid droplets.",
          "links": [
            {
              "href": "wiki:Volcanic winter",
              "label": "Volcanic winter"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/",
            "label": "IPCC AR6 WGI Ch. 7 — Earth's Energy Budget, Climate Feedbacks, and Climate Sensitivity"
          }
        ]
      }
    },
    {
      "id": "climate-feedbacks",
      "name": "Climate Feedbacks",
      "color": "amber",
      "fact": "Internal climate feedbacks modify an initial temperature change by amplifying it (positive feedbacks) or damping it (negative feedbacks). The Planck and lapse-rate feedbacks stabilize the planet by shedding more thermal infrared energy as temperatures rise, whereas ice-albedo, water-vapor, and slower permafrost carbon feedbacks amplify warming, and cloud feedbacks remain the largest source of uncertainty.",
      "terms": [
        "Planck feedback",
        "ice-albedo feedback",
        "lapse-rate feedback",
        "cloud feedback",
        "permafrost carbon feedback"
      ],
      "seeds": [
        "Planck feedback",
        "ice-albedo feedback"
      ],
      "termInfo": {
        "Planck feedback": {
          "text": "Earth's primary stabilizing negative feedback (~−3.2 W/m²/K): warmer bodies emit substantially more thermal radiation (T⁴), shedding excess heat to space and preventing runaway warming.",
          "links": [
            {
              "href": "wiki:Stefan–Boltzmann law"
            }
          ]
        },
        "cloud feedback": {
          "text": "Changes in cloud cover, altitude, and optical properties under warming—balancing low-cloud solar reflection against high-cloud infrared trapping—representing the single largest uncertainty in climate sensitivity.",
          "links": [
            {
              "href": "wiki:Cloud feedback"
            }
          ]
        },
        "ice-albedo feedback": {
          "text": "A positive feedback in which warming melts bright snow and sea ice (albedo 0.7–0.9), exposing dark ocean or land (albedo <0.1) that absorbs more sunlight and drives further warming.",
          "links": [
            {
              "href": "wiki:Ice–albedo feedback"
            }
          ]
        },
        "lapse-rate feedback": {
          "text": "A negative feedback in the global mean: enhanced tropical moist convection warms the upper troposphere more than the surface, increasing thermal emission to space from higher altitudes.",
          "links": [
            {
              "href": "wiki:Lapse rate"
            }
          ]
        },
        "permafrost carbon feedback": {
          "text": "A slower positive biogeochemical feedback in which thawing frozen Arctic soils decompose stored organic matter into additional CO₂ and CH₄ over decades to centuries.",
          "links": [
            {
              "href": "wiki:Permafrost carbon cycle"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Climate change feedbacks",
            "label": "Climate change feedbacks"
          }
        ]
      }
    },
    {
      "id": "climate-sensitivity-and-response",
      "name": "Sensitivity and Equilibrium Response",
      "color": "magenta",
      "fact": "How much Earth warms for a given radiative forcing depends on which reservoirs have had time to adjust. Near-term warming lags while the deep ocean absorbs heat; fast atmospheric feedbacks set equilibrium climate sensitivity (~3 °C per CO₂ doubling); slower ice-sheet and carbon adjustments yield a larger Earth system sensitivity; and strong positive feedbacks can create history-dependent climate hysteresis.",
      "terms": [
        "equilibrium climate sensitivity",
        "transient climate response",
        "Earth system sensitivity",
        "climate hysteresis"
      ],
      "seeds": [
        "equilibrium climate sensitivity",
        "transient climate response"
      ],
      "termInfo": {
        "Earth system sensitivity": {
          "text": "The larger, multi-century to millennial global warming response to doubled CO₂ once slow feedbacks—continental ice sheets, vegetation shifts, and long-term carbon-cycle releases—also adjust.",
          "links": [
            {
              "href": "wiki:Climate sensitivity"
            }
          ]
        },
        "climate hysteresis": {
          "text": "History-dependent behavior in which a climate system can occupy two different states under the same forcing—such as an ice-covered versus ice-free planet—so reversing a shift requires pushing forcing past a different threshold.",
          "links": [
            {
              "href": "wiki:Tipping points in the climate system"
            }
          ]
        },
        "equilibrium climate sensitivity": {
          "text": "The long-term global mean surface warming (best estimate ~3 °C; likely 2.5–4 °C) after atmospheric CO₂ doubles and all fast physical feedbacks reach radiative equilibrium.",
          "links": [
            {
              "href": "wiki:Climate sensitivity"
            }
          ]
        },
        "transient climate response": {
          "text": "The smaller, near-term global surface warming observed at the point of CO₂ doubling (in a 1%-per-year increase) while the deep ocean is still actively absorbing heat.",
          "links": [
            {
              "href": "wiki:Climate sensitivity"
            }
          ]
        }
      },
      "info": {
        "links": [
          {
            "href": "wiki:Climate sensitivity",
            "label": "Climate sensitivity"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "radiative-forcing",
      "term": "radiative forcing",
      "clusters": [
        1,
        0
      ],
      "fact": "External climate drivers act on Earth's energy budget by imposing a radiative forcing—the initial top-of-atmosphere change in net radiative flux (W/m²) before surface temperatures adjust. Positive forcing adds heat to the climate system; negative forcing removes it.",
      "info": {
        "text": "Initial top-of-atmosphere radiative flux imbalance (ΔF, in W/m²) produced by a change in an external driver with everything else held fixed.",
        "links": [
          {
            "href": "wiki:Radiative forcing"
          }
        ]
      },
      "relationKind": "dynamic",
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 0
      }
    },
    {
      "id": "radiative-convective-equilibrium",
      "term": "radiative-convective equilibrium",
      "clusters": [
        0,
        2
      ],
      "fact": "Radiation alone would leave Earth's surface far hotter and its upper troposphere far colder than observed; vertical convection carries sensible and latent heat aloft, coupling Earth's surface energy budget directly to the lapse-rate and cloud feedbacks.",
      "info": {
        "text": "Joint vertical balance of radiative transfer and convective sensible/latent heat transport that sets tropospheric temperature structure.",
        "links": [
          {
            "href": "wiki:Atmospheric convection"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "emitted terrestrial radiation",
        "lapse-rate feedback"
      ]
    },
    {
      "id": "net-feedback-parameter",
      "term": "net feedback parameter",
      "clusters": [
        2,
        3
      ],
      "fact": "Summing all individual fast radiative feedback parameters yields the net feedback parameter (γ), which must remain negative to prevent a runaway climate and directly sets equilibrium climate sensitivity via ΔT = −ΔF / γ.",
      "info": {
        "text": "Sum of individual top-of-atmosphere radiative feedback parameters (γ, in W/m²/K); dividing forcing by −γ yields the equilibrium warming.",
        "links": [
          {
            "href": "wiki:Climate change feedbacks",
            "label": "Climate change feedbacks"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Planck feedback",
        "equilibrium climate sensitivity"
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    },
    {
      "id": "ocean-heat-uptake",
      "term": "ocean heat uptake",
      "clusters": [
        0,
        3
      ],
      "fact": "Because the oceans absorb over 90% of Earth's top-of-atmosphere energy imbalance and mix heat slowly into the deep sea, surface warming lags decades to centuries behind full equilibrium—explaining why transient climate response is lower than equilibrium climate sensitivity.",
      "info": {
        "text": "Transfer of excess planetary heat from the atmosphere and mixed layer into the deep ocean, delaying full thermal equilibration for centuries.",
        "links": [
          {
            "href": "wiki:Ocean heat content"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        null,
        "transient climate response"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "stabilizing-negative-feedbacks",
      "prompt": "Which two internal climate feedbacks act as stabilizers (negative feedbacks) that damp an initial warming by increasing outgoing thermal radiation to space?",
      "explanation": "Both the Planck feedback and the lapse-rate feedback are negative (stabilizing) feedbacks that increase outgoing thermal infrared radiation to space as the climate warms—Planck via the fourth-power Stefan–Boltzmann emission law and lapse-rate via enhanced upper-tropospheric warming in the tropics. Ice-albedo and permafrost carbon feedbacks are positive amplifiers, cloud feedback is likely net positive and uncertain in magnitude, and aerosols are external forcings rather than internal feedbacks.",
      "label": "Stabilizing feedbacks",
      "targets": [
        "Planck feedback",
        "lapse-rate feedback"
      ],
      "reasons": {
        "Planck feedback": "Warmer temperatures increase outgoing longwave emission sharply (T⁴), providing Earth's strongest negative feedback (~−3.2 W/m²/K).",
        "lapse-rate feedback": "Enhanced moist convection warms the upper troposphere more than the surface, allowing the atmosphere to radiate more infrared energy to space."
      }
    },
    {
      "id": "shortwave-forcing-agents",
      "prompt": "Which external forcing agents alter Earth's energy budget primarily by scattering or reflecting incoming solar radiation rather than absorbing outgoing infrared radiation or changing solar output?",
      "explanation": "Volcanic sulfate aerosols, the aerosol direct effect, the aerosol indirect effect (brighter clouds), and land-use albedo change all perturb Earth's energy budget primarily by altering how much incoming shortwave sunlight is scattered or reflected back to space. Greenhouse gas forcing acts on outgoing longwave infrared radiation, and solar irradiance variability changes the Sun's output before light reaches Earth.",
      "label": "Reflective forcings",
      "targets": [
        "volcanic sulfate aerosols",
        "aerosol direct effect",
        "aerosol indirect effect",
        "land-use albedo change"
      ],
      "reasons": {
        "aerosol direct effect": "Suspended aerosol particles scatter incoming solar radiation directly back to space.",
        "aerosol indirect effect": "Aerosols act as cloud condensation nuclei, increasing droplet count and cloud reflectivity.",
        "land-use albedo change": "Converting dark forest to brighter cropland or pasture increases surface reflection of incoming sunlight.",
        "volcanic sulfate aerosols": "Stratospheric sulfuric acid droplets formed from volcanic SO₂ reflect sunlight back to space for one to three years."
      }
    },
    {
      "id": "fast-radiative-feedbacks",
      "prompt": "Which terms on the board represent the four fast physical feedbacks whose combined radiative parameters determine equilibrium climate sensitivity (excluding slow biogeochemical carbon feedbacks)?",
      "explanation": "Equilibrium climate sensitivity (ECS) includes the four fast physical feedbacks—Planck, lapse-rate, ice-albedo, and cloud (along with water vapor)—whose radiative parameters sum to the net feedback parameter γ. Permafrost carbon release operates over decades to centuries as a slow biogeochemical feedback and is counted in Earth system sensitivity rather than fast-feedback ECS.",
      "label": "Fast radiative feedbacks",
      "targets": [
        "Planck feedback",
        "lapse-rate feedback",
        "ice-albedo feedback",
        "cloud feedback"
      ],
      "reasons": {
        "Planck feedback": "Immediate thermal emission response (~−3.2 W/m²/K) forming the baseline negative term in γ.",
        "cloud feedback": "Fast adjustment of cloud cover, height, and optical properties—the largest uncertainty in γ.",
        "ice-albedo feedback": "Rapid cryosphere reflectivity response from snow cover and sea ice retreat.",
        "lapse-rate feedback": "Fast adjustment of the tropospheric vertical temperature profile coupled to moist convection."
      }
    },
    {
      "id": "transient-vs-equilibrium",
      "prompt": "Which terms on the board separate near-term warming while the deep ocean is still absorbing heat from full fast-feedback equilibrium warming?",
      "explanation": "Because ocean heat uptake stores over 90% of Earth's top-of-atmosphere energy imbalance in the deep sea, surface warming lags decades to centuries behind the full fast-feedback response. Transient climate response measures warming while deep-ocean heat uptake is still active; equilibrium climate sensitivity measures the larger warming reached once ocean heat uptake stops and fast feedbacks equilibrate. Earth system sensitivity goes beyond fast feedbacks to include millennial ice-sheet and carbon adjustments.",
      "label": "Ocean lag and equilibrium",
      "targets": [
        "ocean heat uptake",
        "transient climate response",
        "equilibrium climate sensitivity"
      ],
      "reasons": {
        "equilibrium climate sensitivity": "Captures the full fast-feedback warming reached only after the deep ocean equilibrates and ocean heat uptake drops to zero.",
        "ocean heat uptake": "The physical transfer of excess energy into the deep ocean that creates the decades-to-centuries lag between forcing and equilibrium.",
        "transient climate response": "Captures near-term warming at CO₂ doubling while the deep ocean is still actively absorbing heat."
      }
    },
    {
      "id": "albedo-across-roles",
      "prompt": "Which three terms on the board explicitly involve albedo—spanning Earth's baseline reflectivity, an external surface-reflectivity forcing, and an internal reflectivity feedback?",
      "explanation": "The same physical property—albedo, or solar reflectivity—appears in three distinct roles across the climate system: planetary albedo sets Earth's baseline reflected sunlight (~30%), land-use albedo change acts as an external surface forcing when forests become brighter cropland or pasture, and ice-albedo feedback acts as an internal amplifying feedback as warming melts reflective snow and sea ice. Aerosol forcings act in the atmosphere rather than through surface reflectivity.",
      "label": "Albedo across roles",
      "targets": [
        "planetary albedo",
        "land-use albedo change",
        "ice-albedo feedback"
      ],
      "reasons": {
        "ice-albedo feedback": "An internal positive feedback in which warming melts snow and sea ice, lowering surface albedo and boosting solar absorption.",
        "land-use albedo change": "An external radiative forcing caused when land-cover conversion alters surface reflectivity.",
        "planetary albedo": "The baseline planetary parameter (~0.30) measuring the fraction of incoming sunlight reflected back to space."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "climatology-paleoclimate-and-ice-ages",
        "reason": "See how ice cores, ocean sediments, and orbital cycles test these radiative forcings and feedbacks across 800,000 years of ice ages."
      },
      {
        "id": "climatology-climate-models-and-attribution",
        "reason": "See how climate models turn these energy-balance equations and feedback parameters into simulations that attribute modern warming and project future climates."
      },
      {
        "id": "earths-atmosphere",
        "reason": "Review the atmospheric layers, dry-air gases, and radiation interactions that sit underneath Earth's top-of-atmosphere energy budget."
      },
      {
        "id": "climate-change-and-the-atmosphere",
        "reason": "Follow how a positive planetary energy imbalance reshapes atmospheric moisture, vertical temperature structure, and weather extremes."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Balancing the Planet's Heat",
    "summary": "How incoming sunlight, planetary albedo, greenhouse optical thickness, radiative forcings, internal feedbacks, and ocean heat uptake combine to set Earth's temperature and climate sensitivity.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Earth's climate begins with a conservation law: energy flowing in from the Sun must, in the long run, be matched by energy leaving for space. When those two streams balance, global average temperature holds steady. When an external change disturbs the balance, the planet warms or cools until outgoing radiation catches up—but *how much* it warms, and *how fast*, depends on a chain of radiative physics, convective heat transport, internal feedbacks, and deep-ocean heat storage.\r\n\r\n## The Planetary Energy Budget and the Bare-Rock Paradox\r\n\r\nAt the top of Earth's atmosphere, incoming sunlight arrives at a power density called **total solar irradiance** (about 1,361–1,370 W/m² on a flat disc facing the Sun). Because Earth is a rotating sphere with four times the surface area of its circular cross-section, the globally averaged incoming flux is one-fourth as large, roughly 340–342 W/m². Not all of that light warms the planet: bright clouds, snow, ice, aerosols, and desert sands reflect roughly 30 percent directly back to space—Earth's **planetary albedo**—leaving about 240 W/m² of absorbed solar shortwave radiation.\r\n\r\nTo stay in steady state, Earth must shed an equal 240 W/m² of **emitted terrestrial radiation** in the thermal infrared. Because a blackbody's emission scales with the fourth power of absolute temperature under the Stefan–Boltzmann law (F = εσT⁴), balancing 240 W/m² yields a **bare-rock emission temperature** of 255 K (−18 °C)—cold enough to freeze the oceans solid. Yet Earth's actual average surface temperature is roughly 288 K (+15 °C). The 33-kelvin gap exists because Earth's atmosphere is mostly transparent to shortwave sunlight but strongly opaque to outgoing thermal infrared everywhere outside a narrow **atmospheric window** near 8–12 μm. Greenhouse gases and clouds absorb upward infrared radiation and re-emit it in all directions, sending more downward infrared energy to the surface than the surface absorbs directly from the Sun. Adding more absorbing gas increases atmospheric optical thickness, lifting the effective altitude of emission to colder layers and requiring the surface to warm further to restore top-of-atmosphere balance.\r\n\r\nAt the same time, radiation alone would produce a scorching surface and an excessively cold upper troposphere. As Syukuro Manabe and Robert Strickler demonstrated in 1964, real tropospheric temperatures sit in **radiative-convective equilibrium**: warm, moist surface air rises, carrying sensible and latent heat upward where condensation warms the air aloft and couples Earth's energy budget directly to its water cycle.\r\n\r\n::: {.note .insight}\r\nEarth's surface does not sit at the 255 K effective radiating temperature of the planet as a whole. That 255 K temperature lives high in the troposphere, where outgoing infrared finally escapes to space; the surface beneath is insulated by greenhouse-gas optical thickness and regulated vertically by moist convection.\r\n:::\r\n\r\n## External Drivers and Radiative Forcing\r\n\r\nTo compare completely different causes of climate change on one scale, climatologists measure **radiative forcing** (ΔF, in W/m²): the initial imbalance imposed on top-of-atmosphere radiative fluxes by a change in one external driver while temperatures are still held fixed. Positive forcing warms the planet; negative forcing cools it.\r\n\r\n- **Greenhouse gas forcing** is positive and dominates industrial-era climate change. Because the central absorption bands of CO₂ (around 15 μm) are already largely saturated, additional CO₂ acts mainly by broadening the wings of those bands, making its forcing rise logarithmically—roughly +3.7 W/m² for each doubling of concentration. Methane absorbs strongly per molecule in less-saturated bands around 8 μm, though its atmospheric lifetime (~10 years) is far shorter than carbon dioxide's.\r\n- **Aerosols** generally impose negative (cooling) forcing through two distinct mechanisms. In the **aerosol direct effect**, suspended particles scatter incoming sunlight back to space; in the **aerosol indirect effect**, those particles serve as cloud condensation nuclei, creating more numerous, smaller cloud droplets that make clouds brighter and longer-lived. Explosive eruptions inject sulfur dioxide into the stratosphere, where **volcanic sulfate aerosols** can impose sharp −3 to −4 W/m² cooling pulses lasting one to three years before settling out.\r\n- **Solar irradiance variability** across the 11-year sunspot cycle or since the seventeenth-century Maunder Minimum produces a much smaller forcing of roughly 0.25 W/m², while **land-use albedo change** alters surface reflectivity when forests are cleared for brighter cropland or pasture.\r\n\r\n## Internal Feedbacks: Stabilizers, Amplifiers, and Uncertainties\r\n\r\nA forcing nudges Earth's temperature, and the warming planet responds through internal feedbacks that either damp or amplify the initial nudge:\r\n\r\n- The **Planck feedback** (~−3.2 W/m²/K) is Earth's bedrock stabilizer. Because thermal emission grows as T⁴, warming rapidly increases outgoing infrared loss to space. With Planck feedback alone, a CO₂ doubling (+3.7 W/m²) would raise global temperature by only about 1 K.\r\n- The **lapse-rate feedback** is also negative in the global mean: in a warmer, moister tropics, rising air releases more latent heat aloft, warming the upper troposphere faster than the surface and radiating extra infrared to space. Because both water-vapor growth and lapse-rate change stem from moist thermodynamics, climate models constrain their combined sum much more tightly than either term alone.\r\n- The **ice-albedo feedback** is strongly positive: melting bright snow and sea ice (albedo 0.7–0.9) exposes dark ocean or land (albedo below 0.1), boosting absorbed sunlight and accelerating warming.\r\n- The **cloud feedback** remains the largest source of uncertainty in climate projections because low clouds primarily cool by reflecting sunlight while high, cold clouds primarily warm by trapping infrared; current assessments find the net cloud feedback is likely positive.\r\n- Over decades to centuries, thawing Arctic soils trigger the **permafrost carbon feedback**, decomposing frozen organic stores into additional CO₂ and CH₄.\r\n\r\nAdding the fast radiative feedback parameters gives the **net feedback parameter** (γ), which must remain negative (around −0.8 to −1.6 W/m²/K) to avoid a runaway climate, and directly sets equilibrium warming through ΔT = −ΔF / γ.\r\n\r\n## Sensitivity, Ocean Lag, and Hysteresis\r\n\r\nBecause Earth's reservoirs adjust on vastly different clocks, climatologists distinguish three climate-response measures. While the deep sea is still absorbing over 90 percent of the planetary energy imbalance through **ocean heat uptake**, surface warming lags behind full equilibrium; the **transient climate response** (TCR) captures warming at the moment of CO₂ doubling under a gradual 1%-per-year increase. Once ocean heat uptake ceases and all fast physical feedbacks settle, warming reaches **equilibrium climate sensitivity** (ECS)—currently best estimated near 3 °C (likely 2.5–4 °C) per doubling, roughly triple the Planck-only response. Over centuries to millennia, melting continental ice sheets, shifting biomes, and slow carbon-cycle releases push warming further to **Earth system sensitivity** (ESS). Finally, when positive feedbacks such as ice-albedo coupling are strong enough, a planet can exhibit **climate hysteresis**—occupying two distinct stable states (such as ice-free versus Snowball Earth) under the same external forcing, so reversing a transition requires pushing the forcing far past the original threshold."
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
      "puzzleId": "climatology-energy-balance-and-feedbacks",
      "puzzleRevision": "fnv1a32:d880ba6e",
      "board": {
        "width": 1030,
        "height": 670
      },
      "nodes": {
        "term:total solar irradiance": {
          "x": 725.96,
          "y": 101.02,
          "pinned": false
        },
        "term:planetary albedo": {
          "x": 948.68,
          "y": 205.92,
          "pinned": false
        },
        "term:emitted terrestrial radiation": {
          "x": 595.99,
          "y": 262.06,
          "pinned": false
        },
        "term:bare-rock emission temperature": {
          "x": 913.5,
          "y": 23,
          "pinned": false
        },
        "term:atmospheric window": {
          "x": 575.93,
          "y": 23,
          "pinned": false
        },
        "term:greenhouse gas forcing": {
          "x": 238.79,
          "y": 176.42,
          "pinned": false
        },
        "term:volcanic sulfate aerosols": {
          "x": 329.55,
          "y": 23,
          "pinned": false
        },
        "term:aerosol direct effect": {
          "x": 392.03,
          "y": 274.42,
          "pinned": false
        },
        "term:aerosol indirect effect": {
          "x": 94.45,
          "y": 454.53,
          "pinned": false
        },
        "term:solar irradiance variability": {
          "x": 110.2,
          "y": 23,
          "pinned": false
        },
        "term:land-use albedo change": {
          "x": 91.3,
          "y": 265.95,
          "pinned": false
        },
        "term:Planck feedback": {
          "x": 278.15,
          "y": 500.31,
          "pinned": false
        },
        "term:ice-albedo feedback": {
          "x": 293.23,
          "y": 647,
          "pinned": false
        },
        "term:lapse-rate feedback": {
          "x": 237.33,
          "y": 352.1,
          "pinned": false
        },
        "term:cloud feedback": {
          "x": 444.56,
          "y": 647,
          "pinned": false
        },
        "term:permafrost carbon feedback": {
          "x": 103.9,
          "y": 647,
          "pinned": false
        },
        "term:equilibrium climate sensitivity": {
          "x": 717.66,
          "y": 463.42,
          "pinned": false
        },
        "term:transient climate response": {
          "x": 926.1,
          "y": 383.71,
          "pinned": false
        },
        "term:Earth system sensitivity": {
          "x": 809.63,
          "y": 647,
          "pinned": false
        },
        "term:climate hysteresis": {
          "x": 951.3,
          "y": 567.68,
          "pinned": false
        },
        "term:radiative forcing": {
          "x": 463.25,
          "y": 124.1,
          "pinned": false
        },
        "term:radiative-convective equilibrium": {
          "x": 471.98,
          "y": 473.43,
          "pinned": false
        },
        "term:net feedback parameter": {
          "x": 605.7,
          "y": 647,
          "pinned": false
        },
        "term:ocean heat uptake": {
          "x": 788.29,
          "y": 267.44,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 6037.13,
        "score": 6037.132757946236
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-27T12:19:54.292Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "climatology-energy-balance-and-feedbacks",
      "puzzleRevision": "fnv1a32:d880ba6e",
      "board": {
        "width": 1130,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 213.74,
          "y": 542.49,
          "pinned": false
        },
        "cluster:1": {
          "x": 916.26,
          "y": 542.49,
          "pinned": false
        },
        "cluster:2": {
          "x": 916.26,
          "y": 213.51,
          "pinned": false
        },
        "cluster:3": {
          "x": 214.74,
          "y": 202.53,
          "pinned": true
        }
      },
      "bridges": {
        "term:radiative forcing": {
          "x": 590.87,
          "y": 553.21,
          "pinned": false
        },
        "term:radiative-convective equilibrium": {
          "x": 596.7,
          "y": 369.26,
          "pinned": true
        },
        "term:net feedback parameter": {
          "x": 516.96,
          "y": 193.61,
          "pinned": false
        },
        "term:ocean heat uptake": {
          "x": 359.67,
          "y": 373.01,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "total solar irradiance",
          "planetary albedo",
          "emitted terrestrial radiation",
          "bare-rock emission temperature",
          "atmospheric window"
        ],
        "cluster:1": [
          "greenhouse gas forcing",
          "volcanic sulfate aerosols",
          "aerosol direct effect",
          "aerosol indirect effect",
          "solar irradiance variability",
          "land-use albedo change"
        ],
        "cluster:2": [
          "Planck feedback",
          "ice-albedo feedback",
          "lapse-rate feedback",
          "cloud feedback",
          "permafrost carbon feedback"
        ],
        "cluster:3": [
          "equilibrium climate sensitivity",
          "transient climate response",
          "Earth system sensitivity",
          "climate hysteresis"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "atmospheric window",
          "emitted terrestrial radiation",
          "bare-rock emission temperature",
          "total solar irradiance",
          "planetary albedo"
        ],
        "cluster:1": [
          "land-use albedo change",
          "aerosol indirect effect",
          "solar irradiance variability",
          "volcanic sulfate aerosols",
          "greenhouse gas forcing",
          "aerosol direct effect"
        ],
        "cluster:2": [
          "Planck feedback",
          "lapse-rate feedback",
          "permafrost carbon feedback",
          "ice-albedo feedback",
          "cloud feedback"
        ],
        "cluster:3": [
          "Earth system sensitivity",
          "equilibrium climate sensitivity",
          "transient climate response",
          "climate hysteresis"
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
        "totalLength": 1800.599036940246
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-29T07:47:45.016Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "climatology-energy-balance-and-feedbacks",
      "puzzleRevision": "fnv1a32:d880ba6e",
      "board": {
        "width": 1130,
        "height": 740
      },
      "nodes": {
        "term:total solar irradiance": {
          "x": 533.76,
          "y": 154.01
        },
        "term:planetary albedo": {
          "x": 144.02,
          "y": 256.49
        },
        "term:emitted terrestrial radiation": {
          "x": 498.47,
          "y": 252.15
        },
        "term:bare-rock emission temperature": {
          "x": 164.5,
          "y": 57
        },
        "term:atmospheric window": {
          "x": 367.13,
          "y": 57
        },
        "term:greenhouse gas forcing": {
          "x": 820.8,
          "y": 373.87
        },
        "term:volcanic sulfate aerosols": {
          "x": 733.23,
          "y": 276.45
        },
        "term:aerosol direct effect": {
          "x": 1028.83,
          "y": 209.59
        },
        "term:aerosol indirect effect": {
          "x": 804.93,
          "y": 57
        },
        "term:solar irradiance variability": {
          "x": 992.78,
          "y": 306.45
        },
        "term:land-use albedo change": {
          "x": 990.7,
          "y": 57
        },
        "term:Planck feedback": {
          "x": 867.88,
          "y": 682
        },
        "term:ice-albedo feedback": {
          "x": 859.77,
          "y": 474.3
        },
        "term:lapse-rate feedback": {
          "x": 748.51,
          "y": 540.96
        },
        "term:cloud feedback": {
          "x": 1023.89,
          "y": 504.98
        },
        "term:permafrost carbon feedback": {
          "x": 715.23,
          "y": 617.02
        },
        "term:equilibrium climate sensitivity": {
          "x": 366.67,
          "y": 631.21
        },
        "term:transient climate response": {
          "x": 361.71,
          "y": 453.46
        },
        "term:Earth system sensitivity": {
          "x": 127.62,
          "y": 460.75
        },
        "term:climate hysteresis": {
          "x": 147.68,
          "y": 653.03
        },
        "term:radiative forcing": {
          "x": 609.92,
          "y": 62.93
        },
        "term:radiative-convective equilibrium": {
          "x": 605.44,
          "y": 430.49
        },
        "term:net feedback parameter": {
          "x": 593.65,
          "y": 683
        },
        "term:ocean heat uptake": {
          "x": 303.48,
          "y": 323.02
        },
        "cluster:0": {
          "x": 326.09,
          "y": 168.17
        },
        "cluster:1": {
          "x": 874.81,
          "y": 151.24
        },
        "cluster:2": {
          "x": 947.24,
          "y": 606.85
        },
        "cluster:3": {
          "x": 221.56,
          "y": 544.11
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-29T07:47:25.716Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-29T07:47:48.219Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
