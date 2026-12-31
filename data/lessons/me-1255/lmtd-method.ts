import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { along, hatch, head, logMean, smooth, tidy } from "./parts-me1255-c";

const high = (t: number) => 350 - (t / 110) * 310;
type Ends = [number, number];
/** Both temperatures along the exchanger. The cold ends are left and right. */
const profiles = (hot: Ends, cold: Ends): Draw => {
  const both = along(hot, cold);
  const curve = (which: "hot" | "cold") =>
    smooth(
      Array.from({ length: 11 }, (_, i): [number, number] => [
        110 + i * 46,
        high(both(i / 10)[which]),
      ]),
      { part: which, tone: which === "hot" ? "action" : "ink" },
    );
  const rises = cold[1] > cold[0];
  const [x, back] = [340, rises ? "right" : "left"] as const;
  return [
    arrow(110, 350, 110, 14),
    arrow(110, 350, 620, 350),
    line(570, 350, 570, 30, { tone: "soft" }),
    text(126, 6, "T", { at: "start" }),
    text(610, 384, "area", { at: "end" }),
    curve("hot"),
    curve("cold"),
    head(x, high(both(0.5).hot), "right", { part: "hot", tone: "action" }),
    head(x, high(both(0.5).cold), back, { part: "cold" }),
    text(96, high(hot[0]), String(hot[0]), {
      part: "hot",
      tone: "action",
      at: "end",
    }),
    text(586, high(hot[1]) - (cold[1] > 45 && rises ? 8 : 0), String(hot[1]), {
      part: "hot",
      tone: "action",
      at: "start",
    }),
    text(96, high(cold[0]), String(cold[0]), { part: "cold", at: "end" }),
    text(
      586,
      high(cold[1]) + (cold[1] > 45 && rises ? 8 : 0),
      String(cold[1]),
      {
        part: "cold",
        at: "start",
      },
    ),
    line(134, high(both(0.06).hot) + 6, 134, high(both(0.06).cold) - 6, {
      part: "gap1",
      dashed: true,
    }),
    text(150, high((hot[0] + cold[0]) / 2) + 18, "ΔT_1", {
      part: "gap1",
      at: "start",
    }),
    line(552, high(both(0.96).hot) + 4, 552, high(both(0.96).cold) - 4, {
      part: "gap2",
      dashed: true,
    }),
  ];
};
const parallel: Draw = [
  profiles([100, 60], [20, 50]),
  text(536, 256, "ΔT_2", { part: "gap2", at: "end" }),
];
const counter: Draw = [
  profiles([100, 60], [50, 20]),
  text(536, 236, "ΔT_2", { part: "gap2", at: "end" }),
];
const slice: Draw = [
  parallel,
  line(290, high(along([100, 60], [20, 50])(0.39).hot), 290, 350, {
    part: "slice",
  }),
  line(326, high(along([100, 60], [20, 50])(0.47).hot), 326, 350, {
    part: "slice",
  }),
  text(308, 384, "dA", { part: "slice" }),
];

const dirt: Draw = [
  path("M280 40H350V330H280z", { part: "wall" }),
  hatch(280, 40, 70, 290, { part: "wall", tone: "soft" }),
  path("M350 40Q376 60 368 90T380 150T366 210T382 270T370 330H350z", {
    part: "dirt",
    tone: "action",
  }),
  text(315, 366, "wall", { part: "wall" }),
  text(400, 90, "dirt", { part: "dirt", tone: "action", at: "start" }),
  arrow(110, 185, 270, 185, { part: "heat" }),
  arrow(396, 185, 560, 185, { part: "heat" }),
  text(150, 220, "Q", { part: "heat" }),
];

