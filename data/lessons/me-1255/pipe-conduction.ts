import {
  arrow,
  circle,
  dot,
  graph,
  line,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { smooth, tidy } from "./parts-me1255-c";

/** Heat of each metre of pipe: 100 K hotter than the air, k 0.15 and h 5. */
const loss = (r: number, bare = 0.01) =>
  100 / (Math.log(r / bare) / (2 * Math.PI * 0.15) + 1 / (2 * Math.PI * r * 5));

// The cut through a pipe, and the temperature from its inner to its outer face.
const pipe: Draw = [
  circle(170, 200, 60, [], { part: "inner" }),
  circle(170, 200, 145, [], { part: "outer" }),
  arrow(170, 200, 170, 142, { part: "inner" }),
  text(186, 180, "r_1", { part: "inner", at: "start" }),
  arrow(170, 200, 68, 302, { part: "outer" }),
  text(96, 236, "r_2", { part: "outer", at: "end" }),
  [20, -20, 70].map((degrees) => {
    const a = (degrees * Math.PI) / 180;
    return arrow(
      170 + 74 * Math.cos(a),
      200 - 74 * Math.sin(a),
      170 + 134 * Math.cos(a),
      200 - 134 * Math.sin(a),
      { part: "heat", tone: "action" },
    );
  }),
  arrow(390, 340, 390, 40, { part: "graph" }),
  arrow(390, 340, 660, 340, { part: "graph" }),
  text(408, 30, "T", { part: "graph", at: "start" }),
  text(654, 372, "r", { part: "graph" }),
  smooth(
    Array.from({ length: 9 }, (_, i) => {
      const r = 60 + (85 * i) / 8;
      return [
        440 + ((r - 60) / 85) * 170,
        90 + (200 * Math.log(r / 60)) / Math.log(145 / 60),
      ] as [number, number];
    }),
    { part: "curve", tone: "action" },
  ),
  dot(440, 90, { part: "curve", tone: "action" }),
  dot(610, 290, { part: "curve", tone: "action" }),
  line(440, 90, 440, 346, { part: "graph", dashed: true }),
  line(610, 290, 610, 346, { part: "graph", dashed: true }),
  text(462, 78, "T_1", { part: "curve", at: "start" }),
  text(628, 268, "T_2", { part: "curve", at: "start" }),
  text(440, 372, "r_1", { part: "graph" }),
  text(606, 372, "r_2", { part: "graph" }),
];

const around: Draw = [
  circle(150, 200, 40, [], { part: "pipe" }),
  text(150, 200, "hot", { part: "pipe" }),
  circle(150, 200, 116, [], { part: "cover", tone: "action" }),
  text(150, 116, "cover", { part: "cover", tone: "action" }),
  resistor(320, 200, 170, "cover", { part: "cover", tone: "action" }),
  resistor(490, 200, 170, "air", { part: "air" }),
  dot(320, 200),
  dot(490, 200),
  dot(660, 200),
  text(405, 246, "grows", { part: "cover", tone: "action" }),
  text(575, 246, "shrinks", { part: "air" }),
];

const lossGraph: Graph = {
  at: [80, 50, 540, 280],
  x: [0, 200],
  y: [0, 50],
};
const at = placeIn(lossGraph);
const peak = at(30, loss(0.03));
const bare = at(10, loss(0.01));
let same = 0.04;
while (loss(same) > loss(0.01)) same += 0.0005;
const again = at(same * 1000, loss(0.01));
const radius: Draw = [
  graph({
    ...lossGraph,
    xName: "r_2",
    yName: "Q",
    curves: [
      { f: (r) => loss(r / 1000), from: 10, tone: "action", part: "curve" },
    ],
  }),
  line(bare[0], bare[1], bare[0], 330, { part: "bare", dashed: true }),
  dot(bare[0], bare[1], { part: "bare" }),
  text(bare[0], 358, "r_1", { part: "bare" }),
  line(peak[0], peak[1], peak[0], 330, { part: "top", dashed: true }),
  dot(peak[0], peak[1], { part: "top" }),
  text(peak[0] + 8, 358, "r_c", { part: "top" }),
  text(peak[0] + 6, peak[1] - 24, "most heat", { part: "top", at: "start" }),
  line(bare[0], bare[1], again[0], again[1], {
    part: "again",
    dashed: true,
  }),
  dot(again[0], again[1], { part: "again" }),
  text(again[0] - 20, again[1] + 28, "as bare", { part: "again" }),
];

const coolGraph: Graph = {
  at: [90, 50, 520, 280],
  x: [0, 5],
  y: [0, 1.05],
};
const on = placeIn(coolGraph);
const [tau, share] = on(1, Math.exp(-1));
const cooling: Draw = [
  graph({
    ...coolGraph,
    xName: "t",
    yName: "T",
    curves: [{ f: (t) => Math.exp(-t), tone: "action", part: "curve" }],
  }),
  text(74, on(0, 1)[1], "T_i", { part: "start", at: "end" }),
  text(74, 322, "T_{∞}", { part: "end", at: "end" }),
  line(90, share, tau, share, { part: "tau", dashed: true }),
  line(tau, share, tau, 330, { part: "tau", dashed: true }),
  dot(tau, share, { part: "tau" }),
  text(tau, 360, "τ", { part: "tau" }),
  text(tau + 18, share - 18, "37% are left", { part: "tau", at: "start" }),
  circle(480, 110, 44, "ball", { part: "ball" }),
  [0, 60, 120, 180, 240, 300].map((degrees) => {
    const a = (degrees * Math.PI) / 180;
    return arrow(
      480 + 52 * Math.cos(a),
      110 - 52 * Math.sin(a),
      480 + 84 * Math.cos(a),
      110 - 84 * Math.sin(a),
      { part: "ball", tone: "action" },
    );
  }),
];

const lesson: Lesson = {
  id: "pipe-conduction",
  course: "ME 1255",
  title: "Pipes, insulation and cooling down",
  topics: ["Steady and unsteady state Heat Conduction"],
  asked:
    "In six of nine finals, for 4 to 5 marks: mostly the critical radius of insulation, then an insulated pipe or how long a small body takes to cool. One class test gave 6 marks for heating a ball.",
  recap: "write",
  stages: {
    pipe: {
      label:
        "A cut through a pipe with inner radius r1 and outer radius r2. Heat goes outwards on all sides. The temperature falls from T1 to T2 in a curve that is steep near the inner face and flatter outside.",
      draw: pipe,
    },
    around: {
      label:
        "A hot pipe with a cover around it. Its two resistances lie in a row: the cover and the air. When the cover gets thicker, the first one grows and the second one shrinks.",
      draw: around,
    },
    radius: {
      label:
        "Heat loss against the outer radius of the insulation. From the bare pipe at r1 it rises to a maximum at the critical radius rc, and then falls slowly. Far to the right it is as big as for the bare pipe.",
      draw: radius,
    },
    cooling: {
      label:
        "Temperature of a small hot ball against time. It falls fast at first and then slower, from Ti towards the temperature of the air. After the time tau, 37 percent of the difference are left.",
      draw: cooling,
    },
    write: {
      steps: [
        "Pipe: $R = \\dfrac{\\ln(r_2/r_1)}{2\\pi kL}$, air: $1/hA$",
        "$\\dfrac{dR}{dr_2} = 0$ gives $r_c = \\dfrac{k}{h}$ (sphere: $\\dfrac{2k}{h}$)",
        "$r_1 < r_c$: a thin cover loses more",
        "Cooling: check $Bi = hL_c/k < 0.1$",
        "$\\dfrac{T - T_\\infty}{T_i - T_\\infty} = e^{-t/\\tau}$, $\\tau = \\dfrac{\\rho cV}{hA}$",
      ],
    },
  },
  scenes: [
    {
      id: "pipe",
      title: "Heat that spreads out",
      lines: [
        {
          say: "In a pipe, heat goes outwards. On its way, the area gets bigger and bigger.",
          cue: "pipe:inner,outer,heat",
          formula: "A = 2\\pi rL",
        },
        {
          say: "The same heat over more area needs a smaller slope. So the temperature is no straight line. It falls fast inside, and slower outside.",
          cue: "pipe:curve,graph",
        },
        {
          say: "Put this area into Fourier's law and integrate over r. You get a logarithm.",
          text: "Put this area into Fourier's law and integrate over $r$. You get a logarithm.",
          cue: "pipe:curve,inner,outer",
          formula: "\\dot Q = \\dfrac{2\\pi kL(T_1 - T_2)}{\\ln(r_2/r_1)}",
        },
        {
          say: "What stands below the temperature difference is the resistance of one layer. More layers add up, as in a wall.",
          cue: "pipe:heat,outer",
          formula: "R = \\dfrac{\\ln(r_2/r_1)}{2\\pi kL}",
        },
      ],
    },
    {
      id: "critical",
      title: "A cover that makes it worse",
      lines: [
        {
          say: "Now put a cover around a thin hot pipe. The cover resists, and the air around it resists too.",
          cue: "around:cover,air",
          formula:
            "\\Sigma R = \\dfrac{\\ln(r_2/r_1)}{2\\pi kL} + \\dfrac{1}{2\\pi r_2Lh}",
        },
        {
          say: "A thicker cover resists more. But it also has a bigger surface, and so the air can take more heat away.",
          cue: "around:cover,air",
        },
        {
          say: "On a thin pipe, the surface wins at first. The heat loss goes up, although we insulate.",
          cue: "radius:bare,curve",
          formula: "",
        },
        {
          say: "At one radius the loss is highest. That is the critical radius. Set the derivative of the resistance to zero, and you find k over h.",
          text: "At one radius the loss is highest. That is the critical radius. Set the derivative of the resistance to zero, and you find $k/h$.",
          cue: "radius:top,curve",
          formula:
            "\\dfrac{1}{r_2k} - \\dfrac{1}{r_2^2h} = 0 \\;\\Rightarrow\\; r_c = \\dfrac{k}{h}",
        },
        {
          say: "Only beyond it does more cover save heat. For a sphere the critical radius is twice as big.",
          cue: "radius:again,curve",
          formula: "\\text{sphere: } r_c = \\dfrac{2k}{h}",
        },
        {
          say: "Most steam pipes are thicker than that, so insulation helps them at once. An electric wire is thinner, and there the cover even cools it.",
          cue: "radius:top,bare",
        },
      ],
      stop: {
        question:
          "A pipe has a radius of 40 mm. Its cover has $k$ = 0.05 W/m K, and the air $h$ = 10 W/m² K. Does insulation help from the first millimetre on?",
        say: "A pipe has a radius of forty millimetres. You see k of its cover, and h of the air. Does insulation help from the first millimetre on?",
        choices: [
          "Yes, because the critical radius is only 5 mm",
          "No, because the critical radius is 200 mm",
          "No, a cover makes it worse on every pipe",
          "Only when the cover gets thicker than 40 mm",
        ],
        answer: 0,
        because:
          "$r_c = k/h = 0.05/10 = 0.005$ m. The pipe is already far beyond it, so each millimetre of cover saves heat.",
      },
    },
    {
      id: "cooling",
      title: "Cooling down",
      lines: [
        {
          say: "Now something unsteady: a small hot ball in cool air. How long until it is cold?",
          cue: "cooling:ball",
          formula: "",
        },
        {
          say: "If it conducts well, its whole inside has the same temperature. Then we treat it as one lump. The Biot number tells if this is allowed.",
          cue: "cooling:ball",
          formula: "Bi = \\dfrac{hL_c}{k} < 0.1, \\quad L_c = \\dfrac{V}{A}",
        },
        {
          say: "What it loses to the air, it takes from its store. So it cools fast while it is hot, and ever slower later.",
          cue: "cooling:curve,ball",
          formula: "-\\rho cV\\dfrac{dT}{dt} = hA(T - T_\\infty)",
        },
        {
          say: "The solution is a falling exponential. After one time constant tau, thirty seven percent of the difference are left.",
          cue: "cooling:curve,tau",
          formula:
            "\\dfrac{T - T_\\infty}{T_i - T_\\infty} = e^{-t/\\tau}, \\;\\; \\tau = \\dfrac{\\rho cV}{hA}",
        },
        {
          say: "It is the same curve as a capacitor that discharges. For a ball, V over A is a third of the radius.",
          text: "It is the same curve as a capacitor that discharges. For a ball, $V/A$ is a third of the radius.",
          cue: "cooling:curve,tau,ball",
          formula: "\\dfrac{V}{A} = \\dfrac{r}{3} = \\dfrac{d}{6}",
        },
      ],
      stop: {
        question:
          "A thermometer should follow a changing gas temperature quickly. What helps?",
        choices: [
          "A bigger tip, because it takes in more heat",
          "A tip with a higher density",
          "Gas that moves slower around the tip",
          "A smaller tip, because its V/A is smaller",
        ],
        answer: 3,
        because:
          "$\\tau = \\rho cV/(hA)$. A small tip stores little heat for its surface. High density and slow gas (a small $h$) make it slower.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a pipe, write the resistances with the logarithm, and one over h A for the air.",
          text: "For a pipe, write the resistances with the logarithm, and $1/hA$ for the air.",
          cue: "write:1",
        },
        {
          say: "Critical radius: add both, derive, set to zero. Draw the curve with its peak, and compare with the bare pipe.",
          cue: "write:3",
        },
        {
          say: "For a time, check the Biot number first. Then solve the exponential for t with a logarithm.",
          text: "For a time, check the Biot number first. Then solve the exponential for $t$ with a logarithm.",
          cue: "write:5",
          formula: "t = \\tau\\,\\ln\\dfrac{T_i - T_\\infty}{T - T_\\infty}",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([0.12, 0.16, 0.2]);
    const h = rand.of([4, 5, 8]);
    const inner = rand.of([25, 30, 40]);
    const cover = rand.of([20, 30, 50]);
    const hot = rand.of([150, 180, 220]);
    const ratio = (inner + cover) / inner;
    const loose = (2 * Math.PI * 0.05 * (hot - 40)) / Math.log(ratio);
    const size = rand.of([6, 9, 12]);
    const air = rand.of([20, 40, 60]);
    const tau = (8000 * 450 * (size / 6000)) / air;
    const ti = rand.of([225, 325, 425]);
    const end = rand.of([50, 65, 75]);
    const wait = tau * Math.log((ti - 25) / (end - 25));
    const bare = rand.of([5, 10]);
    const d = rand.of([40, 60, 80]);
    const metal = rand.of([40, 200]);
    const bi = (50 * (d / 6000)) / metal;
    return [
      number(
        `A cable is covered with a material of $k$ = ${k} W/m K, in air with $h$ = ${h} W/m² K. At which outer radius does it lose the most heat, in mm?`,
        (k / h) * 1000,
        "mm",
        `$r_c = k/h = ${k}/${h} = ${tidy(k / h, 4)}$ m = ${tidy((k / h) * 1000, 1)} mm.`,
      ),
      number(
        `A pipe has an outer radius of ${inner} mm and a cover ${cover} mm thick with $k$ = 0.05 W/m K. The cover has ${hot} °C inside and 40 °C outside. How much heat does each metre lose, in W/m?`,
        loose,
        "W/m",
        `$\\dfrac{2\\pi \\times 0.05 \\times (${hot} - 40)}{\\ln(${inner + cover}/${inner})} = \\dfrac{${tidy(2 * Math.PI * 0.05 * (hot - 40), 1)}}{${tidy(Math.log(ratio), 3)}} = ${tidy(loose, 1)}$ W/m. The outer radius is ${inner} + ${cover} mm.`,
      ),
      number(
        `A steel ball of ${size} mm diameter cools in air with $h$ = ${air} W/m² K. Its $\\rho$ is 8000 kg/m³, and $c$ = 450 J/kg K. How long is its time constant, in s?`,
        tau,
        "s",
        `$V/A = d/6 = ${tidy(size / 6, 2)}$ mm. $\\tau = \\dfrac{8000 \\times 450 \\times ${tidy(size / 6000, 5)}}{${air}} = ${tidy(tau, 1)}$ s.`,
      ),
      number(
        `A small body with $\\tau$ = 100 s has ${ti} °C and is put into air of 25 °C. After how many seconds does it have ${end} °C?`,
        (wait / tau) * 100,
        "s",
        `$t = 100 \\times \\ln\\dfrac{${ti} - 25}{${end} - 25} = 100 \\times \\ln ${tidy((ti - 25) / (end - 25), 2)} = ${tidy((wait / tau) * 100, 0)}$ s.`,
      ),
      number(
        `A metal ball of ${d} mm diameter has $k$ = ${metal} W/m K, and $h$ = 50 W/m² K. How big is its Biot number, with $L_c = V/A$?`,
        bi,
        "",
        `$L_c = d/6 = ${tidy(d / 6, 2)}$ mm, so $Bi = \\dfrac{50 \\times ${tidy(d / 6000, 5)}}{${metal}} = ${tidy(bi, 4)}$. That is far below 0.1, so the ball has almost one temperature inside.`,
        3,
      ),
      choice(
        rand,
        `A wire of ${bare} mm radius gets a plastic cover with $k$ = 0.15 W/m K. The air has $h$ = 5 W/m² K. What does a cover of 3 mm do?`,
        [
          "The wire gives off more heat than before",
          "The wire gives off less heat than before",
          "Nothing changes, because the cover is too thin",
          "The heat stays inside, so the wire melts",
        ],
        `The critical radius is $0.15/5 = 30$ mm, and the covered wire has only ${bare + 3} mm. Up to 30 mm, more cover means more heat loss. For a wire that is good.`,
      ),
      sort(
        rand,
        "A cover gets thicker on a pipe that is thinner than its critical radius. What happens?",
        {
          Grows: [
            "Resistance of the cover",
            "Surface that the air touches",
            "Heat loss",
          ],
          Shrinks: ["Resistance of the air", "Sum of the resistances"],
        },
        "Below the critical radius, the air loses more resistance than the cover adds. So the sum falls, and the heat rises.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([0.15, 0.18]);
      const h = rand.of([4, 6]);
      const rc = tidy((k / h) * 1000, 1);
      const without = tidy(2 * Math.PI * 0.015 * h * 120, 1);
      const r1 = tidy(Math.log(rc / 15) / (2 * Math.PI * k), 3);
      const r2 = tidy(1 / (2 * Math.PI * (rc / 1000) * h), 3);
      return {
        ask: `(a) Derive the critical radius of insulation for a cylinder. (b) A pipe of 30 mm diameter has 150 °C, in air of 30 °C with $h$ = ${h} W/m² K. It is covered up to the critical radius with a material of $k$ = ${k} W/m K. Compare its heat loss for each metre with that of the bare pipe.`,
        guide: [
          [
            1,
            "$\\Sigma R = \\dfrac{\\ln(r_2/r_1)}{2\\pi kL} + \\dfrac{1}{2\\pi r_2Lh}$",
          ],
          [
            1,
            "$\\dfrac{d\\Sigma R}{dr_2} = 0$ gives $r_c = k/h$. There the resistance is smallest and the heat loss highest",
          ],
          [1, `$r_c = ${k}/${h}$ m = ${rc} mm`],
          [
            1,
            `Bare: $\\dot Q/L = h \\times 2\\pi r_1 \\times 120 = ${without}$ W/m`,
          ],
          [
            1,
            `Covered: $\\dfrac{120}{${r1} + ${r2}} = ${tidy(120 / (r1 + r2), 1)}$ W/m. The cover makes the loss bigger`,
          ],
        ],
        figure: {
          label:
            "Heat loss against the outer radius, with its maximum at the critical radius.",
          draw: radius,
        },
      };
    },
    (rand) => {
      const d = rand.of([20, 30]);
      const h = rand.of([20, 25]);
      const tau = tidy((7800 * 460 * (d / 6000)) / h, 0);
      return {
        ask: `A steel ball of ${d} mm diameter ($k$ = 40 W/m K, $\\rho$ = 7800 kg/m³, $c$ = 460 J/kg K) has 400 °C. It is hung in air of 30 °C with $h$ = ${h} W/m² K. Can it be treated as a lump? How long does it take to reach 100 °C?`,
        guide: [
          [1, `$L_c = V/A = d/6 = ${tidy(d / 6, 2)}$ mm`],
          [
            1,
            `$Bi = \\dfrac{${h} \\times ${tidy(d / 6000, 5)}}{40} = ${tidy((h * d) / 6000 / 40, 5)} < 0.1$, so yes`,
          ],
          [
            1,
            `$\\tau = \\dfrac{\\rho cL_c}{h} = \\dfrac{7800 \\times 460 \\times ${tidy(d / 6000, 5)}}{${h}} = ${tau}$ s`,
          ],
          [
            1,
            `$t = \\tau\\ln\\dfrac{400 - 30}{100 - 30} = ${tau} \\times 1.665 = ${tidy(tau * 1.665, 0)}$ s, about ${tidy((tau * 1.665) / 60, 0)} minutes`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["ab56b8a2-0c24-4001-bb5b-655d385cb84b"],
    final: [
      "3db190d1-1fe3-432f-9e7b-9bcc3aacc04c",
      "7ef37307-50f9-4d81-b080-909712e2d456",
      "9157fb03-ea66-495e-9d8f-1217aaad4154",
      "9afa755c-f4de-44df-8822-b703914c2dd9",
      "b8f70e80-bf76-4f25-82fc-7175134bf9bf",
      "ecb57f96-0dae-41bf-a182-805fde948b40",
    ],
  },
};
export default lesson;
