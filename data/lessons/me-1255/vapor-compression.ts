import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  compressor,
  cycle,
  head,
  onChart,
  plant,
  pressureEnthalpy,
  smooth,
  state,
  through,
  tidy,
  valve,
  zigzag,
} from "./parts-me1255-c";

// R134a that boils at −10 °C and condenses at 40 °C.
const real = cycle(-10, 40);
const [p1, p2, p3, p4] = [
  onChart(real.h1, real.low),
  onChart(real.h2, real.high),
  onChart(real.h3, real.high),
  onChart(real.h3, real.low),
];
const sub = cycle(-10, 40, 15);
const [s3, s4] = [onChart(sub.h3, sub.high), onChart(sub.h3, sub.low)];

const loop: Draw = [
  line(p1[0], p1[1], p2[0], p2[1], { part: "compress", tone: "action" }),
  line(p2[0], p2[1], p3[0], p3[1], { part: "condense", tone: "action" }),
  head(430, p2[1], "left", { part: "condense", tone: "action" }),
  line(p3[0], p3[1], p4[0], p4[1], { part: "throttle", tone: "action" }),
  head(p3[0], 214, "down", { part: "throttle", tone: "action" }),
  line(p4[0], p4[1], p1[0], p1[1], { part: "evaporate", tone: "action" }),
  head(400, p4[1], "right", { part: "evaporate", tone: "action" }),
];
const numbers: Draw = [
  state(p1[0], p1[1], "1", 24, 14, "compress evaporate"),
  state(p2[0], p2[1], "2", 24, -10, "compress condense"),
];
const ph: Draw = [
  pressureEnthalpy(),
  loop,
  numbers,
  state(p3[0], p3[1], "3", -18, -20, "condense throttle"),
  state(p4[0], p4[1], "4", -22, 18, "throttle evaporate"),
];

/** The same cycle on T and s, as a sketch with a big step at 2. */
const ts: Draw = [
  arrow(70, 356, 70, 20),
  arrow(70, 356, 650, 356),
  text(38, 40, "T"),
  text(640, 388, "s"),
  smooth(
    [
      [116, 340],
      [150, 280],
      [230, 130],
      [296, 68],
      [355, 48],
      [414, 70],
      [462, 130],
      [500, 280],
      [510, 340],
    ],
    { part: "dome" },
  ),
  line(500, 280, 500, 78, { part: "compress", tone: "action" }),
  smooth(
    [
      [500, 78],
      [484, 110],
      [462, 130],
    ],
    { part: "condense", tone: "action" },
  ),
  line(462, 130, 230, 130, { part: "condense", tone: "action" }),
  smooth(
    [
      [230, 130],
      [256, 200],
      [290, 280],
    ],
    { part: "throttle", tone: "action", dashed: true },
  ),
  line(290, 280, 500, 280, { part: "evaporate", tone: "action" }),
  state(500, 280, "1", 24, 14, "compress evaporate"),
  state(500, 78, "2", 24, -10, "compress condense"),
  state(230, 130, "3", -24, -14, "condense throttle"),
  state(290, 280, "4", -22, 20, "throttle evaporate"),
  line(462, 130, 462, 280, { part: "wet", tone: "action", only: true }),
  text(446, 206, "ends dry", {
    part: "wet",
    tone: "action",
    only: true,
    at: "end",
  }),
];

