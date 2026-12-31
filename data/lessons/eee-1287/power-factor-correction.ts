import { arrow, circle, dot, line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, capacitor, mains, phasor, tidy } from "./parts-eee1287-b";

/** A motor on a line, with a capacitor beside it. */
const plant = (volts: string, farad: string): Draw => [
  mains(124, 90, 240, volts, { part: "source" }),
  line(124, 90, 540, 90),
  line(124, 330, 540, 330),
  dot(350, 90),
  dot(350, 330),
  capacitor(350, 90, 240, farad, {
    down: true,
    part: "capacitor",
    tone: "action",
  }),
  line(540, 90, 540, 170, { part: "motor" }),
  circle(540, 210, 40, "M", { part: "motor" }),
  line(540, 250, 540, 330, { part: "motor" }),
  arrow(180, 90, 255, 90, { part: "line" }),
  text(220, 54, "I", { part: "line" }),
  arrow(410, 90, 480, 90, { part: "motor" }),
  text(446, 54, "I_M", { part: "motor" }),
  arrow(350, 100, 350, 150, { part: "capacitor", tone: "action" }),
  text(334, 134, "I_C", { part: "capacitor", tone: "action", at: "end" }),
];

/** The triangle before and after. The capacitor takes the piece on the right. */
function shrink(
  p: number,
  before: number,
  after: number,
  names: string[],
): Draw {
  const scale = Math.min(270 / p, 310 / before);
  const [x, y] = [120, 365];
  const right = x + p * scale;
  const [high, low] = [y - before * scale, y - after * scale];
  return [
    arrow(x, y, right, y, { part: "p" }),
    arrow(right, y, right, high, { part: "before" }),
    arrow(x, y, right, high, { part: "before" }),
    arrow(x, y, right, low, { part: "after", tone: "action" }),
    line(right, high, right + 40, high, {
      part: "capacitor",
      dashed: true,
      tone: "soft",
    }),
    line(right, low, right + 40, low, {
      part: "capacitor",
      dashed: true,
      tone: "soft",
    }),
    arrow(right + 40, high, right + 40, low, {
      part: "capacitor",
      tone: "action",
    }),
    text((x + right) / 2, y + 34, names[0], { part: "p" }),
    text((x + right) / 2 - 26, (y + high) / 2 - 16, names[1], {
      part: "before",
      at: "end",
    }),
    text(right + 20, (y + low) / 2 + 4, names[2], {
      part: "after",
      tone: "action",
      at: "start",
    }),
    text(right + 60, (high + low) / 2, names[3], {
      part: "capacitor",
      tone: "action",
      at: "start",
    }),
  ];
}

