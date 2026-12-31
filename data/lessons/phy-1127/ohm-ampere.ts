import {
  arrow,
  cell,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  headAt,
  into,
  MU0,
  outOf,
  size,
  tidy,
  traced,
} from "./parts-phy1127-b";

/** An electron that drifts to the left. */
const electron = (x: number, y: number): Draw => [
  circle(x, y, 11, [], { part: "electrons", tone: "action" }),
  line(x - 5, y, x + 5, y, { part: "electrons", tone: "action" }),
  arrow(x - 14, y, x - 46, y, { part: "electrons", tone: "action" }),
];
/** A wire with a battery. Plus is at its left end. */
const rod: Draw = [
  path("M170 110H510M170 210H510", { part: "rod" }),
  path("M170 110a22 50 0 0 0 0 100a22 50 0 0 0 0 -100z", { part: "rod" }),
  path("M510 110a22 50 0 0 1 0 100", { part: "rod" }),
  electron(270, 140),
  electron(400, 178),
  electron(476, 134),
  size(170, 76, 510, 76, "l", { part: "sizes" }),
  text(120, 110, "A", { part: "sizes" }),
  path("M148 160H70V340", { part: "battery" }),
  path("M532 160H610V340", { part: "battery" }),
  cell(70, 340, 540, "", { part: "battery" }),
  text(340, 392, "V", { part: "battery" }),
  text(306, 304, "+", { part: "battery" }),
  arrow(70, 290, 70, 230, { part: "current" }),
  text(48, 260, "I", { part: "current", at: "end" }),
];

const lampCurrent = (v: number) => (1.55 * v) / (1 + 0.55 * v);
const lines: Draw = [
  graph({
    at: [90, 40, 500, 310],
    x: [0, 5],
    y: [0, 2.5],
    xName: "V",
    yName: "I",
    curves: [
      { f: (v) => 0.5 * v, to: 4.7, part: "metal", tone: "action" },
      { f: lampCurrent, to: 4.7, part: "lamp" },
    ],
  }),
  text(480, 210, "metal wire", { part: "metal", tone: "action" }),
  text(250, 90, "hot lamp", { part: "lamp" }),
];

/** An upright wire. Its field runs round it, to the right at the front. */
const upright: Draw = [
  line(340, 400, 340, 30, { part: "wire" }),
  headAt(340, 30, 90, { part: "wire" }, 20),
  text(366, 40, "I", { part: "wire", at: "start" }),
  [80, 145, 210].map((r, i) => {
    const part = `field r${i}`;
    const flat = r * 0.3;
    // The part behind the wire is left open around it.
    return [
      traced(
        (t) => [340 + r * Math.cos(t), 220 - flat * Math.sin(t)],
        Math.PI / 2 + 8 / r,
        2 * Math.PI + Math.PI / 2 - 8 / r,
        { part, tone: "action" },
      ),
      // Towards us and to the right.
      headAt(
        340 + r * 0.5,
        220 + flat * 0.866,
        10,
        { part, tone: "action" },
        18,
      ),
    ];
  }),
  text(584, 220, "B", { part: "field", tone: "action" }),
];

/** Seen from above: the current comes towards us. */
const above: Draw = [
  outOf(240, 205, 20, { part: "wire" }),
  text(240, 254, "I", { part: "wire" }),
  circle(240, 205, 150, [], { part: "field", tone: "action", dashed: true }),
  [30, 120, 210, 300].map((angle) => {
    const a = (angle * Math.PI) / 180;
    const [x, y] = [240 + 150 * Math.cos(a), 205 - 150 * Math.sin(a)];
    return headAt(x, y, angle + 90, { part: "field", tone: "action" }, 22);
  }),
  line(260, 205, 390, 205, { part: "radius" }),
  text(330, 180, "r", { part: "radius" }),
  text(440, 150, "length 2πr", { part: "radius", at: "start" }),
  text(440, 264, "B is the same", { part: "field", at: "start" }),
  text(440, 300, "all round", { part: "field", at: "start" }),
];