/** What the refrigerant does better with a flash chamber. */
const chamber: Draw = [
  path("M20 190H100M140 190H220", { part: "in" }),
  valve(120, 190, true, { part: "in" }),
  path("M220 130Q275 90 330 130V280Q275 320 220 280z", { part: "chamber" }),
  path("M220 230Q247 220 275 230T330 230", { part: "chamber" }),
  text(200, 262, "flash", { part: "chamber", at: "end" }),
  text(200, 294, "chamber", { part: "chamber", at: "end" }),
  path("M275 300V356H350", { part: "liquid", tone: "action" }),
  head(314, 356, "right", { part: "liquid", tone: "action" }),
  zigzag(350, 356, 160, { part: "liquid", tone: "action" }),
  path("M510 356H600V214", { part: "liquid", tone: "action" }),
  text(430, 308, "evaporator", { part: "liquid", tone: "action" }),
  path("M275 110V50H480V260H600", { part: "vapour" }),
  head(390, 50, "right", { part: "vapour" }),
  text(380, 84, "vapour", { part: "vapour" }),
  compressor(600, 180, { part: "compressor" }),
  path("M600 146V20", { part: "compressor" }),
  head(600, 76, "up", { part: "compressor" }),
];

/** Saturated R134a: h_f, h_g, s_f and s_g. */
const table: Record<number, [number, number, number, number]> = {
  [-10]: [38.55, 244.51, 0.155, 0.9377],
  0: [51.86, 250.45, 0.2044, 0.9314],
  30: [93.58, 266.66, 0.3479, 0.9188],
  40: [108.26, 271.27, 0.3949, 0.9154],
};

