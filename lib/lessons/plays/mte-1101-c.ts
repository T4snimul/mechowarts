import {
  adder,
  around,
  size,
  stepAnswer,
  stepper,
  tile,
  turn,
  type Coils,
} from "@/data/lessons/mte-1101/parts-mte1101-c";
import { arrow, box, dot, graph, line, path, placeIn, text } from "../draw";
import type { Play } from "../types";

const show = (value: number, digits = 1) => value.toFixed(digits);

/**
 * The box for eggs. The lamp can warm it 40 °C above the outside. In closed
 * loop, one degree of error moves the lamp by all of its power.
 */
const eggs = ({ outside, lamp, loop }: Record<string, number>) => {
  if (!loop) return { power: lamp / 100, inside: outside + 0.4 * lamp };
  const inside = (outside + 0.4 * lamp + 40 * 37.5) / 41;
  const power = Math.min(1, Math.max(0, lamp / 100 + 37.5 - inside));
  return { power, inside: outside + 40 * power };
};

const incubator: Play = {
  knobs: [
    {
      id: "outside",
      name: "Outside",
      unit: "°C",
      from: 10,
      to: 35,
      step: 1,
      start: 25,
    },
    {
      id: "lamp",
      name: "Lamp set by hand",
      unit: "%",
      from: 0,
      to: 100,
      step: 1,
      start: 10,
    },
    {
      id: "loop",
      name: "Feedback, 0 off, 1 on",
      from: 0,
      to: 1,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Leave the feedback off. It is 25 °C outside. Bring the eggs to 37.5 °C by hand, within half a degree.",
      hint: "They need 12.5 °C more than outside, and the full lamp gives 40 °C.",
      done: (v) =>
        !v.loop && v.outside === 25 && Math.abs(eggs(v).inside - 37.5) <= 0.5,
    },
    {
      ask: "Keep the lamp near 31%, still without feedback, and let the night get cold until the eggs have less than 30 °C.",
      hint: "In open loop the box follows the outside, degree by degree.",
      done: (v) => !v.loop && Math.abs(v.lamp - 31) <= 3 && eggs(v).inside < 30,
    },
    {
      ask: "Now switch the feedback on at 15 °C outside or less, and look at the eggs and the lamp.",
      hint: "Set the third slider to 1, and the first one to 15 or less.",
      done: (v) =>
        v.loop === 1 &&
        v.outside <= 15 &&
        Math.abs(eggs(v).inside - 37.5) <= 1.5,
    },
  ],
  show: (v) => {
    const { power, inside } = eggs(v);
    const top = (t: number) => 330 - (t - 10) * 5;
    const width = 110;
    const bar = (x: number, t: number, name: string, tone?: "action") => [
      path(`M${x} 330V${top(t)}h${width}V330z`, { tone }),
      text(x + width / 2, 362, name),
    ];
    return {
      label: `Bars for the temperature outside and in the box. Outside ${show(v.outside)}, in the box ${show(inside)} degrees. The lamp works at ${show(power * 100, 0)} percent.`,
      draw: [
        line(20, 330, 400, 330),
        bar(50, v.outside, "outside"),
        bar(230, inside, "eggs", "action"),
        line(20, top(37.5), 400, top(37.5), { dashed: true }),
        text(20, 40, "37.5 °C wanted", {
          at: "start",
        }),
        arrow(120, 60, 120, top(37.5) - 6),
        tile(470, 60, 180, 76, ["lamp", `${show(power * 100, 0)}%`], {
          tone: "action",
        }),
        tile(470, 250, 180, 76, "sensor", {
          tone: v.loop ? "action" : "soft",
          dashed: !v.loop,
        }),
        v.loop
          ? arrow(560, 246, 560, 142, { tone: "action" })
          : path("M560 246V206M560 180V142", { tone: "soft", dashed: true }),
      ],
      read: [
        ["Eggs", `${show(inside)} °C`],
        ["Error", `${show(37.5 - inside)} °C`],
        ["Lamp", `${show(power * 100, 0)}%`],
      ],
    };
  },
};

