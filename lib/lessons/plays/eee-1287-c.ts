import {
  core,
  minus,
  MU,
  over,
  phasor,
  plus,
  polar,
  sizeOf,
  steelB,
  tip,
  turns,
  type Complex,
} from "@/data/lessons/eee-1287/parts-eee1287-c";
import {
  arrow,
  circle,
  coil,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

const root = Math.sqrt(3);
/** With a real minus sign, as on paper. */
const signed = (value: number, digits = 0) =>
  (Math.abs(value) < 0.5 / 10 ** digits ? 0 : value)
    .toFixed(digits)
    .replace("-", "−");
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);

/** The angles of the three phases, after the magnet has turned by `at`. */
const phasesAt = (at: number, swap: number) =>
  swap ? [at, at + 120, at - 120] : [at, at - 120, at + 120];

/** What two wattmeters show at 400 V, in watts. */
const readings = (theta: number, amps: number) => [
  400 * amps * cos(theta + 30),
  400 * amps * cos(theta - 30),
];

/** Three resistors on 230 V. They take these currents at 230 V. */
const star = (rated: number[], joined: number) => {
  const lines = [0, -120, 120].map((angle) => polar(230, angle));
  const sum = plus(...rated.map((amps, i) => over(lines[i], [230 / amps, 0])));
  const all = rated.reduce((total, amps) => total + amps / 230, 0);
  const point: Complex = joined ? [0, 0] : [sum[0] / all, sum[1] / all];
  return {
    point,
    volts: lines.map((v) => sizeOf(minus(v, point))),
    neutral: joined ? sizeOf(sum) : 0,
  };
};

/** Steel with a path of 0.4 m, a gap in mm, and a coil of 500 turns. */
const gapped = (gap: number, amps: number) => {
  let [low, high] = [0, 1e6];
  for (let i = 0; i < 70; i++) {
    const h = (low + high) / 2;
    if (h * 0.4 + ((steelB(h) / MU) * gap) / 1000 < 500 * amps) low = h;
    else high = h;
  }
  return { b: steelB(low), iron: low * 0.4, air: 500 * amps - low * 0.4 };
};

/** A coil of 4 mH in series with a second one. All in mH. */
const coupled = (k: number, second: number, round: number) => {
  const m = k * Math.sqrt(4 * second);
  return { m, total: 4 + second + (round ? -2 : 2) * m };
};

