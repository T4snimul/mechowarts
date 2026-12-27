import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, hatch, rect, tag, type Point } from "./parts";

const AXIS = 205;
/** Where each tooth of the broach cuts, and how far from the axis. */
const roughing = Array.from({ length: 8 }, (_, i): Point => [
  200 + i * 26,
  38 + i * 3,
]);
const semi = [0, 1, 2].map((i): Point => [408 + i * 23, 61 + i * 1.5]);
const finishing = [0, 1, 2].map((i): Point => [477 + i * 20, 65]);

/** Both sides of a round tool, from its upper edge. */
const both = (upper: Point[], part: string) => {
  const lower = upper.map(([x, r]): Point => [x, -r]).toReversed();
  return path(
    `M${[...upper, ...lower].map(([x, r]) => `${x} ${AXIS - r}`).join("L")}z`,
    { part, tone: "action", fill: true },
  );
};
/** Steep at the cutting edge on the left, then falling to the gap. */
const row = (teeth: Point[], wide: number, part: string) =>
  both(
    teeth.flatMap(([x, r]): Point[] => [
      [x, r - 15],
      [x, r],
      [x + wide * 0.3, r],
      [x + wide * 0.75, r - 15],
      [x + wide, r - 15],
    ]),
    part,
  );
/** The hole that the teeth leave behind in the work, from x = 235 to 365. */
const hole = roughing.slice(1, 7).flatMap(([x, r]): Point[] => [
  [Math.max(x, 235), r],
  [Math.min(x + 26, 365), r],
]);

const broach: Draw = [
  cut(
    [1, -1].map((side): Point[] => [
      [235, AXIS - side * 112],
      [365, AXIS - side * 112],
      ...hole.map(([x, r]): Point => [x, AXIS - side * r]).toReversed(),
    ]),
    { part: "work" },
  ),
  both(
    [
      [20, 20],
      [46, 20],
      [46, 10],
      [66, 10],
      [66, 20],
      [98, 20],
    ],
    "pull",
  ),
  both(
    [
      [98, 34],
      [186, 34],
      [186, 23],
      [200, 23],
    ],
    "front",
  ),
  row(roughing, 26, "rough"),
  row(semi, 23, "semi"),
  row(finishing, 20, "finish"),
  both(
    [
      [537, 62],
      [610, 62],
      [610, 20],
      [655, 20],
    ],
    "rear",
  ),
  arrow(104, 258, 22, 258, { part: "pull", tone: "action" }),
  text(68, 296, "pull end", { part: "pull" }),
  text(122, 128, "front pilot", { part: "front" }),
  text(300, 62, "work", { part: "work" }),
  text(300, 350, "roughing", { part: "rough" }),
  text(486, 104, "semi finishing", { part: "semi" }),
  text(480, 306, "finishing", { part: "finish" }),
  text(585, 350, "rear pilot", { part: "rear" }),
];

/** Three teeth of a broach that moves to the left, made large. */
const tips: Point[] = [
  [130, 230],
  [290, 256],
  [450, 282],
];
const teeth: Draw = [
  hatch(
    [
      [
        [30, 204],
        [130, 204],
        [130, 230],
        [290, 230],
        [290, 256],
        [450, 256],
        [450, 282],
        [560, 282],
        [560, 340],
        [30, 340],
      ],
    ],
    { part: "work", back: true },
  ),
  path("M30 204H130M130 230H290M290 256H450M450 282H650", { part: "work" }),
  path(
    `M30 30H560V170C545 170 520 190 505 274L450 282L460 205C460 150 440 148 415 148C375 148 360 170 345 248L290 256L300 180C300 140 280 138 255 138C215 138 200 160 185 222L130 230L140 165C140 135 120 128 90 128H30`,
    { part: "tool" },
  ),
  tips.map(([x, y]) =>
    path(
      `M${x - 3} ${y - 25}Q${x - 1} ${y - 52} ${x - 18} ${y - 58}Q${x - 44} ${y - 62} ${x - 42} ${y - 40}Q${x - 38} ${y - 28} ${x - 26} ${y - 38}`,
      { part: "chip", tone: "action" },
    ),
  ),
  path("M130 222V84M290 248V84", { part: "pitch", dashed: true }),
  arrow(200, 98, 134, 98, { part: "pitch", tone: "action" }),
  arrow(200, 98, 286, 98, { part: "pitch", tone: "action" }),
  text(210, 62, "pitch P", { part: "pitch", tone: "action" }),
  tag(465, 66, "gullet", [455, 86, 408, 176], { part: "gullet" }),
  line(450, 256, 650, 256, { part: "rise", dashed: true }),
  arrow(612, 214, 612, 253, { part: "rise", tone: "action" }),
  arrow(612, 326, 612, 285, { part: "rise", tone: "action" }),
  text(622, 188, "rise a", { part: "rise", tone: "action" }),
  text(290, 374, "work", { part: "work" }),
  arrow(120, 374, 40, 374, { part: "tool" }),
];

