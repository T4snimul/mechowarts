import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, tidy, traced } from "./parts-phy1127-b";

/** An air column that lies on its side, and how far the air moves in it. */
const pipe = (
  y: number,
  closed: boolean,
  part: string,
  name: string,
  shape: (x: number) => number,
): Draw => [
  path(
    `M60 ${y - 36}H520M60 ${y + 36}H520` + (closed ? `M60 ${y - 36}v72` : ""),
    { part },
  ),
  [1, -1].map((side) =>
    traced((x) => [60 + 460 * x, y - 30 * side * shape(x)], 0, 1, {
      part,
      tone: "action",
      dashed: side < 0,
    }),
  ),
  text(550, y, name, { part, at: "start" }),
];
const marks = (y: number, all: [number, string][], part: string): Draw =>
  all.map(([x, name]) =>
    text(60 + 460 * x, y + 58, name, { part, small: true }),
  );

const closedPipe: Draw = [
  pipe(60, true, "one", "f_1", (x) => Math.sin((Math.PI * x) / 2)),
  marks(
    60,
    [
      [0, "N"],
      [1, "A"],
    ],
    "one",
  ),
  pipe(190, true, "three", "3f_1", (x) => Math.sin((3 * Math.PI * x) / 2)),
  marks(
    190,
    [
      [0, "N"],
      [1 / 3, "A"],
      [2 / 3, "N"],
      [1, "A"],
    ],
    "three",
  ),
  pipe(320, true, "five", "5f_1", (x) => Math.sin((5 * Math.PI * x) / 2)),
  marks(
    320,
    [0, 1, 2, 3, 4, 5].map((i) => [i / 5, i % 2 ? "A" : "N"]),
    "five",
  ),
];
const openPipe: Draw = [
  pipe(60, false, "one", "f_1", (x) => Math.cos(Math.PI * x)),
  marks(
    60,
    [
      [0, "A"],
      [0.5, "N"],
      [1, "A"],
    ],
    "one",
  ),
  pipe(190, false, "two", "2f_1", (x) => Math.cos(2 * Math.PI * x)),
  marks(
    190,
    [0, 1, 2, 3, 4].map((i) => [i / 4, i % 2 ? "N" : "A"]),
    "two",
  ),
  pipe(320, false, "three", "3f_1", (x) => Math.cos(3 * Math.PI * x)),
  marks(
    320,
    [0, 1, 2, 3, 4, 5, 6].map((i) => [i / 6, i % 2 ? "N" : "A"]),
    "three",
  ),
];

const QUARTER = 100;
/** A tube in water. The air reaches down to `quarters` quarter waves. */
const tube = (
  x: number,
  quarters: number,
  name: string,
  part: string,
): Draw => {
  const top = 70;
  const end = 12;
  const water = top - end + quarters * QUARTER;
  return [
    // A tuning fork above the mouth.
    path(`M${x - 13} 46v-28q13 -16 26 0v28M${x} 9v-22`, { part }),
    path(`M${x - 36} ${top}V400H${x + 36}V${top}`, { part }),
    path(`M${x - 36} ${water}H${x + 36}`, { part }),
    [18, 36, 54].map((d) =>
      water + d < 396
        ? path(`M${x - 26} ${water + d}h52`, {
            part,
            tone: "soft",
            dashed: true,
          })
        : [],
    ),
    [1, -1].map((side) =>
      traced(
        (t) => [
          x + side * 30 * Math.sin((quarters * t * Math.PI) / 2),
          water - t * quarters * QUARTER,
        ],
        0,
        1,
        { part, tone: "action", dashed: side < 0 },
      ),
    ),
    size(x + 62, top, x + 62, water, name, { part }),
  ];
};
const tubes: Draw = [
  tube(150, 1, "l_1", "first"),
  tube(400, 3, "l_2", "second"),
];

/** A stretched skin seen from the side and from above. */
const skin: Draw = [
  path("M90 90H590", { part: "rest", dashed: true, tone: "soft" }),
  path("M90 60v60M590 60v60", { part: "frame" }),
  traced((x) => [90 + 500 * x, 90 - 55 * Math.sin(Math.PI * x)], 0, 1, {
    part: "rest bulge",
    tone: "action",
  }),
  arrow(340, 86, 340, 42, { part: "bulge", tone: "action" }),
  text(362, 64, "z", { part: "bulge", tone: "action", at: "start" }),
  path("M190 190H490V360H190z", { part: "frame" }),
  [
    [340, 190, 340, 150],
    [340, 360, 340, 400],
    [190, 275, 130, 275],
    [490, 275, 550, 275],
  ].map(([a, b, c, d]) => arrow(a, b, c, d, { part: "pull" })),
  text(570, 275, "T", { part: "pull", at: "start" }),
  text(340, 334, "a", { part: "frame" }),
  text(214, 275, "b", { part: "frame", at: "start" }),
];

