import { arrow, circle, graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PI, sticks, tidy, type Frame } from "./parts-fourier";

const time: Frame = { at: [40, 70, 590, 270], x: [-0.6, 9.4], y: [-1.6, 1.9] };
const voltage = (t: number) => Math.sin(0.9 * t) + 0.5 * Math.sin(2.1 * t);
const list: Frame = { at: [60, 60, 540, 230], x: [-3, 3], y: [0, 6] };
const onList = placeIn(list);
const values: [number, number][] = [
  [-2, 2],
  [-1, 5],
  [0, 3],
  [1, 1],
];

// The plane of z, with 40 units for a step of one.
const [cx, cy] = [340, 215];
const cross = (x: number, part: string) =>
  path(`M${x - 8} ${cy - 8}l16 16m0 -16l-16 16`, { part, tone: "action" });
/** Lines from the small circle to the large one, but none behind the numbers. */
const ring = Array.from({ length: 60 }, (_, i) => i * 6)
  .filter((angle) => angle <= 0 || angle > 30)
  .map((angle) => {
    const [c, s] = [Math.cos((angle * PI) / 180), Math.sin((angle * PI) / 180)];
    return `M${cx + 80 * c} ${cy + 80 * s}L${cx + 160 * c} ${cy + 160 * s}`;
  })
  .join("");