/** A ring of points: how far from the middle at each angle. */
const around = (x: number, y: number, far: (degrees: number) => number) =>
  Array.from({ length: 120 }, (_, i): Point => {
    const angle = (i * Math.PI) / 60;
    const r = far(i * 3);
    return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
  });
const hub = (x: number, inner: Point[], part: string, name: string): Draw => [
  cut([around(x, 150, () => 98), inner], { part, gap: 18 }),
  path(`M${x - 42} 150a42 42 0 1 0 84 0a42 42 0 1 0 -84 0`, {
    part,
    dashed: true,
    tone: "action",
  }),
  text(x, 285, name, { part }),
];
const spline = around(565, 150, (degrees) =>
  Math.abs(((degrees + 30) % 60) - 30) < 13 ? 62 : 43,
);
const keyway: Point[] = [
  ...around(115, 150, () => 43).filter(
    ([x, y]) => Math.abs(x - 115) > 13 || y > 150,
  ),
];
const top = keyway.findIndex(([x, y], i) => {
  const next = keyway[(i + 1) % keyway.length];
  return y < 150 && x < 115 && next[0] > 115;
});
keyway.splice(top + 1, 0, [102, 109], [102, 88], [128, 88], [128, 109]);

const shapes: Draw = [
  hub(115, keyway, "keyway", "keyway"),
  hub(
    340,
    [
      [296, 106],
      [384, 106],
      [384, 194],
      [296, 194],
    ],
    "square",
    "square hole",
  ),
  hub(565, spline, "spline", "spline"),
  path("M170 352h64", { dashed: true, tone: "action" }),
  text(252, 352, "the drilled hole", { at: "start" }),
];

/** A broach that stands upright and moves down. Its teeth grow to the top. */
const upright = (
  x: number,
  from: number,
  to: number,
  part: string,
  sides = [-1, 1],
) => {
  const count = Math.floor((to - from) / 16);
  const side = (way: number): Point[] =>
    sides.includes(way)
      ? Array.from({ length: count }, (_, i): Point[] => {
          const y = to - i * 16;
          const r = 15 + (i * 13) / count;
          return [
            [x + way * (r - 7), y],
            [x + way * r, y],
            [x + way * r, y - 5],
            [x + way * (r - 7), y - 12],
          ];
        }).flat()
      : [
          [x + way * 14, to],
          [x + way * 14, to - count * 16 + 4],
        ];
  const ring = [...side(1), ...side(-1).toReversed()];
  return path(`M${ring.map((point) => point.join(" ")).join("L")}z`, {
    part,
    tone: "action",
    fill: true,
  });
};
/** The work, cut open, with a hole that is wider at its top. */
const sides = (
  x: number,
  y: number,
  above: number,
  below: number,
  part: string,
) =>
  cut(
    [-1, 1].map((way): Point[] => [
      [x + way * above, y],
      [x + way * 80, y],
      [x + way * 80, y + 66],
      [x + way * below, y + 66],
    ]),
    { part },
  );
