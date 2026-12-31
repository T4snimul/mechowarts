import {
  arrow,
  dot,
  line,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  capacitor,
  coil,
  deg,
  mains,
  phasor,
  plusJ,
  tidy,
} from "./parts-eee1287-b";

/** A source with a resistor, a coil and a capacitor side by side. */
const beside = ([volts, ohms, xl, xc]: string[]): Draw => [
  mains(124, 80, 250, volts, { part: "source" }),
  line(124, 80, 550, 80, { part: "wires" }),
  line(124, 330, 550, 330, { part: "wires" }),
  [250, 400].map((x) => [
    dot(x, 80, { part: "wires" }),
    dot(x, 330, { part: "wires" }),
  ]),
  arrow(156, 80, 206, 80, { part: "total", tone: "action" }),
  text(180, 46, "I", { part: "total", tone: "action" }),
  resistor(250, 80, 250, ohms, { down: true, part: "r" }),
  coil(400, 80, 250, xl, { down: true, part: "l" }),
  capacitor(550, 80, 250, xc, { down: true, part: "c" }),
];

/** A series part, and then two branches: a coil with resistance, a capacitor. */
const mixed = ([volts, rs, xs, r, x, xc]: string[]): Draw => [
  mains(124, 80, 250, volts, { part: "source" }),
  resistor(124, 80, 116, rs, { part: "series" }),
  coil(240, 80, 130, xs, { part: "series" }),
  line(370, 80, 550, 80),
  line(124, 330, 550, 330),
  dot(370, 80),
  dot(370, 330),
  resistor(370, 80, 120, r, { down: true, part: "one" }),
  coil(370, 200, 130, x, { down: true, part: "one" }),
  capacitor(550, 80, 250, xc, { down: true, part: "two" }),
];

