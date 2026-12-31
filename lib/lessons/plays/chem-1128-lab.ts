import {
  burette,
  carbonate,
  flask,
  type Liquid,
} from "@/data/lessons/chem-1128/parts-chem1127-c";
import { box, dot, graph, path, placeIn, text, type Graph } from "../draw";
import type { Play } from "../types";

// ---- Carbonate and acid -----------------------------------------------------

const curve: Graph = { at: [70, 50, 420, 300], x: [0, 15], y: [0, 13] };
const phenol = (ph: number) =>
  ph > 10 ? "pink" : ph > 8.2 ? "pale pink" : "colourless";
const orange = (ph: number) =>
  ph > 4.4 ? "yellow" : ph > 3.1 ? "orange" : "red";

// ---- Iodine and thiosulphate ------------------------------------------------

/** The iodine of 10 mL dichromate, 0.1 N, needs this much of our solution. */
const END = 10.4;
/** Millilitres, without the dust of adding up tenths. */
const left = (ml: number) => Math.round((END - ml) * 10) / 10;
function iodine(ml: number, starch: number): { name: string; look: Liquid } {
  const rest = left(ml);
  if (rest <= 0) return { name: "pale green", look: "none" };
  if (ml >= starch) return { name: "blue", look: "action" };
  return rest > 1.6
    ? { name: "brown", look: "ink" }
    : { name: "straw", look: "soft" };
}

// ---- Iron and tin -----------------------------------------------------------