const lesson: Lesson = {
  id: "lmtd-method",
  course: "ME 1255",
  title: "LMTD, effectiveness and fouling",
  topics: ["Heat exchangers"],
  asked:
    "In five of nine finals, for 2 to 6 marks: the length of a counter flow exchanger, the derivation of the LMTD, or what effectiveness and fouling mean. Class tests ask the same and the temperature profiles.",
  recap: "write",
  stages: {
    parallel: {
      label:
        "Temperatures along a parallel flow exchanger. The hot fluid falls from 100 to 60 degrees, and the cold one rises from 20 to 50. Both curves are steep at the left and come close to each other at the right.",
      draw: parallel,
    },
    counter: {
      label:
        "Temperatures along a counter flow exchanger. The hot fluid falls from 100 at the left to 60 at the right. The cold one enters at the right with 20 and leaves at the left with 50. The distance between the curves is nearly the same everywhere.",
      draw: counter,
    },
    slice: {
      label:
        "The curves of parallel flow with a thin slice of the area, dA, marked in it.",
      draw: slice,
    },
    derive: {
      steps: [
        "One slice: $d\\dot Q = U\\,\\Delta T\\,dA$",
        "$dT_h = -d\\dot Q/C_h$, $\\;dT_c = d\\dot Q/C_c$",
        "$\\dfrac{d(\\Delta T)}{\\Delta T} = -UB\\,dA$, $\\;B = \\frac{1}{C_h} + \\frac{1}{C_c}$",
        "Integrate: $\\ln\\dfrac{\\Delta T_2}{\\Delta T_1} = -UAB$",
        "Put in $B = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\dot Q}$, solve for $\\dot Q$",
      ],
    },
    dirt: {
      label:
        "A wall with an uneven layer of dirt on its right side. The heat Q has to pass both.",
      draw: dirt,
    },
    write: {
      steps: [
        "$\\dot Q = \\dot m_hc_h\\,\\Delta T_h = \\dot m_cc_c\\,\\Delta T_c$",
        "Draw the profile. $\\Delta T_1$ and $\\Delta T_2$ are at its two ends",
        "$\\Delta T_{lm} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$",
        "$A = \\dfrac{\\dot Q}{U\\,\\Delta T_{lm}}$, tube: $L = A/\\pi d$",
        "$\\varepsilon = \\dfrac{\\dot Q}{C_{min}(T_{h,in} - T_{c,in})}$",
      ],
    },
  },
  scenes: [
    {
      id: "profiles",
      title: "Temperatures along the way",
      lines: [
        {
          say: "Hot oil enters with a hundred degrees and leaves with sixty. It warms water from twenty to fifty. What happens in between?",
          cue: "parallel:hot,cold",
        },
        {
          say: "In parallel flow, both enter at the left. There the difference is eighty degrees, so much heat goes over. At the end only ten are left.",
          cue: "parallel:gap1,gap2,hot,cold",
        },
        {
          say: "In counter flow, the water enters at the right and leaves at the left. Now the difference stays between fifty and forty.",
          cue: "counter:gap1,gap2,cold",
        },
      ],
    },
    {
      id: "mean",
      title: "The right mean",
      lines: [
        {
          say: "The heat is U times the area, times a difference. But which one, when it changes along the way? We need a mean.",
          text: "The heat is $U$ times the area, times a difference. But which one, when it changes along the way? We need a mean.",
          cue: "parallel:gap1,gap2",
          formula: "\\dot Q = UA\\,\\Delta T_{lm}",
        },
        {
          say: "Take a thin slice of the area. The heat that passes there cools the hot fluid a bit, and warms the cold one a bit.",
          cue: "slice:slice,hot,cold",
          formula: "d\\dot Q = U\\,\\Delta T\\,dA",
        },
        {
          say: "Subtract the two changes. The difference shrinks in proportion to itself. That is an exponential, and so a logarithm comes in.",
          cue: "derive:3",
          formula: "",
        },
        {
          say: "Integrate from one end to the other. Then replace both heat capacities by the heat over the change of temperature.",
          cue: "derive:5",
        },
        {
          say: "The result is the log mean temperature difference, L M T D. It holds for counter flow too.",
          text: "The result is the log mean temperature difference, LMTD. It holds for counter flow too.",
          cue: "slice:gap1,gap2",
          formula:
            "\\Delta T_{lm} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}",
        },
      ],
      stop: {
        question:
          "Oil cools from 90 to 50 °C in counter flow, and water warms from 20 to 60 °C. What are the two differences at the ends?",
        say: "Oil cools from ninety to fifty degrees in counter flow, and water warms from twenty to sixty degrees. What are the two differences at the ends?",
        choices: [
          "70 K and 10 K",
          "40 K and 40 K",
          "70 K and 30 K",
          "30 K and 30 K",
        ],
        answer: 3,
        because:
          "The hot inlet lies beside the cold outlet: $90 - 60 = 30$. At the other end $50 - 20 = 30$. When both are equal, the mean is just 30 K. 70 and $-10$ would be parallel flow, and that is impossible here.",
      },
    },
    {
      id: "example",
      title: "Which one is smaller?",
      lines: [
        {
          say: "One kilogram of water in a second has to get from twenty to fifty degrees. First the heat.",
          cue: "counter:cold",
          formula: "\\dot Q = 1 \\times 4.2 \\times 30 = 126\\text{ kW}",
        },
        {
          say: "In parallel flow, the mean difference is only thirty four degrees.",
          cue: "parallel:gap1,gap2",
          formula: "\\dfrac{80 - 10}{\\ln(80/10)} = 33.7\\text{ K}",
        },
        {
          say: "In counter flow it is forty five.",
          cue: "counter:gap1,gap2",
          formula: "\\dfrac{50 - 40}{\\ln(50/40)} = 44.8\\text{ K}",
        },
        {
          say: "So counter flow needs a quarter less area for the same job. With U of seven hundred, it is four square metres.",
          text: "So counter flow needs a quarter less area for the same job. With $U$ = 700 W/m² K, it is four square metres.",
          cue: "counter",
          formula: "A = \\dfrac{126\\,000}{700 \\times 44.8} = 4.0\\text{ m}^2",
        },
      ],
    },
    {
      id: "effect",
      title: "Effectiveness and dirt",
      lines: [
        {
          say: "How good is an exchanger? Compare its heat with the most that is possible at all: the weaker fluid goes all the way to the inlet of the other.",
          cue: "counter:hot,cold",
          formula:
            "\\varepsilon = \\dfrac{\\dot Q}{C_{min}(T_{h,in} - T_{c,in})}",
        },
        {
          say: "Here C is mass flow times specific heat, and the smaller one counts, because that fluid changes its temperature most.",
          text: "Here $C$ is mass flow times specific heat, and the smaller one counts, because that fluid changes its temperature most.",
          cue: "counter:hot",
          formula: "\\varepsilon = \\dfrac{100 - 60}{100 - 20} = 0.5",
        },
        {
          say: "After months, dirt and lime cover the walls. This is fouling. It is one more resistance, so the same area passes less heat.",
          cue: "dirt:dirt,wall,heat",
          formula: "R_f = \\dfrac{1}{U_{dirty}} - \\dfrac{1}{U_{clean}}",
        },
      ],
      stop: {
        question:
          "Steam condenses at 60 °C on tubes, and the water in them warms from 20 to 40 °C. How does the line of the steam look?",
        say: "Steam condenses at sixty degrees on tubes, and the water in them warms from twenty to forty degrees. How does the line of the steam look?",
        choices: [
          "It falls from 60 to 40 °C",
          "It is level at 60 °C",
          "It rises together with the water",
          "It falls from 60 to 20 °C",
        ],
        answer: 1,
        because:
          "Steam gives off latent heat while it condenses, and its temperature stays the same. Then the direction of flow makes no difference: 40 K and 20 K are at the ends.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First the heat, from the fluid that you know completely. It also gives the missing temperature.",
          cue: "write:1",
        },
        {
          say: "Then draw the profile. It shows which temperatures lie at the same end.",
          cue: "write:2",
        },
        {
          say: "Then the log mean, the area, and the length of the tube.",
          cue: "write:4",
        },
        {
          say: "Effectiveness is the real heat over the most that is possible.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [d1, d2] = rand.of([
      [60, 20],
      [50, 30],
      [80, 25],
      [45, 15],
    ]);
    const hIn = rand.of([90, 100, 110]);
    const hOut = rand.of([60, 65, 70]);
    const cOut = rand.of([40, 45, 50]);
    const a = hIn - cOut;
    const b = hOut - 20;
    const flow = rand.of([0.5, 1, 1.5]);
    const heat = flow * 4.2 * (cOut - 20);
    const area = (heat * 1000) / (800 * logMean(a, b));
    const steam = rand.of([40, 45, 50]);
    const sa = steam - 18;
    const sb = steam - 28;
    const size = rand.of([30, 40, 50]);
    const clean = rand.of([1000, 1250, 2000]);
    const dirty = rand.of([500, 625, 800]);
    const ch = rand.of([3, 4, 5]);
    const cc = rand.of([6, 8, 10]);
    const drop = rand.of([24, 30, 48]);
    const loss = rand.of([2, 4, 5]);
    return [
      number(
        `The temperature differences at the two ends of an exchanger are ${d1} K and ${d2} K. How big is the LMTD, in K?`,
        logMean(d1, d2),
        "K",
        `$\\dfrac{${d1} - ${d2}}{\\ln(${d1}/${d2})} = \\dfrac{${d1 - d2}}{${tidy(Math.log(d1 / d2), 3)}} = ${tidy(logMean(d1, d2), 1)}$ K. It is always a bit below the simple mean of ${(d1 + d2) / 2} K.`,
        1,
      ),
      number(
        `In a counter flow exchanger, oil cools from ${hIn} to ${hOut} °C, and water warms from 20 to ${cOut} °C. How big is the LMTD, in K?`,
        logMean(a, b),
        "K",
        `The ends are $${hIn} - ${cOut} = ${a}$ K and $${hOut} - 20 = ${b}$ K. ${a === b ? `Both are equal, so the mean is ${a} K.` : `$\\dfrac{${a} - ${b}}{\\ln(${a}/${b})} = ${tidy(logMean(a, b), 1)}$ K.`}`,
        1,
      ),
      number(
        `${flow} kg/s of water (4.2 kJ/kg K) are heated from 20 to ${cOut} °C by oil that cools from ${hIn} to ${hOut} °C in counter flow. $U$ is 800 W/m² K. How much area is needed, in m²?`,
        area,
        "m²",
        `$\\dot Q = ${flow} \\times 4.2 \\times ${cOut - 20} = ${tidy(heat)}$ kW, and the LMTD is ${tidy(logMean(a, b), 1)} K. $A = \\dfrac{${tidy(heat * 1000, 0)}}{800 \\times ${tidy(logMean(a, b), 1)}} = ${tidy(area, 2)}$ m².`,
      ),
      number(
        `Steam condenses at ${steam} °C. Lake water enters the tubes with 18 °C and leaves with 28 °C. The tubes have ${size} m², and $U$ is 2000 W/m² K. How much heat passes, in kW?`,
        2 * size * logMean(sa, sb),
        "kW",
        `The ends are ${sa} K and ${sb} K, so the LMTD is ${tidy(logMean(sa, sb), 2)} K. $\\dot Q = 2000 \\times ${size} \\times ${tidy(logMean(sa, sb), 2)} = ${tidy(2 * size * logMean(sa, sb), 0)}$ kW.`,
      ),
      number(
        `An exchanger had $U$ = ${clean} W/m² K when it was new. After a year it has ${dirty}. How big is the fouling factor, in $10^{-4}$ m² K/W?`,
        1e4 / dirty - 1e4 / clean,
        "10⁻⁴ m² K/W",
        `$R_f = \\dfrac{1}{${dirty}} - \\dfrac{1}{${clean}} = ${tidy(1e4 / dirty, 1)} \\times 10^{-4} - ${tidy(1e4 / clean, 1)} \\times 10^{-4} = ${tidy(1e4 / dirty - 1e4 / clean, 1)} \\times 10^{-4}$ m² K/W.`,
      ),
      number(
        `Hot oil with $C$ = ${ch} kW/K enters with 100 °C and cools by ${drop} K. Water with $C$ = ${cc} kW/K enters with 20 °C. How big is the effectiveness, in %?`,
        (100 * drop) / 80,
        "%",
        `The oil has the smaller $C$. $\\dot Q = ${ch} \\times ${drop} = ${ch * drop}$ kW, and at most $${ch} \\times (100 - 20) = ${ch * 80}$ kW are possible. $\\varepsilon = ${tidy((100 * drop) / 80, 1)}$%.`,
      ),
      number(
        `Hot water gives off 200 kW in an exchanger with $U$ = 1000 W/m² K and 5 m². It is badly insulated, and ${loss}% of this heat goes to the room. How big is the LMTD, from the heat that the cold side gets, in K?`,
        (200 * (100 - loss)) / 100 / 5,
        "K",
        `The cold water gets $200 \\times ${tidy(1 - loss / 100, 2)} = ${tidy(200 * (1 - loss / 100), 1)}$ kW. $\\Delta T_{lm} = \\dfrac{\\dot Q}{UA} = \\dfrac{${tidy(200000 * (1 - loss / 100), 0)}}{1000 \\times 5} = ${tidy((200 * (100 - loss)) / 500, 1)}$ K.`,
        1,
      ),
      choice(
        rand,
        "Why is a counter flow exchanger more effective than a parallel one of the same size?",
        [
          "Its mean temperature difference is bigger",
          "Its $U$ is always bigger, because the fluids meet head on",
          "Its hot fluid has more energy",
          "It has more area than parallel flow",
        ],
        "The fluids and the wall are the same, so $U$ is about the same. But the difference stays even along the way, and its log mean is bigger.",
      ),
      order(
        rand,
        "Water has to be heated from 20 to 60 °C. You know both mass flows, the inlet of the hot fluid, $U$ and the diameter of the tube. Find the length: put the steps in order.",
        [
          "Find the heat from the cold water",
          "Find how warm the hot fluid leaves",
          "Find the differences at both ends",
          "Find the log mean",
          "Find the area, and then the length",
        ],
        "The heat comes from the fluid with all temperatures known. The other outlet is needed before you can take the differences.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mc = rand.of([0.8, 1, 1.4]);
      const d = rand.of([20, 25]);
      const heat = tidy(mc * 4.2 * 45, 1);
      const out = tidy(140 - heat / (1.8 * 4.3), 1);
      const e1 = 140 - 70;
      const e2 = tidy(out - 25, 1);
      const mean = tidy(logMean(e1, e2), 1);
      const area = tidy((heat * 1000) / (600 * mean), 2);
      return {
        ask: `A counter flow double pipe exchanger heats ${mc} kg/s of water (4.2 kJ/kg K) from 25 °C to 70 °C. The hot fluid is water from deep in the ground: 1.8 kg/s with 4.3 kJ/kg K, and it enters with 140 °C. The thin inner tube has a diameter of ${d} mm, and $U$ is 600 W/m² K. How long does the exchanger have to be?`,
        guide: [
          [1, `$\\dot Q = ${mc} \\times 4.2 \\times (70 - 25) = ${heat}$ kW`],
          [
            1,
            `Hot outlet: $140 - \\dfrac{${heat}}{1.8 \\times 4.3} = ${out}$ °C`,
          ],
          [
            1,
            `Ends in counter flow: $140 - 70 = ${e1}$ K and $${out} - 25 = ${e2}$ K`,
          ],
          [
            1,
            `$\\Delta T_{lm} = \\dfrac{${e2} - ${e1}}{\\ln(${e2}/${e1})} = ${mean}$ K`,
          ],
          [
            1,
            `$A = \\dfrac{${tidy(heat * 1000, 0)}}{600 \\times ${mean}} = ${area}$ m²`,
          ],
          [
            1,
            `$L = \\dfrac{A}{\\pi d} = \\dfrac{${area}}{\\pi \\times ${d / 1000}} = ${tidy(area / (Math.PI * (d / 1000)), 0)}$ m`,
          ],
        ],
      };
    },
    () => ({
      ask: "Derive the log mean temperature difference for a double pipe exchanger in parallel flow. Draw its temperature profile.",
      guide: [
        [
          1,
          "The profile: the hot curve falls, the cold one rises, with $\\Delta T_1$ at the inlet and $\\Delta T_2$ at the outlet",
        ],
        [
          1,
          "$d\\dot Q = U\\,\\Delta T\\,dA = -C_h\\,dT_h = C_c\\,dT_c$, so $d(\\Delta T) = -d\\dot Q\\left(\\dfrac{1}{C_h} + \\dfrac{1}{C_c}\\right)$",
        ],
        [
          1,
          "Integrate: $\\ln\\dfrac{\\Delta T_2}{\\Delta T_1} = -UA\\left(\\dfrac{1}{C_h} + \\dfrac{1}{C_c}\\right)$",
        ],
        [
          1,
          "$\\dfrac{1}{C_h} + \\dfrac{1}{C_c} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\dot Q}$, so $\\dot Q = UA\\,\\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$",
        ],
      ],
      figure: {
        label: "The temperature profile of parallel flow, with a slice dA.",
        draw: slice,
      },
    }),
  ],
  past: {
    test: [
      "52886daf-2044-480a-b6d8-30e1a48a8539",
      "94f655cf-dbc9-4c12-a2f6-f9a8139750f2",
      "a114175e-eea5-4f76-9c55-719432683873",
    ],
    final: [
      "641280c9-4a33-4b0b-bd87-2c82b53d0c8b",
      "94f655cf-dbc9-4c12-a2f6-f9a8139750f2",
      "3d48d4ee-37f9-43be-94f5-b9d042b50108",
      "98d812ef-467f-4646-be6f-9cd26ae079e8",
      "5b5bc0f0-4271-4440-9d99-b070a9dd5a2a",
    ],
  },
};
export default lesson;
