import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, through, tidy, traced, type Point } from "./parts-phy1127-b";

/** One wave is 260 wide on the sheet and 80 high. It runs to the right. */
const WIDE = 260;
const high = (x: number, late = 0) =>
  205 - 80 * Math.sin((2 * Math.PI * (x - 70 - late)) / WIDE);
const snap: Draw = [
  arrow(60, 205, 660, 205, { part: "axis" }),
  text(646, 238, "x", { part: "axis" }),
  arrow(70, 350, 70, 60, { part: "axis" }),
  text(88, 58, "y", { part: "axis", at: "start" }),
  traced((x) => [x, high(x)], 70, 625, { part: "now", tone: "action" }),
  traced((x) => [x, high(x, 40)], 110, 625, {
    part: "later",
    tone: "soft",
    dashed: true,
  }),
  arrow(395, 92, 435, 92, { part: "later" }),
  text(415, 60, "v·t", { part: "later" }),
  path("M135 118V340M395 118V340", {
    part: "length",
    dashed: true,
    tone: "soft",
  }),
  size(135, 340, 395, 340, "λ", { part: "length" }, -1),
  size(135, 200, 135, 128, "a", { part: "height" }, -1),
];

// Points of the string, and which way they move now. In front of a crest
// (to its right) the string goes up, behind it goes down.
const slopes: Draw = [
  arrow(60, 205, 660, 205, { part: "axis" }),
  traced((x) => [x, high(x)], 70, 625, { part: "now", tone: "action" }),
  [70, 102.5, 167.5, 200, 232.5, 297.5, 330, 362.5, 427.5, 460].map((x) => {
    const speed = -Math.cos((2 * Math.PI * (x - 70)) / WIDE);
    const y = high(x);
    return [
      dot(x, y, { part: "points" }),
      arrow(x, y, x, y - 72 * speed, { part: "points" }),
    ];
  }),
  arrow(520, 60, 630, 60, { part: "run", tone: "action" }),
  text(575, 28, "v", { part: "run", tone: "action" }),
];

/** The energy that passes the area S in one second fills this tube. */
const tube: Draw = [
  path("M190 110H480M190 290H480", { part: "tube" }),
  path("M190 110a34 90 0 0 0 0 180a34 90 0 0 0 0 -180z", { part: "tube" }),
  path("M480 110a34 90 0 0 0 0 180a34 90 0 0 0 0 -180z", {
    part: "tube area",
    tone: "action",
  }),
  text(480, 200, "S", { part: "area", tone: "action" }),
  arrow(60, 200, 140, 200, { part: "run", tone: "action" }),
  arrow(530, 200, 640, 200, { part: "run", tone: "action" }),
  size(190, 330, 480, 330, "v · 1 second", { part: "length" }, -1),
  text(320, 200, "energy u", { part: "inside" }),
  text(320, 74, "in each m^3", { part: "inside" }),
];

/** Light or sound from one point, through one square and then through four. */
const corner = (x: number, y: number, s: number): Point[] => [
  [x, y - s],
  [x + 0.45 * s, y - 1.35 * s],
  [x + 0.45 * s, y + 0.65 * s],
  [x, y + s],
];
const [SX, SY] = [70, 200];
const pane = (x: number, s: number): Point[] => corner(x, SY, s);
const spread: Draw = [
  dot(SX, SY, { part: "source" }),
  text(70, 246, "P", { part: "source" }),
  // Edges of the beam, straight from the source through both panes.
  pane(500, 90).map(([x, y]) =>
    line(SX, SY, x, y, { part: "beam", tone: "soft" }),
  ),
  through([...pane(285, 45), pane(285, 45)[0]], {
    part: "near",
    tone: "action",
  }),
  through([...pane(500, 90), pane(500, 90)[0]], {
    part: "far",
    tone: "action",
  }),
  line(500, 200, 540.5, 168.5, { part: "far", tone: "action" }),
  line(520.25, 94.25, 520.25, 274.25, { part: "far", tone: "action" }),
  text(296, 104, "I", { part: "near", tone: "action" }),
  text(572, 190, "I/4", { part: "far", tone: "action", at: "start" }),
  size(70, 340, 285, 340, "r", { part: "near" }, -1),
  size(285, 340, 500, 340, "r", { part: "far" }, -1),
];