/** A second order system with a mass of 1 kg. */
const response: Play = {
  knobs: [
    {
      id: "c",
      name: "Damper c",
      unit: "N s/m",
      from: 0,
      to: 20,
      step: 0.5,
      start: 2,
    },
    {
      id: "k",
      name: "Spring k",
      unit: "N/m",
      from: 4,
      to: 64,
      step: 1,
      start: 25,
    },
  ],
  goals: [
    {
      ask: "Keep k at 25 N/m. Find the damper that gives critical damping.",
      hint: "$\\zeta = c/(2\\sqrt{km})$ has to be 1, and the root of 25 is 5.",
      done: ({ c, k }) => k === 25 && c === 10,
    },
    {
      ask: "Make it overdamped, so that it needs more than 1.5 s to reach 95%.",
      hint: "Much damping and a soft spring make it slow.",
      done: ({ c, k }) => c > 2 * Math.sqrt(k) && reach(c, k) > 1.5,
    },
    {
      ask: "Take all the damping away.",
      hint: "Then nothing eats the energy, and it swings for ever.",
      done: ({ c }) => c === 0,
    },
  ],
  show: ({ c, k }) => {
    const wn = Math.sqrt(k);
    const zeta = c / (2 * wn);
    const near = Math.abs(zeta - 1) < 0.001;
    const name =
      zeta === 0
        ? "undamped"
        : near
          ? "critical"
          : zeta < 1
            ? "underdamped"
            : "overdamped";
    return {
      label: `The step response for a damping ratio of ${show(zeta, 2)}: ${name}.`,
      draw: [
        graph({
          at: [70, 40, 550, 310],
          x: [0, 5],
          y: [0, 2.1],
          xName: "s",
          xMarks: [1, 2, 3, 4],
          yMarks: [1],
          curves: [
            { f: () => 1, dashed: true, tone: "soft" },
            { f: stepAnswer(near ? 1 : zeta, wn), tone: "action" },
          ],
        }),
        text(480, 20, name, { tone: "action" }),
      ],
      read: [
        ["ζ", show(zeta, 2)],
        ["ωₙ", `${show(wn, 2)} rad/s`],
        ["It is", name],
      ],
    };
  },
};
/** The first time from which 95% are reached, in seconds. */
function reach(c: number, k: number) {
  const wn = Math.sqrt(k);
  const f = stepAnswer(c / (2 * wn), wn);
  let t = 0;
  while (f(t) < 0.95 && t < 30) t += 0.01;
  return t;
}