const lesson: Lesson = {
  id: "z-transform",
  course: "Math 2127",
  title: "The Z-transform",
  topics: ["Brief Introduction of Z-Transform and Wavelet Transform"],
  asked:
    "In six of the nine finals in our bank, for 2 to 6 marks: the definition, the region of convergence, the transform of a power, a sine or a cosine, and once the proof of the convolution property.",
  recap: "write",
  stages: {
    samples: {
      label:
        "A voltage that goes up and down all the time. At the times zero, one, two and so on, a stick with a dot shows its value.",
      draw: [
        graph({
          ...time,
          xName: "k",
          curves: [{ f: voltage, from: 0, to: 9, part: "wave" }],
        }),
        sticks(
          time,
          Array.from({ length: 10 }, (_, k) => [k, voltage(k)]),
          { part: "points", tone: "action" },
        ),
        text(330, 40, "signal", { part: "wave" }),
        text(330, 385, "samples", { part: "points", tone: "action" }),
      ],
    },
    list: {
      label:
        "Four samples. At k equals minus two the value is two, then five, then three at zero, then one. An arrow points at zero.",
      draw: [
        graph({
          ...list,
          xName: "k",
          xMarks: [
            [-2, "−2"],
            [-1, "−1"],
            [0, "0"],
            [1, "1"],
          ],
        }),
        sticks(list, values, { part: "points", tone: "action" }),
        values.map(([k, value]) =>
          text(
            onList(k, 0)[0] - (k ? 0 : 26),
            onList(0, value)[1] - 28,
            String(value),
            { part: "points", tone: "action" },
          ),
        ),
        arrow(onList(0, 0)[0], 392, onList(0, 0)[0], 342, { part: "zero" }),
        text(onList(0, 0)[0] + 24, 372, "here k = 0", {
          part: "zero",
          at: "start",
        }),
      ],
    },
    power: {
      steps: [
        "$f(k) = a^k$ for $k \\ge 0$, and 0 before",
        "${F = 1 + \\dfrac az + \\dfrac{a^2}{z^2} + \\dots}$",
        "Geometric: ${F = \\dfrac{1}{1 - a/z} = \\dfrac{z}{z - a}}$",
        "Only if ${\\left|\\dfrac az\\right| < 1}$, so ${|z| > |a|}$",
      ],
    },
    sides: {
      steps: [
        "$k \\ge 0$: ${\\dfrac{z}{z - 2}}$ for $|z| > 2$",
        "$k < 0$: ${\\dfrac z4 + \\dfrac{z^2}{4^2} + \\dfrac{z^3}{4^3} + \\dots}$",
        "${= \\dfrac{z/4}{1 - z/4} = \\dfrac{z}{4 - z}}$ for $|z| < 4$",
        "${\\dfrac{z}{z - 2} + \\dfrac{z}{4 - z} = \\dfrac{2z}{(z - 2)(4 - z)}}$",
      ],
    },
    plane: {
      label:
        "The plane of z with two circles around zero, with the radius two and four. The right part of the sequence works outside of the small circle, the left part inside the large one. Both work only in the ring between them.",
      draw: [
        arrow(120, cy, 570, cy),
        arrow(cx, 400, cx, 25),
        circle(cx, cy, 80, [], { part: "right" }),
        circle(cx, cy, 160, [], { part: "left" }),
        path(ring, { part: "ring", only: true, tone: "action" }),
        cross(cx + 80, "right"),
        cross(cx + 160, "left"),
        text(cx + 102, cy + 26, "2", { part: "right" }),
        text(cx + 182, cy + 26, "4", { part: "left" }),
        text(20, 60, "k ≥ 0:", { part: "right", at: "start" }),
        text(20, 98, "|z| > 2", { part: "right", at: "start" }),
        text(560, 60, "k < 0:", { part: "left", at: "start" }),
        text(560, 98, "|z| < 4", { part: "left", at: "start" }),
        text(560, 365, "both", { part: "ring", tone: "action", at: "start" }),
        path("M548 362L468 325", { part: "ring", tone: "action", only: true }),
      ],
    },
    cosine: {
      steps: [
        "${\\cos\\alpha k = \\dfrac12\\left(e^{i\\alpha k} + e^{-i\\alpha k}\\right)}$",
        "${F = \\dfrac12\\left(\\dfrac{z}{z - e^{i\\alpha}} + \\dfrac{z}{z - e^{-i\\alpha}}\\right)}$",
        "In the sum use ${e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha}$",
        "${F = \\dfrac{z(z - \\cos\\alpha)}{z^2 - 2z\\cos\\alpha + 1}}$, ${|z| > 1}$",
      ],
    },
    factor: {
      steps: [
        "${\\displaystyle\\sum_k c^k f(k)\\,z^{-k} = \\sum_k f(k)\\left(\\dfrac zc\\right)^{-k}}$",
        "So every $z$ in $F$ becomes ${\\dfrac zc}$",
        "${c^k\\sin\\alpha k \\to \\dfrac{cz\\sin\\alpha}{z^2 - 2cz\\cos\\alpha + c^2}}$",
        "And $|z| > 1$ becomes ${|z| > |c|}$",
      ],
    },
    mix: {
      steps: [
        "${H = \\displaystyle\\sum_k\\sum_m f(m)\\,g(k - m)\\,z^{-k}}$",
        "Sum over $k$ first, with ${n = k - m}$",
        "Then ${z^{-k} = z^{-m}\\,z^{-n}}$",
        "${H = \\displaystyle\\sum_m f(m)z^{-m}\\cdot\\sum_n g(n)z^{-n}}$",
        "$= F(z)\\,G(z)$, where both have a sum",
      ],
    },
    write: {
      steps: [
        "Define: ${F(z) = \\displaystyle\\sum_{k=-\\infty}^{\\infty} f(k)\\,z^{-k}}$",
        "Split the sum at $k = 0$, and put in $f(k)$",
        "Name the ratio, and sum the geometric series",
        "Write the region of convergence next to it",
      ],
    },
    pairs: {
      head: ["$f(k)$", "$F(z)$", "Region"],
      rows: [
        ["$a^k$, $k \\ge 0$", "$\\dfrac{z}{z - a}$", "${|z| > |a|}$"],
        ["$a^k$, $k < 0$", "$\\dfrac{z}{a - z}$", "${|z| < |a|}$"],
        [
          "$\\cos\\alpha k$, ${k \\ge 0}$",
          "${\\tfrac{z(z - \\cos\\alpha)}{z^2 - 2z\\cos\\alpha + 1}}$",
          "$|z| > 1$",
        ],
        [
          "$\\sin\\alpha k$, ${k \\ge 0}$",
          "${\\tfrac{z\\sin\\alpha}{z^2 - 2z\\cos\\alpha + 1}}$",
          "$|z| > 1$",
        ],
      ],
    },
  },
  scenes: [
    {
      id: "signal",
      title: "A signal as a list",
      lines: [
        {
          say: "A signal is a value that changes and tells you something, like the voltage of a microphone.",
          text: "A **signal** is a value that changes and tells you something, like the voltage of a microphone.",
          cue: "samples:wave",
        },
        {
          say: "A computer measures it only now and then. What it keeps is a list of numbers, a sequence.",
          text: "A computer measures it only now and then. What it keeps is a list of numbers, a **sequence**.",
          cue: "samples:wave,points",
        },
        {
          say: "You write a sequence in braces. An arrow marks the number at k equals zero.",
          text: "You write a sequence in braces. An arrow marks the number at $k = 0$.",
          cue: "list:points,zero",
          formula:
            "\\{f(k)\\} = \\{2,\\; 5,\\; \\underset{\\uparrow}{3},\\; 1\\}",
        },
        {
          say: "The Z transform gives each number its own power of z, and adds them up.",
          text: "The **Z-transform** gives each number its own power of $z$, and adds them up.",
          cue: "list:points",
          formula: "F(z) = \\sum_{k=-\\infty}^{\\infty} f(k)\\,z^{-k}",
        },
        {
          say: "Here it is for this list. Numbers after zero get z below the line.",
          text: "Here it is for this list. Numbers after $k = 0$ get $z$ below the line.",
          cue: "list:points,zero",
          formula: "F(z) = 2z^2 + 5z + 3 + \\dfrac1z",
        },
      ],
      stop: {
        question:
          "What is the Z-transform of $\\{4,\\; \\underset{\\uparrow}{0},\\; 7\\}$?",
        say: "The list is four, zero, seven, and the arrow is under the zero. What is its Z transform?",
        choices: [
          "$4 + \\dfrac7z$",
          "$4z + \\dfrac7z$",
          "$\\dfrac4z + 7z$",
          "$4 + \\dfrac{7}{z^2}$",
        ],
        answer: 1,
        because:
          "4 stands at $k = -1$, so it gets $z^{-(-1)} = z$. 7 stands at $k = 1$, so it gets $z^{-1}$.",
      },
    },
    {
      id: "power",
      title: "Powers",
      lines: [
        {
          say: "Now a list without an end: the powers of a, from zero on.",
          text: "Now a list without an end: the powers of $a$, from $k = 0$ on.",
          cue: "power:2",
          formula: "",
        },
        {
          say: "Each term is a over z times the one before. That is a geometric series, and you know its sum.",
          text: "Each term is $a/z$ times the one before. That is a geometric series, and you know its sum.",
          cue: "power:3",
        },
        {
          say: "But it has a sum only if the ratio is below one. The z that work are called the region of convergence.",
          text: "But it has a sum only if the ratio is below 1. The $z$ that work are called the **region of convergence**.",
          cue: "power:4",
        },
      ],
    },
    {
      id: "ring",
      title: "Two sides, one ring",
      lines: [
        {
          say: "This one has values on both sides. So split the sum at zero. The right side is the rule that you know.",
          text: "This one has values on both sides. So split the sum at $k = 0$. The right side is the rule that you know.",
          cue: "sides:1",
          formula:
            "f(k) = \\begin{cases} 4^k, & k < 0 \\\\ 2^k, & k \\ge 0 \\end{cases}",
        },
        {
          say: "On the left side, k is negative, so z stands above the line. It is geometric again, and starts with z over four.",
          text: "On the left side, $k$ is negative, so $z$ stands above the line. It is geometric again, and starts with $z/4$.",
          cue: "sides:3",
        },
        {
          say: "One part works outside of the small circle. The other one works inside of the large circle.",
          cue: "plane:right,left",
          formula: "",
        },
        {
          say: "Together they work only in the ring. Write it down, because it belongs to the answer.",
          cue: "plane:right,left,ring",
          formula:
            "\\begin{gathered} F = \\tfrac{2z}{(z - 2)(4 - z)} \\\\ 2 < |z| < 4 \\end{gathered}",
        },
      ],
      stop: {
        question:
          "$f(k) = 3^k$ for $k < 0$, and $f(k) = 6^k$ for $k \\ge 0$. Where does its Z-transform exist?",
        say: "Here the left side has powers of three, and the right side has powers of six. Where does the Z transform exist?",
        choices: ["$3 < |z| < 6$", "$|z| > 6$", "$|z| < 3$", "Nowhere"],
        answer: 3,
        because:
          "The right side needs $|z| > 6$, and the left side needs $|z| < 3$. No $z$ can do both.",
      },
    },
    {
      id: "waves",
      title: "Cosine and sine",
      lines: [
        {
          say: "A cosine needs no new sum. It is two powers, with a equal to e to the plus or minus i alpha.",
          text: "A cosine needs no new sum. It is two powers, with ${a = e^{i\\alpha}}$ and ${a = e^{-i\\alpha}}$.",
          cue: "cosine:2",
        },
        {
          say: "Bring both over one line. The powers of e join to cosines, and the i is gone.",
          text: "Bring both over one line. The powers of $e$ join to cosines, and the $i$ is gone.",
          cue: "cosine:4",
        },
        {
          say: "The sine goes the same way. Only the top is different.",
          cue: "cosine:4",
          formula:
            "\\sin\\alpha k \\;\\to\\; \\dfrac{z\\sin\\alpha}{z^2 - 2z\\cos\\alpha + 1}",
        },
        {
          say: "And with a factor c to the k? Put z over c where z was, and you are done.",
          text: "And with a factor $c^k$? Put $z/c$ where $z$ was, and you are done.",
          cue: "factor:4",
          formula: "c^k f(k) \\;\\to\\; F\\left(\\dfrac zc\\right)",
        },
      ],
    },
    {
      id: "mix",
      title: "Convolution",
      lines: [
        {
          say: "A digital filter mixes the last samples of a signal like this. It is the convolution of two sequences.",
          text: "A digital filter mixes the last samples of a signal like this. It is the **convolution** of two sequences.",
          cue: "mix:1",
          formula: "h(k) = \\sum_{m} f(m)\\,g(k - m)",
        },
        {
          say: "For the proof, put it into the definition. Give k minus m a new name, and the power of z splits.",
          text: "For the proof, put it into the definition. Give $k - m$ a new name, and the power of $z$ splits.",
          cue: "mix:3",
        },
        {
          say: "Then each sum stands alone. So the convolution becomes a product.",
          cue: "mix:5",
          formula: "f * g \\;\\to\\; F(z)\\,G(z)",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the definition first. The sum runs over all k.",
          text: "Write the definition first. The sum runs over all $k$.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Split it, and show the ratio of each geometric series.",
          cue: "write:3",
        },
        {
          say: "Then never forget the region of convergence.",
          cue: "write:4",
        },
        {
          say: "With these pairs you can answer most questions.",
          cue: "pairs",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [p, q, r, s] = rand.of([
      [1, 3, 5, 4],
      [3, 0, 2, 6],
      [2, 4, 1, 8],
    ]);
    const at = 4 * p + 2 * q + r + s / 2;
    const a = rand.of([3, 5, 7]);
    const [base, z] = rand.of([
      [3, 5],
      [2, 6],
      [4, 5],
    ]);
    const [c, v] = rand.of([
      [2, 4],
      [2, 6],
      [4, 8],
    ]);
    const [f0, f1, g0, g1] = rand.of([
      [2, 3, 5, 1],
      [4, 1, 2, 3],
      [1, 6, 2, 5],
    ]);
    return [
      number(
        `$\\{f(k)\\} = \\{${p},\\; ${q},\\; \\underset{\\uparrow}{${r}},\\; ${s}\\}$. How big is $F(z)$ at $z = 2$?`,
        at,
        "",
        `$F = ${p === 1 ? "" : p}z^2 ${q ? `+ ${q}z ` : ""}+ ${r} + \\dfrac{${s}}{z}$, and at $z = 2$ this is ${tidy(at)}.`,
      ),
      choice(
        rand,
        `Which one is the Z-transform of $${a}^k$ for $k \\ge 0$?`,
        [
          `$\\dfrac{z}{z - ${a}}$ for $|z| > ${a}$`,
          `$\\dfrac{z}{z - ${a}}$ for $|z| < ${a}$`,
          `$\\dfrac{z}{${a} - z}$ for $|z| > ${a}$`,
          `$\\dfrac{${a}}{z - ${a}}$ for $|z| > ${a}$`,
        ],
        `The ratio is $${a}/z$, and it has to be below 1. The first term is 1, so the sum is $\\dfrac{1}{1 - ${a}/z}$.`,
      ),
      number(
        `How big is the sum $\\displaystyle\\sum_{k=0}^{\\infty}\\left(\\dfrac{${base}}{${z}}\\right)^k$? It is the Z-transform of $${base}^k$ at $z = ${z}$.`,
        z / (z - base),
        "",
        `$\\dfrac{z}{z - ${base}} = \\dfrac{${z}}{${z - base}} = ${tidy(z / (z - base))}$. It exists, as $${z} > ${base}$.`,
      ),
      sort(
        rand,
        "Where does the Z-transform exist?",
        {
          "Outside of a circle": [
            "$3^k$ for $k \\ge 0$",
            "$\\sin 2k$ for $k \\ge 0$",
          ],
          "Inside of a circle": [
            "$3^k$ for $k < 0$",
            "$\\left(\\frac12\\right)^k$ for $k < 0$",
          ],
          "For every $z \\ne 0$": [
            "$\\{1,\\; \\underset{\\uparrow}{4},\\; 2\\}$",
          ],
        },
        "A sequence that runs to the right needs a large $z$, and one that runs to the left a small $z$. A list that ends always has a sum.",
      ),
      number(
        `The rule for $c^k\\sin\\alpha k$ is $\\dfrac{cz\\sin\\alpha}{z^2 - 2cz\\cos\\alpha + c^2}$. How big is it for $${c}^k\\sin\\dfrac{\\pi k}{2}$ at $z = ${v}$?`,
        (c * v) / (v * v + c * c),
        "",
        `$\\sin\\dfrac\\pi2 = 1$ and $\\cos\\dfrac\\pi2 = 0$. So it is $\\dfrac{${c}z}{z^2 + ${c * c}} = \\dfrac{${c * v}}{${v * v + c * c}} = ${tidy((c * v) / (v * v + c * c))}$.`,
      ),
      number(
        `$f = \\{\\underset{\\uparrow}{${f0}},\\; ${f1}\\}$ and $g = \\{\\underset{\\uparrow}{${g0}},\\; ${g1}\\}$. How big is $h(1)$ in $h = f * g$?`,
        f0 * g1 + f1 * g0,
        "",
        `$h(1) = f(0)g(1) + f(1)g(0) = ${f0 * g1} + ${f1 * g0} = ${f0 * g1 + f1 * g0}$. It is also the factor of $z^{-1}$ in $F(z)G(z)$.`,
      ),
      order(
        rand,
        "Prove the convolution property. What comes first?",
        [
          "Write $h(k)$ as a sum over $m$",
          "Put it into $\\sum h(k)\\,z^{-k}$",
          "Swap the two sums",
          "Put $n = k - m$, so $z^{-k} = z^{-m}z^{-n}$",
          "Read off $F(z)$ and $G(z)$",
        ],
        "After the split, one sum holds only $m$ and the other one only $n$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b] = rand.of([
        [2, 6],
        [4, 7],
        [3, 8],
      ]);
      return {
        ask: `What is the Z-transform of a sequence, and what is its region of convergence? Find both for $f(k) = ${b}^k$ for $k < 0$, and $f(k) = ${a}^k$ for $k \\ge 0$.`,
        guide: [
          [
            1,
            "$F(z) = \\displaystyle\\sum_{k=-\\infty}^{\\infty} f(k)\\,z^{-k}$. The region of convergence holds all $z$ for which this sum exists",
          ],
          [
            1,
            `$k \\ge 0$: ratio $\\dfrac{${a}}{z}$, so $\\dfrac{1}{1 - ${a}/z} = \\dfrac{z}{z - ${a}}$ for $|z| > ${a}$`,
          ],
          [
            1,
            `$k < 0$: $\\dfrac{z}{${b}} + \\dfrac{z^2}{${b}^2} + \\dots = \\dfrac{z}{${b} - z}$ for $|z| < ${b}$`,
          ],
          [
            1,
            `Sum: $F(z) = \\dfrac{z}{z - ${a}} + \\dfrac{z}{${b} - z} = \\dfrac{${b - a}z}{(z - ${a})(${b} - z)}$`,
          ],
          [1, `Region: the ring $${a} < |z| < ${b}$`],
        ],
      };
    },
    (rand) => {
      const c = rand.of([3, 5]);
      return {
        ask: `Derive the Z-transform of $${c}^k\\cos\\alpha k$ for $k \\ge 0$, starting with the definition. For which $z$ does it exist?`,
        guide: [
          [
            1,
            `$F(z) = \\displaystyle\\sum_{k=0}^{\\infty} ${c}^k\\cos\\alpha k\\;z^{-k}$`,
          ],
          [
            1,
            "$\\cos\\alpha k = \\dfrac12\\left(e^{i\\alpha k} + e^{-i\\alpha k}\\right)$",
          ],
          [
            1,
            `Two geometric series: $F = \\dfrac12\\left(\\dfrac{z}{z - ${c}e^{i\\alpha}} + \\dfrac{z}{z - ${c}e^{-i\\alpha}}\\right)$`,
          ],
          [
            2,
            `One denominator, with $e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha$: $F = \\dfrac{z(z - ${c}\\cos\\alpha)}{z^2 - ${2 * c}z\\cos\\alpha + ${c * c}}$`,
          ],
          [
            1,
            `Both ratios have the size $\\dfrac{${c}}{|z|}$, so it exists for $|z| > ${c}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "28a04288-c673-45a6-8db7-3f767f533b77",
      "3ab988b4-5ce2-406c-b103-10254731b72f",
      "831deb8b-6c5a-4103-b29f-8f562092b1f1",
      "9679b590-e40d-4c3e-af2f-82d61b852c35",
      "d2550339-df01-441f-b43f-e8b13a6d52b5",
      "ec7bb5ae-eb4c-4052-b864-31c777519750",
    ],
  },
};
export default lesson;
