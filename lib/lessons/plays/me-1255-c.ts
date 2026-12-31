import {
  airChart,
  along,
  boiling,
  boilingCurve,
  cycle,
  dewPoint,
  hatch,
  head,
  logMean,
  moisture,
  onAir,
  onBoiling,
  onChart,
  pressureEnthalpy,
  state,
  steam,
  through,
  tidy,
  wave,
  wetBulb,
} from "@/data/lessons/me-1255/parts-me1255-c";
import { arrow, box, circle, dot, line, path, text } from "../draw";
import type { Play } from "../types";

/** The best COP of a refrigerator between two temperatures in °C. */
const ideal = (cold: number, room: number) => (cold + 273) / (room - cold);

/** Moist air. What it can't hold drips off, so its moisture has a top. */
function air(t: number, grams: number) {
  const full = moisture(t, 1);
  const w = Math.min(grams, full);
  const rh = (w * 101.325) / (622 + w) / steam(t);
  return { w, rh, dew: dewPoint(t, rh), drips: grams - w };
}

/** A brick wall of 200 mm with one more layer, for each square metre. */
function wall(thick: number, k: number) {
  const parts = [1 / 25, 0.2 / 0.7, thick / 1000 / k, 1 / 10];
  const sum = parts.reduce((all, one) => all + one, 0);
  const flux = 18 / sum;
  let t = 40;
  return {
    flux,
    falls: parts.map((r) => r * flux),
    at: parts.map((r) => (t -= r * flux)),
  };
}

/** Resistance times 2πL of a pipe of 8 mm radius under a cover. */
const covered = (r2: number, k: number, h: number) =>
  Math.log(r2 / 8) / k + 1000 / (r2 * h);
const share = (cover: number, k: number, h: number) =>
  covered(8, k, h) / covered(8 + cover, k, h);

/** Two plates of 800 K and 400 K with shields between them. */
function shields(plate: number, sheet: number, count: number) {
  const bare = 2 / plate - 1;
  const sum = bare + count * (2 / sheet - 1);
  const [hot, cold] = [800 ** 4, 400 ** 4];
  return {
    share: bare / sum,
    flux: (5.67e-11 * (hot - cold)) / sum,
    /** How hot each sheet gets. */
    sheets: Array.from({ length: count }, (_, i) => {
      const before = 1 / plate + 1 / sheet - 1 + i * (2 / sheet - 1);
      return (hot - ((hot - cold) * before) / sum) ** 0.25;
    }),
  };
}

/** Oil of 100 °C and 3.15 kW/K against water of 20 °C, with U = 0.7 kW/m² K. */
function exchanger(counter: number, area: number, water: number) {
  const [oil, cold] = [3.15, 4.2 * water];
  const [small, big] = [Math.min(oil, cold), Math.max(oil, cold)];
  const [c, ntu] = [small / big, (0.7 * area) / small];
  const good = counter
    ? 1 - c < 1e-6
      ? ntu / (1 + ntu)
      : (1 - Math.exp(-ntu * (1 - c))) / (1 - c * Math.exp(-ntu * (1 - c)))
    : (1 - Math.exp(-ntu * (1 + c))) / (1 + c);
  const heat = good * small * 80;
  return { heat, oil: 100 - heat / oil, water: 20 + heat / cold };
}

const region = (excess: number) =>
  excess < 5
    ? "natural convection"
    : excess <= 30
      ? "nucleate boiling"
      : excess < 120
        ? "transition boiling"
        : "film boiling";

