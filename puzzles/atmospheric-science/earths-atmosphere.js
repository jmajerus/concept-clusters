// Generated from content/puzzles/earths-atmosphere.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "earths-atmosphere",
  "title": "Earth’s Atmosphere",
  "category": "atmospheric-science",
  "subcategories": {
    "atmospheric-science": "meteorology"
  },
  "info": {
    "text": "Follow air from the ground to the edge of space to explain why clouds form, why temperature changes with height, and how the atmosphere handles sunlight and heat.",
    "citations": [
      {
        "title": "The Atmosphere",
        "author": "National Oceanic and Atmospheric Administration",
        "publisher": "NOAA JetStream",
        "url": "https://www.noaa.gov/jetstream/atmosphere"
      },
      {
        "title": "Change in the Atmosphere with Altitude",
        "author": "UCAR Center for Science Education",
        "url": "https://scied.ucar.edu/learning-zone/atmosphere/change-atmosphere-altitude"
      },
      {
        "title": "Earth’s Atmosphere: A Multi-layered Cake",
        "author": "Alan Buis",
        "publisher": "NASA Science",
        "year": "2019",
        "url": "https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/"
      },
      {
        "title": "How Clouds Form",
        "author": "National Oceanic and Atmospheric Administration",
        "publisher": "NOAA JetStream",
        "url": "https://www.noaa.gov/jetstream/clouds/how-clouds-form"
      },
      {
        "title": "Precipitation",
        "author": "National Oceanic and Atmospheric Administration",
        "publisher": "NOAA JetStream",
        "url": "https://www.noaa.gov/jetstream/atmosphere/precipitation"
      },
      {
        "title": "Why Is the Sky Blue?",
        "author": "NASA",
        "publisher": "NASA Space Place",
        "url": "https://spaceplace.nasa.gov/blue-sky/en/"
      },
      {
        "title": "Basic Ozone Layer Science",
        "author": "U.S. Environmental Protection Agency",
        "url": "https://www.epa.gov/ozone-layer-protection/basic-ozone-layer-science"
      },
      {
        "title": "The Earth’s Radiation Budget",
        "author": "NASA Science Mission Directorate",
        "publisher": "NASA Science",
        "year": "2010",
        "url": "https://science.nasa.gov/ems/13_radiationbudget/"
      },
      {
        "title": "Climate and Earth’s Energy Budget",
        "author": "Rebecca Lindsey",
        "publisher": "NASA Earth Observatory",
        "url": "https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/"
      },
      {
        "title": "Weather Balloon",
        "author": "National Centers for Environmental Information",
        "publisher": "NOAA",
        "url": "https://www.ncei.noaa.gov/products/weather-balloon"
      }
    ]
  },
  "clusters": [
    {
      "id": "dry-air",
      "name": "Gases in Dry Air",
      "color": "teal",
      "fact": "Nitrogen and oxygen account for about 99% of dry air by volume. Carbon dioxide makes up about 0.04%, but even that small share affects how much infrared radiation escapes to space.",
      "terms": [
        "Nitrogen",
        "Oxygen",
        "Argon",
        "Carbon dioxide"
      ],
      "seeds": [
        "Nitrogen",
        "Oxygen"
      ],
      "termInfo": {
        "Nitrogen": "N₂. About 78% of dry air by volume.",
        "Oxygen": "O₂. About 21% of dry air by volume and essential for human respiration.",
        "Argon": "Ar. An unreactive noble gas that accounts for just under 1% of dry air.",
        "Carbon dioxide": "CO₂. A trace gas whose molecules absorb radiation at several infrared wavelengths."
      },
      "info": {
        "text": "Dry-air composition describes the gas mixture after water vapor is excluded.",
        "links": [
          {
            "href": "https://www.noaa.gov/jetstream/atmosphere",
            "label": "NOAA’s dry-air composition table"
          }
        ]
      }
    },
    {
      "id": "pressure",
      "name": "Air Pressure and Expansion",
      "color": "blue",
      "fact": "A rising air parcel expands as the surrounding pressure falls. In the absence of appreciable heat exchange, the energy used to push the surrounding air aside comes from the parcel itself, so the parcel cools.",
      "terms": [
        "Atmospheric pressure",
        "Air density",
        "Air parcel",
        "Adiabatic cooling"
      ],
      "seeds": [
        "Atmospheric pressure",
        "Air density"
      ],
      "termInfo": {
        "Atmospheric pressure": "The force air exerts per unit area. At a given altitude it reflects the weight per unit area of the air above.",
        "Air density": "The mass of air per unit volume.",
        "Air parcel": "An imaginary moving sample of air used to track changes in temperature, pressure, and moisture.",
        "Adiabatic cooling": "A temperature drop caused by expansion with little or no exchange of heat with the surroundings."
      },
      "info": {
        "text": "Pressure and density generally fall with height. An air parcel provides a way to follow the response of a moving sample.",
        "links": [
          {
            "href": "https://scied.ucar.edu/learning-zone/atmosphere/change-atmosphere-altitude",
            "label": "Graphs of pressure and density against altitude"
          }
        ]
      }
    },
    {
      "id": "layers",
      "name": "Atmospheric Layers",
      "color": "amber",
      "fact": "From the surface upward, temperature generally falls in the troposphere, rises in the stratosphere, falls in the mesosphere, and rises in the thermosphere. The exosphere is the outermost, extremely sparse region.",
      "terms": [
        "Troposphere",
        "Stratosphere",
        "Mesosphere",
        "Thermosphere",
        "Exosphere"
      ],
      "seeds": [
        "Troposphere",
        "Stratosphere"
      ],
      "termInfo": {
        "Troposphere": "The lowest layer, where almost all weather occurs and temperature usually falls with height.",
        "Stratosphere": "Above the troposphere. Ozone absorbs solar ultraviolet radiation here, and temperature generally rises with height.",
        "Mesosphere": "Above the stratosphere. Temperature falls with height and is lowest near the top of this layer.",
        "Thermosphere": "Above the mesosphere. Sparse gas absorbs high-energy solar radiation, and temperature generally rises with height.",
        "Exosphere": "The outermost region, where particles rarely collide and some escape into space."
      },
      "info": {
        "text": "Altitude changes both the amount of air overhead and the processes that set the local temperature.",
        "links": [
          {
            "href": "https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/",
            "label": "NASA’s diagram of atmospheric layers"
          }
        ]
      }
    },
    {
      "id": "water",
      "name": "Water, Clouds, and Precipitation",
      "color": "magenta",
      "fact": "Evaporation puts invisible water vapor into the air. Clouds become visible when liquid droplets or ice crystals form. Some of these particles grow large enough to reach the ground as precipitation.",
      "terms": [
        "Evaporation",
        "Condensation",
        "Water vapor",
        "Cloud droplets",
        "Ice crystals",
        "Precipitation"
      ],
      "seeds": [
        "Evaporation",
        "Condensation"
      ],
      "termInfo": {
        "Evaporation": "The change from liquid water to water vapor.",
        "Condensation": "The change from water vapor to liquid water.",
        "Water vapor": "Water in its invisible gas phase.",
        "Cloud droplets": "Tiny liquid drops suspended in the air, usually formed around airborne particles.",
        "Ice crystals": "Solid water particles that can form when water vapor deposits onto ice or when droplets freeze.",
        "Precipitation": "Water that falls from the atmosphere and reaches Earth’s surface, including rain, snow, and hail."
      },
      "info": {
        "text": "Water travels through the lower atmosphere in gaseous, liquid, and solid form.",
        "links": [
          {
            "href": "https://www.noaa.gov/jetstream/clouds/how-clouds-form",
            "label": "NOAA’s cloud formation diagrams"
          },
          {
            "href": "https://www.noaa.gov/jetstream/atmosphere/precipitation",
            "label": "How cloud particles grow into precipitation"
          }
        ]
      }
    },
    {
      "id": "radiation",
      "name": "Radiation in the Atmosphere",
      "color": "olive",
      "fact": "Rayleigh scattering redirects light, absorption transfers radiant energy to matter, and thermal emission transfers energy from matter into radiation. Each has a different effect on what reaches the surface or escapes to space.",
      "terms": [
        "Ultraviolet absorption",
        "Infrared absorption",
        "Rayleigh scattering",
        "Thermal emission"
      ],
      "seeds": [
        "Ultraviolet absorption",
        "Infrared absorption"
      ],
      "termInfo": {
        "Ultraviolet absorption": "Uptake of energy at ultraviolet wavelengths, shorter than visible light.",
        "Infrared absorption": "Uptake of energy at infrared wavelengths, longer than visible light.",
        "Rayleigh scattering": "Redirection of light by particles much smaller than its wavelength, such as air molecules. Shorter visible wavelengths scatter more strongly.",
        "Thermal emission": "Radiation released by matter because it has a temperature. Earth’s surface emits mainly infrared radiation."
      },
      "info": {
        "text": "Radiation can change direction, transfer energy to matter, or carry energy away from matter.",
        "links": [
          {
            "href": "https://science.nasa.gov/ems/13_radiationbudget/",
            "label": "NASA’s diagram of Earth’s radiation budget"
          },
          {
            "href": "https://spaceplace.nasa.gov/blue-sky/en/",
            "label": "NASA’s diagrams of blue skies and red sunsets"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "moist-air-ascent",
      "term": "Ascent of moist air",
      "clusters": [
        1,
        3
      ],
      "fact": "As moist air rises into lower pressure, it expands and cools. If it cools enough to reach saturation and then continues cooling, water vapor condenses into cloud droplets.",
      "info": "A mountain slope can force moist air upward into lower pressure.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Adiabatic cooling",
        "Condensation"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "ozone-layer",
      "term": "Ozone layer",
      "clusters": [
        4,
        2
      ],
      "fact": "Ozone absorbs solar ultraviolet radiation in the stratosphere. This absorption heats the layer and helps explain why its temperature generally rises with altitude.",
      "info": {
        "text": "Ozone is a molecule with three oxygen atoms. Most atmospheric ozone is concentrated in the stratosphere.",
        "links": [
          {
            "href": "https://www.epa.gov/ozone-layer-protection/basic-ozone-layer-science",
            "label": "EPA’s ozone altitude profile"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Ultraviolet absorption",
        "Stratosphere"
      ],
      "direction": {
        "kind": "through",
        "from": 4,
        "to": 2
      }
    },
    {
      "id": "greenhouse-effect",
      "term": "Greenhouse effect",
      "clusters": [
        0,
        3,
        4
      ],
      "fact": "Both carbon dioxide in dry air and the variable water vapor in moist air absorb some of the infrared radiation emitted by Earth’s surface. The atmosphere emits infrared back toward the surface as well as toward space, keeping the surface warmer than it would otherwise be.",
      "info": {
        "text": "Greenhouse gases absorb infrared energy at particular wavelengths. Carbon dioxide and water vapor absorb at some overlapping wavelengths and some different ones.",
        "links": [
          {
            "href": "https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/",
            "label": "NASA’s comparison of infrared absorption by water vapor and carbon dioxide"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "Carbon dioxide",
        "Water vapor",
        "Infrared absorption"
      ]
    }
  ],
  "lenses": [
    {
      "id": "temperature-rises",
      "prompt": "Below the exosphere, which named layers generally get warmer as altitude increases?",
      "explanation": "Ozone absorbs solar ultraviolet radiation in the stratosphere. Much higher up, sparse gas in the thermosphere absorbs high-energy ultraviolet radiation and X-rays. In the intervening mesosphere and in the troposphere, temperature generally falls with altitude.",
      "targets": [
        "Stratosphere",
        "Thermosphere"
      ],
      "reasons": {
        "Stratosphere": "Ozone’s absorption of sunlight helps give this layer its upward temperature rise.",
        "Thermosphere": "Absorption of high-energy solar radiation heats this extremely thin layer."
      }
    },
    {
      "id": "cloud-from-ascent",
      "prompt": "Wind pushes moist air up a mountain until a liquid-droplet cloud appears. Select the process that lowers the parcel’s temperature as it expands and the phase change that creates the droplets.",
      "explanation": "Lower pressure lets the rising parcel expand, which cools it. Once the parcel reaches saturation, continued cooling lets water vapor condense into droplets. The upward motion puts the sequence in motion, and the two processes explain what changes inside the parcel.",
      "targets": [
        "Adiabatic cooling",
        "Condensation"
      ],
      "reasons": {
        "Adiabatic cooling": "The parcel cools as it expands into lower pressure.",
        "Condensation": "Water vapor changes into liquid droplets."
      }
    },
    {
      "id": "infrared-gases",
      "prompt": "Which named gases are major contributors to Earth’s natural greenhouse effect because their molecules absorb some of the infrared radiation emitted by the surface?",
      "explanation": "Water vapor and carbon dioxide absorb across several infrared wavelength ranges, including some ranges that overlap. Nitrogen, oxygen, and argon dominate dry air by amount. Water vapor and carbon dioxide matter here because of the wavelengths they absorb.",
      "targets": [
        "Carbon dioxide",
        "Water vapor"
      ],
      "reasons": {
        "Carbon dioxide": "This trace gas absorbs in infrared bands that include wavelengths emitted by Earth’s surface.",
        "Water vapor": "Gaseous water absorbs over many infrared wavelengths and is the most abundant greenhouse gas."
      }
    }
  ],
  "relatedPuzzles": {
    "entries": [
      {
        "id": "tropical-cyclone-machine",
        "reason": "Follow the next step in the cloud story. See how the energy released when water vapor condenses helps power a tropical cyclone."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "From the ground to the edge of space",
    "summary": "Use a mountain cloud, a weather balloon, and a red sunset to see what air, water, and radiation do at different heights.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "A sealed snack bag puffs up on a drive into the mountains. A cloud hangs over a ridge. On a clear evening, the setting Sun looks red. Each observation tells you something different about the same atmosphere. To explain them, follow what happens to air, water, and radiation as they move through it.\r\n\r\n## What’s in the air\r\n\r\nImagine taking the water vapor out of a sample of near-surface air. By volume, the remaining **dry air** is about 78% nitrogen, 21% oxygen, and just under 1% argon. Nitrogen and oxygen occur mainly as pairs of atoms, N₂ and O₂. Argon is an unreactive gas made of individual atoms. Carbon dioxide (CO₂) accounts for only about 0.04%, yet it absorbs some of the wavelengths at which Earth gives off energy.\r\n\r\n**Water vapor** is invisible gaseous water. Its share of the air varies much more from place to place than the shares of nitrogen and oxygen do. Humid air can therefore contain far more water vapor than dry desert air, even at the same altitude.\r\n\r\n## Why the air thins as you climb\r\n\r\nAir has mass. Gravity pulls it toward Earth, and **atmospheric pressure** at a given height reflects the weight of the air above it. The higher you go, the less air lies overhead. **Air density**, the mass of air in a given volume, also generally falls as you climb. The snack bag puffs up because the outside pressure falls and the air sealed inside expands.\r\n\r\n## Why the temperature trend reverses\r\n\r\nIn the **troposphere**, which reaches about 12 km on average, the air gets much of its energy from Earth’s surface. Temperature generally falls with height, and almost all weather takes place in this layer. In the **stratosphere** above it, temperature generally rises with height because ozone absorbs solar ultraviolet radiation. The **mesosphere**, above roughly 50 km, cools with height again. Its upper boundary is the coldest region of the atmosphere.\r\n\r\nThe **thermosphere** begins around 80–90 km. Its sparse gas absorbs the Sun’s high-energy ultraviolet radiation and X-rays, and temperature rises with height again. High temperature here means the few particles present move very fast. In the **exosphere** farther out, particles collide so rarely that some can travel long distances and escape into space.\r\n\r\n::: {.note .insight}\r\nPressure keeps falling as you climb, even across layers where temperature rises. A weather balloon carrying a radiosonde can record pressure, temperature, and humidity on the same ascent. Plot each measurement against altitude to see how differently they behave.\r\n:::\r\n\r\n## How rising air makes a cloud\r\n\r\n**Evaporation** transfers liquid water from surfaces such as lakes into the air as water vapor. To follow what happens next, meteorologists imagine a moving sample called an **air parcel**. As a parcel of moist air rises into lower pressure, it expands and does work on the surrounding air. Its temperature drops even with little heat exchange with its surroundings. This is **adiabatic cooling**.\r\n\r\nWith enough cooling, the air reaches **saturation**, the point at which water vapor can coexist in equilibrium with liquid water. Further cooling allows **condensation** onto tiny airborne particles. A cloud can contain liquid **cloud droplets**, **ice crystals**, or both. If those particles grow large enough to reach the ground, they become **precipitation**, such as rain or snow.\r\n\r\n::: {.sidebar .example}\r\nWhen wind carries moist air up a mountain slope, the expanding air can cool enough to form a cloud over the ridge. As the air descends on the far side, it compresses and warms, so cloud droplets can evaporate. The cloud can appear to stay in place while air keeps moving through it.\r\n:::\r\n\r\n## How air redirects and absorbs radiation\r\n\r\nIn **Rayleigh scattering**, air molecules redirect shorter visible wavelengths more strongly than longer ones. This sends blue light to your eyes from across the daytime sky. Near sunset, sunlight takes a longer path through the atmosphere. More blue light scatters out of the direct beam, leaving the setting Sun looking redder.\r\n\r\nIn **ultraviolet absorption**, molecules take up energy from ultraviolet light. Ozone (O₃) is concentrated in the stratospheric **ozone layer**, where it absorbs much of the Sun’s UV-B. This warms the stratosphere and reduces the UV-B that reaches the ground.\r\n\r\nThe warmed surface gives off energy as infrared radiation through **thermal emission**. Water vapor and carbon dioxide take up some of that energy through **infrared absorption**. The atmosphere also emits infrared radiation in all directions, including back toward the surface. This natural **greenhouse effect** keeps the surface warmer. Adding carbon dioxide reduces the energy escaping to space at first. As the surface and lower atmosphere warm, the Earth system emits more energy until it approaches a new balance."
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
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
    "star": {
      "schemaVersion": 1,
      "puzzleId": "earths-atmosphere",
      "puzzleRevision": "fnv1a32:5f219075",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:Nitrogen": {
          "x": 669.31,
          "y": 168.74
        },
        "term:Oxygen": {
          "x": 448.24,
          "y": 169.93
        },
        "term:Argon": {
          "x": 552.55,
          "y": 161.86
        },
        "term:Carbon dioxide": {
          "x": 478.58,
          "y": 348.15
        },
        "term:Atmospheric pressure": {
          "x": 830.39,
          "y": 185.69
        },
        "term:Air density": {
          "x": 866.78,
          "y": 444.32
        },
        "term:Air parcel": {
          "x": 945.78,
          "y": 351.33
        },
        "term:Adiabatic cooling": {
          "x": 695.4,
          "y": 358.41
        },
        "term:Troposphere": {
          "x": 818.98,
          "y": 680.87
        },
        "term:Stratosphere": {
          "x": 1031.68,
          "y": 539.94
        },
        "term:Mesosphere": {
          "x": 663.1,
          "y": 559.38
        },
        "term:Thermosphere": {
          "x": 965.87,
          "y": 652.26
        },
        "term:Exosphere": {
          "x": 694.59,
          "y": 649
        },
        "term:Evaporation": {
          "x": 392.58,
          "y": 688
        },
        "term:Condensation": {
          "x": 390.03,
          "y": 483.82
        },
        "term:Water vapor": {
          "x": 216.77,
          "y": 490.48
        },
        "term:Cloud droplets": {
          "x": 527.16,
          "y": 683.67
        },
        "term:Ice crystals": {
          "x": 180.42,
          "y": 582.3
        },
        "term:Precipitation": {
          "x": 249.66,
          "y": 669.14
        },
        "term:Ultraviolet absorption": {
          "x": 436.95,
          "y": 79.53
        },
        "term:Infrared absorption": {
          "x": 296.68,
          "y": 160.59
        },
        "term:Rayleigh scattering": {
          "x": 166.92,
          "y": 247.76
        },
        "term:Thermal emission": {
          "x": 70.61,
          "y": 169.12
        },
        "term:Ascent of moist air": {
          "x": 604.77,
          "y": 472.1
        },
        "term:Ozone layer": {
          "x": 1025.25,
          "y": 84.31
        },
        "term:Greenhouse effect": {
          "x": 280.87,
          "y": 346.31
        },
        "cluster:0": {
          "x": 480.52,
          "y": 261.83
        },
        "cluster:1": {
          "x": 799.26,
          "y": 259.06
        },
        "cluster:2": {
          "x": 827.91,
          "y": 543.28
        },
        "cluster:3": {
          "x": 425.71,
          "y": 586.1
        },
        "cluster:4": {
          "x": 199.71,
          "y": 70.01
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-01T06:17:54.934Z"
    },
    "graph": {
      "schemaVersion": 1,
      "puzzleId": "earths-atmosphere",
      "puzzleRevision": "fnv1a32:5f219075",
      "board": {
        "width": 1100,
        "height": 710
      },
      "nodes": {
        "term:Nitrogen": {
          "x": 480.61,
          "y": 280.47,
          "pinned": true
        },
        "term:Oxygen": {
          "x": 619.25,
          "y": 184,
          "pinned": true
        },
        "term:Argon": {
          "x": 484.35,
          "y": 168.93,
          "pinned": true
        },
        "term:Carbon dioxide": {
          "x": 626.93,
          "y": 285.54,
          "pinned": true
        },
        "term:Atmospheric pressure": {
          "x": 752.68,
          "y": 212.48,
          "pinned": false
        },
        "term:Air density": {
          "x": 874.6,
          "y": 279.02,
          "pinned": true
        },
        "term:Air parcel": {
          "x": 812.04,
          "y": 140.08,
          "pinned": true
        },
        "term:Adiabatic cooling": {
          "x": 749.75,
          "y": 378.64,
          "pinned": true
        },
        "term:Troposphere": {
          "x": 767.18,
          "y": 522.19,
          "pinned": true
        },
        "term:Stratosphere": {
          "x": 952,
          "y": 426.75,
          "pinned": true
        },
        "term:Mesosphere": {
          "x": 679.47,
          "y": 622.69,
          "pinned": false
        },
        "term:Thermosphere": {
          "x": 934.68,
          "y": 530.53,
          "pinned": true
        },
        "term:Exosphere": {
          "x": 794.98,
          "y": 630.31,
          "pinned": false
        },
        "term:Evaporation": {
          "x": 390.98,
          "y": 609.16,
          "pinned": false
        },
        "term:Condensation": {
          "x": 505.29,
          "y": 667.5,
          "pinned": false
        },
        "term:Water vapor": {
          "x": 422.08,
          "y": 488.14,
          "pinned": false
        },
        "term:Cloud droplets": {
          "x": 348.39,
          "y": 674.1,
          "pinned": true
        },
        "term:Ice crystals": {
          "x": 297.97,
          "y": 520.65,
          "pinned": false
        },
        "term:Precipitation": {
          "x": 205.01,
          "y": 618.89,
          "pinned": true
        },
        "term:Ultraviolet absorption": {
          "x": 468.67,
          "y": 57.85,
          "pinned": true
        },
        "term:Infrared absorption": {
          "x": 275.58,
          "y": 263.98,
          "pinned": true
        },
        "term:Rayleigh scattering": {
          "x": 221.07,
          "y": 176.27,
          "pinned": true
        },
        "term:Thermal emission": {
          "x": 229.84,
          "y": 67.37,
          "pinned": true
        },
        "term:Ascent of moist air": {
          "x": 567.49,
          "y": 527,
          "pinned": false
        },
        "term:Ozone layer": {
          "x": 942.66,
          "y": 56.57,
          "pinned": true
        },
        "term:Greenhouse effect": {
          "x": 486.5,
          "y": 401.6,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5589.33,
        "score": 5589.330353602572
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T06:18:59.598Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "earths-atmosphere",
      "puzzleRevision": "fnv1a32:5f219075",
      "board": {
        "width": 1100,
        "height": 710
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 630.15,
          "y": 231.44,
          "pinned": true
        },
        "cluster:1": {
          "x": 844.31,
          "y": 537.92,
          "pinned": true
        },
        "cluster:2": {
          "x": 908.44,
          "y": 202.9,
          "pinned": true
        },
        "cluster:3": {
          "x": 302.15,
          "y": 525.57,
          "pinned": true
        },
        "cluster:4": {
          "x": 202.73,
          "y": 183.57,
          "pinned": true
        }
      },
      "bridges": {
        "term:Ascent of moist air": {
          "x": 607.2,
          "y": 483.32,
          "pinned": true
        },
        "term:Ozone layer": {
          "x": 658.72,
          "y": 39.69,
          "pinned": true
        },
        "term:Greenhouse effect": {
          "x": 423.95,
          "y": 321.18,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "Nitrogen",
          "Oxygen",
          "Argon",
          "Carbon dioxide"
        ],
        "cluster:1": [
          "Atmospheric pressure",
          "Air density",
          "Air parcel",
          "Adiabatic cooling"
        ],
        "cluster:2": [
          "Troposphere",
          "Stratosphere",
          "Mesosphere",
          "Thermosphere",
          "Exosphere"
        ],
        "cluster:3": [
          "Evaporation",
          "Condensation",
          "Water vapor",
          "Cloud droplets",
          "Ice crystals",
          "Precipitation"
        ],
        "cluster:4": [
          "Ultraviolet absorption",
          "Infrared absorption",
          "Rayleigh scattering",
          "Thermal emission"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Oxygen",
          "Carbon dioxide",
          "Nitrogen",
          "Argon"
        ],
        "cluster:1": [
          "Air density",
          "Atmospheric pressure",
          "Adiabatic cooling",
          "Air parcel"
        ],
        "cluster:2": [
          "Mesosphere",
          "Stratosphere",
          "Thermosphere",
          "Troposphere",
          "Exosphere"
        ],
        "cluster:3": [
          "Water vapor",
          "Condensation",
          "Cloud droplets",
          "Precipitation",
          "Ice crystals",
          "Evaporation"
        ],
        "cluster:4": [
          "Thermal emission",
          "Ultraviolet absorption",
          "Rayleigh scattering",
          "Infrared absorption"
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
        "totalLength": 1537.024889036405
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-01T06:20:44.976Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-01T06:20:52.087Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