/** Any closed path. What it encloses counts, what is outside does not. */
const enclosed: Draw = [
  path(
    "M130 200C110 90 230 40 340 60C450 80 500 140 470 230C440 330 330 370 240 340C170 316 140 270 130 200z",
    { part: "loop", tone: "action", dashed: true },
  ),
  headAt(300, 353, 8, { part: "loop", tone: "action" }, 20),
  outOf(230, 160, 20, { part: "inside" }),
  text(268, 160, "4 A", { part: "inside", at: "start" }),
  outOf(380, 150, 20, { part: "inside" }),
  text(396, 196, "3 A", { part: "inside" }),
  into(270, 270, 20, { part: "inside" }),
  text(308, 270, "2 A", { part: "inside", at: "start" }),
  outOf(570, 200, 20, { part: "outside" }),
  text(570, 250, "6 A", { part: "outside" }),
];

const thickFrame: Graph = { at: [80, 50, 520, 290], x: [0, 5], y: [0, 1.15] };
const thickAt = placeIn(thickFrame);
const thick: Draw = [
  graph({
    ...thickFrame,
    xName: "r",
    yName: "B",
    xMarks: [[1.7, "R"]],
    curves: [
      { f: (r) => r / 1.7, to: 1.7, part: "in", tone: "action" },
      { f: (r) => 1.7 / r, from: 1.7, part: "out" },
    ],
  }),
  line(...thickAt(1.7, 0), ...thickAt(1.7, 1), {
    dashed: true,
    part: "surface",
    tone: "soft",
  }),
  dot(...thickAt(1.7, 1), { part: "surface in out" }),
  text(...thickAt(1.9, 1.06), "surface", { part: "surface", at: "start" }),
  text(...thickAt(1.0, 0.3), "∝ r", {
    part: "in",
    tone: "action",
    at: "start",
  }),
  text(...thickAt(3.3, 0.72), "∝ 1/r", { part: "out", at: "start" }),
];

/** A long coil cut open. The current comes out on top, so B runs to the right. */
const coilAt = Array.from({ length: 12 }, (_, i) => 120 + i * 40);
const solenoid: Draw = [
  coilAt.map((x) => [
    outOf(x, 130, 14, { part: "coil" }),
    into(x, 310, 14, { part: "coil" }),
  ]),
  arrow(60, 175, 620, 175, { part: "field", tone: "action" }),
  arrow(60, 265, 620, 265, { part: "field", tone: "action" }),
  text(642, 175, "B", { part: "field", tone: "action" }),
  path("M220 220H420V70H220z", { part: "path", dashed: true }),
  headAt(334, 220, 0, { part: "path" }, 18),
  text(270, 243, "l", { part: "path" }),
  text(320, 42, "outside: B ≈ 0", { part: "path" }),
];

