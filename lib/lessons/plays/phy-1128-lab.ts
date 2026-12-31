import { battery, electron } from "@/data/lessons/eee-2187/parts-diodes";
import {
  aslant,
  beam,
  bow,
  EM,
  fork,
  loops,
  needle,
  pendulum,
  pulley,
  swing,
  tube,
  wavelength,
} from "@/data/lessons/phy-1128/parts-phy1127-c";
import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- e/m -------------------------------------------------------------------
const across = (volts: number, amps: number) => 200 * beam(volts, amps);
const speed = (volts: number) => Math.sqrt(2 * EM * volts) / 1e6;

// ---- Photoelectric effect: a cathode with a work function of 1.6 eV. -------
const WORK = 1.6;
/** What is left for the motion, in eV. */
const left = (nm: number) => 1240 / nm - WORK;
const flow = (nm: number, light: number) => (volts: number) => {
  const over = volts + left(nm);
  return left(nm) <= 0 || over <= 0
    ? 0
    : light * (1 - Math.exp(-((over / 0.9) ** 1.5)));
};
const stopped = (nm: number, volts: number) =>
  left(nm) > 0 && volts + left(nm) <= 0.02 && volts + left(nm) > -0.09;

// ---- Melde: a string of 120 cm. --------------------------------------------
const many = (grams: number, turned: number) =>
  240 / wavelength(grams, turned === 1);
/** How sharp the loops are, from 0 to 1. */
const sharp = (count: number) => {
  const off = count - Math.round(count);
  return 1 / Math.sqrt(1 + (off / 0.06) ** 2);
};
const whole = (count: number) => Math.abs(count - Math.round(count)) < 0.05;

// ---- Grating with sodium light. --------------------------------------------
const bent = (lines: number, order: number) => {
  const sine = order * 5893e-8 * lines * 100;
  return sine > 1 ? null : (Math.asin(sine) * 180) / Math.PI;
};
const orders = (lines: number) =>
  [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => {
    const angle = bent(lines, n);
    return angle === null ? [] : [{ n, angle }];
  });
const onOrder = (lines: number, at: number, order: number) => {
  const angle = bent(lines, order);
  return angle !== null && Math.abs(angle - at) <= 0.3;
};

// ---- Half deflection: a coil of 95 ohms, 2 V and 1000 ohms. ----------------
const [COIL, SERIES] = [95, 1000];
const coilMicro = (shunt: number, extra: number) => {
  const inner = (SERIES * shunt) / (SERIES + shunt);
  const volts = (2 * shunt) / (SERIES + shunt);
  return (volts / (inner + COIL + extra)) * 1e6;
};
const share = (shunt: number, extra: number) =>
  coilMicro(shunt, extra) / coilMicro(shunt, 0);
const isHalf = (shunt: number, extra: number) =>
  Math.abs(share(shunt, extra) - 0.5) < 0.0026;

// ---- Post office box: a wire of 4.68 ohms, and Q = 10 ohms. ----------------
const WIRE = 4.68;
const armOf = (place: number) => 10 ** place;
/** The voltage at the meter as a share of the battery. */
const between = (r: number, p: number) => WIRE / (WIRE + r) - 10 / (p + 10);