const minus = (value: number) => String(value).replace("-", "−");

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "refrigeration-basics": {
    knobs: [
      {
        id: "cold",
        name: "Cold space",
        unit: "°C",
        from: -30,
        to: 10,
        step: 1,
        start: 4,
      },
      {
        id: "room",
        name: "Room",
        unit: "°C",
        from: 20,
        to: 45,
        step: 1,
        start: 35,
      },
    ],
    goals: [
      {
        ask: "Keep the food at 4 °C. Let the ideal machine need at most 8 W for 100 W of cooling.",
        hint: "That is a COP of $100/8 = 12.5$. The food has 277 K, so the lift may be $277/12.5 \\approx 22$ K.",
        done: ({ cold, room }) => cold === 4 && ideal(cold, room) >= 12.5,
      },
      {
        ask: "Now a freezer of −18 °C or colder. Its ideal COP has to be above 6.",
        hint: "$T_C$ is 255 K. The lift has to stay below $255/6 = 42.5$ K, so the room has to be cool.",
        done: ({ cold, room }) => cold <= -18 && ideal(cold, room) > 6,
      },
      {
        ask: "The room has 40 °C. Find the coldest space for which the ideal COP is still 5 or more.",
        hint: "$T_C = 5(T_H - T_C)$ gives $T_C = \\frac{5}{6}T_H$. Use 313 K, and turn it back into °C.",
        done: ({ cold, room }) => room === 40 && cold === -12,
      },
    ],
    show: ({ cold, room }) => {
      const cop = ideal(cold, room);
      const work = 100 / cop;
      const top = 350 - 200 - 2 * work;
      return {
        label: `Two columns of the same height. The left one is 100 watts from the cold space with ${work.toFixed(1)} watts of work on top. The right one is the heat for the room, ${(100 + work).toFixed(1)} watts.`,
        draw: [
          box(170, 150, 180, 200, "Q_C = 100", { tone: "action" }),
          path(`M170 ${top}H350V150H170z`, { fill: true }),
          text(154, (150 + top) / 2, `W = ${work.toFixed(1)}`, { at: "end" }),
          arrow(370, 250, 430, 250),
          box(450, top, 180, 350 - top, `Q_H = ${(100 + work).toFixed(1)}`),
          text(260, 384, `from ${minus(cold)} °C`),
          text(540, 384, `to ${room} °C`),
        ],
        read: [
          ["Ideal COP as refrigerator", cop.toFixed(2)],
          ["Ideal COP as heat pump", (cop + 1).toFixed(2)],
        ],
      };
    },
  },
  "vapor-compression": {
    knobs: [
      {
        id: "low",
        name: "Evaporator",
        unit: "°C",
        from: -30,
        to: 10,
        step: 1,
        start: -10,
      },
      {
        id: "high",
        name: "Condenser",
        unit: "°C",
        from: 25,
        to: 55,
        step: 1,
        start: 45,
      },
      {
        id: "sub",
        name: "Subcooling of the liquid",
        unit: "K",
        from: 0,
        to: 15,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Keep the evaporator at −10 °C or colder, and get a COP of at least 4.5.",
        hint: "A lower condenser pressure means less work. Subcooling adds cooling and costs no work here.",
        done: ({ low, high, sub }) =>
          low <= -10 && cycle(low, high, sub).cop >= 4.5,
      },
      {
        ask: "A freezer in a hot kitchen: evaporator −25 °C or colder, condenser 40 °C or hotter. At most 32% may flash into vapour in the valve.",
        hint: "Point 4 has to move to the left, towards the liquid. Which slider moves point 3 to the left?",
        done: ({ low, high, sub }) =>
          low <= -25 && high >= 40 && cycle(low, high, sub).flash <= 0.32,
      },
      {
        ask: "Reach a COP of 8 with an evaporator of 0 °C or colder.",
        hint: "Bring the two pressures close together: evaporator as warm, and condenser as cool as you may.",
        done: ({ low, high, sub }) =>
          low <= 0 && cycle(low, high, sub).cop >= 8,
      },
    ],
    show: ({ low, high, sub }) => {
      const now = cycle(low, high, sub);
      const one = onChart(now.h1, now.low);
      const two = onChart(now.h2, now.high);
      const three = onChart(now.h3, now.high);
      const four = onChart(now.h3, now.low);
      const aside = two[0] - one[0];
      const down = { dashed: true, tone: "soft" } as const;
      return {
        label: `The cycle of R134a on the p-h diagram, between ${tidy(now.low, 0)} and ${tidy(now.high, 0)} kPa. Cooling is ${tidy(now.cold, 0)} and work ${tidy(now.work, 0)} kilojoules for each kilogram.`,
        draw: [
          pressureEnthalpy(),
          line(three[0], four[1], three[0], 356, down),
          line(one[0], one[1], one[0], 356, down),
          line(two[0], two[1], two[0], 356, down),
          through([one, two, three, four, one], { tone: "action" }),
          // Beside the dashed line of 2 when that one is close.
          state(one[0], one[1], "1", aside < 34 ? aside + 16 : 22, 14),
          state(two[0], two[1], "2", 22, -10),
          state(three[0], three[1], "3", -20, -16),
          state(four[0], four[1], "4", -20, 14),
        ],
        read: [
          ["COP", now.cop.toFixed(2)],
          [
            "Cooling and work",
            `${now.cold.toFixed(0)} and ${now.work.toFixed(0)} kJ/kg`,
          ],
          [
            "Vapour after the valve",
            `${Math.max(0, 100 * now.flash).toFixed(0)}%`,
          ],
        ],
      };
    },
  },
  "moist-air": {
    knobs: [
      {
        id: "t",
        name: "Temperature",
        unit: "°C",
        from: 5,
        to: 40,
        step: 1,
        start: 32,
      },
      {
        id: "w",
        name: "Water in 1 kg of dry air",
        unit: "g",
        from: 1,
        to: 25,
        step: 0.5,
        start: 18,
      },
    ],
    goals: [
      {
        ask: "Make a comfortable room: 22 to 26 °C, and 45% to 60% relative humidity.",
        hint: "Cool it, and take water out. Near 24 °C, saturated air holds 19 g, and you want about half of that.",
        done: ({ t, w }) => {
          const { rh, drips } = air(t, w);
          return t >= 22 && t <= 26 && rh >= 0.45 && rh <= 0.6 && !drips;
        },
      },
      {
        ask: "At 30 °C, no water may drip from a pipe of 15 °C. But keep at least 10 g in the air.",
        hint: "Go level to the left until you meet the curve. That dew point has to be below 15 °C.",
        done: ({ t, w }) => t === 30 && w >= 10 && air(t, w).dew < 15,
      },
      {
        ask: "In winter, air of 5 °C comes in with 4 g of water. Only heat it, to 24 °C. How dry is it now?",
        hint: "Heating doesn't change the water: set 4 g, and move the temperature to 24 °C.",
        done: ({ t, w }) => t === 24 && w === 4,
      },
    ],
    show: ({ t, w: grams }) => {
      const now = air(t, grams);
      const [x, y] = onAir(t, now.w);
      const [dewX] = onAir(Math.max(0, now.dew), now.w);
      return {
        label: `The psychrometric chart. The air has ${t} °C and ${tidy(now.w)} grams of water, which is ${Math.round(100 * now.rh)} percent. ${now.drips ? "The rest of the water has turned to drops." : ""}`,
        draw: [
          airChart(),
          line(x, y, x, 352, { dashed: true, tone: "soft" }),
          line(x, y, 580, y, { dashed: true, tone: "soft" }),
          line(dewX, y, x, y, { tone: "action" }),
          now.dew >= 0 ? dot(dewX, y, { tone: "soft" }) : [],
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["Relative humidity", `${Math.round(100 * now.rh)}%`],
          ["Dew point", `${minus(tidy(now.dew))} °C`],
          ["Wet bulb", `${minus(tidy(wetBulb(t, now.w)))} °C`],
          ["Turned to drops", `${tidy(now.drips)} g`],
        ],
      };
    },
  },
  "wall-conduction": {
    knobs: [
      {
        id: "thick",
        name: "Thickness of the layer",
        unit: "mm",
        from: 0,
        to: 200,
        step: 5,
        start: 20,
      },
      {
        id: "k",
        name: "Its conductivity k",
        unit: "W/m K",
        from: 0.03,
        to: 1,
        step: 0.01,
        start: 0.5,
      },
    ],
    goals: [
      {
        ask: "Let less than 10 W go through each square metre.",
        hint: "$18/10 = 1.8$ m² K/W are needed. Air and brick have 0.43, so the layer needs about 1.4. Foam has a $k$ of 0.04.",
        done: ({ thick, k }) => wall(thick, k).flux < 10,
      },
      {
        ask: "Let the temperature fall by the same amount in the brick and in the layer, within 0.3 K.",
        hint: "Equal falls mean equal $L/k$. The brick has $0.2/0.7 = 0.29$.",
        done: ({ thick, k }) => {
          const [, brick, layer] = wall(thick, k).falls;
          return Math.abs(brick - layer) <= 0.3;
        },
      },
      {
        ask: "Build a layer of at least 100 mm that hardly helps: still more than 30 W/m².",
        hint: "Thickness alone does nothing when the layer conducts well.",
        done: ({ thick, k }) => thick >= 100 && wall(thick, k).flux > 30,
      },
    ],
    show: ({ thick, k }) => {
      const { flux, falls, at } = wall(thick, k);
      const y = (t: number) => 60 + (40 - t) * 13;
      const [left, middle, right] = [150, 270, 270 + thick * 1.1];
      return {
        label: `The temperature through a wall. It falls by ${falls[1].toFixed(1)} degrees in the brick and by ${falls[2].toFixed(1)} degrees in the layer of ${thick} millimetres.`,
        draw: [
          box(left, 30, middle - left, 300),
          thick
            ? [
                box(middle, 30, right - middle, 300),
                hatch(middle, 30, right - middle, 300),
              ]
            : [],
          through(
            [
              [40, y(40)],
              [left - 34, y(40)],
              [left, y(at[0])],
              [middle, y(at[1])],
              [right, y(at[2])],
              [right + 34, y(22)],
              [640, y(22)],
            ],
            { tone: "action" },
          ),
          text(76, 30, "40 °C"),
          text(600, y(22) + 28, "22 °C"),
          text((left + middle) / 2, 360, "brick"),
          thick ? text(middle + 6, 360, "layer", { at: "start" }) : [],
        ],
        read: [
          ["Heat through 1 m²", `${flux.toFixed(1)} W`],
          [
            "Fall in brick and layer",
            `${falls[1].toFixed(1)} K and ${falls[2].toFixed(1)} K`,
          ],
          ["Inner face of the wall", `${at[2].toFixed(1)} °C`],
        ],
      };
    },
  },
  "pipe-conduction": {
    knobs: [
      {
        id: "cover",
        name: "Thickness of the cover",
        unit: "mm",
        from: 0,
        to: 60,
        step: 1,
        start: 0,
      },
      {
        id: "k",
        name: "Its conductivity k",
        unit: "W/m K",
        from: 0.03,
        to: 0.5,
        step: 0.01,
        start: 0.2,
      },
      {
        id: "h",
        name: "Air outside, h",
        unit: "W/m² K",
        from: 2,
        to: 20,
        step: 1,
        start: 5,
      },
    ],
    goals: [
      {
        ask: "This pipe has a radius of 8 mm. Keep h at 5, and choose a cover with which it loses the most heat.",
        hint: "The outer radius has to be $r_c = k/h$. It is 8 mm plus the cover.",
        done: ({ cover, k, h }) =>
          h === 5 && cover > 1 && Math.abs(8 + cover - (1000 * k) / h) <= 1,
      },
      {
        ask: "Now insulate well: with h at 5, let it lose at most half of what the bare pipe loses.",
        hint: "The critical radius should be hardly bigger than the pipe. So take the smallest $k$, and a thick cover.",
        done: ({ cover, k, h }) => h === 5 && share(cover, k, h) <= 0.5,
      },
      {
        ask: "Choose a cover of at least 40 mm, and still lose more than twice as much as the bare pipe.",
        hint: "Make $k/h$ big: a cover that conducts well, in still air.",
        done: ({ cover, k, h }) => cover >= 40 && share(cover, k, h) > 2,
      },
    ],
    show: ({ cover, k, h }) => {
      const now = share(cover, k, h);
      const all = Array.from({ length: 61 }, (_, i) => share(i, k, h));
      const high = 230 / Math.max(...all, 1);
      const at = (i: number): [number, number] => [
        390 + i * 3.6,
        320 - all[i] * high,
      ];
      const [x, y] = at(cover);
      const critical = (1000 * k) / h;
      return {
        label: `On the left the pipe with its cover of ${cover} mm. On the right its heat loss against the thickness of the cover, now ${Math.round(100 * now)} percent of the bare pipe.`,
        draw: [
          cover
            ? circle(170, 190, 20 + cover * 2.3, [], { tone: "action" })
            : [],
          circle(170, 190, 20, []),
          text(170, 384, `r_2 = ${8 + cover} mm`),
          arrow(380, 320, 380, 50),
          arrow(380, 320, 640, 320),
          text(400, 40, "Q", { at: "start" }),
          text(500, 356, "cover"),
          line(380, 320 - high, 612, 320 - high, {
            tone: "soft",
            dashed: true,
          }),
          text(618, 320 - high, "bare", {
            at: "start",
            tone: "soft",
            small: true,
          }),
          through(all.map((_, i) => at(i))),
          line(x, y, x, 320, { tone: "soft", dashed: true }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["Heat, compared with bare", `${Math.round(100 * now)}%`],
          ["Critical radius k/h", `${tidy(critical)} mm`],
          [
            "Around this pipe",
            critical > 8 ? "a thin cover loses more" : "every cover helps",
          ],
        ],
      };
    },
  },
  "heat-radiation": {
    knobs: [
      {
        id: "count",
        name: "Shields",
        from: 0,
        to: 5,
        step: 1,
        start: 0,
      },
      {
        id: "sheet",
        name: "Emissivity of the shields",
        from: 0.03,
        to: 0.93,
        step: 0.01,
        start: 0.8,
      },
      {
        id: "plate",
        name: "Emissivity of the plates",
        from: 0.1,
        to: 0.9,
        step: 0.05,
        start: 0.8,
      },
    ],
    goals: [
      {
        ask: "Let one shield stop at least 95% of the heat, with plates of 0.8.",
        hint: "The bare plates have $2/0.8 - 1 = 1.5$. The sum has to be 20 times that, so $2/\\varepsilon_3 - 1$ is at least 28.5.",
        done: ({ count, sheet, plate }) =>
          count === 1 &&
          plate === 0.8 &&
          shields(plate, sheet, count).share <= 0.05,
      },
      {
        ask: "Now the shields are dull, with an emissivity of 0.8 or more. How many stop 80%, with plates of 0.8?",
        hint: "Then each shield adds only as much as the two plates have together.",
        done: ({ count, sheet, plate }) =>
          sheet >= 0.8 &&
          plate === 0.8 &&
          shields(plate, sheet, count).share <= 0.2 + 1e-9,
      },
      {
        ask: "Use no shield at all, and let less than 2 kW/m² through.",
        hint: "The plates themselves can be shiny.",
        done: ({ count, sheet, plate }) =>
          count === 0 && shields(plate, sheet, 0).flux < 2,
      },
    ],
    show: ({ count, sheet, plate }) => {
      const now = shields(plate, sheet, count);
      const gap = 440 / (count + 1);
      const at = (i: number) => 120 + i * gap;
      return {
        label: `A plate of 800 K and a plate of 400 K with ${count} shields between them. ${tidy(100 * now.share)} percent of the heat still goes over.`,
        draw: [
          line(110, 40, 110, 230),
          line(120, 40, 120, 230),
          line(560, 40, 560, 230),
          line(570, 40, 570, 230),
          text(70, 262, "800 K"),
          text(610, 262, "400 K"),
          now.sheets.map((t, i) => [
            line(at(i + 1), 40, at(i + 1), 230, { tone: "action" }),
            text(at(i + 1), 260, String(Math.round(t)), { small: true }),
          ]),
          Array.from({ length: count + 1 }, (_, i) =>
            wave(at(i) + 8, 135, at(i + 1) - 8, 135),
          ),
          box(120, 310, 440, 40),
          path(`M120 310h${tidy(440 * now.share)}v40H120z`, {
            fill: true,
            tone: "action",
          }),
          text(340, 382, "heat that still goes over"),
        ],
        read: [
          ["Heat, compared with no shield", `${tidy(100 * now.share)}%`],
          ["Heat for 1 m²", `${now.flux.toFixed(2)} kW`],
        ],
      };
    },
  },
  "lmtd-method": {
    knobs: [
      {
        id: "counter",
        name: "Flow: 0 parallel, 1 counter",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      {
        id: "area",
        name: "Area",
        unit: "m²",
        from: 0.5,
        to: 20,
        step: 0.5,
        start: 3,
      },
      {
        id: "water",
        name: "Water",
        unit: "kg/s",
        from: 0.3,
        to: 3,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Cool the oil to 60 °C or less with 1 kg/s of water and at most 5 m².",
        hint: "In parallel flow you would need more than 5 m². What needs less area for the same heat?",
        done: ({ counter, area, water }) =>
          water === 1 && area <= 5 && exchanger(counter, area, water).oil <= 60,
      },
      {
        ask: "Let the water leave at least 10 K hotter than the oil leaves.",
        hint: "In parallel flow the two can only meet. In counter flow, take a big area and not much water.",
        done: ({ counter, area, water }) => {
          const end = exchanger(counter, area, water);
          return end.water >= end.oil + 10;
        },
      },
      {
        ask: "In parallel flow with 1 kg/s of water, make the exchanger so big that more area is useless: less than 1 K left at the end.",
        hint: "The difference shrinks as an exponential. Every 6 m² make it about ten times smaller.",
        done: ({ counter, area, water }) => {
          const end = exchanger(counter, area, water);
          return !counter && water === 1 && end.oil - end.water < 1;
        },
      },
    ],
    show: ({ counter, area, water }) => {
      const end = exchanger(counter, area, water);
      const profile = counter
        ? along([100, end.oil], [end.water, 20])
        : along([100, end.oil], [20, end.water]);
      const y = (t: number) => 340 - t * 3;
      const steps = Array.from({ length: 41 }, (_, i) => i / 40);
      const x = (one: number) => 110 + one * 450;
      const at = (one: number) => profile(one);
      const right = counter ? 20 : end.water;
      // Two temperatures that lie close must not be written on each other.
      const apart = Math.max(0, 34 - (y(right) - y(end.oil))) / 2;
      const left = counter ? end.water : 20;
      const lift = Math.max(0, 34 - (y(left) - y(100))) / 2;
      const [first, last] = counter
        ? [100 - end.water, end.oil - 20]
        : [80, end.oil - end.water];
      return {
        label: `The temperatures along the exchanger in ${counter ? "counter" : "parallel"} flow. The oil falls from 100 to ${tidy(end.oil)} degrees, and the water rises from 20 to ${tidy(end.water)} degrees.`,
        draw: [
          arrow(110, 340, 110, 10),
          line(110, 340, 560, 340),
          line(560, 30, 560, 340, { tone: "soft" }),
          text(335, 374, "along the exchanger"),
          through(
            steps.map((one) => [x(one), y(at(one).hot)]),
            { tone: "action" },
          ),
          through(steps.map((one) => [x(one), y(at(one).cold)])),
          head(335, tidy(y(at(0.5).hot)), "right", { tone: "action" }),
          head(335, tidy(y(at(0.5).cold)), counter ? "left" : "right"),
          text(98, y(100) - lift, "100", { at: "end", tone: "action" }),
          text(98, y(left) + lift, left.toFixed(0), { at: "end" }),
          text(572, y(end.oil) - apart, end.oil.toFixed(0), {
            at: "start",
            tone: "action",
          }),
          text(572, y(right) + apart, right.toFixed(0), { at: "start" }),
        ],
        read: [
          ["Oil out", `${end.oil.toFixed(1)} °C`],
          ["Water out", `${end.water.toFixed(1)} °C`],
          ["Log mean difference", `${logMean(first, last).toFixed(1)} K`],
          ["Heat", `${end.heat.toFixed(0)} kW`],
        ],
      };
    },
  },
  "boiling-condensation": {
    knobs: [
      {
        id: "excess",
        name: "Wall above the boiling point",
        unit: "K",
        from: 2,
        to: 250,
        step: 1,
        start: 3,
      },
    ],
    goals: [
      {
        ask: "Send at least 500 kW through each square metre, with a wall of at most 130 °C.",
        hint: "Water boils at 100 °C here. Go up the steep part, close to the peak.",
        done: ({ excess }) => excess <= 30 && boiling(excess) >= 5e5,
      },
      {
        ask: "A drop of water should live as long as possible on a pan. Find the Leidenfrost point, within 5 K.",
        hint: "It is the lowest point behind the peak. There the least heat gets into the drop.",
        done: ({ excess }) => Math.abs(excess - 120) <= 5,
      },
      {
        ask: "With 10 K the wall passes 120 kW/m². Find a hotter wall that passes the same, within 10 kW.",
        hint: "Go over the peak and down on the other side, in transition boiling.",
        done: ({ excess }) =>
          excess > 30 && Math.abs(boiling(excess) - 1.2e5) <= 1e4,
      },
    ],
    show: ({ excess }) => {
      const flux = boiling(excess);
      const [x, y] = onBoiling(excess, flux);
      return {
        label: `The boiling curve of water on log scales. The wall is ${excess} kelvin above the boiling point, in ${region(excess)}, and passes ${tidy(flux / 1000, 0)} kilowatts for each square metre.`,
        draw: [
          arrow(90, 330, 90, 20),
          arrow(90, 330, 660, 330),
          text(108, 10, "q", { at: "start" }),
          text(656, 366, "ΔT_e", { at: "end" }),
          boilingCurve(1.5, 1000),
          [10, 100].map((t) => {
            const [mark] = onBoiling(t, 1000);
            return [
              line(mark, 324, mark, 336),
              text(mark, 358, t === 100 ? "100 K" : "10", { small: true }),
            ];
          }),
          line(x, y, x, 330, { dashed: true, tone: "soft" }),
          line(90, y, x, y, { dashed: true, tone: "soft" }),
          dot(x, y, { tone: "action" }),
          text(340, 398, region(excess), { tone: "action" }),
        ],
        read: [
          ["Wall", `${100 + excess} °C`],
          ["Heat flux", `${tidy(flux / 1000, flux < 1e4 ? 1 : 0)} kW/m²`],
          ["Coefficient h", `${tidy(flux / excess / 1000, 1)} kW/m² K`],
        ],
      };
    },
  },
};