const lesson: Lesson = {
  id: "ohm-ampere",
  course: "Phy 1127",
  title: "Ohm's law and Ampere's law",
  topics: ["Ohm’s law", "Ampere’s law"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect each law as a statement with one derivation, such as the field of a wire or a coil, for 3 to 5 marks.",
  recap: "write",
  stages: {
    rod: {
      label:
        "A wire of length l and area A between the ends of a battery. Its left end is at plus. The current I runs to the right through the wire, and the electrons in it drift to the left.",
      draw: rod,
    },
    lines: {
      label:
        "Current against voltage. For a metal wire it is a straight line through zero. The curve of a lamp starts steep and bends, because the lamp gets hot.",
      draw: lines,
    },
    upright: {
      label:
        "An upright wire with a current that runs up. The magnetic field runs round it in circles, and at the front it points to the right.",
      draw: upright,
    },
    above: {
      label:
        "The same wire from above. The current comes towards us, and the field runs anticlockwise on a circle of radius r.",
      draw: above,
    },
    enclosed: {
      label:
        "A closed dashed path of any shape, walked anticlockwise. It encloses 4 amperes and 3 amperes that come out of the sheet and 2 amperes that go in. Another 6 amperes flow outside of it.",
      draw: enclosed,
    },
    thick: {
      label:
        "The field of a thick wire against the distance r from its axis. It grows as a straight line up to the surface at R, and outside it falls as one over r.",
      draw: thick,
    },
    solenoid: {
      label:
        "A long coil cut open. The current comes out of the sheet on top and goes in at the bottom, so the field inside runs to the right. A dashed rectangle has one side of length l inside and one outside.",
      draw: solenoid,
    },
    write: {
      steps: [
        "Ohm: $V = IR$ at constant temperature, with $R = \\dfrac{\\rho l}{A}$",
        "Inside the metal: $J = \\sigma E$",
        "Ampere: $\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}$",
        "Wire: $B = \\dfrac{\\mu_0 I}{2\\pi r}$ outside, $\\dfrac{\\mu_0 I r}{2\\pi R^2}$ inside",
        "Long solenoid: $B = \\mu_0 n I$",
      ],
    },
  },
  scenes: [
    {
      id: "ohm",
      title: "Voltage drives, resistance limits",
      lines: [
        {
          say: "A battery puts an electric field into a wire. The field pulls the free electrons along, and this slow drift is the current.",
          cue: "rod:electrons,battery",
        },
        {
          say: "Electrons are negative, so they drift against the field. The current is drawn the other way, from plus through the wire to minus.",
          cue: "rod:electrons,current",
        },
        {
          say: "Double the voltage, and in a metal the current doubles too, as long as the temperature stays the same. That is Ohm's law.",
          cue: "lines:metal",
          formula: "V = IR",
        },
        {
          say: "A lamp gets hot, and hot metal resists more. Its curve bends, so it does not follow the law.",
          cue: "lines:lamp",
        },
        {
          say: "A long wire resists more, and a thick one less. Rho is the resistivity, a property of the material alone.",
          cue: "rod:sizes,rod",
          formula: "R = \\dfrac{\\rho l}{A}",
        },
      ],
      stop: {
        question:
          "A wire is pulled until it is twice as long. Its volume stays the same. What happens to its resistance?",
        choices: [
          "It doubles",
          "It stays the same",
          "It becomes four times as big",
          "It becomes half as big",
        ],
        answer: 2,
        because:
          "The length doubles, and the area halves because the volume stays. $R = \\rho l/A$ then grows by $2 \\times 2 = 4$.",
      },
    },
    {
      id: "inside",
      title: "Ohm's law at one point",
      lines: [
        {
          say: "Now write the law for one point in the metal. The field is the voltage per length, and J is the current per area.",
          text: "Now write the law for one point in the metal. The field is the voltage per length, and $J$ is the current per area.",
          cue: "rod:rod,sizes",
          formula: "E = \\dfrac{V}{l}, \\quad J = \\dfrac{I}{A}",
        },
        {
          say: "Put these into the law, and the size of the wire drops out. Sigma is one over rho, the conductivity.",
          cue: "rod:rod,current",
          formula:
            "El = JA\\,\\dfrac{\\rho l}{A} \\;\\Rightarrow\\; J = \\dfrac{E}{\\rho} = \\sigma E",
        },
      ],
    },
    {
      id: "field",
      title: "A current makes a magnetic field",
      lines: [
        {
          say: "A current also does something outside of its wire. It makes a magnetic field, and the field lines are circles around the wire.",
          cue: "upright:wire,field",
          formula: "",
        },
        {
          say: "For the direction, grip the wire with your right hand. The thumb points along the current, and the fingers curl along the field.",
          cue: "upright:wire,r1",
        },
        {
          say: "From above, with the current coming towards you, the field runs anticlockwise. On one circle it is equally strong everywhere.",
          cue: "above:wire,field",
        },
      ],
    },
    {
      id: "ampere",
      title: "Ampere's law",
      lines: [
        {
          say: "Walk once round any closed path. At every step, multiply the field along your way by the step, and add it all up.",
          cue: "enclosed:loop",
          formula: "\\oint \\vec B \\cdot d\\vec l",
        },
        {
          say: "Ampere's law says that the sum is mu nought times the current that your path encloses.",
          cue: "enclosed:loop,inside",
          formula: "\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}",
        },
        {
          say: "Here four and three amperes come out, and two go in, so five count. The six outside add nothing to the sum.",
          cue: "enclosed:inside,outside",
          formula: "I_{enc} = 4 + 3 - 2 = 5\\text{ A}",
        },
        {
          say: "For a straight wire, take a circle. The field is the same all round, so the sum is just the field times the length of the circle.",
          cue: "above:radius,field",
          formula:
            "B \\cdot 2\\pi r = \\mu_0 I \\;\\Rightarrow\\; B = \\dfrac{\\mu_0 I}{2\\pi r}",
        },
      ],
      stop: {
        question:
          "A long wire carries 10 A. How strong is its field at 5 cm? Use $\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A.",
        say: "A long wire carries ten amperes. How strong is its field at five centimetres?",
        choices: ["40 µT", "126 µT", "20 µT", "0.4 µT"],
        answer: 0,
        because:
          "$B = \\dfrac{4\\pi \\times 10^{-7} \\times 10}{2\\pi \\times 0.05} = 4 \\times 10^{-5}$ T. That is about as strong as the field of the earth.",
      },
    },
    {
      id: "use",
      title: "Thick wires and coils",
      lines: [
        {
          say: "Inside a thick wire, a small circle holds only a part of the current: its share of the area.",
          cue: "thick:in",
          formula: "I_{enc} = I\\,\\dfrac{r^2}{R^2}",
        },
        {
          say: "So the field starts from zero on the axis and grows evenly. It is strongest at the surface, and falls outside.",
          cue: "thick:in,surface,out",
          formula: "B = \\dfrac{\\mu_0 I r}{2\\pi R^2} \\;\\;(r < R)",
        },
        {
          say: "Now a long coil, cut open. The fields of all its turns add up inside, and outside there is almost nothing.",
          cue: "solenoid:coil,field",
          formula: "",
        },
        {
          say: "Take a rectangle as the path. Only the side inside the coil counts, and it encloses n turns for every metre.",
          text: "Take a rectangle as the path. Only the side inside the coil counts, and it encloses $n$ turns for every metre.",
          cue: "solenoid:path,field",
          formula: "Bl = \\mu_0 (nl) I \\;\\Rightarrow\\; B = \\mu_0 nI",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State Ohm's law with its condition: the temperature stays the same.",
          cue: "write:1",
        },
        {
          say: "Then the same law for one point of the metal.",
          cue: "write:2",
        },
        {
          say: "State Ampere's law, and say what each letter means.",
          cue: "write:3",
        },
        {
          say: "For a wire, draw the circle first, then find the current inside it.",
          cue: "write:4",
        },
        {
          say: "For a long coil, draw the rectangle and say why only one side counts.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const long = rand.of([2, 5, 10, 20]);
    const area = rand.of([0.5, 1, 2]);
    const ohms = (1.7e-8 * long) / (area * 1e-6);
    const amps = rand.of([5, 8, 12, 20]);
    const far = rand.of([2, 4, 5, 10]);
    const outer = rand.of([3, 4, 5]);
    const inner = rand.of([1, 2]);
    const heavy = rand.of([30, 60, 90]);
    const inThick = ((2e-7 * heavy * inner) / outer ** 2 / 1e-3) * 1e3;
    const turns = rand.of([400, 600, 800]);
    const coil = rand.of([20, 40, 50]);
    const through = rand.of([1.5, 2, 3]);
    const inCoil = MU0 * (turns / (coil / 100)) * through * 1000;
    const [a, b, c] = [rand.of([5, 6, 7]), rand.of([2, 3]), rand.of([1, 4])];
    return [
      number(
        `A copper wire is ${long} m long and has an area of ${area} mm². Copper has $\\rho = 1.7 \\times 10^{-8}$ Ω m. How big is its resistance, in Ω?`,
        ohms,
        "Ω",
        `$R = \\dfrac{\\rho l}{A} = \\dfrac{1.7 \\times 10^{-8} \\times ${long}}{${area} \\times 10^{-6}} = ${tidy(ohms, 3)}$ Ω. One mm² is $10^{-6}$ m².`,
      ),
      number(
        `A long straight wire carries ${amps} A. How strong is its magnetic field at ${far} cm, in µT?`,
        (20 * amps) / far,
        "µT",
        `$B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times ${amps}}{${far / 100}} = ${tidy((20 * amps) / far, 1)}$ µT.`,
      ),
      number(
        `A thick wire has a radius of ${outer} mm and carries ${heavy} A, spread evenly. How strong is the field inside it, at ${inner} mm from the axis, in mT?`,
        inThick,
        "mT",
        `The circle encloses $${heavy} \\times \\dfrac{${inner}^2}{${outer}^2} = ${tidy((heavy * inner ** 2) / outer ** 2, 3)}$ A. So $B = \\dfrac{2 \\times 10^{-7} \\times ${tidy((heavy * inner ** 2) / outer ** 2, 3)}}{${inner} \\times 10^{-3}} = ${tidy(inThick, 3)}$ mT.`,
      ),
      number(
        `A long coil has ${turns} turns on ${coil} cm and carries ${through} A. How strong is the field in its middle, in mT?`,
        inCoil,
        "mT",
        `$n = ${turns}/${coil / 100} = ${tidy(turns / (coil / 100))}$ turns per metre, and $B = \\mu_0nI = ${tidy(inCoil, 2)}$ mT.`,
      ),
      number(
        `A closed path encloses a wire with ${a} A out of the sheet and one with ${b} A into it. A third wire with ${c} A lies outside the path. Which current goes into Ampere's law, in A?`,
        a - b,
        "A",
        `Currents in opposite directions are subtracted: ${a} − ${b} = ${a - b} A. The ${c} A outside don't count.`,
      ),
      choice(
        rand,
        "A wire lies flat on this sheet and its current runs to the right. Which way does its magnetic field point just above the wire on the sheet, so nearer to the top edge?",
        [
          "Out of the sheet, towards you",
          "Into the sheet, away from you",
          "To the right, along the current",
          "Up, away from the wire",
        ],
        "Thumb of the right hand to the right: the fingers come out of the sheet above the wire and go into it below.",
      ),
      sort(
        rand,
        "Does it follow Ohm's law?",
        {
          Yes: [
            "A copper wire at constant temperature",
            "A carbon resistor in normal use",
          ],
          No: ["The filament of a lamp", "A p-n diode", "A gas discharge tube"],
        },
        "The test is the graph: only a straight line through zero has one resistance for every voltage.",
      ),
    ];
  },
  written: [
    (rand) => {
      const heavy = rand.of([40, 60, 80, 100]);
      const outer = 5;
      const inB = (0.2 * heavy * 2) / 25;
      const outB = (0.2 * heavy) / 20;
      return {
        ask: `State Ampere's law. A long straight wire of radius $R$ carries a current $I$ that is spread evenly over its area. Find its magnetic field inside and outside. Then calculate the field at 2 mm and at 20 mm from the axis, for $R$ = ${outer} mm and $I$ = ${heavy} A.`,
        guide: [
          [
            1,
            "$\\oint \\vec B \\cdot d\\vec l = \\mu_0 I_{enc}$: round a closed path, the field along it adds up to $\\mu_0$ times the enclosed current",
          ],
          [
            1,
            "The path is a circle around the axis, because $B$ is the same all round and points along it: $B \\cdot 2\\pi r$",
          ],
          [
            1,
            "Outside, all of $I$ is enclosed: $B = \\dfrac{\\mu_0 I}{2\\pi r}$",
          ],
          [
            2,
            "Inside, only $I\\dfrac{r^2}{R^2}$ is enclosed: $B = \\dfrac{\\mu_0 I r}{2\\pi R^2}$",
          ],
          [
            1,
            `At 2 mm: $B = \\dfrac{2 \\times 10^{-7} \\times ${heavy} \\times 0.002}{0.005^2} = ${tidy(inB, 2)}$ mT`,
          ],
          [
            1,
            `At 20 mm: $B = \\dfrac{2 \\times 10^{-7} \\times ${heavy}}{0.02} = ${tidy(outB, 2)}$ mT`,
          ],
        ],
        figure: {
          label:
            "The field of a thick wire against the distance from its axis: a straight line up to the surface, and one over r outside.",
          draw: thick,
        },
      };
    },
    () => ({
      ask: "State Ohm's law and its condition. Start from $V = IR$ and $R = \\rho l/A$, and show that $J = \\sigma E$. Name one thing that does not follow Ohm's law, and say why.",
      guide: [
        [
          1,
          "At constant temperature, the current through a conductor is proportional to the voltage across it",
        ],
        [
          1,
          "$E = V/l$ is the field in the wire and $J = I/A$ the current density",
        ],
        [
          1,
          "$El = JA \\cdot \\dfrac{\\rho l}{A}$, so $E = \\rho J$ and $J = \\sigma E$ with $\\sigma = 1/\\rho$",
        ],
        [
          1,
          "A lamp, whose resistance rises as it gets hot. Or a diode, which has no straight line and conducts one way",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