const plotOf = (at: Graph["at"], rest: Omit<Graph, "at">): Graph => ({
  at,
  ...rest,
});

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-atomic-dexcitation": {
    knobs: [
      {
        id: "v",
        name: "Anode voltage",
        unit: "V",
        from: 100,
        to: 275,
        step: 5,
        start: 150,
      },
      {
        id: "i",
        name: "Coil current",
        unit: "A",
        from: 0.8,
        to: 2,
        step: 0.05,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Make a ring that is 8 cm wide.",
        hint: "The ring is too wide now. A stronger field bends the way more.",
        done: ({ v, i }) => Math.abs(across(v, i) - 8) < 0.12,
      },
      {
        ask: "Make the electrons faster than 9 million metres per second.",
        hint: "The field can't do that. Only the anode voltage makes them fast.",
        done: ({ v }) => speed(v) >= 9,
      },
      {
        ask: "Again a ring of 8 cm, but now with at least 250 V.",
        hint: "$r$ goes with $\\sqrt{V}/i$. So raise the current by the root of the voltage.",
        done: ({ v, i }) => v >= 250 && Math.abs(across(v, i) - 8) < 0.12,
      },
    ],
    show: ({ v, i }) => {
      const d = across(v, i);
      return {
        label: `The tube from the front. At ${v} volts and ${i.toFixed(2)} amperes the ring is ${d.toFixed(1)} cm wide${d > 14 ? " and hits the glass" : ""}.`,
        draw: [
          tube(beam(v, i), 340, 200),
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((cm) =>
            line(436 - 16 * cm, 352, 436 - 16 * cm, cm % 5 ? 344 : 338, {
              tone: "soft",
            }),
          ),
          line(436, 352, 212, 352, { tone: "soft" }),
        ],
        read: [
          ["Diameter", d > 14 ? "hits the glass" : `${d.toFixed(1)} cm`],
          ["Speed", `${speed(v).toFixed(1)} million m/s`],
        ],
      };
    },
  },
  "lab-photoelectric": {
    knobs: [
      {
        id: "nm",
        name: "Wavelength",
        unit: "nm",
        from: 400,
        to: 850,
        step: 10,
        start: 600,
      },
      {
        id: "light",
        name: "Brightness",
        unit: "%",
        from: 20,
        to: 100,
        step: 10,
        start: 60,
      },
      {
        id: "v",
        name: "Anode voltage",
        unit: "V",
        from: -2,
        to: 2,
        step: 0.05,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Take green light of 500 nm, and find the voltage that just stops the electrons.",
        hint: "Make the anode negative, until the current just gets zero. Not further.",
        done: ({ nm, v }) => nm === 500 && stopped(nm, v),
      },
      {
        ask: "At 100% brightness, stop the electrons of 450 nm.",
        hint: "Does the brightness matter for the stopping voltage? $1240/450 = 2.76$ eV, and 1.6 eV are the price.",
        done: ({ nm, light, v }) =>
          nm === 450 && light === 100 && stopped(nm, v),
      },
      {
        ask: "Find a colour that frees no electrons, even at 100% and +2 V.",
        hint: "The photon has to be smaller than 1.6 eV. $1240/1.6 = 775$.",
        done: ({ nm, light, v }) => left(nm) <= 0 && light === 100 && v >= 1.99,
      },
    ],
    show: ({ nm, light, v }) => {
      const frame = plotOf([70, 40, 540, 300], {
        x: [-2.1, 2.1],
        y: [0, 1.15],
        xName: "V",
        yName: "I",
        xMarks: [
          [-1, "−1"],
          [1, "1"],
        ],
      });
      const f = flow(nm, light / 100);
      const now = f(v);
      return {
        label: `The photocurrent against the voltage at ${nm} nm and ${light} percent. At ${v.toFixed(2)} volts it is ${(10 * now).toFixed(2)} microamperes.`,
        draw: [
          graph({
            ...frame,
            curves: [{ f, from: -2.05, to: 2.05, tone: "action" }],
          }),
          electron(...placeIn(frame)(v, now)),
        ],
        read: [
          ["Photon", `${(1240 / nm).toFixed(2)} eV`],
          ["Current", `${(10 * now).toFixed(2)} µA`],
        ],
      };
    },
  },
  "lab-gravity": {
    knobs: [
      {
        id: "l",
        name: "Knife edge to G",
        unit: "cm",
        from: 5,
        to: 45,
        step: 0.5,
        start: 45,
      },
    ],
    goals: [
      {
        ask: "Find the place where the bar swings the fastest.",
        hint: "Move the edge towards the middle, and watch the time. It falls first, and then it grows again.",
        done: ({ l }) => Math.abs(l - 28.87) <= 0.9,
      },
      {
        ask: "At 45 cm one swing takes 1.60 s. Find the other place with the same time.",
        hint: "It is on the other side of the lowest point, where $l_1l_2 = k^2$. And $k$ is 28.9 cm.",
        done: ({ l }) => Math.abs(l - 18.5) < 0.3,
      },
      {
        ask: "Make one swing last longer than 2.5 s.",
        hint: "Near $G$ the weight has almost no lever.",
        done: ({ l }) => swing(l / 100) > 2.5,
      },
    ],
    show: ({ l }) => {
      const frame = plotOf([350, 60, 270, 270], {
        x: [0, 50],
        y: [1.4, 2.8],
        xName: "l (cm)",
        yName: "T (s)",
        xMarks: [20],
        yMarks: [
          [1.6, "1.6"],
          [2, "2.0"],
          [2.5, "2.5"],
        ],
        curves: [
          { f: (cm) => swing(cm / 100), from: 4.6, to: 46, tone: "action" },
        ],
      });
      const time = swing(l / 100);
      return {
        label: `A bar of one metre hangs ${l} cm above its centre of gravity. One swing takes ${time.toFixed(2)} seconds.`,
        draw: [
          pendulum(150, 200 - 3.2 * l, 320, l / 100, 6),
          graph(frame),
          dot(...placeIn(frame)(l, time)),
        ],
        read: [
          ["One swing", `${time.toFixed(2)} s`],
          ["20 swings", `${(20 * time).toFixed(1)} s`],
        ],
      };
    },
  },
  "lab-stationary-wave": {
    knobs: [
      {
        id: "g",
        name: "Load",
        unit: "g",
        from: 20,
        to: 150,
        step: 1,
        start: 80,
      },
      {
        id: "turned",
        name: "Fork: 0 across, 1 along",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Fork across the string: get six clear loops.",
        hint: "Now there are fewer than six. A smaller load makes the waves shorter.",
        done: ({ g, turned }) =>
          turned === 0 && whole(many(g, 0)) && Math.round(many(g, 0)) === 6,
      },
      {
        ask: "Fork along the string: get three clear loops.",
        hint: "The string swings half as often. Which load made six loops before?",
        done: ({ g, turned }) =>
          turned === 1 && whole(many(g, 1)) && Math.round(many(g, 1)) === 3,
      },
      {
        ask: "Fork across the string again: get four clear loops.",
        hint: "From six loops to four, the wave gets 1.5 times as long. The load needs the square of that.",
        done: ({ g, turned }) =>
          turned === 0 && whole(many(g, 0)) && Math.round(many(g, 0)) === 4,
      },
    ],
    show: ({ g, turned }) => {
      const count = many(g, turned);
      const good = sharp(count);
      return {
        label: `A string of 120 cm on a tuning fork, with a load of ${g} grams. ${whole(count) ? `It stands in ${Math.round(count)} clear loops.` : "The loops are not clear."}`,
        draw: [
          fork(150, 150, turned === 1, {}),
          // Between two whole numbers the string only trembles.
          loops(150, 600, 150, Math.max(1, Math.round(count)), 6 + 34 * good, {
            tone: good > 0.75 ? "action" : "soft",
          }),
          pulley(600, 150, {}),
        ],
        read: [
          ["Loops", whole(count) ? `${Math.round(count)}, clear` : "not clear"],
          ["Wavelength", `${wavelength(g, turned === 1).toFixed(1)} cm`],
        ],
      };
    },
  },
  "lab-wavelength": {
    knobs: [
      {
        id: "n",
        name: "Lines for each cm, in hundreds",
        from: 20,
        to: 120,
        step: 5,
        start: 60,
      },
      {
        id: "at",
        name: "Telescope",
        unit: "°",
        from: 0,
        to: 80,
        step: 0.5,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "With 6000 lines for each cm, turn the telescope to the first order.",
        hint: "$\\sin\\theta = 6000 \\times 5893\\times 10^{-8} = 0.354$.",
        done: ({ n, at }) => n === 60 && onOrder(n, at, 1),
      },
      {
        ask: "Now find the second order of the same grating.",
        hint: "Not twice the angle, but twice the sine.",
        done: ({ n, at }) => n === 60 && onOrder(n, at, 2),
      },
      {
        ask: "Find a grating that only shows the first order, and turn the telescope to it.",
        hint: "For the second order $\\sin\\theta$ would have to be more than 1. So you need more than 8485 lines for each cm.",
        done: ({ n, at }) => orders(n).length === 2 && onOrder(n, at, 1),
      },
    ],
    show: ({ n, at }) => {
      const all = orders(n);
      const seen = all.find(({ angle }) => Math.abs(angle - at) <= 0.3);
      const to = (angle: number, far: number): [number, number] => [
        250 + far * Math.cos((angle * Math.PI) / 180),
        330 - far * Math.sin((angle * Math.PI) / 180),
      ];
      const [x, y] = to(at, 200);
      const [c, s] = [
        Math.cos((at * Math.PI) / 180),
        Math.sin((at * Math.PI) / 180),
      ];
      const corner = (along: number, side: number) =>
        `${x + along * c + side * s} ${y - along * s + side * c}`;
      return {
        label: `A grating with ${n * 100} lines per cm and a telescope at ${at} degrees. ${seen ? `It sees order ${seen.n}.` : "It sees nothing."}`,
        draw: [
          arrow(40, 330, 240, 330),
          line(250, 280, 250, 380),
          all.map(({ n: order, angle }) =>
            line(250, 330, ...to(angle, 190), {
              tone: "action",
              dashed: order !== seen?.n,
            }),
          ),
          path(
            `M${corner(0, -14)}L${corner(0, 14)}L${corner(70, 14)}L${corner(70, -14)}z`,
          ),
          at >= 12 ? bow(250, 330, 80, 0, at, { tone: "soft" }) : [],
          // What you see in the telescope.
          circle(600, 90, 56),
          seen
            ? path("M597 40h6v100h-6z", { fill: true, tone: "action" })
            : path("M600 36v108M546 90h108", { tone: "soft" }),
        ],
        read: [
          ["In the telescope", seen ? `order ${seen.n}` : "dark"],
          ["Orders on this side", String(all.length - 1)],
        ],
      };
    },
  },
  "lab-galvanometer": {
    knobs: [
      {
        id: "s",
        name: "Shunt S",
        unit: "Ω",
        from: 0.5,
        to: 50,
        step: 0.5,
        start: 0.5,
      },
      {
        id: "r",
        name: "Box R1",
        unit: "Ω",
        from: 0,
        to: 200,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "With the shunt of 0.5 Ω, bring the pointer to half. That is the resistance of the coil.",
        hint: "Raise $R_1$ until the pointer shows 50%.",
        done: ({ s, r }) => s === 0.5 && isHalf(s, r),
      },
      {
        ask: "Now make a mistake: take a shunt of 50 Ω, and find half again.",
        hint: "The shunt counts too. Try some 50 Ω more than before.",
        done: ({ s, r }) => s === 50 && isHalf(s, r),
      },
      {
        ask: "Bring the pointer to a third, with the small shunt of 0.5 Ω.",
        hint: "A third of the current needs three times the resistance. How much of it is the coil?",
        done: ({ s, r }) => s === 0.5 && Math.abs(share(s, r) - 1 / 3) < 0.003,
      },
    ],
    show: ({ s, r }) => {
      const part = share(s, r);
      return {
        label: `The circuit with a shunt of ${s} ohms and ${r} ohms in the box. The pointer stands at ${(100 * part).toFixed(0)} percent.`,
        draw: [
          battery(60, 90, 220, "", { down: true, other: true }),
          resistor(60, 90, 220, "1000 Ω"),
          resistor(280, 90, 220, "S", { down: true }),
          dot(280, 90),
          dot(280, 310),
          resistor(280, 90, 260, "R_1", { tone: "action" }),
          line(540, 90, 540, 124),
          needle(540, 200, 76, part),
          line(540, 276, 540, 310),
          line(60, 310, 540, 310),
          text(638, 200, "G"),
        ],
        read: [
          ["Pointer", `${(100 * part).toFixed(1)}% of full`],
          ["Coil current", `${coilMicro(s, r).toFixed(1)} µA`],
        ],
      };
    },
  },
  "lab-conductivity": {
    knobs: [
      {
        id: "p",
        name: "Arm P: 1 is 10, 2 is 100, 3 is 1000 Ω",
        from: 1,
        to: 3,
        step: 1,
        start: 1,
      },
      {
        id: "r",
        name: "Box R",
        unit: "Ω",
        from: 1,
        to: 600,
        step: 1,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "With P = 10 Ω, find the last whole ohm where the pointer still goes left.",
        hint: "Come down from 20 Ω until the pointer changes its side.",
        done: ({ p, r }) => p === 1 && r === 4,
      },
      {
        ask: "Now P = 100 Ω. Find the last value on the left again: one more digit.",
        hint: "$R$ has to be ten times as big as before, between 40 and 50 Ω.",
        done: ({ p, r }) => p === 2 && r === 46,
      },
      {
        ask: "Take P = 1000 Ω, and balance the bridge.",
        hint: "Between 460 and 470 Ω.",
        done: ({ p, r }) => p === 3 && r === 468,
      },
    ],
    show: ({ p, r }) => {
      const arm = armOf(p);
      const off = between(r, arm);
      const zero = Math.abs(off) < 1e-6;
      // A real pointer hits its stop soon, but it also shows very little.
      const turn = zero
        ? 0
        : -Math.sign(off) * Math.min(1, 0.12 + 14 * Math.abs(off));
      const [c, b, a, d]: [number, number][] = [
        [130, 190],
        [330, 50],
        [530, 190],
        [330, 330],
      ];
      return {
        label: `A Wheatstone bridge with Q 10 ohms, P ${arm} ohms and R ${r} ohms. The pointer goes ${zero ? "to zero" : off > 0 ? "left" : "right"}.`,
        draw: [
          aslant(c, b),
          aslant(b, a),
          aslant(c, d, { tone: "action" }),
          aslant(a, d),
          text(210, 84, `${arm} Ω`, { at: "end" }),
          text(450, 84, "10 Ω", { at: "start" }),
          text(210, 296, `${r} Ω`, { at: "end", tone: "action" }),
          text(450, 296, "the wire", { at: "start" }),
          line(330, 50, 330, 138),
          needle(330, 190, 52, turn),
          line(330, 242, 330, 330),
          arrow(56, 190, 124, 190),
          arrow(536, 190, 604, 190),
        ],
        read: [
          ["Pointer", zero ? "zero" : off > 0 ? "left" : "right"],
          ["R × Q/P", `${((r * 10) / arm).toFixed(p - 1)} Ω`],
        ],
      };
    },
  },
};
