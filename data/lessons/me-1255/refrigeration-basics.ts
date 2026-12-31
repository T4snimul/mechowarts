import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { smooth, state, tidy } from "./parts-me1255-c";

/** A machine that lifts heat from the cold body to the hot one. */
const lift = (
  x: number,
  [hot, cold, name]: string[],
  part: string,
  useful: "hot" | "cold",
): Draw => [
  box(x - 100, 0, 200, 60, hot, { part }),
  box(x - 100, 360, 200, 60, cold, { part }),
  circle(x, 210, 42, name, { part }),
  arrow(x, 356, x, 256, {
    part: `${part} qc`,
    tone: useful === "cold" ? "action" : "ink",
  }),
  text(x + 20, 306, "Q_C", {
    part: `${part} qc`,
    at: "start",
    tone: useful === "cold" ? "action" : "ink",
  }),
  arrow(x, 164, x, 64, {
    part: `${part} qh`,
    tone: useful === "hot" ? "action" : "ink",
  }),
  text(x + 20, 114, "Q_H", {
    part: `${part} qh`,
    at: "start",
    tone: useful === "hot" ? "action" : "ink",
  }),
  arrow(x - 130, 210, x - 46, 210, { part: `${part} work` }),
  text(x - 96, 180, "W", { part: `${part} work` }),
];

// The reversed Carnot cycle of air, with a temperature ratio of 1.3.
const shrink = 1.3 ** -2.5;
const [v1, v4] = [1, 0.5];
const [v2, v3] = [v1 * shrink, v4 * shrink];
const onPv = (v: number, p: number): [number, number] => [
  54 + ((v - 0.18) / 0.9) * 230,
  340 - ((p - 0.6) / 4.9) * 290,
];
const curve = (from: number, to: number, p: (v: number) => number) =>
  Array.from({ length: 9 }, (_, i) => {
    const v = from + ((to - from) * i) / 8;
    return onPv(v, p(v));
  });
const [one, two, three, four] = [
  onPv(v1, 1 / v1),
  onPv(v2, 1.3 / v2),
  onPv(v3, 1.3 / v3),
  onPv(v4, 1 / v4),
];
const airCycle: Draw = [
  arrow(40, 356, 40, 24),
  arrow(40, 356, 310, 356),
  text(58, 14, "p", { at: "start" }),
  text(304, 388, "v"),
  smooth(
    curve(v1, v2, (v) => v1 ** 1.4 / v1 / v ** 1.4),
    { part: "compress" },
  ),
  smooth(
    curve(v2, v3, (v) => 1.3 / v),
    { part: "reject", tone: "action" },
  ),
  smooth(
    curve(v3, v4, (v) => v4 ** 1.4 / v4 / v ** 1.4),
    { part: "expand" },
  ),
  smooth(
    curve(v4, v1, (v) => 1 / v),
    { part: "absorb", tone: "action" },
  ),
  state(one[0], one[1], "1", 12, -24),
  state(two[0], two[1], "2", 22, -14),
  state(three[0], three[1], "3", 24, -6),
  state(four[0], four[1], "4", -20, 16),
  arrow(390, 356, 390, 24),
  arrow(390, 356, 660, 356),
  text(408, 14, "T", { at: "start" }),
  text(654, 388, "s"),
  line(460, 110, 610, 110, { part: "reject", tone: "action" }),
  line(610, 110, 610, 260, { part: "compress" }),
  line(460, 110, 460, 260, { part: "expand" }),
  line(460, 260, 610, 260, { part: "absorb", tone: "action" }),
  state(610, 260, "1", 24, 14),
  state(610, 110, "2", 24, -14),
  state(460, 110, "3", -22, -14),
  state(460, 260, "4", -22, 14),
  text(535, 80, "Q_H", { part: "reject", tone: "action" }),
  text(535, 300, "Q_C", { part: "absorb", tone: "action" }),
  text(535, 185, "W"),
];