/** Moving a pair of poles, and what the step response makes of it. */
const poles: Play = {
  knobs: [
    {
      id: "a",
      name: "Real part",
      from: -5,
      to: 1,
      step: 0.25,
      start: -0.5,
    },
    {
      id: "b",
      name: "Imaginary part",
      from: 1,
      to: 8,
      step: 0.25,
      start: 5,
    },
  ],
  goals: [
    {
      ask: "Make it settle within 2% in one and a half seconds or less.",
      hint: "$t_s = 4/(\\zeta\\omega_n)$, and $\\zeta\\omega_n$ is how far left the poles are.",
      done: ({ a }) => a < 0 && 4 / -a <= 1.5,
    },
    {
      ask: "Stay stable, and keep the overshoot between 9% and 11%.",
      hint: "The overshoot depends on how steep the line from zero to the pole is. Try an imaginary part of 4 and a real part near −3.",
      done: ({ a, b }) =>
        a < 0 && Math.abs(Math.exp((a / b) * Math.PI) * 100 - 10) <= 1,
    },
    {
      ask: "Make the system unstable.",
      hint: "Push the poles over the vertical axis.",
      done: ({ a }) => a > 0,
    },
  ],
  show: ({ a, b }) => {
    const plane = {
      at: [30, 40, 240, 320] as [number, number, number, number],
      x: [-6, 2] as [number, number],
      y: [-9, 9] as [number, number],
    };
    const place = placeIn(plane);
    const cross = (y: number) => {
      const [px, py] = place(a, y);
      return path(`M${px - 10} ${py - 10}l20 20m0 -20l-20 20`, {
        tone: "action",
      });
    };
    const f = (t: number) =>
      1 - Math.exp(a * t) * (Math.cos(b * t) - (a / b) * Math.sin(b * t));
    const over = Math.exp((a / b) * Math.PI) * 100;
    return {
      label: `Left the s plane with a pair of poles at ${a} plus and minus j ${b}. Right the step response that belongs to it.`,
      draw: [
        graph({ ...plane }),
        text(150, 392, "poles"),
        cross(b),
        cross(-b),
        graph({
          at: [370, 40, 280, 320],
          x: [0, 5],
          y: [-0.6, 2.6],
          yMarks: [1],
          curves: [
            { f: () => 1, dashed: true, tone: "soft" },
            { f, tone: "action" },
          ],
        }),
        text(520, 392, "output"),
      ],
      read: [
        ["Overshoot", a < 0 ? `${show(over)}%` : "no end"],
        ["Settles in", a < 0 ? `${show(4 / -a, 2)} s` : "never"],
        ["It is", a < 0 ? "stable" : a > 0 ? "unstable" : "on the edge"],
      ],
    };
  },
};

/** What a worn amplifier does to a loop, with and without feedback. */
const gains = ({ g, h, wear }: Record<string, number>) => {
  const now = g * (1 - wear / 100);
  return { now, fresh: g / (1 + g * h), total: now / (1 + now * h) };
};
const loopGain: Play = {
  knobs: [
    { id: "g", name: "Forward G", from: 10, to: 1000, step: 10, start: 200 },
    { id: "h", name: "Back H", from: 0, to: 0.2, step: 0.001, start: 0 },
    {
      id: "wear",
      name: "G has lost",
      unit: "%",
      from: 0,
      to: 50,
      step: 5,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Without feedback, make the whole gain 10.",
      hint: "With H at zero, the whole gain is just G.",
      done: (v) =>
        v.h === 0 && v.wear === 0 && Math.abs(gains(v).total - 10) < 0.1,
    },
    {
      ask: "Now let G lose 50%, still without feedback. See what is left.",
      hint: "Keep H at zero and G at 10, and move the third slider to 50.",
      done: (v) => v.h === 0 && v.wear === 50 && gains(v).total <= 5,
    },
    {
      ask: "G has lost 50%. Choose G and H so that the whole gain is still between 9.5 and 10.5.",
      hint: "Take a very big G. Then the whole gain is close to 1/H, whatever G does.",
      done: (v) =>
        v.wear === 50 && v.h > 0 && Math.abs(gains(v).total - 10) <= 0.5,
    },
  ],
  show: (v) => {
    const { now, fresh, total } = gains(v);
    const lost = (1 - total / fresh) * 100;
    return {
      label: `A feedback loop with G = ${show(now, 0)} and H = ${show(v.h, 3)}. The whole gain is ${show(total, 2)}.`,
      draw: [
        arrow(10, 130, 96, 130),
        adder(122, 130),
        text(88, 100, "+"),
        text(158, 176, "−"),
        arrow(146, 130, 246, 130),
        box(250, 84, 180, 92, ["G", show(now, 0)], { tone: "action" }),
        arrow(434, 130, 670, 130),
        dot(570, 130),
        path("M570 130V300H434"),
        arrow(450, 300, 434, 300),
        box(250, 254, 180, 92, ["H", show(v.h, 3)]),
        path("M250 300H122V170"),
        arrow(122, 170, 122, 156),
        text(580, 80, `× ${show(total, 2)}`, { tone: "action" }),
      ],
      read: [
        ["Whole gain", show(total, 2)],
        ["1/H", v.h ? show(1 / v.h, 2) : "none"],
        ["Lost by wear", `${show(lost)}%`],
      ],
    };
  },
};

