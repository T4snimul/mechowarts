import {
  bridge,
  journey,
  oneWay,
  pulses,
  spin,
  travelled,
} from "@/data/lessons/mte-1102/parts-mte1101-c";
import { box, circle, line, path, text } from "../draw";
import type { Play } from "../types";

/** What the Uno reads from an LM35, and what the code makes of it. */
const lm35 = ({ temp, ref }: Record<string, number>) => {
  const top = ref ? 1.1 : 5;
  const n = Math.min(1023, Math.floor((temp / 100 / top) * 1023 + 1e-9));
  return { top, n, shown: ((n * top) / 1023) * 100, step: (top / 1023) * 100 };
};

const thermometer: Play = {
  knobs: [
    {
      id: "temp",
      name: "Real temperature",
      unit: "°C",
      from: 0,
      to: 150,
      step: 0.1,
      start: 22,
    },
    {
      id: "limit",
      name: "Limit in the code",
      unit: "°C",
      from: 10,
      to: 100,
      step: 1,
      start: 40,
    },
    {
      id: "ref",
      name: "Reference, 0 is 5 V, 1 is 1.1 V",
      from: 0,
      to: 1,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Leave the temperature between 21 and 23 °C, and make the red LED come on.",
      hint: "The LED looks only at the limit in the code. Put it below the temperature.",
      done: (v) => v.temp >= 21 && v.temp <= 23 && lm35(v).shown > v.limit,
    },
    {
      ask: "Make the smallest step finer than 0.2 °C.",
      hint: "The 1023 steps have to share fewer volts. Change the reference.",
      done: (v) => lm35(v).step < 0.2,
    },
    {
      ask: "Now find a real temperature that this fine thermometer can't show any more. It should be wrong by 10 °C or more.",
      hint: "With 1.1 V as the reference, the number stops at 1023. How many degrees are 1.1 V?",
      done: (v) => v.ref === 1 && v.temp - lm35(v).shown >= 10,
    },
  ],
  show: (v) => {
    const { n, shown, step } = lm35(v);
    const hot = shown > v.limit;
    const x = (t: number) => 60 + t * 3.6;
    const bar = (y: number, t: number, name: string, tone?: "action") => [
      text(60, y - 22, name, { at: "start", tone }),
      path(`M60 ${y}h${Math.max(1, t * 3.6)}v34h${-Math.max(1, t * 3.6)}z`, {
        tone,
        fill: tone === "action",
      }),
    ];
    return {
      label: `Real temperature ${v.temp.toFixed(1)} degrees. The Arduino reads ${n} and shows ${shown.toFixed(1)}. The red LED is ${hot ? "on" : "off"}.`,
      draw: [
        bar(56, v.temp, "real"),
        bar(156, shown, "shown", "action"),
        [50, 150].map((y) =>
          line(x(v.limit), y, x(v.limit), y + 48, { dashed: true }),
        ),
        text(x(v.limit), 238, "limit", { small: true }),
        box(60, 280, 190, 90, ["analogRead", String(n)]),
        circle(400, 325, 34, [], { tone: hot ? "soft" : "ink" }),
        circle(560, 325, 34, [], { tone: hot ? "action" : "soft" }),
        hot
          ? path("M536 301l48 48M584 301l-48 48", { tone: "action" })
          : path("M376 301l48 48M424 301l-48 48"),
        text(400, 390, "green", { tone: hot ? "soft" : "ink" }),
        text(560, 390, "red", { tone: hot ? "action" : "soft" }),
      ],
      read: [
        ["Shown", `${shown.toFixed(1)} °C`],
        ["One step", `${step.toFixed(2)} °C`],
        ["LED", hot ? "red" : "green"],
      ],
    };
  },
};

/** The motor feels the average, and needs 1.5 V to start. */
const wave = ({ knob, supply }: Record<string, number>) => {
  const duty = Math.floor(knob / 4);
  const average = (duty / 255) * supply;
  return { duty, average, speed: Math.max(0, (average - 1.5) * 200) };
};

const speed: Play = {
  knobs: [
    {
      id: "knob",
      name: "Knob, analogRead",
      from: 0,
      to: 1023,
      step: 1,
      start: 250,
    },
    {
      id: "supply",
      name: "Battery",
      unit: "V",
      from: 6,
      to: 24,
      step: 1,
      start: 12,
    },
  ],
  goals: [
    {
      ask: "With the 12 V battery, let the motor feel 9 V, within 0.1 V.",
      hint: "9 V are three quarters of 12 V, so the knob has to stand at three quarters.",
      done: (v) => v.supply === 12 && Math.abs(wave(v).average - 9) <= 0.1,
    },
    {
      ask: "Turn the knob to more than zero, but so little that the motor still stands.",
      hint: "It starts at 1.5 V. Below that the friction is stronger.",
      done: (v) => wave(v).duty > 0 && wave(v).speed === 0,
    },
    {
      ask: "Somebody took a 24 V battery for this 12 V motor. Let it run fast, with 11 to 12 V on average.",
      hint: "Now half of the time on is already enough.",
      done: (v) =>
        v.supply === 24 && wave(v).average >= 11 && wave(v).average <= 12,
    },
  ],
  show: (v) => {
    const { duty, average, speed: rpm } = wave(v);
    const high = v.supply * 9;
    return {
      label: `A square wave of ${v.supply} volts that is on for ${((duty / 255) * 100).toFixed(0)} percent of the time. The average is ${average.toFixed(1)} volts, and the motor turns with ${rpm.toFixed(0)} turns a minute.`,
      draw: [
        line(40, 260, 640, 260),
        pulses(40, 260, 600, high, 4, duty / 255),
        line(40, 260 - average * 9, 640, 260 - average * 9, {
          tone: "action",
          dashed: true,
        }),
        text(40, 20, `${v.supply} V battery`, { at: "start" }),
        text(640, 20, `average ${average.toFixed(1)} V`, {
          at: "end",
          tone: "action",
        }),
        circle(110, 346, 36, "M"),
        rpm > 0 ? spin(110, 346, 54, 1, { tone: "action" }) : [],
        path(
          `M200 330h${Math.max(1, rpm / 11)}v32h${-Math.max(1, rpm / 11)}z`,
          {
            tone: "action",
            fill: true,
          },
        ),
        rpm > 0 ? [] : text(220, 346, "stands still", { at: "start" }),
      ],
      read: [
        ["analogWrite", String(duty)],
        ["Duty", `${((duty / 255) * 100).toFixed(0)}%`],
        ["Average", `${average.toFixed(1)} V`],
        ["Speed", `${rpm.toFixed(0)} rpm`],
      ],
    };
  },
};