const lesson: Lesson = {
  id: "ac-parallel",
  course: "EEE 1287",
  title: "Parallel and mixed AC circuits",
  topics: ["Solution of parallel and series", "Parallel circuits"],
  asked:
    "No question of our bank stands under this topic by name. But the same method solves the ones on input impedance, branch currents and power, for 3 to 7 marks.",
  recap: "write",
  stages: {
    beside: {
      label:
        "A source of 100 volts feeds three branches side by side: 25 ohms, a coil of j20 ohms, and a capacitor of minus j50 ohms.",
      draw: beside(["100 V", "25 Ω", "j20 Ω", "−j50 Ω"]),
    },
    currents: {
      label:
        "The currents to scale, with the voltage to the right. I R of 4 amperes lies along it. I L of 5 amperes goes straight down from its tip, and I C of 2 amperes comes back up. The total I of 5 amperes runs from the start to the end, 36.9 degrees below the voltage.",
      draw: [
        phasor(90, 40, 400, 0, "V", { part: "v" }),
        arrow(90, 64, 330, 64, { part: "r", tone: "action" }),
        arrow(330, 64, 330, 364, { part: "l", tone: "action" }),
        line(330, 364, 374, 364, { part: "c", dashed: true, tone: "soft" }),
        arrow(374, 364, 374, 244, { part: "c", tone: "action" }),
        line(374, 244, 330, 244, { part: "c", dashed: true, tone: "soft" }),
        arrow(90, 64, 330, 244, { part: "i" }),
        text(180, 190, "I", { part: "i", at: "end" }),
        arc(90, 64, 80, 0, -36.9, { part: "angle" }),
        text(222, 104, "36.9°", { part: "angle", small: true }),
        text(430, 130, "I_R = 4 A", { part: "r", tone: "action", at: "start" }),
        text(430, 190, "I_L = 5 A", { part: "l", tone: "action", at: "start" }),
        text(430, 250, "I_C = 2 A", { part: "c", tone: "action", at: "start" }),
        text(430, 310, "I = 5 A", { part: "i", at: "start" }),
      ],
    },
    admittance: {
      head: ["Branch", "$Z$ in Ω", "$Y = 1/Z$ in S"],
      rows: [
        ["Resistor", "$25$", "$0.04$"],
        ["Coil", "$j20$", "$-j0.05$"],
        ["Capacitor", "$-j50$", "$+j0.02$"],
        ["Together", "$20\\angle36.9^\\circ$", "$0.04 - j0.03$"],
      ],
    },
    mixed: {
      label:
        "A source of 100 volts. First 5 ohms and a coil of j5 ohms in line. Then two branches side by side: 6 ohms with a coil of j8 ohms, and a capacitor of minus j10 ohms.",
      draw: mixed(["100 V", "5 Ω", "j5 Ω", "6 Ω", "j8 Ω", "−j10 Ω"]),
    },
    split: {
      label:
        "The two branch currents to scale. I 1 of 7.9 amperes points down to the right, 71.6 degrees below the total current. I 2 of 7.9 amperes points up to the right by the same angle. Together they give only 5 amperes to the right.",
      draw: [
        phasor(200, 205, 125, 0, "", { part: "i", tone: "action" }),
        text(340, 205, "I = 5 A", { part: "i", tone: "action", at: "start" }),
        arrow(200, 205, 262.5, 392.6, { part: "one" }),
        text(284, 372, "I_1 = 7.9 A", { part: "one", at: "start" }),
        arrow(200, 205, 262.5, 17.4, { part: "two" }),
        text(284, 38, "I_2 = 7.9 A", { part: "two", at: "start" }),
        line(262.5, 392.6, 325, 205, {
          part: "one two",
          dashed: true,
          tone: "soft",
        }),
        line(262.5, 17.4, 325, 205, {
          part: "one two",
          dashed: true,
          tone: "soft",
        }),
      ],
    },
    compare: {
      head: ["", "Series", "Parallel"],
      rows: [
        ["Shared", "current", "voltage"],
        ["Add up", "voltages", "currents"],
        ["Combine", "$Z = Z_1 + Z_2$", "$Y = Y_1 + Y_2$"],
        ["First arrow", "I", "V"],
        ["A coil's part", "V up", "I down"],
      ],
    },
    write: {
      steps: [
        "Parallel: each branch alone, $I_k = V/Z_k$",
        "Add the currents as $a + jb$",
        "$Z_1 \\parallel Z_2 = \\dfrac{Z_1Z_2}{Z_1 + Z_2}$, or add $Y = \\dfrac1Z = G + jB$",
        "Mixed: join the branches first, then add what is in series",
        "Go back with $I_1 = I\\dfrac{Z_2}{Z_1 + Z_2}$",
      ],
    },
  },
  scenes: [
    {
      id: "beside",
      title: "The same voltage for all",
      lines: [
        {
          say: "In a parallel circuit, every branch has the whole voltage of the source. So solve each branch alone.",
          cue: "beside",
          formula: "I_k = \\dfrac{V}{Z_k}",
        },
        {
          say: "The resistor takes four amperes, in step with the voltage.",
          cue: "beside:source,r",
          formula: "I_R = \\dfrac{100}{25} = 4\\text{ A}",
        },
        {
          say: "The coil takes five amperes. Its current lags by ninety degrees, so it gets minus j.",
          cue: "beside:source,l",
          formula: "I_L = \\dfrac{100}{j20} = -j5\\text{ A}",
        },
        {
          say: "The capacitor takes two amperes, and leads. That is plus j.",
          cue: "beside:source,c",
          formula: "I_C = \\dfrac{100}{-j50} = +j2\\text{ A}",
        },
      ],
    },
    {
      id: "add",
      title: "Add them as arrows",
      lines: [
        {
          say: "Now the total. Start the diagram with the voltage, because all three share it.",
          cue: "currents:v,r",
          formula: "",
        },
        {
          say: "Go down for the coil, and back up for the capacitor. These two work against each other.",
          cue: "currents:l,c",
          formula: "I = 4 - j5 + j2 = 4 - j3\\text{ A}",
        },
        {
          say: "The source gives only five amperes, although the branches take four, five and two. It lags by about thirty seven degrees.",
          cue: "currents:i,angle",
          formula: "I = 5\\angle{-36.9^\\circ}\\text{ A}",
        },
      ],
      stop: {
        question:
          "A resistor takes 6 A and a capacitor beside it takes 8 A. What does the source give?",
        say: "A resistor takes six amperes, and a capacitor beside it takes eight. What does the source give?",
        choices: [
          "14 A, in step with the voltage",
          "10 A, lagging",
          "2 A, leading",
          "10 A, leading",
        ],
        answer: 3,
        because:
          "$I = 6 + j8$, and $\\sqrt{6^2 + 8^2} = 10$ A. The plus sign of $j8$ means that it leads.",
      },
    },
    {
      id: "admittance",
      title: "Admittance",
      lines: [
        {
          say: "There is a shorter way. One over an impedance is an admittance. It is measured in siemens, and says how easily current flows.",
          cue: "admittance:3",
          formula: "Y = \\dfrac1Z = G + jB",
        },
        {
          say: "Side by side, admittances simply add. G is called the conductance, and B the susceptance.",
          cue: "admittance:4",
          formula: "Y = 0.04 - j0.03\\text{ S}",
        },
        {
          say: "Voltage times admittance gives the same current again. Watch the signs: here the coil has the minus.",
          cue: "admittance:4",
          formula: "I = V|Y| = 100 \\times 0.05 = 5\\text{ A}",
        },
      ],
    },
    {
      id: "mixed",
      title: "Series and parallel together",
      lines: [
        {
          say: "Here something stands in series before two branches. Begin at the far end, and join the branches first.",
          cue: "mixed:one,two",
          formula: "Z_p = \\dfrac{(6 + j8)(-j10)}{6 + j8 - j10}",
        },
        {
          say: "Multiply in polar form: sizes times each other, angles added. Then divide.",
          cue: "mixed:one,two",
          formula:
            "\\dfrac{100\\angle{-36.9^\\circ}}{6.32\\angle{-18.4^\\circ}} = 15 - j5\\ \\Omega",
        },
        {
          say: "Now add the series part. The j parts cancel, and twenty ohms are left. So the source gives five amperes.",
          cue: "mixed:source,series",
          formula: "Z = 5 + j5 + 15 - j5 = 20\\ \\Omega",
        },
        {
          say: "The current divider gives the branches. The other impedance stands on top.",
          cue: "mixed:one",
          formula:
            "I_1 = 5 \\times \\dfrac{-j10}{6 - j2} = 2.5 - j7.5\\text{ A}",
        },
        {
          say: "Look at the result. Each branch has almost eight amperes, more than the source gives. The coil and the capacitor feed each other.",
          cue: "split",
          formula: "I_2 = 5 - I_1 = 2.5 + j7.5\\text{ A}",
        },
      ],
      stop: {
        question:
          "Two impedances $Z_1$ and $Z_2$ lie side by side and share a current I. Which one gives the current of $Z_1$?",
        say: "Two impedances lie side by side and share a current. Which formula gives the current of the first one?",
        choices: [
          "$I\\dfrac{Z_1}{Z_1 + Z_2}$",
          "$I\\dfrac{Z_2}{Z_1 + Z_2}$",
          "$I\\dfrac{Z_1Z_2}{Z_1 + Z_2}$",
          "$I\\dfrac{Z_1 + Z_2}{Z_2}$",
        ],
        answer: 1,
        because:
          "The larger the other branch, the more goes through this one. The third choice is the voltage across both.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Parallel is series turned around. This table helps to keep them apart.",
          cue: "compare",
        },
        {
          say: "Find each branch current alone, and add them with their j parts.",
          cue: "write:2",
        },
        {
          say: "Two branches: product over sum. For more, add the admittances.",
          cue: "write:3",
        },
        {
          say: "In a mixed circuit, go from the far end to the source, and then back with the current divider.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [ir, il, ic, i] = rand.of([
      [6, 10, 2, 10],
      [8, 3, 9, 10],
      [12, 9, 4, 13],
      [3, 1, 5, 5],
    ]);
    const volts = rand.of([60, 120, 240]);
    const [r, x, z] = rand.of([
      [15, 20, 12],
      [30, 40, 24],
      [20, 15, 12],
      [40, 30, 24],
    ]);
    const farad = rand.of([25, 60, 80]);
    const xc = rand.of([5, 10, 20]);
    const amps = rand.of([2, 3, 6]);
    const back = tidy(deg(Math.atan2(r, x)), 1);
    return [
      number(
        `Side by side, a resistor takes ${ir} A, a coil ${il} A and a capacitor ${ic} A. How much does the source give, in A?`,
        i,
        "A",
        `$I = ${ir} ${plusJ(ic - il)}$, and $\\sqrt{${ir}^2 + ${Math.abs(ic - il)}^2} = ${i}$ A.`,
      ),
      number(
        `${r} Ω and a coil with $X_L$ = ${x} Ω lie side by side. How big is $|Z|$ of both together, in Ω?`,
        z,
        "Ω",
        `$|Z| = \\dfrac{RX_L}{\\sqrt{R^2 + X_L^2}} = \\dfrac{${r * x}}{${Math.hypot(r, x)}} = ${z}$ Ω. It is smaller than each of the two.`,
      ),
      number(
        `${r} Ω and a coil with $X_L$ = ${x} Ω lie side by side on ${volts} V. By how many degrees does the total current lag the voltage?`,
        back,
        "°",
        `$I_R = V/${r}$ and $I_L = V/${x}$, so $\\tan\\theta = I_L/I_R = ${r}/${x}$ and the angle is ${back}°. In parallel, R stands on top.`,
      ),
      number(
        `A capacitor has an impedance of $-j${farad}\\ \\Omega$. How big is its susceptance B, in mS?`,
        1000 / farad,
        "mS",
        `$Y = \\dfrac{1}{-j${farad}} = +j${tidy(1 / farad, 4)}$ S, so $B = ${tidy(1000 / farad)}$ mS.`,
      ),
      number(
        `A total current of ${amps} A splits between a capacitor of $-j${xc}\\ \\Omega$ and a coil of $j${2 * xc}\\ \\Omega$. How big is the current of the capacitor, in A?`,
        2 * amps,
        "A",
        `$I_C = ${amps} \\times \\dfrac{j${2 * xc}}{j${2 * xc} - j${xc}} = ${2 * amps}$ A. A branch can take more than the total, because the coil's current points the other way.`,
      ),
      sort(
        rand,
        "Series or parallel?",
        {
          Series: ["All parts have the same current", "Impedances add up"],
          Parallel: [
            "All parts have the same voltage",
            "Admittances add up",
            "The diagram starts with V",
          ],
        },
        "What the parts share is the reference, and the other quantity adds up.",
      ),
      order(
        rand,
        "An impedance is in series with two parallel branches. Find a branch current. Put the steps in order.",
        [
          "Join the two branches with product over sum",
          "Add the impedance that is in series",
          "Divide the source voltage by the total impedance",
          "Split the total current with the current divider",
        ],
        "First go towards the source, until one impedance is left. Then go back.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [v, r, xl, xc, i] = rand.of([
        [120, 20, 12, 60, 10],
        [240, 40, 20, 60, 10],
        [240, 20, 80, 30, 13],
        [120, 15, 60, 15, 10],
      ]);
      const net = v / xc - v / xl;
      const angle = tidy(deg(Math.atan2(net, v / r)), 1);
      return {
        ask: `A resistor of ${r} Ω, a coil with $X_L$ = ${xl} Ω and a capacitor with $X_C$ = ${xc} Ω lie side by side on ${v} V (RMS). Find all currents and the total impedance, and draw the phasor diagram.`,
        guide: [
          [
            1,
            `$I_R = ${tidy(v / r)}$ A, $I_L = -j${tidy(v / xl)}$ A, $I_C = +j${tidy(v / xc)}$ A`,
          ],
          [
            1,
            `$I = ${tidy(v / r)} ${plusJ(net)} = ${i}\\angle{${angle}^\\circ}$ A, ${net < 0 ? "lagging" : "leading"}`,
          ],
          [
            1,
            `$Z = \\dfrac{V}{I} = \\dfrac{${v}}{${i}\\angle{${angle}^\\circ}} = ${tidy(v / i)}\\angle{${-angle}^\\circ}$ Ω`,
          ],
          [
            1,
            "Diagram with V to the right: $I_R$ along it, $I_L$ down, $I_C$ up, and I from the start to the end",
          ],
        ],
        figure: {
          label: `${r} ohms, a coil of ${xl} ohms and a capacitor of ${xc} ohms side by side on ${v} volts.`,
          draw: beside([`${v} V`, `${r} Ω`, `j${xl} Ω`, `−j${xc} Ω`]),
        },
      };
    },
    (rand) => {
      const [r, x, before] = rand.of([
        [10, 20, 10],
        [20, 40, 20],
        [5, 10, 10],
      ]);
      const amps = rand.of([2, 3, 4]);
      const real = (x * x) / r;
      const all = real + before;
      return {
        ask: `A source of ${amps * all} V feeds ${before} Ω and a coil of $j${x}$ Ω in line. After them, two branches lie side by side: ${r} Ω in series with a coil of $j${x}$ Ω, and a capacitor of $-j${x}$ Ω. Find the total impedance, the current of the source and the currents of both branches.`,
        guide: [
          [
            2,
            `Branches: $Z_p = \\dfrac{(${r} + j${x})(-j${x})}{${r} + j${x} - j${x}} = ${real} - j${x}$ Ω`,
          ],
          [
            1,
            `$Z = ${before} + j${x} + ${real} - j${x} = ${all}$ Ω, a pure resistance`,
          ],
          [
            1,
            `$I = ${amps * all}/${all} = ${amps}$ A, in step with the voltage`,
          ],
          [
            1,
            `Coil branch: $I_1 = ${amps} \\times \\dfrac{-j${x}}{${r}} = -j${(amps * x) / r}$ A`,
          ],
          [
            1,
            `Capacitor: $I_2 = I - I_1 = ${amps} + j${(amps * x) / r}$ A, or ${tidy(Math.hypot(amps, (amps * x) / r))} A`,
          ],
        ],
        figure: {
          label:
            "A resistor and a coil in line, and then a coil branch and a capacitor side by side.",
          draw: mixed([
            `${amps * all} V`,
            `${before} Ω`,
            `j${x} Ω`,
            `${r} Ω`,
            `j${x} Ω`,
            `−j${x} Ω`,
          ]),
        },
      };
    },
  ],
  past: {
    test: ["2637aa42-a2c1-41fa-8a54-71fe8f21cea0"],
    final: [
      "e437b215-c4bf-4853-9764-4b715bc68614",
      "06c184c9-1866-4879-ab45-6de963918f8f",
    ],
  },
};
export default lesson;
