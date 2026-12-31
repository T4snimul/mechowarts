import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-chem-a";
import { around } from "./parts-chem1127-b";

/** Carbon: two electrons in the first shell and four in the second. */
const atom: Draw = [
  circle(340, 200, 42, ["6p", "6n"], { part: "nucleus" }),
  circle(340, 200, 95, [], { part: "shells" }),
  circle(340, 200, 160, [], { part: "shells" }),
  [90, 270].map((angle) =>
    dot(...around(340, 200, 95, angle), { part: "electron", tone: "action" }),
  ),
  [45, 135, 225, 315].map((angle) =>
    dot(...around(340, 200, 160, angle), { part: "electron", tone: "action" }),
  ),
  text(340, 395, "carbon", { part: "nucleus shells electron" }),
];

/** Distances of a 1s electron, at twelve equal steps of probability. */
const far = [0.9, 1.3, 1.6, 1.9, 2.2, 2.5, 2.8, 3.2, 3.6, 4.2, 5, 6.3];
const cloud: Draw = [
  circle(170, 180, 110, [], { part: "orbit" }),
  dot(170, 180, { part: "orbit" }),
  dot(...around(170, 180, 110, 40), { part: "orbit", tone: "action" }),
  text(170, 340, "orbit", { part: "orbit" }),
  text(170, 385, "a path", { part: "orbit" }),
  dot(500, 180, { part: "orbital" }),
  Array.from({ length: 96 }, (_, i) => {
    // A ball of dots, seen from the side.
    const part = (step: number) => (i * step) % 1;
    const height = 1 - 2 * part(0.5698403);
    const step = Math.floor(12 * part(0.8191725));
    const r = 23 * far[step] * Math.sqrt(1 - height ** 2);
    const [x, y] = around(500, 180, r, 360 * part(0.7548777));
    return path(`M${x - 2.5} ${y}a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0z`, {
      part: "orbital",
      tone: "action",
      fill: true,
    });
  }),
  text(500, 340, "orbital", { part: "orbital" }),
  text(500, 385, "a region", { part: "orbital" }),
];

/** The second orbit is four times as wide as the first. */
const hydrogen: Draw = [
  circle(320, 205, 22, "+", { part: "nucleus" }),
  circle(320, 205, 46, [], { part: "orbits" }),
  circle(320, 205, 184, [], { part: "orbits" }),
  text(320, 275, "n = 1", { part: "orbits" }),
  text(484, 48, "n = 2", { part: "orbits", at: "start" }),
  line(...around(320, 205, 24, 215), ...around(320, 205, 184, 215), {
    part: "radius",
    dashed: true,
  }),
  text(232, 230, "r", { part: "radius" }),
  dot(504, 205, { part: "electron", tone: "action" }),
  arrow(494, 205, 412, 205, { part: "pull", tone: "action" }),
  text(440, 175, "pull", { part: "pull", tone: "action" }),
  arrow(504, 195, 504, 112, { part: "speed", tone: "action" }),
  text(524, 120, "v", { part: "speed", tone: "action", at: "start" }),
];

/** Drawn to scale: 25 units for each electron volt. */
const high = (energy: number) => 40 - energy * 25;
const levels: Draw = [
  arrow(70, 392, 70, 20),
  [
    ["n1", -13.6, 380, "n = 1", "−13.6 eV"],
    ["n2", -3.4, 126, "n = 2", "−3.4 eV"],
    ["n3", -1.51, 82, "n = 3", "−1.5 eV"],
    ["n4", -0.85, 0, "", ""],
    ["ninf", 0, 36, "n = ∞", "0 eV"],
  ].map(([part, energy, y, name, value]) => [
    line(190, high(Number(energy)), 500, high(Number(energy)), {
      part: String(part),
    }),
    name
      ? [
          text(174, Number(y), String(name), { part: String(part), at: "end" }),
          text(516, Number(y), String(value), {
            part: String(part),
            at: "start",
          }),
        ]
      : [],
  ]),
  arrow(345, 131, 345, 374, { part: "jump", tone: "action" }),
  text(365, 250, "hν", { part: "jump", tone: "action", at: "start" }),
];