/** A small DC motor: 2 Ω and 0.1 V s/rad. */
const motorAt = ({ v, load }: Record<string, number>) => {
  const wanted = load / 1000 / 0.1;
  const omega = Math.max(0, (v - 2 * wanted) / 0.1);
  // Standing still, it takes what the resistance lets through.
  const amps = omega > 0 ? wanted : Math.min(wanted, v / 2);
  return { amps, emf: 0.1 * omega, rpm: (omega * 60) / (2 * Math.PI) };
};
const motor: Play = {
  knobs: [
    {
      id: "v",
      name: "Armature voltage",
      unit: "V",
      from: 0,
      to: 24,
      step: 0.5,
      start: 12,
    },
    {
      id: "load",
      name: "Load torque",
      unit: "mN m",
      from: 0,
      to: 600,
      step: 20,
      start: 100,
    },
  ],
  goals: [
    {
      ask: "Load the shaft with 200 mN m, and run it at about 1500 rev/min.",
      hint: "The load decides the current: 2 A. The back EMF has to be near 15.7 V, and the resistor takes 4 V more.",
      done: (x) => x.load === 200 && Math.abs(motorAt(x).rpm - 1500) <= 40,
    },
    {
      ask: "Give 12 V, and load the motor until it stops.",
      hint: "At standstill there is no back EMF. Only 2 Ω limit the current.",
      done: (x) => x.v === 12 && motorAt(x).rpm < 1,
    },
    {
      ask: "Make the back EMF as big as the supply voltage, at 20 V or more.",
      hint: "Then no current is left. What torque can the motor give?",
      done: (x) => x.v >= 20 && x.load === 0,
    },
  ],
  show: (x) => {
    const { amps, emf, rpm } = motorAt(x);
    const axes = {
      at: [110, 40, 500, 300] as [number, number, number, number],
      x: [0, 600] as [number, number],
      y: [0, 2500] as [number, number],
    };
    const speed = (load: number) => ((x.v - load / 50) / 0.1) * (30 / Math.PI);
    return {
      label:
        "Speed against load torque. The line falls, and a higher voltage moves it up.",
      draw: [
        graph({
          ...axes,
          xName: "mN m",
          yName: "rev/min",
          xMarks: [200, 400],
          yMarks: [1000, 2000],
          curves: [{ f: (load) => speed(load), tone: "action" }],
        }),
        dot(...placeIn(axes)(x.load, rpm)),
        path(
          `M${placeIn(axes)(x.load, rpm).join(" ")}m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0`,
        ),
      ],
      read: [
        ["Speed", `${show(rpm, 0)} rev/min`],
        ["Back EMF", `${show(emf)} V`],
        ["Current", `${show(amps)} A`],
      ],
    };
  },
};

/** Coils A and B, for eight half steps to the right. */
const halves: Coils[] = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];
const steps: Play = {
  knobs: [
    { id: "n", name: "Pulses", from: 0, to: 12, step: 1, start: 0 },
    {
      id: "half",
      name: "Half steps, 0 no, 1 yes",
      from: 0,
      to: 1,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Turn the rotor by 270° with full steps.",
      hint: "One full step of this motor is 90°.",
      done: ({ n, half }) => !half && n * 90 === 270,
    },
    {
      ask: "Stop the rotor at 135°, between two poles.",
      hint: "That is no multiple of 90°. Two coils have to pull together.",
      done: ({ n, half }) => half === 1 && (n * 45) % 360 === 135,
    },
    {
      ask: "Make exactly one whole turn with half steps.",
      hint: "360° divided by 45°.",
      done: ({ n, half }) => half === 1 && n === 8,
    },
  ],
  show: ({ n, half }) => {
    const angle = n * (half ? 45 : 90);
    const coils = halves[(half ? n : 2 * n) % 8];
    const names = [
      coils[0] ? (coils[0] > 0 ? "A" : "A, turned round") : "",
      coils[1] ? (coils[1] > 0 ? "B" : "B, turned round") : "",
    ].filter(Boolean);
    return {
      label: `The rotor stands at ${angle} degrees. Current flows in ${names.join(" and ")}.`,
      draw: [
        stepper(260, 200, angle % 360, coils),
        // The way it came, when it is less than a whole turn.
        n && angle < 360
          ? turn(260, 200, 194, 0, angle, { tone: "action" })
          : [],
        dot(...around(260, 200, 194, 0)),
        text(570, 170, `${n} pulses`),
        text(570, 230, `${angle}°`, { tone: "action" }),
      ],
      read: [
        ["Turned by", `${angle}°`],
        ["One step", half ? "45°" : "90°"],
        ["Coils on", names.join(" + ")],
      ],
    };
  },
};

