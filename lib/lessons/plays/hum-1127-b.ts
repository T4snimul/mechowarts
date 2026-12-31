import {
  agePyramid,
  agesOf,
  cityEnd,
  cleaning,
  cleanPlot,
  FARM,
  harmLeft,
  homeRent,
  levelsOf,
  tested,
  tidy,
} from "@/data/lessons/hum-1127/parts-hum1127-b";
import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play, Values } from "../types";

// ---- The rent of land -------------------------------------------------------

const rentPlot: Graph = { at: [54, 60, 300, 280], x: [0, 13.5], y: [0, 125] };
const inRent = placeIn(rentPlot);
/** Where the shops end and where the city ends, in km. */
function zones(top: number, fare: number) {
  const meet = (top - 62) / (22 - fare);
  const end = cityEnd(fare);
  return meet < end
    ? { shops: meet, end }
    : { shops: (top - FARM) / 22, end: (top - FARM) / 22 };
}

// ---- Who is on the list -----------------------------------------------------

/** The real income of 24 families (100 is comfortable), and how the guess errs. */
const families: [income: number, error: number][] = [
  [8, 0.3],
  [12, -0.6],
  [15, 0.9],
  [18, -0.2],
  [21, 0.5],
  [24, -0.8],
  [27, 1],
  [30, 0.1],
  [33, -0.5],
  [36, 0.7],
  [44, -0.9],
  [47, 0.4],
  [50, -0.3],
  [53, 0.8],
  [56, -1],
  [59, 0.2],
  [63, -0.7],
  [67, 0.6],
  [71, -0.1],
  [75, 1],
  [79, -0.4],
  [84, 0.3],
  [89, -0.8],
  [94, 0.5],
];
const POOR = 40;
function listed({ cut, error }: Values) {
  const all = families.map(([income, off]) => ({
    income,
    guess: Math.max(2, Math.min(100, income + off * error)),
  }));
  const poor = all.filter(({ income }) => income < POOR);
  const paid = all.filter(({ guess }) => guess < cut);
  return {
    all,
    out: poor.filter(({ guess }) => guess >= cut).length,
    leak: paid.filter(({ income }) => income >= POOR).length,
    paid: paid.length,
    poor: poor.length,
  };
}
const listPlot: Graph = { at: [70, 44, 540, 300], x: [0, 100], y: [0, 100] };
const inList = placeIn(listPlot);

// ---- Cleaning a river -------------------------------------------------------

const inClean = placeIn(cleanPlot);
const bill = ({ clean, harm }: Values) =>
  cleaning(clean) + harmLeft(clean, harm);

// ---- Births and deaths ------------------------------------------------------