/** One mode of a rectangular skin: lines at rest, and which way each part moves. */
const plate = (
  x: number,
  y: number,
  m: number,
  n: number,
  part: string,
): Draw => {
  const [w, h] = [210, 130];
  return [
    path(`M${x} ${y}h${w}v${h}h${-w}z`, { part }),
    Array.from({ length: m - 1 }, (_, i) =>
      line(x + (w * (i + 1)) / m, y, x + (w * (i + 1)) / m, y + h, {
        part,
        dashed: true,
        tone: "action",
      }),
    ),
    Array.from({ length: n - 1 }, (_, i) =>
      line(x, y + (h * (i + 1)) / n, x + w, y + (h * (i + 1)) / n, {
        part,
        dashed: true,
        tone: "action",
      }),
    ),
    Array.from({ length: m * n }, (_, i) => {
      const [a, b] = [i % m, Math.floor(i / m)];
      return text(
        x + (w * (a + 0.5)) / m,
        y + (h * (b + 0.5)) / n,
        (a + b) % 2 ? "−" : "+",
        { part },
      );
    }),
    text(x + w / 2, y + h + 26, `(${m}, ${n})`, { part, small: true }),
  ];
};
const plates: Draw = [
  plate(90, 10, 1, 1, "first"),
  plate(380, 10, 2, 1, "second"),
  plate(90, 210, 1, 2, "third"),
  plate(380, 210, 2, 2, "fourth"),
];

const drum = (
  x: number,
  y: number,
  name: string,
  part: string,
  inside: Draw,
): Draw => [
  circle(x, y, 74, [], { part }),
  inside,
  text(x + 96, y, name, { part, at: "start" }),
];
const still = { dashed: true, tone: "action" } as const;
const drums: Draw = [
  drum(130, 90, "1.00", "low", text(130, 90, "+", { part: "low" })),
  drum(450, 90, "1.59", "high", [
    line(450, 16, 450, 164, { part: "high", ...still }),
    text(415, 90, "+", { part: "high" }),
    text(485, 90, "−", { part: "high" }),
  ]),
  drum(130, 310, "2.14", "high", [
    line(130, 236, 130, 384, { part: "high", ...still }),
    line(56, 310, 204, 310, { part: "high", ...still }),
    text(98, 278, "+", { part: "high" }),
    text(162, 278, "−", { part: "high" }),
    text(98, 342, "−", { part: "high" }),
    text(162, 342, "+", { part: "high" }),
  ]),
  drum(450, 310, "2.30", "high", [
    circle(450, 310, 74 * 0.4356, [], { part: "high", ...still }),
    text(450, 310, "+", { part: "high" }),
    text(503, 310, "−", { part: "high" }),
  ]),
];

