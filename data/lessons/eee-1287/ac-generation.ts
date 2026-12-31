import { arrow, box, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { coilBetween, frameOf, rad, tidy, waves } from "./parts-eee1287-b";

const ring = (y: number) =>
  path(`M230 ${y}a40 12 0 1 0 80 0a40 12 0 1 0 -80 0z`, { part: "rings" });

const lesson: Lesson = {
  id: "ac-generation",
  course: "EEE 1287",
  title: "How a turning coil makes a sine voltage",
  topics: ["Single phase EMF generation"],
  asked:
    "In two of nine finals: the equation of the generated EMF for 4.5 marks, and why AC is preferred over DC for 3 marks.",
  recap: "write",
  stages: {
    machine: {
      label:
        "A coil between a north and a south pole, turning about its upright axis. Its two ends go to two slip rings below. Brushes touch the rings and lead to a load.",
      draw: [
        box(30, 45, 90, 180, "N", { part: "poles" }),
        box(420, 45, 90, 180, "S", { part: "poles" }),
        [80, 135, 190].map((y) => [
          arrow(126, y, 180, y, { part: "poles", tone: "soft" }),
          arrow(360, y, 414, y, { part: "poles", tone: "soft" }),
        ]),
        path("M250 259V225H190V55H350V225H285V274M285 288V359", {
          part: "coil",
          tone: "action",
        }),
        path("M240 22a30 9 0 1 0 60 0M300 22l-9 11M300 22l8 12", {
          part: "turn",
          tone: "action",
        }),
        ring(270),
        ring(370),
        text(214, 320, "slip rings", { part: "rings", at: "end" }),
        path("M312 260h18v20h-18zM312 360h18v20h-18z", {
          part: "brushes",
          fill: true,
        }),
        text(400, 320, "brushes", { part: "brushes" }),
        path("M330 270H560M330 370H560", { part: "load" }),
        resistor(560, 270, 100, "load", { down: true, part: "load" }),
      ],
    },
    upright: {
      label:
        "The coil seen from its end, standing upright between the poles. Its normal n points along the field. Both sides move along the field lines.",
      draw: coilBetween(0),
    },
    tilted: {
      label:
        "The coil has turned. Its normal n makes the angle theta with the field.",
      draw: coilBetween(50, { moves: false }),
    },
    flat: {
      label:
        "The coil lies flat, along the field. Its normal n points straight up. Both sides move straight across the field lines.",
      draw: coilBetween(90, { name: "" }),
    },
    waves: {
      label:
        "One turn of the coil. The flux is a cosine: greatest at 0, zero at 90 degrees. The EMF is a sine: zero at 0, greatest at 90 degrees.",
      draw: [
        waves(
          frameOf(360),
          [
            { f: (a) => Math.cos(rad(a)), part: "flux" },
            { f: (a) => Math.sin(rad(a)), part: "emf", tone: "action" },
          ],
          [
            [90, "90°"],
            [180, "180°"],
            [270, "270°"],
            [360, "360°"],
          ],
        ),
        text(645, 64, "Φ", { part: "flux" }),
        text(205, 38, "e", { part: "emf", tone: "action" }),
      ],
    },
    better: {
      points: [
        "A transformer changes AC voltage easily",
        "High voltage: small current, little $I^2R$ loss in long lines",
        "Generators and motors without a commutator",
        "Easier to switch off: the current is zero twice in each cycle",
        "DC when needed: a rectifier makes it",
      ],
    },
    write: {
      steps: [
        "Draw the coil, the poles, the slip rings and the brushes",
        "$\\Phi = BA\\cos\\omega t$",
        "$e = -N\\dfrac{d\\Phi}{dt} = NBA\\omega\\sin\\omega t$",
        "$E_m = NBA\\omega = 2\\pi fN\\Phi_m$",
        "$f = \\dfrac{Pn}{120}$ for $P$ poles at $n$ rpm",
      ],
    },
  },
  scenes: [
    {
      id: "machine",
      title: "The machine",
      lines: [
        {
          say: "An EMF is the voltage that a machine makes by itself. Here a coil turns between a north pole and a south pole.",
          cue: "machine:poles,coil,turn",
        },
        {
          say: "Faraday's law says why. When the flux through a coil changes, the coil gets an EMF.",
          cue: "machine:coil",
          formula: "e = -N\\dfrac{d\\Phi}{dt}",
        },
        {
          say: "The ends of the coil turn too. So each one goes to its own slip ring, a ring of metal on the shaft.",
          cue: "machine:rings,coil",
        },
        {
          say: "Brushes stand still and slide on the rings. They bring the voltage to the load.",
          cue: "machine:brushes,load",
        },
      ],
    },
    {
      id: "turn",
      title: "Turn it once",
      lines: [
        {
          say: "Look at the coil from its end. When it stands upright, all of the flux goes through it.",
          cue: "upright:coil,field,normal",
          formula: "\\Phi = \\Phi_m = BA",
        },
        {
          say: "But now its sides move along the field lines. They cut none, so the EMF is zero.",
          cue: "upright:speed,field",
          formula: "e = 0",
        },
        {
          say: "A quarter turn later it lies flat. No flux goes through, but the sides cut straight across the lines. Now the EMF is greatest.",
          cue: "flat:coil,speed,field",
          formula: "\\Phi = 0,\\quad e = E_m",
        },
        {
          say: "After half a turn, each side moves the other way through the field. So the EMF changes its sign. That is AC.",
          cue: "waves:emf",
          formula: "",
        },
      ],
      stop: {
        question:
          "At some moment the flux through the coil is zero. How big is the EMF?",
        say: "At some moment the flux through the coil is zero. How big is the EMF?",
        choices: [
          "Zero too, because there is no flux",
          "At its greatest, because the flux changes fastest",
          "Half of its peak",
          "It has no fixed value",
        ],
        answer: 1,
        because:
          "The EMF comes from the change of the flux, and a cosine is steepest where it crosses zero.",
      },
    },
    {
      id: "equation",
      title: "The equation",
      lines: [
        {
          say: "Measure the angle theta from the field to n, the direction that the coil faces. It grows with the angular speed omega.",
          text: "Measure the angle $\\theta$ from the field to n, the direction that the coil faces. It grows with the angular speed $\\omega$.",
          cue: "tilted:normal",
          formula: "\\theta = \\omega t,\\quad \\omega = 2\\pi f",
        },
        {
          say: "The coil catches only the part of the field that goes straight through it. That gives a cosine.",
          cue: "tilted:coil,field,normal",
          formula: "\\Phi = BA\\cos\\omega t",
        },
        {
          say: "Now differentiate. The cosine becomes minus sine, and the minus of Faraday's law makes it plus.",
          cue: "waves:flux,emf",
          formula: "e = NBA\\omega\\sin\\omega t",
        },
        {
          say: "What stands before the sine is the peak. More turns, more field, a bigger coil or more speed all raise it.",
          cue: "waves:emf",
          formula: "E_m = NBA\\omega = 2\\pi fN\\Phi_m",
        },
        {
          say: "Divide the peak by root two, and you get the effective value. Two pi over root two is four point four four.",
          cue: "waves:emf",
          formula: "E = \\dfrac{E_m}{\\sqrt2} = 4.44fN\\Phi_m",
        },
      ],
    },
    {
      id: "numbers",
      title: "With numbers",
      lines: [
        {
          say: "Take a hundred turns and a flux of ten milliwebers. The machine has two poles, and turns three thousand times in a minute.",
          cue: "machine:coil,turn",
          formula: "f = \\dfrac{3000}{60} = 50\\text{ Hz}",
        },
        {
          say: "Two poles give one cycle in each turn. With four poles it would be two cycles.",
          cue: "machine:poles,turn",
          formula:
            "f = \\dfrac{Pn}{120} = \\dfrac{2 \\times 3000}{120} = 50\\text{ Hz}",
        },
        {
          say: "Turns times flux is one here. Times omega, three hundred and fourteen, the peak is three hundred and fourteen volts.",
          cue: "waves:emf",
          formula: "E_m = 314 \\times 1 = 314\\text{ V}",
        },
      ],
      stop: {
        question: "The same coil turns twice as fast. What happens to its EMF?",
        say: "The same coil turns twice as fast. What happens to its EMF?",
        choices: [
          "Only the frequency doubles",
          "Only the peak doubles",
          "The peak and the frequency both double",
          "The peak doubles and the frequency halves",
        ],
        answer: 2,
        because:
          "$\\omega$ stands twice in $e = NBA\\omega\\sin\\omega t$: before the sine, and inside it.",
      },
    },
    {
      id: "better",
      title: "Why AC?",
      lines: [
        {
          say: "Why do we use AC for the power supply? First of all, a transformer can change its voltage, and has no moving parts.",
          cue: "better:1",
          formula: "",
        },
        {
          say: "With a high voltage, the same power needs less current. So long lines lose little heat.",
          cue: "better:2",
        },
        {
          say: "The machines are simpler too, and a switch breaks the current more easily. Where DC is needed, a rectifier makes it.",
          cue: "better:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the machine first, and name its parts.",
          cue: "write:1",
        },
        {
          say: "Write the flux through the coil as a cosine.",
          cue: "write:2",
        },
        {
          say: "Then Faraday's law. Differentiate, and a sine comes out.",
          cue: "write:3",
        },
        {
          say: "Name the peak. The speed and the number of poles give the frequency.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const turns = rand.of([50, 80, 120]);
    const field = rand.of([0.2, 0.4, 0.5]);
    const area = rand.of([0.01, 0.02, 0.03]);
    const speed = rand.of([1200, 1500, 3000]);
    const omega = (2 * Math.PI * speed) / 60;
    const poles = rand.of([4, 6, 8]);
    const slow = rand.of([600, 900, 1200]);
    const peak = rand.of([60, 100, 170]);
    const angle = rand.of([20, 40, 65]);
    const flux = rand.of([4, 6, 8]);
    const n = rand.of([90, 150, 200]);
    return [
      number(
        `A coil has ${turns} turns and an area of ${area} m². It turns at ${speed} rpm in a field of ${field} T. How big is the peak of its EMF, in V?`,
        turns * field * area * omega,
        "V",
        `$\\omega = 2\\pi \\times ${speed}/60 = ${tidy(omega, 1)}$ rad/s, and $E_m = NBA\\omega = ${turns} \\times ${field} \\times ${area} \\times ${tidy(omega, 1)} = ${tidy(turns * field * area * omega, 1)}$ V.`,
      ),
      number(
        `An alternator with ${poles} poles turns at ${slow} rpm. What is its frequency, in Hz?`,
        (poles * slow) / 120,
        "Hz",
        `Each pair of poles makes one cycle in a turn: $f = \\dfrac{${poles} \\times ${slow}}{120} = ${tidy((poles * slow) / 120)}$ Hz.`,
      ),
      number(
        `The EMF of a coil is $e = ${peak}\\sin\\theta$ V. The coil has turned by ${angle}° since its EMF was zero and rising. How big is the EMF now, in V?`,
        peak * Math.sin(rad(angle)),
        "V",
        `$e = ${peak}\\sin${angle}^\\circ = ${tidy(peak * Math.sin(rad(angle)), 1)}$ V.`,
      ),
      number(
        `A coil of ${n} turns has a greatest flux of ${flux} mWb. Its frequency is 50 Hz. How big is the RMS value of its EMF, in V?`,
        (2 * Math.PI * 50 * n * flux) / 1000 / Math.SQRT2,
        "V",
        `$E = 4.44fN\\Phi_m = 4.44 \\times 50 \\times ${n} \\times ${flux / 1000} = ${tidy((4.44 * 50 * n * flux) / 1000, 1)}$ V.`,
      ),
      choice(
        rand,
        "Why does an AC generator have two slip rings, and no commutator?",
        [
          "The rings keep each end of the coil on its own brush, so the EMF goes out as AC",
          "The rings turn the AC of the coil into DC",
          "The rings make the magnetic field between the poles",
          "The rings raise the voltage before it reaches the load",
        ],
        "A commutator would swap the ends every half turn, and DC would come out.",
      ),
      sort(
        rand,
        "The coil turns in the field. Which position is it?",
        {
          "Coil faces the field": [
            "The flux through it is greatest",
            "Its sides move along the field lines",
            "The EMF is zero",
          ],
          "Coil lies along the field": [
            "The flux through it is zero",
            "Its sides cut straight across the lines",
            "The EMF is greatest",
          ],
        },
        "Where the flux is greatest it stops changing for a moment, and only a change makes an EMF.",
      ),
      order(
        rand,
        "Derive the EMF of a turning coil. Put the steps in order.",
        [
          "Let the coil have turned by $\\theta = \\omega t$",
          "Write the flux through it, $\\Phi = BA\\cos\\omega t$",
          "Put the flux into Faraday's law, $e = -N\\,d\\Phi/dt$",
          "Differentiate: $e = NBA\\omega\\sin\\omega t$",
          "Read off the peak, $E_m = NBA\\omega$",
        ],
        "If you start with a sine for the flux, a cosine comes out. It is the same wave, only counted from another position.",
      ),
    ];
  },
  written: [
    (rand) => {
      const turns = rand.of([60, 100, 150]);
      const flux = rand.of([5, 8]);
      const speed = rand.of([1500, 3000]);
      const f = speed / 60;
      const peak = (2 * Math.PI * f * turns * flux) / 1000;
      return {
        ask: `A coil with ${turns} turns of wire spins at a steady speed in a uniform field. Draw the machine and derive the equation of its EMF. Then find the peak and the equation for a greatest flux of ${flux} mWb and ${speed} rpm. The machine has two poles.`,
        guide: [
          [1, "The drawing: poles, coil, slip rings, brushes and load"],
          [1, "$\\Phi = \\Phi_m\\cos\\omega t$ with $\\Phi_m = BA$"],
          [
            1,
            "$e = -N\\dfrac{d\\Phi}{dt} = N\\Phi_m\\omega\\sin\\omega t$, so $E_m = 2\\pi fN\\Phi_m$",
          ],
          [
            1,
            `$f = ${speed}/60 = ${f}$ Hz, because two poles give one cycle in a turn`,
          ],
          [
            1,
            `$E_m = 2\\pi \\times ${f} \\times ${turns} \\times ${flux / 1000} = ${tidy(peak, 1)}$ V, so $e = ${tidy(peak, 1)}\\sin(${tidy(2 * Math.PI * f, 1)}t)$ V`,
          ],
        ],
        figure: {
          label:
            "The coil seen from its end, with the poles, the field and the angle theta.",
          draw: coilBetween(50, { moves: false }),
        },
      };
    },
    () => ({
      ask: "Why is AC preferred over DC for making and sending electric power? Give three reasons, each with a short explanation.",
      guide: [
        [
          1,
          "A transformer raises or lowers AC voltage with little loss. It does not work with steady DC",
        ],
        [
          1,
          "At a high voltage the same power needs less current, and the loss $I^2R$ in the line falls with its square",
        ],
        [
          1,
          "One more, such as: machines without a commutator, easier switching at the zero of the current, or a rectifier that gives DC when it is needed",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "7a80c752-8907-416f-827c-8a02f61b7bd1",
      "58471b58-459a-478f-a4c2-13f66db26651",
    ],
  },
};
export default lesson;
