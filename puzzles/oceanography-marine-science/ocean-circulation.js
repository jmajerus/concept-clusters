// Generated from content/puzzles/ocean-circulation.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "ocean-circulation",
  "title": "Rivers in the Ocean — How Seawater Circulates",
  "category": "oceanography-marine-science",
  "info": {
    "text": "Why ocean water moves in vast organized patterns: wind-spun gyres and their express-lane western currents, the rotation physics that shapes them, the upwelling that links surface to deep, the density-driven conveyor that turns over the other 90% of the ocean, and El Niño — the oscillation that briefly reorganizes it all.",
    "citations": [
      {
        "title": "Introduction to Oceanography",
        "author": "Paul Webb",
        "year": "2020",
        "pages": "ch. 9, pp. 205–238",
        "url": "https://rwu.pressbooks.pub/webboceanography/"
      },
      {
        "title": "The global ocean conveyor belt",
        "author": "NOAA Ocean Service",
        "url": "https://oceanservice.noaa.gov/facts/conveyor.html"
      },
      {
        "title": "Currents tutorial",
        "author": "NOAA Ocean Service",
        "url": "https://oceanservice.noaa.gov/education/tutorial_currents/"
      },
      {
        "title": "El Niño, La Niña, ENSO topic hub",
        "author": "NOAA Climate.gov",
        "url": "https://www.climate.gov/climate-and-energy-topics/el-nino-la-nina-enso"
      }
    ]
  },
  "clusters": [
    {
      "id": "c-gyres",
      "name": "The surface gyres",
      "color": "teal",
      "fact": "Prevailing winds spin five great surface cells — the gyres — whose western limbs run warm, fast, and narrow; the Gulf Stream and the Kuroshio are the famous pair, and the Antarctic Circumpolar Current is the only current that links every basin.",
      "terms": [
        "gyre",
        "Gulf Stream",
        "Kuroshio Current",
        "Antarctic Circumpolar Current"
      ],
      "seeds": [
        "gyre",
        "Gulf Stream"
      ],
      "termInfo": {
        "Antarctic Circumpolar Current": {
          "text": "The largest surface current on Earth by transport: the westerlies blow it west-to-east around Antarctica with no continents in the way, making it the only current that links all the major basins (a.k.a. the West Wind Drift).",
          "links": [
            {
              "href": "wiki:Antarctic Circumpolar Current"
            }
          ]
        },
        "Gulf Stream": {
          "text": "The North Atlantic gyre's western boundary current: 50–100 km wide, to 1.5 km deep, averaging 6.4 km/hr — more than 100 times the combined flow of every river on Earth. Benjamin Franklin first mapped it; northern Europe runs up to 9 °C warmer than latitude alone would predict.",
          "links": [
            {
              "href": "wiki:Gulf Stream"
            }
          ]
        },
        "Kuroshio Current": {
          "text": "The Gulf Stream's Pacific twin — the fast, warm western boundary current carrying tropical water past Japan (a.k.a. the Japan Current). Roughly 15× faster, 20× narrower, and 5× deeper than the slow California Current it is balanced against.",
          "links": [
            {
              "href": "wiki:Kuroshio Current"
            }
          ]
        },
        "gyre": {
          "text": "A large circular cell of surface current spun by the prevailing winds around each basin — five major subtropical gyres; clockwise in the Northern Hemisphere, counterclockwise in the Southern.",
          "links": [
            {
              "href": "wiki:Ocean gyre"
            }
          ]
        }
      },
      "info": {
        "text": "Surface currents involve only the top 100–200 m — about 10% of the ocean's water; the other 90% belongs to the deep overturning.",
        "links": [
          {
            "href": "wiki:Ocean gyre"
          }
        ]
      }
    },
    {
      "id": "c-rotation",
      "name": "Rotation shapes the flow",
      "color": "blue",
      "fact": "Coriolis and friction turn wind into organized flow: stirred layers spiral so the net transport runs 90° off the wind, that transport piles water into a gyre-center hill whose downhill flow circles as geostrophic rotation, and the basin's narrow western door forces its current through faster and deeper.",
      "terms": [
        "Ekman spiral",
        "western intensification",
        "geostrophic flow"
      ],
      "seeds": [
        "Ekman spiral",
        "western intensification"
      ],
      "termInfo": {
        "Ekman spiral": {
          "text": "Under a steady wind, each water layer drags the one below while Coriolis deflects it further to the right (Northern Hemisphere): speeds fall and directions rotate with depth, a spiral that dies out near 100 m.",
          "links": [
            {
              "href": "wiki:Ekman spiral"
            }
          ]
        },
        "geostrophic flow": {
          "text": "The rotation around the 'hill' Ekman transport builds at the gyre's center: gravity pulls the mound downhill, Coriolis bends the runoff sideways, and the balance of the two keeps the current circling even after the wind dies.",
          "links": [
            {
              "href": "wiki:Geostrophic balance"
            }
          ]
        },
        "western intensification": {
          "text": "Why gyres bunch their speed on the western side: Earth's rotation speed changes fastest with latitude at high latitudes, so eastern currents bow toward the equator early and spread out, while western currents hold course and squeeze the same volume through a far narrower channel.",
          "links": [
            {
              "href": "wiki:Boundary current"
            }
          ]
        }
      },
      "info": {
        "text": "The surface current starts ~45° off the wind (Coriolis), each deeper layer deflects further, and the layers' sum — Ekman transport — ends up 90° off.",
        "links": [
          {
            "href": "wiki:Ekman spiral"
          }
        ]
      }
    },
    {
      "id": "c-vertical",
      "name": "Divergence and vertical exchange",
      "color": "amber",
      "fact": "Where surface water diverges, or wind blows it offshore, cold nutrient-rich water rises in its place; where surface water converges, it sinks instead.",
      "terms": [
        "upwelling",
        "downwelling",
        "coastal upwelling",
        "divergence zone"
      ],
      "seeds": [
        "upwelling",
        "downwelling"
      ],
      "termInfo": {
        "coastal upwelling": {
          "text": "The coastal case: winds blowing along the shore (equatorward on Peru's and California's west coasts) push surface water offshore via Ekman transport, and deep water wells up in its place.",
          "links": [
            {
              "href": "wiki:Upwelling"
            }
          ]
        },
        "divergence zone": "A band where surface currents part — the equatorial upwelling between the trade-driven currents, or the Antarctic divergence between the West and East Wind Drifts — and deep water rises to replace it.",
        "downwelling": {
          "text": "Surface water sinking where currents converge; it carries oxygen downward but not nutrients, so productivity collapses in downwelling zones.",
          "links": [
            {
              "href": "wiki:Downwelling"
            }
          ]
        },
        "upwelling": {
          "text": "Deep water rising to replace surface water that diverges or blows offshore — cold, nutrient-rich, and the reason the ocean's greatest fishing grounds sit where it happens.",
          "links": [
            {
              "href": "wiki:Upwelling"
            }
          ]
        }
      },
      "info": {
        "text": "Peru's coastal upwelling supported the world's largest commercial fishery for decades — until El Niño shut it down; that story lives in the oscillation cluster.",
        "links": [
          {
            "href": "wiki:Upwelling"
          }
        ]
      }
    },
    {
      "id": "c-deep",
      "name": "The deep overturning",
      "color": "magenta",
      "fact": "Cooling, evaporation, and ice formation concentrate surface salinity until polar water sinks into slow, identifiable water masses — North Atlantic Deep Water forms in the Greenland Sea, and the densest water of all, Antarctic Bottom Water, in the Weddell Sea — creeping kilometers per year through the other 90% of the ocean.",
      "terms": [
        "thermohaline circulation",
        "North Atlantic Deep Water",
        "water mass",
        "Antarctic Bottom Water"
      ],
      "seeds": [
        "thermohaline circulation",
        "North Atlantic Deep Water"
      ],
      "termInfo": {
        "Antarctic Bottom Water": {
          "text": "The densest water mass in the ocean, formed in the Weddell Sea; it hugs the floor of every basin, beneath the NADW layer above it.",
          "links": [
            {
              "href": "wiki:Antarctic bottom water"
            }
          ]
        },
        "North Atlantic Deep Water": {
          "text": "Formed in the Greenland Sea from Gulf Stream water chilled and concentrated by ice formation; it slides south above the AABW, mixes into the Indian and Pacific as Common Water, and takes 1,000–2,000 years to complete the loop.",
          "links": [
            {
              "href": "wiki:North Atlantic Deep Water"
            }
          ]
        },
        "thermohaline circulation": {
          "text": "The density-driven overturning of the deep 90% of the ocean — thermo (heat) + haline (salt): cooling, evaporation, and ice formation make polar surface water dense enough to sink, then it creeps along at 10–20 km per year. The popular name is the global conveyor belt.",
          "links": [
            {
              "href": "wiki:Thermohaline circulation"
            }
          ]
        },
        "water mass": {
          "text": "A body of water with a distinctive temperature–salinity fingerprint, set at the surface where it formed and preserved as it spreads at depth; oceanographers identify the masses from T-S diagrams.",
          "links": [
            {
              "href": "wiki:Water mass"
            }
          ]
        }
      },
      "info": "Water masses can be read from temperature–salinity (T-S) profiles: density always increases downward, so the column stratifies with the oldest, densest water at the bottom."
    },
    {
      "id": "c-enso",
      "name": "The oscillation",
      "color": "olive",
      "fact": "Every few years the trade winds slacken, the Pacific warm pool sloshes east, and the Peruvian upwelling collapses — El Niño; the cold-phase twin with strengthened trades is La Niña, and both are phases of the Southern Oscillation.",
      "terms": [
        "El Niño",
        "La Niña",
        "Southern Oscillation"
      ],
      "seeds": [
        "El Niño",
        "La Niña"
      ],
      "termInfo": {
        "El Niño": {
          "text": "The warm phase, named 'the child' for its Christmas-season arrival: weakened (sometimes reversed) trades let the warm pool surge east, coastal water warms by up to 8 °C, upwelling fails, and fisheries and global weather reshuffle; events recur every 2–7 years.",
          "links": [
            {
              "href": "wiki:El Niño–Southern Oscillation"
            }
          ]
        },
        "La Niña": {
          "text": "The cold phase: unusually strong trades, extra upwelling, a cooler eastern Pacific — essentially the opposite weather signature to El Niño.",
          "links": [
            {
              "href": "wiki:El Niño–Southern Oscillation"
            }
          ]
        },
        "Southern Oscillation": {
          "text": "The atmospheric see-saw coupled to those ocean swings — surface pressure flips between the western and eastern tropical Pacific; the coupled pair is the El Niño–Southern Oscillation, ENSO.",
          "links": [
            {
              "href": "wiki:El Niño–Southern Oscillation"
            }
          ]
        }
      },
      "info": "The 2014–2016 El Niño brought drought to the Philippines and southern Africa, bushfires to Australia, floods to Peru, and food or water insecurity to nearly 100 million people."
    }
  ],
  "bridges": [
    {
      "id": "b-western-boundary-current",
      "term": "western boundary current",
      "clusters": [
        0,
        1
      ],
      "fact": "Equatorial water deflected poleward runs up the basin's western edge as a deep, fast, narrow jet — the Gulf Stream, the Kuroshio — because the same volume must pass through far less room than the slack eastern limb (western intensification).",
      "info": {
        "text": "Western boundary currents are the gyre's express lanes — narrow, deep, fast; their eastern counterparts like the Canary or California Current are broad and slow.",
        "links": [
          {
            "href": "wiki:Boundary current"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "Gulf Stream",
        "western intensification"
      ]
    },
    {
      "id": "b-ekman-transport",
      "term": "Ekman transport",
      "clusters": [
        0,
        1,
        2
      ],
      "fact": "The wind-stirred layer's net motion runs 90° to the wind: aimed at the gyre centers it builds the hills that geostrophic flow circles, and blown offshore along Peru or California it pulls deep water up behind it.",
      "info": {
        "text": "Sum the spiral's layers and the top ~100 m of ocean drifts 90° to the wind — right of it in the Northern Hemisphere, left in the Southern. One rule, two famous consequences: gyre-center hills and coastal upwelling.",
        "links": [
          {
            "href": "wiki:Ekman transport"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "gyre",
        "geostrophic flow",
        "upwelling"
      ]
    },
    {
      "id": "b-deep-water-formation",
      "term": "deep water formation",
      "clusters": [
        0,
        3
      ],
      "fact": "The surface loop hands off to the deep one at high latitude: Gulf Stream water, chilled with its salt concentrated by ice formation, sinks in the Greenland Sea and becomes North Atlantic Deep Water.",
      "info": "The two nameable sites: the Greenland Sea (NADW) and the Weddell Sea (AABW). The Mediterranean's warm, salty outflow even joins in — it arrives in the North Atlantic dense enough to contribute to the sinking.",
      "relationKind": "dynamic",
      "idealTerms": [
        "Gulf Stream",
        "North Atlantic Deep Water"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 3
      }
    },
    {
      "id": "b-return-flow",
      "term": "return flow",
      "clusters": [
        3,
        2
      ],
      "fact": "Water that sinks must rise somewhere: deep water spread across the basins eventually wells back to the surface, and upwelling is how the loop closes.",
      "info": "The conveyor's loop takes roughly 1,000–2,000 years: deep Common Water creeps into the Indian and Pacific Oceans and gradually rises, returning as surface water to the formation sites. Deep Pacific water is old — oxygen-poor, nutrient-rich — while young Atlantic bottom water is the reverse.",
      "relationKind": "dynamic",
      "idealTerms": [
        "thermohaline circulation",
        "upwelling"
      ],
      "direction": {
        "kind": "through",
        "from": 3,
        "to": 2
      }
    },
    {
      "id": "b-thermocline",
      "term": "thermocline",
      "clusters": [
        2,
        4
      ],
      "fact": "Upwelling holds the eastern tropical thermocline shallow; when an El Niño smothers that upwelling, warm water piles on top and the thermocline sinks.",
      "info": {
        "text": "The sharp temperature gradient separating the wind-stirred surface layer from the deep cold water; polar water barely has one, which is why deep water can reach the surface at the Antarctic divergence.",
        "links": [
          {
            "href": "wiki:Thermocline"
          }
        ]
      },
      "relationKind": "cross-cutting",
      "idealTerms": [
        "upwelling",
        "El Niño"
      ]
    },
    {
      "id": "b-trade-winds",
      "term": "trade winds",
      "clusters": [
        0,
        4
      ],
      "fact": "The same trade winds that drive the gyres' equatorial limbs weaken or reverse in an El Niño — the surface engine and the oscillation share one wind.",
      "info": {
        "text": "The steady easterlies between the equator and 30° latitude; only about 2% of wind energy transfers to the water, but that is enough to drive the equatorial currents — and their failure is El Niño's trigger.",
        "links": [
          {
            "href": "wiki:Trade winds"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "gyre",
        "El Niño"
      ],
      "direction": {
        "kind": "outward"
      }
    }
  ],
  "lenses": [
    {
      "id": "l-ekman-pair",
      "prompt": "Which two Ekman terms name, first, the depth-rotating corkscrew of water under a steady wind, and second, the summed net drift that ends up running 90° to that wind?",
      "explanation": "The two Ekman terms are routinely confused: the spiral is the with-depth rotation of current direction under a steady wind (dying out near 100 m); the transport is what you get when you add the layers — a net drift 90° to the wind. Geostrophic flow is later, gravity-vs-Coriolis rotation around the resulting hill, not wind-driven corkscrew motion.",
      "targets": [
        "Ekman spiral",
        "Ekman transport"
      ],
      "reasons": {
        "Ekman spiral": "The corkscrew itself: each layer drags the one below while Coriolis deflects it further right, rotating direction with depth.",
        "Ekman transport": "The sum of the spiral's layers — net motion of the top ~100 m, running 90° to the wind (right of it in the Northern Hemisphere, left in the Southern)."
      }
    },
    {
      "id": "l-upwelling-coast",
      "prompt": "Peru's anchovy fleets and California's kelp forests live where wind blows surface water offshore along a coast. Which two terms name the rising of deep water in general — and its coastal, wind-driven form?",
      "explanation": "Both targets name deep water rising; the coastal form is the specific Ekman-driven case that made Peru's fishery and feeds California's kelp. Divergence zone is excluded because the question bounds the mechanism to wind blowing water offshore along a coast — divergence zones like the equatorial and Antarctic bands are open-ocean current divergences, and downwelling is the opposite motion.",
      "targets": [
        "upwelling",
        "coastal upwelling"
      ],
      "reasons": {
        "coastal upwelling": "The specific coastal case: alongshore equatorward winds plus Ekman transport push surface water offshore, and deep water wells up at the coast.",
        "upwelling": "The general process — deep water rising to replace displaced surface water."
      }
    },
    {
      "id": "l-gulf-stream-pair",
      "prompt": "Which current — charted first by Benjamin Franklin — is the fastest in the world ocean, and which is its Pacific twin off Japan?",
      "explanation": "The Franklin clue and 'fastest in the world ocean' pin the Gulf Stream; 'Pacific twin' pins the Kuroshio. The Antarctic Circumpolar Current is excluded by 'fastest' — it is the largest by transport, not the fastest.",
      "targets": [
        "Gulf Stream",
        "Kuroshio Current"
      ],
      "reasons": {
        "Gulf Stream": "Franklin's charted current; averages 6.4 km/hr, the fastest surface current on Earth.",
        "Kuroshio Current": "The North Pacific gyre's western boundary current past Japan — the Gulf Stream's counterpart."
      }
    },
    {
      "id": "l-handoff-nadw",
      "prompt": "A parcel rides the Gulf Stream to the far North Atlantic, chills there, and its salt is concentrated by ice formation until it sinks. Which deep water mass does it become?",
      "explanation": "The route — Gulf Stream to Greenland Sea, chilled with salt concentrated by ice formation — names NADW specifically. Antarctic Bottom Water is excluded because it forms in the Weddell Sea, not the North Atlantic; 'water mass' is excluded because the question asks for the named mass, and thermohaline circulation names the whole overturning, not one product.",
      "targets": [
        "North Atlantic Deep Water"
      ],
      "reasons": {
        "North Atlantic Deep Water": "Formed in the Greenland Sea from Gulf Stream water that cools and concentrates salinity by ice formation — the surface-to-deep hand-off."
      }
    },
    {
      "id": "l-enso-flip",
      "prompt": "The trade winds slacken or reverse. Which phase of the oscillation warms the eastern Pacific and collapses the Peruvian upwelling — and which phase instead supercharges the trades?",
      "explanation": "The phases are El Niño (trades slacken, warm pool moves east, upwelling fails) and La Niña (trades strengthen, upwelling intensifies). Southern Oscillation is excluded because it names the atmospheric see-saw of the whole cycle, not either phase.",
      "targets": [
        "El Niño",
        "La Niña"
      ],
      "reasons": {
        "El Niño": "The warm phase: weakened trades, eastward warm surge, failed upwelling.",
        "La Niña": "The cold phase: abnormally strong trades, boosted upwelling, cooler eastern Pacific."
      }
    },
    {
      "id": "l-conveyor-staircases",
      "prompt": "The conveyor's thousand-year loop has a down-staircase and an up-staircase. Which two bridge terms name them — the high-latitude hand-off where surface water becomes deep water, and the eventual welling-back that closes the loop?",
      "explanation": "The synthesis lens: the conveyor loop's two staircases are both bridge terms — deep water formation (surface water hands off to the deep loop at high latitude) and return flow (deep water eventually wells back to the surface). Ekman transport is excluded because it moves the wind-driven surface layer sideways and offshore, not the deep water's descent and return; the thermocline is the interface the loop crosses, not a staircase.",
      "targets": [
        "deep water formation",
        "return flow"
      ],
      "reasons": {
        "deep water formation": "The down-staircase: sinking at the Greenland and Weddell Seas where surface water becomes NADW and AABW.",
        "return flow": "The up-staircase: deep water rising back to the surface somewhere far from its formation site, closing the loop."
      }
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "ocean-waves-tides",
        "reason": "Two stories of water in motion: this board moves whole basins — gyres, conveyor, oscillation — while the sibling rides the waves energy makes at the surface; the trade winds that slacken in an El Niño are the same winds that pile up swell there.",
        "via": [
          "trade winds"
        ]
      },
      {
        "id": "seafloor-sediment-record",
        "reason": "The conveyor writes what the sibling archives: deep water masses carry oxygen down and nutrients along, and the sediment record preserves the circulation's chemistry — old Pacific water is nutrient-rich exactly because this board's loop is so slow.",
        "via": [
          "North Atlantic Deep Water"
        ]
      },
      {
        "id": "earths-global-winds",
        "reason": "The wind engine, taught from the atmosphere's side: Coriolis and the prevailing belts are treated here as background and owned there; the trade winds and geostrophic flow have their atmospheric twins on that board.",
        "via": [
          "trade winds",
          "geostrophic flow"
        ]
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "content": {
      "mediaType": "text/markdown",
      "text": "The ocean is never still, and its motion is not random. On a satellite map of sea-surface temperature you can trace the currents by eye: ribbons of warm water arcing up the east coasts of continents, cold plumes sliding down the west coasts. The subject of this lesson is why seawater moves this way — how wind, Earth's rotation, and the water's own density organize the sea into a handful of enormous, predictable systems, and what happens when one of them briefly changes its mind.\r\n\r\n## Wind makes the surface turn\r\n\r\nSteady prevailing winds — the trade winds below 30° latitude, the westerlies between 30° and 60° — push on the sea surface. Only about 2% of a wind's energy transfers to the water, but the ocean is vast and patient: those pushes drive currents through the top 100–200 m of the sea. Continents block the flow, so the water turns: five great circular cells, each a gyre, spin clockwise in the Northern Hemisphere and counterclockwise in the Southern. The names along their edges are the classical geography of the sea — the Gulf Stream racing up the Atlantic coast of North America, its Pacific twin the Kuroshio Current past Japan, cold eastern limbs like the Canary and California currents. One current answers to no continent at all: the Antarctic Circumpolar Current rides the westerlies clear around Antarctica, linking every basin.\r\n\r\n## Rotation organizes it\r\n\r\nSet anything moving on a rotating planet and it curves — rightward in the Northern Hemisphere, leftward in the Southern. Wind blowing across water therefore starts something strange. The surface layer drags the layer beneath it, which drags the one below that, and each step down is deflected a little further; speeds fade with depth in a corkscrew called the Ekman spiral. Add up all those layers and the net drift of the upper ocean — Ekman transport — runs at right angles to the wind itself.\r\n\r\n::: {.note .insight}\r\nThe right-angle rule is the hinge of the whole subject: wind-stirred layers sum to Ekman transport at 90° to the wind — aimed at the gyre centers it builds hills of water, and blown offshore along Peru it pulls deep water up behind it.\r\n:::\r\n\r\nThat rule builds landscapes. Aimed toward the middle of each gyre, Ekman transport piles water into a broad, low hill; gravity pulls the hill downhill, Coriolis bends the runoff sideways, and the balance flows around the mound as geostrophic flow — a gyre that keeps turning even when the wind dies. And because Earth's rotation speed changes fastest at high latitudes, the eastern sides of gyres bow toward the equator early and spread out, while the currents on the western side hold course and squeeze the same water through far less room. Those western limbs — western boundary currents, in oceanographers' terms — are the express lanes the inequality called western intensification creates: the Kuroshio runs roughly fifteen times faster, twenty times narrower, and five times deeper than its eastern partner, the California Current.\r\n\r\n## The vertical connection\r\n\r\nWinds also move water away from places where it must be replaced. Where surface currents diverge — along the equator between the trade-driven currents, or around Antarctica in the divergence zone between the westward and eastward winds — deep water wells up. Where winds blow surface water offshore along a coast, as they do along Peru and California, the same rise happens right at the shore: coastal upwelling. This upwelling brings cold, nutrient-rich water into the light, and the ocean's great fisheries sit where it happens. Its mirror is downwelling: surface water converging and sinking, carrying oxygen downward and little else. The sharp boundary between the warm wind-stirred layer and the deep cold water below is the thermocline, and upwelling holds it shallow.\r\n\r\n## The deep overturning\r\n\r\nBelow the wind's reach lies the other 90% of the ocean, and it moves too — not by wind but by density. Cooling, evaporation, and ice formation strip heat and concentrate salt at the surface until polar water is dense enough to sink. This density-driven overturning — thermohaline circulation, from *thermo* (heat) and *haline* (salt) — has two nameable sites of deep water formation. In the Greenland Sea, Gulf Stream water arrives warm and salty, chills, and descends as North Atlantic Deep Water; in the Weddell Sea, the densest water in the ocean — Antarctic Bottom Water — forms and slides beneath everything else. Each water mass keeps the temperature–salinity fingerprint it had at the surface, so oceanographers can identify the deep layers by profile alone.\r\n\r\n::: {.epigraph}\r\nThis cycle of rising and sinking water transporting water between the surface and deep circulation has been referred to as the global oceanic \"conveyor belt\", and may take about 1000-2000 years to complete\r\n\r\n— Paul Webb, *Introduction to Oceanography*\r\n:::\r\n\r\nThe conveyor carries consequences. It ships heat poleward and cold water toward the tropics; it delivers oxygen to deep life, so that young Atlantic bottom water is oxygen-rich while old Pacific deep water has spent its oxygen and gathered nutrients for centuries; and it is fragile in one specific way — melt enough fresh water at the sinking sites and the surface stops being dense enough to sink, throttling the whole loop and, with it, the Gulf Stream's heat delivery that keeps northern European ports ice-free.\r\n\r\n## The oscillation\r\n\r\nEvery two to seven years, the system above briefly rearranges itself. The trade winds slacken; the warm water piled in the western Pacific surges east; coastal Peru warms by as much as 8 °C and its upwelling fails. Fishermen named the Christmas-time arrival El Niño — the child. The cold-phase twin, La Niña, does the opposite: trades strengthen, upwelling intensifies, the eastern Pacific cools. The paired atmospheric pressure see-saw is the Southern Oscillation, and the whole coupled cycle is ENSO. A strong event reshuffles weather worldwide: the 2014–2016 El Niño brought drought to the Philippines and southern Africa, floods to Peru, and food or water insecurity to nearly a hundred million people.\r\n\r\n## One loop\r\n\r\nThat is the whole subject: winds spin the surface into gyres; rotation shapes them, fast in the west; divergence couples surface to depth; density overturns the ocean's full volume on a thousand-year clock; and an oscillation of the same wind engine periodically reshuffles all of it. Heat, nutrients, oxygen, and fish follow.\r\n\r\n::: {.sidebar .example}\r\nIn January 1992 a storm washed twelve containers off the ship *Ever Laurel* in the mid-Pacific; one held over 28,000 plastic bath toys. They began washing ashore near Sitka, Alaska ten months later, then along Alaska and Washington, and over the following years on the Pacific coasts of South America and Australia — some even rounding into the North Atlantic at Newfoundland and Scotland. An accidental fleet of drifters, they let oceanographers check the map of the surface circulation they ride.\r\n:::"
    },
    "article": {
      "url": "https://essay.majerus.us/rivers-in-the-ocean-the-two-engines-of-seawater-circulation/",
      "title": "Rivers in the Ocean: The Two Engines of Seawater Circulation",
      "summary": "How prevailing winds spin the surface gyres, how Earth's rotation concentrates their speed on western edges, how cold salty water sinks and creeps for a thousand years, and how El Niño briefly rearranges the whole system.",
      "estimatedMinutes": 8
    }
  },
  "provenance": {
    "collaboration": "ai",
    "contributors": [
      {
        "name": "ZCode (GLM 5.3 Flash)",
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
      "puzzleId": "ocean-circulation",
      "puzzleRevision": "fnv1a32:05bcac77",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:gyre": {
          "x": 842.17,
          "y": 286.96,
          "pinned": true
        },
        "term:Gulf Stream": {
          "x": 1043.76,
          "y": 399.55,
          "pinned": true
        },
        "term:Kuroshio Current": {
          "x": 1041.82,
          "y": 215.01,
          "pinned": true
        },
        "term:Antarctic Circumpolar Current": {
          "x": 828.42,
          "y": 172.16,
          "pinned": true
        },
        "term:Ekman spiral": {
          "x": 657.19,
          "y": 539.23,
          "pinned": true
        },
        "term:western intensification": {
          "x": 746.86,
          "y": 424.39,
          "pinned": true
        },
        "term:geostrophic flow": {
          "x": 551.56,
          "y": 457.7,
          "pinned": true
        },
        "term:upwelling": {
          "x": 378.52,
          "y": 270.79,
          "pinned": false
        },
        "term:downwelling": {
          "x": 280.51,
          "y": 172.44,
          "pinned": true
        },
        "term:coastal upwelling": {
          "x": 239.79,
          "y": 306.72,
          "pinned": false
        },
        "term:divergence zone": {
          "x": 133.63,
          "y": 196.98,
          "pinned": true
        },
        "term:thermohaline circulation": {
          "x": 236.27,
          "y": 483.84,
          "pinned": false
        },
        "term:North Atlantic Deep Water": {
          "x": 344.15,
          "y": 674.11,
          "pinned": true
        },
        "term:water mass": {
          "x": 161.95,
          "y": 619.96,
          "pinned": false
        },
        "term:Antarctic Bottom Water": {
          "x": 420.11,
          "y": 563.19,
          "pinned": true
        },
        "term:El Niño": {
          "x": 490.13,
          "y": 234.5,
          "pinned": false
        },
        "term:La Niña": {
          "x": 486.74,
          "y": 81.76,
          "pinned": true
        },
        "term:Southern Oscillation": {
          "x": 620.79,
          "y": 145.08,
          "pinned": true
        },
        "term:western boundary current": {
          "x": 871.69,
          "y": 528.88,
          "pinned": true
        },
        "term:Ekman transport": {
          "x": 527.62,
          "y": 360.43,
          "pinned": true
        },
        "term:deep water formation": {
          "x": 1012.9,
          "y": 656.38,
          "pinned": true
        },
        "term:return flow": {
          "x": 355.04,
          "y": 379.28,
          "pinned": false
        },
        "term:thermocline": {
          "x": 398.99,
          "y": 143.92,
          "pinned": true
        },
        "term:trade winds": {
          "x": 648.14,
          "y": 264.87,
          "pinned": true
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 5933.22,
        "score": 5933.220460602877
      },
      "solutionLayout": null,
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-12T15:37:03.671Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "ocean-circulation",
      "puzzleRevision": "fnv1a32:05bcac77",
      "board": {
        "width": 1150,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 771.83,
          "y": 161.92,
          "pinned": true
        },
        "cluster:1": {
          "x": 983.89,
          "y": 428.52,
          "pinned": true
        },
        "cluster:2": {
          "x": 624.12,
          "y": 593.72,
          "pinned": true
        },
        "cluster:3": {
          "x": 168.81,
          "y": 512.77,
          "pinned": true
        },
        "cluster:4": {
          "x": 339.68,
          "y": 256.74,
          "pinned": true
        }
      },
      "bridges": {
        "term:western boundary current": {
          "x": 1027.84,
          "y": 94.38,
          "pinned": true
        },
        "term:Ekman transport": {
          "x": 765.93,
          "y": 415.08,
          "pinned": true
        },
        "term:deep water formation": {
          "x": 134.21,
          "y": 91.01,
          "pinned": true
        },
        "term:return flow": {
          "x": 396.67,
          "y": 531.84,
          "pinned": true
        },
        "term:thermocline": {
          "x": 510.98,
          "y": 403.99,
          "pinned": true
        },
        "term:trade winds": {
          "x": 555.51,
          "y": 282.48,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "gyre",
          "Gulf Stream",
          "Kuroshio Current",
          "Antarctic Circumpolar Current"
        ],
        "cluster:1": [
          "Ekman spiral",
          "western intensification",
          "geostrophic flow"
        ],
        "cluster:2": [
          "upwelling",
          "downwelling",
          "coastal upwelling",
          "divergence zone"
        ],
        "cluster:3": [
          "thermohaline circulation",
          "North Atlantic Deep Water",
          "water mass",
          "Antarctic Bottom Water"
        ],
        "cluster:4": [
          "El Niño",
          "La Niña",
          "Southern Oscillation"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "Gulf Stream",
          "Antarctic Circumpolar Current",
          "Kuroshio Current",
          "gyre"
        ],
        "cluster:1": [
          "Ekman spiral",
          "western intensification",
          "geostrophic flow"
        ],
        "cluster:2": [
          "upwelling",
          "coastal upwelling",
          "divergence zone",
          "downwelling"
        ],
        "cluster:3": [
          "Antarctic Bottom Water",
          "North Atlantic Deep Water",
          "thermohaline circulation",
          "water mass"
        ],
        "cluster:4": [
          "La Niña",
          "Southern Oscillation",
          "El Niño"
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
        "totalLength": 3043.304543881889
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-12T15:38:29.937Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "ocean-circulation",
      "puzzleRevision": "fnv1a32:05bcac77",
      "board": {
        "width": 1150,
        "height": 740
      },
      "nodes": {
        "term:gyre": {
          "x": 546.7,
          "y": 252.57
        },
        "term:Gulf Stream": {
          "x": 561.25,
          "y": 41.86
        },
        "term:Kuroshio Current": {
          "x": 670.7,
          "y": 107.51
        },
        "term:Antarctic Circumpolar Current": {
          "x": 386.22,
          "y": 101.89
        },
        "term:Ekman spiral": {
          "x": 1053.24,
          "y": 216.22
        },
        "term:western intensification": {
          "x": 891.98,
          "y": 167.75
        },
        "term:geostrophic flow": {
          "x": 754.08,
          "y": 250.73
        },
        "term:upwelling": {
          "x": 716.05,
          "y": 471.35
        },
        "term:downwelling": {
          "x": 882.91,
          "y": 686.15
        },
        "term:coastal upwelling": {
          "x": 954.03,
          "y": 463.6
        },
        "term:divergence zone": {
          "x": 1050.54,
          "y": 534.04
        },
        "term:thermohaline circulation": {
          "x": 428.21,
          "y": 504.15
        },
        "term:North Atlantic Deep Water": {
          "x": 128.39,
          "y": 498.66
        },
        "term:water mass": {
          "x": 244.91,
          "y": 701.31
        },
        "term:Antarctic Bottom Water": {
          "x": 544.05,
          "y": 702.01
        },
        "term:El Niño": {
          "x": 338.83,
          "y": 424.33
        },
        "term:La Niña": {
          "x": 254.48,
          "y": 178.44
        },
        "term:Southern Oscillation": {
          "x": 224.12,
          "y": 356.42
        },
        "term:western boundary current": {
          "x": 855.26,
          "y": 40.98
        },
        "term:Ekman transport": {
          "x": 732.93,
          "y": 365.6
        },
        "term:deep water formation": {
          "x": 127.51,
          "y": 40.06
        },
        "term:return flow": {
          "x": 584.63,
          "y": 563.29
        },
        "term:thermocline": {
          "x": 532.35,
          "y": 382.06
        },
        "term:trade winds": {
          "x": 419.43,
          "y": 314.54
        },
        "cluster:0": {
          "x": 515.32,
          "y": 176.03
        },
        "cluster:1": {
          "x": 940.28,
          "y": 325.46
        },
        "cluster:2": {
          "x": 877.95,
          "y": 602.11
        },
        "cluster:3": {
          "x": 398.45,
          "y": 623.92
        },
        "cluster:4": {
          "x": 308.18,
          "y": 252.71
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-12T15:35:35.427Z"
    }
  },
  "board": {
    "sizeFactor": 1.2,
    "source": "author",
    "savedAt": "2026-12-12T15:38:25.387Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