const lesson: Lesson = {
  id: "membrane-vibrations",
  course: "Phy 1127",
  title: "Vibrating air columns and membranes",
  topics: ["Vibrations of membranes and columns"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the notes of open and closed pipes with their drawings, or the frequencies of a stretched membrane, for 3 to 5 marks.",
  recap: "write",
  stages: {
    closedPipe: {
      label:
        "Three pipes that are closed at the left. The air stands still at the closed end and moves most at the open end. In the first a quarter wave fits, in the second three quarters, in the third five quarters. N marks a node and A an antinode.",
      draw: closedPipe,
    },
    openPipe: {
      label:
        "Three pipes that are open at both ends. The air moves most at both ends. A half wave fits into the first, a whole wave into the second, and one and a half into the third.",
      draw: openPipe,
    },
    tubes: {
      label:
        "Two tubes in water with a tuning fork above them. In the first the air is l one long, about a quarter wave. In the second it is l two long, about three quarters. The antinode lies a little above the mouth.",
      draw: tubes,
    },
    skin: {
      label:
        "A stretched skin. On top from the side: it is held at both edges and bulges up by z in the middle. Below from above: a rectangle with the sides a and b, pulled outwards on all sides with the tension T.",
      draw: skin,
    },
    plates: {
      label:
        "Four modes of a rectangular membrane. One, one: all of it moves together. Two, one: an upright line at rest in the middle. One, two: a flat line at rest. Two, two: both lines. Neighbouring parts move in opposite directions.",
      draw: plates,
    },
    drums: {
      label:
        "Four modes of a round drum with their frequencies compared to the lowest: 1, then 1.59 with one line across, 2.14 with two lines across, and 2.30 with a circle at rest.",
      draw: drums,
    },
    write: {
      steps: [
        "Closed end: node. Open end: antinode",
        "Closed pipe: $f_n = \\dfrac{nv}{4l}$, only odd $n$",
        "Open pipe: $f_n = \\dfrac{nv}{2l}$, every $n$",
        "Resonance tube: $\\lambda = 2(l_2 - l_1)$",
        "Membrane: $v = \\sqrt{T/\\sigma}$, $f_{mn} = \\dfrac v2\\sqrt{\\dfrac{m^2}{a^2} + \\dfrac{n^2}{b^2}}$",
      ],
    },
  },
  scenes: [
    {
      id: "closed",
      title: "A pipe closed at one end",
      lines: [
        {
          say: "Blow across the mouth of a bottle, and the air inside begins to swing. Only certain waves fit into it.",
          cue: "closedPipe:one",
        },
        {
          say: "At the closed end, the air can't move: a node. At the open end, it moves most: an antinode.",
          cue: "closedPipe:one",
        },
        {
          say: "From a node to the next antinode is a quarter of a wave. So the longest wave is four times as long as the pipe.",
          cue: "closedPipe:one",
          formula: "\\lambda_1 = 4l, \\quad f_1 = \\dfrac{v}{4l}",
        },
        {
          say: "The next ones have three and five quarters in the pipe. So only odd multiples of the lowest note sound.",
          cue: "closedPipe:three,five",
          formula: "f_n = \\dfrac{nv}{4l}, \\quad n = 1, 3, 5, \\dots",
        },
      ],
      stop: {
        question:
          "A pipe closed at one end has a lowest note of 100 Hz. Which note can it also give?",
        say: "A pipe closed at one end has a lowest note of one hundred hertz. Which note can it also give?",
        choices: ["150 Hz", "200 Hz", "300 Hz", "400 Hz"],
        answer: 2,
        because:
          "Only odd multiples fit: 100, 300, 500 Hz. For 200 Hz there would be a node at the open end.",
      },
    },
    {
      id: "open",
      title: "A pipe open at both ends",
      lines: [
        {
          say: "Now both ends are open, like a flute. There is an antinode at each end, and a node in the middle.",
          cue: "openPipe:one",
          formula: "\\lambda_1 = 2l, \\quad f_1 = \\dfrac{v}{2l}",
        },
        {
          say: "Here all multiples fit. So for the same length, an open pipe sounds twice as high, and its sound is richer.",
          cue: "openPipe:one,two,three",
          formula: "f_n = \\dfrac{nv}{2l}, \\quad n = 1, 2, 3, \\dots",
        },
      ],
    },
    {
      id: "tube",
      title: "Measuring the speed of sound",
      lines: [
        {
          say: "Hold a tuning fork over a tube in water, and pull the tube up. At a certain length it gets loud: a quarter wave fits.",
          cue: "tubes:first",
          formula: "l_1 + e = \\dfrac{\\lambda}{4}",
        },
        {
          say: "The antinode lies a little above the mouth. This small extra is the end correction, about six tenths of the radius.",
          cue: "tubes:first",
          formula: "e \\approx 0.6\\,r",
        },
        {
          say: "Pull on until it is loud again, at three quarters. The difference is half a wave, and the end correction cancels.",
          cue: "tubes:first,second",
          formula: "\\lambda = 2(l_2 - l_1), \\quad v = f\\lambda",
        },
      ],
    },
    {
      id: "membrane",
      title: "A stretched skin",
      lines: [
        {
          say: "A membrane is a thin skin that is stretched on a frame, as on a drum. Its edge is held, so the edge is always at rest.",
          cue: "skin:frame,rest,bulge",
          formula: "",
        },
        {
          say: "It is a string in two directions. The speed of its waves depends on the tension on each metre of edge, and the mass of each square metre.",
          cue: "skin:pull,frame",
          formula: "v = \\sqrt{\\dfrac{T}{\\sigma}}",
        },
        {
          say: "Its equation says: where the skin is bent, it is pulled back. Now it can be bent along x and along y.",
          text: "Its equation says: where the skin is bent, it is pulled back. Now it can be bent along $x$ and along $y$.",
          cue: "skin:bulge,rest",
          formula:
            "\\dfrac{\\partial^2z}{\\partial t^2} = v^2\\left(\\dfrac{\\partial^2z}{\\partial x^2} + \\dfrac{\\partial^2z}{\\partial y^2}\\right)",
        },
        {
          say: "Half waves have to fit in both directions: m along the side a, and n along the side b.",
          text: "Half waves have to fit in both directions: $m$ along the side $a$, and $n$ along the side $b$.",
          cue: "plates:first,second,third,fourth",
          formula:
            "f_{mn} = \\dfrac v2\\sqrt{\\dfrac{m^2}{a^2} + \\dfrac{n^2}{b^2}}",
        },
        {
          say: "Dashed lines stay at rest. On both sides of such a line, the skin moves in opposite directions. Sand on the skin collects there.",
          cue: "plates:second,third,fourth",
        },
      ],
      stop: {
        question:
          "How many lines at rest does the mode (3, 2) have inside the frame?",
        say: "How many lines at rest does the mode three, two have inside the frame?",
        choices: ["Three", "Five", "Six", "One"],
        answer: 0,
        because:
          "Three half waves along one side have two lines between them, and two along the other side have one: together three.",
      },
    },
    {
      id: "drum",
      title: "Why a drum has no clear note",
      lines: [
        {
          say: "A round drum has lines at rest too: straight ones through the middle, and circles.",
          cue: "drums:low,high",
          formula: "f_1 = \\dfrac{0.383}{r}\\sqrt{\\dfrac{T}{\\sigma}}",
        },
        {
          say: "Look at the frequencies. The next ones are one point five nine and two point one four times the lowest, not two and three times.",
          cue: "drums:high",
        },
        {
          say: "A string or a pipe has whole multiples, and we hear one clear note. A drum does not, so it sounds like a thump.",
          cue: "drums:low,high",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the pipe with its nodes and antinodes. The ends decide everything.",
          cue: "write:1",
        },
        { say: "Closed at one end: odd multiples only.", cue: "write:2" },
        { say: "Open at both ends: all of them.", cue: "write:3" },
        {
          say: "With the resonance tube, use the difference of two lengths.",
          cue: "write:4",
        },
        {
          say: "For a membrane, give the speed and the frequency of a mode.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cm = rand.of([17, 25, 34, 50]);
    const n = rand.of([3, 5]);
    const closed = (n * 340) / ((4 * cm) / 100);
    const tone = rand.of([170, 200, 425]);
    const [l1, l2, fork] = rand.of([
      [16, 50, 500],
      [20, 62, 400],
      [15.5, 48.5, 512],
    ]);
    const speed = (2 * (l2 - l1) * fork) / 100;
    const pull = rand.of([50, 72, 200]);
    const mass = rand.of([0.02, 0.08, 0.125]);
    const v = Math.sqrt(pull / mass);
    const [a, b] = rand.of([
      [0.4, 0.3],
      [0.5, 0.5],
      [0.8, 0.6],
    ]);
    const lowest = 60 * Math.hypot(1 / a, 1 / b);
    const more = rand.of([4, 9]);
    return [
      number(
        `A pipe closed at one end is ${cm} cm long. What is the frequency of its note number ${n}, counted as $nf_1$? Sound travels with 340 m/s. Answer in Hz.`,
        closed,
        "Hz",
        `$f_${n} = \\dfrac{${n} \\times 340}{4 \\times ${cm / 100}} = ${tidy(closed, 0)}$ Hz. Only odd numbers are possible here.`,
      ),
      number(
        `How long must a pipe that is open at both ends be, so that its lowest note is ${tone} Hz? Sound travels with 340 m/s. Answer in cm.`,
        (340 / (2 * tone)) * 100,
        "cm",
        `$l = \\dfrac{v}{2f_1} = \\dfrac{340}{2 \\times ${tone}} = ${tidy(340 / (2 * tone), 3)}$ m = ${tidy(17000 / tone, 1)} cm.`,
      ),
      number(
        `A fork of ${fork} Hz makes a tube in water loud at ${l1} cm and then again at ${l2} cm. How fast is sound, in m/s?`,
        speed,
        "m/s",
        `$\\lambda = 2(${l2} - ${l1}) = ${tidy(2 * (l2 - l1), 1)}$ cm, and $v = f\\lambda = ${fork} \\times ${tidy((2 * (l2 - l1)) / 100, 3)} = ${tidy(speed, 0)}$ m/s.`,
      ),
      number(
        `A membrane has ${mass} kg on each square metre and is stretched with ${pull} N on each metre of its edge. How fast are its waves, in m/s?`,
        v,
        "m/s",
        `$v = \\sqrt{T/\\sigma} = \\sqrt{${pull}/${mass}} = ${tidy(v, 1)}$ m/s.`,
      ),
      number(
        `A rectangular membrane has the sides ${a} m and ${b} m. Its waves travel with 120 m/s. How high is its lowest frequency, in Hz?`,
        lowest,
        "Hz",
        `$f_{11} = \\dfrac{120}{2}\\sqrt{\\dfrac{1}{${a}^2} + \\dfrac{1}{${b}^2}} = ${tidy(lowest, 1)}$ Hz.`,
      ),
      choice(
        rand,
        `The tension of a drum skin is made ${more} times as big. What happens to its lowest frequency?`,
        [
          `It becomes ${Math.sqrt(more)} times as high`,
          `It becomes ${more} times as high`,
          "It stays the same, because the size is the same",
          `It becomes ${more ** 2} times as high`,
        ],
        "The frequency goes with the speed of the waves, and $v = \\sqrt{T/\\sigma}$ goes with the root of the tension.",
      ),
      sort(
        rand,
        "Which pipe is it?",
        {
          "Closed at one end": [
            "Its notes are 85, 255 and 425 Hz",
            "The longest wave is four times its length",
          ],
          "Open at both ends": [
            "Its notes are 170, 340 and 510 Hz",
            "There is an antinode at each end",
          ],
        },
        "Look at the ratios: 1, 3, 5 means closed, and 1, 2, 3 means open.",
      ),
    ];
  },
  written: [
    (rand) => {
      const cm = rand.of([25, 40, 50]);
      const c = 34000 / (4 * cm);
      return {
        ask: `Draw the first two modes of an air column in a pipe closed at one end, and in one open at both ends. Derive their frequencies, and say which multiples of the lowest note sound. Then find the two lowest notes of both pipes for a length of ${cm} cm. Sound travels with 340 m/s. Leave out the end correction.`,
        guide: [
          [
            1,
            "Closed end: node, open end: antinode. The drawings show $\\lambda/4$ and $3\\lambda/4$ in the closed pipe",
          ],
          [
            1,
            "In the open pipe $\\lambda/2$ and $\\lambda$ fit, with antinodes at both ends",
          ],
          [1, "Closed: $f_n = \\dfrac{nv}{4l}$, only odd multiples"],
          [1, "Open: $f_n = \\dfrac{nv}{2l}$, all multiples"],
          [1, `Closed: ${tidy(c, 1)} Hz and ${tidy(3 * c, 1)} Hz`],
          [1, `Open: ${tidy(2 * c, 1)} Hz and ${tidy(4 * c, 1)} Hz`],
        ],
        figure: {
          label:
            "Modes of a pipe closed at the left: a quarter wave, three quarters and five quarters.",
          draw: closedPipe,
        },
      };
    },
    () => ({
      ask: "Write the wave equation of a stretched membrane and say what each letter means. Give the frequencies of a rectangular membrane with fixed edges, and explain with the first modes why a drum has no clear pitch.",
      guide: [
        [
          2,
          "$\\dfrac{\\partial^2z}{\\partial t^2} = v^2\\left(\\dfrac{\\partial^2z}{\\partial x^2} + \\dfrac{\\partial^2z}{\\partial y^2}\\right)$ with $v = \\sqrt{T/\\sigma}$: tension per metre of edge, mass per square metre",
        ],
        [
          1,
          "The edge is at rest, so half waves have to fit in both directions: $m$ along $a$ and $n$ along $b$",
        ],
        [
          1,
          "$f_{mn} = \\dfrac v2\\sqrt{\\dfrac{m^2}{a^2} + \\dfrac{n^2}{b^2}}$",
        ],
        [
          1,
          "The higher frequencies are not whole multiples of the lowest, unlike in a string or a pipe. So the ear finds no single note",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
