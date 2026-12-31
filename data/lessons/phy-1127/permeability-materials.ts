import {
  arrow,
  circle,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fieldLines, MU0, tidy } from "./parts-phy1127-b";

const sample = (x: number, k: number, part: string, name: string): Draw => [
  circle(x, 185, 48, [], { part }),
  fieldLines(x, 185, 48, k, [-91, -65, -39, -13, 13, 39, 65, 91], 98, {
    part,
    tone: "action",
  }),
  text(x, 345, name, { part }),
];
const samples: Draw = [
  sample(112, -0.5, "dia", "dia"),
  sample(340, 0.22, "para", "para"),
  sample(568, 0.95, "ferro", "ferro"),
];

/** Four kinds of order, each with nine moments. */
const order4 = (
  x: number,
  part: string,
  name: string,
  angle: (i: number) => number,
  long: (i: number) => number = () => 19,
): Draw => [
  path(`M${x} 90h144v210h-144z`, { part }),
  Array.from({ length: 9 }, (_, i) => {
    const [cx, cy] = [x + 28 + (i % 3) * 44, 130 + Math.floor(i / 3) * 65];
    const a = (angle(i) * Math.PI) / 180;
    const [dx, dy] = [long(i) * Math.cos(a), long(i) * Math.sin(a)];
    return arrow(cx - dx, cy + dy, cx + dx, cy - dy, { part, tone: "action" });
  }),
  text(x + 72, 334, name, { part }),
];
const kinds: Draw = [
  order4(
    10,
    "para",
    "para",
    (i) => [70, 200, 330, 150, 20, 260, 300, 110, 240][i],
  ),
  order4(182, "ferro", "ferro", () => 90),
  order4(354, "anti", "antiferro", (i) => (i % 2 ? 270 : 90)),
  order4(
    526,
    "ferri",
    "ferri",
    (i) => (i % 2 ? 270 : 90),
    (i) => (i % 2 ? 10 : 22),
  ),
];

const heatFrame: Graph = { at: [90, 40, 500, 310], x: [0, 5], y: [-0.5, 2.2] };
const heatAt = placeIn(heatFrame);
const heat: Draw = [
  graph({
    ...heatFrame,
    yName: "χ",
    curves: [
      { f: (t) => 1 / t, from: 0.46, part: "para", tone: "action" },
      { f: () => -0.22, part: "dia" },
    ],
  }),
  text(634, heatAt(0, 0)[1], "T"),
  text(...heatAt(1.6, 1.15), "para: C/T", {
    part: "para",
    tone: "action",
    at: "start",
  }),
  text(...heatAt(1.2, -0.46), "dia: no change", { part: "dia", at: "start" }),
];

const curveFrame: Graph = {
  at: [90, 40, 500, 310],
  x: [0, 5],
  y: [-0.35, 1.15],
};
const curveAt = placeIn(curveFrame);
const curves: Draw = [
  graph({
    ...curveFrame,
    yName: "M",
    curves: [
      {
        f: (h) => (1.03 * h ** 2) / (h ** 2 + 0.3 * h + 0.35),
        part: "ferro",
        tone: "action",
      },
      { f: (h) => 0.055 * h, part: "para" },
      { f: (h) => -0.035 * h, part: "dia" },
    ],
  }),
  text(634, curveAt(0, 0)[1], "H"),
  text(...curveAt(3.2, 0.66), "ferro: saturates", {
    part: "ferro",
    tone: "action",
  }),
  text(...curveAt(3.4, 0.34), "para", { part: "para" }),
  text(...curveAt(3.2, -0.27), "dia", { part: "dia" }),
];

/** The two sides of a hysteresis loop with the coercive field `hc`. */
const loopOf = (hc: number, w: number, part: string, tone?: "action") =>
  [-1, 1].map((side) => ({
    f: (h: number) => Math.tanh((h + side * hc) / w),
    part,
    tone,
  }));
const loopFrame: Graph = {
  at: [70, 40, 540, 330],
  x: [-4, 4],
  y: [-1.2, 1.2],
};
const loopAt = placeIn(loopFrame);
const rest = Math.tanh(1.7 / 0.75);
const loops: Draw = [
  graph({
    ...loopFrame,
    xName: "H",
    yName: "B",
    curves: [
      ...loopOf(1.7, 0.75, "hard"),
      ...loopOf(0.3, 0.55, "soft", "action"),
    ],
  }),
  dot(...loopAt(0, rest), { part: "rest" }),
  text(loopAt(0, 0)[0] - 18, loopAt(0, 1.16)[1], "B_r", {
    part: "rest",
    at: "end",
  }),
  text(...loopAt(2.6, 1.17), "saturation", { part: "hard soft", small: true }),
  dot(...loopAt(-1.7, 0), { part: "force" }),
  text(loopAt(-1.7, 0)[0] - 14, loopAt(0, 0.17)[1], "−H_c", {
    part: "force",
    at: "end",
  }),
  text(...loopAt(-2.5, 0.7), "hard", { part: "hard" }),
  text(...loopAt(1.1, 0.3), "soft", { part: "soft", tone: "action" }),
];