/** The two losses of one core, in watts. The sheets are `t` mm thick. */
const losses = (f: number, b: number, t: number) => ({
  hysteresis: 2 * (f / 50) * b ** 1.6,
  eddy: 4 * (f / 50) ** 2 * b ** 2 * t ** 2,
});

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "three-phase-emf": {
    knobs: [
      {
        id: "at",
        name: "Turned by",
        unit: "°",
        from: 0,
        to: 360,
        step: 5,
        start: 40,
      },
      {
        id: "swap",
        name: "Wires b and c swapped (0 no, 1 yes)",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The phasors turn to the left. Turn them until $v_b$ is at its peak.",
        hint: "A voltage is at its peak when its phasor points to the right.",
        done: ({ at, swap }) => cos(phasesAt(at, swap)[1]) > 0.99,
      },
      {
        ask: "Find a moment when $v_a$ is zero. What do the other two do?",
        hint: "The phasor of a has to point straight up or down. The sum stays zero.",
        done: ({ at }) => Math.abs(cos(at)) < 0.02,
      },
      {
        ask: "Swap b and c, and start at 0°, the peak of a. Turn to the next peak. Whose is it?",
        hint: "With the sequence $acb$, c comes after a. Its peak is at $120^\\circ$.",
        done: ({ at, swap }) => swap === 1 && Math.abs(at - 120) <= 5,
      },
    ],
    show: ({ at, swap }) => {
      const angles = phasesAt(at, swap);
      const [x, y, r] = [190, 205, 125];
      return {
        label: `Three phasors after ${at} degrees, and their voltages as bars. a is ${signed(320 * cos(angles[0]))} volts, b ${signed(320 * cos(angles[1]))} and c ${signed(320 * cos(angles[2]))}.`,
        draw: [
          circle(x, y, r, [], { tone: "soft", dashed: true }),
          angles.map((angle, i) => {
            const tone = i ? "ink" : "action";
            const [tx, ty] = tip(x, y, r + 26, angle);
            return [
              arrow(x, y, ...tip(x, y, r, angle), { tone }),
              text(tx, ty, "abc"[i], { tone }),
            ];
          }),
          dot(x, y),
          line(400, y, 660, y),
          angles.map((angle, i) => {
            const bar = r * cos(angle);
            const left = 420 + i * 80;
            return [
              path(`M${left} ${y}v${-bar}h48v${bar}z`, {
                tone: i ? "ink" : "action",
              }),
              text(left + 24, bar > 0 ? y + 28 : y - 28, `v_${"abc"[i]}`, {
                tone: i ? "ink" : "action",
              }),
            ];
          }),
        ],
        read: [
          ["v_a", `${signed(320 * cos(angles[0]))} V`],
          ["v_b", `${signed(320 * cos(angles[1]))} V`],
          ["v_c", `${signed(320 * cos(angles[2]))} V`],
          ["Sum", "0 V"],
        ],
      };
    },
  },
  "line-phase-values": {
    knobs: [
      {
        id: "theta",
        name: "Angle of the load",
        unit: "°",
        from: -60,
        to: 80,
        step: 5,
        start: 20,
      },
      {
        id: "z",
        name: "Size of the load",
        unit: "Ω",
        from: 15,
        to: 40,
        step: 0.5,
        start: 25,
      },
    ],
    goals: [
      {
        ask: "This is a balanced delta load on 400 V. Bring the line current $I_a$ in phase with $V_{ab}$.",
        hint: "$I_a$ is always $30^\\circ$ behind $I_{AB}$. So $I_{AB}$ has to be $30^\\circ$ ahead of $V_{ab}$. Which loads do that?",
        done: ({ theta }) => theta === -30,
      },
      {
        ask: "Now find the angle where $I_a$ lies exactly on $V_{an}$. What kind of load is it?",
        hint: "Both $30^\\circ$ cancel, and only the angle of the load is left.",
        done: ({ theta }) => theta === 0,
      },
      {
        ask: "Get a line current of 20 A that is $90^\\circ$ behind $V_{ab}$.",
        hint: "The load brings $60^\\circ$, the delta the other $30^\\circ$. And $I_a = \\sqrt3 \\cdot 400/Z$.",
        done: ({ theta, z }) =>
          theta === 60 && Math.abs((root * 400) / z - 20) < 0.4,
      },
    ],
    show: ({ theta, z }) => {
      const phase = 400 / z;
      const [x, y] = [250, 205];
      return {
        label: `Vab points right. IAB is ${phase.toFixed(1)} amperes at ${signed(-theta)} degrees, and Ia ${(phase * root).toFixed(1)} amperes at ${signed(-theta - 30)} degrees.`,
        draw: [
          phasor(x, y, 310, 0, "V_{ab}", { tone: "soft" }),
          phasor(x, y, 310 / root, -30, "", { tone: "soft", dashed: true }),
          phasor(x, y, phase * 4.2, -theta),
          phasor(x, y, phase * root * 4.2, -theta - 30, "", {
            tone: "action",
          }),
          dot(x, y),
          line(24, 60, 64, 60, { tone: "action" }),
          text(78, 60, "I_a", { tone: "action", at: "start" }),
          line(24, 110, 64, 110),
          text(78, 110, "I_{AB}", { at: "start" }),
          line(24, 160, 64, 160, { tone: "soft", dashed: true }),
          text(78, 160, "V_{an}", { tone: "soft", at: "start" }),
        ],
        read: [
          ["I_{AB}", `${phase.toFixed(1)} A at ${signed(-theta)}°`],
          ["I_a", `${(phase * root).toFixed(1)} A at ${signed(-theta - 30)}°`],
          ["V_{an}", "231 V at −30°"],
        ],
      };
    },
  },
  "two-wattmeters": {
    knobs: [
      {
        id: "theta",
        name: "Angle of the load",
        unit: "°",
        from: -90,
        to: 90,
        step: 5,
        start: 30,
      },
      {
        id: "amps",
        name: "Line current",
        unit: "A",
        from: 1,
        to: 20,
        step: 0.5,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "The lines have 400 V. Find the load where both wattmeters show the same.",
        hint: "The difference stands for reactive power. Which load has none?",
        done: ({ theta }) => theta === 0,
      },
      {
        ask: "Bring $W_1$ to zero, while $W_2$ shows about 5 kW.",
        hint: "$W_1$ is zero when $\\theta + 30^\\circ = 90^\\circ$. Then set the current.",
        done: ({ theta, amps }) =>
          theta === 60 && Math.abs(readings(theta, amps)[1] - 5000) < 100,
      },
      {
        ask: "Make $W_1$ show twice as much as $W_2$. Is the load inductive or capacitive?",
        hint: "$W_1$ is the bigger one on the left side of the graph.",
        done: ({ theta, amps }) => {
          const [one, two] = readings(theta, amps);
          return two > 0 && Math.abs(one / two - 2) < 0.05;
        },
      },
    ],
    show: ({ theta, amps }) => {
      const [one, two] = readings(theta, amps);
      const frame: Graph = {
        at: [50, 60, 570, 300],
        x: [-90, 90],
        y: [-0.6, 1.1],
      };
      const at = placeIn(frame);
      const [x] = at(theta, 0);
      return {
        label: `Both readings against the angle. At ${signed(theta)} degrees W1 shows ${signed(one)} watts and W2 ${signed(two)} watts.`,
        draw: [
          graph({
            ...frame,
            curves: [
              { f: (a) => cos(a + 30), tone: "action" },
              { f: (a) => cos(a - 30) },
            ],
          }),
          text(130, 38, "W_1", { tone: "action" }),
          text(540, 38, "W_2"),
          text(662, 251, "θ", { small: true }),
          line(x, 60, x, 360, { dashed: true, tone: "soft" }),
          dot(x, at(0, cos(theta + 30))[1], { tone: "action" }),
          dot(x, at(0, cos(theta - 30))[1]),
        ],
        read: [
          ["W_1", `${signed(one)} W`],
          ["W_2", `${signed(two)} W`],
          ["Together", `${signed(one + two)} W`],
          ["Power factor", cos(theta).toFixed(2)],
        ],
      };
    },
  },
  "four-wire": {
    knobs: [
      {
        id: "b",
        name: "Load b, at 230 V",
        unit: "A",
        from: 1,
        to: 20,
        step: 0.5,
        start: 5,
      },
      {
        id: "c",
        name: "Load c, at 230 V",
        unit: "A",
        from: 1,
        to: 20,
        step: 0.5,
        start: 4,
      },
      {
        id: "joined",
        name: "Neutral wire (0 broken, 1 joined)",
        from: 0,
        to: 1,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Load a takes 10 A, and all loads are resistors. With the neutral joined, bring its current below 0.6 A.",
        hint: "The neutral carries what is left over. When is nothing left?",
        done: ({ b, c, joined }) =>
          joined === 1 && star([10, b, c], 1).neutral < 0.6,
      },
      {
        ask: "Now break the neutral. Find loads that push one phase above 330 V.",
        hint: "The smallest load gets the most. Make one small, and the other one big.",
        done: ({ b, c, joined }) =>
          joined === 0 && Math.max(...star([10, b, c], 0).volts) > 330,
      },
      {
        ask: "The neutral is still broken. Get all three voltages back between 220 V and 240 V.",
        hint: "A balanced load does not need a neutral.",
        done: ({ b, c, joined }) =>
          joined === 0 &&
          star([10, b, c], 0).volts.every((v) => v > 220 && v < 240),
      },
    ],
    show: ({ b, c, joined }) => {
      const { point, volts, neutral } = star([10, b, c], joined);
      const scale = 165 / 230;
      const [x, y] = [300, 205];
      const [px, py] = [x + point[0] * scale, y - point[1] * scale];
      const corners = [0, -120, 120].map((angle) => tip(x, y, 165, angle));
      return {
        label: `The lines are the corners of a triangle. The loads get ${volts.map((v) => v.toFixed(0)).join(", ")} volts. The neutral carries ${neutral.toFixed(1)} amperes.`,
        draw: [
          path(`M${corners.map((at) => at.join(" ")).join("L")}z`, {
            tone: "soft",
          }),
          corners.map(([cx, cy]) => line(px, py, cx, cy, { tone: "action" })),
          circle(x, y, 9),
          dot(px, py, { tone: "action" }),
          text(486, 205, `a: ${volts[0].toFixed(0)} V`, { at: "start" }),
          text(196, 366, `b: ${volts[1].toFixed(0)} V`, { at: "end" }),
          text(196, 44, `c: ${volts[2].toFixed(0)} V`, { at: "end" }),
        ] satisfies Draw,
        read: [
          ["Neutral current", joined ? `${neutral.toFixed(1)} A` : "broken"],
          ["Highest voltage", `${Math.max(...volts).toFixed(0)} V`],
          ["Lowest voltage", `${Math.min(...volts).toFixed(0)} V`],
        ],
      };
    },
  },
  "magnetic-branches": {
    knobs: [
      {
        id: "gap",
        name: "Air gap",
        unit: "mm",
        from: 0,
        to: 4,
        step: 0.1,
        start: 2,
      },
      {
        id: "amps",
        name: "Current",
        unit: "A",
        from: 0.1,
        to: 5,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "500 turns, and 0.4 m of steel. Bring $B$ to 0.75 T with a gap of 2 mm.",
        hint: "In the lesson, the gap took 1194 A and the iron 60 A.",
        done: ({ gap, amps }) =>
          Math.abs(gap - 2) < 0.05 &&
          Math.abs(gapped(gap, amps).b - 0.75) < 0.04,
      },
      {
        ask: "Get more than 1 T with only 1 A.",
        hint: "1 A gives 500 ampere-turns. Which part takes most of them?",
        done: ({ gap, amps }) => amps <= 1.01 && gapped(gap, amps).b > 1,
      },
      {
        ask: "Turn the current up to 5 A, and still stay below 0.8 T.",
        hint: "Make the reluctance as big as you can.",
        done: ({ gap, amps }) => amps >= 4.95 && gapped(gap, amps).b < 0.8,
      },
    ],
    show: ({ gap, amps }) => {
      const { b, iron, air } = gapped(gap, amps);
      const share = iron / (iron + air);
      const ring = { x: 120, y: 60, w: 250, h: 290, t: 62 };
      const [foot, tall] = [350, 270];
      const level = foot - (b / 1.5) * tall;
      const cut = foot - share * tall;
      return {
        label: `A core with a gap of ${gap.toFixed(1)} millimetres. B is ${b.toFixed(2)} tesla. The iron takes ${iron.toFixed(0)} amperes of the coil, the gap ${air.toFixed(0)}.`,
        draw: [
          core(ring, gap * 14),
          turns(120, 145, 62, 5),
          text(232, 205, "B", { tone: "action" }),
          path(`M450 ${foot}V${level}h54V${foot}z`, { tone: "action" }),
          line(440, foot, 640, foot),
          line(440, foot - tall / 1.5, 516, foot - tall / 1.5, {
            dashed: true,
            tone: "soft",
          }),
          text(432, foot - tall / 1.5, "1 T", { small: true, at: "end" }),
          text(477, 384, "B", { tone: "action" }),
          path(`M570 ${foot}V${foot - tall}h54V${foot}zM570 ${cut}h54`),
          share < 0.86
            ? text(597, (foot - tall + cut) / 2, "air", { small: true })
            : [],
          share > 0.14
            ? text(597, (foot + cut) / 2, "iron", { small: true })
            : [],
          text(597, 384, "NI"),
        ],
        read: [
          ["B", `${b.toFixed(2)} T`],
          ["Iron", `${iron.toFixed(0)} A`],
          ["Air gap", `${air.toFixed(0)} A`],
        ],
      };
    },
  },
  "coupled-coils": {
    knobs: [
      { id: "k", name: "Coupling k", from: 0, to: 1, step: 0.05, start: 0.2 },
      {
        id: "second",
        name: "Second coil",
        unit: "mH",
        from: 1,
        to: 16,
        step: 1,
        start: 9,
      },
      {
        id: "round",
        name: "Second coil turned round (0 no, 1 yes)",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The first coil has 4 mH, the second 9 mH. Move them closer until $M$ is 3 mH.",
        hint: "$M = k\\sqrt{L_1L_2}$, and the root is 6 mH here.",
        done: ({ k, second }) =>
          second === 9 && Math.abs(coupled(k, second, 0).m - 3) < 0.01,
      },
      {
        ask: "Make the two coils cancel each other, so that nothing is left of $L$.",
        hint: "Take equal coils and full coupling, and turn one of them round.",
        done: ({ k, second, round }) => coupled(k, second, round).total < 0.01,
      },
      {
        ask: "Now let them help each other, until $L$ is four times one of the two equal coils.",
        hint: "Twice the turns in the same flux path give four times the inductance. That needs $k = 1$.",
        done: ({ k, second, round }) =>
          second === 4 && coupled(k, second, round).total > 15.99,
      },
    ],
    show: ({ k, second, round }) => {
      const { m, total } = coupled(k, second, round);
      const x = 190 + (1 - k) * 330;
      const [left, unit] = [130, 520 / 36];
      const sum = left + (4 + second) * unit;
      const end = left + total * unit;
      return {
        label: `A coil of 4 millihenry and one of ${second} millihenry in series, with a coupling of ${k.toFixed(2)}. ${round ? "The second one is turned round, so 2M is taken away" : "The current goes into both dots, so 2M is added"}. Together they have ${total.toFixed(1)} millihenry.`,
        draw: [
          arrow(20, 100, 66, 100, { tone: "action" }),
          text(40, 68, "i", { tone: "action" }),
          coil(66, 100, 120, "4 mH"),
          line(186, 100, x, 100),
          coil(x, 100, 120, `${second} mH`),
          line(x + 120, 100, 660, 100),
          dot(76, 82, { tone: "action" }),
          dot(round ? x + 110 : x + 10, 82, { tone: "action" }),
          path(`M${left} 180h${4 * unit}v36h${-4 * unit}z`),
          path(
            `M${left + 4 * unit} 180h${second * unit}v36h${-second * unit}z`,
          ),
          text(left - 14, 198, "L_1 + L_2", { small: true, at: "end" }),
          m
            ? path(`M${sum} 245H${end}v36H${sum}z`, {
                tone: "action",
                dashed: !!round,
              })
            : [],
          text(left - 14, 263, round ? "− 2M" : "+ 2M", {
            small: true,
            at: "end",
            tone: "action",
          }),
          path(`M${left} 310H${end}v36H${left}z`),
          text(left - 14, 328, "L", { small: true, at: "end" }),
          line(sum, 170, sum, 290, { tone: "soft", dashed: true }),
          line(end, 236, end, 356, { tone: "soft", dashed: true }),
        ],
        read: [
          ["M", `${m.toFixed(1)} mH`],
          ["Together", `${total.toFixed(1)} mH`],
        ],
      };
    },
  },
  "iron-losses": {
    knobs: [
      {
        id: "f",
        name: "Frequency",
        unit: "Hz",
        from: 10,
        to: 200,
        step: 10,
        start: 50,
      },
      {
        id: "b",
        name: "Highest flux density",
        unit: "T",
        from: 0.2,
        to: 1.5,
        step: 0.05,
        start: 1,
      },
      {
        id: "t",
        name: "Thickness of a sheet",
        unit: "mm",
        from: 0.2,
        to: 2,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "At 50 Hz and 1 T, choose sheets that make both losses equal, up to 5%.",
        hint: "Only the eddy currents care about the thickness. Halve it, and a quarter is left.",
        done: ({ f, b, t }) => {
          const { hysteresis, eddy } = losses(f, b, t);
          return (
            f === 50 &&
            Math.abs(b - 1) < 0.01 &&
            Math.abs(eddy / hysteresis - 1) < 0.05
          );
        },
      },
      {
        ask: "The frequency is 100 Hz, and $B$ stays at 1 T. Keep the whole loss below 5 W.",
        hint: "Hysteresis takes 4 W here, whatever you do. So the sheets have to be thin.",
        done: ({ f, b, t }) => {
          const { hysteresis, eddy } = losses(f, b, t);
          return f === 100 && Math.abs(b - 1) < 0.01 && hysteresis + eddy < 5;
        },
      },
      {
        ask: "Now 200 Hz, again below 5 W. Thin sheets are no longer enough.",
        hint: "Hysteresis falls only with $B$. At high frequency, cores work with less flux.",
        done: ({ f, b, t }) => {
          const { hysteresis, eddy } = losses(f, b, t);
          return f === 200 && hysteresis + eddy < 5;
        },
      },
    ],
    show: ({ f, b, t }) => {
      const { hysteresis, eddy } = losses(f, b, t);
      const top =
        [6, 20, 60, 200, 600].find(
          (size) => Math.max(hysteresis, eddy) <= size,
        ) ?? 600;
      const [foot, tall] = [340, 270];
      const count = Math.max(2, Math.round(8 / t));
      const each = 200 / count;
      return {
        label: `A core of ${count} sheets. Hysteresis takes ${hysteresis.toFixed(1)} watts and eddy currents ${eddy.toFixed(1)} watts.`,
        draw: [
          path(
            Array.from(
              { length: count },
              (_, i) => `M${40 + i * each} 70h${each}v${tall}h${-each}z`,
            ).join(""),
          ),
          text(140, 376, `${t.toFixed(1)} mm`),
          line(360, foot, 660, foot),
          line(360, foot - tall, 660, foot - tall, {
            dashed: true,
            tone: "soft",
          }),
          text(350, foot - tall, `${top} W`, { small: true, at: "end" }),
          path(`M390 ${foot}v${(-hysteresis / top) * tall}h90V${foot}z`),
          text(435, 376, "hysteresis", { small: true }),
          path(`M540 ${foot}v${(-eddy / top) * tall}h90V${foot}z`, {
            tone: "action",
          }),
          text(585, 376, "eddy", { small: true, tone: "action" }),
        ],
        read: [
          ["Hysteresis", `${hysteresis.toFixed(1)} W`],
          ["Eddy currents", `${eddy.toFixed(1)} W`],
          ["Together", `${(hysteresis + eddy).toFixed(1)} W`],
        ],
      };
    },
  },
};