const does = ({ in1, in2, ena }: Record<string, number>) =>
  !ena ? "rolls out" : in1 === in2 ? "brakes" : in1 ? "forward" : "back";

const direction: Play = {
  knobs: [
    { id: "in1", name: "IN1", from: 0, to: 1, step: 1, start: 1 },
    { id: "in2", name: "IN2", from: 0, to: 1, step: 1, start: 0 },
    { id: "ena", name: "ENA", from: 0, to: 1, step: 1, start: 1 },
  ],
  goals: [
    {
      ask: "Turn the motor back.",
      hint: "Swap the two inputs: IN1 is 0 and IN2 is 1.",
      done: (v) => does(v) === "back",
    },
    {
      ask: "Brake it with the two upper switches.",
      hint: "Both ends of the motor have to lie on plus, so both inputs are 1.",
      done: (v) => does(v) === "brakes" && v.in1 === 1,
    },
    {
      ask: "Open all four switches, so that it just rolls out.",
      hint: "ENA turns the whole bridge off.",
      done: (v) => does(v) === "rolls out",
    },
  ],
  show: (v) => {
    const what = does(v);
    const on = v.ena === 1;
    return {
      label: `An H-bridge with IN1 ${v.in1}, IN2 ${v.in2} and ENA ${v.ena}. The motor: ${what}.`,
      draw: [
        bridge(
          [on && !!v.in1, on && !v.in1, on && !!v.in2, on && !v.in2],
          what === "forward" ? 1 : what === "back" ? -1 : 0,
        ),
        text(340, 300, what, { tone: "action" }),
      ],
      read: [
        [
          "Closed",
          on ? `${v.in1 ? "S1" : "S2"}, ${v.in2 ? "S3" : "S4"}` : "none",
        ],
        ["Motor", what],
      ],
    };
  },
};

const many = (count: number) => `${count} floor${count === 1 ? "" : "s"}`;

/** The car stands at floor 2 and begins upward. */
const START = 2;
const lift = ({ a, b, c }: Record<string, number>) => {
  const calls = [a, b, c];
  const smart = oneWay(START, true, calls);
  return {
    calls,
    smart,
    plain: travelled(START, calls),
    less: travelled(START, smart),
  };
};

const floors: Play = {
  knobs: [
    { id: "a", name: "First call", from: 1, to: 4, step: 1, start: 4 },
    { id: "b", name: "Second call", from: 1, to: 4, step: 1, start: 1 },
    { id: "c", name: "Third call", from: 1, to: 4, step: 1, start: 3 },
  ],
  goals: [
    {
      ask: "The car waits at floor 2. Find three calls that make the simple plan travel 8 floors.",
      hint: "Send it from one end to the other, and back again.",
      done: (v) => lift(v).plain === 8,
    },
    {
      ask: "Find three different calls, none of them for floor 2, where both plans stop in the same order.",
      hint: "The calls must already come in the order in which the car passes the floors.",
      done: (v) => lift(v).calls.join() === lift(v).smart.join(),
    },
    {
      ask: "Find three calls, none of them for floor 2, for which the smart plan needs only 2 floors.",
      hint: "Stay on one side of the car. It has to reach floor 4, and stop on the way.",
      done: (v) => !lift(v).calls.includes(START) && lift(v).less === 2,
    },
  ],
  show: (v) => {
    const { calls, smart, plain, less } = lift(v);
    return {
      label: `The car starts at floor 2. In the order of the calls it goes ${calls.join(", ")} and travels ${many(plain)}. With one way first it goes ${smart.join(", ")} and travels ${less}.`,
      draw: [
        [1, 2, 3, 4].map((f) => [
          line(50, 330 - (f - 1) * 80, 660, 330 - (f - 1) * 80, {
            tone: "soft",
          }),
          text(24, 330 - (f - 1) * 80, String(f)),
        ]),
        journey(70, 40, START, calls),
        text(210, 40, "first call first"),
        text(210, 380, many(plain)),
        journey(440, 40, START, smart, { tone: "action" }),
        text(540, 40, "one way first", { tone: "action" }),
        text(540, 380, many(less), { tone: "action" }),
      ],
      read: [
        ["Simple plan", many(plain)],
        ["Smart plan", many(less)],
        ["Saved", many(plain - less)],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "lab-lm35": thermometer,
  "lab-motor-speed": speed,
  "lab-motor-direction": direction,
  "lab-elevator": floors,
};
