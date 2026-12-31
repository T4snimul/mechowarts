import {
  arrow,
  dot,
  graph,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  currentSource,
  impedance,
  mains,
  post,
  tidy,
} from "./parts-eee1287-b";

/** A source, a resistor in line and one across the terminals a and b. */
const network = (
  [volts, series, shunt]: string[],
  { dead = false } = {},
): Draw => [
  dead
    ? line(110, 90, 110, 320, { part: "source", tone: "action" })
    : battery(110, 90, 230, volts, { down: true, other: true, part: "source" }),
  resistor(110, 90, 190, series, { part: "series" }),
  resistor(300, 90, 230, shunt, { down: true, part: "shunt" }),
  dot(300, 90),
  dot(300, 320),
  line(300, 90, 464, 90),
  line(110, 320, 464, 320),
  post(470, 90, { part: "ends" }),
  post(470, 320, { part: "ends" }),
  text(470, 54, "a", { part: "ends" }),
  text(470, 358, "b", { part: "ends" }),
];

const lesson: Lesson = {
  id: "norton-max-power",
  course: "EEE 1287",
  title: "Norton's theorem and maximum power",
  topics: ["Thevenin’s and Norton’s theorems"],
  asked:
    "Norton in eight of nine finals, for 2 to 6 marks: find it, or say how it differs from Thevenin. Maximum power in every final since 2018, for 2 to 4 marks, often with its proof.",
  recap: "write",
  stages: {
    idea: {
      label:
        "Left, the Thevenin equivalent: a voltage source V Th in line with R Th, up to the terminals a and b. Right, the Norton equivalent: a current source I N, with its arrow up, and the resistance R N beside it, across a and b. Each can become the other.",
      draw: [
        battery(90, 100, 220, "V_{Th}", {
          down: true,
          other: true,
          part: "thevenin",
        }),
        resistor(90, 100, 174, "R_{Th}", { part: "thevenin" }),
        line(90, 320, 264, 320, { part: "thevenin" }),
        post(270, 100, { part: "thevenin" }),
        post(270, 320, { part: "thevenin" }),
        text(292, 100, "a", { part: "thevenin", at: "start" }),
        text(292, 320, "b", { part: "thevenin", at: "start" }),
        arrow(300, 195, 350, 195, { part: "change" }),
        arrow(350, 225, 300, 225, { part: "change" }),
        currentSource(440, 100, 220, "I_N", {
          part: "norton current",
          tone: "action",
        }),
        resistor(540, 100, 220, "R_N", { down: true, part: "norton" }),
        path("M440 100H624M440 320H624", { part: "norton" }),
        post(630, 100, { part: "norton" }),
        post(630, 320, { part: "norton" }),
        text(652, 100, "a", { part: "norton", at: "start" }),
        text(652, 320, "b", { part: "norton", at: "start" }),
      ],
    },
    short: {
      label:
        "24 volts feed 6 ohms in line, up to terminal a. 12 ohms lie from a to b. A wire joins a and b, and the current I N flows down through it.",
      draw: [
        network(["24 V", "6 Ω", "12 Ω"]),
        path("M476 90H570V320H476", { part: "wire", tone: "action" }),
        arrow(570, 170, 570, 235, { part: "wire", tone: "action" }),
        text(590, 205, "I_N", { part: "wire", tone: "action", at: "start" }),
      ],
    },
    dead: {
      label:
        "The same network with a plain wire in place of the source. Seen from a and b, the 6 ohm and the 12 ohm resistor lie side by side.",
      draw: [
        network(["", "6 Ω", "12 Ω"], { dead: true }),
        arrow(610, 205, 510, 205, { part: "look", tone: "action" }),
        text(560, 170, "look in", { part: "look", tone: "action" }),
      ],
    },
    compare: {
      head: ["", "Thevenin", "Norton"],
      rows: [
        ["Source", "voltage", "current"],
        ["Resistance", "in series", "in parallel"],
        ["Source value", "open circuit $V_{Th}$", "short circuit $I_N$"],
        ["Resistance value", "$R_{Th}$", "same value"],
      ],
    },
    power: {
      label:
        "Power of the load against its resistance, for 16 volts behind 4 ohms. It rises fast to a peak of 16 watts at 4 ohms, and then falls slowly.",
      draw: [
        graph({
          at: [110, 50, 520, 290],
          x: [0, 20],
          y: [0, 19],
          xName: "R_L",
          yName: "P",
          xMarks: [[4, "4 Ω"]],
          yMarks: [[16, "16 W"]],
        }),
        graph({
          at: [110, 50, 520, 290],
          x: [0, 20],
          y: [0, 19],
          curves: [
            {
              f: (r) => (256 * r) / (4 + r) ** 2,
              to: 4,
              part: "small peak",
              tone: "action",
            },
            {
              f: (r) => (256 * r) / (4 + r) ** 2,
              from: 4,
              part: "large peak",
              tone: "action",
            },
          ],
        }).slice(2),
        path(`M214 340V96M110 96H214`, { part: "peak", dashed: true }),
        dot(214, 96, { part: "peak", tone: "action" }),
        text(300, 80, "R_L = R_{Th}", {
          part: "peak",
          tone: "action",
          at: "start",
        }),
      ],
    },
    loaded: {
      label:
        "16 volts in line with R Th of 4 ohms and a load R L of 4 ohms. The same current flows through both.",
      draw: [
        battery(130, 90, 230, "16 V", {
          down: true,
          other: true,
          part: "source",
        }),
        resistor(130, 90, 370, "R_{Th} = 4 Ω", { part: "inside" }),
        resistor(500, 90, 230, "R_L", {
          down: true,
          part: "load",
          tone: "action",
        }),
        line(130, 320, 500, 320),
        arrow(270, 150, 370, 150, { part: "current", tone: "action" }),
        text(320, 184, "I", { part: "current", tone: "action" }),
      ],
    },
    ac: {
      label:
        "An AC source V Th in line with Z Th of 4 plus j3 ohms, and a load of 4 minus j3 ohms.",
      draw: [
        mains(110, 90, 230, "V_{Th}", { part: "source" }),
        impedance(110, 90, 390, "4 + j3 Ω", { part: "inside", wide: 170 }),
        text(305, 42, "Z_{Th}", { part: "inside" }),
        impedance(500, 90, 230, "4 − j3 Ω", {
          part: "load",
          tone: "action",
          down: true,
          wide: 170,
        }),
        text(602, 205, "Z_L", { part: "load", tone: "action", at: "start" }),
        line(110, 320, 500, 320),
      ],
    },
    write: {
      steps: [
        "$I_N$: join a and b with a wire, find its current",
        "$R_N$: sources off, look in from a and b",
        "Check: $V_{Th} = I_NR_N$",
        "Most power at $R_L = R_{Th}$: $P_{max} = \\dfrac{V_{Th}^2}{4R_{Th}}$",
        "AC: $Z_L = Z_{Th}^*$",
      ],
    },
  },
  scenes: [
    {
      id: "norton",
      title: "Two pictures of one network",
      lines: [
        {
          say: "Thevenin turns a whole network into a voltage source in series with one resistance.",
          cue: "idea:thevenin",
        },
        {
          say: "Norton turns it into a current source, with the same resistance beside it, in parallel.",
          cue: "idea:norton",
          formula: "R_N = R_{Th}",
        },
        {
          say: "The source gives I N. That is the current you would get if you joined a and b with a plain wire.",
          text: "The source gives $I_N$. That is the current you would get if you joined a and b with a plain wire.",
          cue: "idea:current",
          formula: "I_N = I_{sc} = \\dfrac{V_{Th}}{R_{Th}}",
        },
        {
          say: "From outside, nobody can tell them apart. So either may replace the other. That is called source transformation.",
          cue: "idea:thevenin,change,norton",
          formula: "V_{Th} = I_NR_N",
        },
        {
          say: "The arrow of the current source points to the end where plus was.",
          cue: "idea:thevenin,current",
        },
      ],
      stop: {
        question:
          "12 V stand in series with 3 Ω. What is the same thing with a current source?",
        say: "Twelve volts stand in series with three ohms. What is the same thing with a current source?",
        choices: [
          "4 A in series with 3 Ω",
          "36 A in parallel with 3 Ω",
          "4 A in parallel with 3 Ω",
          "4 A in parallel with 1/3 Ω",
        ],
        answer: 2,
        because:
          "$I = 12/3 = 4$ A, and the resistance keeps its value. It only moves from in line to beside.",
      },
    },
    {
      id: "find",
      title: "Find the two values",
      lines: [
        {
          say: "Take this network. For I N, join a and b with a wire.",
          text: "Take this network. For $I_N$, join a and b with a wire.",
          cue: "short:ends,wire",
          formula: "",
        },
        {
          say: "The twelve ohm resistor now has a wire beside it. No voltage is left for it, so no current either.",
          cue: "short:shunt,wire",
        },
        {
          say: "So only six ohms hold the current back. It is four amperes.",
          cue: "short:source,series,wire",
          formula: "I_N = \\dfrac{24}{6} = 4\\text{ A}",
        },
        {
          say: "For R N, take the wire away and turn the source off. A voltage source becomes a wire. Then look in from a and b.",
          text: "For $R_N$, take the wire away and turn the source off. A voltage source becomes a wire. Then look in from a and b.",
          cue: "dead:look,source",
          formula: "R_N = \\dfrac{6 \\times 12}{6 + 12} = 4\\ \\Omega",
        },
        {
          say: "Four amperes times four ohms make sixteen volts. The open circuit voltage has to be the same, so you can check yourself.",
          cue: "short:series,shunt",
          formula: "V_{Th} = \\dfrac{24 \\times 12}{6 + 12} = 16\\text{ V}",
        },
        {
          say: "Exams like to ask for the difference between the two theorems. This table is the answer.",
          cue: "compare",
          formula: "",
        },
      ],
    },
    {
      id: "power",
      title: "Which load gets the most?",
      lines: [
        {
          say: "Now connect a load. A very small one gets a big current, and almost no voltage. So it gets little power.",
          cue: "power:small",
          formula: "",
        },
        {
          say: "A very large one gets the voltage, and almost no current. Little power again. The peak is between them.",
          cue: "power:large",
        },
        {
          say: "Write the power of the load. Then differentiate it by R L, and set that to zero.",
          text: "Write the power of the load. Then differentiate it by $R_L$, and set that to zero.",
          cue: "loaded:current,load",
          formula: "P = \\left(\\dfrac{V_{Th}}{R_{Th} + R_L}\\right)^2 R_L",
        },
        {
          say: "Most of it cancels, and this is left: the load has to be as large as R Th.",
          text: "Most of it cancels, and this is left: the load has to be as large as $R_{Th}$.",
          cue: "power:peak",
          formula: "R_{Th} - R_L = 0 \\;\\Rightarrow\\; R_L = R_{Th}",
        },
        {
          say: "Put that in, and you have the greatest power. Here it is sixteen watts.",
          cue: "power:peak",
          formula:
            "P_{max} = \\dfrac{V_{Th}^2}{4R_{Th}} = \\dfrac{16^2}{4 \\times 4} = 16\\text{ W}",
        },
        {
          say: "But R Th is now just as hot as the load. Half of the power is lost, so the efficiency is only fifty percent.",
          text: "But $R_{Th}$ is now just as hot as the load. Half of the power is lost, so the efficiency is only 50%.",
          cue: "loaded:inside,load",
          formula: "\\eta = \\dfrac{R_L}{R_{Th} + R_L} = \\dfrac{1}{2}",
        },
      ],
      stop: {
        question:
          "A network has $V_{Th}$ = 20 V and $R_{Th}$ = 5 Ω. What is the most power that a load can get?",
        say: "A network has a Thevenin voltage of twenty volts, and five ohms. What is the most power that a load can get?",
        choices: ["80 W", "20 W", "40 W", "4 W"],
        answer: 1,
        because:
          "$P_{max} = \\dfrac{20^2}{4 \\times 5} = 20$ W. The source gives 40 W, and the other half heats $R_{Th}$.",
      },
    },
    {
      id: "ac",
      title: "The same with AC",
      lines: [
        {
          say: "With AC, the network has an impedance Z Th. Its j part, from coils and capacitors, only holds the current back.",
          text: "With AC, the network has an impedance $Z_{Th}$. Its j part, from coils and capacitors, only holds the current back.",
          cue: "ac:source,inside",
          formula: "Z_{Th} = R_{Th} + jX_{Th}",
        },
        {
          say: "So choose a load with the opposite j part. The two cancel, and what is left is the case we already know.",
          cue: "ac:inside,load",
          formula: "Z_L = Z_{Th}^* = R_{Th} - jX_{Th}",
        },
        {
          say: "This is called the complex conjugate. The greatest average power has an eight when V Th is a peak value, and a four when it is RMS.",
          text: "This is called the complex conjugate. The greatest average power has an 8 when $V_{Th}$ is a peak value, and a 4 when it is RMS.",
          cue: "ac:load",
          formula: "P_{max} = \\dfrac{|V_{Th}|^2}{8R_{Th}}\\ \\text{(peak)}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Join a and b with a wire. Its current is I N.",
          text: "Join a and b with a wire. Its current is $I_N$.",
          cue: "write:1",
        },
        {
          say: "Turn the sources off, and look in. That is R N.",
          text: "Turn the sources off, and look in. That is $R_N$.",
          cue: "write:2",
        },
        {
          say: "Multiply them to check: it has to be the open circuit voltage.",
          cue: "write:3",
        },
        {
          say: "A load gets the most when it equals R Th. For AC, take the conjugate.",
          text: "A load gets the most when it equals $R_{Th}$. For AC, take the conjugate.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [v, r1, r2] = rand.of([
      [30, 10, 15],
      [36, 12, 4],
      [20, 5, 20],
      [24, 3, 6],
    ]);
    const amps = rand.of([2, 3, 5]);
    const beside = rand.of([4, 6, 8]);
    const vth = rand.of([12, 18, 24, 30]);
    const rth = rand.of([3, 6, 10]);
    const r = rand.of([20, 30, 50]);
    const x = rand.of([12, 15, 25]);
    return [
      number(
        `${v} V feed ${r1} Ω in line, up to terminal a. From a to b lie ${r2} Ω, and b is the return wire. How big is the Norton current at a-b, in A?`,
        v / r1,
        "A",
        `A wire from a to b leaves no voltage for the ${r2} Ω. Only ${r1} Ω are left: $I_N = ${v}/${r1} = ${tidy(v / r1)}$ A.`,
      ),
      number(
        `${v} V feed ${r1} Ω in line, up to terminal a. From a to b lie ${r2} Ω, and b is the return wire. How big is the Norton resistance at a-b, in Ω?`,
        (r1 * r2) / (r1 + r2),
        "Ω",
        `With the source as a wire, both lie side by side: $R_N = \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy((r1 * r2) / (r1 + r2))}$ Ω.`,
      ),
      number(
        `A current source of ${amps} A has ${beside} Ω in parallel. You turn it into a voltage source with a series resistor. How big is its voltage, in V?`,
        amps * beside,
        "V",
        `$V = IR = ${amps} \\times ${beside} = ${amps * beside}$ V. The resistor stays ${beside} Ω, now in series.`,
      ),
      number(
        `A network has $V_{Th}$ = ${vth} V and $R_{Th}$ = ${rth} Ω. How much power can a load get at most, in W?`,
        vth ** 2 / (4 * rth),
        "W",
        `At $R_L = ${rth}$ Ω: $P_{max} = \\dfrac{${vth}^2}{4 \\times ${rth}} = ${tidy(vth ** 2 / (4 * rth))}$ W.`,
      ),
      choice(
        rand,
        `An AC network has $Z_{Th} = ${r} + j${x}\\ \\Omega$. Which load gets the greatest average power?`,
        [
          `$${r} - j${x}\\ \\Omega$`,
          `$${r} + j${x}\\ \\Omega$`,
          `$-${r} - j${x}\\ \\Omega$`,
          `$${r}\\ \\Omega$`,
        ],
        "The load has to be the conjugate: the same resistance, and a reactance of the opposite sign. Then the two reactances cancel.",
      ),
      order(
        rand,
        "Prove the condition for maximum power. Put the steps in order.",
        [
          "Replace the network by $V_{Th}$ and $R_{Th}$",
          "Write the current $I = V_{Th}/(R_{Th} + R_L)$",
          "Write the power of the load, $P = I^2R_L$",
          "Set the derivative $dP/dR_L$ to zero",
          "Solve for $R_L = R_{Th}$",
        ],
        "The power has to be a function of $R_L$ alone before you can differentiate it.",
      ),
      sort(
        rand,
        "Which equivalent is it?",
        {
          Thevenin: [
            "The resistance is in series with the source",
            "Its source is the open circuit voltage",
          ],
          Norton: [
            "The resistance is in parallel with the source",
            "Its source is the short circuit current",
          ],
        },
        "The resistance has the same value in both. Only its place and the kind of source differ.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [v, r1, r2] = rand.of([
        [60, 20, 30],
        [45, 15, 10],
        [48, 8, 24],
        [50, 10, 40],
      ]);
      const i = v / r1;
      const r = (r1 * r2) / (r1 + r2);
      const open = i * r;
      return {
        ask: `A source of ${v} V feeds a resistor of ${r1} Ω in line, up to terminal a. A resistor of ${r2} Ω lies from a to b, and b is the return wire of the source. Find the Norton and the Thevenin equivalent at a-b. Then find the load that takes maximum power, and that power.`,
        guide: [
          [
            1,
            `With a wire from a to b, the ${r2} Ω get no voltage: $I_N = ${v}/${r1} = ${tidy(i)}$ A`,
          ],
          [
            1,
            `With the source as a wire: $R_N = \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy(r)}$ Ω`,
          ],
          [
            1,
            `Norton drawn: ${tidy(i)} A beside ${tidy(r)} Ω, with the arrow to a`,
          ],
          [
            1,
            `Thevenin drawn: $V_{Th} = ${tidy(i)} \\times ${tidy(r)} = ${tidy(open)}$ V in series with ${tidy(r)} Ω, plus at a`,
          ],
          [
            2,
            `$R_L = ${tidy(r)}$ Ω and $P_{max} = \\dfrac{${tidy(open)}^2}{4 \\times ${tidy(r)}} = ${tidy(open ** 2 / (4 * r))}$ W`,
          ],
        ],
        figure: {
          label: `${v} volts, ${r1} ohms in line to a, and ${r2} ohms from a to b.`,
          draw: network([`${v} V`, `${r1} Ω`, `${r2} Ω`]),
        },
      };
    },
    () => ({
      ask: "State the maximum power transfer theorem. Prove the condition on the load with a Thevenin equivalent, find an equation for the maximum power, and show that the efficiency is then 50%.",
      guide: [
        [
          1,
          "A load gets the greatest power from a linear network when its resistance equals $R_{Th}$, seen from the load",
        ],
        [
          1,
          "$P = \\left(\\dfrac{V_{Th}}{R_{Th} + R_L}\\right)^2R_L$, with the circuit drawn",
        ],
        [
          1,
          "$\\dfrac{dP}{dR_L} = V_{Th}^2\\dfrac{(R_{Th} + R_L) - 2R_L}{(R_{Th} + R_L)^3} = 0$, so $R_L = R_{Th}$",
        ],
        [1, "Put in: $P_{max} = \\dfrac{V_{Th}^2}{4R_{Th}}$"],
        [
          1,
          "The source gives $V_{Th}I = \\dfrac{V_{Th}^2}{2R_{Th}}$, twice as much, so $\\eta = 50\\%$",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "52f9e036-929a-48e2-9abd-24dae002f5bf",
      "f90d75ab-c894-46ab-8ed3-1b6059ebfdf5",
      "6436a447-7b59-498d-ba34-589a0258de6e",
      "7c6baa0a-b8e9-443d-8cd9-cb49b5c5b01c",
    ],
    final: [
      "67a11276-d25c-4a04-993b-e4f1a27bde68",
      "e7ed9d14-f342-420f-8f5b-3fbf6450ac9d",
      "56b4185f-6808-40ec-8c34-1281abec445a",
      "5ef5cc79-08cd-4da2-bf8a-2d7c169be307",
      "ed997de0-9141-49ad-b207-b82843b97801",
      "4d52bb5d-9bcb-4b23-9ff8-9f077bd613a4",
    ],
  },
};
export default lesson;