const lesson: Lesson = {
  id: "power-factor-correction",
  course: "EEE 1287",
  title: "Correcting a low power factor",
  topics: ["Power factor correction"],
  asked:
    "In four of nine finals, for 2 to 5 marks: why a low power factor is bad and how to improve it. One final asked for the capacitance, and a class test in 2025 for the methods.",
  recap: "write",
  stages: {
    currents: {
      label:
        "Two currents to scale for the same real power, with the voltage to the right. With a power factor of one, 20.9 amperes lie along the voltage. With 0.6 lagging the current is 34.8 amperes, 53 degrees below. Its useful part is the same 20.9 amperes.",
      draw: [
        phasor(110, 50, 440, 0, "V", { part: "v" }),
        arrow(110, 78, 319, 78, { part: "useful", tone: "action" }),
        text(340, 90, "20.9 A", {
          part: "useful",
          tone: "action",
          at: "start",
        }),
        arrow(110, 78, 318.8, 356.4, { part: "real" }),
        text(190, 236, "34.8 A", { part: "real", at: "end" }),
        line(319, 110, 319, 356.4, { part: "extra", dashed: true }),
        text(340, 230, "only swings", { part: "extra", at: "start" }),
        arc(110, 78, 64, 0, -53.1, { part: "angle" }),
        text(196, 122, "θ", { part: "angle" }),
      ],
    },
    bad: {
      points: [
        "More current for the same work",
        "More loss in the lines, $I^2R$",
        "Bigger wires, switches, transformers and generators",
        "The voltage falls more along the line",
        "Many suppliers charge extra for it",
      ],
    },
    plant: {
      label:
        "A source feeds a motor. A capacitor lies beside the motor, across the same two wires. The line carries I, the motor I M, and the capacitor I C.",
      draw: plant("230 V", "C"),
    },
    arrows: {
      label:
        "The currents to scale. The motor's 34.8 amperes point down to the right. The capacitor's 21.7 amperes go straight up from its tip. The line current that is left is 21.7 amperes, only 16 degrees below the voltage.",
      draw: [
        phasor(110, 50, 440, 0, "V", { part: "v" }),
        arrow(110, 70, 318.8, 348.4, { part: "motor" }),
        text(190, 236, "I_M", { part: "motor", at: "end" }),
        arrow(318.8, 348.4, 318.8, 130.9, {
          part: "capacitor",
          tone: "action",
        }),
        text(340, 250, "I_C", {
          part: "capacitor",
          tone: "action",
          at: "start",
        }),
        arrow(110, 70, 318.8, 130.9, { part: "line" }),
        text(340, 132, "I", { part: "line", at: "start" }),
        text(450, 200, "I_M = 34.8 A", { part: "motor", at: "start" }),
        text(450, 250, "I_C = 21.7 A", {
          part: "capacitor",
          tone: "action",
          at: "start",
        }),
        text(450, 132, "I = 21.7 A", { part: "line", at: "start" }),
      ],
    },
    triangle: {
      label:
        "Power triangles to scale. The real power of 4.8 kilowatts stays. Before, the apparent power is 8 kVA. The capacitor takes 5 kvar off the reactive power, and 5 kVA are left.",
      draw: shrink(4.8, 6.4, 1.4, [
        "P = 4.8 kW",
        "8 kVA",
        "1.4 kvar",
        "Q_C = 5 kvar",
      ]),
    },
    ways: {
      points: [
        "Capacitors beside the load: cheap, no moving parts, the usual way",
        "Synchronous condenser: a synchronous motor without load, with extra field current. It can be adjusted",
        "Phase advancer: a small machine on the shaft of an induction motor",
        "Don't run motors almost empty, or far too big",
      ],
    },
    write: {
      steps: [
        "Low power factor: large I, more loss, bigger equipment",
        "Capacitor in parallel, near the load. P stays",
        "$Q_1 = P\\tan\\theta_1$, $Q_2 = P\\tan\\theta_2$",
        "$Q_C = Q_1 - Q_2$",
        "$C = \\dfrac{Q_C}{\\omega V_{rms}^2}$",
      ],
    },
  },
  scenes: [
    {
      id: "bad",
      title: "What is bad about it?",
      lines: [
        {
          say: "A workshop needs four point eight kilowatts at two hundred and thirty volts. With a power factor of one, that is twenty one amperes.",
          text: "A workshop needs 4.8 kW at 230 V. With a power factor of 1, that is about 21 A.",
          cue: "currents:v,useful",
          formula:
            "I = \\dfrac{P}{V\\cos\\theta} = \\dfrac{4800}{230} = 20.9\\text{ A}",
        },
        {
          say: "But its motors contain coils, and their power factor is only zero point six. Now it draws almost thirty five amperes.",
          cue: "currents:v,real,angle",
          formula: "I = \\dfrac{4800}{230 \\times 0.6} = 34.8\\text{ A}",
        },
        {
          say: "The work is the same. The rest of the current only swings back and forth. But the wires have to carry it.",
          cue: "currents:useful,extra",
        },
        {
          say: "The heat in the wires grows with the square of the current. Here it is almost three times as much.",
          cue: "bad:2",
          formula: "\\left(\\dfrac{34.8}{20.9}\\right)^2 = 2.8",
        },
        {
          say: "Everything has to be bigger, the voltage falls more, and the electricity company asks for extra money.",
          cue: "bad:5",
          formula: "",
        },
      ],
      stop: {
        question:
          "The power factor of a load falls from 1 to 0.5, and its real power stays. What happens to the loss in the line?",
        say: "The power factor of a load falls from one to one half, and its real power stays. What happens to the loss in the line?",
        choices: [
          "It stays, because P stays",
          "It becomes twice as large",
          "It becomes half as large",
          "It becomes four times as large",
        ],
        answer: 3,
        because:
          "The current doubles, because $I = P/(V\\cos\\theta)$. The loss goes with $I^2$, and $2^2 = 4$.",
      },
    },
    {
      id: "idea",
      title: "Put a capacitor beside it",
      lines: [
        {
          say: "The coil in the motor takes energy just when a capacitor gives it back. So let the two swing it between them.",
          cue: "plant:capacitor,motor",
        },
        {
          say: "The capacitor goes in parallel, near the motor. In series, it would change the voltage of the motor.",
          cue: "plant:capacitor",
        },
        {
          say: "The motor notices nothing. It keeps its voltage, its current and its power.",
          cue: "plant:motor",
        },
        {
          say: "But the current of the capacitor points up, against the lagging part. The line now carries much less.",
          cue: "arrows:motor,capacitor,line",
          formula: "\\mathbf I = \\mathbf I_M + \\mathbf I_C",
        },
      ],
    },
    {
      id: "size",
      title: "How large?",
      lines: [
        {
          say: "Use the power triangle. The real power P stays. Before, the reactive power is P times the tangent, sine over cosine.",
          cue: "triangle:p,before",
          formula: "Q_1 = 4.8 \\times \\dfrac{0.8}{0.6} = 6.4\\text{ kvar}",
        },
        {
          say: "Then the one you want to have. Our goal is a power factor of zero point nine six.",
          cue: "triangle:p,after",
          formula: "Q_2 = 4.8 \\times \\dfrac{0.28}{0.96} = 1.4\\text{ kvar}",
        },
        {
          say: "The capacitor has to bring the difference: five kilovars.",
          cue: "triangle:capacitor",
          formula: "Q_C = 6.4 - 1.4 = 5\\text{ kvar}",
        },
        {
          say: "The reactive power of a capacitor is omega C times the voltage squared. Solve that for C.",
          cue: "plant:capacitor,source",
          formula: "C = \\dfrac{5000}{314 \\times 230^2} = 301\\ \\mu\\text{F}",
        },
      ],
      stop: {
        question:
          "A load takes 12 kW and 9 kvar, lagging. How much must a capacitor bring for a power factor of 1?",
        say: "A load takes twelve kilowatts and nine kilovars, lagging. How much must a capacitor bring for a power factor of one?",
        choices: ["12 kvar", "9 kvar", "15 kvar", "3 kvar"],
        answer: 1,
        because:
          "A power factor of 1 means no reactive power at all, so the capacitor brings all 9 kvar. The apparent power falls from 15 to 12 kVA.",
      },
    },
    {
      id: "ways",
      title: "The methods",
      lines: [
        {
          say: "Capacitors are the usual way. They are cheap, need little care, and lose almost nothing.",
          cue: "ways:1",
          formula: "",
        },
        {
          say: "A large plant can use a synchronous condenser. That is a synchronous motor without a load. With a strong field, it takes a leading current.",
          cue: "ways:2",
        },
        {
          say: "A phase advancer does it for one big induction motor. And motors that run almost empty should be replaced.",
          cue: "ways:4",
        },
        {
          say: "But don't take too much. Beyond a power factor of one, the current leads, and it grows again.",
          cue: "arrows:capacitor,line",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say first why a low power factor is bad.",
          cue: "write:1",
        },
        {
          say: "Draw the capacitor beside the load, and both triangles.",
          cue: "write:2",
        },
        {
          say: "Find the reactive power before and after.",
          cue: "write:3",
        },
        {
          say: "The difference is for the capacitor. Divide it by omega and the RMS voltage squared.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p = rand.of([6, 9, 12]);
    const [before, tan] = rand.of([
      [0.6, 4 / 3],
      [0.8, 0.75],
      [0.5, Math.sqrt(3)],
    ]);
    const qc = rand.of([2, 4, 8]);
    const volts = rand.of([230, 400]);
    const c = (qc * 1000) / (314 * volts ** 2);
    const kw = rand.of([2, 3, 5]);
    const factor = rand.of([0.5, 0.7, 0.8]);
    const [real, first, second] = rand.of([
      [12, 16, 5],
      [24, 18, 7],
      [15, 20, 8],
    ]);
    return [
      number(
        `A load takes ${p} kW at a power factor of ${before} lagging. How big is its reactive power, in kvar?`,
        p * tan,
        "kvar",
        `$\\tan\\theta = ${tidy(tan, 3)}$ for $\\cos\\theta = ${before}$, so $Q = ${p} \\times ${tidy(tan, 3)} = ${tidy(p * tan)}$ kvar.`,
      ),
      number(
        `${kw} kW are needed at 230 V, with a power factor of ${factor}. How big is the current, in A?`,
        (kw * 1000) / (230 * factor),
        "A",
        `$I = \\dfrac{P}{V\\cos\\theta} = \\dfrac{${kw * 1000}}{230 \\times ${factor}} = ${tidy((kw * 1000) / (230 * factor), 1)}$ A.`,
      ),
      number(
        `A load takes ${real} kW and ${first} kvar, lagging. A capacitor takes the reactive power down to ${second} kvar. How big is the new power factor?`,
        real / Math.hypot(real, second),
        "",
        `$|S| = \\sqrt{${real}^2 + ${second}^2} = ${tidy(Math.hypot(real, second))}$ kVA, and $${real}/${tidy(Math.hypot(real, second))} = ${tidy(real / Math.hypot(real, second), 3)}$. The real power doesn't change.`,
      ),
      number(
        `A capacitor has to bring ${qc} kvar at ${volts} V (RMS) and 50 Hz. How big is it, in µF?`,
        c * 1e6,
        "µF",
        `$C = \\dfrac{Q_C}{\\omega V^2} = \\dfrac{${qc * 1000}}{314 \\times ${volts}^2} = ${tidy(c * 1e6, 1)}$ µF.`,
      ),
      choice(
        rand,
        "A capacitor is put beside a motor to correct its power factor. Which of these becomes smaller?",
        [
          "The current in the supply line",
          "The current in the motor",
          "The real power of the motor",
          "The voltage across the motor",
        ],
        "The motor doesn't notice the capacitor. Only the line before both of them is relieved.",
      ),
      order(
        rand,
        "Find the capacitor for a better power factor. Put the steps in order.",
        [
          "Get $\\theta_1$ and $\\theta_2$ from the old and the new power factor",
          "Find the two reactive powers, $P\\tan\\theta_1$ and $P\\tan\\theta_2$",
          "Subtract them to get $Q_C$",
          "Divide by $\\omega V^2$",
        ],
        "The real power is the same in both triangles. That is what connects them.",
      ),
      sort(
        rand,
        "A low lagging power factor: does it help or make it worse?",
        {
          "Raises it": [
            "Capacitors beside the motors",
            "A synchronous motor with a strong field",
            "A phase advancer on a big induction motor",
          ],
          "Lowers it": [
            "Motors that run almost without load",
            "More coils beside the load",
          ],
        },
        "Whatever takes a leading current helps. An almost empty motor still needs its whole magnetizing current.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q1, q2, before, after] = rand.of([
        [12, 16, 5, 0.6, 0.923],
        [24, 32, 7, 0.6, 0.96],
        [24, 18, 7, 0.8, 0.96],
      ]);
      const volts = rand.of([230, 400]);
      const qc = q1 - q2;
      const c = tidy(((qc * 1000) / (314 * volts ** 2)) * 1e6, 0);
      const [s1, s2] = [Math.hypot(p, q1), Math.hypot(p, q2)];
      return {
        ask: `A load takes ${p} kW at ${volts} V (RMS), 50 Hz, with a power factor of ${before} lagging. Find the capacitor in parallel that raises it to ${after} lagging. How large is the line current before and after? Draw the power triangles.`,
        guide: [
          [
            1,
            `$Q_1 = ${p}\\tan(\\cos^{-1}${before}) = ${q1}$ kvar and $Q_2 = ${p}\\tan(\\cos^{-1}${after}) = ${q2}$ kvar`,
          ],
          [1, `$Q_C = ${q1} - ${q2} = ${qc}$ kvar`],
          [
            1,
            `$C = \\dfrac{Q_C}{\\omega V^2} = \\dfrac{${qc * 1000}}{314 \\times ${volts}^2} = ${c}$ µF`,
          ],
          [
            1,
            `$I = |S|/V$: before $${s1 * 1000}/${volts} = ${tidy((s1 * 1000) / volts, 1)}$ A, after $${s2 * 1000}/${volts} = ${tidy((s2 * 1000) / volts, 1)}$ A`,
          ],
          [1, "Both triangles, with the same P and a shorter Q"],
        ],
        figure: {
          label: "The power triangle before and after, to scale.",
          draw: shrink(p, q1, q2, [
            `${p} kW`,
            `${s1} kVA`,
            `${q2} kvar`,
            `${qc} kvar`,
          ]),
        },
      };
    },
    () => ({
      ask: "What does a low power factor cost? Give three disadvantages. Then describe two methods to improve it, and explain with a phasor diagram how a capacitor does it.",
      guide: [
        [
          2,
          "Three of these: more current for the same power, more $I^2R$ loss, bigger wires and machines, more voltage drop, extra charges",
        ],
        [
          2,
          "Two of these: capacitors in parallel, a synchronous motor with a strong field, a phase advancer, better loaded motors",
        ],
        [
          1,
          "Phasor diagram with V to the right: $I_M$ lags, $I_C$ leads by 90° and cancels part of its lagging piece. The line current is shorter and closer to V",
        ],
      ],
    }),
  ],
  past: {
    test: ["3beffaa5-37f9-485c-8325-289ccfe56811"],
    final: [
      "e7b00ef4-db20-44de-8330-a34186593eef",
      "347584cb-5696-4adf-9beb-d9f37c31e08f",
      "a1e180d9-3ddc-44f6-b6ac-a38b007497b0",
      "64fe43c8-9b12-48b1-af2f-a9249a185b47",
    ],
  },
};
export default lesson;
