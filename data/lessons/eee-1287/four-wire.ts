import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  angleOf,
  asAngle,
  over,
  plus,
  polar,
  sizeOf,
  threePhase,
  tidy,
  tip,
  type Complex,
} from "./parts-eee1287-c";

const turns = [0, -120, 120];
/** How big the sum of three currents is that are 120 degrees apart. */
const sum = (all: readonly number[]) =>
  sizeOf(plus(...all.map((amps, i) => polar(amps, turns[i]))));

/** The three currents head to tail, 36 units for one ampere. */
const adding = (
  all: readonly number[],
  unit: number,
  [x, y]: number[],
): Draw => {
  const places: [number, number][] = [[x, y]];
  all.forEach((amps, i) => {
    const [px, py] = places[i];
    places.push(tip(px, py, amps * unit, turns[i]));
  });
  const names = ["I_a", "I_b", "I_c"];
  const beside = [
    [0, -28],
    [34, 14],
    [-34, 14],
  ];
  return [
    names.map((name, i) => {
      const [[x1, y1], [x2, y2]] = [places[i], places[i + 1]];
      const part = "abc"[i];
      return [
        arrow(x1, y1, x2, y2, { part }),
        text((x1 + x2) / 2 + beside[i][0], (y1 + y2) / 2 + beside[i][1], name, {
          part,
        }),
      ];
    }),
    arrow(x, y, ...places[3], { part: "sum", tone: "action" }),
    text(x + 60, y + 44, "sum", { part: "sum", tone: "action" }),
    dot(x, y),
  ];
};

/** Lines at 230 V on a triangle, and where the star point of the load goes. */
const unit = 165 / 230;
const [cx, cy] = [300, 210];
const corners = turns.map((angle) => tip(cx, cy, 165, angle));
const shifted: [number, number] = [cx + 66.6 * unit, cy + 10.5 * unit];
const triangle: Draw = [
  path(`M${corners.map((at) => at.join(" ")).join("L")}z`, { tone: "soft" }),
  corners.map(([x, y]) => [
    line(cx, cy, x, y, { part: "good", dashed: true, tone: "soft" }),
    arrow(...shifted, x, y, { part: "bad", tone: "action" }),
  ]),
  dot(cx, cy, { part: "good" }),
  text(276, 210, "n", { part: "good" }),
  dot(...shifted, { part: "bad", tone: "action" }),
  text(372, 240, "N", { part: "bad", tone: "action" }),
  text(486, 210, "a: 164 V", { part: "bad a", at: "start" }),
  text(196, 370, "b: 262 V", { part: "bad b", at: "end" }),
  text(196, 50, "c: 277 V", { part: "bad c", at: "end" }),
];

