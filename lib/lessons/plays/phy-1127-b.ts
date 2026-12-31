import {
  bridge,
  cross,
  ear,
  fieldLines,
  galvanometer,
  outOf,
  tidy,
  traced,
  waveFronts,
} from "@/data/lessons/phy-1127/parts-phy1127-b";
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
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

/** With a real minus sign, as on paper. */
const signed = (value: number, digits = 1) =>
  (Math.abs(value) < 0.5 / 10 ** digits ? 0 : value)
    .toFixed(digits)
    .replace("-", "−");
const near = (value: number, wanted: number, room: number) =>
  Math.abs(value - wanted) <= room;
/** The smallest sheet that holds a value, with some room. */
const sheetFor = (value: number, sizes: number[]) =>
  sizes.find((size) => value <= 0.9 * size) ?? sizes.at(-1)!;

/** The field of a wire with a radius of 2 mm, in mT, `r` mm from its axis. */
const THICK = 2;
const wireField = (amps: number, r: number) =>
  r < THICK ? (0.2 * amps * r) / THICK ** 2 : (0.2 * amps) / r;

/** Rails 0.5 m apart, joined by 0.5 ohms. Plus is anticlockwise. */
const railCurrent = (v: number, b: number) => (b * 0.5 * v) / 0.5;

/** A bridge with Q = 10 ohms and an unknown S. The current in µA, from B to D. */
const HIDDEN = 48.2;
const bridgeCurrent = (e: number, p: number, r: number) => {
  const open = e * (10 / (p + 10) - HIDDEN / (r + HIDDEN));
  const inside = (p * 10) / (p + 10) + (r * HIDDEN) / (r + HIDDEN);
  return (1e6 * open) / (inside + 50);
};

/** How much stronger the field is in a round rod across it than outside. */
const inRod = (mu: number) => (2 * mu) / (mu + 1);

const period = (k: number, m: number) => 2 * Math.PI * Math.sqrt(m / k);

/** A membrane of 0.6 m by 0.4 m with 20 g on each square metre. */
const plateNote = (m: number, n: number, pull: number) =>
  0.5 * Math.sqrt(pull / 0.02) * Math.hypot(m / 0.6, n / 0.4);

/** How many loops of a string of 1.2 m with 5 g on each metre fit. */
const loopsOf = (f: number, load: number) =>
  (2 * 1.2 * f) / Math.sqrt(load / 0.005);
const stands = (f: number, load: number, loops: number) =>
  near(loopsOf(f, load), loops, 0.045);

const SOUND = 340;
const heard = (source: number, listener: number) =>
  (500 * (SOUND + listener)) / (SOUND - source);

/** A hall of 2400 m³ that takes as much as 100 m² of open window by itself. */
const taken = (people: number, curtain: number) =>
  100 + 0.45 * people + 0.5 * curtain;
