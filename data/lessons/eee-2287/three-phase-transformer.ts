import {
  arrow,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, around, tidy, winding } from "./parts";

type Point = [number, number];

/** A coil on a straight wire between any two points, with four turns. */
const coilOn = ([x1, y1]: Point, [x2, y2]: Point, look: Look = {}): Draw => {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const body = Math.min(88, long * 0.7);
  const at = (way: number) =>
    `${tidy(x1 + ((x2 - x1) * way) / long)} ${tidy(y1 + ((y2 - y1) * way) / long)}`;
  const start = (long - body) / 2;
  const turns = [1, 2, 3, 4]
    .map((i) => {
      const r = tidy(body / 8);
      return `A${r} ${r} 0 0 1 ${at(start + (body * i) / 4)}`;
    })
    .join("");
  return path(`M${x1} ${y1}L${at(start)}${turns}L${x2} ${y2}`, look);
};

/** The three ends of a star or the three corners of a delta. */
const corners = (x: number, y: number, r: number) =>
  [90, 330, 210].map((degrees) => around(x, y, r, degrees));

/** A star or a delta as a small sign. */
const sign = (x: number, y: number, star: boolean, look: Look): Draw => {
  const [a, b, c] = corners(x, y, 62);
  return star
    ? [
        path(`M${a}L${x} ${y}L${b}M${x} ${y}L${c}`.replaceAll(",", " "), look),
        dot(x, y, look),
      ]
    : path(`M${a}L${b}L${c}z`.replaceAll(",", " "), look);
};

const [starA, starB, starC] = corners(165, 215, 130);
const [deltaA, deltaB, deltaC] = corners(505, 225, 135);
const [openA, openB, openC] = corners(320, 230, 180);

/** The four connections, the first side on the left of each pair. */
const ways: [part: string, name: string, x: number, y: number][] = [
  ["yy", "star star", 80, 80],
  ["dd", "delta delta", 430, 80],
  ["yd", "star delta", 80, 290],
  ["dy", "delta star", 430, 290],
];
const four: Draw = ways.map(([part, name, x, y]) => [
  sign(x, y, part[0] === "y", { part }),
  sign(x + 180, y, part[1] === "y", { part, tone: "action" }),
  arrow(x + 74, y - 20, x + 106, y - 20, { part }),
  text(x + 90, y + 78, name, { part }),
]);

