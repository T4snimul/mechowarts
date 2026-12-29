import {
  arrow,
  box,
  circle,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts";

/** A motor is on for six units of time and cools down after that. */
const warm: Graph = {
  at: [90, 50, 540, 300],
  x: [0, 11],
  y: [0, 9.5],
  xName: "time",
  yName: "temperature",
  xMarks: [[1.3, "τ"]],
  yMarks: [[4.42, "63%"]],
  curves: [
    {
      f: (t) => 7 * (1 - Math.exp(-t / 1.3)),
      to: 6.5,
      part: "climb",
      tone: "action",
    },
    {
      f: (t) => 7 * Math.exp(-(t - 6.5) / 2.1),
      from: 6.5,
      part: "cool",
      tone: "action",
    },
    { f: () => 8.2, part: "limit", dashed: true },
  ],
};
const [tauX, tauY] = placeIn(warm)(1.3, 4.42);
const [offX, offY] = placeIn(warm)(6.5, 7);

/**
 * One class of duty: its load on top and its temperature below, from the left
 * side of its panel. `works` are the times when it runs, out of twelve.
 */
const duty = (
  left: number,
  name: string,
  part: string,
  works: [number, number][],
): Draw => {
  const at = (time: number) => left + time * 15;
  let heat = 0;
  let curve = `M${left} 340`;
  for (let i = 1; i <= 240; i++) {
    const time = i / 20;
    const on = works.some(([from, to]) => time > from && time <= to);
    heat += ((on ? 1 : 0) - heat) / 20 / 1.4;
    if (i % 4 === 0) curve += `L${at(time)} ${340 - heat * 104}`;
  }
  return [
    works.map(([from, to]) =>
      path(`M${at(from)} 130V74H${at(to)}V130z`, { part }),
    ),
    line(left, 130, left + 190, 130, { part }),
    path(curve, { part, tone: "action" }),
    line(left, 340, left + 190, 340, { part }),
    text(left + 90, 380, name, { part }),
  ];
};
const classes: Draw = [
  text(20, 40, "load", { at: "start" }),
  text(20, 180, "temperature", { at: "start" }),
  line(20, 222, 664, 222, { dashed: true }),
  text(664, 180, "limit", { at: "end" }),
  duty(20, "S1", "s1", [[0, 12]]),
  duty(245, "S2", "s2", [[0, 2]]),
  duty(
    470,
    "S3",
    "s3",
    [0, 1, 2, 3, 4].map((i) => [i * 2.4, i * 2.4 + 1.3]),
  ),
];

const cycle: Graph = {
  at: [90, 50, 520, 290],
  x: [0, 10],
  y: [0, 36],
  yName: "power (kW)",
  xMarks: [4, 8, [10, "10 min"]],
  yMarks: [10, 30],
};
const [, equalY] = placeIn(cycle)(0, 20);
const load = (() => {
  const at = placeIn(cycle);
  const [x1, y1] = at(0, 30);
  const [x2, y2] = at(4, 10);
  const [x3, y3] = at(8, 0);
  return `M${x1} ${y3}V${y1}H${x2}V${y2}H${x3}V${y3}`;
})();

/** Power and minutes of two steps, then rest. The equivalent is a whole number. */
const cycles: [number, number, number, number, number][] = [
  [20, 4, 8, 2, 6],
  [24, 4, 8, 4, 2],
  [25, 4, 10, 2, 6],
  [30, 4, 12, 2, 6],
  [24, 3, 10, 3, 6],
];
const equal = ([p1, t1, p2, t2, rest]: number[]) =>
  Math.sqrt((p1 * p1 * t1 + p2 * p2 * t2) / (t1 + t2 + rest));

const lesson: Lesson = {
  id: "power-rating",
  course: "EEE 2287",
  title: "Duty classes and the size of a motor",
  topics: [
    "Loading conditions and classes of duty",
    "Determination of power rating",
  ],
  before: { topics: ["Sizing of motor drives"] },
  asked:
    "No paper in our bank asked for it by name so far. It is in the syllabus, so know three duty classes with their sketches, and the equivalent power of a cycle, for 3 or 4 marks.",
  recap: "write",
  stages: {
    classes: {
      label:
        "Three classes of duty, with the load above and the temperature below. S1: the load stays on and the temperature becomes steady. S2: a short load, then a long rest. S3: the load goes on and off, and the temperature swings.",
      draw: classes,
    },
    warm: {
      label:
        "The temperature of a motor over time. It climbs fast, then slower, and becomes steady below the limit. After it is switched off, it falls slowly.",
      draw: [
        graph(warm),
        path(`M90 ${tauY}H${tauX}V350`, { part: "tau", dashed: true }),
        path(`M${offX} ${offY}V350`, { part: "cool", dashed: true }),
        text(offX + 18, 150, "switched off", { part: "cool", at: "start" }),
        text(590, 64, "limit", { part: "limit" }),
        text(305, 172, "steady", { part: "steady", tone: "action" }),
      ],
    },
    factor: {
      label:
        "Two cycles of a load. Each has four minutes of work and six minutes of rest.",
      draw: [
        line(40, 230, 660, 230),
        path("M50 230V80H162V230", { part: "on", tone: "action" }),
        path("M330 230V80H442V230M610 230V80H660"),
        text(106, 160, "on", { part: "on", tone: "action" }),
        text(246, 160, "rest", { part: "rest" }),
        path("M50 254V340M330 254V340", { part: "cycle", dashed: true }),
        arrow(190, 306, 54, 306, { part: "cycle" }),
        arrow(190, 306, 326, 306, { part: "cycle" }),
        text(190, 366, "one cycle: 10 min", { part: "cycle" }),
        text(106, 46, "4 min", { part: "on", tone: "action" }),
      ],
    },
    hoist: {
      label:
        "A motor turns a drum through gears. The rope of the drum lifts a mass m with the speed v.",
      draw: [
        box(20, 60, 140, 90, "motor", { part: "motor", tone: "action" }),
        line(160, 105, 210, 105, { part: "motor" }),
        box(210, 50, 140, 110, "gears", { part: "gears" }),
        line(350, 105, 420, 105, { part: "gears" }),
        circle(480, 105, 60, [], { part: "load" }),
        circle(480, 105, 8, [], { part: "load" }),
        line(540, 105, 540, 260, { part: "load" }),
        box(475, 260, 130, 90, "m", { part: "load" }),
        arrow(640, 345, 640, 235, { part: "load", tone: "action" }),
        text(640, 205, "v", { part: "load", tone: "action" }),
        text(280, 194, "η", { part: "gears" }),
      ],
    },
    cycle: {
      label:
        "The power of one cycle. Thirty kilowatts for four minutes, ten for four minutes, then two minutes of rest. The equivalent power is twenty.",
      draw: [
        graph(cycle),
        path(load, { part: "load" }),
        text(190, 266, "4 min", { part: "load" }),
        text(400, 294, "4 min", { part: "load" }),
        path(`M90 ${equalY}H626`, {
          part: "equal",
          tone: "action",
          dashed: true,
        }),
        text(570, equalY - 30, "P_{eq}", { part: "equal", tone: "action" }),
        arrow(390, 74, 306, 95, { part: "peak", tone: "action", only: true }),
        text(406, 66, "highest load", {
          part: "peak",
          tone: "action",
          only: true,
          at: "start",
        }),
      ],
    },
    write: {
      steps: [
        "Sketch: load above, temperature below",
        "S1 steady, S2 short, S3 on and off",
        "$CDF = \\dfrac{t_{on}}{t_{on} + t_{rest}}$",
        "$P_{eq} = \\sqrt{\\dfrac{\\sum P^2t}{\\sum t}}$",
        "Next bigger size, then check the peak",
      ],
    },
  },
  scenes: [
    {
      id: "heat",
      title: "It is all about heat",
      lines: [
        {
          say: "How big must a motor be? That is a question of heat. Its losses make the coils warm.",
          cue: "warm:climb",
        },
        {
          say: "At first the heat stays inside, and the temperature climbs fast. A warmer motor gives off more heat, so the climb gets slower.",
          cue: "warm:climb",
          formula: "\\theta = \\theta_m(1 - e^{-t/\\tau})",
        },
        {
          say: "After one time constant, sixty three percent of the rise is done. After about four, the temperature is steady.",
          text: "After one time constant $\\tau$, 63% of the rise is done. After about four, the temperature is steady.",
          cue: "warm:tau,climb,steady",
        },
        {
          say: "It has to stay below the limit of the insulation. Above it, the coils age fast.",
          cue: "warm:steady,limit",
        },
        {
          say: "Switched off, the motor cools down more slowly, because its fan stands still too.",
          cue: "warm:cool",
          formula: "",
        },
      ],
    },
    {
      id: "duty",
      title: "Three classes of duty",
      lines: [
        {
          say: "The duty tells how the load goes on and off. The class of duty is on the name plate.",
          cue: "classes",
        },
        {
          say: "S one is continuous duty. The motor works until its temperature is steady, and goes on, as in a fan.",
          text: "S1 is continuous duty. The motor works until its temperature is steady, and goes on, as in a fan.",
          cue: "classes:s1",
        },
        {
          say: "S two is short time duty. The motor stops before it is hot, and rests until it is cold, as in a gate.",
          text: "S2 is short time duty. The motor stops before it is hot, and rests until it is cold, as in a gate.",
          cue: "classes:s2",
        },
        {
          say: "S three is intermittent periodic duty. Work and rest repeat in equal cycles, as in a crane.",
          text: "S3 is intermittent periodic duty. Work and rest repeat in equal cycles, as in a crane.",
          cue: "classes:s3",
        },
        {
          say: "Its cyclic duration factor is the time of work over the time of the whole cycle. Here it is forty percent.",
          text: "Its cyclic duration factor is the time of work over the time of the whole cycle. Here it is 40%.",
          cue: "factor:on,rest,cycle",
          formula: "CDF = \\dfrac{t_{on}}{t_{on} + t_{rest}} = \\dfrac{4}{10}",
        },
        {
          say: "S four to S ten add starts, braking or loads that change.",
          text: "S4 to S10 add starts, braking or loads that change.",
          cue: "classes",
          formula: "",
        },
      ],
      stop: {
        question:
          "A motor works for 3 minutes and rests for 9, all day long. What stands on its plate?",
        say: "A motor works for three minutes and rests for nine, all day long. What stands on its plate?",
        choices: ["S3 33%", "S3 25%", "S2 3 min", "S3 75%"],
        answer: 1,
        because:
          "The cycle has $3 + 9 = 12$ minutes, and $3/12 = 25$%. The 33% come from 3 over 9, but the work belongs to the cycle too. It is not S2, because the motor never gets cold.",
      },
    },
    {
      id: "size",
      title: "From the load to the size",
      lines: [
        {
          say: "Now the size. For a steady load, work out the power. A hoist needs the weight times the speed, over the efficiency of the gears.",
          cue: "hoist:motor,gears,load",
          formula: "P = \\dfrac{mgv}{\\eta}",
        },
        {
          say: "What if the load changes? A motor for the highest power costs too much. One for the mean gets too hot.",
          cue: "cycle:load",
          formula: "",
        },
        {
          say: "The heat in the coils goes with the square of the current. So look for the steady current that makes the same heat.",
          cue: "cycle:load,equal",
          formula: "I_{eq} = \\sqrt{\\dfrac{\\sum I^2t}{\\sum t}}",
        },
        {
          say: "At a constant flux and speed, the power goes with the current. So the same rule gives the equivalent power.",
          cue: "cycle:load,equal",
          formula:
            "P_{eq} = \\sqrt{\\dfrac{30^2 \\times 4 + 10^2 \\times 4}{10}}",
        },
        {
          say: "That is twenty kilowatts, while the mean is only sixteen. The next standard size is twenty two.",
          text: "That is 20 kW, while the mean is only 16 kW. The next standard size is 22 kW.",
          cue: "cycle:equal",
          formula: "P_{eq} = 20\\text{ kW}",
        },
        {
          say: "Then check the peak. For a moment, a usual motor can give about twice its rating.",
          cue: "cycle:peak,load",
          formula: "30\\text{ kW} \\le 2 \\times 22\\text{ kW}",
        },
      ],
      stop: {
        question:
          "The equivalent power is 9 kW, but the highest load is 34 kW. The motor may give twice its rating for a moment. Which size do you take?",
        say: "The equivalent power is nine kilowatts, but the highest load is thirty four kilowatts. The motor may give twice its rating for a moment. Which size do you take?",
        choices: ["11 kW", "15 kW", "18.5 kW", "37 kW"],
        answer: 2,
        because:
          "For the heat, 11 kW would be enough. But the peak needs $34/2 = 17$ kW, so take 18.5 kW. 37 kW would never be used.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For each class, sketch the load and the temperature below it, and name a machine.",
          cue: "write:2",
        },
        {
          say: "For the size, list the power and the time of each step. The rest counts in the time too.",
          cue: "write:4",
        },
        {
          say: "Take the next bigger size, and check the peak.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const on = rand.of([2, 3, 4, 6]);
    const cdf = rand.of([20, 25, 40, 50]);
    const rest = (on * 100) / cdf - on;
    const steps = rand.of(cycles);
    const [p1, t1, p2, t2, pause] = steps;
    const mass = rand.of([500, 800, 1000, 1500]);
    const speed = rand.of([0.2, 0.4, 0.5]);
    const tau = rand.of([20, 30, 40]);
    const times = rand.of([1, 2]);
    const rise = rand.of([60, 80, 100]);
    const heat = rise * (1 - Math.exp(-times));
    const peak = rand.of([34, 35, 36]);
    const steady = rand.of([10, 10.5, 11]);
    return [
      number(
        `A motor works for ${on} minutes and then rests for ${tidy(rest)} minutes, again and again. What is its cyclic duration factor, in percent?`,
        cdf,
        "%",
        `The whole cycle has $${on} + ${tidy(rest)} = ${tidy(on + rest)}$ minutes, and $${on}/${tidy(on + rest)} = ${cdf}$%.`,
      ),
      sort(
        rand,
        "Which class of duty is it?",
        {
          "S1, continuous": [
            "The pump of a water supply",
            "The blower of a cement mill",
          ],
          "S2, short time": [
            "A motor that opens a stadium roof in the evening",
          ],
          "S3, intermittent": [
            "A lift in a busy office",
            "A crane that loads a ship",
          ],
        },
        "Ask what the temperature does. Steady: S1. Back to cold each time: S2. Up and down without an end: S3.",
      ),
      number(
        `In each cycle a motor gives ${p1} kW for ${t1} minutes and ${p2} kW for ${t2} minutes, and then rests for ${pause} minutes. Find its equivalent power.`,
        equal(steps),
        "kW",
        `$\\sqrt{(${p1}^2 \\times ${t1} + ${p2}^2 \\times ${t2})/${t1 + t2 + pause}} = ${tidy(equal(steps))}$ kW. The mean would be only ${tidy((p1 * t1 + p2 * t2) / (t1 + t2 + pause))} kW, and a motor for that would get too hot.`,
      ),
      number(
        `The final temperature rise of a motor is ${rise} K, and its time constant is ${tau} minutes. It starts cold. How big is the rise after ${tau * times} minutes?`,
        heat,
        "K",
        `$${rise}(1 - e^{-${tau * times}/${tau}}) = ${rise} \\times ${tidy(1 - Math.exp(-times), 3)} = ${tidy(heat)}$ K.`,
      ),
      number(
        `A hoist lifts ${mass} kg at ${speed} m/s. Its gears have an efficiency of 80%. How many kW does the motor have to give? Take $g = 9.81$ m/s².`,
        (mass * 9.81 * speed) / 0.8 / 1000,
        "kW",
        `$P = mgv/\\eta = ${mass} \\times 9.81 \\times ${speed}/0.8 = ${tidy((mass * 9.81 * speed) / 0.8, 0)}$ W. The motor also has to feed the loss in the gears, so you divide by the efficiency.`,
      ),
      choice(
        rand,
        `The equivalent power of a cycle is ${steady} kW, and its highest load is ${peak} kW. The motor may give twice its rating for a moment. Which size do you take?`,
        ["18.5 kW", "11 kW", "37 kW", "15 kW"],
        `The heat asks for ${steady} kW, but the peak asks for $${peak}/2 = ${peak / 2}$ kW. The bigger of the two decides.`,
      ),
      order(
        rand,
        "A cold motor is switched on with a steady load. Put what happens in order.",
        [
          "All the heat stays inside, and the temperature climbs fast",
          "The warm motor gives off more heat, and the climb gets slower",
          "As much heat leaves as the losses make",
          "The temperature stays the same",
        ],
        "The steady temperature is where the losses and the cooling are equal. More load means more losses, and so a higher steady temperature.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain continuous duty, short time duty and intermittent periodic duty with sketches of load and temperature. What is the cyclic duration factor?",
      guide: [
        [
          1,
          "S1: constant load until the temperature is steady, for example a fan or a pump",
        ],
        [
          1,
          "S2: a short load that ends before the temperature is steady, then a rest until the motor is cold, for example a gate",
        ],
        [
          1,
          "S3: equal cycles of load and rest. The temperature swings, neither steady nor cold, for example a crane",
        ],
        [
          1,
          "$CDF = t_{on}/(t_{on} + t_{rest})$ in percent. With 4 minutes of work and 6 of rest it is 40%",
        ],
      ],
      figure: {
        label:
          "Load and temperature for continuous, short time and intermittent duty.",
        draw: classes,
      },
    }),
    (rand) => {
      const steps = rand.of([
        [20, 4, 8, 2, 6],
        [30, 3, 16, 3, 6],
        [40, 4, 16, 2, 6],
      ]);
      const [p1, t1, p2, t2, pause] = steps;
      const power = equal(steps);
      const size = [11, 15, 18.5, 22, 30, 37].find((one) => one > power)!;
      return {
        ask: `In each cycle a motor gives ${p1} kW for ${t1} minutes and ${p2} kW for ${t2} minutes, and then it rests for ${pause} minutes. The speed is constant. Choose its size from 11, 15, 18.5, 22, 30 and 37 kW. For a moment the motor can give twice its rating.`,
        guide: [
          [
            1,
            `The heat goes with the square of the load: $P_{eq} = \\sqrt{\\sum P^2t/\\sum t}$`,
          ],
          [
            1,
            `$\\sum P^2t = ${p1}^2 \\times ${t1} + ${p2}^2 \\times ${t2} = ${p1 * p1 * t1 + p2 * p2 * t2}$, and $\\sum t = ${t1 + t2 + pause}$ minutes, with the rest`,
          ],
          [
            1,
            `$P_{eq} = ${tidy(power)}$ kW, so the next standard size is ${size} kW`,
          ],
          [
            1,
            `Check: $2 \\times ${size} = ${2 * size}$ kW is more than ${p1} kW, so the motor can carry the peak`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