const lesson: Lesson = {
  id: "refrigeration-basics",
  course: "ME 1255",
  title: "Refrigeration: COP, ton and refrigerants",
  topics: ["Principles of refrigeration and Air conditioning"],
  asked:
    "In all nine finals, for 2 to 6 marks: what COP and ton of refrigeration mean, refrigerator against heat pump, or a short calculation. Class tests also give 4 to 8 marks for the reversed Carnot cycle.",
  recap: "write",
  stages: {
    lift: {
      label:
        "Two machines side by side. The refrigerator R takes heat QC from the food and gives QH to the room. The heat pump HP takes QC from outside and gives QH to the room. Both need work W. The useful heat is QC for the refrigerator and QH for the heat pump.",
      draw: [
        lift(170, ["room", "food", "R"], "fridge", "cold"),
        lift(520, ["room", "outside", "HP"], "pump", "hot"),
      ],
    },
    ton: {
      label:
        "A block of 907 kilograms of ice at zero degrees melts in 24 hours into water at zero degrees. The heat for that is one ton of refrigeration.",
      draw: [
        box(40, 90, 210, 140, ["907 kg ice", "0 °C"], { part: "ice" }),
        arrow(262, 160, 408, 160, { part: "time", tone: "action" }),
        text(335, 126, "24 h", { part: "time", tone: "action" }),
        path("M420 90V230H630V90", { part: "water" }),
        path("M420 112Q446 100 472 112T525 112T578 112T630 112", {
          part: "water",
        }),
        text(525, 154, "water", { part: "water" }),
        text(525, 192, "0 °C", { part: "water" }),
        [90, 145, 200].map((x) =>
          arrow(x, 310, x, 240, { part: "heat", tone: "action" }),
        ),
        text(145, 344, "335 kJ/kg", { part: "heat", tone: "action" }),
        text(470, 344, "1 TR = 3.5 kW", { part: "result" }),
      ],
    },
    air: {
      label:
        "The reversed Carnot cycle of air on two graphs. From 1 to 2 it is compressed with constant entropy, from 2 to 3 it rejects heat at the high temperature, from 3 to 4 it expands with constant entropy, and from 4 to 1 it takes in heat at the low temperature. On T and s it is a rectangle.",
      draw: airCycle,
    },
    wishes: {
      head: ["A good refrigerant", "Because"],
      rows: [
        ["High latent heat", "Little has to flow"],
        ["Low boiling point", "Boils in the cold"],
        ["Works above 1 atm", "No air leaks in"],
        ["Safe", "No poison, fire or rust"],
        ["Kind to the sky", "Ozone and climate"],
      ],
    },
    names: {
      head: ["Kind", "Example", "Harm"],
      rows: [
        ["CFC", "R12", "Ozone"],
        ["HCFC", "R22", "Less ozone"],
        ["HFC", "R134a", "Climate"],
        ["Natural", "R600a, isobutane", "Burns"],
        ["Natural", "R717, ammonia", "Toxic"],
      ],
    },
    write: {
      steps: [
        "Draw the hot body, the cold body, and $Q_C$, $W$, $Q_H$",
        "$Q_H = Q_C + W$, and $COP = \\text{useful heat}/W$",
        "Reversed Carnot: $\\dfrac{T_C}{T_H - T_C}$, $\\dfrac{T_H}{T_H - T_C}$",
        "$1\\text{ TR} = 210\\text{ kJ/min} = 3.5\\text{ kW}$",
        "Real plant: $W = \\dfrac{Q_C}{\\text{actual } COP}$",
      ],
    },
  },
  scenes: [
    {
      id: "lift",
      title: "Heat uphill",
      lines: [
        {
          say: "Heat runs from hot to cold by itself. Refrigeration makes it go the other way, to keep a space colder than what is around it. That costs work.",
          cue: "lift:fridge",
        },
        {
          say: "It takes the heat Q C from the food, adds the work W, and gives both to the room. That is why its back is warm.",
          text: "It takes the heat $Q_C$ from the food, adds the work $W$, and gives both to the room. That is why its back is warm.",
          cue: "lift:fridge,qc,qh",
          formula: "Q_H = Q_C + W",
        },
        {
          say: "A heat pump is the same machine with another purpose. It takes heat from the cold outside, and we want what it gives to the room.",
          cue: "lift:pump",
        },
      ],
    },
    {
      id: "cop",
      title: "How good is it?",
      lines: [
        {
          say: "The coefficient of performance, C O P, is the heat we want, divided by the work we pay for.",
          text: "The coefficient of performance, COP, is the heat we want, divided by the work we pay for.",
          cue: "lift:qc,work",
          formula: "COP = \\dfrac{\\text{heat we want}}{W}",
        },
        {
          say: "For a refrigerator that is Q C over W. For a heat pump it is Q H over W.",
          text: "For a refrigerator that is $Q_C$ over $W$. For a heat pump it is $Q_H$ over $W$.",
          cue: "lift:qc,qh",
          formula: "COP_R = \\dfrac{Q_C}{W}, \\; COP_{HP} = \\dfrac{Q_H}{W}",
        },
        {
          say: "Q H is Q C plus W. So between the same two bodies, the heat pump always has exactly one more.",
          text: "$Q_H$ is $Q_C$ plus $W$. So between the same two bodies, the heat pump always has exactly one more.",
          cue: "lift:qh",
          formula: "COP_{HP} = COP_R + 1",
        },
        {
          say: "So the C O P of a heat pump can't be less than one. In the worst case, all its heat comes from the work.",
          text: "So the COP of a heat pump can't be less than one. In the worst case, all its heat comes from the work.",
          cue: "lift:pump",
          formula: "Q_H \\ge W \\;\\Rightarrow\\; COP_{HP} \\ge 1",
        },
      ],
      stop: {
        question:
          "A refrigerator takes 300 W out of the food and uses 100 W. What is its COP, and how much heat goes to the room?",
        say: "A refrigerator takes three hundred watts out of the food and uses one hundred watts. What is its C O P, and how much heat goes to the room?",
        choices: [
          "3, and 200 W",
          "3, and 400 W",
          "4, and 400 W",
          "0.33, and 200 W",
        ],
        answer: 1,
        because:
          "$COP_R = Q_C/W = 300/100 = 3$. The room gets the heat of the food and also the work: $300 + 100 = 400$ W. As a heat pump the same machine would have 4.",
      },
    },
    {
      id: "ton",
      title: "Ton of refrigeration",
      lines: [
        {
          say: "People once cooled with ice. So one ton of refrigeration is the cooling of one ton of ice that melts in twenty four hours, at zero degrees.",
          cue: "ton:ice,time,water,heat",
          formula: "",
        },
        {
          say: "It was an American ton of nine hundred and seven kilograms. That makes two hundred and ten kilojoules in a minute.",
          cue: "ton:result",
          formula:
            "\\dfrac{907 \\times 335}{24 \\times 60} \\approx 210\\ \\text{kJ/min}",
        },
        {
          say: "So it is a power, and not the weight of the machine.",
          cue: "ton:result",
        },
      ],
    },
    {
      id: "air",
      title: "The ideal: Carnot backwards",
      lines: [
        {
          say: "Run a Carnot engine backwards, and you get the best refrigerator there can be. Its working fluid is air.",
          cue: "air",
          formula: "",
        },
        {
          say: "From one to two, the air is compressed without heat, and gets hot. From two to three, it gives heat away at T H.",
          text: "From 1 to 2, the air is compressed without heat, and gets hot. From 2 to 3, it gives heat away at $T_H$.",
          cue: "air:compress,reject",
        },
        {
          say: "From three to four, it expands and gets cold. From four to one, it takes in heat at T C, and the food gets cooler.",
          text: "From 3 to 4, it expands and gets cold. From 4 to 1, it takes in heat at $T_C$, and the food gets cooler.",
          cue: "air:expand,absorb",
        },
        {
          say: "On T and s, heat is the area under a line. Both areas are equally wide, so the width cancels.",
          text: "On $T$ and $s$, heat is the area under a line. Both areas are equally wide, so the width cancels.",
          cue: "air:reject,absorb",
          formula: "COP_R = \\dfrac{T_C}{T_H - T_C}",
        },
        {
          say: "Use kelvin here. The smaller the lift between the two temperatures, the higher the C O P.",
          text: "Use kelvin here. The smaller the lift between the two temperatures, the higher the COP.",
          cue: "air",
          formula: "COP_R = \\dfrac{260}{310 - 260} = 5.2",
        },
        {
          say: "A real plant reaches only a part of that, called the relative C O P.",
          text: "A real plant reaches only a part of that, called the relative COP.",
          cue: "air",
          formula: "\\dfrac{\\text{actual } COP}{\\text{theoretical } COP} < 1",
        },
      ],
      stop: {
        question:
          "An ideal refrigerator works between 0 °C and 27 °C. What is its COP?",
        say: "An ideal refrigerator works between zero and twenty seven degrees Celsius. What is its C O P?",
        choices: ["0", "11.1", "10.1", "0.09"],
        answer: 2,
        because:
          "In kelvin: $273/(300 - 273) = 10.1$. With 11.1 you would have the heat pump, and with 0 you forgot kelvin.",
      },
    },
    {
      id: "refrigerants",
      title: "What flows inside",
      lines: [
        {
          say: "Air carries little heat. So most machines use a refrigerant that boils in the cold coil and becomes liquid again in the warm one.",
          cue: "wishes:2",
          formula: "",
        },
        {
          say: "A high latent heat comes first. Then each kilogram takes a lot of heat with it, and little has to flow.",
          cue: "wishes:1",
        },
        {
          say: "It also has to be safe, for people, pipes, the ozone layer and the climate.",
          cue: "wishes",
        },
        {
          say: "Home refrigerators once had R twelve. Today they have R one three four a, or isobutane.",
          text: "Home refrigerators once had R12. Today they have R134a, or isobutane.",
          cue: "names",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the machine between its two bodies. C O P is the useful heat over the work.",
          text: "Draw the machine between its two bodies. COP is the useful heat over the work.",
          cue: "write:2",
        },
        {
          say: "For the ideal cycle, use kelvin. The cold temperature is on top for a refrigerator, the hot one for a heat pump.",
          cue: "write:3",
        },
        {
          say: "Turn tons into kilowatts, and divide by the real C O P to get the power.",
          text: "Turn tons into kilowatts, and divide by the real COP to get the power.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cold = rand.of([-23, -18, -8, 2]);
    const hot = rand.of([27, 32, 37]);
    const ideal = (cold + 273) / (hot - cold);
    const leak = rand.of([12, 18, 24]);
    const share = rand.of([0.25, 0.4, 0.5]);
    const tons = rand.of([20, 50, 80]);
    const water = rand.of([15, 20, 30]);
    const each = 4.2 * water + 335;
    const watts = rand.of([200, 300, 400]);
    const cop = rand.of([2, 2.5, 3]);
    const mass = rand.of([12, 20, 30]);
    const fall = rand.of([10, 15, 20]);
    const seconds = (mass * 4.2 * fall * 1000) / (cop * watts);
    const qc = rand.of([6, 9, 12]);
    const w = rand.of([2, 3, 4]);
    return [
      number(
        `A cold store is kept at ${cold} °C while it is ${hot} °C outside. What is the highest COP that a refrigerating plant can have there?`,
        ideal,
        "",
        `In kelvin, $T_C = ${cold + 273}$ and $T_H = ${hot + 273}$. So $\\dfrac{T_C}{T_H - T_C} = \\dfrac{${cold + 273}}{${hot - cold}} = ${tidy(ideal, 2)}$.`,
      ),
      number(
        `${leak} kW of heat leak into a cold store at −13 °C. Outside it is 27 °C. The COP of the plant is ${tidy(share * 100, 0)}% of the ideal one. How much power does the plant need, in kW?`,
        leak / (share * 6.5),
        "kW",
        `The ideal COP is $260/(300 - 260) = 6.5$, and the actual one is $${share} \\times 6.5 = ${tidy(share * 6.5, 3)}$. All heat that leaks in has to come out: $W = ${leak}/${tidy(share * 6.5, 3)} = ${tidy(leak / (share * 6.5), 2)}$ kW.`,
      ),
      number(
        `A plant of ${tons} TR makes ice at 0 °C from water at ${water} °C. How many tonnes of ice (1000 kg) does it make in 24 hours? Take 4.2 kJ/kg K for water and 335 kJ/kg for ice.`,
        (tons * 210 * 1440) / each / 1000,
        "t",
        `Each kilogram gives $4.2 \\times ${water} + 335 = ${tidy(each, 0)}$ kJ. The plant takes $${tons} \\times 210 \\times 1440 = ${tidy((tons * 210 * 1440) / 1e6, 2)} \\times 10^6$ kJ a day. That makes ${tidy((tons * 210 * 1440) / each / 1000, 1)} t.`,
      ),
      number(
        `A refrigerator uses ${watts} W and has a COP of ${cop}. How long does it take to cool ${mass} kg of water bottles by ${fall} K, in minutes? Take 4.2 kJ/kg K, and no other heat.`,
        seconds / 60,
        "min",
        `It takes out $Q_C = ${cop} \\times ${watts} = ${cop * watts}$ W. The bottles hold $${mass} \\times 4.2 \\times ${fall} = ${tidy(mass * 4.2 * fall, 0)}$ kJ. So $t = 1000 \\times ${tidy(mass * 4.2 * fall, 0)}/${cop * watts} = ${tidy(seconds, 0)}$ s = ${tidy(seconds / 60, 1)} min.`,
      ),
      number(
        `A machine takes ${qc} kW from the air outside and uses ${w} kW of work. It heats a house. What is its COP as a heat pump?`,
        (qc + w) / w,
        "",
        `The house gets $Q_H = ${qc} + ${w} = ${qc + w}$ kW. So $COP_{HP} = ${qc + w}/${w} = ${tidy((qc + w) / w, 2)}$, one more than as a refrigerator.`,
      ),
      choice(
        rand,
        "Why can the COP of a working heat pump not be less than 1?",
        [
          "The room gets the work as heat, and the heat from outside comes on top",
          "The heat from outside is always bigger than the work",
          "The second law allows no machine with a COP below 1",
          "A heat pump always works without friction",
        ],
        "$Q_H = Q_C + W$. Even when $Q_C$ is almost nothing, $Q_H$ is still $W$, as in an electric heater. A refrigerator can have a COP below 1.",
      ),
      order(
        rand,
        "The reversed Carnot cycle of air starts at the low temperature, with the air at its largest volume. Put its processes in order.",
        [
          "Compression at constant entropy",
          "Compression at constant $T_H$, heat goes out",
          "Expansion at constant entropy",
          "Expansion at constant $T_C$, heat comes in",
        ],
        "First the air has to become hotter than the room. Only then can it give heat away. Then it has to become colder than the food.",
      ),
      sort(
        rand,
        "What do these refrigerants do to the sky?",
        {
          "Harm the ozone layer": ["R12", "R22"],
          "No ozone loss": ["R134a", "R600a (isobutane)", "R717 (ammonia)"],
        },
        "R12 and R22 hold chlorine, and chlorine destroys ozone. R134a has none, but it still warms the climate. Isobutane and ammonia hardly do either.",
      ),
    ];
  },
  written: [
    (rand) => {
      const tH = rand.of([300, 305, 310]);
      const tC = rand.of([250, 255, 260]);
      const heat = rand.of([1200, 1500, 1800]);
      const r = tC / (tH - tC);
      return {
        ask: `(a) Define ton of refrigeration and COP. (b) Derive the COP of a refrigerator and of a heat pump on the reversed Carnot cycle. (c) Both work between ${tC} K and ${tH} K and take in ${heat} kJ/min at ${tC} K. Find both COPs, the power, and the heat that the heat pump delivers in a minute.`,
        guide: [
          [
            1,
            "1 TR: the cooling when one ton of ice at 0 °C melts in 24 hours, 210 kJ/min or 3.5 kW. COP: useful heat over work",
          ],
          [
            2,
            "The $T$-$s$ rectangle with states 1 to 4. $Q_H = T_H(s_1 - s_4)$, $Q_C = T_C(s_1 - s_4)$ and $W = Q_H - Q_C$",
          ],
          [
            1,
            "$COP_R = \\dfrac{T_C}{T_H - T_C}$ and $COP_{HP} = \\dfrac{T_H}{T_H - T_C} = COP_R + 1$",
          ],
          [
            1,
            `$COP_R = ${tC}/${tH - tC} = ${tidy(r, 2)}$ and $COP_{HP} = ${tidy(r + 1, 2)}$`,
          ],
          [
            1,
            `$W = ${heat}/${tidy(r, 2)} = ${tidy(heat / r, 0)}$ kJ/min, which is ${tidy(heat / r / 60, 2)} kW`,
          ],
          [
            1,
            `$Q_H = ${heat} + ${tidy(heat / r, 0)} = ${tidy(heat + heat / r, 0)}$ kJ/min`,
          ],
        ],
        figure: {
          label:
            "The reversed Carnot cycle of air on p and v, and on T and s, with states 1 to 4.",
          draw: airCycle,
        },
      };
    },
  ],
  past: {
    test: [
      "aa0d40dc-60e1-4e4c-bbc0-2627dbb2e993",
      "1eab3d48-fef3-49b7-bebc-122d7542ceb2",
      "1f38f0f6-2016-44ac-8dec-320cfe332552",
      "93e99031-6012-43b2-bfe4-6f11ab76f0e0",
    ],
    final: [
      "c7d5533b-f6b8-4c6c-82b0-cf798aca909b",
      "63be0496-c5cd-4ce5-84ed-c1493747fd40",
      "53abe3fa-f1be-4f7e-b377-30eed2a582b2",
      "6e7f219f-8c23-49a7-8101-1ec12ba9f83a",
      "f61cf8e7-c059-47e8-bab6-70809ed5c515",
      "f775adec-f72d-43cd-9d03-55c593b0a4e3",
    ],
  },
};
export default lesson;