const ways: Draw = [
  // Above, the higher teeth have already made the hole wider.
  sides(110, 190, 23, 18, "pull"),
  upright(110, 80, 300, "pull"),
  path("M102 299H118V360H102z", { part: "pull", tone: "action", fill: true }),
  arrow(160, 300, 160, 372, { part: "pull", tone: "action" }),
  text(110, 40, "pull", { part: "pull" }),
  sides(340, 260, 17, 15, "push"),
  path("M290 82H390V122H290z", { part: "push" }),
  upright(340, 124, 284, "push"),
  path("M326 283H354V318H326z", { part: "push", tone: "action", fill: true }),
  arrow(420, 90, 420, 162, { part: "push", tone: "action" }),
  text(340, 40, "push", { part: "push" }),
  cut([rect(480, 190, 84, 90)], { part: "face" }),
  upright(584, 80, 330, "face", [-1]),
  arrow(645, 180, 645, 260, { part: "face", tone: "action" }),
  text(565, 40, "surface", { part: "face" }),
];

const lesson: Lesson = {
  id: "broaching",
  course: "ME 2255",
  title: "Broaching: one pass and it is done",
  topics: ["Broaching etc"],
  asked:
    "No paper in our bank asked for it so far. It is in the syllabus, so know a sketch of the broach, how it cuts, and where it pays off, for 3 to 5 marks.",
  recap: "write",
  stages: {
    broach: {
      label:
        "A broach is pulled to the left through a hole in the work, which is cut open. From left to right it has a pull end, a front pilot, roughing teeth that get higher, semi finishing teeth, finishing teeth of one height, and a rear pilot.",
      draw: broach,
    },
    shapes: {
      label:
        "Three hubs seen from the front. A round drilled hole became a hole with a keyway, a square hole, and a hole with a spline.",
      draw: shapes,
    },
    teeth: {
      label:
        "Three teeth, made large. They move to the left. Each tooth stands one rise deeper in the work than the one before, and its chip curls up in the gullet in front of it. The pitch is the distance from tooth to tooth.",
      draw: teeth,
    },
    ways: {
      label:
        "Three ways to broach. A long broach is pulled down through a hole, a short broach is pushed down by a ram, and a surface broach runs down along an open face.",
      draw: ways,
    },
    worked: {
      head: ["Find", "Work"],
      rows: [
        ["Teeth", "$4 / 0.05 = 80$"],
        ["Length", "$80 \\times 12 = 960$ mm"],
        ["In the cut", "$36 / 12 = 3$ teeth"],
        ["Force", "$3 \\times 10 \\times 0.05 \\times 4000$"],
        ["", "$= 6000$ N"],
      ],
    },
    compare: {
      head: ["", "Broaching", "Shaping"],
      rows: [
        ["Tool", "many teeth", "one point"],
        ["Passes", "one", "many"],
        ["Time", "seconds", "minutes"],
        ["Tool cost", "very high", "low"],
        ["One tool", "one shape", "many shapes"],
        ["Fits", "large series", "single parts"],
      ],
    },
    write: {
      points: [
        "Many teeth in a row, each a little higher",
        "Pull end, pilot, roughing, semi finishing, finishing, rear pilot",
        "$n = h/a$, $L = nP$, $F = z\\,b\\,a\\,K$",
        "Good: one pass, exact, smooth",
        "Bad: costly tool, one shape, no blind hole",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "One tool, one pass",
      lines: [
        {
          say: "A gear needs a groove in its hole, a keyway, so that it can't slip on the shaft. How do you cut a thousand of them?",
          cue: "shapes:keyway",
        },
        {
          say: "Pull one long tool through the hole. It has many teeth, each a little higher than the one before.",
          cue: "broach:work,rough,semi,finish",
        },
        {
          say: "This tool is a broach. One pass of it makes the whole shape.",
          cue: "broach",
        },
        {
          say: "It needs a drilled hole first. It can make that square, or give it a spline, a ring of grooves.",
          cue: "shapes:square,spline",
        },
      ],
    },
    {
      id: "broach",
      title: "From end to end",
      lines: [
        {
          say: "The machine grips the pull end. The front pilot fits the drilled hole and centres the tool.",
          cue: "broach:pull,front,work",
        },
        {
          say: "The roughing teeth take most of the metal, and the semi finishing teeth take thinner layers.",
          cue: "broach:rough,semi",
        },
        {
          say: "The finishing teeth are all equally high. They give the exact size.",
          cue: "broach:finish",
        },
        {
          say: "The rear pilot guides the tool while the last teeth leave the work.",
          cue: "broach:rear",
        },
      ],
      stop: {
        question: "Why do the finishing teeth not get higher any more?",
        choices: [
          "They only cool the tool",
          "They fix the size, and one replaces another when it is worn",
          "They would break in a deep cut",
          "They have to carry the chips out",
        ],
        answer: 1,
        because:
          "The first finishing tooth brings the hole to its size. When it gets blunt, the next one of the same height does this job.",
      },
    },
    {
      id: "size",
      title: "How long, and how much force?",
      lines: [
        {
          say: "The step from tooth to tooth is the rise. It is only a few hundredths of a millimetre.",
          cue: "teeth:rise,tool",
        },
        {
          say: "The depth over the rise is the number of teeth. Times the pitch, the distance of two teeth, it gives the length.",
          cue: "teeth:pitch,rise",
          formula: "n = \\frac{h}{a} \\qquad L = n\\,P",
        },
        {
          say: "The chip has to wait in the gullet, the gap in front of its tooth. So the pitch can't be too small.",
          cue: "teeth:gullet,chip,pitch",
        },
        {
          say: "Say the groove is four millimetres deep, and the rise is a twentieth. That needs eighty teeth, on nearly a metre.",
          cue: "worked:2",
        },
        {
          say: "For the force, count only the teeth that cut at the same time. K is the force for each square millimetre of chip.",
          text: "For the force, count only the teeth that cut at the same time. $K$ is the force for each square millimetre of chip.",
          cue: "worked:5",
          formula: "F = z\\,b\\,a\\,K, \\quad z = \\frac{l}{P}",
        },
      ],
      stop: {
        question:
          "You halve the rise per tooth, and leave the rest. What happens?",
        choices: [
          "Half the length, twice the force",
          "Twice the length, the same force",
          "Half the length, half the force",
          "Twice the length, half the force",
        ],
        answer: 3,
        because:
          "$n = h/a$ doubles, and so does $L$. Each tooth takes a chip half as thick, and as many teeth cut at once.",
      },
    },
    {
      id: "judge",
      title: "When does it pay off?",
      lines: [
        {
          say: "A long broach is pulled, which keeps it straight. A push broach has to be short, or it bends.",
          cue: "ways:pull,push",
        },
        {
          say: "A surface broach cuts flat faces and slots on the outside.",
          cue: "ways:face",
        },
        {
          say: "The tool is costly and fits only one shape. So it pays off only for large series.",
          cue: "compare",
        },
        {
          say: "And it has to come out on the other side. A blind hole, one with a bottom, can't be broached.",
          cue: "broach:pull,front,work",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the idea: many teeth in a row, each a little higher.",
          cue: "write:1",
        },
        {
          say: "Draw the broach in its hole, and name its parts.",
          cue: "write:2",
        },
        {
          say: "Add the number of teeth, the length and the force. End with the good and the bad sides.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const h = rand.of([3, 4, 5, 6]);
    const a = rand.of([0.04, 0.05, 0.1]);
    const n = Math.round(h / a);
    const pitch = rand.of([8, 10, 12]);
    const z = rand.of([3, 4, 5]);
    const b = rand.of([6, 8, 10]);
    const from = rand.of([20, 24, 30]);
    const more = rand.of([1.2, 1.6, 2]);
    const long = rand.of([900, 1200, 1500]);
    const speed = rand.of([6, 9]);
    const tidy = (value: number) => Number(value.toFixed(2));
    return [
      number(
        `A broach cuts a keyway that is ${h} mm deep. The rise per tooth is ${a} mm, and the pitch is ${pitch} mm. How long is the part with the cutting teeth?`,
        n * pitch,
        "mm",
        `Teeth: $${h}/${a} = ${n}$. Length: $${n} \\times ${pitch} = ${n * pitch}$ mm. A few finishing teeth and the pilots come on top.`,
      ),
      number(
        `A round broach widens a hole from ${from} mm to ${from + more} mm in diameter. The rise per tooth is 0.02 mm. How many cutting teeth does it need?`,
        Math.round(more / 0.04),
        "teeth",
        `Each tooth cuts all around, so only half of the difference counts: $${tidy(more / 2)}$ mm. Then $${tidy(more / 2)}/0.02 = ${Math.round(more / 0.04)}$ teeth.`,
      ),
      number(
        `A keyway of ${b} mm width is broached in a hub that is ${z * pitch} mm long. The pitch is ${pitch} mm, the rise per tooth 0.05 mm, and the chip needs 4000 N/mm². How big is the force?`,
        z * b * 0.05 * 4000,
        "N",
        `$${z * pitch}/${pitch} = ${z}$ teeth cut at once. $F = ${z} \\times ${b} \\times 0.05 \\times 4000 = ${z * b * 200}$ N.`,
      ),
      number(
        `The broach has to travel ${long} mm, at a cutting speed of ${speed} m/min. How long does the pass take?`,
        long / ((speed * 1000) / 60),
        "s",
        `$${speed}$ m/min is $${(speed * 1000) / 60}$ mm/s. So $${long}/${(speed * 1000) / 60} = ${tidy(long / ((speed * 1000) / 60))}$ s.`,
      ),
      order(
        rand,
        "A pull broach runs through a hole. In which order do its parts come through?",
        [
          "Pull end",
          "Front pilot",
          "Roughing teeth",
          "Semi finishing teeth",
          "Finishing teeth",
          "Rear pilot",
        ],
        "The puller has to grip it on the far side first. Then the layers get thinner, and the last teeth only set the size.",
      ),
      sort(
        rand,
        "Broach it, or shape it?",
        {
          Broaching: [
            "20 000 gears with the same keyway",
            "Splines in all hubs of a car factory",
          ],
          Shaping: [
            "One keyway for a repair",
            "Three plates, each with another groove",
          ],
        },
        "A broach is costly and fits only one shape. The simple tool of a shaper fits any small order.",
      ),
      choice(
        rand,
        "Which of these holes can't be broached?",
        [
          "A square hole that ends in the middle of a block",
          "A square hole through a thick plate",
          "A spline through a long hub",
          "A keyway through a small gear",
        ],
        "The whole tool has to pass through the work. In a hole with a bottom it would get stuck.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Sketch a pull broach in its hole and name its parts. Explain how it works, and give one advantage and one limit.",
      guide: [
        [
          2,
          "Sketch: pull end, front pilot, roughing, semi finishing and finishing teeth, rear pilot",
        ],
        [
          1,
          "It is pulled through a drilled hole. Each tooth is higher by the rise and takes off one thin layer",
        ],
        [1, "One pass gives the final shape, exact and smooth, in seconds"],
        [
          1,
          "Limit: a costly tool for one shape, only for holes that go through",
        ],
      ],
      figure: { label: "A pull broach in its hole.", draw: broach },
    }),
    (rand) => {
      const h = rand.of([3, 4, 6]);
      const z = rand.of([3, 4]);
      const n = Math.round(h / 0.05);
      return {
        ask: `A keyway is 8 mm wide and ${h} mm deep, in a hub of ${z * 10} mm length. The broach has a rise of 0.05 mm per tooth and a pitch of 10 mm. The chip needs 4000 N/mm². Find the number of cutting teeth, their length, and the pulling force.`,
        guide: [
          [1, `Teeth: $${h}/0.05 = ${n}$`],
          [1, `Length: $${n} \\times 10 = ${n * 10}$ mm`],
          [
            1,
            `${z} teeth cut at once: $F = ${z} \\times 8 \\times 0.05 \\times 4000 = ${z * 1600}$ N`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