/** 48.0 mg of iron, tin of 0.25 M in drops of 0.05 mL, all in millimoles. */
const IRON = 48 / 55.85;
const NEED = Math.ceil(IRON / 2 / 0.0125);
/** 5% mercury chloride has 0.184 mmol in each millilitre. */
const looks = {
  yellow: "soft",
  colourless: "none",
  grey: "ink",
  "silky white": "cloudy",
} satisfies Record<string, Liquid>;
function reduce(drops: number, mercury: number) {
  const tin = drops * 0.0125;
  const ferric = Math.max(0, IRON - 2 * tin);
  const extra = Math.max(0, tin - IRON / 2);
  const hg = mercury * 0.184;
  const look: keyof typeof looks = ferric
    ? "yellow"
    : !hg
      ? "colourless"
      : // With so much tin, some of it always makes mercury where it drops in.
        hg < 2 * extra || extra > 0.1
        ? "grey"
        : "silky white";
  return { ferric, extra, look };
}

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-acid-base": {
    knobs: [
      {
        id: "ml",
        name: "Acid from the burette",
        unit: "mL",
        from: 0,
        to: 15,
        step: 0.1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Ten millilitres of carbonate are in the flask. Stop where phenolphthalein has just lost its colour.",
        hint: "It is colourless below a pH of 8.2. That is just after 5 mL.",
        done: ({ ml }) => ml < 6 && carbonate(ml) <= 8.2,
      },
      {
        ask: "Go on to the end point of methyl orange, where it is orange.",
        hint: "All the carbonate is used up now. How much acid does the second half need?",
        done: ({ ml }) => orange(carbonate(ml)) === "orange",
      },
      {
        ask: "Between the two there is a flat place, where a millilitre changes almost nothing. Find its middle, at a pH of 6.35.",
        hint: "Halfway from 5 to 10 mL, there is as much carbonic acid as hydrogen carbonate.",
        done: ({ ml }) => Math.abs(carbonate(ml) - 6.35) < 0.03,
      },
    ],
    show: ({ ml }) => {
      const ph = carbonate(ml);
      return {
        label: `The pH of sodium carbonate while hydrochloric acid runs in. It falls in two steps, near 5 and 10 millilitres. Now, at ${ml} millilitres, it is ${ph.toFixed(1)}.`,
        draw: [
          graph({
            ...curve,
            xName: "mL",
            yName: "pH",
            xMarks: [5, 10],
            yMarks: [4, 8, 12],
            curves: [
              { f: carbonate, tone: "soft" },
              ...(ml
                ? [{ f: carbonate, to: ml, tone: "action" as const }]
                : []),
            ],
          }),
          dot(...placeIn(curve)(ml, ph), { tone: "action" }),
          flask(586, 40, "one", ph > 8.2 ? "action" : "none"),
          text(586, 172, phenol(ph)),
          flask(586, 220, "two", ph > 4.4 ? "soft" : "ink"),
          text(586, 352, orange(ph)),
        ],
        read: [
          ["pH", ph.toFixed(1)],
          ["Phenolphthalein", phenol(ph)],
          ["Methyl orange", orange(ph)],
        ],
      };
    },
  },
  "lab-iodometry": {
    knobs: [
      {
        id: "ml",
        name: "Thiosulphate",
        unit: "mL",
        from: 0,
        to: 12,
        step: 0.1,
        start: 0,
      },
      {
        id: "starch",
        name: "Starch goes in at",
        unit: "mL",
        from: 0,
        to: 12,
        step: 0.1,
        start: 12,
      },
    ],
    goals: [
      {
        ask: "Run in thiosulphate until the brown is only straw yellow. No starch yet.",
        hint: "Most of the iodine has to be gone, but not all. Go past 8 mL.",
        done: ({ ml, starch }) => iodine(ml, starch).look === "soft",
      },
      {
        ask: "Put the starch in at straw yellow, and stop at the first drop that is no longer blue.",
        hint: "Straw yellow begins near 9 mL. Set the starch there, and go on by tenths.",
        done: ({ ml, starch }) =>
          left(ml) === 0 && left(starch) <= 1.6 && left(starch) > 0,
      },
      {
        ask: "This thiosulphate is 0.096 N. At which mL would you wrongly write 0.100 N?",
        hint: "Your result is 10 × 0.1 over the mL. So you stopped too early.",
        done: ({ ml }) => ml === 10,
      },
    ],
    show: ({ ml, starch }) => {
      const now = iodine(ml, starch);
      const rest = Math.max(0, left(ml)) / END;
      return {
        label: `A burette with thiosulphate at ${ml} millilitres above a conical flask that is ${now.name}. A bar shows that ${Math.round(100 * rest)} percent of the iodine is left.`,
        draw: [
          burette(230, ml),
          flask(230, 288, "flask", now.look),
          text(190, 60, "S_2O_3^{2−}", { at: "end", tone: "action" }),
          text(150, 366, now.name, { at: "end" }),
          box(480, 60, 60, 300),
          rest
            ? path(`M480 360v${-300 * rest}h60v${300 * rest}z`, {
                fill: true,
              })
            : [],
          text(510, 30, "iodine left"),
          text(510, 392, `${Math.round(100 * rest)}%`),
        ],
        read: [
          ["Flask", now.name],
          ["Result, if you stop", ml ? `${(1 / ml).toFixed(3)} N` : "none"],
        ],
      };
    },
  },
  "lab-iron-ore": {
    knobs: [
      {
        id: "drops",
        name: "Tin chloride",
        unit: "drops",
        from: 0,
        to: 60,
        step: 1,
        start: 0,
      },
      {
        id: "mercury",
        name: "Mercury chloride",
        unit: "mL",
        from: 0,
        to: 10,
        step: 0.5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Add tin chloride until the yellow is just gone, with at most three drops too much.",
        hint: "Each drop gives two electrons per tin. Watch how the iron(III) falls.",
        done: ({ drops }) => drops >= NEED && drops <= NEED + 3,
      },
      {
        ask: "Now take the extra tin away with mercury chloride, 5 mL or more. The solid should be silky white.",
        hint: "Keep the drops where the yellow is just gone. Too few drops give no solid at all.",
        done: ({ drops, mercury }) =>
          drops <= NEED + 3 &&
          mercury >= 5 &&
          reduce(drops, mercury).look === "silky white",
      },
      {
        ask: "Make the mistake once, where it costs nothing: a grey solid.",
        hint: "Far too much tin, or too little mercury chloride for it.",
        done: ({ drops, mercury }) => reduce(drops, mercury).look === "grey",
      },
    ],
    show: ({ drops, mercury }) => {
      const { ferric, extra, look } = reduce(drops, mercury);
      const height = (part: number) => 220 * part;
      const three = ferric / IRON;
      const liquid = looks[look];
      const found = ferric ? 60 * (1 - three) : 60 * (1 + (2 * extra) / IRON);
      return {
        label: `A conical flask with a ${look} mixture. Two bars show that ${Math.round(100 * three)} percent of the iron is still iron three plus, and how much tin is too much.`,
        draw: [
          flask(150, 160, "flask", liquid),
          text(150, 306, look),
          text(150, 110, mercury ? `HgCl_2: ${mercury} mL` : "no HgCl_2"),
          box(330, 90, 70, 220),
          three
            ? path(`M330 310v${-height(three)}h70v${height(three)}z`, {
                fill: true,
              })
            : [],
          text(365, 56, "Fe^{3+}"),
          text(365, 342, `${(ferric * 55.85).toFixed(1)} mg`),
          box(530, 90, 70, 220),
          extra
            ? path(
                `M530 310v${-height(extra / 0.4)}h70v${height(extra / 0.4)}z`,
                { fill: true, tone: "action" },
              )
            : [],
          text(565, 56, "extra Sn^{2+}", { tone: "action" }),
          text(565, 342, `${extra.toFixed(2)} mmol`, { tone: "action" }),
        ],
        read: [
          ["You see", look],
          [
            "Iron you would find",
            look === "grey"
              ? "useless"
              : look === "silky white"
                ? "60.0%, right"
                : `${found.toFixed(1)}%`,
          ],
        ],
      };
    },
  },
};
