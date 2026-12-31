import {
  arrow,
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
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { core, loop, middle, polar, tidy, tip, turns } from "./parts-eee1287-c";

/** The field round a wire whose current comes out of the sheet. */
const wire: Draw = [
  [70, 125, 180].map((r, i) => [
    circle(230, 205, r, [], {
      part: i === 1 ? "path" : "field",
      tone: i === 1 ? "action" : "soft",
    }),
    // The field turns to the left, seen against the current.
    path(`M${230 + r - 9} 213l9 -14l9 14`, {
      part: i === 1 ? "path" : "field",
      tone: i === 1 ? "action" : "soft",
    }),
  ]),
  circle(230, 205, 24, [], { part: "wire" }),
  dot(230, 205, { part: "wire" }),
  text(230, 254, "I", { part: "wire" }),
  line(...tip(230, 205, 24, 40), ...tip(230, 205, 125, 40), {
    part: "radius",
    dashed: true,
  }),
  text(288, 124, "r", { part: "radius" }),
  text(470, 140, "path: once round", {
    part: "path",
    at: "start",
    small: true,
    tone: "action",
  }),
  text(470, 180, "length 2πr", {
    part: "path",
    at: "start",
    small: true,
    tone: "action",
  }),
];

const ring = { x: 250, y: 60, w: 340, h: 300, t: 76 };
const coiled: Draw = [
  core(ring, 0, { part: "iron" }),
  middle(ring, { part: "path", tone: "action", dashed: true }),
  turns(250, 140, 76, 6, { part: "coil" }),
  text(110, 212, "N turns", { part: "coil" }),
  arrow(182, 140, 222, 140, { part: "coil", tone: "action" }),
  text(160, 128, "I", { part: "coil", tone: "action" }),
  text(420, 210, "H", { part: "path", tone: "action" }),
  text(480, 262, "l", { part: "path", tone: "action" }),
];

/** Little magnets in a piece of iron, each with its own direction. */
const domains = (x: number, angles: number[], part: string): Draw =>
  angles.map((angle, i) => {
    const cx = x + 45 + (i % 3) * 90;
    const cy = 95 + Math.floor(i / 3) * 90;
    const [dx, dy] = polar(28, angle);
    return [
      path(`M${cx - 45} ${cy - 45}h90v90h-90z`, { part, tone: "soft" }),
      arrow(cx - dx, cy + dy, cx + dx, cy - dy, { part, tone: "action" }),
    ];
  });

const rising = (h: number) => (1.62 * h ** 2) / (h ** 2 + 0.75 * h + 0.9);
const first: Graph = { at: [70, 45, 540, 310], x: [0, 6], y: [0, 1.6] };
const at = placeIn(first);
const magnetizing: Draw = [
  graph({
    ...first,
    xName: "H",
    yName: "B",
    curves: [
      { f: rising, to: 0.5, part: "start" },
      { f: rising, from: 0.5, to: 1.5, part: "steep", tone: "action" },
      { f: rising, from: 1.5, to: 6, part: "full" },
      { f: (h) => 0.03 * h, part: "air", tone: "soft" },
    ],
  }),
  text(...at(1.35, 0.55), "steep", {
    part: "steep",
    tone: "action",
    at: "start",
  }),
  dot(...at(1.9, rising(1.9)), { part: "knee" }),
  text(at(1.9, 0)[0] - 14, at(0, rising(1.9))[1] - 28, "knee", {
    part: "knee",
    at: "end",
  }),
  text(...at(4.6, 1.16), "saturation", { part: "full" }),
  text(...at(4.6, 0.3), "air", { part: "air", tone: "soft" }),
];

const curve = loop(0.75, 3, 0.75);
const round: Graph = {
  at: [70, 40, 540, 330],
  x: [-3.3, 3.3],
  y: [-1.15, 1.15],
};
const on = placeIn(round);
/** Where the falling side of the loop crosses zero. */
const crossing = (() => {
  let [low, high] = [-3, 0];
  for (let i = 0; i < 50; i++) {
    const h = (low + high) / 2;
    if (curve.down(h) > 0) high = h;
    else low = h;
  }
  return low;
})();
const [tipX, tipY] = on(3, curve.top);
const [restX, restY] = on(0, curve.rest);
const [zeroX, zeroY] = on(crossing, 0);
const looped: Draw = [
  graph({
    ...round,
    xName: "H",
    yName: "B",
    curves: [
      {
        f: (h) => curve.top * Math.tanh((h / 1.1) ** 1.5) * 1.004,
        from: 0,
        to: 3,
        part: "first",
        dashed: true,
        tone: "soft",
      },
      { f: curve.down, from: 0, to: 3, part: "back", tone: "action" },
      { f: curve.down, from: -3, to: 0, part: "reverse", tone: "action" },
      { f: curve.up, from: -3, to: 3, part: "return" },
    ],
  }),
  dot(tipX, tipY, { part: "first back" }),
  text(tipX, tipY - 28, "saturated", { part: "first", at: "end", small: true }),
  dot(restX, restY, { part: "back rest", tone: "action" }),
  text(restX - 18, restY - 10, "B_r", {
    part: "back rest",
    tone: "action",
    at: "end",
  }),
  dot(zeroX, zeroY, { part: "reverse coercive", tone: "action" }),
  text(zeroX - 16, zeroY - 24, "−H_c", {
    part: "reverse coercive",
    tone: "action",
    at: "end",
  }),
];

const lesson: Lesson = {
  id: "ampere-bh-curve",
  course: "EEE 1287",
  title: "Ampere's law and the B-H curve",
  topics: ["Ampere’s circuital law", "B-H curve"],
  asked:
    "Rarely: one final asked for Ampere's law for 3 marks, another for the law together with hysteresis. One class test gave 6 marks for the B-H curve of a ferromagnetic material.",
  recap: "write",
  stages: {
    wire: {
      label:
        "A wire seen from the end, with its current coming out of the sheet. The field runs round it in circles, to the left. One circle with the radius r is marked as the path.",
      draw: wire,
    },
    coiled: {
      label:
        "A rectangular iron ring with a coil of N turns on its left leg. A dashed line in the middle of the iron is the path, with the length l.",
      draw: coiled,
    },
    domains: {
      label:
        "Two pieces of iron. Left, without a field, its small magnetic regions point in all directions. Right, in a strong field, all of them point to the right.",
      draw: [
        domains(40, [100, 215, 330, 30, 260, 150, 300, 60, 190], "mixed"),
        domains(380, [0, 0, 0, 0, 0, 0, 0, 0, 0], "aligned"),
        text(175, 370, "no field", { part: "mixed" }),
        text(515, 370, "strong field", { part: "aligned" }),
      ],
    },
    magnetizing: {
      label:
        "The flux density B of iron against the field H. It starts slowly, climbs steeply, bends at the knee and then stays almost flat: saturation. The line of air lies far below.",
      draw: magnetizing,
    },
    looped: {
      label:
        "The hysteresis loop. A dashed line rises from zero to saturation. Going back, B is still Br when H is zero. It reaches zero only at minus Hc. The other side of the loop is its mirror.",
      draw: looped,
    },
    kinds: {
      head: ["", "Soft", "Hard"],
      rows: [
        ["Loop", "narrow", "wide"],
        ["$H_c$", "small", "big"],
        ["Loses its field", "easily", "hardly"],
        ["Used for", "transformer, motor, relay", "permanent magnet"],
      ],
    },
    write: {
      steps: [
        "The law: $\\oint H\\,dl = I_{enclosed}$. Round a wire: $H = \\dfrac{I}{2\\pi r}$",
        "In a core: $Hl = NI$",
        "In a material: $B = \\mu H = \\mu_0\\mu_rH$",
        "The curve: slow start, steep, knee, saturation",
        "The loop: $B_r$ is left at $H = 0$, and $-H_c$ takes it away",
      ],
    },
  },
  scenes: [
    {
      id: "wire",
      title: "A current makes a field",
      lines: [
        {
          say: "Every current has a magnetic field around it, in closed rings. Point your right thumb along the current, and your fingers show its direction.",
          cue: "wire:wire,field,path",
        },
        {
          say: "Ampere's law is a way of counting. Walk once around, and add up H along the way.",
          cue: "wire:path",
        },
        {
          say: "What you get is the current inside your path. Its shape does not matter, and currents outside don't count.",
          cue: "wire:path,wire",
          formula: "\\oint H\\,dl = I_{enclosed}",
        },
        {
          say: "On a circle, H is the same everywhere. So the sum is just H times the way around.",
          cue: "wire:path,radius",
          formula: "H\\cdot 2\\pi r=I \\;\\Rightarrow\\; H=\\dfrac{I}{2\\pi r}",
        },
      ],
      stop: {
        question:
          "A path goes round two wires. One carries 5 A out of the page, the other 3 A into the page. What is $\\oint H\\,dl$?",
        say: "A path goes round two wires. One carries five amperes out of the page, the other three amperes into the page. What does Ampere's law give?",
        choices: ["8 A", "2 A", "15 A", "It depends on the path"],
        answer: 1,
        because:
          "The law counts the net current inside: $5 - 3 = 2$ A. The shape of the path does not matter.",
      },
    },
    {
      id: "core",
      title: "A coil on iron",
      lines: [
        {
          say: "Now wind a coil on an iron ring. A path in the middle of the iron passes through all N turns.",
          cue: "coiled:path,coil",
          formula: "",
        },
        {
          say: "So the same current is inside the path N times. This is why coils are so strong.",
          cue: "coiled:coil",
          formula: "Hl=NI",
        },
        {
          say: "H is what the current pushes with. How much field you get from it depends on the material. That is B, the flux density, in tesla.",
          cue: "coiled:path,iron",
          formula: "B=\\mu H=\\mu_0\\mu_rH",
        },
        {
          say: "Mu nought is for empty space. Mu r says how much better the material is. For iron it can be several thousand.",
          text: "$\\mu_0$ is for empty space. $\\mu_r$ says how much better the material is. For iron it can be several thousand.",
          cue: "coiled:iron",
          formula: "\\mu_0=4\\pi\\times10^{-7}\\text{ H/m}",
        },
      ],
    },
    {
      id: "curve",
      title: "Why iron helps, up to a point",
      lines: [
        {
          say: "Iron is full of tiny magnetic regions, called domains. Without a field they point everywhere, and cancel.",
          cue: "domains:mixed",
          formula: "",
        },
        {
          say: "A small H turns them into one direction, and they add their own field. So B climbs steeply.",
          cue: "magnetizing:start,steep",
        },
        {
          say: "Then most of them are aligned. The curve bends at the knee.",
          cue: "magnetizing:knee",
        },
        {
          say: "After that, more current brings almost nothing. The iron is saturated. Machines are built to work near the knee.",
          cue: "magnetizing:full",
        },
        {
          say: "Air has no domains. Its line is straight, and very low.",
          cue: "magnetizing:air",
          formula: "\\text{air: } B=\\mu_0H",
        },
      ],
      stop: {
        question:
          "The iron of a coil is deep in saturation. You double the current. What does $B$ do?",
        say: "The iron of a coil is deep in saturation. You double the current. What does B do?",
        choices: [
          "It doubles, because $B = \\mu H$",
          "It becomes four times as big",
          "It hardly grows",
          "It falls to zero",
        ],
        answer: 2,
        because:
          "All domains already point one way. $\\mu$ is not a constant: in saturation it becomes small.",
      },
    },
    {
      id: "loop",
      title: "The iron remembers",
      lines: [
        {
          say: "Now turn the current back down. B does not go back the way it came.",
          cue: "looped:first,back",
          formula: "",
        },
        {
          say: "At H zero, some field is left. That is the remanence, B r. It is why a nail stays magnetic.",
          text: "At $H = 0$, some field is left. That is the remanence, $B_r$. It is why a nail stays magnetic.",
          cue: "looped:rest",
        },
        {
          say: "To get rid of it, H has to push the other way. How hard, that is the coercive force, H c.",
          text: "To get rid of it, $H$ has to push the other way. How hard, that is the coercive force, $H_c$.",
          cue: "looped:reverse,coercive",
        },
        {
          say: "With alternating current this goes round and round, and B always lags behind H. This lag is hysteresis.",
          cue: "looped:back,reverse,return",
        },
        {
          say: "A narrow loop is a soft material, good where the field changes. A wide one is hard, good for a permanent magnet.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "State the law, and use it on a round path.",
          cue: "write:1",
        },
        { say: "For a coil, the current counts N times.", cue: "write:2" },
        { say: "Then draw the curve, and name its parts.", cue: "write:4" },
        {
          say: "Draw the loop, and mark what is left, and what takes it away.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amps = rand.of([10, 25, 40, 60]);
    const far = rand.of([2, 4, 5, 8]);
    const count = rand.of([150, 200, 300, 400]);
    const now = rand.of([0.5, 1.5, 2]);
    const way = rand.of([0.3, 0.4, 0.5]);
    const field = rand.of([120, 200, 250, 400]);
    const mu = rand.of([1500, 2000, 2500]);
    const [i1, i2, i3] = rand.of([
      [12, 5, 7],
      [9, 4, 6],
      [20, 8, 3],
    ] as const);
    const mu0 = 4 * Math.PI * 1e-7;
    return [
      number(
        `A long straight wire carries ${amps} A. How big is $H$ at a distance of ${far} cm from its middle, in A/m?`,
        amps / (2 * Math.PI * (far / 100)),
        "A/m",
        `$H = \\dfrac{I}{2\\pi r} = \\dfrac{${amps}}{2\\pi \\times ${far / 100}} = ${tidy(amps / (2 * Math.PI * (far / 100)), 1)}$ A/m.`,
      ),
      number(
        `A closed path goes round two wires with ${i1} A out of the page and ${i2} A into the page. A third wire with ${i3} A lies outside the path. How big is $\\oint H\\,dl$, in A?`,
        i1 - i2,
        "A",
        `Only what is inside counts, with its direction: $${i1} - ${i2} = ${i1 - i2}$ A.`,
      ),
      number(
        `A coil of ${count} turns carries ${now} A. It sits on an iron ring with a middle path of ${way} m. How big is $H$ in the iron, in A/m?`,
        (count * now) / way,
        "A/m",
        `$H = \\dfrac{NI}{l} = \\dfrac{${count} \\times ${now}}{${way}} = ${tidy((count * now) / way)}$ A/m.`,
      ),
      number(
        `At $H = ${field}$ A/m, a steel has $\\mu_r = ${mu}$. How big is $B$, in T?`,
        mu0 * mu * field,
        "T",
        `$B = \\mu_0\\mu_rH = 4\\pi \\times 10^{-7} \\times ${mu} \\times ${field} = ${tidy(mu0 * mu * field, 3)}$ T.`,
      ),
      order(
        rand,
        "A fresh piece of iron is magnetized. Put half a loop in order.",
        [
          "$H$ rises, and $B$ climbs to saturation",
          "$H$ is back at zero, and $B_r$ is left",
          "$H$ reaches $-H_c$, and $B$ is zero",
          "$H$ goes further, and $B$ saturates the other way",
        ],
        "$B$ always comes later than $H$. This lag is what hysteresis means.",
      ),
      sort(
        rand,
        "Soft or hard magnetic material?",
        {
          Soft: [
            "Core of a transformer",
            "Core of a relay",
            "Has a narrow loop",
          ],
          Hard: ["Magnet of a loudspeaker", "Has a big coercive force"],
        },
        "Where the field has to change or disappear, take soft iron. Where it has to stay, take a hard material.",
      ),
      choice(
        rand,
        "What does the remanence $B_r$ tell you?",
        [
          "The flux density that is left when $H$ is zero",
          "The field that is needed to bring $B$ to zero",
          "The highest flux density in saturation",
          "The slope of the curve at its start",
        ],
        "The field that brings $B$ to zero is the coercive force $H_c$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const amps = rand.of([15, 30, 45]);
      const far = rand.of([3, 6, 10]);
      const h = amps / (2 * Math.PI * (far / 100));
      return {
        ask: `State and explain Ampere's circuital law. Use it to find $H$ and $B$ in air at ${far} cm from a long straight wire that carries ${amps} A.`,
        guide: [
          [
            1,
            "Along any closed path, the sum of $H\\,dl$ is equal to the net current inside: $\\oint H\\,dl = I$. For a coil it is $NI$",
          ],
          [
            1,
            "On a circle round the wire, $H$ is the same everywhere: $H \\cdot 2\\pi r = I$. With a sketch",
          ],
          [
            1,
            `$H = \\dfrac{${amps}}{2\\pi \\times ${far / 100}} = ${tidy(h, 1)}$ A/m and $B = \\mu_0H = ${tidy(4 * Math.PI * h * 0.1)}$ µT`,
          ],
        ],
        figure: {
          label: "The field round a wire, with a round path of radius r.",
          draw: wire,
        },
      };
    },
    () => ({
      ask: "What is hysteresis? Draw and explain the B-H curve of a ferromagnetic material, from the first magnetization to the full loop.",
      guide: [
        [
          1,
          "Hysteresis: $B$ lags behind $H$, so its value depends on what happened before",
        ],
        [
          2,
          "The first curve: slow start, steep part while the domains turn, knee, and saturation when all are aligned",
        ],
        [1, "Back at $H = 0$ the remanence $B_r$ is left"],
        [
          1,
          "At $-H_c$, the coercive force, $B$ is zero. Then it saturates the other way",
        ],
        [
          1,
          "The drawing: a closed loop with both axes, $B_r$ and $H_c$ marked",
        ],
      ],
      figure: {
        label: "The first curve and the hysteresis loop.",
        draw: looped,
      },
    }),
  ],
  past: {
    test: ["1e15cdf4-8f46-49b5-8145-4032907dbabf"],
    final: [
      "736ab573-4f62-40bf-8da9-2908277373e4",
      "94702383-82c7-45ed-8ec2-efe8638afffc",
    ],
  },
};
export default lesson;