const lesson: Lesson = {
  id: "vapor-compression",
  course: "ME 1255",
  title: "The vapour compression cycle",
  topics: ["Vapor compression and Vapor absorption types"],
  asked:
    "In seven of nine finals, for 2 to 6 marks, and in class tests for 5 to 8: the sketch of the plant, the cycle on p-h and T-s, its COP, or ways to improve it.",
  recap: "write",
  stages: {
    plant: {
      label:
        "The vapour compression plant as a ring. The compressor on the right pushes vapour up to the condenser on top, which gives off the heat QH. Liquid runs down through the expansion valve on the left to the evaporator below, which takes in the heat QC. The states 1 to 4 are before the compressor, after it, after the condenser and after the valve.",
      draw: plant(),
    },
    ph: {
      label:
        "The cycle on pressure and enthalpy. State 1 lies on the right side of the dome at low pressure. State 2 is higher and to the right, outside the dome. State 3 is on the left side of the dome at high pressure. State 4 is straight below it, inside the dome.",
      draw: ph,
    },
    values: {
      label:
        "The same cycle with its enthalpies: 109 for states 3 and 4, 245 for state 1 and 279 for state 2, in kilojoules per kilogram.",
      draw: [
        ph,
        line(p3[0], p4[1], p3[0], 356, { part: "h3", dashed: true }),
        text(p3[0], 384, "109", { part: "h3", small: true }),
        line(p1[0], p1[1], p1[0], 356, { part: "h1", dashed: true }),
        text(p1[0] - 6, 384, "245", { part: "h1", small: true }),
        line(p2[0], p2[1], p2[0], 356, { part: "h2", dashed: true }),
        text(p2[0] + 6, 384, "279", { part: "h2", small: true }),
      ],
    },
    ts: {
      label:
        "The cycle on temperature and entropy. From 1 to 2 it goes straight up and leaves the dome. The condenser brings it back to the dome and along it to the left, to 3. The valve goes down and a bit to the right, to 4. The evaporator goes to the right, back to 1.",
      draw: ts,
    },
    chamber: {
      label:
        "A flash chamber after the expansion valve. Its liquid goes through the evaporator. Its vapour goes straight to the compressor.",
      draw: chamber,
    },
    sub: {
      label:
        "The cycle on p-h with liquid that is cooled further after the condenser. State 3 moves to the left, to 3 with a dash, and so the line through the evaporator starts further left and gets longer.",
      draw: [
        pressureEnthalpy(),
        loop,
        numbers,
        text(p3[0] + 14, p3[1] - 24, "3"),
        through([p3, s3, s4, p4], { part: "sub", tone: "action" }),
        state(s3[0], s3[1], "3'", -14, -24, "sub"),
        state(s4[0], s4[1], "4'", -28, 18, "sub"),
      ],
    },
    cures: {
      head: ["Problem", "Cure"],
      rows: [
        ["Vapour goes into the evaporator", "Flash chamber"],
        ["Liquid goes into the compressor", "Accumulator before it"],
        ["Too much flashes in the valve", "Subcool the liquid"],
      ],
    },
    write: {
      steps: [
        "Draw the plant: compressor, condenser, valve, evaporator",
        "Draw p-h: 1 dry, 2 up to the right, 3 on the left, 4 below 3",
        "$h_1$ and $h_3$ from the table, $h_4 = h_3$, and $h_2$ from $s_2 = s_1$",
        "$COP = \\dfrac{h_1 - h_4}{h_2 - h_1}$",
        "$\\dot Q_C = \\dot m(h_1 - h_4)$, and power $= \\dot m(h_2 - h_1)$",
      ],
    },
  },
  scenes: [
    {
      id: "plant",
      title: "Four parts in a ring",
      lines: [
        {
          say: "A liquid needs a lot of heat to boil. At low pressure, a refrigerant boils even when it is freezing cold. This is how a refrigerator takes heat from food.",
          cue: "plant:evaporator",
        },
        {
          say: "In the evaporator it takes in latent heat, and leaves as cold vapour.",
          cue: "plant:evaporator,s1,s4",
        },
        {
          say: "The compressor raises its pressure. The vapour is now hotter than the room.",
          cue: "plant:compressor,s2",
        },
        {
          say: "So in the condenser, the coil at the back, it can give its heat to the room. It becomes liquid again.",
          cue: "plant:condenser,s3",
        },
        {
          say: "The expansion valve lets it through a tiny hole. Its pressure falls, a part of it flashes into vapour, and the rest gets very cold.",
          cue: "plant:valve,s4",
        },
      ],
    },
    {
      id: "ph",
      title: "On the p-h diagram",
      lines: [
        {
          say: "Now draw this with pressure against enthalpy. Left of the dome is liquid, right of it is vapour, and inside are both.",
          cue: "ph:dome",
        },
        {
          say: "From one to two, the ideal compressor keeps the entropy constant. The line goes up and to the right.",
          text: "From 1 to 2, the ideal compressor keeps the entropy constant. The line goes up and to the right.",
          cue: "ph:compress",
          formula: "s_2 = s_1",
        },
        {
          say: "The condenser works at constant pressure, so its line is level. It ends on the left side of the dome, where all is liquid.",
          cue: "ph:condense",
          formula: "",
        },
        {
          say: "In the valve there is no heat and no work, so the enthalpy stays the same. Its line is upright.",
          cue: "ph:throttle",
          formula: "h_4 = h_3",
        },
        {
          say: "The evaporator is level again, and the ring is closed. It has the same shape as the plant.",
          cue: "ph:evaporate",
          formula: "",
        },
      ],
      stop: {
        question:
          "After the expansion valve, the refrigerant is a mixture of liquid and vapour. Which of its properties is the same as before the valve?",
        choices: ["Pressure", "Temperature", "Entropy", "Enthalpy"],
        answer: 3,
        because:
          "No heat and no work: $h_4 = h_3$. Pressure and temperature fall. The entropy rises, because throttling can't be undone.",
      },
    },
    {
      id: "values",
      title: "With numbers",
      lines: [
        {
          say: "This is why the diagram is so useful: every heat and every work is just a length along h.",
          text: "This is why the diagram is so useful: every heat and every work is just a length along $h$.",
          cue: "values:evaporate,h1,h3",
        },
        {
          say: "The evaporator takes in the length from four to one. This is the refrigerating effect.",
          text: "The evaporator takes in the length from 4 to 1. This is the refrigerating effect.",
          cue: "values:evaporate,h1,h3",
          formula: "q_C = h_1 - h_4 = 245 - 109 = 136",
        },
        {
          say: "The compressor adds the short length from one to two.",
          text: "The compressor adds the short length from 1 to 2.",
          cue: "values:compress,h1,h2",
          formula: "w = h_2 - h_1 = 279 - 245 = 34",
        },
        {
          say: "So the C O P is four. The condenser gives off both lengths together.",
          text: "So the COP is four. The condenser gives off both lengths together.",
          cue: "values",
          formula: "COP = \\dfrac{h_1 - h_4}{h_2 - h_1} = \\dfrac{136}{34} = 4",
        },
      ],
    },
    {
      id: "ts",
      title: "Which state is missing?",
      lines: [
        {
          say: "Exams also want T and s. The compressor goes straight up here, and only the valve moves to the right while it falls.",
          text: "Exams also want $T$ and $s$. The compressor goes straight up here, and only the valve moves to the right while it falls.",
          cue: "ts:compress,throttle",
          formula: "",
        },
        {
          say: "If the vapour is dry at the start, it ends superheated. Equal entropies give its temperature, and that gives h two.",
          text: "If the vapour is dry at the start, it ends superheated. Equal entropies give its temperature $T_2$, and that gives $h_2$.",
          cue: "ts:compress",
          formula: "s_1 = s_{g2} + c_p\\ln\\dfrac{T_2}{T_{sat}}",
        },
        {
          say: "If it is dry at the end, it starts wet. Then equal entropies give the dryness x one.",
          text: "If it is dry at the end, it starts wet. Then equal entropies give the dryness $x_1$.",
          cue: "ts:wet",
          formula: "x_1 = \\dfrac{s_2 - s_{f1}}{s_{g1} - s_{f1}}",
        },
      ],
      stop: {
        question:
          "A machine compresses wet vapour, and it is just dry at the end. How do you find $h_1$?",
        say: "A machine compresses wet vapour, and it is just dry at the end. How do you find h one?",
        choices: [
          "Set $s_1 = s_2$, find $x_1$, then $h_1 = h_{f1} + x_1h_{fg1}$",
          "Read $h_g$ at the evaporator from the table",
          "Set $h_1 = h_2$, because no heat flows",
          "Read $h_g$ at the condenser from the table",
        ],
        answer: 0,
        because:
          "State 1 is inside the dome, so it is a mixture. The entropy is what it shares with state 2. $h_g$ at the condenser is $h_2$.",
      },
    },
    {
      id: "improve",
      title: "Make it better",
      lines: [
        {
          say: "The vapour from the valve can't boil any more. It goes through the evaporator and does nothing.",
          cue: "cures:1",
          formula: "",
        },
        {
          say: "A flash chamber sends it straight to the compressor. Only liquid goes to the evaporator.",
          cue: "chamber:chamber,liquid,vapour",
        },
        {
          say: "If some liquid is left after the evaporator, it can break the compressor. An accumulator holds it back.",
          cue: "cures:2",
        },
        {
          say: "Or cool the liquid below its boiling point, with the cold vapour. Less of it flashes, and each kilogram takes in more heat.",
          cue: "sub:sub",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the ring with its four parts, and the same states on p and h.",
          text: "Draw the ring with its four parts, and the same states on $p$ and $h$.",
          cue: "write:2",
        },
        {
          say: "Two enthalpies come from the table, one from the valve, and one from equal entropies.",
          cue: "write:3",
        },
        {
          say: "Then divide the two lengths. For kilowatts, multiply by the mass flow.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const h1 = rand.of([240, 244, 250]);
    const h2 = h1 + rand.of([28, 32, 40]);
    const h3 = rand.of([84, 94, 106]);
    const tons = rand.of([5, 10, 20]);
    const flow = (tons * 3.5) / (h1 - h3);
    const quality = rand.of([0.86, 0.9, 0.94]);
    const flash = rand.of([0.14, 0.16, 0.2]);
    const work = rand.of([160, 180, 200]);
    const [hf, hg, sf, sg] = table[rand.of([-10, 0])];
    const top = table[rand.of([30, 40])];
    const dry = (top[3] - sf) / (sg - sf);
    const share = rand.of([0.25, 0.3, 0.35]);
    return [
      number(
        `In a vapour compression cycle, $h_1 = ${h1}$, $h_2 = ${h2}$ and $h_3 = ${h3}$ kJ/kg. State 1 is before the compressor and 3 after the condenser. What is the COP?`,
        (h1 - h3) / (h2 - h1),
        "",
        `$h_4 = h_3 = ${h3}$. So $q_C = ${h1} - ${h3} = ${h1 - h3}$ and $w = ${h2} - ${h1} = ${h2 - h1}$ kJ/kg. $COP = ${tidy((h1 - h3) / (h2 - h1), 2)}$.`,
      ),
      number(
        `A vapour compression plant of ${tons} TR (3.5 kW each) has $h_1 = ${h1}$ kJ/kg after the evaporator and $h_4 = ${h3}$ kJ/kg before it. How much refrigerant flows, in kg/min?`,
        flow * 60,
        "kg/min",
        `$\\dot m = \\dfrac{${tidy(tons * 3.5)}}{${h1} - ${h3}} = ${tidy(flow, 4)}$ kg/s. Times 60 that is ${tidy(flow * 60, 2)} kg/min.`,
      ),
      number(
        `Ammonia enters an evaporator with a dryness of ${flash} and leaves it with ${quality}. Its latent heat there is 1300 kJ/kg. The compressor needs ${work} kJ/kg. What is the COP?`,
        ((quality - flash) * 1300) / work,
        "",
        `Only the share that boils takes in heat: $q_C = (${quality} - ${flash}) \\times 1300 = ${tidy((quality - flash) * 1300, 0)}$ kJ/kg. Divide by ${work}: ${tidy(((quality - flash) * 1300) / work, 2)}.`,
      ),
      number(
        `R134a is just dry after the compressor, with $s_2 = ${top[3]}$ kJ/kg K. At the pressure of the evaporator $s_f = ${sf}$ and $s_g = ${sg}$. How dry is it before the compressor, in %?`,
        dry * 100,
        "%",
        `$x_1 = \\dfrac{${top[3]} - ${sf}}{${sg} - ${sf}} = ${tidy(dry, 3)}$, or ${tidy(dry * 100, 1)}%.`,
        1,
      ),
      number(
        `After the expansion valve $h_4 = ${tidy(hf + share * (hg - hf), 1)}$ kJ/kg. At this pressure $h_f = ${hf}$ and $h_g = ${hg}$ kJ/kg. How much of the refrigerant is already vapour, in %?`,
        share * 100,
        "%",
        `$x_4 = \\dfrac{h_4 - h_f}{h_g - h_f} = \\dfrac{${tidy(share * (hg - hf), 1)}}{${tidy(hg - hf, 1)}} = ${share}$. This part flashed in the valve and can't cool any more.`,
      ),
      order(
        rand,
        "Follow the refrigerant from the evaporator, once around.",
        [
          "It leaves the evaporator as cold vapour",
          "The compressor makes it hot, at high pressure",
          "In the condenser it becomes liquid",
          "In the valve its pressure falls and a part flashes",
        ],
        "The compressor has to come before the condenser. Only when the vapour is hotter than the room can it give heat to the room.",
      ),
      choice(
        rand,
        "The liquid is cooled below its boiling point before the valve. What does this do to an ideal cycle that is otherwise the same?",
        [
          "$h_1 - h_4$ grows and $h_2 - h_1$ stays, so the COP rises",
          "$h_1 - h_4$ stays and $h_2 - h_1$ falls, so the COP rises",
          "$h_1 - h_4$ falls and $h_2 - h_1$ stays, so the COP falls",
          "Both grow by the same amount, so the COP stays",
        ],
        "On p-h, states 3 and 4 move to the left. The compressor still works between the same states 1 and 2.",
      ),
    ];
  },
  written: [
    (rand) => {
      const cold = rand.of([-10, 0]);
      const warm = rand.of([30, 40]);
      const [hf, hg, sf, sg] = table[cold];
      const [hf2, hg2, sf2, sg2] = table[warm];
      const x = tidy((sg2 - sf) / (sg - sf), 3);
      const h1 = tidy(hf + x * (hg - hf), 1);
      const effect = tidy(h1 - hf2, 1);
      const work = tidy(hg2 - h1, 1);
      return {
        ask: `A vapour compression refrigerator with R134a works between ${cold} °C and ${warm} °C. The vapour is just dry at the end of the compression, and the liquid is not subcooled. At ${cold} °C: $h_f = ${hf}$, $h_g = ${hg}$ kJ/kg, $s_f = ${sf}$, $s_g = ${sg}$ kJ/kg K. At ${warm} °C: $h_f = ${hf2}$, $h_g = ${hg2}$ kJ/kg, $s_f = ${sf2}$, $s_g = ${sg2}$ kJ/kg K. Sketch the cycle on T-s and find its COP.`,
        guide: [
          [
            2,
            "The T-s sketch: 2 on the right side of the dome, 1 straight below it inside the dome, 3 on the left side, 4 below 3 and a bit to the right",
          ],
          [
            2,
            `$s_1 = s_2 = ${sg2}$, so $x_1 = \\dfrac{${sg2} - ${sf}}{${sg} - ${sf}} = ${x}$`,
          ],
          [1, `$h_1 = ${hf} + ${x} \\times ${tidy(hg - hf, 2)} = ${h1}$ kJ/kg`],
          [
            1,
            `$h_4 = h_3 = ${hf2}$, so the refrigerating effect is ${effect} kJ/kg`,
          ],
          [1, `$w = ${hg2} - ${h1} = ${work}$ kJ/kg`],
          [1, `$COP = ${effect}/${work} = ${tidy(effect / work, 1)}$`],
        ],
      };
    },
    () => ({
      ask: "Explain the vapour compression refrigeration cycle with a neat sketch of the plant and its p-h diagram. Name three ways to improve it.",
      guide: [
        [
          2,
          "The ring with compressor, condenser, expansion valve and evaporator, arrows for the flow, and $Q_C$, $W$, $Q_H$. A real plant also has a receiver, a tank for the liquid after the condenser",
        ],
        [
          2,
          "What each part does: boils and takes in heat, raises the pressure, condenses and gives off heat, lowers the pressure at constant enthalpy",
        ],
        [1, "The p-h diagram with the dome and states 1 to 4"],
        [
          1,
          "Flash chamber, accumulator, and subcooling of the liquid with cold vapour or cold liquid",
        ],
      ],
      figure: {
        label:
          "The vapour compression plant with compressor, condenser, valve and evaporator, and states 1 to 4.",
        draw: plant(),
      },
    }),
  ],
  past: {
    test: [
      "24f4130b-9fb1-4e2a-bd4d-1e36a9dcc8eb",
      "2c4c8f9f-c6ad-415d-a40c-3bf9eed864f2",
      "7d7a9c8b-6822-42ee-b8ed-b4afc32b5f4d",
    ],
    final: [
      "1afa3cfd-277f-483b-8c5b-1b11eff12fa2",
      "82f3d9c6-419f-4d61-940f-72429b9e0a37",
      "8b8a4c02-8c65-4f2a-a0f8-3b99a52beba9",
      "b091c70c-dba9-4160-8215-54eb8fe29164",
      "b2a9ec29-7018-4cb9-b906-3a38bed28bb9",
      "042bcc7b-55aa-41c6-83b9-90259db33b77",
    ],
  },
};
export default lesson;