const lesson: Lesson = {
  id: "four-wire",
  course: "EEE 1287",
  title: "Four wires: what the neutral does",
  topics: ["Three phase four wire circuits"],
  asked:
    "In three of the nine finals, for 2 or 3 marks: what the neutral is for, and what happens when it breaks. Two more gave an unbalanced star for 4 marks and asked for the line currents and the neutral current.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A star source and a star load, joined by the lines a, b and c. A fourth wire, the neutral, joins their star points n and N.",
      draw: [
        threePhase({ neutral: true, loads: ["Z_A", "Z_B", "Z_C"] }),
        arrow(300, 205, 350, 205, { part: "neutral", tone: "action" }),
        text(325, 172, "I_n", { part: "neutral", tone: "action" }),
      ],
    },
    example: {
      label:
        "The same circuit with 23, 46 and 57.5 ohms, and 230 volts in each phase.",
      draw: [
        threePhase({
          neutral: true,
          loads: ["23 Ω", "46 Ω", "57.5 Ω"],
          volts: ["230 V", "", ""],
          currents: ["10 A", "5 A", "4 A"],
        }),
        text(325, 172, "I_n", { part: "neutral", tone: "action" }),
      ],
    },
    adding: {
      label:
        "Three arrows head to tail: ten amperes to the right, five amperes at minus 120 degrees and four amperes at plus 120 degrees. The arrow from the start to the end is the sum, 5.6 amperes.",
      draw: adding([10, 5, 4], 38, [130, 150]),
    },
    triangle: {
      label:
        "The three lines are the corners of a triangle. The star point of the source lies in its middle, 230 volts from each corner. Without the neutral wire, the star point N of the load moves towards a. Then a gets 164 volts, b 262 volts and c 277 volts.",
      draw: triangle,
    },
    compare: {
      head: ["", "With neutral", "Without"],
      rows: [
        ["Load voltage", "stays", "shifts"],
        ["One load changes", "others keep theirs", "all others change"],
        ["Good for", "homes, offices", "motors, balanced loads"],
      ],
    },
    write: {
      steps: [
        "Draw both stars, and join n and N",
        "$I_a = \\dfrac{V_{an}}{Z_A}$, and b and c in the same way",
        "$I_n = -(I_a + I_b + I_c)$. Balanced: zero",
        "The neutral keeps each phase at its own voltage",
        "Broken: N floats. Small loads get too much voltage, big loads too little",
      ],
    },
  },
  scenes: [
    {
      id: "wire",
      title: "The fourth wire",
      lines: [
        {
          say: "Three lines bring the power. The fourth wire joins the star points of the source and of the load. It is the neutral.",
          cue: "circuit:neutral",
        },
        {
          say: "It holds both points at the same voltage. So every load gets the voltage of its own phase, and nothing else.",
          cue: "circuit:a,neutral",
          formula: "V_{AN}=V_{an}",
        },
        {
          say: "It also gives two voltages. A lamp goes between a line and the neutral, a big motor between the lines.",
          cue: "circuit:neutral,lines",
          formula:
            "230\\text{ V}\\;\\text{ and }\\;\\sqrt3\\times230\\approx400\\text{ V}",
        },
      ],
    },
    {
      id: "current",
      title: "What it carries",
      lines: [
        {
          say: "Three houses are never the same. Here are three resistors, on two hundred and thirty volts each.",
          cue: "example:load,source",
          formula: "",
        },
        {
          say: "With the neutral, these are three separate little circuits. Divide each voltage by its own impedance.",
          cue: "example:load,lines",
          formula:
            "I_a=\\dfrac{230\\angle0^\\circ}{23}=10\\angle0^\\circ\\text{ A}",
        },
        {
          say: "The other two have their own angles. For a b c that is minus and plus one hundred and twenty degrees.",
          cue: "example:b,c",
          formula: "I_b=5\\angle{-120^\\circ},\\quad I_c=4\\angle120^\\circ",
        },
        {
          say: "The neutral carries what is left over. Add them as phasors, one behind the other.",
          cue: "adding:a,b,c",
          formula: "I_n=-(I_a+I_b+I_c)",
        },
        {
          say: "They don't close, and the gap is five point six amperes. With equal loads they would close to a triangle, and the neutral would carry nothing.",
          cue: "adding:sum",
          formula: "|I_n|=|5.5-j0.87|=5.6\\text{ A}",
        },
      ],
      stop: {
        question:
          "Lines a and b each carry 8 A into equal resistors. Line c is switched off. What does the neutral carry?",
        say: "Lines a and b each carry eight amperes into equal resistors. Line c is switched off. What does the neutral carry?",
        choices: ["16 A", "8 A", "0 A", "13.9 A"],
        answer: 1,
        because:
          "$8\\angle0^\\circ + 8\\angle{-120^\\circ} = 8\\angle{-60^\\circ}$. All three together would give zero, so two of them give what c would have taken away.",
      },
    },
    {
      id: "broken",
      title: "When it breaks",
      lines: [
        {
          say: "Now the neutral breaks. The three currents still have to add up to zero, and so the star point of the load moves away. It floats.",
          cue: "triangle:good,bad",
          formula: "I_a+I_b+I_c=0",
        },
        {
          say: "This formula gives its new voltage. It is an average, and the biggest load counts most.",
          cue: "triangle:bad",
          formula: "V_N=\\dfrac{\\sum V/Z}{\\sum 1/Z}",
        },
        {
          say: "Here it moves by sixty seven volts, towards a. Phase a has the biggest load, and now it gets too little.",
          cue: "triangle:bad,a",
          formula: "V_N=67.4\\angle{-9^\\circ}\\text{ V}",
        },
        {
          say: "Phase c has the smallest load, and gets two hundred and seventy seven volts. There the lamps and televisions burn.",
          cue: "triangle:bad,c",
          formula: "|V_{cn}-V_N|=277\\text{ V}",
        },
      ],
      stop: {
        question:
          "The neutral of a street breaks. Which house gets the highest voltage?",
        choices: [
          "The one that uses the most power",
          "All get the same voltage",
          "The one closest to the transformer",
          "The one on the phase that uses the least",
        ],
        answer: 3,
        because:
          "The loads now share the line voltages like resistors in series. The biggest resistance, so the smallest load, gets the biggest part.",
      },
    },
    {
      id: "use",
      title: "With or without",
      lines: [
        {
          say: "So the neutral keeps the voltages steady when the loads differ. That is its job.",
          cue: "compare",
          formula: "",
        },
        {
          say: "Never put a fuse or a switch in the neutral alone. If it opened, the star point would float.",
          cue: "circuit:neutral",
        },
        {
          say: "A balanced load, such as a motor, needs no neutral. Its current would be zero anyway.",
          cue: "circuit:lines,load",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Draw both stars with the fourth wire.", cue: "write:1" },
        {
          say: "Each current is its own voltage over its own impedance.",
          cue: "write:2",
        },
        { say: "Add all three for the neutral, with a minus.", cue: "write:3" },
        {
          say: "Say what the neutral is for, and what happens when it floats.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amps = rand.of([
      [8, 5, 5],
      [12, 6, 4],
      [10, 7, 3],
      [6, 6, 15],
    ] as const);
    const back = sum(amps);
    const same = rand.of([5, 9, 12, 14]);
    const [ra, rb] = rand.of([
      [20, 60],
      [25, 100],
      [40, 120],
      [30, 70],
    ] as const);
    const volts = rand.of([120, 200, 240]);
    const [r, x] = rand.of([
      [6, 8],
      [12, 16],
      [8, 6],
    ] as const);
    const z = Math.hypot(r, x);
    const theta = (Math.atan2(x, r) * 180) / Math.PI;
    const all = amps[0] + amps[1] + amps[2];
    return [
      number(
        `A star load of three resistors with a neutral takes ${amps[0]} A, ${amps[1]} A and ${amps[2]} A from lines a, b and c. The voltages are balanced. How big is the neutral current, in A?`,
        back,
        "A",
        `$${amps[0]}\\angle0^\\circ + ${amps[1]}\\angle{-120^\\circ} + ${amps[2]}\\angle120^\\circ$ has the size ${tidy(back)} A.`,
        3,
      ),
      number(
        `Equal resistors in phases a and b draw ${same} A each, with a neutral. Phase c is off. How big is the neutral current, in A?`,
        same,
        "A",
        `$${same}\\angle0^\\circ + ${same}\\angle{-120^\\circ} = ${same}\\angle{-60^\\circ}$. The sum of two equal phasors $120^\\circ$ apart is as long as each of them.`,
      ),
      number(
        `The line voltage is 400 V. Phase a has a load of ${ra} Ω, phase b of ${rb} Ω, and phase c is off. Now the neutral breaks. What voltage does the load of ${rb} Ω get, in V?`,
        (400 * rb) / (ra + rb),
        "V",
        `Without the neutral both are in series between lines a and b: $400 \\times \\dfrac{${rb}}{${ra} + ${rb}} = ${tidy((400 * rb) / (ra + rb), 0)}$ V, instead of 231 V.`,
      ),
      number(
        `In a four wire system, $V_{bn} = ${volts}\\angle{-120^\\circ}$ V and $Z_B = ${r} + j${x}$ Ω. What is the angle of $I_b$, in degrees between −180 and 180?`,
        -120 - theta,
        "°",
        `$Z_B = ${z}\\angle${tidy(theta, 1)}^\\circ$ Ω, so the angle is $-120^\\circ - ${tidy(theta, 1)}^\\circ = ${tidy(-120 - theta, 1)}^\\circ$.`,
      ),
      number(
        `Three resistors in a star with a neutral take ${amps[0]} A, ${amps[1]} A and ${amps[2]} A at a phase voltage of 230 V. How much power do they take together, in kW?`,
        (230 * all) / 1000,
        "kW",
        `With the neutral, each has its full phase voltage: $230 \\times (${amps[0]} + ${amps[1]} + ${amps[2]}) = ${tidy((230 * all) / 1000)}$ kW. You measure it with three wattmeters.`,
      ),
      sort(
        rand,
        "Unbalanced star load: with the neutral, or with a broken neutral?",
        {
          "With neutral": [
            "Each load gets its own phase voltage",
            "The three currents need not add up to zero",
            "You can solve each phase alone",
          ],
          Broken: [
            "The star point of the load floats",
            "Switching one load changes the voltage of the others",
          ],
        },
        "The neutral ties the star point of the load to the source. Without it, the loads share the line voltages.",
      ),
      choice(
        rand,
        "Why should a neutral wire not have a fuse of its own?",
        [
          "If it opened, some loads would get too much voltage",
          "It carries no current, so the fuse is useless",
          "The fuse would change the phase sequence",
          "It would make the line currents bigger than needed",
        ],
        "The lines would stay live, and the star point would float. In an unbalanced system, the neutral does carry a current.",
      ),
    ];
  },
  written: [
    (rand) => {
      const volts = rand.of([120, 200, 240]);
      const ra = rand.of([10, 20, 25]);
      const loads: Complex[] = [
        [ra, 0],
        [12, 16],
        [8, -6],
      ];
      const amps = loads.map((z, i) => over(polar(volts, turns[i]), z));
      const back = plus(...amps);
      return {
        ask: `An unbalanced star load has $Z_A = ${ra}$ Ω, $Z_B = 12 + j16$ Ω and $Z_C = 8 - j6$ Ω. It is connected with a neutral wire to balanced phase voltages of ${volts} V, sequence $abc$, with $V_{an}$ at $0^\\circ$. Find the three line currents and the neutral current.`,
        guide: [
          [
            1,
            `With the neutral, each load has its own phase voltage. $I_a = \\dfrac{${volts}\\angle0^\\circ}{${ra}} = ${asAngle(sizeOf(amps[0]), 0)}$ A`,
          ],
          [
            1,
            `$I_b = \\dfrac{${volts}\\angle{-120^\\circ}}{20\\angle53.1^\\circ} = ${asAngle(sizeOf(amps[1]), angleOf(amps[1]))}$ A`,
          ],
          [
            1,
            `$I_c = \\dfrac{${volts}\\angle120^\\circ}{10\\angle{-36.9^\\circ}} = ${asAngle(sizeOf(amps[2]), angleOf(amps[2]))}$ A`,
          ],
          [
            1,
            `$I_n = -(I_a + I_b + I_c) = ${asAngle(sizeOf(back), angleOf(back) + 180)}$ A`,
          ],
        ],
        figure: {
          label: "The star source and the star load, joined by four wires.",
          draw: threePhase({ neutral: true, loads: ["Z_A", "Z_B", "Z_C"] }),
        },
      };
    },
    () => ({
      ask: "What is the neutral wire for in the distribution of three phase power? What happens to an unbalanced star load when it breaks?",
      guide: [
        [
          1,
          "It joins the star points of source and load, so that each load keeps its own phase voltage, whatever the others do. It also allows two voltages, such as 230 V and 400 V",
        ],
        [
          1,
          "It carries the current that is left over: $I_n = -(I_a + I_b + I_c)$, zero for a balanced load",
        ],
        [
          1,
          "Broken: the star point of the load floats. Phases with a small load get too much voltage and can burn, phases with a big load get too little",
        ],
      ],
      figure: {
        label:
          "The star point of the load has moved to N. The load voltages are no longer equal.",
        draw: triangle,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "539e3e6b-7181-43d0-9915-b9f3591925ec",
      "847a8cef-9b0b-41f2-91d7-c0c080ff17e4",
      "85aa80ce-3b9c-475e-9905-7cbaf2982e0e",
      "b671bf2b-1892-4aac-88aa-bcd9afe6f0f6",
      "b1f5c601-d341-4f54-9e35-681423f65d61",
    ],
  },
};
export default lesson;