/** Force and speed of an oil cylinder. */
const oil = ({ bar, bore, flow }: Record<string, number>) => {
  const area = (Math.PI * bore * bore) / 400; // cm²
  return { force: (bar * area) / 100, speed: (flow * 1000) / 60 / area };
};
const cylinder: Play = {
  knobs: [
    {
      id: "bar",
      name: "Pressure",
      unit: "bar",
      from: 20,
      to: 250,
      step: 5,
      start: 50,
    },
    {
      id: "bore",
      name: "Bore",
      unit: "mm",
      from: 25,
      to: 100,
      step: 5,
      start: 40,
    },
    {
      id: "flow",
      name: "Oil flow",
      unit: "L/min",
      from: 2,
      to: 40,
      step: 1,
      start: 10,
    },
  ],
  goals: [
    {
      ask: "Lift two tons: push with at least 20 kN, and use not more than 80 bar.",
      hint: "The pressure is limited, so the area has to grow.",
      done: (v) => v.bar <= 80 && oil(v).force >= 20,
    },
    {
      ask: "Get 20 kN or more out of a bore of 40 mm.",
      hint: "The area is 12.6 cm². How much has to push on each cm²?",
      done: (v) => v.bore === 40 && oil(v).force >= 20,
    },
    {
      ask: "Push with at least 40 kN, and still move at 10 cm/s or more.",
      hint: "A big area is slow. High pressure and a lot of oil help.",
      done: (v) => oil(v).force >= 40 && oil(v).speed >= 10,
    },
  ],
  show: (v) => {
    const { force, speed } = oil(v);
    const half = 20 + v.bore * 0.9;
    const count = Math.max(1, Math.round(v.bar / 50));
    return {
      label: `A cylinder with a bore of ${v.bore} millimetres. It pushes with ${show(force)} kilonewtons and moves at ${show(speed)} centimetres in a second.`,
      draw: [
        path(`M70 ${190 - half}H440V${190 + half}H70z`),
        path(`M240 ${194 - half}h30v${2 * half - 8}h-30z`, { tone: "action" }),
        path("M270 174H640V206H270", { tone: "action" }),
        Array.from({ length: count }, (_, i) => {
          const y =
            190 + (count === 1 ? 0 : (i / (count - 1) - 0.5) * (2 * half - 40));
          return arrow(110, y, 234, y, { tone: "action" });
        }),
        size(36, 190 - half, 36, 190 + half),
        arrow(530, 140, 530 + Math.min(130, 20 + force), 140, {
          tone: "action",
        }),
        text(560, 100, `${show(force)} kN`, { tone: "action" }),
        text(560, 260, `${show(speed)} cm/s`),
        text(250, 370, `bore ${v.bore} mm`),
      ],
      read: [
        ["Force", `${show(force)} kN`],
        ["Speed", `${show(speed)} cm/s`],
        ["Lifts about", `${show(force / 9.81)} t`],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "control-components": incubator,
  "system-responses": response,
  "performance-transfer": poles,
  "block-diagrams": loopGain,
  "ac-dc-motors": motor,
  "solenoids-steppers": steps,
  "fluid-smart-actuators": cylinder,
};