const lesson: Lesson = {
  id: "three-phase-transformer",
  course: "EEE 2287",
  title: "Three phase transformers and their connections",
  topics: ["Single and three phase transformer"],
  before: { topics: ["Transformers"] },
  asked:
    "The final of 2016 gave three parts of 4 marks to it: the ways to connect, and two delta star problems. In 2019 the good and bad sides came for half a part. Class tests have not asked it so far.",
  recap: "write",
  stages: {
    bank: {
      label:
        "Three single phase transformers side by side, for the phases A, B and C.",
      draw: ["A", "B", "C"].map((name, i) => {
        const x = 30 + i * 220;
        return [
          path(`M${x} 100h180v230h-180zM${x + 55} 155h70v120h-70z`, {
            part: "core",
          }),
          winding(x, x + 55, 165, 265, 5, { part: "coils" }),
          winding(x + 125, x + 180, 180, 250, 3, {
            part: "coils",
            tone: "action",
          }),
          text(x + 90, 60, name, { part: "names" }),
        ];
      }),
    },
    core: {
      label:
        "One iron core with three limbs. Each limb carries a first and a second coil. The flux that goes up in one limb comes down in the others.",
      draw: [
        path("M60 60H620V380H60zM140 120H300V320H140zM380 120H540V320H380z", {
          part: "core",
        }),
        [60, 300, 540].map((x, i) => [
          winding(x, x + 80, 128, 212, 5, { part: "coils" }),
          winding(x, x + 80, 236, 312, 3, { part: "coils", tone: "action" }),
          text(x + 40, 26, "ABC"[i], { part: "names" }),
        ]),
        text(220, 170, "first", { part: "coils" }),
        text(220, 274, "second", { part: "coils", tone: "action" }),
        path("M100 350V90H332V350H100M580 350V90H348V350H580", {
          part: "flux",
          only: true,
          moves: true,
        }),
      ],
    },
    against: {
      head: ["", "One unit", "Bank of three"],
      rows: [
        ["Iron, size, price", "Less", "More"],
        ["Losses", "Lower", "Higher"],
        ["One phase burns", "All is out", "Change one"],
        ["Spare", "A whole unit", "A small unit"],
        ["Transport", "Heavy", "Easy"],
      ],
    },
    joins: {
      label:
        "Three coils in star, joined at the neutral N, and three coils in delta, joined in a ring. The line voltage, the coil voltage and the currents are marked.",
      draw: [
        [starA, starB, starC].map((end) =>
          coilOn(end, [165, 215], { part: "star" }),
        ),
        dot(165, 215, { part: "star" }),
        text(165, 250, "N", { part: "star" }),
        arrow(165, 24, 165, 82, { part: "star" }),
        line(starB[0], starB[1], starB[0] + 30, starB[1] + 17, {
          part: "star",
        }),
        line(starC[0], starC[1], starC[0] - 30, starC[1] + 17, {
          part: "star",
        }),
        text(146, 50, "I_L", { part: "star", at: "end" }),
        text(134, 146, "V_{ph}", { part: "star", at: "end" }),
        line(...starA, ...starB, {
          part: "star",
          tone: "action",
          dashed: true,
        }),
        text(246, 176, "V_L", { part: "star", tone: "action", at: "start" }),
        text(165, 366, "star", { part: "star" }),
        coilOn(deltaA, deltaB, { part: "delta" }),
        coilOn(deltaB, deltaC, { part: "delta" }),
        coilOn(deltaC, deltaA, { part: "delta" }),
        arrow(505, 24, 505, 86, { part: "delta" }),
        line(deltaB[0], deltaB[1], deltaB[0] + 30, deltaB[1] + 17, {
          part: "delta",
        }),
        line(deltaC[0], deltaC[1], deltaC[0] - 30, deltaC[1] + 17, {
          part: "delta",
        }),
        text(486, 50, "I_L", { part: "delta", at: "end" }),
        text(420, 176, "I_{ph}", { part: "delta", at: "end" }),
        text(596, 176, "V_L", { part: "delta", tone: "action", at: "start" }),
        text(505, 366, "delta", { part: "delta" }),
      ],
    },
    sum: {
      steps: [
        "Delta coil: 6600 V, $15/\\sqrt 3 = 8.66$ A",
        "Star coil: $400/\\sqrt 3 = 231$ V",
        "Ratio of the turns: $6600/231 = 28.6$",
        "Star coil: $28.6 \\times 8.66 = 248$ A",
        "$S = \\sqrt 3 \\times 6600 \\times 15 = 171$ kVA",
      ],
    },
    four: {
      label:
        "The four connections as pairs of signs: star star, delta delta, star delta and delta star.",
      draw: four,
    },
    shift: {
      label:
        "Arrows for a star. The line voltage is the sum of one coil voltage and the reversed next one. It is thirty degrees ahead of the coil voltage.",
      draw: [
        arrow(330, 370, ...around(330, 370, 185, 90), { part: "coil" }),
        text(352, 200, "coil voltage", { part: "coil", at: "start" }),
        arrow(330, 370, ...around(330, 370, 185, 150), { part: "next" }),
        text(150, 300, "−V_b", { part: "next", at: "end" }),
        path(
          `M${around(330, 370, 185, 90).join(" ")}L${around(330, 370, 320, 120).join(" ")}L${around(330, 370, 185, 150).join(" ")}`,
          { part: "line next", dashed: true },
        ),
        arrow(330, 370, ...around(330, 370, 320, 120), {
          part: "line",
          tone: "action",
        }),
        text(170, 60, "line voltage", { part: "line", tone: "action" }),
        arc(330, 370, 84, 90, 120, { part: "angle", tone: "action" }),
        text(350, 296, "30°", { part: "angle", tone: "action", at: "start" }),
      ],
    },
    open: {
      label:
        "A delta with one coil taken out. The two coils that are left carry the full line current.",
      draw: [
        coilOn(openC, openA, { part: "coils" }),
        coilOn(openA, openB, { part: "coils" }),
        line(openC[0], openC[1], openB[0], openB[1], {
          part: "gone",
          dashed: true,
        }),
        text(320, 356, "taken out", { part: "gone" }),
        [openA, openB, openC].map(([x, y]) => dot(x, y, { part: "coils" })),
        line(320, 50, 320, 6, { part: "coils" }),
        line(openB[0], 320, 660, 320, { part: "coils" }),
        arrow(20, 320, 156, 320, { part: "current", tone: "action" }),
        text(80, 284, "I_L", { part: "current", tone: "action" }),
        text(214, 164, "I_L", { part: "current", tone: "action", at: "end" }),
        text(560, 150, "57.7%", { part: "share", tone: "action" }),
      ],
    },
    uses: {
      head: ["Connection", "Where it is used"],
      rows: [
        ["Star star", "Small units, high voltage"],
        ["Delta delta", "Big current, low voltage"],
        ["Star delta", "Step down, end of a long line"],
        ["Delta star", "Step up, and supply for homes"],
      ],
    },
    write: {
      steps: [
        "One unit: less iron. Bank: easy spare",
        "Star: $V_L = \\sqrt 3\\,V_{ph}$, $I_L = I_{ph}$",
        "Delta: $V_L = V_{ph}$, $I_L = \\sqrt 3\\,I_{ph}$",
        "Turns ratio: only from coil to coil",
        "$S = \\sqrt 3\\,V_LI_L$ on both sides",
        "Open delta: 57.7% of the power",
      ],
    },
  },
  scenes: [
    {
      id: "core",
      title: "Three units or one",
      lines: [
        {
          say: "The grid has three phases. One way to change its voltage is a bank: three single phase transformers, side by side.",
          cue: "bank",
        },
        {
          say: "The other way is one core with three limbs. Each limb carries both coils of one phase.",
          cue: "core:coils,names",
        },
        {
          say: "The three fluxes always add up to zero. What goes up in one limb comes down in the others, so no other way back is needed.",
          cue: "core:flux,core",
          formula: "\\Phi_A + \\Phi_B + \\Phi_C = 0",
        },
        {
          say: "That is why one unit is smaller and cheaper than three. It also loses less.",
          cue: "against:2",
          formula: "",
        },
        {
          say: "But if one phase burns, the whole unit is out. In a bank, you change one small unit.",
          cue: "against:5",
        },
      ],
    },
    {
      id: "join",
      title: "Star and delta",
      lines: [
        {
          say: "On each side, the three coils are joined in star or in delta. In a star, one end of every coil goes to the neutral.",
          cue: "joins:star",
        },
        {
          say: "So the line voltage is root three times the coil voltage. The current is the same in line and coil.",
          cue: "joins:star",
          formula: "V_L = \\sqrt 3\\,V_{ph} \\qquad I_L = I_{ph}",
        },
        {
          say: "In a delta, the coils make a ring. Each one gets the full line voltage, but the line current is root three times the coil current.",
          cue: "joins:delta",
          formula: "V_L = V_{ph} \\qquad I_L = \\sqrt 3\\,I_{ph}",
        },
      ],
      stop: {
        question:
          "A delta star transformer has 30 times more turns on the delta side. That side gets 6600 V. What is the line voltage of the star side?",
        say: "A delta star transformer has thirty times more turns on the delta side. That side gets six thousand six hundred volts. What is the line voltage of the star side?",
        choices: ["220 V", "381 V", "127 V", "660 V"],
        answer: 1,
        because:
          "A delta coil gets 6600 V, so a star coil gives $6600/30 = 220$ V. Between two lines that is $220\\sqrt 3 = 381$ V.",
      },
    },
    {
      id: "sum",
      title: "A delta star problem",
      lines: [
        {
          say: "A delta star transformer for sixty six hundred to four hundred volts takes fifteen amps from the line. A delta coil gets this current over root three.",
          text: "A delta star transformer for 6600/400 V takes 15 A from the line. A delta coil gets this current over $\\sqrt 3$.",
          cue: "sum:1",
        },
        {
          say: "A star coil gets the voltage over root three. Now you know both coils, and the ratio of their turns.",
          cue: "sum:3",
        },
        {
          say: "The ratio gives the current of the star coil. That is the line current too.",
          cue: "sum:4",
        },
        {
          say: "The volt amps are the same on both sides. Times the power factor, they give the output without losses.",
          cue: "sum:5",
          formula: "P = \\sqrt 3\\,V_LI_L\\cos\\varphi",
        },
      ],
    },
    {
      id: "four",
      title: "Four ways to connect",
      lines: [
        {
          say: "Star star needs the least insulation, because its coils get less voltage. But an uneven load upsets them.",
          cue: "four:yy",
        },
        {
          say: "Delta delta suits big currents at a low voltage. It has no neutral.",
          cue: "four:dd",
        },
        {
          say: "Star delta steps the voltage down at the end of a long line.",
          cue: "four:yd",
        },
        {
          say: "Delta star steps it up at the power station. It also feeds our homes, because the star has a neutral.",
          cue: "four:dy",
        },
        {
          say: "In a star, the line voltage is thirty degrees ahead of the coil. So star delta and delta star shift the lines by thirty degrees. They can't run in parallel with star star.",
          cue: "shift:coil,line,angle",
        },
      ],
    },
    {
      id: "open",
      title: "Two out of three",
      lines: [
        {
          say: "Take one unit out of a delta delta bank. The other two still hold all three voltages. This is the open delta, or V connection.",
          cue: "open:coils,gone",
        },
        {
          say: "But now a coil carries the whole line current. So the bank gives only fifty seven point seven percent of its power.",
          text: "But now a coil carries the whole line current. So the bank gives only 57.7% of its power.",
          cue: "open:coils,current,share",
          formula: "\\dfrac{\\sqrt 3\\,VI}{3\\,VI} = 57.7\\%",
        },
      ],
      stop: {
        question:
          "A delta delta bank has three units of 100 kVA. One fails. How much load can the other two carry together?",
        say: "A delta delta bank has three units of a hundred kilovolt amperes. One fails. How much load can the other two carry together?",
        choices: ["200 kVA", "173 kVA", "150 kVA", "100 kVA"],
        answer: 1,
        because:
          "57.7% of 300 kVA is 173 kVA. It is less than 200, because the current in each coil is not in step with its voltage.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the good and bad sides, compare one unit with a bank of three.",
          cue: "write:1",
        },
        {
          say: "For the methods, sketch all four connections, and give each one a use.",
          cue: "uses",
        },
        {
          say: "In a problem, change the line values to coil values first. The ratio of the turns only holds there.",
          cue: "write:4",
        },
        {
          say: "And remember the open delta, with its fifty seven point seven percent.",
          text: "And remember the open delta, with its 57.7%.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [high, turns] = rand.of([
      [6600, 30],
      [4800, 20],
      [6000, 25],
      [9600, 40],
    ]);
    const low = high / turns;
    const line1 = rand.of([9, 12, 18, 24]);
    const unit = rand.of([50, 75, 150, 200]);
    const r1 = rand.of([1.5, 2, 2.5]);
    const eta = rand.of([95, 95.5, 96]);
    const copper = 3 * 100 * r1 + 3 * 150 * 150 * 0.01;
    const all = (80000 * 100) / eta - 80000;
    return [
      number(
        `A delta star transformer has ${turns} times more turns in a delta coil than in a star coil. The delta side gets ${high} V. How big is the line voltage of the star side?`,
        low * Math.sqrt(3),
        "V",
        `A delta coil gets the full ${high} V. So a star coil gives $${high}/${turns} = ${low}$ V, and between two lines it is $${low}\\sqrt 3 = ${tidy(low * Math.sqrt(3), 0)}$ V.`,
      ),
      number(
        `The delta side of a transformer takes ${line1} A from each line. How big is the current in one of its coils?`,
        line1 / Math.sqrt(3),
        "A",
        `In a delta $I_{ph} = I_L/\\sqrt 3 = ${line1}/\\sqrt 3 = ${tidy(line1 / Math.sqrt(3), 2)}$ A. Two coils share the current of a line.`,
      ),
      sort(
        rand,
        "One three phase unit, or a bank of three?",
        {
          "One unit": ["It needs less iron", "It has the lower price and loss"],
          "Bank of three": [
            "A small spare is enough",
            "It can go on with two thirds of its coils",
          ],
        },
        "One unit is better for the money. A bank is better when something fails.",
      ),
      sort(
        rand,
        "Which connection fits?",
        {
          "Star delta": ["Down from 132 kV at the end of a long line"],
          "Delta star": [
            "Up from the generator of a power station",
            "To the homes of a street, with a neutral",
          ],
          "Delta delta": ["A furnace: low voltage, very big current"],
        },
        "The star goes on the side with the high voltage, because its coils get less of it. For homes, the star is there for its neutral.",
      ),
      number(
        `Each unit of a delta delta bank has ${unit} kVA. One is taken out for repair. How much load can the open delta carry?`,
        unit * Math.sqrt(3),
        "kVA",
        `$\\sqrt 3 \\times ${unit} = ${tidy(unit * Math.sqrt(3))}$ kVA, or 57.7% of $3 \\times ${unit}$.`,
      ),
      number(
        `A delta star transformer gives 80 kW with an efficiency of ${eta}%. Each delta coil has ${r1} Ω and carries 10 A. Each star coil has 0.01 Ω and carries 150 A. How big is the iron loss, in watts?`,
        all - copper,
        "W",
        `All losses: $80000/${eta / 100} - 80000 = ${tidy(all, 0)}$ W. Copper, three coils on each side: $3 \\times 10^2 \\times ${r1} + 3 \\times 150^2 \\times 0.01 = ${tidy(copper, 0)}$ W. The iron loss is the rest, ${tidy(all - copper, 0)} W.`,
      ),
      choice(
        rand,
        "A star star and a delta star transformer have the same voltages on both sides. Why can't they run in parallel?",
        [
          "Their line voltages are 30° apart, so a big current flows between them",
          "Their frequencies differ, so the voltages drift apart",
          "A star has a neutral, and the current would only flow there",
          "A delta gives a higher line voltage, so it would take all the load",
        ],
        "The size of the voltages agrees, but not their angle. The difference of the two drives a current through both transformers.",
      ),
    ];
  },
  written: [
    (rand) => {
      const high = rand.of([6000, 6600, 9900]);
      const amps = rand.of([6, 8, 12]);
      const factor = rand.of([0.8, 0.85, 0.9]);
      const size = Math.sqrt(3) * high * amps;
      const out = size / (Math.sqrt(3) * 400);
      return {
        ask: `A three phase transformer for ${high}/400 V is joined in delta on the high side and in star on the low side. It takes ${amps} A from each line, and its load has a power factor of ${factor} lagging. Leave out the losses. Find the current in a coil of each side, and the power output.`,
        guide: [
          [
            1,
            `Delta coil: $I_{ph} = ${amps}/\\sqrt 3 = ${tidy(amps / Math.sqrt(3), 2)}$ A, at ${high} V`,
          ],
          [
            1,
            `Star coil: $V_{ph} = 400/\\sqrt 3 = 231$ V, so the ratio of the turns is $${high}/231 = ${tidy(high / (400 / Math.sqrt(3)))}$`,
          ],
          [
            1,
            `Its current: $${tidy(high / (400 / Math.sqrt(3)))} \\times ${tidy(amps / Math.sqrt(3), 2)} = ${tidy(out, 0)}$ A`,
          ],
          [
            1,
            `Output: $\\sqrt 3 \\times ${high} \\times ${amps} \\times ${factor} = ${tidy((size * factor) / 1000)}$ kW`,
          ],
        ],
      };
    },
    () => ({
      ask: "Sketch the four ways to connect a three phase transformer, and give a use of each. Then name two advantages and two disadvantages of one three phase unit against three single phase units.",
      guide: [
        [
          1,
          "Sketches of star star, delta delta, star delta and delta star, with the first side on the left",
        ],
        [
          1,
          "Star star: small units for high voltage. Delta delta: big currents. Star delta: step down at the end of a line. Delta star: step up, and supply with a neutral",
        ],
        [1, "Good: less iron and a lower price, smaller, lower losses"],
        [
          1,
          "Bad: a fault in one phase takes the whole unit out, the spare is a whole unit, and it is heavy to move",
        ],
      ],
      figure: {
        label: "Star star, delta delta, star delta and delta star.",
        draw: four,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "efeb277e-9967-4a07-b507-c43e3685ed48",
      "5bb3f6d5-732d-4749-bdd0-a049d1004ab0",
      "f44a8824-28eb-47de-889e-47405706ad5f",
      "4961d679-5f3e-4948-aab3-1628c837a2ee",
    ],
  },
};
export default lesson;