const lesson: Lesson = {
  id: "permeability-materials",
  course: "Phy 1127",
  title: "Permeability, susceptibility and magnetic materials",
  topics: [
    "Permeability",
    "Susceptibility",
    "Classifications of magnetic materials",
    "Magnetization curves",
  ],
  asked:
    "The bank has no question of this course yet. At first-year level, expect a comparison of dia-, para- and ferromagnetic materials, the proof of µr = 1 + χ, or a labelled hysteresis loop, for 3 to 5 marks each.",
  recap: "write",
  stages: {
    samples: {
      label:
        "Round rods in an even field that runs to the right. The field lines move a little out of the way of the diamagnetic rod, a little into the paramagnetic one, and crowd into the ferromagnetic one. The two weak effects are drawn much stronger than they are.",
      draw: samples,
    },
    table: {
      head: ["", "Dia", "Para", "Ferro"],
      rows: [
        ["$\\chi$", "tiny, $-$", "small, $+$", "big, $+$"],
        ["$\\mu_r$", "just below 1", "just above 1", "far above 1"],
        ["Magnet", "pushes", "pulls", "pulls hard"],
        ["Heat", "no role", "$C/T$", "up to $T_C$"],
        ["Such as", "Cu, Bi, water", "Al, Pt, O₂", "Fe, Co, Ni"],
      ],
    },
    kinds: {
      label:
        "Four boxes with small moments and no field. Para: all directions. Ferro: all up. Antiferro: up and down in turn, equally long. Ferri: up and down in turn, but those down are shorter.",
      draw: kinds,
    },
    heat: {
      label:
        "Susceptibility against temperature. For a paramagnetic material it falls as one over T. For a diamagnetic one it is a small negative constant.",
      draw: heat,
    },
    curves: {
      label:
        "Magnetisation against the field H. The ferromagnetic curve rises steeply and then stays flat. The paramagnetic one is a line that rises slowly, and the diamagnetic one a line that falls slightly below zero.",
      draw: curves,
    },
    loops: {
      label:
        "Two hysteresis loops. The hard material has a wide loop, with Br on the upright axis and minus Hc on the other one. The soft material has a narrow loop.",
      draw: loops,
    },
    write: {
      steps: [
        "$\\mu = B/H = \\mu_0\\mu_r$ and $\\chi = M/H$",
        "$B = \\mu_0(H + \\chi H)$, so $\\mu_r = 1 + \\chi$",
        "The table: dia, para, ferro, with examples",
        "Curie: $\\chi = C/T$. Iron turns para above 770 °C",
        "Loop: $B_r$, $H_c$, and its area is the loss",
      ],
    },
  },
  scenes: [
    {
      id: "numbers",
      title: "Two numbers for a material",
      lines: [
        {
          say: "Put a rod of some material into a magnetic field. The field lines can crowd into it, or move out of its way.",
          cue: "samples",
        },
        {
          say: "Permeability says how much flux density you get for a given H. The relative one compares it with empty space.",
          text: "Permeability says how much flux density you get for a given $H$. The relative one compares it with empty space.",
          cue: "samples:ferro",
          formula: "\\mu = \\dfrac{B}{H} = \\mu_0\\mu_r",
        },
        {
          say: "Susceptibility says how strongly the material itself answers: its magnetisation divided by H. It has no unit.",
          text: "Susceptibility says how strongly the material itself answers: its magnetisation divided by $H$. It has no unit.",
          cue: "samples:para,ferro",
          formula: "\\chi = \\dfrac{M}{H}",
        },
        {
          say: "Both belong together. Put chi H for the magnetisation, take H out, and compare.",
          text: "Both belong together. Put $\\chi H$ for the magnetisation, take $H$ out, and compare.",
          cue: "samples:para,ferro",
          formula: "B = \\mu_0(1 + \\chi)H, \\;\\; \\mu_r = 1 + \\chi",
        },
      ],
      stop: {
        question:
          "At H = 400 A/m a piece of iron has M = 320 000 A/m. How big is its relative permeability?",
        say: "At a field of four hundred amperes per metre, a piece of iron has a magnetisation of three hundred and twenty thousand amperes per metre. How big is its relative permeability?",
        choices: ["799", "0.00125", "801", "320 400"],
        answer: 2,
        because:
          "$\\chi = 320\\,000/400 = 800$, and $\\mu_r = 1 + \\chi = 801$.",
      },
    },
    {
      id: "three",
      title: "Three kinds of answer",
      lines: [
        {
          say: "Copper, water and bismuth push the lines out, very slightly. Their susceptibility is negative. They are diamagnetic.",
          cue: "samples:dia",
          formula: "\\chi \\approx -10^{-5}",
        },
        {
          say: "Aluminium and oxygen take the lines in, also very slightly. They are paramagnetic. Both effects are drawn much too strong here.",
          cue: "samples:para",
          formula: "\\chi \\approx +10^{-6}\\text{ to }10^{-3}",
        },
        {
          say: "Iron, cobalt and nickel pull the lines in hundreds or thousands of times more. They are ferromagnetic.",
          cue: "samples:ferro",
          formula: "\\chi \\approx 10^2\\text{ to }10^5",
        },
        {
          say: "In an exam, draw a table like this.",
          cue: "table",
          formula: "",
        },
      ],
    },
    {
      id: "why",
      title: "Why they differ",
      lines: [
        {
          say: "In a diamagnetic atom, all moments cancel. A field changes the orbits a little, and by Lenz's law their new moment points against it.",
          cue: "samples:dia",
          formula: "",
        },
        {
          say: "A paramagnetic atom keeps a moment. Heat mixes the directions, and a field turns them only a little.",
          cue: "kinds:para",
        },
        {
          say: "The colder it is, the less heat disturbs. That is Curie's law. Diamagnetism does not care about the temperature.",
          cue: "heat:para,dia",
          formula: "\\chi = \\dfrac{C}{T}",
        },
        {
          say: "In iron, neighbours hold each other parallel, in small regions called domains. Above the Curie temperature this order breaks, and iron is only paramagnetic.",
          cue: "kinds:ferro",
          formula:
            "T_C(\\text{iron}) \\approx 1043\\text{ K} = 770^\\circ\\text{C}",
        },
        {
          say: "There are two more. If neighbours point against each other, nothing is left. If one side is weaker, a part remains, as in ferrites.",
          cue: "kinds:anti,ferri",
          formula: "",
        },
      ],
      stop: {
        question: "An iron nail is heated above 770 °C. What happens?",
        say: "An iron nail is heated above its Curie temperature. What happens?",
        choices: [
          "Its domains grow, so it becomes a stronger magnet",
          "It is still attracted, but only very weakly",
          "It is pushed away, because it becomes diamagnetic",
          "It keeps its magnetism until it melts",
        ],
        answer: 1,
        because:
          "The parallel order is gone, but each atom keeps its moment. So the iron is paramagnetic until it cools down.",
      },
    },
    {
      id: "curves",
      title: "Magnetisation curves",
      lines: [
        {
          say: "Raise H and draw the magnetisation. The weak ones give straight lines, one slightly up and one slightly down.",
          text: "Raise $H$ and draw the magnetisation. The weak ones give straight lines, one slightly up and one slightly down.",
          cue: "curves:para,dia",
        },
        {
          say: "Iron climbs steeply, because its domains grow and turn. When all of them point along the field, it is saturated.",
          cue: "curves:ferro",
        },
        {
          say: "Take the field back to zero, and some of B stays. That is the remanence. To remove it you need a field the other way, the coercive field.",
          text: "Take the field back to zero, and some of $B$ stays. That is the remanence $B_r$. To remove it you need a field the other way, the coercive field $H_c$.",
          cue: "loops:hard,rest,force",
        },
        {
          say: "One full round is the hysteresis loop. Its area is the energy lost as heat in every cubic metre, each time round.",
          cue: "loops:hard,soft",
          formula: "W = \\oint H\\,dB",
        },
        {
          say: "Soft iron has a narrow loop, good for transformers. Hard steel has a wide one, good for permanent magnets.",
          cue: "loops:soft,hard",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Define the two numbers.", cue: "write:1" },
        { say: "Show in one line how they belong together.", cue: "write:2" },
        {
          say: "Compare the three kinds, with the sign of chi first.",
          text: "Compare the three kinds, with the sign of $\\chi$ first.",
          cue: "write:3",
        },
        { say: "Say what heat does to each.", cue: "write:4" },
        {
          say: "Draw the loop with both axes named, and mark the two points.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const chi = rand.of([200, 500, 900, 1200]);
    const field = rand.of([200, 400, 600]);
    const b = MU0 * (1 + chi) * field;
    const flux = rand.of([0.5, 0.8, 1.2]);
    const at = rand.of([250, 400, 500]);
    const mu = flux / (MU0 * at);
    const warm = rand.of([300, 320, 400]);
    const cold = rand.of([80, 100, 160]);
    const small = rand.of([2, 4, 6]);
    return [
      number(
        `A material has $\\chi = ${chi}$. How big is $B$ at $H$ = ${field} A/m, in T?`,
        b,
        "T",
        `$\\mu_r = 1 + ${chi} = ${chi + 1}$ and $B = \\mu_0\\mu_rH = 4\\pi \\times 10^{-7} \\times ${chi + 1} \\times ${field} = ${tidy(b, 3)}$ T.`,
      ),
      number(
        `At $H$ = ${at} A/m, a steel has $B$ = ${flux} T. How big is its relative permeability at this point?`,
        mu,
        "",
        `$\\mu_r = \\dfrac{B}{\\mu_0H} = \\dfrac{${flux}}{4\\pi \\times 10^{-7} \\times ${at}} = ${tidy(mu, 0)}$. It has no unit.`,
      ),
      number(
        `A paramagnetic salt has $\\chi = ${small} \\times 10^{-4}$ at ${warm} K. At ${cold} K it is $x \\times 10^{-4}$. How big is $x$?`,
        (small * warm) / cold,
        "",
        `Curie's law: $\\chi T$ stays the same. $x = ${small} \\times \\dfrac{${warm}}{${cold}} = ${tidy((small * warm) / cold, 2)}$.`,
      ),
      sort(
        rand,
        "Which kind of material is it?",
        {
          Diamagnetic: [
            "Bismuth: pushed away by a strong magnet",
            "$\\mu_r = 0.99999$",
          ],
          Paramagnetic: ["$\\chi = 2 \\times 10^{-5}$", "Aluminium"],
          Ferromagnetic: ["$\\mu_r = 4000$", "Nickel at room temperature"],
        },
        "Look at the sign first, then at the size. Below 1 is dia, a little above 1 is para, and far above 1 is ferro.",
      ),
      choice(
        rand,
        "You need the core of a transformer that is magnetised back and forth 50 times a second. Which material do you take?",
        [
          "One with a narrow loop and a high permeability",
          "One with a wide loop and a high remanence",
          "One with a wide loop and a low permeability",
          "A diamagnetic one, because it has no loop",
        ],
        "The area of the loop turns into heat in every round, so it has to be small. A high $\\mu_r$ gives much flux for little current.",
      ),
      choice(
        rand,
        "The hysteresis loop of a magnet crosses the axis of $B$ at $B_r$. What does $B_r$ tell?",
        [
          "The flux density that is left when $H$ is zero again",
          "The highest flux density that the material can reach",
          "The field that is needed to bring $B$ back to zero",
          "The energy that is lost in one round",
        ],
        "On the axis of $B$, $H$ is zero. The field that removes it is the coercive field $H_c$, and it lies on the other axis.",
      ),
      order(
        rand,
        "A piece of iron goes through its hysteresis loop. Put the stages in order, starting without any magnetism.",
        [
          "$H$ rises and the iron saturates",
          "$H$ goes back to zero and $B_r$ is left",
          "$H$ reaches $-H_c$ and $B$ is zero",
          "$H$ gets even more negative, and the iron saturates the other way",
        ],
        "$B$ always comes later than $H$. That is what the word hysteresis means.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define permeability and susceptibility, and show that $\\mu_r = 1 + \\chi$. Then compare dia-, para- and ferromagnetic materials in four points, with one example each.",
      guide: [
        [
          1,
          "$\\mu = B/H$, and $\\mu_r = \\mu/\\mu_0$. $\\chi = M/H$, without a unit",
        ],
        [
          1,
          "$B = \\mu_0(H + M) = \\mu_0(1 + \\chi)H$. Compared with $B = \\mu_0\\mu_rH$: $\\mu_r = 1 + \\chi$",
        ],
        [
          1,
          "Size: $\\chi$ is tiny and negative for dia, small and positive for para, huge and positive for ferro",
        ],
        [
          1,
          "Cause: no moment of its own for dia, free moments for para, parallel moments in domains for ferro",
        ],
        [
          1,
          "Heat: no change, $\\chi = C/T$, and paramagnetic above the Curie temperature. Only ferro has hysteresis",
        ],
        [1, "Examples such as copper, aluminium and iron"],
      ],
    }),
    () => ({
      ask: "Draw the hysteresis loop of a ferromagnetic material and mark the saturation, the remanence and the coercive field. What does its area mean, and how do the loops of soft iron and hard steel differ?",
      guide: [
        [
          2,
          "A closed loop with $B$ against $H$, the first curve from zero, and flat ends at saturation",
        ],
        [1, "$B_r$ where $H = 0$, and $-H_c$ where $B = 0$"],
        [1, "The area is the energy lost as heat per cubic metre in one round"],
        [
          1,
          "Soft iron: narrow, little loss, for transformers. Hard steel: wide, for permanent magnets",
        ],
      ],
      figure: {
        label:
          "A wide loop of a hard material with Br and minus Hc, and the narrow loop of a soft one.",
        draw: loops,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
