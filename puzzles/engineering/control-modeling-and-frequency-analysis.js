// Generated from content/puzzles/control-modeling-and-frequency-analysis.ccpuzzle.json.
// Edit the canonical simplified source rather than editing this file directly.

import { definePuzzle } from "../../modules/puzzleManifest.js";

const puzzle = definePuzzle(import.meta.url, {
  "id": "control-modeling-and-frequency-analysis",
  "title": "From Differential Equations to Frequency Plots — Modeling Dynamics, Poles, and Stability",
  "category": "engineering",
  "subcategories": {
    "engineering": "control-systems"
  },
  "info": {
    "text": "How control engineers move a physical plant from differential equations and damping regimes into the Laplace s-plane and Bode/Nyquist frequency plots to diagnose oscillation, filtering, and closed-loop stability.",
    "citations": [
      {
        "title": "The Captains of Energy: Systems Dynamics from an Energy Perspective",
        "author": "Vincent C. Prantil and Timothy Decker",
        "publisher": "Morgan & Claypool Publishers",
        "year": "2015",
        "pages": "Ch. 2, pp. 13–20; Ch. 5, pp. 72–77, 83–89; Ch. 6, pp. 130–135"
      },
      {
        "title": "Fundamentals of Electronics: Book 3: Active Filters and Amplifier Frequency Response",
        "author": "Thomas F. Schubert Jr. and Ernest Kim",
        "publisher": "Morgan & Claypool Publishers",
        "year": "2016",
        "pages": "Ch. 9 §9.1, pp. 650–655; Ch. 10 §10.2, pp. 753–756; Ch. 11 §11.4, pp. 873–882"
      },
      {
        "title": "Differential Equations in 24 Hours: with Solutions and Historical Notes",
        "author": "Scott Imhoff",
        "publisher": "Outskirts Press",
        "year": "2016",
        "pages": "Part 3, Hour 19: Introduction to the Laplace Transform"
      },
      {
        "title": "Control Theory Tutorial",
        "author": "Steven A. Frank",
        "publisher": "Springer International Publishing",
        "year": "2018",
        "pages": "Ch. 2–3"
      }
    ]
  },
  "clusters": [
    {
      "id": "order-and-response-decomposition",
      "name": "Order and Response Decomposition",
      "color": "teal",
      "fact": "The number of distinct energy-storage modes sets a linear system's differential-equation order, splitting its time-domain motion into an initial-condition free decay (governed in first-order plants by a single time constant) and an externally driven forced response.",
      "terms": [
        "system order",
        "time constant",
        "free response",
        "forced response"
      ],
      "seeds": [
        "system order",
        "time constant"
      ],
      "termInfo": {
        "forced response": {
          "text": "The particular solution driven directly by an external input (step, ramp, or sinusoid); it persists after initial transients die out, forming the system's steady-state behavior.",
          "links": [
            {
              "href": "wiki:Linear differential equation"
            }
          ]
        },
        "free response": {
          "text": "The homogeneous solution to initial stored energy with external forcing set to zero; governed solely by internal system parameters, it forms the decaying transient in a stable plant.",
          "links": [
            {
              "href": "wiki:Transient response"
            }
          ]
        },
        "system order": {
          "text": "The difference between the highest and lowest derivatives in a governing equation—physically set by how many independent energy-storage types (potential alone for 1st order, potential plus kinetic for 2nd order) appear in the system.",
          "links": [
            {
              "href": "wiki:Ordinary differential equation"
            }
          ]
        },
        "time constant": {
          "text": "The characteristic timescale τ of a first-order linear system (such as RC, L/R, or m/b); its free exponential decay completes 63% of its change in one τ and reaches 98% within roughly 4τ.",
          "links": [
            {
              "href": "wiki:Time constant"
            }
          ]
        }
      },
      "info": {
        "text": "Conservation and balance laws (for charge, momentum, mass, or heat) produce linear differential equations whose order equals the number of distinct energy-storage types and whose total motion splits into transient decay plus forced steady state.",
        "links": [
          {
            "href": "wiki:Linear differential equation"
          }
        ]
      }
    },
    {
      "id": "second-order-damping",
      "name": "Second-Order Damping and Oscillation",
      "color": "blue",
      "fact": "When a system stores both potential and kinetic energy, its natural frequency and damping ratio divide transient decay into oscillatory underdamped, fastest non-oscillatory critically damped, and sluggish overdamped regimes.",
      "terms": [
        "damping ratio",
        "underdamped response",
        "natural frequency",
        "critically damped response",
        "overdamped response",
        "logarithmic decrement"
      ],
      "seeds": [
        "damping ratio",
        "underdamped response"
      ],
      "termInfo": {
        "critically damped response": {
          "text": "The boundary regime (ζ = 1) with two equal negative real roots, where dissipation just matches energy storage to return the system to equilibrium as fast as possible without oscillating.",
          "links": [
            {
              "href": "wiki:Damping"
            }
          ]
        },
        "damping ratio": {
          "text": "A dimensionless parameter ζ comparing dissipative resistance to energy storage (such as b / 2√(km)); it alone decides whether a second-order free response oscillates, sits on the critical fence, or decays sluggishly.",
          "links": [
            {
              "href": "wiki:Damping"
            }
          ]
        },
        "logarithmic decrement": {
          "text": "The natural logarithm δ = ln(x_N / x_{N+1}) of successive peak amplitudes in a decaying underdamped transient, used to measure an unknown damping ratio ζ directly from experimental vibration data.",
          "links": [
            {
              "href": "wiki:Logarithmic decrement"
            }
          ]
        },
        "natural frequency": {
          "text": "The intrinsic undamped angular oscillation rate ω_N (such as √(k/m) or 1/√(LC)) set purely by a second-order system's energy-storage elements, before friction lowers the observed damped frequency to ω_d = ω_N√(1 − ζ²).",
          "links": [
            {
              "href": "wiki:Natural frequency"
            }
          ]
        },
        "overdamped response": {
          "text": "The dissipation-dominated regime (ζ > 1) with two distinct negative real roots and two exponential decay timescales; excess friction prevents oscillation but slows settling compared with critical damping.",
          "links": [
            {
              "href": "wiki:Damping"
            }
          ]
        },
        "underdamped response": {
          "text": "The storage-dominated regime (0 ≤ ζ < 1) with complex-conjugate roots; potential and kinetic energy slosh back and forth as a harmonic oscillation inside an exponentially decaying envelope.",
          "links": [
            {
              "href": "wiki:Damping"
            }
          ]
        }
      },
      "info": {
        "text": "Systems storing both kinetic and potential energy can trade energy back and forth; the dimensionless damping ratio ζ compares dissipation against storage to classify every transient into one of three physical regimes.",
        "links": [
          {
            "href": "wiki:Damping"
          }
        ]
      }
    },
    {
      "id": "laplace-pole-zero",
      "name": "Laplace Domain and Pole-Zero Structure",
      "color": "amber",
      "fact": "The Laplace transform turns linear differential equations and cascaded blocks into algebraic transfer functions whose denominator poles, numerator zeros, and characteristic roots determine stability and dominant dynamics.",
      "terms": [
        "Laplace transform",
        "transfer function",
        "characteristic equation",
        "poles",
        "zeros",
        "right-half-plane pole",
        "dominant pole"
      ],
      "seeds": [
        "Laplace transform",
        "transfer function"
      ],
      "termInfo": {
        "Laplace transform": {
          "text": "The linear integral transform F(s) = ∫ f(t)e^(−st) dt that turns time-domain differentiation and integration into multiplication and division by s, allowing differential equations to be solved algebraically.",
          "links": [
            {
              "href": "wiki:Laplace transform"
            }
          ]
        },
        "characteristic equation": {
          "text": "The polynomial equation formed by setting a system's denominator (or 1 + L(s) = 0 in a feedback loop) to zero; its roots are the eigenvalues that fix every exponential decay rate and oscillation frequency.",
          "links": [
            {
              "href": "wiki:Characteristic equation (calculus)"
            }
          ]
        },
        "dominant pole": {
          "text": "The lowest-frequency pole of a multi-pole low-pass system when separated from the next pole or zero by at least a factor of four, allowing a high-order plant to be approximated closely as first order near its cutoff.",
          "links": [
            {
              "href": "wiki:Pole–zero plot"
            }
          ]
        },
        "poles": {
          "text": "The roots of a transfer function's denominator polynomial (equivalently the system eigenvalues), whose real parts set exponential decay or growth rates and whose imaginary parts set oscillation frequencies.",
          "links": [
            {
              "href": "wiki:Pole–zero plot"
            }
          ]
        },
        "right-half-plane pole": {
          "text": "A pole with a strictly positive real part (Re(s) > 0), producing an exponential mode e^(+σt) that grows without bound and renders a linear system unstable.",
          "links": [
            {
              "href": "wiki:Stability theory"
            }
          ]
        },
        "transfer function": {
          "text": "The s-domain ratio G(s) = Y(s)/U(s) of output to input under zero initial conditions; cascading blocks in series multiplies their transfer functions instead of merging high-order differential equations.",
          "links": [
            {
              "href": "wiki:Transfer function"
            }
          ]
        },
        "zeros": {
          "text": "The roots of a transfer function's numerator polynomial, where sinusoidal gain drops to zero and phase advances (+90° for a left-half-plane zero), reshaping magnitude roll-off and transient response.",
          "links": [
            {
              "href": "wiki:Pole–zero plot"
            }
          ]
        }
      },
      "info": {
        "text": "Transforming from time t into the complex frequency variable s = σ + jω converts calculus into polynomial algebra so cascaded subsystems multiply cleanly and stability reduces to checking root locations.",
        "links": [
          {
            "href": "wiki:Transfer function"
          }
        ]
      }
    },
    {
      "id": "frequency-stability-diagrams",
      "name": "Frequency Response and Stability Diagrams",
      "color": "magenta",
      "fact": "Evaluating a transfer function at steady sinusoidal frequencies yields Bode and Nyquist diagrams that expose filtering, roll-off, and whether loop encirclements around −1 + j0 trigger closed-loop instability.",
      "terms": [
        "Bode diagram",
        "Nyquist stability criterion",
        "frequency response",
        "cutoff frequency",
        "low-pass filter",
        "Nyquist diagram",
        "critical point"
      ],
      "seeds": [
        "Bode diagram",
        "Nyquist stability criterion"
      ],
      "termInfo": {
        "Bode diagram": {
          "text": "Paired plots of gain in decibels (20 log|G(jω)|) and phase angle against logarithmic frequency; logarithmic scaling turns products of poles and zeros into algebraic sums of straight-line asymptotes.",
          "links": [
            {
              "href": "wiki:Bode plot"
            }
          ]
        },
        "Nyquist diagram": {
          "text": "A polar plot tracing the complex loop gain L(jω) in the real-imaginary plane as frequency sweeps from −∞ to +∞, mapping the entire right half of the s-plane into its interior contour.",
          "links": [
            {
              "href": "wiki:Nyquist stability criterion"
            }
          ]
        },
        "Nyquist stability criterion": {
          "text": "A graphical test using the open-loop Nyquist contour: counting encirclements of the critical point −1 + j0 reveals how many unstable right-half-plane poles the closed-loop system possesses.",
          "links": [
            {
              "href": "wiki:Nyquist stability criterion"
            }
          ]
        },
        "critical point": {
          "text": "The point −1 + j0 in the complex L(jω) plane (unity magnitude at −180° phase lag), where 1 + L(s) = 0 turns negative feedback additive and drives self-sustaining oscillation or instability.",
          "links": [
            {
              "href": "wiki:Nyquist stability criterion"
            }
          ]
        },
        "cutoff frequency": {
          "text": "The corner frequency ω_o of a simple pole where gain falls 3.01 dB below its passband asymptote and transitions into a −20 dB/decade roll-off while phase passes through −45°.",
          "links": [
            {
              "href": "wiki:Cutoff frequency"
            }
          ]
        },
        "frequency response": {
          "text": "A stable linear system's steady-state magnitude gain |G(jω)| and phase shift ∠G(jω) to sinusoidal inputs across angular frequencies ω, completely characterizing linear behavior without solving time-domain ODEs.",
          "links": [
            {
              "href": "wiki:Frequency response"
            }
          ]
        },
        "low-pass filter": {
          "text": "A dynamic response (such as a first-order exponential decay) that passes slow, low-frequency reference signals nearly unchanged while attenuating rapid high-frequency noise above its cutoff frequency.",
          "links": [
            {
              "href": "wiki:Low-pass filter"
            }
          ]
        }
      },
      "info": {
        "text": "Substituting s = jω evaluates how a stable linear system scales and shifts steady sine waves across all frequencies, turning stability and filtering analysis into visual reading of Bode and Nyquist plots.",
        "links": [
          {
            "href": "wiki:Frequency response"
          }
        ]
      }
    }
  ],
  "bridges": [
    {
      "id": "linear-superposition",
      "term": "linear superposition",
      "clusters": [
        0,
        2
      ],
      "fact": "Linearity allows a time-domain differential equation to separate into free plus forced responses and underpins the Laplace transform that converts derivatives into algebraic transfer functions.",
      "info": {
        "text": "Linearity makes both representations possible: a linear differential equation decomposes into free plus forced responses in time, and the Laplace transform maps linear combinations and derivatives directly into algebraic polynomials in s.",
        "links": [
          {
            "href": "wiki:Superposition principle"
          }
        ]
      },
      "relationKind": "foundation"
    },
    {
      "id": "resonance-peak",
      "term": "resonance peak",
      "clusters": [
        1,
        3
      ],
      "fact": "Light damping in a second-order system produces oscillatory decay in time and a sharp amplification spike near the natural frequency on a Bode magnitude diagram.",
      "info": {
        "text": "When a second-order system has a low damping ratio (ζ < 1/√2), sinusoidal forcing near its natural frequency produces an amplification spike on the Bode magnitude plot; as damping falls toward zero, that peak grows unbounded.",
        "links": [
          {
            "href": "wiki:Resonance"
          }
        ]
      },
      "relationKind": "dynamic",
      "idealTerms": [
        "damping ratio",
        "Bode diagram"
      ],
      "direction": {
        "kind": "through",
        "from": 1,
        "to": 3
      }
    },
    {
      "id": "loop-gain",
      "term": "loop gain",
      "clusters": [
        2,
        3
      ],
      "fact": "The cascaded open-loop transfer function L(s) = C(s)P(s) fixes the closed-loop characteristic equation 1 + L(s) = 0 in the s-plane and traces the gain-and-phase locus evaluated on Bode and Nyquist stability plots.",
      "info": {
        "text": "In negative feedback, the product L(s) = C(s)P(s) cascades the controller and plant transfer functions; its roots shape the closed-loop characteristic equation 1 + L(s) = 0, and its frequency response L(jω) is what Bode and Nyquist diagrams plot.",
        "links": [
          {
            "href": "wiki:Feedback"
          }
        ]
      },
      "relationKind": "continuity",
      "idealTerms": [
        "characteristic equation",
        null
      ],
      "direction": {
        "kind": "through",
        "from": 2,
        "to": 3
      }
    }
  ],
  "lenses": [
    {
      "id": "non-oscillatory-regimes",
      "prompt": "Which two second-order transient regimes return to equilibrium without oscillating around it?",
      "explanation": "When the damping ratio ζ is at least 1, the characteristic roots are purely real and negative: a critically damped response (ζ = 1) gives the fastest decay without oscillation, while an overdamped response (ζ > 1) decays sluggishly along two distinct real timescales. An underdamped response (ζ < 1) oscillates around equilibrium, whereas damping ratio, natural frequency, and logarithmic decrement are parameters or measurements rather than response regimes.",
      "label": "Non-oscillatory decay",
      "targets": [
        "critically damped response",
        "overdamped response"
      ]
    },
    {
      "id": "low-damping-signatures",
      "prompt": "Which three concepts name an oscillatory second-order transient, the peak-ratio formula used to measure its damping experimentally, and the frequency-domain amplification spike that light damping produces near the natural frequency?",
      "explanation": "An underdamped response occurs when energy storage dominates dissipation (ζ < 1), producing decaying harmonic oscillation; logarithmic decrement extracts ζ directly from successive peak amplitudes of that decay; and light damping creates a sharp resonance peak near the natural frequency on the Bode magnitude plot. By contrast, damping ratio and natural frequency characterize all second-order systems regardless of whether damping is light or heavy, and cutoff frequency marks −3 dB attenuation rather than resonant amplification.",
      "label": "Signatures of light damping",
      "targets": [
        "underdamped response",
        "logarithmic decrement",
        "resonance peak"
      ]
    },
    {
      "id": "instability-diagnostics",
      "prompt": "Which three terms name an unstable s-plane root, the complex-plane point where 1 + L(jω) = 0, and the graphical encirclement test that detects closed-loop instability?",
      "explanation": "A right-half-plane pole (Re(s) > 0) produces an exponentially growing unstable mode; the critical point −1 + j0 is the complex-plane location where 1 + L(jω) = 0 turns negative feedback additive; and the Nyquist stability criterion counts encirclements of that critical point to detect closed-loop right-half-plane poles. General poles can lie safely in the left half-plane, the Nyquist diagram is the polar curve itself rather than the stability test, and the characteristic equation is the polynomial whose roots are tested.",
      "label": "Spotting instability",
      "targets": [
        "right-half-plane pole",
        "critical point",
        "Nyquist stability criterion"
      ]
    },
    {
      "id": "calculus-to-algebra",
      "prompt": "Which four concepts convert cascaded linear differential equations into algebraic multiplication—the mathematical property allowing decomposition, the integral transform into the s-domain, the resulting input-output block ratio, and the cascaded open-loop product around a feedback path?",
      "explanation": "Linear superposition is the mathematical property that lets differential equations split into additive responses and transform linearly; the Laplace transform maps time-domain derivatives into polynomials in s; the transfer function G(s) = Y(s)/U(s) expresses each subsystem as an algebraic multiplier; and loop gain L(s) = C(s)P(s) cascades controller and plant blocks around the feedback path. Bode diagrams plot those functions logarithmically in frequency, while poles, zeros, and the characteristic equation analyze the resulting polynomials.",
      "label": "Turning calculus into algebra",
      "targets": [
        "linear superposition",
        "Laplace transform",
        "transfer function",
        "loop gain"
      ]
    }
  ],
  "lensMode": "sequential",
  "relatedPuzzles": {
    "entries": [
      {
        "id": "control-compensation-and-robust-tradeoffs",
        "reason": "Once you can read damping regimes, poles, Bode plots, and Nyquist encirclements, explore how engineers insert compensation networks and manage S+T=1 sensitivity and H-infinity robustness tradeoffs."
      }
    ]
  },
  "learningIntroduction": {
    "requirement": "recommended",
    "title": "Reading Linear Dynamics Across Time, s-Plane, and Frequency",
    "summary": "How linear dynamic systems move from time-domain order and damping regimes into Laplace pole-zero transfer functions and Bode/Nyquist frequency stability diagrams.",
    "estimatedMinutes": 6,
    "content": {
      "mediaType": "text/markdown",
      "text": "Physical machines, circuits, fluid vessels, and thermal chambers all look wildly different on a workbench, yet their dynamic behavior obeys the same compact mathematics. Whenever a system stores and dissipates a conserved quantity—momentum, electrical charge, mass, or heat—balancing inflow against outflow produces an ordinary differential equation. Control engineering begins by reading that equation across three equivalent lenses: time, the complex Laplace plane, and frequency.\r\n\r\n## From Energy Storage to Damping Regimes\r\n\r\nA linear system's **system order** is fixed by how many distinct forms of energy it stores. A circuit with only a resistor and a capacitor, or a spring-dashpot mechanism without mass, stores a single form of energy and follows a first-order differential equation. Its pace is set by one parameter, the **time constant** ($\\tau$), such as $RC$ or $L/R$: after a sudden step change, an exponential decay closes 63% of the gap in one time constant and roughly 98% within four.\r\n\r\nBecause linear equations obey **linear superposition**, any total motion splits cleanly into two parts. The **free response** is the homogeneous solution to initial stored energy with all external inputs turned off—the decaying transient dictated purely by the plant's internal parameters. The **forced response** is the particular solution driven by an outside step, ramp, or sinusoid, which persists as the steady-state motion after transients fade.\r\n\r\nOnce a plant stores both potential and kinetic energy—such as a mass on a spring with a damper, or an $RLC$ circuit—energy can slosh back and forth, yielding a second-order equation governed by two parameters: the undamped **natural frequency** ($\\omega_N$) and the dimensionless **damping ratio** ($\\zeta$), which weighs energy dissipation against energy storage. That single ratio partitions every second-order transient into three physical regimes:\r\n\r\n- **Underdamped response** ($\\zeta < 1$): storage dominates friction, so energy trades back and forth as a decaying oscillation. Engineers can infer an unknown mechanical damping ratio directly from experimental vibration peaks using the **logarithmic decrement**, the natural logarithm of the ratio of successive peak amplitudes.\r\n- **Critically damped response** ($\\zeta = 1$): dissipation just balances storage, yielding two equal negative real roots and the fastest possible return to equilibrium without oscillating.\r\n- **Overdamped response** ($\\zeta > 1$): friction dominates storage, splitting the motion into two distinct real exponential timescales that settle more slowly than the critical limit.\r\n\r\n## Algebraic Cascades in the Laplace Plane\r\n\r\nTracking high-order differential equations directly becomes unmanageable as soon as controllers, sensors, and plants are wired in series or closed into loops. Hendrik Bode once remarked that a typical telephone negative-feedback amplifier would have required a 55th-order differential equation if analyzed directly in time.\r\n\r\nThe **Laplace transform** solves that bottleneck. Leveraging linear superposition, it converts time-domain functions—including a sharp impulse excitation—into algebraic expressions in the complex variable $s = \\sigma + j\\omega$, turning differentiation into multiplication by $s$ and integration into division by $s$. Every linear subsystem then compresses into a **transfer function**, $G(s) = Y(s)/U(s)$, the ratio of output to input polynomials under zero initial conditions. Cascading subsystems simply multiplies their transfer functions.\r\n\r\nInside a transfer function, two sets of roots govern everything:\r\n\r\n- **Poles** are the roots of the denominator polynomial (equivalently the system's eigenvalues). Their real parts set exponential decay or growth rates, while their imaginary parts set oscillation frequencies.\r\n- **Zeros** are the roots of the numerator polynomial, where sinusoidal transmission vanishes and phase advances.\r\n\r\nIn a negative-feedback loop, multiplying the controller and plant forms the **loop gain** $L(s) = C(s)P(s)$, and setting $1 + L(s) = 0$ yields the closed-loop **characteristic equation** whose roots are the closed-loop poles. Stability comes down to half-plane geometry: if every pole lies in the left half of the $s$-plane ($\\operatorname{Re}(s) < 0$), transients decay; even a single **right-half-plane pole** ($\\operatorname{Re}(s) > 0$) drives unbounded exponential growth. When a multi-pole low-pass system has one pole much slower than all others—separated by at least a factor of four—that **dominant pole** dictates the system's cutoff behavior and lets engineers approximate a complex plant as first order.\r\n\r\n::: {.note .insight}\r\nThe same physical instability appears in three disguises: an exponentially growing transient in time, a right-half-plane root of $1 + L(s) = 0$ in the $s$-plane, and a loop gain whose phase lag reaches $-180^\\circ$ while its magnitude is still at least unity.\r\n:::\r\n\r\n## Reading Stability in the Frequency Domain\r\n\r\nSubstituting $s = j\\omega$ reveals a linear system's **frequency response**: drive any stable linear plant with a sine wave of angular frequency $\\omega$, and its steady-state output is a sine wave at the exact same frequency, scaled in amplitude by $|G(j\\omega)|$ and shifted in time by phase angle $\\angle G(j\\omega)$.\r\n\r\nA **Bode diagram** graphs magnitude in decibels ($20 \\log_{10}|G(j\\omega)|$) and phase in degrees against logarithmic frequency. Logarithmic scaling turns products of poles and zeros into sums of straight-line asymptotes. A basic exponential decay acts as a **low-pass filter**: it passes slow environmental signals nearly unchanged up to its **cutoff frequency** (where magnitude dips by 3 dB and begins rolling off at $-20\\text{ dB/decade}$) while blocking rapid high-frequency noise above it. If a second-order system is lightly damped, however, sinusoidal forcing near $\\omega_N$ produces a sharp **resonance peak** on the magnitude curve—a warning sign of oscillatory ringing and shrinking stability margins.\r\n\r\nWhen feedback closes around a multi-pole plant, accumulating phase lag can flip negative feedback into positive feedback. The danger occurs at the **critical point** $-1 + j0$ in the complex plane (unit gain at $-180^\\circ$ phase shift), where $1 + L(j\\omega) = 0$. Tracing $L(j\\omega)$ as a polar curve produces the **Nyquist diagram**, which maps the entire right half of the $s$-plane into a closed contour. By the **Nyquist stability criterion**, counting how many times that open-loop curve encircles $-1 + j0$ tells the engineer exactly how many unstable right-half-plane poles the closed-loop system will have—turning stability analysis into geometry read directly from open-loop frequency data."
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
      "puzzleId": "control-modeling-and-frequency-analysis",
      "puzzleRevision": "fnv1a32:898e2b74",
      "board": {
        "width": 1140,
        "height": 740
      },
      "nodes": {
        "term:system order": {
          "x": 449.08,
          "y": 87.46,
          "pinned": false
        },
        "term:time constant": {
          "x": 339.96,
          "y": 23,
          "pinned": false
        },
        "term:free response": {
          "x": 340.52,
          "y": 152.89,
          "pinned": false
        },
        "term:forced response": {
          "x": 458.95,
          "y": 220.14,
          "pinned": false
        },
        "term:damping ratio": {
          "x": 910.41,
          "y": 580.38,
          "pinned": false
        },
        "term:underdamped response": {
          "x": 791.44,
          "y": 674.89,
          "pinned": false
        },
        "term:natural frequency": {
          "x": 950.47,
          "y": 717,
          "pinned": false
        },
        "term:critically damped response": {
          "x": 785.07,
          "y": 464.34,
          "pinned": false
        },
        "term:overdamped response": {
          "x": 1058.15,
          "y": 596.98,
          "pinned": false
        },
        "term:logarithmic decrement": {
          "x": 979.79,
          "y": 441.67,
          "pinned": false
        },
        "term:Laplace transform": {
          "x": 780.42,
          "y": 165.28,
          "pinned": false
        },
        "term:transfer function": {
          "x": 903.78,
          "y": 259.31,
          "pinned": false
        },
        "term:characteristic equation": {
          "x": 668.79,
          "y": 298.74,
          "pinned": false
        },
        "term:poles": {
          "x": 704.23,
          "y": 76.11,
          "pinned": false
        },
        "term:zeros": {
          "x": 803.33,
          "y": 319.85,
          "pinned": false
        },
        "term:right-half-plane pole": {
          "x": 932.26,
          "y": 94.06,
          "pinned": false
        },
        "term:dominant pole": {
          "x": 794.41,
          "y": 23,
          "pinned": false
        },
        "term:Bode diagram": {
          "x": 517.83,
          "y": 598.94,
          "pinned": false
        },
        "term:Nyquist stability criterion": {
          "x": 470.31,
          "y": 434.83,
          "pinned": false
        },
        "term:frequency response": {
          "x": 438.09,
          "y": 717,
          "pinned": false
        },
        "term:cutoff frequency": {
          "x": 593.11,
          "y": 712.45,
          "pinned": false
        },
        "term:low-pass filter": {
          "x": 288.01,
          "y": 693.23,
          "pinned": false
        },
        "term:Nyquist diagram": {
          "x": 293.29,
          "y": 469.04,
          "pinned": false
        },
        "term:critical point": {
          "x": 373.36,
          "y": 583.08,
          "pinned": false
        },
        "term:linear superposition": {
          "x": 590.83,
          "y": 132.68,
          "pinned": false
        },
        "term:resonance peak": {
          "x": 662.85,
          "y": 588.18,
          "pinned": false
        },
        "term:loop gain": {
          "x": 627.09,
          "y": 473.16,
          "pinned": false
        }
      },
      "metrics": {
        "hardOverlaps": 0,
        "overlaps": 0,
        "boundsViolations": 0,
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "totalLength": 4856.27,
        "score": 4856.271272057955
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "source": "auto",
      "fixed": true,
      "savedAt": "2026-12-30T12:22:28.526Z"
    },
    "sets": {
      "schemaVersion": 1,
      "puzzleId": "control-modeling-and-frequency-analysis",
      "puzzleRevision": "fnv1a32:898e2b74",
      "board": {
        "width": 1140,
        "height": 740
      },
      "stripHeight": 16,
      "circles": {
        "cluster:0": {
          "x": 969.68,
          "y": 451.17,
          "pinned": false
        },
        "cluster:1": {
          "x": 193.24,
          "y": 222.12,
          "pinned": true
        },
        "cluster:2": {
          "x": 735.55,
          "y": 201.34,
          "pinned": false
        },
        "cluster:3": {
          "x": 404.45,
          "y": 554.66,
          "pinned": false
        }
      },
      "bridges": {
        "term:linear superposition": {
          "x": 763.14,
          "y": 399.8,
          "pinned": true
        },
        "term:resonance peak": {
          "x": 146.78,
          "y": 460.86,
          "pinned": true
        },
        "term:loop gain": {
          "x": 509.03,
          "y": 327.18,
          "pinned": true
        }
      },
      "clusterTerms": {
        "cluster:0": [
          "system order",
          "time constant",
          "free response",
          "forced response"
        ],
        "cluster:1": [
          "damping ratio",
          "underdamped response",
          "natural frequency",
          "critically damped response",
          "overdamped response",
          "logarithmic decrement"
        ],
        "cluster:2": [
          "Laplace transform",
          "transfer function",
          "characteristic equation",
          "poles",
          "zeros",
          "right-half-plane pole",
          "dominant pole"
        ],
        "cluster:3": [
          "Bode diagram",
          "Nyquist stability criterion",
          "frequency response",
          "cutoff frequency",
          "low-pass filter",
          "Nyquist diagram",
          "critical point"
        ]
      },
      "memberOrders": {
        "cluster:0": [
          "time constant",
          "forced response",
          "free response",
          "system order"
        ],
        "cluster:1": [
          "natural frequency",
          "underdamped response",
          "critically damped response",
          "logarithmic decrement",
          "overdamped response",
          "damping ratio"
        ],
        "cluster:2": [
          "zeros",
          "dominant pole",
          "transfer function",
          "right-half-plane pole",
          "Laplace transform",
          "characteristic equation",
          "poles"
        ],
        "cluster:3": [
          "Bode diagram",
          "low-pass filter",
          "cutoff frequency",
          "Nyquist stability criterion",
          "frequency response",
          "Nyquist diagram",
          "critical point"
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
        "totalLength": 730.7834220981963
      },
      "solutionLayout": "pretty",
      "capturedSolved": true,
      "fixed": true,
      "source": "author",
      "savedAt": "2026-12-30T15:38:55.783Z"
    },
    "star": {
      "schemaVersion": 1,
      "puzzleId": "control-modeling-and-frequency-analysis",
      "puzzleRevision": "fnv1a32:898e2b74",
      "board": {
        "width": 1140,
        "height": 740
      },
      "nodes": {
        "term:system order": {
          "x": 997.28,
          "y": 635.5
        },
        "term:time constant": {
          "x": 899.25,
          "y": 718
        },
        "term:free response": {
          "x": 766.42,
          "y": 718
        },
        "term:forced response": {
          "x": 620.74,
          "y": 718
        },
        "term:damping ratio": {
          "x": 563.03,
          "y": 176.14
        },
        "term:underdamped response": {
          "x": 120.69,
          "y": 181.39
        },
        "term:natural frequency": {
          "x": 79.04,
          "y": 22
        },
        "term:critically damped response": {
          "x": 266.32,
          "y": 22
        },
        "term:overdamped response": {
          "x": 460.42,
          "y": 22
        },
        "term:logarithmic decrement": {
          "x": 637.26,
          "y": 22
        },
        "term:Laplace transform": {
          "x": 364.93,
          "y": 712.02
        },
        "term:transfer function": {
          "x": 186.77,
          "y": 703.05
        },
        "term:characteristic equation": {
          "x": 494.41,
          "y": 433
        },
        "term:poles": {
          "x": 140.26,
          "y": 623.02
        },
        "term:zeros": {
          "x": 107.2,
          "y": 546.62
        },
        "term:right-half-plane pole": {
          "x": 98.11,
          "y": 424.96
        },
        "term:dominant pole": {
          "x": 241.63,
          "y": 357.35
        },
        "term:Bode diagram": {
          "x": 740.14,
          "y": 175.47
        },
        "term:Nyquist stability criterion": {
          "x": 840.88,
          "y": 29.65
        },
        "term:frequency response": {
          "x": 1032.17,
          "y": 60.01
        },
        "term:cutoff frequency": {
          "x": 1069.6,
          "y": 213.66
        },
        "term:low-pass filter": {
          "x": 1072.75,
          "y": 367.53
        },
        "term:Nyquist diagram": {
          "x": 1048.91,
          "y": 509.4
        },
        "term:critical point": {
          "x": 907.6,
          "y": 533.45
        },
        "term:linear superposition": {
          "x": 505.19,
          "y": 613.35
        },
        "term:resonance peak": {
          "x": 625.97,
          "y": 313.09
        },
        "term:loop gain": {
          "x": 736.76,
          "y": 421.33
        },
        "cluster:0": {
          "x": 711.09,
          "y": 549.49
        },
        "cluster:1": {
          "x": 342.94,
          "y": 254.18
        },
        "cluster:2": {
          "x": 294.36,
          "y": 510.48
        },
        "cluster:3": {
          "x": 882.14,
          "y": 303.77
        }
      },
      "metrics": {
        "lineCrossings": 0,
        "edgeNodeIntersections": 0,
        "edgeTitleIntersections": 0,
        "overlaps": 0
      },
      "source": "author",
      "savedAt": "2026-12-30T15:38:38.436Z"
    }
  },
  "board": {
    "sizeFactor": 1.15,
    "source": "author",
    "savedAt": "2026-12-30T15:39:07.176Z",
    "lensFlowTrace": true
  }
};
puzzle.starLayout = puzzle.layout?.modes?.star || null;
export default puzzle;
