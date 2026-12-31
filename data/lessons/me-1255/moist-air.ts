import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  airChart,
  dewPoint,
  enthalpy,
  head,
  moisture,
  onAir,
  smooth,
  state,
  steam,
  tidy,
  wetBulb,
} from "./parts-me1255-c";

/** A thermometer that shows a height, with its name below. */
const thermometer = (x: number, top: number, part: string): Draw => [
  path(`M${x - 12} 296V60Q${x} 44 ${x + 12} 60V296`, { part }),
  circle(x, 316, 24, [], { part }),
  path(`M${x - 4} 312V${top}H${x + 4}V312z`, {
    part,
    fill: true,
    tone: "action",
  }),
  [100, 140, 180, 220, 260].map((y) => line(x + 14, y, x + 26, y, { part })),
];

// Air of 30 °C with half of the water that it could hold.
const w = moisture(30, 0.5);
const a = onAir(30, w);
const dew = onAir(dewPoint(30, 0.5), w);
const wetT = wetBulb(30, w);
const wet = onAir(wetT, moisture(wetT, 1));
const [foot] = onAir(30, 0);

const o = onAir(25, 10);
const [right, left, up, down] = [
  onAir(38, 10),
  onAir(15, 10),
  onAir(25, 18),
  onAir(25, 2.5),
];

// From 32 °C with 18 g, over a cold coil to 9 g, and then heated to 20 °C.
const out = onAir(32, 18);
const start = dewPoint(32, 0.6);
const end = dewPoint(20, moistureShare(20, 9));
const coil = onAir(end, 9);
const supply = onAir(20, 9);
/** The relative humidity of air with this much water. */
function moistureShare(t: number, grams: number) {
  return ((grams / (622 + grams)) * 101.325) / steam(t);
}
const falling = Array.from({ length: 9 }, (_, i) => {
  const t = start + ((end - start) * i) / 8;
  return onAir(t, moisture(t, 1));
});

const reheat: Draw = [
  airChart(false),
  line(out[0], out[1], falling[0][0], falling[0][1], {
    part: "cool",
    tone: "action",
  }),
  head((out[0] + falling[0][0]) / 2, out[1], "left", {
    part: "cool",
    tone: "action",
  }),
  smooth(falling, { part: "drip", tone: "action" }),
  line(coil[0], coil[1], supply[0], supply[1], {
    part: "warm",
    tone: "action",
  }),
  head((coil[0] + supply[0]) / 2 + 4, coil[1], "right", {
    part: "warm",
    tone: "action",
  }),
  state(out[0], out[1], "1", 22, -10, "cool"),
  state(coil[0], coil[1], "2", -20, -14, "drip warm"),
  state(supply[0], supply[1], "3", 22, 4, "warm"),
];

