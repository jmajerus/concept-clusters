// Generated from content/puzzles/phonetics-acoustics-and-prosody.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "phonetics-acoustics-and-prosody",
  "title": "Beyond the Isolated Sound — Speech Acoustics, Perception, and Prosodic Rhythm",
  "category": "linguistics",
  "subcategories": {
    "linguistics": "phonetics-phonology"
  },
  "info": {
    "text": "Traces speech from vocal-tract acoustics and cochlear frequency decoding through coarticulation, word-boundary juncture, tone-unit intonation structure, and rhythmic timing.",
    "citations": [
      {
        "title": "The Language Puzzle",
        "author": "Steven Mithen",
        "publisher": "Basic Books",
        "year": "2024",
        "pages": "Ch. 3, 'Words and language: Prosody' & Ch. 5, 'Speaking and hearing' (e-book file pp. 34, 63–70, 73–78)"
      },
      {
        "title": "An Introduction to Information Theory: Symbols, Signals and Noise",
        "author": "John R. Pierce",
        "publisher": "Dover Publications",
        "year": "2012",
        "pages": "Ch. VII, 'Efficient Encoding' (EPUB reading locations 130–136)"
      },
      {
        "title": "The Oxford Dictionary of English Grammar",
        "author": "Edmund Weiner & Sylvia Chalker",
        "publisher": "Oxford University Press",
        "year": "1994",
        "pages": "Entries 'attitudinal', 'coarticulation', 'formant', 'intonation', 'juncture', 'phonetics', 'pitch', 'stress', 'stress-timed', 'suprasegmental', 'syllable-timed', 'tone', 'tone unit', 'weak form' (e-book file pp. 57, 88, 188, 219, 248, 253, 343, 347, 432, 446–447, 461–462, 487)"
      },
      {
        "title": "Linguistics: A Complete Introduction",
        "author": "David Hornsby",
        "publisher": "Hodder & Stoughton (Teach Yourself)",
        "year": "2014",
        "pages": "Ch. 4, 'Suprasegmentals' (e-book file pp. 63–65)"
      },
      {
        "title": "Language: An Introduction to the Study of Speech",
        "author": "Edward Sapir",
        "publisher": "Harcourt, Brace (e-book edition)",
        "year": "2011",
        "pages": "Ch. III, 'The Sounds of Language' (e-book file pp. 21–23)"
      }
    ]
  },
  "clusters": [
    {
      "id": "acoustics-and-resonance",
      "name": "Vocal-Tract Acoustics and Resonance",
      "color": "teal",
      "fact": "Voiced speech begins as harmonic air pulses at the vibrating vocal folds and acquires its recognizable vowel and consonant qualities when the supralaryngeal vocal tract amplifies specific resonant frequency bands called formants.",
      "terms": [
        "formant",
        "supralaryngeal vocal tract",
        "harmonic overtone",
        "acoustic phonetics",
        "vocoder"
      ],
      "seeds": [
        "formant",
        "supralaryngeal vocal tract"
      ],
      "termInfo": {
        "acoustic phonetics": {
          "text": "The branch of phonetics that analyzes the physical properties of speech sound waves—frequency, amplitude, duration, and resonant structure—linking articulation to perception.",
          "links": [
            {
              "href": "wiki:Acoustic phonetics"
            }
          ]
        },
        "formant": {
          "text": "One of two or three prominent resonant frequency bands shaped by the vocal tract that define a vowel's acoustic quality (with the first formant correlating closely with tongue height).",
          "links": [
            {
              "href": "wiki:Formant"
            }
          ]
        },
        "harmonic overtone": {
          "text": "Integer-multiple frequencies accompanying the vocal folds' fundamental vibration rate, providing the rich acoustic spectrum that the vocal tract filters into formants.",
          "links": [
            {
              "href": "wiki:Harmonic"
            }
          ]
        },
        "supralaryngeal vocal tract": {
          "text": "The resonating cavity above the larynx—comprising horizontal oral and vertical pharyngeal chambers of roughly equal length in modern humans—whose moveable tongue, jaw, lips, and soft palate shape formants.",
          "links": [
            {
              "href": "wiki:Vocal tract"
            }
          ]
        },
        "vocoder": {
          "text": "Homer Dudley's voice-encoding analyzer and synthesizer, which reconstructs intelligible speech from slowly varying vocal-tract filter bands plus voiced pitch or voiceless hiss—demonstrating source-filter separation.",
          "links": [
            {
              "href": "wiki:Vocoder"
            }
          ]
        }
      },
      "info": {
        "text": "How vocal-tract anatomy and resonance filter raw laryngeal sound waves into structured frequency patterns.",
        "links": [
          {
            "href": "wiki:Acoustic phonetics"
          }
        ]
      }
    },
    {
      "id": "speech-stream-and-perception",
      "name": "Continuous Speech and Auditory Decoding",
      "color": "blue",
      "fact": "Spoken words arrive not as neatly separated letters with pauses between them, but as overlapping articulatory gestures decoded by an auditory system finely tuned to speech frequencies.",
      "terms": [
        "coarticulation",
        "juncture",
        "auditory phonetics",
        "cochlea",
        "occupied bandwidth"
      ],
      "seeds": [
        "coarticulation",
        "juncture"
      ],
      "termInfo": {
        "auditory phonetics": {
          "text": "The branch of phonetics studying how listeners hear, decompose, and categorize speech waves—revealing, for instance, that the ear treats two different /s/ waveforms as identical when their broad frequency profiles match.",
          "links": [
            {
              "href": "wiki:Auditory phonetics"
            }
          ]
        },
        "coarticulation": {
          "text": "The physical overlap of articulatory gestures across neighboring sounds in connected speech, showing that apparent phoneme assimilation often arises from blended muscular movements.",
          "links": [
            {
              "href": "wiki:Coarticulation"
            }
          ]
        },
        "cochlea": {
          "text": "The fluid-filled, spiral-shaped inner-ear cavity whose basilar membrane and hair cells decompose incoming speech waves by frequency before transmitting neural signals to the primary auditory cortex.",
          "links": [
            {
              "href": "wiki:Cochlea"
            }
          ]
        },
        "juncture": {
          "text": "The phonetic transition cues—such as vowel length, consonant force, and pitch—that let listeners separate continuous speech into distinct word boundaries (for example, grey day versus grade A) without silent pauses.",
          "links": [
            {
              "href": "wiki:Juncture"
            }
          ]
        },
        "occupied bandwidth": {
          "text": "The frequency range to which an auditory system is most keenly attuned: modern humans have an unusually wide 2–4 kHz sensitivity peak matching the acoustic energy of consonants such as /t/, /k/, /f/, and /s/.",
          "links": [
            {
              "href": "wiki:Hearing range"
            }
          ]
        }
      },
      "info": {
        "text": "How continuous overlapping gestures and subtle boundary cues are decomposed by the ear into perceived words.",
        "links": [
          {
            "href": "wiki:Speech perception"
          }
        ]
      }
    },
    {
      "id": "intonation-and-tone-units",
      "name": "Intonation Structure and Pitch Contours",
      "color": "amber",
      "fact": "Utterance melody is organized into discrete tone units built around one prominent tonic syllable carrying an obligatory pitch movement, conveying both grammatical phrasing and speaker attitude.",
      "terms": [
        "tone unit",
        "nuclear tone",
        "pitch contour",
        "tonic syllable",
        "attitudinal meaning"
      ],
      "seeds": [
        "tone unit",
        "nuclear tone"
      ],
      "termInfo": {
        "attitudinal meaning": {
          "text": "Expressive or interpersonal stance—such as enthusiasm, grudging agreement, incredulity, or irony—conveyed through intonation and prosodic delivery beyond literal word meaning.",
          "links": [
            {
              "href": "wiki:Prosody (linguistics)"
            }
          ]
        },
        "nuclear tone": {
          "text": "The obligatory, prominent pitch movement—such as a fall, rise, rise-fall, fall-rise, or level pitch—that forms the core of every tone unit.",
          "links": [
            {
              "href": "wiki:Intonation (linguistics)"
            }
          ]
        },
        "pitch contour": {
          "text": "The trajectory of rising, falling, or level pitch traced across a syllable, word, or multi-syllable tone unit—distinguishing statements from questions or lexical words in tone languages like Thai.",
          "links": [
            {
              "href": "wiki:Pitch contour"
            }
          ]
        },
        "tone unit": {
          "text": "The basic structural unit of intonation (also called a tone group), containing an obligatory nuclear pitch change with optional pre-head, head, and tail; speakers divide clauses into one or more tone units.",
          "links": [
            {
              "href": "wiki:Intonation (linguistics)"
            }
          ]
        },
        "tonic syllable": {
          "text": "The single most prominent syllable in a tone unit, carrying both primary stress and the onset of the nuclear tone's pitch movement.",
          "links": [
            {
              "href": "wiki:Intonation (linguistics)"
            }
          ]
        }
      },
      "info": {
        "text": "The internal architecture of spoken intonation phrases and the communicative work performed by pitch movements.",
        "links": [
          {
            "href": "wiki:Intonation (linguistics)"
          }
        ]
      }
    },
    {
      "id": "rhythm-and-prominence",
      "name": "Speech Rhythm, Timing, and Prominence",
      "color": "magenta",
      "fact": "Languages pace connected speech through contrasting rhythmic tendencies—either timing regular beats on stressed syllables while compressing weak grammatical words, or giving each syllable roughly equal weight—while stress placement distinguishes words and highlights focus.",
      "terms": [
        "stress-timed rhythm",
        "syllable-timed rhythm",
        "weak form",
        "lexical stress",
        "contrastive stress"
      ],
      "seeds": [
        "stress-timed rhythm",
        "syllable-timed rhythm"
      ],
      "termInfo": {
        "contrastive stress": {
          "text": "Shifting the tonic prominence onto a specific word to contrast it against an implied alternative—for example, stressing 'Neanderthals' versus 'language' in 'The Neanderthals didn't have language'.",
          "links": [
            {
              "href": "wiki:Stress (linguistics)"
            }
          ]
        },
        "lexical stress": {
          "text": "The relatively fixed stress pattern belonging to an individual word, capable of distinguishing parts of speech (noun 'EXports vs. verb ex'PORT) or compounds from phrases ('greenhouse vs. 'green 'house).",
          "links": [
            {
              "href": "wiki:Stress (linguistics)"
            }
          ]
        },
        "stress-timed rhythm": {
          "text": "A rhythmic tendency (typical of English) in which stressed syllables recur at roughly regular intervals while intervening unstressed syllables are compressed and reduced.",
          "links": [
            {
              "href": "wiki:Isochrony"
            }
          ]
        },
        "syllable-timed rhythm": {
          "text": "A rhythmic tendency (often exemplified by French) in which each syllable receives roughly comparable duration rather than compressing unstressed syllables between heavy beats.",
          "links": [
            {
              "href": "wiki:Isochrony"
            }
          ]
        },
        "weak form": {
          "text": "The normal unaccented pronunciation of a grammatical word (such as a, the, of, to, do, or you) with a reduced weak vowel like schwa in non-prominent positions, contrasted with its accented strong form.",
          "links": [
            {
              "href": "wiki:Stress and vowel reduction in English"
            }
          ]
        }
      },
      "info": {
        "text": "How temporal pacing, vowel weakening, and word- or phrase-level stress structure the rhythm of spoken utterances.",
        "links": [
          {
            "href": "wiki:Isochrony"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "pitch",
      "term": "pitch",
      "clusters": [
        0,
        2
      ],
      "fact": "The rate of vocal-fold vibration in the larynx determines the perceived pitch of a voiced sound, supplying the acoustic carrier that languages shape into nuclear tones and utterance-wide pitch contours.",
      "info": {
        "text": "Perceived voice height determined by vocal-fold vibration frequency—faster vibration produces higher pitch, slower vibration produces lower pitch.",
        "links": [
          {
            "href": "wiki:Pitch (music)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        null,
        "pitch contour"
      ],
      "direction": {
        "kind": "through",
        "from": 0,
        "to": 2
      }
    },
    {
      "id": "anticipatory-nasalization",
      "term": "anticipatory nasalization",
      "clusters": [
        0,
        1
      ],
      "fact": "When a speaker lowers the soft palate early during a vowel before a nasal consonant (as in ran or man), nasal cavity resonance colors the vowel acoustically while demonstrating coarticulatory overlap across adjacent segments in the continuous speech stream.",
      "info": {
        "text": "Early lowering of the velum during a vowel in readiness for a following nasal consonant, coupling nasal resonance into the vowel before the consonant begins.",
        "links": [
          {
            "href": "wiki:Nasalization"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "supralaryngeal vocal tract",
        "coarticulation"
      ]
    },
    {
      "id": "sentence-stress",
      "term": "sentence stress",
      "clusters": [
        2,
        3
      ],
      "fact": "Sentence stress highlights content words while leaving grammatical words unaccented in weak forms, and operates structurally not over abstract written sentences but over spoken tone units, anchoring the tonic syllable where the nuclear pitch movement falls.",
      "info": {
        "text": "The distribution of prominence across words in a spoken utterance, organizing speech rhythm while anchoring the tone unit's nuclear pitch movement.",
        "links": [
          {
            "href": "wiki:Stress (linguistics)"
          }
        ]
      },
      "relationKind": "foundation",
      "idealTerms": [
        "tone unit",
        "weak form"
      ]
    }
  ],
  "lenses": [
    {
      "id": "wave-to-ear-pipeline",
      "prompt": "Which four concepts name (1) the multiple frequencies generated alongside vocal-fold vibration, (2) the prominent resonant frequency bands amplified by the vocal tract, (3) the inner-ear organ that sorts frequencies along the basilar membrane, and (4) the frequency window of heightened human auditory sensitivity?",
      "explanation": "Harmonic overtones are the multiple frequencies generated at the vocal folds; formants are the prominent resonant frequency bands amplified by the vocal tract; the cochlea is the fluid-filled inner-ear organ sorting frequencies along the basilar membrane; and occupied bandwidth is the frequency window of maximum auditory sensitivity (2–4 kHz in humans). The supralaryngeal vocal tract is the anatomical resonator rather than a frequency band or ear structure, and the vocoder is an engineering encoder.",
      "label": "Acoustic Signal to Auditory Frequency Map",
      "targets": [
        "harmonic overtone",
        "formant",
        "cochlea",
        "occupied bandwidth"
      ],
      "reasons": {
        "cochlea": "Fluid-filled inner-ear spiral whose basilar membrane decomposes speech waves into frequency components.",
        "formant": "Prominent resonant frequency band shaped by the vocal tract that determines vowel quality.",
        "harmonic overtone": "Multiple frequencies of vocal-fold vibration providing the spectrum filtered into formants.",
        "occupied bandwidth": "The organism's frequency range of maximum auditory sensitivity (2–4 kHz in modern humans)."
      }
    },
    {
      "id": "continuous-speech-cues",
      "prompt": "Real speech flows without printed spaces between letters or words. Which three concepts specifically show how adjacent articulatory gestures overlap physically (including nasal resonance spilling onto a preceding vowel) or how phonetic transition cues mark word boundaries without silent pauses?",
      "explanation": "Coarticulation captures the physical overlap of articulatory gestures across neighboring sounds; anticipatory nasalization (lowering the soft palate during the vowel of ran or man) is a concrete example showing both nasal resonance and segmental overlap; and juncture names the subtle phonetic boundary cues (vowel length, stop force) that distinguish grey day from grade A without pauses. Auditory phonetics and cochlea concern hearing mechanics rather than speech-stream overlap or word-boundary transitions.",
      "label": "Overlap and Boundaries in Continuous Speech",
      "targets": [
        "coarticulation",
        "anticipatory nasalization",
        "juncture"
      ],
      "reasons": {
        "anticipatory nasalization": "Early velum lowering couples nasal resonance onto a vowel before /n/, blurring segmental boundaries.",
        "coarticulation": "Physical blending and overlap of articulatory gestures across neighboring phones.",
        "juncture": "Subtle phonetic transition cues (vowel duration, stop force) separating word boundaries like grey day vs. grade A."
      }
    },
    {
      "id": "intonation-architecture",
      "prompt": "Which five concepts name the structural building blocks of spoken intonation—the perceived voice height that carries it, the basic intonational phrase, the anchor syllable, the obligatory pitch movement on that syllable, and the pitch trajectory traced across syllables?",
      "explanation": "Pitch supplies the perceived vocal-fold vibration height; the tone unit is the basic structural phrase of intonation; the tonic syllable is the prominent anchor inside that unit; the nuclear tone is the obligatory pitch movement it carries; and pitch contour traces the rising, falling, or level trajectory across syllables. Attitudinal meaning names an expressive pragmatic function carried by intonation rather than a structural pitch component.",
      "label": "Structural Components of Intonation",
      "targets": [
        "pitch",
        "tone unit",
        "tonic syllable",
        "nuclear tone",
        "pitch contour"
      ],
      "reasons": {
        "nuclear tone": "The obligatory marked pitch movement (fall, rise, fall-rise, etc.) at the core of a tone unit.",
        "pitch": "Perceived frequency height from vocal-fold vibration that serves as intonation's acoustic carrier.",
        "pitch contour": "The rising, falling, or level pitch trajectory spanning syllables or an entire tone unit.",
        "tone unit": "The basic phrase-level unit of intonation containing one obligatory nuclear tone.",
        "tonic syllable": "The prominent anchor syllable in a tone unit where primary stress and nuclear pitch change meet."
      }
    },
    {
      "id": "prominence-and-timing",
      "prompt": "Which six concepts explain how English organizes prominence and timing across spoken utterances—compressing unaccented grammatical words between roughly regular stressed beats, distinguishing word-level from utterance-level stress, and shifting focus onto the prominent syllable of a contrasted word?",
      "explanation": "Stress-timed rhythm paces stressed beats evenly while compressing unstressed intervals; weak forms are the reduced unaccented pronunciations of grammatical words between beats; lexical stress sets word-level prominence; sentence stress distributes prominence over a tone unit's content words; contrastive stress shifts focus onto a contrasted item; and the tonic syllable is the prominent syllable onto which that nuclear prominence lands. Syllable-timed rhythm is excluded because it gives syllables roughly equal duration (as in French) rather than compressing unstressed grammatical words between beats.",
      "label": "Stress, Focus, and Rhythmic Compression",
      "targets": [
        "stress-timed rhythm",
        "weak form",
        "lexical stress",
        "sentence stress",
        "contrastive stress",
        "tonic syllable"
      ],
      "reasons": {
        "contrastive stress": "Shifts primary prominence onto a specific word to contrast it against an implied alternative.",
        "lexical stress": "Fixes relative prominence within individual words (e.g., noun 'EXports vs. verb ex'PORT).",
        "sentence stress": "Highlights content words over grammatical words across a spoken tone unit.",
        "stress-timed rhythm": "Paces stressed syllables at roughly regular intervals while compressing intervening unstressed syllables.",
        "tonic syllable": "The prominent tone-unit syllable onto which nuclear and contrastive prominence lands.",
        "weak form": "The reduced, unaccented pronunciation of grammatical words (a, the, of, do) between stressed beats."
      }
    }
  ],
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Speech as Acoustic Wave and Prosodic Structure",
    "summary": "How vocal-tract resonance, cochlear decoding, coarticulation, tone-unit intonation, and rhythmic timing organize speech beyond individual segments.",
    "estimatedMinutes": 5,
    "content": {
      "mediaType": "text/markdown",
      "text": "Phonetic transcriptions line up symbols one after another like printed letters, yet real speech is a continuous wave of vibrating air. Understanding spoken language beyond isolated segments requires following that wave from the larynx and vocal tract into the ear, and seeing how pitch, rhythm, and prominence organize entire utterances.\r\n\r\n## From Vocal-Tract Resonance to the Ear\r\n\r\nWhen exhaled air passes through vibrating vocal folds in the larynx, the rate of vibration sets the voice's **pitch**, accompanied by a rich stack of **harmonic overtones**. That raw signal enters the **supralaryngeal vocal tract**—the coupled throat, oral, and nasal chambers above the larynx—whose moveable tongue, jaw, lips, and soft palate act as a tunable resonator. By changing the tract's shape, speakers amplify two or three prominent frequency bands known as **formants**, which give every vowel its recognizable color (for example, the first formant tracks tongue height). **Acoustic phonetics** measures these physical wave patterns directly, and Homer Dudley's **vocoder** proved the principle in engineering: because vocal-tract shapes shift far more slowly than raw air-pressure fluctuations, intelligible speech can be reconstructed by transmitting only voiced pitch (or voiceless hiss) plus the slowly changing strength of a handful of frequency bands.\r\n\r\nAt the receiving end, **auditory phonetics** traces how listeners turn those waves back into words. Air vibrations travel through the eardrum and middle-ear ossicles into the fluid-filled **cochlea**, where hair cells along the basilar membrane sort high and low frequencies before sending neural impulses to the auditory cortex. Compared with non-human primates, modern humans possess a broad mid-range **occupied bandwidth** peaking at 2–4 kHz—right where voiceless consonants such as `/t/`, `/k/`, `/f/`, and `/s/` concentrate their acoustic energy.\r\n\r\n## Continuous Speech: Coarticulation and Juncture\r\n\r\nBecause articulators move smoothly rather than snapping from one static pose to the next, neighboring sounds bleed into one another through **coarticulation**. As David Hornsby illustrates with *ran* versus *rat*, speakers lower the soft palate in readiness for `/n/` before the vowel ends, producing **anticipatory nasalization** that couples nasal resonance onto the vowel itself. Continuous speech rarely pauses between words either; instead, listeners rely on **juncture**—subtle phonetic cues such as longer word-final vowels and stronger word-initial stops—to distinguish *grey day* from *grade A*.\r\n\r\n::: {.note .insight}\r\nSpeech carries far more information per word than printed text: alongside segmental identity, the same continuous wave encodes pitch contours, rhythmic grouping, word-boundary juncture, and speaker attitude.\r\n:::\r\n\r\n## Intonation Structure and Speech Rhythm\r\n\r\nAbove the individual segment, British intonational analysis divides spoken utterances into **tone units** (or tone groups), comparable to clauses in syntax. Every tone unit contains one obligatory **nuclear tone**—a marked fall, rise, rise-fall, fall-rise, or level pitch movement—anchored on its most prominent **tonic syllable**. Across syllables and clauses, the resulting **pitch contour** distinguishes statements from questions, separates restrictive from non-restrictive relative clauses (*My sister who lives in New Zealand…* vs. *My sister, who lives in New Zealand,…*), and conveys **attitudinal meaning** such as sarcasm, incredulity, or grudging agreement.\r\n\r\nRhythm and prominence interlock with intonation. At the word level, **lexical stress** distinguishes pairs like noun *'EXports* from verb *ex'PORT* or compound *'greenhouse* from phrase *'green 'house*. Across connected utterances, **sentence stress** highlights content words while leaving grammatical words (*a, the, of, to, do, you*) unaccented in reduced **weak forms**—and speakers can move the tonic syllable via **contrastive stress** to spotlight a specific alternative (*The NEANDERTHALS didn't have language* vs. *The Neanderthals didn't have LANGUAGE*). Languages also lean toward contrasting temporal styles: **stress-timed rhythm** (typical of English) paces stressed beats at roughly regular intervals while compressing intervening unstressed syllables, whereas **syllable-timed rhythm** (typical of French) gives each syllable more comparable duration."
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
      "puzzleId": "phonetics-acoustics-and-prosody",
      "puzzleRevision": "fnv1a32:581993bf",
      "board": {
        "width": 960,
        "height": 620
      },
      "nodes": {
        "term:formant": {
          "x": 195.4,
          "y": 423.35,
          "pinned": false
        },
        "term:supralaryngeal vocal tract": {
          "x": 346.92,
          "y": 434.29,
          "pinned": false
        },
        "term:harmonic overtone": {
          "x": 75.55,
          "y": 453.05,
          "pinned": false
        },
        "term:acoustic phonetics": {
          "x": 200.55,
          "y": 550.01,
          "pinned": false
        },
        "term:vocoder": {
          "x": 145.67,
          "y": 345.84,
          "pinned": false
        },
        "term:coarticulation": {
          "x": 723.01,
          "y": 401.38,
          "pinned": false
        },
        "term:juncture": {
          "x": 810.29,
          "y": 479.75,
          "pinned": false
        },
        "term:auditory phonetics": {
          "x": 813.81,
          "y": 283.51,
          "pinned": false
        },
        "term:cochlea": {
          "x": 862.9,
          "y": 400.36,
          "pinned": false
        },
        "term:occupied bandwidth": {
          "x": 700.02,
          "y": 548.39,
          "pinned": false
        },
        "term:tone unit": {
          "x": 216.47,
          "y": 125.37,
          "pinned": false
        },
        "term:nuclear tone": {
          "x": 131.9,
          "y": 48.73,
          "pinned": false
        },
        "term:pitch contour": {
          "x": 236.44,
          "y": 240.94,
          "pinned": false
        },
        "term:tonic syllable": {
          "x": 279.89,
          "y": 23,
          "pinned": false
        },
        "term:attitudinal meaning": {
          "x": 96.63,
          "y": 190.04,
          "pinned": false
        },
        "term:stress-timed rhythm": {
          "x": 475.55,
          "y": 220.73,
          "pinned": false
        },
        "term:syllable-timed rhythm": {
          "x": 644.09,
          "y": 263.93,
          "pinned": false
        },
        "term:weak form": {
          "x": 349.7,
          "y": 272.8,
          "pinned": false
        },
        "term:lexical stress": {
          "x": 595.87,
          "y": 113.22,
          "pinned": false
        },
        "term:contrastive stress": {
          "x": 458.06,
          "y": 57.12,
          "pinned": false
        },
        "term:pitch": {
          "x": 231.47,
          "y": 345.52,
          "pinned": false
        },
        "term:anticipatory nasalization": {
          "x": 555.56,
          "y": 435.32,
          "pinned": false
        },
        "term:sentence stress": {
          "x": 337.63,
          "y": 149.79,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 3547.63,
        "score": 3547.6297713563936
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-29T00:20:03.950Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "phonetics-acoustics-and-prosody",
      "puzzleRevision": "fnv1a32:581993bf",
      "board": {
        "width": 1010,
        "height": 650
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 169.15,
          "y": 364.06,
          "pinned": true
        },
        "cluster:1": {
          "x": 505,
          "y": 191.49,
          "pinned": false
        },
        "cluster:2": {
          "x": 505,
          "y": 474.51,
          "pinned": false
        },
        "cluster:3": {
          "x": 829.83,
          "y": 336.01,
          "pinned": true
        }
      },
      "bridges": {
        "term:pitch": {
          "x": 376.51,
          "y": 355.72,
          "pinned": false
        },
        "term:anticipatory nasalization": {
          "x": 260.45,
          "y": 166.08,
          "pinned": false
        },
        "term:sentence stress": {
          "x": 749.55,
          "y": 499.92,
          "pinned": false
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "formant",
          "supralaryngeal vocal tract",
          "harmonic overtone",
          "acoustic phonetics",
          "vocoder"
        ],
        "cluster:1": [
          "coarticulation",
          "juncture",
          "auditory phonetics",
          "cochlea",
          "occupied bandwidth"
        ],
        "cluster:2": [
          "tone unit",
          "nuclear tone",
          "pitch contour",
          "tonic syllable",
          "attitudinal meaning"
        ],
        "cluster:3": [
          "stress-timed rhythm",
          "syllable-timed rhythm",
          "weak form",
          "lexical stress",
          "contrastive stress"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "vocoder",
          "harmonic overtone",
          "supralaryngeal vocal tract",
          "acoustic phonetics",
          "formant"
        ],
        "cluster:1": [
          "cochlea",
          "coarticulation",
          "occupied bandwidth",
          "auditory phonetics",
          "juncture"
        ],
        "cluster:2": [
          "nuclear tone",
          "pitch contour",
          "attitudinal meaning",
          "tonic syllable",
          "tone unit"
        ],
        "cluster:3": [
          "lexical stress",
          "stress-timed rhythm",
          "syllable-timed rhythm",
          "contrastive stress",
          "weak form"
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
        "totalLength": 878.7973678162707
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T15:09:15.563Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "phonetics-acoustics-and-prosody",
      "puzzleRevision": "fnv1a32:581993bf",
      "board": {
        "width": 1010,
        "height": 650
      },
      "nodes": {
        "term:formant": {
          "x": 495.12,
          "y": 136.59
        },
        "term:supralaryngeal vocal tract": {
          "x": 755.3,
          "y": 126.55
        },
        "term:harmonic overtone": {
          "x": 445.72,
          "y": 82
        },
        "term:acoustic phonetics": {
          "x": 345.1,
          "y": 36
        },
        "term:vocoder": {
          "x": 839.27,
          "y": 35
        },
        "term:coarticulation": {
          "x": 730.46,
          "y": 318.97
        },
        "term:juncture": {
          "x": 942.81,
          "y": 253.94
        },
        "term:auditory phonetics": {
          "x": 750.47,
          "y": 483.18
        },
        "term:cochlea": {
          "x": 845.77,
          "y": 205.21
        },
        "term:occupied bandwidth": {
          "x": 927.34,
          "y": 479.36
        },
        "term:tone unit": {
          "x": 459.14,
          "y": 392.53
        },
        "term:nuclear tone": {
          "x": 528.71,
          "y": 613
        },
        "term:pitch contour": {
          "x": 588.32,
          "y": 392.31
        },
        "term:tonic syllable": {
          "x": 663.04,
          "y": 594.96
        },
        "term:attitudinal meaning": {
          "x": 388.72,
          "y": 613
        },
        "term:stress-timed rhythm": {
          "x": 91.82,
          "y": 499.16
        },
        "term:syllable-timed rhythm": {
          "x": 301.16,
          "y": 410.5
        },
        "term:weak form": {
          "x": 245.08,
          "y": 168.36
        },
        "term:lexical stress": {
          "x": 224.24,
          "y": 540.07
        },
        "term:contrastive stress": {
          "x": 114.86,
          "y": 120.17
        },
        "term:pitch": {
          "x": 535.65,
          "y": 219.94
        },
        "term:anticipatory nasalization": {
          "x": 707.37,
          "y": 243.27
        },
        "term:sentence stress": {
          "x": 363.66,
          "y": 283.53
        },
        "cluster:0": {
          "x": 648.6,
          "y": 37
        },
        "cluster:1": {
          "x": 833.13,
          "y": 388.41
        },
        "cluster:2": {
          "x": 469.16,
          "y": 492.53
        },
        "cluster:3": {
          "x": 155.78,
          "y": 324.69
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T15:10:36.113Z"
    }
  },
  "board": {
    "sizeFactor": 1.05,
    "source": "author",
    "savedAt": "2026-12-30T15:08:58.161Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