/** One lobe of an orbital, from the nucleus to its tip. */
const lobe = (
  x: number,
  y: number,
  long: number,
  angle: number,
  part: string,
) => {
  const [ax, ay] = around(x, y, long * 1.5, angle + 27);
  const [bx, by] = around(x, y, long * 1.5, angle - 27);
  return path(`M${x} ${y}C${ax} ${ay} ${bx} ${by} ${x} ${y}z`, { part });
};
const orbitals: Draw = [
  circle(80, 170, 50, [], { part: "s" }),
  dot(80, 170, { part: "s" }),
  text(80, 310, "s", { part: "s" }),
  (
    [
      [235, 0, "p_x"],
      [405, 45, "p_y"],
      [575, 90, "p_z"],
    ] as const
  ).map(([x, angle, name]) => [
    [0, 45, 90].map((one) =>
      line(...around(x, 170, 74, one), ...around(x, 170, 74, one + 180), {
        part: "p",
        tone: "soft",
      }),
    ),
    lobe(x, 170, 64, angle, "p"),
    lobe(x, 170, 64, angle + 180, "p"),
    text(x, 310, name, { part: "p" }),
  ]),
];

/** All five d orbitals, each in the plane of its two axes. */
const dShapes: Draw = (
  [
    [120, 104, "d_{xy}", "x", "y", 45],
    [340, 104, "d_{yz}", "y", "z", 45],
    [560, 104, "d_{zx}", "x", "z", 45],
    [230, 300, "d_{x²−y²}", "x", "y", 0],
    [450, 300, "d_{z²}", "x", "z", 90],
  ] as const
).map(([x, y, name, right, up, turn], i) => [
  line(x - 74, y, x + 74, y, { tone: "soft" }),
  line(x, y - 74, x, y + 66, { tone: "soft" }),
  text(x + 90, y, right, { small: true }),
  text(x + 18, y - 78, up, { small: true }),
  (i === 4 ? [90, 270] : [0, 90, 180, 270].map((one) => one + turn)).map(
    (angle) => lobe(x, y, 62, angle, "d"),
  ),
  i === 4
    ? path(`M${x - 34} ${y}a34 11 0 1 0 68 0a34 11 0 1 0 -68 0z`, {
        part: "d",
        tone: "action",
      })
    : [],
  text(x, y + 86, name, { part: "d" }),
]);

/** One line of a spectrum, and the same line in a field. */
const split: Draw = [
  box(50, 80, 240, 200, [], { part: "without" }),
  line(170, 80, 170, 280, { part: "without", tone: "action" }),
  text(170, 325, "no field", { part: "without" }),
  arrow(306, 180, 374, 180),
  box(390, 80, 240, 200, [], { part: "within" }),
  [460, 510, 560].map((x) =>
    line(x, 80, x, 280, { part: "within", tone: "action" }),
  ),
  text(510, 325, "in a field", { part: "within" }),
];