const growthOf = ({ births, deaths }: Values) => (births - deaths) / 10;
const doubling = (percent: number) => Math.log(2) / Math.log(1 + percent / 100);
const peoplePlot: Graph = { at: [330, 60, 290, 270], x: [0, 100], y: [0, 850] };
const inPeople = placeIn(peoplePlot);
/** People after `t` years, when 100 is the start. */
const peopleAt = (t: number, percent: number) => 100 * (1 + percent / 100) ** t;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "ageing-civilization": {
    knobs: [
      {
        id: "children",
        name: "Children for each woman",
        from: 1.2,
        to: 6,
        step: 0.1,
        start: 3,
      },
      {
        id: "life",
        name: "Length of life",
        unit: "years",
        from: 50,
        to: 85,
        step: 1,
        start: 65,
      },
    ],
    goals: [
      {
        ask: "This is a simple model, and no real country. Make a very young society: at least 40% of the people are under 15.",
        hint: "The base of the pyramid has to become wide. Which slider makes the base?",
        done: (v) => agesOf(v.children, v.life).young >= 40,
      },
      {
        ask: "Now an aged society: at least 14% are 65 or older.",
        hint: "Two things make a society old: a narrow base, and long lives.",
        done: (v) => agesOf(v.children, v.life).old >= 14,
      },
      {
        ask: "Find a society in which life is 75 years or longer, and yet no more than 54 people depend on each 100 of working age.",
        hint: "Many children raise the number, and so do many old people. The best place lies between.",
        done: (v) => v.life >= 75 && agesOf(v.children, v.life).ratio <= 54,
      },
    ],
    show: ({ children, life }) => {
      const { young, old, ratio, tens } = agesOf(children, life);
      return {
        label: `A population pyramid. ${Math.round(young)} percent are under 15, and ${Math.round(old)} percent are 65 or older.`,
        draw: [
          agePyramid(tens, {
            cx: 340,
            base: 376,
            h: 38,
            scale: 7,
            look: { tone: "action" },
          }),
          [0, 20, 40, 60, 80].map((age) =>
            text(76, 376 - (age / 10) * 38 - 16, `${age}+`, {
              small: true,
              at: "end",
            }),
          ),
          text(60, 10, "age"),
        ],
        read: [
          ["Under 15", `${Math.round(young)}%`],
          ["65 and older", `${Math.round(old)}%`],
          ["For 100 of working age", `${Math.round(ratio)} depend`],
        ],
      };
    },
  },
  "urban-ecology": {
    knobs: [
      {
        id: "fare",
        name: "Cost of the daily way",
        unit: "for each km",
        from: 4,
        to: 12,
        step: 0.5,
        start: 10,
      },
      {
        id: "top",
        name: "What offices pay in the centre",
        from: 80,
        to: 120,
        step: 5,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "The numbers here are an example. A metro opens, and the daily way becomes cheap. Let the city reach out to at least 10 km.",
        hint: "People can pay more for a home far out when the way costs less.",
        done: (v) => zones(v.top, v.fare).end >= 10,
      },
      {
        ask: "Business is booming. Let the offices take the land up to at least 4 km, while there are still homes around them.",
        hint: "Offices take the land where they can pay more than homes. Raise what they pay. When a cheap way lets homes pay more, offices get less land, so try a dearer way too.",
        done: (v) => {
          const { shops, end } = zones(v.top, v.fare);
          return shops >= 4 && end - shops > 0.05;
        },
      },
      {
        ask: "Squeeze the homes: leave them a ring that is less than 1 km wide.",
        hint: "Make the way expensive, so nobody lives far out.",
        done: (v) => {
          const { shops, end } = zones(v.top, v.fare);
          return end - shops < 1 && end - shops > 0.05;
        },
      },
    ],
    show: ({ fare, top }) => {
      const { shops, end } = zones(top, fare);
      const homes = end - shops > 0.05;
      const scale = 145 / 13;
      const [x1, base] = inRent(shops, 0);
      return {
        label: `Rent falls with the distance from the centre. Offices take the land up to ${tidy(shops)} km, and the city ends at ${tidy(end)} km.`,
        draw: [
          graph({
            ...rentPlot,
            yName: "rent",
            xName: "km",
            xMarks: [5],
            curves: [
              { f: (km) => top - 22 * km, to: top / 22 },
              {
                f: (km) => homeRent(km, fare),
                to: Math.min(13.4, 62 / fare),
                tone: "action",
              },
              { f: () => FARM, dashed: true, tone: "soft" },
            ],
          }),
          path(`M${x1} ${inRent(shops, top - 22 * shops)[1]}V${base}`, {
            dashed: true,
          }),
          circle(520, 200, end * scale, [], { tone: "action" }),
          circle(520, 200, shops * scale, []),
          text(470, 384, "offices"),
          text(596, 384, homes ? "homes" : "no homes", { tone: "action" }),
        ],
        read: [
          ["Offices up to", `${tidy(shops)} km`],
          ["Homes up to", homes ? `${tidy(end)} km` : "none"],
        ],
      };
    },
  },
  bureaucracy: {
    knobs: [
      {
        id: "workers",
        name: "Workers",
        from: 16,
        to: 200,
        step: 4,
        start: 64,
      },
      {
        id: "span",
        name: "People that one manager leads",
        from: 2,
        to: 12,
        step: 1,
        start: 4,
      },
    ],
    goals: [
      {
        ask: "Make the office flat: 64 workers or more, with only two levels above them.",
        hint: "How many people must each manager lead, so that a few managers are enough, and one head can lead them?",
        done: (v) =>
          v.workers >= 64 && levelsOf(v.workers, v.span).length === 3,
      },
      {
        ask: "Make it tall: at least six levels above the workers.",
        hint: "Let every manager lead very few people.",
        done: (v) => levelsOf(v.workers, v.span).length >= 7,
      },
      {
        ask: "Lead at least 150 workers with no more than 20 managers.",
        hint: "Count all levels, also the head.",
        done: (v) =>
          v.workers >= 150 &&
          levelsOf(v.workers, v.span)
            .slice(1)
            .reduce((sum, one) => sum + one, 0) <= 20,
      },
    ],
    show: ({ workers, span }) => {
      const levels = levelsOf(workers, span);
      const managers = levels.slice(1).reduce((sum, one) => sum + one, 0);
      const h = Math.min(56, 370 / levels.length);
      return {
        label: `${workers} workers with ${levels.length - 1} levels of managers above them, ${managers} managers in all.`,
        draw: levels.map((count, i): Draw => {
          const y = 390 - (i + 1) * h;
          const w = Math.max(10, (count / 200) * 520);
          return [
            path(`M${290 - w / 2} ${y}h${w}v${h - 8}h${-w}z`, {
              tone: i ? "action" : "ink",
            }),
            text(664, y + (h - 8) / 2, String(count), {
              at: "end",
              tone: i ? "action" : "ink",
            }),
          ];
        }),
        read: [
          ["Levels above the workers", String(levels.length - 1)],
          ["Managers", String(managers)],
          ["For each manager", `${tidy(workers / managers)} workers`],
        ],
      };
    },
  },
  "social-policy": {
    knobs: [
      {
        id: "cut",
        name: "Who is on the list: guessed income below",
        from: 10,
        to: 90,
        step: 1,
        start: 34,
      },
      {
        id: "error",
        name: "Error of the guess",
        unit: "points",
        from: 0,
        to: 30,
        step: 1,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "These 24 families are an example. Leave out no poor family, while the guess still errs by 20 points or more.",
        hint: "Raise the line until all families left of the poverty line are under it. Look at who else comes in.",
        done: (v) => v.error >= 20 && listed(v).out === 0,
      },
      {
        ask: "Now the other way: with the same error, pay nobody who is not poor, but still reach at least two families.",
        hint: "Lower the line. The price is that poor families are left out.",
        done: (v) => {
          const { leak, paid } = listed(v);
          return v.error >= 20 && leak === 0 && paid >= 2;
        },
      },
      {
        ask: "Make a list without any mistake.",
        hint: "Moving the line only trades one mistake for the other. Visit the families, so that the guess gets better.",
        done: (v) => {
          const { leak, out } = listed(v);
          return leak === 0 && out === 0;
        },
      },
    ],
    show: (v) => {
      const { all, out, leak, paid } = listed(v);
      const [poorX] = inList(POOR, 0);
      const [, y] = inList(0, v.cut);
      return {
        label: `${paid} families are on the list. ${out} poor families are left out, and ${leak} families on the list are not poor.`,
        draw: [
          graph({ ...listPlot, xName: "real income", yName: "guessed income" }),
          line(poorX, 60, poorX, 344, { dashed: true, tone: "soft" }),
          text(poorX - 10, 376, "poor", { at: "end" }),
          text(660, 12, "x is a mistake", { at: "end", small: true }),
          line(70, y, 610, y, { tone: "action" }),
          text(624, y, "line", { tone: "action", at: "start", small: true }),
          all.map(({ income, guess }) => {
            const [px, py] = inList(income, guess);
            const wrong = income < POOR !== guess < v.cut;
            return wrong
              ? path(`M${px - 8} ${py - 8}l16 16m0 -16l-16 16`)
              : dot(px, py, { tone: guess < v.cut ? "action" : "soft" });
          }),
        ],
        read: [
          ["Poor, but left out", String(out)],
          ["Not poor, but paid", String(leak)],
          ["On the list", String(paid)],
        ],
      };
    },
  },
  "economics-ethics": {
    knobs: [
      {
        id: "clean",
        name: "Water that is cleaned",
        unit: "%",
        from: 0,
        to: 100,
        step: 1,
        start: 20,
      },
      {
        id: "harm",
        name: "Harm without cleaning",
        unit: "lakh Tk",
        from: 40,
        to: 180,
        step: 20,
        start: 120,
      },
    ],
    goals: [
      {
        ask: "The numbers here are an example. Without cleaning, the harm is 120 lakh. Find the point that is cheapest for all together.",
        hint: "Go on as long as the next step saves more harm than it costs. The sum in teal has a lowest point.",
        done: (v) => v.harm === 120 && Math.abs(v.clean - 60) <= 2,
      },
      {
        ask: "Now choose what the factory would do if nobody asks for the harm.",
        hint: "It pays only for the cleaning. When is that cheapest?",
        done: (v) => v.clean === 0,
      },
      {
        ask: "More people settle down the river, and the harm rises to 160 lakh or more. Find the best point again.",
        hint: "Each part that is cleaned now saves more, so the lowest point moves.",
        done: (v) => v.harm >= 160 && Math.abs(v.clean - v.harm / 2) <= 2,
      },
    ],
    show: ({ clean, harm }) => {
      const all = bill({ clean, harm });
      const plot = { ...cleanPlot, y: [0, 190] as [number, number] };
      const at = placeIn(plot);
      return {
        label: `The factory cleans ${clean} percent for ${tidy(cleaning(clean))} lakh taka. The harm left is ${tidy(harmLeft(clean, harm))} lakh. Together ${tidy(all)} lakh.`,
        draw: [
          graph({
            ...plot,
            xName: "% cleaned",
            yName: "lakh taka a year",
            xMarks: [20, 40, 60],
            yMarks: [50, 100, 150],
            curves: [
              { f: cleaning, to: 100 },
              { f: (p) => harmLeft(p, harm), to: 100, tone: "soft" },
              { f: (p) => bill({ clean: p, harm }), to: 100, tone: "action" },
            ],
          }),
          text(380, 36, "cleaning", { at: "start", small: true }),
          text(502, 36, "harm", { at: "start", small: true, tone: "soft" }),
          text(580, 36, "sum", { at: "start", small: true, tone: "action" }),
          dot(...at(clean, all), { tone: "action" }),
          path(`M${at(clean, all).join(" ")}V${inClean(0, 0)[1]}`, {
            dashed: true,
            tone: "action",
          }),
        ],
        read: [
          ["The factory pays", `${tidy(cleaning(clean))} lakh`],
          ["Harm that others pay", `${tidy(harmLeft(clean, harm))} lakh`],
          ["Together", `${tidy(all)} lakh`],
        ],
      };
    },
  },
  "biomedical-technology": {
    knobs: [
      {
        id: "sick",
        name: "People who are ill",
        unit: "%",
        from: 1,
        to: 50,
        step: 1,
        start: 1,
      },
      {
        id: "finds",
        name: "Ill people whom the test finds",
        unit: "%",
        from: 50,
        to: 100,
        step: 1,
        start: 90,
      },
      {
        id: "clears",
        name: "Healthy people whom it clears",
        unit: "%",
        from: 50,
        to: 100,
        step: 1,
        start: 90,
      },
    ],
    goals: [
      {
        ask: "The test is an example. Leave it at 90% and 90%. How common must the disease be, so that 9 of 10 positive results are right?",
        hint: "Move only the first slider. The same test is worth more where many are ill.",
        done: (v) =>
          v.finds === 90 &&
          v.clears === 90 &&
          tested(1000, v.sick, 90, 90).sure >= 89.99,
      },
      {
        ask: "The disease is rare again: 2% or less. Make at least half of the positive results right.",
        hint: "Which number makes the false alarms? They come from the many healthy people.",
        done: (v) =>
          v.sick <= 2 && tested(1000, v.sick, v.finds, v.clears).sure >= 50,
      },
      {
        ask: "Now the test should miss nobody who is ill.",
        hint: "Only one slider decides how many of the ill are found.",
        done: (v) => v.finds === 100,
      },
    ],
    show: ({ sick, finds, clears }) => {
      const { ill, well, right, wrong, sure } = tested(
        1000,
        sick,
        finds,
        clears,
      );
      const full = 600;
      const part = (full * right) / (right + wrong);
      return {
        label: `Of 1000 people ${tidy(ill)} are ill. The test is positive for ${tidy(right)} of them and for ${tidy(wrong)} healthy people. ${tidy(sure)} percent of the positive results are right.`,
        draw: [
          box(240, 6, 200, 52, "1000 people"),
          arrow(300, 60, 180, 106),
          arrow(380, 60, 500, 106),
          box(70, 110, 220, 52, `${tidy(ill)} ill`),
          box(390, 110, 220, 52, `${tidy(well)} well`),
          arrow(180, 164, 180, 208, { tone: "action" }),
          arrow(500, 164, 500, 208),
          box(60, 212, 240, 52, `${tidy(right)} positive`, { tone: "action" }),
          box(380, 212, 240, 52, `${tidy(wrong)} positive`),
          text(340, 304, "all who are positive:"),
          path(`M40 330h${part}v44h${-part}z`, { tone: "action", fill: true }),
          path(`M40 330h${full}v44h${-full}z`),
          text(40, 398, "right", { tone: "action", at: "start", small: true }),
          text(640, 398, "false alarm", { at: "end", small: true }),
        ],
        read: [
          ["Positive results that are right", `${tidy(sure)}%`],
          ["Ill people missed", String(tidy(ill - right))],
        ],
      };
    },
  },
  "population-environment": {
    knobs: [
      {
        id: "births",
        name: "Births",
        unit: "for 1000 people",
        from: 8,
        to: 45,
        step: 1,
        start: 20,
      },
      {
        id: "deaths",
        name: "Deaths",
        unit: "for 1000 people",
        from: 5,
        to: 45,
        step: 1,
        start: 6,
      },
    ],
    goals: [
      {
        ask: "Stage two: let the population double in 25 years or less.",
        hint: "Deaths have fallen, and births are still high. The gap has to be wide.",
        done: (v) => {
          const g = growthOf(v);
          return g > 0 && doubling(g) <= 25;
        },
      },
      {
        ask: "Stage one: at least 35 births for 1000 people, and still growth of at most 0.2%, up or down.",
        hint: "Before there was medicine, what else was high?",
        done: (v) => v.births >= 35 && Math.abs(growthOf(v)) <= 0.2,
      },
      {
        ask: "Stage four: hardly any growth, at most 0.2% up or down, with no more than 10 deaths.",
        hint: "Deaths stay low. What has to come down to them?",
        done: (v) => v.deaths <= 10 && Math.abs(growthOf(v)) <= 0.2,
      },
    ],
    show: (v) => {
      const g = growthOf(v);
      const bar = (
        x: number,
        value: number,
        name: string,
        tone?: "action",
      ): Draw => [
        path(`M${x} 330v${-value * 5.6}h70v${value * 5.6}z`, { tone }),
        text(x + 35, 330 - value * 5.6 - 22, String(value), { tone }),
        text(x + 35, 360, name, { tone, small: true }),
      ];
      // The curve ends where it leaves the sheet.
      const stop =
        g > 0 ? Math.min(100, Math.log(8.4) / Math.log(1 + g / 100)) : 100;
      return {
        label: `${v.births} births and ${v.deaths} deaths for 1000 people: growth of ${tidy(g)} percent a year.`,
        draw: [
          line(20, 330, 240, 330),
          bar(40, v.births, "births"),
          bar(150, v.deaths, "deaths", "action"),
          graph({
            ...peoplePlot,
            xName: "years",
            yName: "people",
            xMarks: [50],
            yMarks: [
              [100, "100"],
              [400, "400"],
            ],
            curves: [{ f: (t) => peopleAt(t, g), to: stop, tone: "action" }],
          }),
          dot(...inPeople(stop, peopleAt(stop, g)), { tone: "action" }),
        ],
        read: [
          ["Growth", `${tidy(g)}% a year`],
          [
            g >= 0 ? "Doubles in" : "Halves in",
            Math.abs(g) < 0.05
              ? "never"
              : g > 0
                ? `${Math.round(doubling(g))} years`
                : `${Math.round(Math.log(0.5) / Math.log(1 + g / 100))} years`,
          ],
        ],
      };
    },
  },
};