const lesson: Lesson = {
  id: "progressive-wave",
  course: "Phy 1127",
  title: "Progressive waves, their power and intensity",
  topics: ["Progressive wave", "Power and intensity of wave"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the equation of a progressive wave, speed and wavelength read from a given equation, or the formula for the intensity, for 3 to 6 marks.",
  recap: "write",
  stages: {
    snap: {
      label:
        "A wave at one moment, with its wavelength lambda from crest to crest and its amplitude a. Dashed is the same wave a little later, moved to the right by v times t.",
      draw: snap,
    },
    slopes: {
      label:
        "A wave that runs to the right, and points of the string with their own velocity. They only move up or down: up in front of a crest, down behind it, and not at all on the crest.",
      draw: slopes,
    },
    tube: {
      label:
        "A tube whose end has the area S. It is as long as the wave runs in one second. Each cubic metre in it holds the energy u.",
      draw: tube,
    },
    spread: {
      label:
        "A source at the left. At the distance r, a beam passes through one pane. At twice the distance, the same beam covers four such panes, so the intensity is a quarter.",
      draw: spread,
    },
    levels: {
      head: ["Sound", "$I$ in W/m²", "Level"],
      rows: [
        ["Just audible", "$10^{-12}$", "0 dB"],
        ["Whisper", "$10^{-10}$", "20 dB"],
        ["Talking", "$10^{-6}$", "60 dB"],
        ["Loud street", "$10^{-4}$", "80 dB"],
        ["Pain", "$1$", "120 dB"],
      ],
    },
    write: {
      steps: [
        "$y = a\\sin(\\omega t - kx) = a\\sin\\dfrac{2\\pi}{\\lambda}(vt - x)$",
        "$k = \\dfrac{2\\pi}{\\lambda}$, $\\omega = 2\\pi f$, $v = f\\lambda = \\dfrac{\\omega}{k}$",
        "$\\dfrac{\\partial^2y}{\\partial t^2} = v^2\\dfrac{\\partial^2y}{\\partial x^2}$",
        "$I = \\tfrac12\\rho v\\omega^2a^2 = 2\\pi^2\\rho vf^2a^2$",
        "$P = IS$. From a point: $I = \\dfrac{P}{4\\pi r^2}$",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "What travels, and what stays",
      lines: [
        {
          say: "Shake one end of a long rope, and a wave runs along it. This is a progressive wave: the shape moves on, and it carries energy.",
          cue: "snap:now,later",
        },
        {
          say: "The rope itself does not travel. Each point only moves up and down around its place.",
          cue: "slopes:points,run",
        },
        {
          say: "From crest to crest is the wavelength, lambda. In one period the wave moves on by just this length.",
          cue: "snap:now,length",
          formula: "v = \\dfrac{\\lambda}{T} = f\\lambda",
        },
      ],
    },
    {
      id: "equation",
      title: "The equation",
      lines: [
        {
          say: "Let the left end swing as a sine. A point at the distance x does the same, only later: by the time that the wave needs to get there.",
          text: "Let the left end swing as a sine. A point at the distance $x$ does the same, only later: by the time that the wave needs to get there.",
          cue: "snap:now,axis",
          formula: "y = a\\sin\\omega\\left(t - \\dfrac{x}{v}\\right)",
        },
        {
          say: "Put in omega as two pi v over lambda, and you have the form that books like most.",
          cue: "snap:now,later,length",
          formula: "y = a\\sin\\dfrac{2\\pi}{\\lambda}(vt - x)",
        },
        {
          say: "A shorter form uses the wave number k, two pi over lambda.",
          text: "A shorter form uses the wave number $k$, two pi over lambda.",
          cue: "snap:now,length",
          formula:
            "y = a\\sin(\\omega t - kx), \\quad k = \\dfrac{2\\pi}{\\lambda}",
        },
        {
          say: "Minus means that the wave runs towards plus x. With a plus sign, it runs the other way.",
          text: "Minus means that the wave runs towards $+x$. With a plus sign, it runs the other way.",
          cue: "snap:later,now,axis",
        },
      ],
      stop: {
        question:
          "A wave is $y = 0.03\\sin(20\\pi t - 5\\pi x)$, in SI units. How fast does it run?",
        say: "Look at the equation of this wave. How fast does it run?",
        choices: ["0.25 m/s", "4 m/s", "10 m/s", "100 m/s"],
        answer: 1,
        because:
          "$v = \\omega/k = 20\\pi/5\\pi = 4$ m/s. Check: $f = 10$ Hz and $\\lambda = 2\\pi/5\\pi = 0.4$ m, so $f\\lambda = 4$ m/s.",
      },
    },
    {
      id: "motion",
      title: "Two different speeds",
      lines: [
        {
          say: "Don't mix up two speeds. The wave runs with v, always the same. A point of the rope moves up and down, and its speed changes.",
          text: "Don't mix up two speeds. The wave runs with $v$, always the same. A point of the rope moves up and down, and its speed changes.",
          cue: "slopes:points,run",
          formula:
            "u_p = \\dfrac{\\partial y}{\\partial t} = \\omega a\\cos(\\omega t - kx)",
        },
        {
          say: "Compare it with the slope of the rope. In front of a crest the rope falls to the right, and there it moves up.",
          cue: "slopes:points,now",
          formula:
            "\\dfrac{\\partial y}{\\partial t} = -v\\,\\dfrac{\\partial y}{\\partial x}",
        },
        {
          say: "Take both derivatives once more, and you get the wave equation. It holds for every wave of this kind.",
          cue: "slopes:now,run",
          formula:
            "\\dfrac{\\partial^2y}{\\partial t^2} = v^2\\,\\dfrac{\\partial^2y}{\\partial x^2}",
        },
      ],
    },
    {
      id: "intensity",
      title: "Energy, power and intensity",
      lines: [
        {
          say: "Each bit of the medium is a small oscillator, with the energy one half m omega squared a squared. For one cubic metre, put the density for the mass.",
          text: "Each bit of the medium is a small oscillator, with the energy $\\tfrac12m\\omega^2a^2$. For one cubic metre, put the density for the mass.",
          cue: "tube:tube,inside",
          formula: "u = \\tfrac12\\rho\\omega^2a^2",
        },
        {
          say: "In one second the wave runs the distance v. So all the energy in a tube of this length passes through the area S.",
          text: "In one second the wave runs the distance $v$. So all the energy in a tube of this length passes through the area $S$.",
          cue: "tube:tube,length,area,run",
          formula: "P = u\\,S\\,v",
        },
        {
          say: "Intensity is the power for each square metre.",
          cue: "tube:area,run",
          formula: "I = \\dfrac PS = \\tfrac12\\rho v\\omega^2a^2",
        },
        {
          say: "Or with the frequency. Twice the amplitude gives four times the intensity, and so does twice the frequency.",
          cue: "tube:area,inside",
          formula: "I = 2\\pi^2\\rho v f^2a^2",
        },
      ],
    },
    {
      id: "spread",
      title: "Further away",
      lines: [
        {
          say: "A small source sends its power in all directions. At a distance r, it is spread over a whole sphere.",
          text: "A small source sends its power in all directions. At a distance $r$, it is spread over a whole sphere.",
          cue: "spread:source,beam,near",
          formula: "I = \\dfrac{P}{4\\pi r^2}",
        },
        {
          say: "Twice as far, the same power covers four times the area. A quarter of the intensity is left, and half of the amplitude.",
          cue: "spread:near,far,beam",
          formula: "I \\propto \\dfrac1{r^2}, \\quad a \\propto \\dfrac1r",
        },
        {
          say: "The ear can hear a huge range. So sound is measured in decibels: ten times the intensity is ten decibels more.",
          cue: "levels",
          formula: "L = 10\\log_{10}\\dfrac{I}{10^{-12}}",
        },
      ],
      stop: {
        question:
          "A horn gives 0.09 W/m² at 2 m. How much is left at 6 m, in the open?",
        say: "A horn gives zero point zero nine watts per square metre at two metres. How much is left at six metres, in the open?",
        choices: ["0.03 W/m²", "0.015 W/m²", "0.045 W/m²", "0.01 W/m²"],
        answer: 3,
        because:
          "Three times as far means nine times the area. $0.09/9 = 0.01$ W/m².",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Derive the equation from the delay of a point at x.",
          text: "Derive the equation from the delay of a point at $x$.",
          cue: "write:1",
        },
        { say: "Then the links between its letters.", cue: "write:2" },
        {
          say: "The wave equation follows from two derivatives.",
          cue: "write:3",
        },
        {
          say: "For the intensity, draw the tube that passes in one second.",
          cue: "write:4",
        },
        { say: "And for a point source, use the sphere.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const f = rand.of([10, 25, 50]);
    const lambda = rand.of([0.4, 0.5, 0.8]);
    const k = 2 / lambda;
    const tone = rand.of([200, 500, 1000]);
    const micro = rand.of([0.5, 1, 2]);
    const strong =
      2 * Math.PI ** 2 * 1.2 * 340 * tone ** 2 * (micro * 1e-6) ** 2;
    const watts = rand.of([0.5, 2, 5, 20]);
    const far = rand.of([2, 5, 10]);
    const at = watts / (4 * Math.PI * far ** 2);
    const power = rand.of([-8, -7, -5, -3]);
    const cm = rand.of([1, 2, 3]);
    const hz = rand.of([5, 10, 20]);
    return [
      number(
        `A wave is $y = 0.02\\sin(${2 * f}\\pi t - ${tidy(k, 2)}\\pi x)$, in SI units. How fast does it run, in m/s?`,
        f * lambda,
        "m/s",
        `$v = \\dfrac{\\omega}{k} = \\dfrac{${2 * f}\\pi}{${tidy(k, 2)}\\pi} = ${tidy(f * lambda, 2)}$ m/s. That is $f\\lambda = ${f} \\times ${lambda}$.`,
      ),
      number(
        `A wave on a rope has an amplitude of ${cm} cm and a frequency of ${hz} Hz. How fast does a point of the rope move at most, in m/s?`,
        (2 * Math.PI * hz * cm) / 100,
        "m/s",
        `$\\omega a = 2\\pi \\times ${hz} \\times ${cm / 100} = ${tidy((2 * Math.PI * hz * cm) / 100, 2)}$ m/s. The speed of the wave has nothing to do with it.`,
      ),
      number(
        `Sound of ${tone} Hz moves the air with an amplitude of ${micro} µm. How big is its intensity, in mW/m²? Air has 1.2 kg/m³, and sound travels with 340 m/s.`,
        strong * 1000,
        "mW/m²",
        `$I = 2\\pi^2\\rho vf^2a^2 = 2\\pi^2 \\times 1.2 \\times 340 \\times ${tone}^2 \\times (${micro} \\times 10^{-6})^2 = ${tidy(strong * 1000, 3)} \\times 10^{-3}$ W/m².`,
      ),
      number(
        `A small loudspeaker sends out ${watts} W evenly in all directions. How big is the intensity at ${far} m, in mW/m²?`,
        at * 1000,
        "mW/m²",
        `$I = \\dfrac{P}{4\\pi r^2} = \\dfrac{${watts}}{4\\pi \\times ${far}^2} = ${tidy(at * 1000, 2)} \\times 10^{-3}$ W/m².`,
      ),
      number(
        `A sound has an intensity of $10^{${power}}$ W/m². What is its level, in dB?`,
        10 * (power + 12),
        "dB",
        `$10\\log_{10}\\dfrac{10^{${power}}}{10^{-12}} = 10 \\times ${power + 12} = ${10 * (power + 12)}$ dB.`,
      ),
      choice(
        rand,
        "The amplitude of a sound wave is doubled, and its frequency is halved. What happens to the intensity?",
        [
          "It stays the same",
          "It becomes four times as big",
          "It doubles",
          "It becomes a quarter",
        ],
        "$I$ goes with $f^2a^2$. Twice $a$ gives four times, and half of $f$ gives a quarter.",
      ),
      sort(
        rand,
        "Which way does the wave run?",
        {
          "Towards +x": [
            "$y = a\\sin(\\omega t - kx)$",
            "$y = a\\cos(kx - \\omega t)$",
          ],
          "Towards −x": [
            "$y = a\\sin(\\omega t + kx)$",
            "$y = a\\sin\\dfrac{2\\pi}{\\lambda}(vt + x)$",
          ],
        },
        "Follow a crest: its phase stays the same. If $t$ and $x$ have opposite signs, $x$ has to grow with $t$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const f = rand.of([50, 100]);
      const lambda = rand.of([0.2, 0.4]);
      const a = rand.of([2, 5]);
      return {
        ask: `Derive the equation of a progressive wave that runs along $+x$. A wave has an amplitude of ${a} mm, a frequency of ${f} Hz and a wavelength of ${lambda} m. Write its equation in SI units, and find its speed and the greatest speed of a particle.`,
        guide: [
          [1, "The source swings as $y = a\\sin\\omega t$"],
          [
            1,
            "A particle at $x$ does the same, later by $x/v$: $y = a\\sin\\omega(t - x/v)$",
          ],
          [
            1,
            "With $\\omega = 2\\pi v/\\lambda$: $y = a\\sin\\dfrac{2\\pi}{\\lambda}(vt - x)$",
          ],
          [
            1,
            `$y = ${a / 1000}\\sin(${2 * f}\\pi t - ${tidy(2 / lambda, 1)}\\pi x)$`,
          ],
          [1, `$v = f\\lambda = ${tidy(f * lambda, 1)}$ m/s`],
          [
            1,
            `Particle: $\\omega a = 2\\pi \\times ${f} \\times ${a / 1000} = ${tidy(2 * Math.PI * f * (a / 1000), 2)}$ m/s`,
          ],
        ],
        figure: {
          label:
            "The wave at one moment and a little later, with its wavelength and its amplitude.",
          draw: snap,
        },
      };
    },
    () => ({
      ask: "What are the power and the intensity of a wave? Show that $I = 2\\pi^2\\rho vf^2a^2$. How do the intensity and the amplitude of a small source change with the distance?",
      guide: [
        [
          1,
          "Power: energy per second through an area. Intensity: power per square metre, across the direction of the wave",
        ],
        [1, "Energy per cubic metre: $u = \\tfrac12\\rho\\omega^2a^2$"],
        [
          1,
          "In one second a tube of length $v$ passes: $P = uSv$, so $I = \\tfrac12\\rho v\\omega^2a^2$",
        ],
        [1, "With $\\omega = 2\\pi f$: $I = 2\\pi^2\\rho vf^2a^2$"],
        [
          1,
          "On a sphere $I = \\dfrac{P}{4\\pi r^2}$, so $I \\propto 1/r^2$ and $a \\propto 1/r$",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