const lesson: Lesson = {
  id: "moist-air",
  course: "ME 1255",
  title: "Moist air and the psychrometric chart",
  topics: ["Principles of refrigeration and Air conditioning"],
  asked:
    "In four finals, for 2 to 4 marks: define psychrometry and explain two of its processes, or find the water and the heat that a cooling coil takes out of air.",
  recap: "write",
  stages: {
    bulbs: {
      label:
        "Two thermometers side by side. The left one is dry and shows 30 degrees. The bulb of the right one is wrapped in a wet cloth, and it shows only 22 degrees.",
      draw: [
        thermometer(230, 120, "dry"),
        text(230, 372, "dry bulb", { part: "dry" }),
        text(190, 120, "30 °C", { part: "dry", at: "end" }),
        thermometer(450, 184, "wet"),
        path("M418 290Q414 352 450 352Q486 352 482 290", {
          part: "wet",
          tone: "action",
        }),
        path("M424 302L434 344M476 302L466 344M450 346V352", {
          part: "wet",
          tone: "action",
        }),
        text(450, 386, "wet bulb", { part: "wet" }),
        text(494, 184, "22 °C", { part: "wet", at: "start" }),
        [0, 1, 2].map((i) =>
          path(`M${506 + i * 26} 336q-8 -12 0 -24t0 -24`, {
            part: "wet steam",
            tone: "action",
          }),
        ),
      ],
    },
    terms: {
      head: ["Word", "Meaning"],
      rows: [
        ["Specific humidity $w$", "Water for each kg of dry air"],
        ["Relative humidity $\\phi$", "Share of the most it can hold"],
        ["Dry bulb", "Normal thermometer"],
        ["Wet bulb", "With a wet cloth"],
        ["Dew point", "Where drops begin"],
      ],
    },
    chart: {
      label:
        "The psychrometric chart. Temperature is on the lower axis, water in the air on the right one. The curve of saturated air is the left edge. Point A has 30 degrees and lies on the curve of 50 percent. Level to the left on the edge is its dew point, 18 degrees. Along a slanted line up to the left is its wet bulb temperature, 22 degrees.",
      draw: [
        airChart(),
        line(a[0], a[1], foot, 352, { part: "dry", dashed: true }),
        line(a[0], a[1], 580, a[1], { part: "water", dashed: true }),
        line(a[0], a[1], dew[0], dew[1], { part: "dew", tone: "action" }),
        line(a[0], a[1], wet[0], wet[1], { part: "wet", tone: "action" }),
        state(dew[0], dew[1], "dew point", -92, -2, "dew"),
        state(wet[0], wet[1], "wet bulb", -78, -10, "wet"),
        state(a[0], a[1], "A", 26, 16, "a"),
      ],
    },
    cross: {
      label:
        "Four arrows from one point of the chart. Heating goes to the right, cooling to the left, adding water goes up, and removing water goes down.",
      draw: [
        airChart(false),
        arrow(o[0], o[1], right[0], right[1], {
          part: "heat",
          tone: "action",
        }),
        text(430, 268, "heating", { part: "heat", tone: "action" }),
        arrow(o[0], o[1], left[0], left[1], { part: "cool", tone: "action" }),
        text(270, 268, "cooling", { part: "cool", tone: "action" }),
        arrow(o[0], o[1], up[0], up[1], { part: "add", tone: "action" }),
        text(358, 168, "add water", {
          part: "add",
          tone: "action",
          at: "start",
        }),
        arrow(o[0], o[1], down[0], down[1], {
          part: "remove",
          tone: "action",
        }),
        text(358, 318, "remove water", {
          part: "remove",
          tone: "action",
          at: "start",
        }),
        state(o[0], o[1], "", 0, 0),
      ],
    },
    reheat: {
      label:
        "The way of summer air on the chart. From 1, at 32 degrees and 18 grams, it goes level to the left to the edge. Then it follows the edge down to 2, at 9 grams. Then it goes level to the right to 3, at 20 degrees.",
      draw: reheat,
    },
    write: {
      steps: [
        "Psychrometry: the study of air with water vapour in it",
        "$w = 0.622\\,\\dfrac{p_v}{p - p_v}$ and $\\phi = \\dfrac{p_v}{p_s}$",
        "Heating and cooling: level lines. Water in or out: up or down",
        "Drained water $= \\dot m_a(w_1 - w_2)$",
        "Load of the coil $= \\dot m_a(h_1 - h_2)$",
      ],
    },
  },
  scenes: [
    {
      id: "bulbs",
      title: "How wet is the air?",
      lines: [
        {
          say: "Air always carries some water vapour. Psychrometry is the study of this moist air. Air conditioning is built on it.",
          cue: "bulbs:dry,wet",
        },
        {
          say: "Take two thermometers, and wrap one bulb in a wet cloth. The water evaporates and takes heat from the bulb, so it shows less.",
          cue: "bulbs:wet,steam",
        },
        {
          say: "In dry air, water evaporates fast, and the two are far apart. In air that is full of water, they show the same.",
          cue: "bulbs:dry,wet",
        },
        {
          say: "There are two ways to say how much water there is. The specific humidity counts it: grams in each kilogram of dry air.",
          cue: "terms:1",
          formula: "w = \\dfrac{m_v}{m_a} = 0.622\\,\\dfrac{p_v}{p - p_v}",
        },
        {
          say: "The relative humidity compares it with the most that this air can hold. Warm air can hold much more than cold air.",
          cue: "terms:2",
          formula: "\\phi = \\dfrac{p_v}{p_s}",
        },
      ],
      stop: {
        question:
          "You heat the air of a closed room. No water comes in or goes out. What happens?",
        choices: [
          "$w$ and $\\phi$ both fall",
          "$w$ falls and $\\phi$ stays",
          "$w$ stays and $\\phi$ falls",
          "$w$ and $\\phi$ both stay",
        ],
        answer: 2,
        because:
          "The grams of water are the same, so $w$ stays. But warm air could hold more, so the same water is a smaller share. This is why heated rooms feel dry.",
      },
    },
    {
      id: "chart",
      title: "Everything on one chart",
      lines: [
        {
          say: "The psychrometric chart has the temperature below and the water on the right. Two values fix a point, and the chart gives all others.",
          cue: "chart:a,dry,water",
          formula: "",
        },
        {
          say: "Its left edge is saturated air, with a hundred percent. Beyond it, the water turns to drops.",
          cue: "chart:saturated",
        },
        {
          say: "Our air has thirty degrees and fifty percent. On the right we read thirteen grams of water.",
          cue: "chart:a,dry,half,water",
          formula: "w = 0.622 \\times \\dfrac{2.12}{99.2} = 0.0133",
        },
        {
          say: "Cool it without changing the water. We go level to the left, and at eighteen degrees it is full. This is the dew point.",
          cue: "chart:a,dew,saturated",
          formula: "",
        },
        {
          say: "The lines of the wet bulb go up to the left. They end at twenty two degrees. They are almost the same as lines of equal enthalpy.",
          cue: "chart:a,wet,saturated",
          formula: "h = 1.005\\,t + w(2501 + 1.88\\,t)",
        },
      ],
      stop: {
        question:
          "The air in a room has a dew point of 18 °C. Which glass gets wet on the outside?",
        say: "The air in a room has a dew point of eighteen degrees. Which glass gets wet on the outside?",
        choices: [
          "One with water at 12 °C",
          "One with water at 22 °C",
          "One with water at 30 °C",
          "None, because the room is not saturated",
        ],
        answer: 0,
        because:
          "The air at the glass cools to 12 °C. That is below its dew point, so it can't keep all its water. The rest of the room stays far from saturated.",
      },
    },
    {
      id: "cross",
      title: "Four basic processes",
      lines: [
        {
          say: "Heating and cooling alone don't change the water. They are level lines. This is called sensible heating and sensible cooling.",
          cue: "cross:heat,cool",
          formula: "",
        },
        {
          say: "A heater does the first. A coil does the second, as long as it is warmer than the dew point.",
          cue: "cross:heat,cool",
        },
        {
          say: "Humidifying adds water, for example with steam or a fine spray. Dehumidifying takes water out, with a cold coil or with a drying agent.",
          cue: "cross:add,remove",
        },
      ],
    },
    {
      id: "reheat",
      title: "A cold coil in summer",
      lines: [
        {
          say: "Real plants mix them. Warm wet air meets a very cold coil. First it only cools, up to the dew point.",
          cue: "reheat:cool",
        },
        {
          say: "Then water drips off, and the air follows the edge down. The coil takes out sensible and latent heat.",
          cue: "reheat:drip",
          formula: "\\dot Q = \\dot m_a(h_1 - h_2)",
        },
        {
          say: "Now it is dry enough, but too cold. A small heater brings it to the right temperature.",
          cue: "reheat:warm",
          formula: "\\dot Q = \\dot m_a(h_3 - h_2)",
        },
        {
          say: "Each kilogram went from eighteen to nine grams. With two kilograms of air in a second, eighteen grams of water drip off.",
          cue: "reheat",
          formula: "\\dot m_a(w_1 - w_2) = 2(18 - 9)\\ \\text{g/s}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define psychrometry, and draw the chart with its curved left edge.",
          cue: "write:1",
        },
        {
          say: "Specific humidity counts the water. Relative humidity is a share of what fits in.",
          cue: "write:2",
        },
        {
          say: "Show each process as an arrow, with an example. In a sum, use the kilograms of dry air for both the water and the heat.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const t = rand.of([20, 24, 28, 32]);
    const share = rand.of([0.4, 0.5, 0.6]);
    const ps = tidy(steam(t), 2);
    const pv = tidy(ps * share, 3);
    const grams = (622 * pv) / (101.3 - pv);
    const flow = rand.of([1.5, 2, 3]);
    const w1 = rand.of([16, 18, 20]);
    const w2 = rand.of([8, 9, 10]);
    const h1 = rand.of([72, 76, 80]);
    const h2 = rand.of([32, 35, 38]);
    const rise = rand.of([6, 10, 15]);
    const volume = rand.of([60, 90, 120]);
    const warm = rand.of([25, 30, 35]);
    const h = enthalpy(warm, 12);
    return [
      number(
        `Air of ${t} °C has a relative humidity of ${tidy(share * 100, 0)}%. Saturated steam of ${t} °C has a pressure of ${ps} kPa, and the air has 101.3 kPa in all. How much water is there for each kilogram of dry air, in g?`,
        grams,
        "g",
        `$p_v = ${share} \\times ${ps} = ${pv}$ kPa. Then $w = 0.622 \\times \\dfrac{${pv}}{101.3 - ${pv}} = ${tidy(grams / 1000, 5)}$ kg, or ${tidy(grams, 1)} g.`,
      ),
      number(
        `${flow} kg/s of dry air flow over a cold coil. The humidity falls from ${w1} to ${w2} g for each kilogram. How much water drips off, in kg per hour?`,
        flow * (w1 - w2) * 3.6,
        "kg/h",
        `$${flow} \\times (${w1} - ${w2}) = ${tidy(flow * (w1 - w2))}$ g/s. Times 3600 s: ${tidy(flow * (w1 - w2) * 3.6)} kg/h.`,
      ),
      number(
        `${flow} kg/s of dry air flow over a cold coil. The enthalpy falls from ${h1} to ${h2} kJ/kg. How big is the coil, in TR of 3.5 kW? Leave out the heat of the drops.`,
        (flow * (h1 - h2)) / 3.5,
        "TR",
        `$\\dot Q = ${flow} \\times (${h1} - ${h2}) = ${tidy(flow * (h1 - h2))}$ kW. Divide by 3.5: ${tidy((flow * (h1 - h2)) / 3.5, 1)} TR.`,
      ),
      number(
        `A heater warms ${volume} m³ of air in a minute by ${rise} K. No water comes in. How much power does it need, in kW? Take 1.2 kg/m³ and 1.02 kJ/kg K.`,
        (volume / 60) * 1.2 * 1.02 * rise,
        "kW",
        `The mass flow is $${volume} \\times 1.2/60 = ${tidy((volume * 1.2) / 60, 2)}$ kg/s. Times $1.02 \\times ${rise}$: ${tidy((volume / 60) * 1.2 * 1.02 * rise, 1)} kW.`,
      ),
      number(
        `Air of ${warm} °C has 12 g of water for each kilogram of dry air. How big is its enthalpy, in kJ/kg? Use $h = 1.005\\,t + w(2501 + 1.88\\,t)$.`,
        h,
        "kJ/kg",
        `$1.005 \\times ${warm} + 0.012 \\times (2501 + 1.88 \\times ${warm}) = ${tidy(1.005 * warm, 1)} + ${tidy(0.012 * (2501 + 1.88 * warm), 1)} = ${tidy(h, 1)}$. Use kilograms for $w$, so 0.012.`,
      ),
      sort(
        rand,
        "Which way does the air go on the chart?",
        {
          Level: [
            "A room heater warms the air",
            "A coil just above the dew point cools it",
          ],
          Up: ["Steam is blown into the air"],
          "Down and to the left": ["Drops run off a very cold coil"],
        },
        "Level means the same grams of water. Steam adds water at almost the same temperature. A cold coil takes out both heat and water.",
      ),
      choice(
        rand,
        "The dry and the wet bulb thermometer show the same. What does this tell you?",
        [
          "The air is saturated, so nothing evaporates from the cloth",
          "The air is completely dry, so the cloth can't cool",
          "The air has the lowest enthalpy it can have",
          "The air is warmer than its dew point",
        ],
        "The wet bulb is cooler only when water evaporates. Full air takes up none. Then dry bulb, wet bulb and dew point are all equal.",
      ),
      order(
        rand,
        "Warm wet air has to become cool and dry. Put what happens in order.",
        [
          "It cools down to its dew point",
          "Water drips off while it cools further",
          "It leaves the coil, saturated and too cold",
          "A heater brings it to the wanted temperature",
        ],
        "No water leaves before the dew point. Heating at the end lowers the relative humidity, but not the grams of water.",
      ),
    ];
  },
  written: [
    (rand) => {
      const flow = rand.of([45, 60, 90]);
      const dry = tidy(flow / 0.843 / 60, 3);
      return {
        ask: `An air conditioning plant supplies ${flow} m³ of air in a minute, at 20 °C with 9 g of water for each kilogram of dry air. A kilogram of this air takes 0.843 m³. It takes air from outside at 32 °C with 18 g and $h = 78$ kJ/kg. A coil first cools it until it is saturated at 9 g ($h = 35$ kJ/kg), and then a heater warms it ($h = 43$ kJ/kg). Show this on the chart. Find the water drained in a minute, the capacity of the coil in TR, and the power of the heater. Leave out the heat of the drops.`,
        guide: [
          [
            2,
            "The chart: level to the left to the saturation curve, along it down to 9 g, then level to the right to 20 °C",
          ],
          [
            1,
            `$\\dot m_a = \\dfrac{${flow}}{0.843 \\times 60} = ${dry}$ kg/s of dry air`,
          ],
          [
            1,
            `Water: $${dry} \\times (0.018 - 0.009) \\times 60 = ${tidy(dry * 0.009 * 60, 2)}$ kg/min`,
          ],
          [
            1,
            `Coil: $${dry} \\times (78 - 35) = ${tidy(dry * 43, 1)}$ kW, or ${tidy((dry * 43) / 3.5, 1)} TR`,
          ],
          [1, `Heater: $${dry} \\times (43 - 35) = ${tidy(dry * 8, 1)}$ kW`],
        ],
        figure: {
          label:
            "The way of the air on the chart: from 1 to the edge, down along it to 2, and level to the right to 3.",
          draw: reheat,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "f966d30d-257e-4ffc-b56e-c8e9842d289c",
      "ed8eec78-3a42-4409-8cf6-fdc46630d5f3",
      "1b73abd4-3d4a-47b7-b733-eb4a23d0e4c3",
      "6f15bf46-4821-4f83-baf7-c3a8d916cca0",
    ],
  },
};
export default lesson;
