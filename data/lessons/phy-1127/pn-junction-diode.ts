import { arrow, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, diode, electron, junction } from "../eee-2187/parts-diodes";
import { tidy } from "./parts-phy1127-c";

const names: Draw = [
  text(200, 30, "p type", { part: "p" }),
  text(480, 30, "n type", { part: "n" }),
];
/** The junction on a battery. With `back` the plus side is at the n type. */
const biased = (half: number, back: boolean): Draw => [
  names,
  junction(half),
  path("M70 165H34V356M610 165H646V356", { part: "supply" }),
  battery(34, 356, 612, "", { back, part: "supply" }),
];

/** The hill between both sides, as an electron sees it. */
const hill = (left: number, high: number, part: string, name: string): Draw => [
  path(
    `M${left} ${300 - high}H${left + 70}C${left + 95} ${300 - high} ${left + 95} 300 ${left + 120} 300H${left + 190}`,
    { part },
  ),
  [0, 1, 2].map((i) =>
    electron(left + 136 + i * 24, 284, { part, tone: "action" }),
  ),
  text(left + 32, 326, "p", { part }),
  text(left + 158, 326, "n", { part }),
  text(left + 95, 376, name, { part }),
];

const lesson: Lesson = {
  id: "pn-junction-diode",
  course: "Phy 1127",
  title: "The p-n junction diode and its curve",
  topics: [
    "P-type and n-type Semiconductor Diodes",
    "Characteristic curve of p-n Junction",
  ],
  asked:
    "The bank has no question of this course. From the syllabus, expect how the depletion region forms, both kinds of bias, and the V-I curve, for 3 to 6 marks.",
  recap: "write",
  stages: {
    joined: {
      label:
        "A p-n junction without a battery. On the left the p type with holes, on the right the n type with electrons. Around the border there are no free carriers, only fixed ions: minus on the p side, plus on the n side.",
      draw: [
        names,
        junction(60),
        path("M400 330H280m16 -8l-16 8l16 8", {
          part: "field",
          tone: "action",
        }),
        text(340, 362, "field", { part: "field", tone: "action" }),
        path("M280 296v14h120v-14", { part: "depletion" }),
      ],
    },
    forward: {
      label:
        "The junction in forward bias: plus of the battery at the p type. The depletion region is thin, and carriers cross it.",
      draw: [
        biased(29, false),
        path("M34 356V165H646V356", {
          part: "flow",
          only: true,
          moves: true,
        }),
        text(340, 296, "thin", { part: "depletion", tone: "action" }),
      ],
    },
    reverse: {
      label:
        "The junction in reverse bias: plus of the battery at the n type. The depletion region is wide, and hardly anything crosses it.",
      draw: [
        biased(100, true),
        text(340, 296, "wide", { part: "depletion", tone: "action" }),
      ],
    },
    hills: {
      label:
        "The barrier as a hill for the electrons of the n side. Without a battery it is as high as V zero. Forward bias makes it low, reverse bias makes it higher.",
      draw: [
        hill(10, 110, "none", "no battery"),
        hill(245, 40, "low", "forward"),
        hill(480, 190, "high", "reverse"),
        path("M24 296V196m-6 11l6 -11l6 11m-12 78l6 11l6 -11", {
          part: "none",
        }),
        text(40, 246, "V_0", { part: "none", at: "start" }),
      ],
    },
    symbol: {
      label:
        "The symbol of a diode below the two layers it stands for. The triangle, the anode, is the p type. The bar, the cathode, is the n type. The arrow shows the direction of the current.",
      draw: [
        path("M200 60H340V150H200z", { part: "p" }),
        path("M340 60H480V150H340z", { part: "n" }),
        path("M130 105H200M480 105H550"),
        text(270, 105, "p", { part: "p" }),
        text(410, 105, "n", { part: "n" }),
        diode(130, 250, 420, "", { part: "sign", tone: "action" }),
        text(190, 210, "anode", { part: "p" }),
        text(480, 210, "cathode", { part: "n" }),
        arrow(250, 316, 430, 316, { part: "current", tone: "action" }),
        text(340, 352, "current", { part: "current", tone: "action" }),
      ],
    },
    curve: {
      label:
        "Current against voltage. To the right nothing much flows until the knee, at about 0.3 volts for germanium and 0.7 volts for silicon. Then the current shoots up. To the left there is only a tiny reverse current, until it breaks down at a high voltage.",
      draw: [
        arrow(30, 230, 650, 230),
        arrow(330, 400, 330, 14),
        text(646, 262, "V", { at: "end" }),
        text(348, 22, "I", { at: "start" }),
        path("M330 230H480C510 230 516 214 524 170L546 40", {
          part: "si",
          tone: "action",
        }),
        path("M330 230H385C410 230 418 212 426 180L438 126", { part: "ge" }),
        text(566, 60, "silicon", { part: "si", tone: "action", at: "start" }),
        text(428, 98, "germanium", { part: "ge" }),
        path("M504 222v16", { part: "si" }),
        path("M404 222v16", { part: "ge" }),
        text(508, 262, "0.7 V", { part: "si" }),
        text(410, 262, "0.3 V", { part: "ge" }),
        path("M330 236H130C104 236 100 250 96 290L84 396", {
          part: "break",
        }),
        path("M330 236H130", { part: "small", tone: "action" }),
        text(208, 200, "I_0, very small", { part: "small", tone: "action" }),
        text(116, 340, "breakdown", { part: "break", at: "start" }),
      ],
    },
    compare: {
      head: ["", "Forward", "Reverse"],
      rows: [
        ["Plus at", "p type", "n type"],
        ["Barrier", "lower", "higher"],
        ["Depletion region", "thin", "wide"],
        ["Current", "large, mA to A", "tiny, nA to µA"],
        ["Carried by", "majority", "minority"],
      ],
    },
    write: {
      steps: [
        "Carriers diffuse and meet: a depletion region with fixed ions",
        "Barrier: 0.7 V in silicon, 0.3 V in germanium",
        "Forward: plus at p, thin region, large current",
        "Reverse: plus at n, wide region, only $I_0$",
        "$I = I_0\\left(e^{V/\\eta V_T} - 1\\right)$, $V_T = 26$ mV",
      ],
    },
  },
  scenes: [
    {
      id: "joined",
      title: "Two types in one crystal",
      lines: [
        {
          say: "One piece of silicon, half of it p type, half of it n type. The left side has many holes, the right side many electrons.",
          cue: "joined:p,n,holes,electrons",
        },
        {
          say: "Carriers spread to where there are few of them. Near the border electrons go left, holes go right, and they fill each other.",
          cue: "joined:holes,electrons",
        },
        {
          say: "What stays behind are the atoms that can't move: minus charges on the p side, plus charges on the n side.",
          cue: "joined:depletion",
        },
        {
          say: "This zone has no free carriers. It is the depletion region. Its charges make a field that stops the others from crossing.",
          cue: "joined:depletion,field",
        },
        {
          say: "The voltage across it is the barrier. It is like a hill that the electrons can't climb.",
          cue: "hills:none",
          formula: "V_0 \\approx 0.7\\text{ V (Si)},\\quad 0.3\\text{ V (Ge)}",
        },
      ],
    },
    {
      id: "bias",
      title: "With and against the hill",
      lines: [
        {
          say: "Now plus goes to the p side, and minus to the n side. The battery pushes both kinds of carriers towards the border.",
          cue: "forward:supply,holes,electrons",
          formula: "",
        },
        {
          say: "The region gets thin and the hill low. Above about zero point seven volts the carriers pour across. This is forward bias.",
          cue: "forward:depletion,flow",
        },
        {
          say: "Turn the battery round. It pulls the carriers away from the border, so the region gets wide and the hill high.",
          cue: "reverse:depletion,supply",
        },
        {
          say: "Only a few minority carriers still run down the hill. This is the reverse current. It is tiny and grows with heat.",
          cue: "reverse:minority",
        },
        {
          say: "So the junction lets current through in one direction. That is a diode. The triangle is the p side, the bar the n side.",
          cue: "symbol:sign,p,n,current",
        },
      ],
      stop: {
        question: "What happens to the depletion region in reverse bias?",
        choices: [
          "It gets wider, because carriers are pulled away from the border",
          "It gets thinner, because carriers are pushed to the border",
          "It vanishes, because the battery fills it with carriers",
          "It stays the same, because the ions can't move",
        ],
        answer: 0,
        because:
          "Plus at the n side pulls the electrons away, minus at the p side the holes. More ions are left without partners, so the region grows.",
      },
    },
    {
      id: "curve",
      title: "The characteristic curve",
      lines: [
        {
          say: "Measure the current for each voltage, and you get this curve. Nothing much happens until the knee.",
          cue: "curve:si,ge",
        },
        {
          say: "For silicon the knee lies near zero point seven volts, for germanium near zero point three. Then the current shoots up.",
          cue: "curve:si,ge",
        },
        {
          say: "In reverse you see a flat line, very close to zero. This is the saturation current I zero.",
          text: "In reverse you see a flat line, very close to zero. This is the saturation current $I_0$.",
          cue: "curve:small",
        },
        {
          say: "At a high reverse voltage the field tears electrons out of their bonds. That is breakdown. An ordinary diode can burn there.",
          cue: "curve:break",
        },
      ],
    },
    {
      id: "equation",
      title: "One equation for both sides",
      lines: [
        {
          say: "The curve has an equation. V T is the thermal voltage, twenty six millivolts at room temperature. Eta is between one and two.",
          text: "The curve has an equation. $V_T$ is the thermal voltage, 26 mV at room temperature. $\\eta$ is between 1 and 2.",
          cue: "curve:si",
          formula: "I = I_0\\left(e^{V/\\eta V_T} - 1\\right)",
        },
        {
          say: "For a negative V, the exponential is almost nothing. What is left is minus I zero.",
          text: "For a negative $V$, the exponential is almost nothing. What is left is $-I_0$.",
          cue: "curve:small",
          formula: "V \\ll 0: \\quad I \\approx -I_0",
        },
        {
          say: "Forwards, sixty millivolts more give ten times the current, when eta is one. That is why the curve looks like a wall.",
          text: "Forwards, 60 mV more give ten times the current, when $\\eta = 1$. That is why the curve looks like a wall.",
          cue: "curve:si",
          formula: "e^{60/26} \\approx 10",
        },
        {
          say: "Because the curve is steep, a small change meets a small resistance. At ten milliamperes it is under three ohms.",
          cue: "curve:si",
          formula:
            "r_d \\approx \\dfrac{26\\text{ mV}}{I} = \\dfrac{26}{10} = 2.6\\ \\Omega",
        },
      ],
      stop: {
        question:
          "A silicon diode carries 1 mA at 0.60 V, with η = 1. About how much does it carry at 0.66 V?",
        say: "A silicon diode carries one milliampere at zero point six volts, with eta equal to one. About how much does it carry at zero point six six volts?",
        choices: ["1.1 mA", "2 mA", "60 mA", "10 mA"],
        answer: 3,
        because:
          "60 mV more multiply the current by $e^{60/26} \\approx 10$. A resistor would only give 10% more, but a diode is no resistor.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the crystal: diffusion, the fixed ions, the depletion region, the barrier.",
          cue: "write:2",
        },
        {
          say: "Then draw both kinds of bias with the battery, and say what the region and the current do.",
          cue: "write:4",
        },
        {
          say: "Put them side by side in a table.",
          cue: "compare",
        },
        {
          say: "Last the curve, with knee, reverse current and breakdown, and its equation.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const base = rand.of([1, 2, 5]);
    const volts = rand.of([0.52, 0.55, 0.58, 0.6]);
    const amps = base * 1e-12 * (Math.exp(volts / 0.026) - 1) * 1000;
    const step = rand.of([26, 39, 52, 78]);
    const flow = rand.of([1, 2, 5, 13]);
    const supply = rand.of([5, 9, 12]);
    const ohms = rand.of([220, 470, 1000]);
    const times = Math.exp(step / 26);
    return [
      number(
        `A diode has $I_0 = ${base}\\times 10^{-12}$ A and $\\eta = 1$. What current flows at ${volts} V, in mA? Take $V_T = 26$ mV.`,
        amps,
        "mA",
        `$e^{${volts}/0.026} = ${(Math.exp(volts / 0.026) / 1e9).toFixed(3)}\\times 10^9$. Times $I_0$ this is ${tidy(amps, 3)} mA. The minus one doesn't matter here.`,
        3,
      ),
      number(
        `The forward voltage of a diode with $\\eta = 1$ rises by ${step} mV. By which factor does its current grow? Take $V_T = 26$ mV.`,
        times,
        "",
        `$e^{${step}/26} = e^{${tidy(step / 26)}} = ${tidy(times)}$.`,
        3,
      ),
      number(
        `A diode carries ${flow} mA. What is its dynamic resistance, about, in Ω? Take $\\eta = 1$ and $V_T = 26$ mV.`,
        26 / flow,
        "Ω",
        `$r_d = \\dfrac{\\eta V_T}{I} = \\dfrac{26\\text{ mV}}{${flow}\\text{ mA}} = ${tidy(26 / flow)}$ Ω.`,
      ),
      number(
        `A silicon diode is in forward bias, in series with ${ohms} Ω on ${supply} V. Take 0.7 V for the diode. What is the current in mA?`,
        ((supply - 0.7) / ohms) * 1000,
        "mA",
        `The resistor gets $${supply} - 0.7 = ${tidy(supply - 0.7)}$ V. $${tidy(supply - 0.7)}/${ohms} = ${tidy(((supply - 0.7) / ohms) * 1000)}$ mA.`,
      ),
      sort(
        rand,
        "Forward or reverse bias?",
        {
          Forward: [
            "Plus at the p type",
            "The depletion region gets thin",
            "Majority carriers cross",
          ],
          Reverse: ["The barrier gets higher", "Only minority carriers cross"],
        },
        "Forward pushes the majority to the border. Reverse pulls it away.",
      ),
      order(
        rand,
        "How does the depletion region form?",
        [
          "p type and n type are joined in one crystal",
          "Electrons and holes diffuse across the border",
          "They recombine and leave charged ions behind",
          "The ions build a field against the diffusion",
          "Field and diffusion balance, and the region stops growing",
        ],
        "First they mix because of the difference in number. This itself builds the field that stops them.",
      ),
      choice(
        rand,
        "Why does the reverse current hardly change with the voltage?",
        [
          "It consists of minority carriers, and heat makes only so many",
          "It consists of majority carriers, and all of them flow already",
          "The depletion region has a constant width in reverse",
          "The battery limits the current in reverse",
        ],
        "Every minority carrier that reaches the region is swept across. More voltage can't make more of them, but more heat can.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "How does the depletion region of a p-n junction form? Explain with diagrams what happens to it, and to the current, in forward and in reverse bias.",
      guide: [
        [
          1,
          "Electrons and holes diffuse across the border and recombine there",
        ],
        [
          1,
          "Fixed ions are left: minus on the p side, plus on the n side. Their field is the barrier",
        ],
        [
          2,
          "Forward, with diagram: plus at p, the barrier falls, the region gets thin, a large current of majority carriers",
        ],
        [
          2,
          "Reverse, with diagram: plus at n, the barrier rises, the region gets wide, a tiny current of minority carriers",
        ],
      ],
      figure: {
        label: "The junction in forward bias, with plus at the p type.",
        draw: biased(29, false),
      },
    }),
    (rand) => {
      const pico = rand.of([2, 4, 5]);
      const volts = rand.of([0.55, 0.6]);
      const amps = pico * 1e-12 * Math.exp(volts / 0.026) * 1000;
      return {
        ask: `Draw the V-I curve of a silicon diode and mark its three regions. A diode has $I_0 = ${pico}$ pA and $\\eta = 1$. Find its current at $+${volts}$ V and at $-5$ V. Take $V_T = 26$ mV.`,
        guide: [
          [
            2,
            "The curve: a knee near 0.7 V, a flat and tiny reverse current, and breakdown far on the left",
          ],
          [1, "$I = I_0\\left(e^{V/\\eta V_T} - 1\\right)$"],
          [
            1,
            `At $+${volts}$ V: $e^{${tidy(volts / 0.026)}} \\approx ${(Math.exp(volts / 0.026) / 1e9).toFixed(2)}\\times 10^9$, so $I \\approx ${tidy(amps, 1)}$ mA`,
          ],
          [
            1,
            `At $-5$ V: the exponential is almost zero, so $I \\approx -${pico}$ pA`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