const lesson: Lesson = {
  id: "atomic-structure",
  course: "Chem 1127",
  title: "Atomic structure: Bohr atom, quantum numbers and orbitals",
  topics: ["Atomic structure"],
  asked:
    "In all five finals of the bank, with fourteen questions for 1 to 6 marks. Bohr's hydrogen atom came in every one of them. Quantum numbers and Pauli's principle came twice or more.",
  recap: "write",
  stages: {
    atom: {
      label:
        "A carbon atom. Its nucleus holds six protons and six neutrons. Two electrons are in the first shell and four in the second.",
      draw: atom,
    },
    cloud: {
      label:
        "Left: an orbit, a circle with the electron on it. Right: an orbital, a round cloud of dots that is dense near the nucleus and thin farther out.",
      draw: cloud,
    },
    hydrogen: {
      label:
        "Bohr's hydrogen atom. The second orbit is four times as wide as the first. An electron on it moves along the circle with speed v, and the nucleus pulls it inwards.",
      draw: hydrogen,
    },
    levels: {
      label:
        "Energy levels of the hydrogen atom, to scale. The first level lies at minus 13.6 electron volts, far below the second at minus 3.4. The higher ones crowd together below zero. An arrow shows a jump from the second to the first.",
      draw: levels,
    },
    orbitals: {
      label:
        "The s orbital is a ball. The three p orbitals are dumbbells along the x, y and z axes.",
      draw: orbitals,
    },
    dShapes: {
      label:
        "The five d orbitals. Three have four lobes between two axes. The fourth has its four lobes on the x and y axes. The fifth is a dumbbell along z with a ring around it.",
      draw: dShapes,
    },
    split: {
      label:
        "One line of a spectrum without a field, and three lines in its place in a magnetic field.",
      draw: split,
    },
    quantum: {
      head: ["Number", "What it fixes", "Allowed values"],
      rows: [
        ["$n$", "shell: size and energy", "$1, 2, 3, \\ldots$"],
        ["$l$", "subshell shape: s, p, d, f", "$0$ to $n-1$"],
        ["$m_l$", "orientation in space", "$-l$ to $+l$"],
        ["$m_s$", "spin direction", "$+\\frac{1}{2}, -\\frac{1}{2}$"],
      ],
    },
    order: {
      points: [
        "Aufbau rule: fill the lowest energy subshell first",
        "Pauli rule: at most two electrons in an orbital, opposite spins",
        "Hund rule: spread out in a subshell before pairing",
        "Half filled and full subshells are extra stable",
      ],
    },
    write: {
      steps: [
        "Postulates: orbits without radiation, $mvr = nh/2\\pi$, light only in a jump",
        "Force balance gives $r_n$, which grows with $n^2$",
        "Energy $E_n = -13.6/n^2$ eV for hydrogen",
        "Four quantum numbers, with Pauli and Hund",
        "Explain the chromium exception by a half filled $3d$",
      ],
    },
  },
  scenes: [
    {
      id: "inside",
      title: "Inside the atom",
      lines: [
        {
          say: "An atom has a tiny nucleus of protons and neutrons. Almost all its mass is there, with electrons around it.",
          cue: "atom:nucleus",
        },
        {
          say: "An electron is not on a fixed track. We describe it by a wave, and by the region where it is likely to be found: an orbital.",
          cue: "cloud:orbital",
          formula: "\\lambda = \\dfrac{h}{mv}",
        },
        {
          say: "An orbit is a fixed path, as in Bohr's model. An orbital is only a region of probability.",
          cue: "cloud:orbit,orbital",
          formula: "",
        },
        {
          say: "Bohr allowed only circular orbits whose angular momentum is a whole number of h over two pi.",
          cue: "hydrogen:orbits,electron",
          formula: "mvr = \\dfrac{nh}{2\\pi}",
        },
        {
          say: "In such an orbit the electron gives off no light. It does that only when it jumps to a lower orbit.",
          cue: "levels:n1,n2,jump",
          formula: "h\\nu = E_{n_2} - E_{n_1}",
        },
      ],
      stop: {
        question: "Which of these describes an orbital?",
        choices: [
          "A fixed circular path around the nucleus",
          "A shell that holds the protons",
          "A region where an electron is likely to be found",
          "The energy that an electron loses in a jump",
        ],
        answer: 2,
        because:
          "An orbit is the old fixed path. An orbital is a wave function with a shape, such as a sphere or a dumbbell.",
      },
    },
    {
      id: "bohr",
      title: "The hydrogen atom",
      lines: [
        {
          say: "The electric attraction of the nucleus supplies the centripetal force for the electron.",
          cue: "hydrogen:nucleus,electron,pull,speed",
          formula:
            "\\dfrac{mv^2}{r} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{r^2}",
        },
        {
          say: "Put Bohr's rule into that balance. The radius of the nth orbit comes out with n squared on top.",
          text: "Put Bohr's rule into that balance. The radius of the $n$th orbit comes out with $n^2$ on top.",
          cue: "hydrogen:orbits,radius",
          formula:
            "r_n = \\dfrac{\\varepsilon_0 n^2 h^2}{\\pi m e^2} = 52.9\\,n^2\\ \\text{pm}",
        },
        {
          say: "The energy is negative because the electron is bound. The ground state is minus thirteen point six electron volts.",
          cue: "levels:n1",
          formula:
            "E_n = -\\dfrac{me^4}{8\\varepsilon_0^2 n^2 h^2} = -\\dfrac{13.6}{n^2}\\ \\text{eV}",
        },
        {
          say: "The first jump is the big one. Higher levels crowd together, and zero means a free electron.",
          cue: "levels:n2,n3,n4,ninf",
          formula:
            "\\Delta E = 13.6\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\text{ eV}",
        },
        {
          say: "A jump down gives one photon, so one line in the spectrum. Jumps ending at one form the Lyman series, at two Balmer.",
          cue: "levels:n1,n2,jump",
          formula: "h\\nu = E_{n_2} - E_{n_1}",
        },
      ],
      stop: {
        question:
          "A hydrogen electron drops from $n = 2$ to $n = 1$. How much energy leaves as light?",
        say: "A hydrogen electron drops from the second orbit to the first. How much energy leaves as light?",
        choices: ["13.6 eV", "10.2 eV", "3.4 eV", "1.9 eV"],
        answer: 1,
        because:
          "$13.6(1 - 1/4) = 10.2$ eV, which is $1.63 \\times 10^{-11}$ erg. The second level itself lies at $-3.4$ eV.",
      },
    },
    {
      id: "quantum",
      title: "Four quantum numbers",
      lines: [
        {
          say: "Four numbers describe an electron. The first is n, the shell. It fixes size and main energy.",
          cue: "quantum:1",
          formula: "",
        },
        {
          say: "The second is l, the subshell. It gives shape: s is zero, p one, d two, f three.",
          cue: "quantum:2",
          formula: "l = 0, 1, 2, 3",
        },
        {
          say: "The third numbers the orientation. It runs from minus l to plus l, so a p subshell has three orbitals.",
          cue: "quantum:3",
          formula: "-l \\le m_l \\le +l",
        },
        {
          say: "The fourth number is spin. It is plus a half or minus a half, two values for every orbital.",
          cue: "quantum:4",
          formula: "m_s = \\pm \\tfrac{1}{2}",
        },
        {
          say: "Pauli's principle says no two electrons share all four numbers. So each orbital holds two, with opposite spins.",
          cue: "quantum:4",
          formula: "\\text{one orbital: } \\uparrow\\downarrow",
        },
      ],
    },
    {
      id: "shapes",
      title: "Shapes and filling",
      lines: [
        {
          say: "The s orbital is a sphere. A p subshell has three dumbbells, one along each axis.",
          text: "The $s$ orbital is a sphere. A $p$ subshell has three dumbbells, one along each axis.",
          cue: "orbitals:s,p",
          formula: "",
        },
        {
          say: "A d subshell has five orbitals. Four have four lobes each. The fifth is a dumbbell with a ring.",
          text: "A $d$ subshell has five orbitals. Four have four lobes each. The fifth is a dumbbell with a ring.",
          cue: "dShapes",
        },
        {
          say: "Electrons fill the lowest energy first: one s, two s, two p, three s, three p, four s, then three d.",
          cue: "order:1",
          formula: "1s\\ 2s\\ 2p\\ 3s\\ 3p\\ 4s\\ 3d",
        },
        {
          say: "Hund's rule spreads electrons among the orbitals of one subshell before they pair, all with parallel spins.",
          cue: "order:3",
          formula: "",
        },
        {
          say: "A half filled or full subshell is extra stable. That is why chromium is three d five, four s one.",
          cue: "order:4",
          formula: "\\text{Cr: } [\\text{Ar}]3d^5 4s^1",
        },
        {
          say: "A magnetic field splits spectral lines: the Zeeman effect. An electric field does the same: the Stark effect.",
          cue: "split:without,within",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the derivation, write both postulates first, then balance electric force against circular motion.",
          cue: "write:1",
        },
        {
          say: "Solve for the radius and show the n squared factor. In SI use epsilon zero; in CGS the constant differs.",
          cue: "write:2",
          formula: "r_n = \\dfrac{n^2 h^2}{4\\pi^2 m e^2}\\ \\text{(CGS)}",
        },
        {
          say: "Add kinetic and potential energy and substitute the radius. State the answer in electron volts.",
          cue: "write:3",
          formula:
            "E = \\tfrac{1}{2}mv^2 - \\dfrac{e^2}{4\\pi\\varepsilon_0 r} = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}",
        },
        {
          say: "For quantum numbers, list what each fixes, its allowed values, and one example.",
          cue: "write:4",
          formula: "",
        },
        {
          say: "For chromium, mention the half filled three d subshell and its extra stability.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const jump = rand.of([
      [1, 2],
      [1, 3],
      [2, 3],
      [1, 4],
      [2, 4],
    ] as const);
    const [low, high] = jump;
    const energy = 13.6 * (1 / low ** 2 - 1 / high ** 2);
    const subs = rand.of([
      ["s", 0],
      ["p", 1],
      ["d", 2],
      ["f", 3],
    ] as const);
    const [name, shape] = subs;
    const shell = rand.of([2, 3, 4]);
    const orbit = rand.of([2, 3, 4]);
    return [
      number(
        `A hydrogen electron jumps from the $n = ${low}$ orbit to $n = ${high}$. How much energy does it absorb, in eV?`,
        tidy(energy, 2),
        "eV",
        `$\\Delta E = 13.6(1/${low}^2 - 1/${high}^2) = 13.6 \\times ${tidy(1 / low ** 2 - 1 / high ** 2, 4)} = ${tidy(energy, 2)}$ eV.`,
        2,
      ),
      number(
        `How many orbitals are there in ${"sf".includes(name) ? "an" : "a"} ${name} subshell, where $l = ${shape}$?`,
        2 * shape + 1,
        "orbitals",
        `A subshell has $2l + 1$ orbitals, so $2(${shape}) + 1 = ${2 * shape + 1}$.`,
      ),
      number(
        `How many electrons can fill the shell with $n = ${shell}$ at most?`,
        2 * shell * shell,
        "electrons",
        `A shell has $n^2$ orbitals and two electrons fit in each: $2n^2 = 2(${shell})^2 = ${2 * shell * shell}$.`,
      ),
      number(
        `In the Bohr model the first orbit has radius 52.9 pm. How big is the orbit with $n = ${orbit}$, in pm?`,
        tidy(52.9 * orbit * orbit, 1),
        "pm",
        `$r_n = 52.9 n^2 = 52.9 \\times ${orbit * orbit} = ${tidy(52.9 * orbit * orbit, 1)}$ pm.`,
      ),
      choice(
        rand,
        "Which set of quantum numbers is not allowed?",
        [
          "$n = 2,\\ l = 2,\\ m_l = 0$",
          "$n = 3,\\ l = 1,\\ m_l = -1$",
          "$n = 2,\\ l = 0,\\ m_l = 0$",
          "$n = 4,\\ l = 2,\\ m_l = 1$",
        ],
        "The rule is $l \\le n - 1$. With $n = 2$, $l$ can only be 0 or 1, never 2.",
      ),
      sort(
        rand,
        "Orbit or orbital?",
        {
          Orbit: [
            "A fixed circular path in Bohr's model",
            "A definite radius in the old picture",
          ],
          Orbital: [
            "A region where an electron is likely to be found",
            "A shape such as a sphere or a dumbbell",
          ],
        },
        "An orbit is the old path with a fixed radius. An orbital is a wave function with a shape and a probability.",
      ),
      order(
        rand,
        "Put the subshells in the order in which they fill in a normal atom.",
        ["1s", "2s", "2p", "3s", "3p", "4s", "3d"],
        "Follow the Aufbau order: lower energy first. The 4s subshell fills before 3d because it lies lower in energy for these atoms.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([2, 3]);
      return {
        ask:
          "Starting from Bohr's postulates, derive the radius and the energy of the $n$th orbit of the hydrogen atom. Hence find the energy of the level with $n = " +
          n +
          "$.",
        guide: [
          [
            1,
            "Postulates: circular orbits without radiation, $mvr = nh/2\\pi$, and light only in a jump, $h\\nu = E_{n_2} - E_{n_1}$",
          ],
          [
            2,
            "Force balance $mv^2/r = e^2/(4\\pi\\varepsilon_0 r^2)$, then substitute $v$ from the angular momentum rule",
          ],
          [1, "$r_n = \\varepsilon_0 n^2 h^2/(\\pi m e^2) = 52.9 n^2$ pm"],
          [
            2,
            "$E = \\frac{1}{2}mv^2 - \\dfrac{e^2}{4\\pi\\varepsilon_0 r} = -\\dfrac{e^2}{8\\pi\\varepsilon_0 r}$, so $E_n = -\\dfrac{me^4}{8\\varepsilon_0^2 n^2 h^2} = -13.6/n^2$ eV",
          ],
          [
            1,
            `For $n = ${n}$: $E_{${n}} = -13.6/${n}^2 = ${tidy(-13.6 / (n * n), 2)}$ eV`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain the four quantum numbers that describe an electron in an atom, and state Pauli's exclusion principle with one example. Why is the valence configuration of chromium $3d^5 4s^1$?",
      guide: [
        [1, "$n$: shell, fixes size and main energy; values 1, 2, 3, ..."],
        [1, "$l$: subshell shape, 0 to $n-1$"],
        [1, "$m_l$: orientation, $-l$ to $+l$; $m_s$: spin, $\\pm 1/2$"],
        [
          1,
          "Pauli: no two electrons have all four numbers the same; two opposite spins fill one orbital",
        ],
        [
          1,
          "Chromium: a half filled $3d^5$ subshell is extra stable, so one 4s electron moves into 3d",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "7f3ed9a8-d1cc-4ef7-9838-f944e1bdef44",
      "8ca1e011-7353-4ca6-8ddc-5cbfc2fcb240",
      "06fb36eb-9bc6-4d2c-a597-7c82714ec8b9",
      "52ce55eb-8cfc-4e50-bb1a-6e6eba9e3339",
      "1ec2a0b2-c874-43be-a21d-8ce3a8c08a32",
      "896b5bf4-e0bf-4381-a9a1-83f028576190",
    ],
  },
};
export default lesson;