const staying = (people: number, curtain: number) =>
  (0.161 * 2400) / taken(people, curtain);

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "ohm-ampere": {
    knobs: [
      {
        id: "i",
        name: "Current",
        unit: "A",
        from: 10,
        to: 100,
        step: 5,
        start: 50,
      },
      {
        id: "r",
        name: "Distance from the axis",
        unit: "mm",
        from: 0.5,
        to: 10,
        step: 0.5,
        start: 8,
      },
    ],
    goals: [
      {
        ask: "A wire with a radius of 2 mm carries 50 A. Where is its field strongest?",
        hint: "Inside, a bigger circle holds more current. Outside, it only gets longer.",
        done: ({ i, r }) => near(i, 50, 2) && near(r, THICK, 0.2),
      },
      {
        ask: "Again 50 A. Find the place outside of the wire where the field is half as strong as at the surface.",
        hint: "Outside, $B$ goes with $1/r$. At the surface it is 5 mT.",
        done: ({ i, r }) => near(i, 50, 2) && near(r, 4, 0.2),
      },
      {
        ask: "And now the place inside of the wire with half of the field at the surface, with 50 A.",
        hint: "Inside, $B$ goes with $r$.",
        done: ({ i, r }) => near(i, 50, 2) && near(r, 1, 0.2),
      },
    ],
    show: ({ i, r }) => {
      const b = wireField(i, r);
      const top = wireField(i, THICK);
      const frame: Graph = {
        at: [300, 60, 330, 280],
        x: [0, 10.5],
        y: [0, sheetFor(top, [2.4, 6, 11.2])],
      };
      const px = 13;
      return {
        label: `A wire of 2 millimetres radius seen from its end, and a circle of ${r} millimetres around its axis. Beside it the field against the distance. Here it is ${b.toFixed(2)} millitesla.`,
        draw: [
          circle(140, 200, THICK * px, []),
          circle(140, 200, r * px, [], { tone: "action", dashed: r > 3 }),
          text(140, 368, "path", { tone: "action" }),
          graph({
            ...frame,
            xName: "r",
            yName: "B",
            xMarks: [[THICK, "2 mm"]],
            curves: [{ f: (x) => wireField(i, x) }],
          }),
          dot(...placeIn(frame)(r, b), { tone: "action" }),
        ],
        read: [
          ["Field", `${b.toFixed(2)} mT`],
          [
            "Current in the circle",
            `${tidy(i * Math.min(1, (r / THICK) ** 2), 1)} A`,
          ],
        ],
      };
    },
  },
  "faraday-lenz": {
    knobs: [
      {
        id: "v",
        name: "Speed, plus is to the right",
        unit: "m/s",
        from: -8,
        to: 8,
        step: 0.5,
        start: 2,
      },
      {
        id: "b",
        name: "Field, plus is into the sheet",
        unit: "T",
        from: -1,
        to: 1,
        step: 0.1,
        start: 0.4,
      },
    ],
    goals: [
      {
        ask: "The rails are 0.5 m apart, and the loop has 0.5 Ω. Make a current of 4 A that runs anticlockwise.",
        hint: "$I = Blv/R$. Here $l/R = 1$, so $B$ times $v$ has to be 4.",
        done: ({ v, b }) => near(railCurrent(v, b), 4, 0.15),
      },
      {
        ask: "The rod still moves to the right. Turn the current around: 2 A or more, clockwise.",
        hint: "The other direction of the field turns the flux and the current around.",
        done: ({ v, b }) => v > 0 && railCurrent(v, b) <= -1.95,
      },
      {
        ask: "Now the rod has to move to the left, and the current runs anticlockwise again, with 2 A or more.",
        hint: "To the left the flux shrinks. Turn both around, and the signs cancel.",
        done: ({ v, b }) => v < 0 && railCurrent(v, b) >= 1.95,
      },
    ],
    show: ({ v, b }) => {
      const amps = railCurrent(v, b);
      const force = Math.abs(b * amps * 0.5);
      const way = Math.sign(v);
      const flows = Math.abs(amps) > 0.01;
      const up = amps > 0;
      const field = Math.abs(b) > 0.01;
      const marks = [190, 260, 330, 500, 570].flatMap((x) =>
        [150, 270].map((y) =>
          b > 0
            ? cross(x, y, { tone: "soft" })
            : outOf(x, y, 9, { tone: "soft" }),
        ),
      );
      return {
        label: `A rod on two rails. ${field ? `The field points ${b > 0 ? "into" : "out of"} the sheet.` : "There is no field."} The rod ${way ? `moves to the ${way > 0 ? "right" : "left"}` : "stands still"}. ${flows ? `The current runs ${up ? "anticlockwise" : "clockwise"}, and the force on the rod points against its motion.` : "There is no current."}`,
        draw: [
          field ? marks : [],
          path("M120 90H620M120 330H620"),
          resistor(120, 90, 240, "0.5 Ω", { down: true, other: true }),
          line(415, 70, 415, 350, { tone: "action" }),
          way
            ? [
                arrow(
                  415 + way * 14,
                  210,
                  415 + way * (30 + 8 * Math.abs(v)),
                  210,
                ),
                text(415 + way * (50 + 8 * Math.abs(v)), 210, "v"),
              ]
            : [],
          flows
            ? [
                arrow(up ? 300 : 210, 66, up ? 210 : 300, 66, {
                  tone: "action",
                }),
                text(255, 30, "I", { tone: "action" }),
                arrow(up ? 210 : 300, 354, up ? 300 : 210, 354, {
                  tone: "action",
                }),
              ]
            : [],
        ] as Draw,
        read: [
          ["Voltage", `${Math.abs(b * 0.5 * v).toFixed(2)} V`],
          [
            "Current",
            flows
              ? `${Math.abs(amps).toFixed(1)} A ${up ? "anticlockwise" : "clockwise"}`
              : "0 A",
          ],
          ["Force against the motion", `${force.toFixed(2)} N`],
        ],
      };
    },
  },
  inductance: {
    knobs: [
      {
        id: "v",
        name: "Voltage",
        unit: "V",
        from: 2,
        to: 24,
        step: 1,
        start: 6,
      },
      {
        id: "r",
        name: "Resistor R",
        unit: "Ω",
        from: 1,
        to: 20,
        step: 1,
        start: 6,
      },
      {
        id: "l",
        name: "Coil L",
        unit: "H",
        from: 0.2,
        to: 4,
        step: 0.2,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Bring the current to an end value of 2 A.",
        hint: "In the end nothing changes, so the coil does nothing. Only $V/R$ counts.",
        done: ({ v, r }) => near(v / r, 2, 0.05),
      },
      {
        ask: "Again 2 A in the end. But it has to take 0.35 s or longer to reach 63% of it.",
        hint: "This time is $L/R$. A bigger coil makes it longer and leaves the end value alone.",
        done: ({ v, r, l }) => near(v / r, 2, 0.05) && l / r >= 0.349,
      },
      {
        ask: "The coil is fixed at 4 H. Reach 63% after 0.25 s or sooner, with at least 1 A in the end.",
        hint: "You can't touch $L$, so $R$ has to be bigger. Then raise the voltage too.",
        done: ({ v, r, l }) => l >= 3.95 && l / r <= 0.2501 && v / r >= 0.999,
      },
    ],
    show: ({ v, r, l }) => {
      const end = v / r;
      const tau = l / r;
      const frame: Graph = {
        at: [120, 50, 480, 300],
        x: [0, 1.5],
        y: [0, sheetFor(end, [0.5, 1.2, 2.5, 6, 14, 27])],
      };
      const at = placeIn(frame);
      const now = (t: number) => end * (1 - Math.exp(-t / tau));
      return {
        label: `The current climbs to ${end.toFixed(2)} amperes. After ${tau.toFixed(2)} seconds it has 63 percent of it.`,
        draw: [
          graph({
            ...frame,
            xName: "t in s",
            yName: "I",
            xMarks: [0.5, 1],
            yMarks: [[end, `${end.toFixed(1)} A`]],
            curves: [
              { f: () => end, dashed: true, tone: "soft" },
              { f: now, tone: "action" },
            ],
          }),
          tau <= 1.5
            ? [
                line(...at(tau, 0), ...at(tau, now(tau)), { dashed: true }),
                dot(...at(tau, now(tau))),
              ]
            : [],
        ],
        read: [
          ["End value", `${end.toFixed(2)} A`],
          ["63% after", `${tau.toFixed(2)} s`],
        ],
      };
    },
  },
  "wheatstone-bridge": {
    knobs: [
      {
        id: "p",
        name: "P",
        unit: "Ω",
        from: 10,
        to: 100,
        step: 10,
        start: 10,
      },
      {
        id: "r",
        name: "R",
        unit: "Ω",
        from: 20,
        to: 500,
        step: 1,
        start: 100,
      },
      {
        id: "e",
        name: "Battery",
        unit: "V",
        from: 1,
        to: 10,
        step: 1,
        start: 2,
      },
    ],
    goals: [
      {
        ask: "Q is 10 Ω. Take P = 10 Ω too, and 2 V. Turn R until the needle is as near to the middle as it gets.",
        hint: "With $P = Q$, R has to be as big as S. Watch where the needle changes its side.",
        done: ({ p, r, e }) => p === 10 && e === 2 && near(r, 48, 0.1),
      },
      {
        ask: "You only know that S is between 48 and 49 Ω. Take P = 100 Ω and find it to a tenth of an ohm: bring the needle exactly to zero.",
        hint: "Now R is ten times as big as S, so each ohm of R counts for a tenth of an ohm.",
        done: ({ p, r, e }) =>
          p === 100 && Math.abs(bridgeCurrent(e, p, r)) < 0.3,
      },
      {
        ask: "Leave P and R. Now take a battery of 8 V or more. Does the balance move?",
        hint: "Only turn the battery up. The needle has to stay at zero.",
        done: ({ p, r, e }) =>
          p === 100 && e >= 8 && Math.abs(bridgeCurrent(e, p, r)) < 0.3,
      },
    ],
    show: ({ p, r, e }) => {
      const micro = bridgeCurrent(e, p, r);
      // Steep near zero, so that a small current can still be seen.
      const lean =
        Math.sign(micro) * Math.min(1, Math.log10(1 + Math.abs(micro)) / 3.4);
      return {
        label: `A Wheatstone bridge with ${p} ohms for P, 10 for Q, ${r} for R and an unknown S. The meter shows ${micro.toFixed(1)} microamperes, counted from B to D.`,
        draw: bridge(
          [`${p} Ω`, "10 Ω", `${r} Ω`, "S = ?"],
          galvanometer(340, 180, lean, { tone: "action" }),
        ),
        read: [
          ["Meter, from B to D", `${signed(micro, 1)} µA`],
          ["R · Q/P", `${tidy((r * 10) / p, 2)} Ω`],
        ],
      };
    },
  },
  "permeability-materials": {
    knobs: [
      {
        id: "mu",
        name: "Relative permeability",
        from: 0,
        to: 20,
        step: 0.1,
        start: 4,
      },
    ],
    goals: [
      {
        ask: "A round rod lies across a magnetic field. Find the value where it changes nothing at all.",
        hint: "Then the rod behaves like empty space.",
        done: ({ mu }) => near(mu, 1, 0.04),
      },
      {
        ask: "Make the field in the rod 1.9 times as strong as outside, or more.",
        hint: "A rod across the field gets $\\dfrac{2\\mu_r}{\\mu_r + 1}$ times as much. Even the best iron stays below 2 in this position.",
        done: ({ mu }) => inRod(mu) >= 1.8999,
      },
      {
        ask: "Now keep every field line out of the rod. A superconductor does that.",
        hint: "A real diamagnetic material has a value just below 1. Go much further.",
        done: ({ mu }) => mu < 0.04,
      },
    ],
    show: ({ mu }) => {
      const k = (mu - 1) / (mu + 1);
      return {
        label: `Field lines from left to right around and through a round rod with a relative permeability of ${mu.toFixed(1)}. Inside, the field is ${inRod(mu).toFixed(2)} times as strong as outside.`,
        draw: [
          circle(340, 200, 85, []),
          fieldLines(
            340,
            200,
            85,
            k,
            [-160, -128, -96, -64, -32, 32, 64, 96, 128, 160],
            290,
            { tone: "action" },
          ),
          // The line through the middle ends on a rod that lets nothing in.
          mu < 0.04 ? [] : arrow(50, 200, 630, 200, { tone: "action" }),
        ],
        read: [
          ["Susceptibility", signed(mu - 1, 1)],
          ["Field in the rod", `${inRod(mu).toFixed(2)} times`],
        ],
      };
    },
  },
  "shm-equation": {
    knobs: [
      {
        id: "k",
        name: "Spring",
        unit: "N/m",
        from: 5,
        to: 100,
        step: 5,
        start: 80,
      },
      {
        id: "m",
        name: "Mass",
        unit: "kg",
        from: 0.1,
        to: 2,
        step: 0.1,
        start: 0.5,
      },
      {
        id: "a",
        name: "Amplitude",
        unit: "cm",
        from: 1,
        to: 10,
        step: 0.5,
        start: 5,
      },
    ],
    goals: [
      {
        ask: "Make the period 1 s. A little more or less is fine.",
        hint: "$T = 2\\pi\\sqrt{m/k}$. A softer spring or a bigger mass makes it slower.",
        done: ({ k, m }) => near(period(k, m), 1, 0.03),
      },
      {
        ask: "Now the spring has 20 N/m. Which mass gives a period of 2 s?",
        hint: "The period goes with the root of the mass. Twice the period needs four times the mass.",
        done: ({ k, m }) => near(k, 20, 1) && near(period(k, m), 2, 0.03),
      },
      {
        ask: "Keep this spring and this period of 2 s, and make the block reach 30 cm/s. Within 1 cm/s is fine.",
        hint: "The greatest speed is $\\omega A$, and the amplitude does not change the period.",
        done: ({ k, m, a }) =>
          near(k, 20, 1) &&
          near(period(k, m), 2, 0.03) &&
          near((a * 2 * Math.PI) / period(k, m), 30, 1),
      },
    ],
    show: ({ k, m, a }) => {
      const T = period(k, m);
      const frame: Graph = {
        at: [100, 40, 500, 320],
        x: [0, 2.5],
        y: [-11.5, 11.5],
      };
      const at = placeIn(frame);
      return {
        label: `Displacement against time, starting at ${a} centimetres. The period is ${T.toFixed(2)} seconds.`,
        draw: [
          graph({
            ...frame,
            yName: "x in cm",
            yMarks: [
              [10, "10"],
              [-10, "−10"],
            ],
          }),
          traced(
            (t) => at(t, a * Math.cos((2 * Math.PI * t) / T)),
            0,
            2.5,
            { tone: "action" },
            500,
          ),
          // Below the curve, so that it never crosses them.
          [1, 2].map((t) => [
            line(...at(t, 0.5), ...at(t, -0.5)),
            text(at(t, 0)[0], 388, String(t), { small: true }),
          ]),
          text(600, 388, "t in s"),
          dot(...at(0, a), { tone: "action" }),
          T <= 2.5 ? dot(...at(T, a)) : [],
          T <= 2.5 ? line(...at(T, 0), ...at(T, a), { dashed: true }) : [],
        ],
        read: [
          ["Period", `${T.toFixed(2)} s`],
          ["Greatest speed", `${((a * 2 * Math.PI) / T).toFixed(1)} cm/s`],
        ],
      };
    },
  },
  "membrane-vibrations": {
    knobs: [
      {
        id: "m",
        name: "Half waves along the long side",
        from: 1,
        to: 4,
        step: 1,
        start: 1,
      },
      {
        id: "n",
        name: "Half waves along the short side",
        from: 1,
        to: 4,
        step: 1,
        start: 2,
      },
      {
        id: "t",
        name: "Tension",
        unit: "N/m",
        from: 50,
        to: 500,
        step: 10,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "Sand on this membrane collects on the lines at rest. Make two upright lines and no other.",
        hint: "Three half waves have two places at rest between them.",
        done: ({ m, n }) => m === 3 && n === 1,
      },
      {
        ask: "Tune it: its lowest note has to be 150 Hz, up to 3 Hz more or less.",
        hint: "The lowest note is the mode (1, 1). Then turn the tension.",
        done: ({ m, n, t }) =>
          m === 1 && n === 1 && near(plateNote(m, n, t), 150, 3),
      },
      {
        ask: "On a string, the second note is 2 times as high as the lowest. Find a mode of this membrane that is less than 1.5 times as high.",
        hint: "Try two half waves along one side only. Which side gives the smaller step?",
        done: ({ m, n, t }) =>
          m + n > 2 && plateNote(m, n, t) < 1.5 * plateNote(1, 1, t),
      },
    ],
    show: ({ m, n, t }) => {
      const [x, y, w, h] = [100, 30, 480, 320];
      const note = plateNote(m, n, t);
      return {
        label: `A membrane that swings with ${m} half waves along its long side and ${n} along the short one. It has ${m - 1} upright and ${n - 1} flat lines at rest, and its neighbouring fields move in opposite directions.`,
        draw: [
          path(`M${x} ${y}h${w}v${h}h${-w}z`),
          Array.from({ length: m - 1 }, (_, i) => {
            const at = x + (w * (i + 1)) / m;
            return line(at, y, at, y + h, { tone: "action", dashed: true });
          }),
          Array.from({ length: n - 1 }, (_, i) => {
            const at = y + (h * (i + 1)) / n;
            return line(x, at, x + w, at, { tone: "action", dashed: true });
          }),
          Array.from({ length: m * n }, (_, i) => {
            const [a, b] = [i % m, Math.floor(i / m)];
            return text(
              x + (w * (a + 0.5)) / m,
              y + (h * (b + 0.5)) / n,
              (a + b) % 2 ? "−" : "+",
            );
          }),
          text(340, 384, "0.6 m by 0.4 m"),
        ],
        read: [
          ["Frequency", `${note.toFixed(0)} Hz`],
          [
            "Compared with the lowest",
            `${(note / plateNote(1, 1, t)).toFixed(2)} times`,
          ],
        ],
      };
    },
  },
  "stationary-wave": {
    knobs: [
      {
        id: "t",
        name: "Load",
        unit: "N",
        from: 1,
        to: 20,
        step: 0.5,
        start: 12,
      },
      {
        id: "f",
        name: "Frequency",
        unit: "Hz",
        from: 10,
        to: 100,
        step: 1,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "A fork of 50 Hz shakes a string of 1.2 m. Change the load until it stands in 3 clear loops.",
        hint: "One loop is half a wavelength, so $\\lambda$ = 0.8 m and $v = f\\lambda$ = 40 m/s. One metre has 5 g, and $T = mv^2$.",
        done: ({ t, f }) => f === 50 && stands(f, t, 3),
      },
      {
        ask: "The same fork of 50 Hz. Now bring it to 2 loops.",
        hint: "The wave has to be 1.5 times as long, and so 1.5 times as fast. The load goes with the square.",
        done: ({ t, f }) => f === 50 && stands(f, t, 2),
      },
      {
        ask: "Go back to a load of 8 N. At which frequency does a single loop stand on the string?",
        hint: "It had 3 loops at 50 Hz. The frequencies of a string are whole multiples of the lowest.",
        done: ({ t, f }) => near(t, 8, 0.1) && stands(f, t, 1),
      },
    ],
    show: ({ t, f }) => {
      const loops = loopsOf(f, t);
      const v = Math.sqrt(t / 0.005);
      const [from, to] = [70, 590];
      // The fork moves the left end a little. The rest is what builds up.
      const high = Math.min(120, 9 / Math.abs(Math.sin(Math.PI * loops)));
      const f1 = (x: number) =>
        high * Math.sin((Math.PI * loops * (to - x)) / (to - from));
      const clear = near(loops, Math.round(loops), 0.045) && loops > 0.5;
      return {
        label: `A string between a fork at the left and a pulley at the right. ${clear ? `It stands in ${Math.round(loops)} clear loops.` : "It only trembles a little, because no whole number of loops fits."}`,
        draw: [
          path(`M${from} 60V310M${to} 172V330`),
          path(`M${to - 26} 330h52v40h-52z`),
          text(to, 392, `${t} N`, { small: true }),
          text(from, 340, `${f} Hz`, { small: true }),
          [1, 0.5, -0.5, -1].map((part) =>
            traced((x) => [x, 172 - part * f1(x)], from, to, {
              tone: Math.abs(part) === 1 ? "action" : "soft",
            }),
          ),
        ],
        read: [
          ["Speed", `${v.toFixed(1)} m/s`],
          ["Wavelength", `${(v / f).toFixed(2)} m`],
          ["Half waves on the string", loops.toFixed(2)],
        ],
      };
    },
  },
  "doppler-sound": {
    knobs: [
      {
        id: "s",
        name: "Source, plus is towards the ear",
        unit: "m/s",
        from: -100,
        to: 100,
        step: 1,
        start: 0,
      },
      {
        id: "o",
        name: "Listener, plus is towards the source",
        unit: "m/s",
        from: -100,
        to: 100,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The source sends 500 Hz. Let only the source move, until the listener hears 600 Hz.",
        hint: "$600 = 500 \\cdot \\dfrac{340}{340 - v_s}$. Solve it for $v_s$.",
        done: ({ s, o }) => o === 0 && near(heard(s, o), 600, 1.5),
      },
      {
        ask: "The same 600 Hz, but now the source stands still and the listener moves. Is it the same speed?",
        hint: "$600 = 500 \\cdot \\dfrac{340 + v_o}{340}$. It needs a little more.",
        done: ({ s, o }) => s === 0 && near(heard(s, o), 600, 1.5),
      },
      {
        ask: "Let both move with 30 m/s or more, and still the listener has to hear 500 Hz.",
        hint: "The distance between them must stay the same.",
        done: ({ s, o }) =>
          Math.abs(s) >= 30 && Math.abs(o) >= 30 && near(heard(s, o), 500, 1),
      },
    ],
    show: ({ s, o }) => {
      const note = heard(s, o);
      const run = (x: number, speed: number, name: string): Draw =>
        speed
          ? [
              arrow(x, 370, x + speed * 0.9, 370),
              text(x - Math.sign(speed) * 26, 370, name),
            ]
          : [];
      return {
        label: `The waves of a source that ${s ? `moves ${s > 0 ? "towards" : "away from"} the ear` : "stands still"}. The listener ${o ? `moves ${o > 0 ? "towards" : "away from"} the source` : "stands still"} and hears ${note.toFixed(0)} hertz.`,
        draw: [
          waveFronts(230, 180, 33, s / SOUND, 5, { tone: "action" }),
          dot(230, 180),
          // On the side away from the crowded waves.
          text(s < 0 ? 250 : 210, 180, "S", { small: true }),
          ear(580, 180, "left"),
          run(230, s, "v_s"),
          run(580, -o, "v_o"),
        ],
        read: [
          ["Heard", `${note.toFixed(0)} Hz`],
          [
            "Waves in the air, towards the ear",
            `${(((SOUND - s) / 500) * 100).toFixed(0)} cm long`,
          ],
        ],
      };
    },
  },
  acoustics: {
    knobs: [
      {
        id: "n",
        name: "People",
        from: 0,
        to: 400,
        step: 10,
        start: 0,
      },
      {
        id: "c",
        name: "Curtains",
        unit: "m²",
        from: 0,
        to: 300,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "A bare hall of 2400 m³ absorbs like 100 m² of open window. Bring its reverberation time to 2 s without people, for a rehearsal.",
        hint: "You need $A = 0.161 \\cdot 2400/2$ = 193 m². Each m² of curtain adds 0.5 m².",
        done: ({ n, c }) => n === 0 && near(staying(n, c), 2, 0.04),
      },
      {
        ask: "Now 400 people come to hear a speech. Get to 1.2 s with them.",
        hint: "Each person adds 0.45 m². You need 322 m² in all.",
        done: ({ n, c }) => n === 400 && near(staying(n, c), 1.2, 0.02),
      },
      {
        ask: "Next evening only 50 people come. What does it take to stay at 1.5 s or below?",
        hint: "Fewer people take less sound. The curtains have to make up for them.",
        done: ({ n, c }) => n === 50 && staying(n, c) <= 1.5,
      },
    ],
    show: ({ n, c }) => {
      const T = staying(n, c);
      const frame: Graph = {
        at: [120, 40, 480, 310],
        x: [0, 4.2],
        y: [0, 100],
      };
      const at = placeIn(frame);
      return {
        label: `The sound level after the source stops. It falls from 90 to 30 decibels in ${T.toFixed(2)} seconds.`,
        draw: [
          graph({
            ...frame,
            xName: "t in s",
            yName: "level in dB",
            xMarks: [1, 2, 3],
            yMarks: [30, 90],
            curves: [
              { f: () => 30, dashed: true, tone: "soft" },
              {
                f: (t) => 90 - (60 * t) / T,
                to: Math.min(4.2, 1.5 * T),
                tone: "action",
              },
            ],
          }),
          line(...at(T, 0), ...at(T, 30), { dashed: true }),
          dot(...at(T, 30)),
        ],
        read: [
          ["Absorption A", `${tidy(taken(n, c), 1)} m²`],
          ["Reverberation time", `${T.toFixed(2)} s`],
        ],
      };
    },
  },
};
