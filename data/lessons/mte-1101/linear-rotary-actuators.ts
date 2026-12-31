import {
  arrow,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { around, size, tidy, tile, turn } from "./parts-mte1101-c";

/** From a signal and energy to motion. */
const works: Draw = [
  text(66, 172, "signal", { part: "signal" }),
  arrow(6, 210, 136, 210, { part: "signal" }),
  tile(140, 160, 170, 100, ["power", "amplifier"], { part: "amp" }),
  text(225, 26, "energy", { part: "energy", tone: "action" }),
  arrow(225, 50, 225, 156, { part: "energy", tone: "action" }),
  arrow(313, 210, 366, 210, { part: "amp" }),
  tile(370, 160, 150, 100, "actuator", { part: "actuator" }),
  arrow(523, 210, 670, 210, { part: "motion", tone: "action" }),
  text(604, 172, "motion", { part: "motion", tone: "action" }),
  arrow(445, 264, 445, 340, { part: "heat" }),
  text(445, 368, "heat", { part: "heat" }),
];

/** A gear wheel that rolls on a rack. Its pitch circle has a radius of 90. */
const teeth = 12;
const wheel = (() => {
  const step = 360 / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const at = 180 + (i + 0.5) * step;
    for (const [r, off] of [
      [78, -0.3],
      [102, -0.16],
      [102, 0.16],
      [78, 0.3],
    ])
      d += `${d ? "L" : "M"}${around(340, 140, r, at + off * step)
        .map((one) => one.toFixed(1))
        .join(" ")}`;
  }
  return path(d + "z", { part: "pinion", tone: "action" });
})();
const pitch = (2 * Math.PI * 90) / teeth;
const rack = (() => {
  let d = `M70 270V${254}`;
  for (let i = -6; i < 6; i++) {
    const x = 340 + i * pitch;
    if (x < 90 || x > 590) continue;
    d += `L${(x - pitch * 0.3).toFixed(1)} 254L${(x - pitch * 0.16).toFixed(1)} 230L${(x + pitch * 0.16).toFixed(1)} 230L${(x + pitch * 0.3).toFixed(1)} 254`;
  }
  return path(d + "L610 254V290H70z", { part: "rack" });
})();

const lesson: Lesson = {
  id: "linear-rotary-actuators",
  course: "MTE 1101",
  title: "Actuators: straight and turning",
  topics: ["Linear and rotary actuators."],
  asked:
    "Once in the finals of the bank: in 2024, for 3 marks, the definition of an actuator and its functional diagram.",
  recap: "write",
  stages: {
    works: {
      label:
        "The functional diagram of an actuator. A weak signal goes into a power amplifier, which also gets energy from a supply. The amplifier feeds the actuator, and the actuator gives motion. Some energy is lost as heat.",
      draw: works,
    },
    two: {
      label:
        "Left, a cylinder whose rod moves straight out by a stroke. Right, a motor whose shaft turns round and round.",
      draw: [
        path("M20 130H220V250H20z", { part: "linear" }),
        path("M118 134h18v112h-18z", { part: "linear" }),
        path("M136 180H300M136 200H300M300 172V208", {
          part: "linear",
          tone: "action",
        }),
        size(150, 90, 300, 90, { part: "linear", tone: "action" }),
        text(225, 58, "stroke", { part: "linear", tone: "action" }),
        text(160, 310, "linear", { part: "linear" }),
        box(410, 120, 130, 140, "M", { part: "rotary" }),
        path("M540 180H630V200H540", { part: "rotary", tone: "action" }),
        path("M596 146a24 46 0 1 1 0 88", { part: "rotary", tone: "action" }),
        path("M612 226L594 235L606 250", { part: "rotary", tone: "action" }),
        text(490, 310, "rotary", { part: "rotary" }),
      ],
    },
    kinds: {
      head: ["Energy", "Linear", "Rotary"],
      rows: [
        ["Electric", "solenoid", "DC, AC, stepper motor"],
        ["Hydraulic", "oil cylinder", "oil motor"],
        ["Pneumatic", "air cylinder", "air motor"],
        ["Mechanical", "screw, rack", "gears, belt"],
      ],
    },
    screw: {
      label:
        "A lead screw. A motor on the left turns a threaded rod. A nut on the rod can't turn with it, so it slides along and carries a table. In one turn it moves by one lead.",
      draw: [
        box(20, 160, 110, 110, "M", { part: "motor" }),
        turn(152, 214, 74, -50, 50, { part: "motor", tone: "action" }),
        path("M130 206H190V224H130", { part: "motor" }),
        path("M190 196H610V234H190z", { part: "rod" }),
        Array.from({ length: 13 }, (_, i) =>
          line(204 + i * 30, 196, 220 + i * 30, 234, { part: "rod" }),
        ),
        path("M610 180H640V250H610z", { part: "rod" }),
        path("M340 170H450V260H340z", { part: "nut", tone: "action" }),
        path("M290 130H500V170H290z", { part: "nut", tone: "action" }),
        text(395, 150, "table", { part: "nut", tone: "action", small: true }),
        text(395, 288, "nut", { part: "nut", tone: "action" }),
        arrow(520, 150, 610, 150, { part: "nut", tone: "action" }),
        text(570, 112, "v", { part: "nut", tone: "action" }),
        line(534, 238, 534, 306, { part: "lead", dashed: true }),
        line(564, 238, 564, 306, { part: "lead", dashed: true }),
        arrow(500, 296, 532, 296, { part: "lead" }),
        arrow(598, 296, 566, 296, { part: "lead" }),
        text(550, 336, "lead p", { part: "lead" }),
      ],
    },
    rack: {
      label:
        "A rack and pinion. A small gear wheel with the radius r turns, its teeth grip into a straight bar with teeth, and the bar moves sideways.",
      draw: [
        wheel,
        dot(340, 140, { part: "pinion", tone: "action" }),
        line(340, 140, 418, 95, { part: "radius", dashed: true }),
        text(456, 80, "r", { part: "radius" }),
        turn(340, 140, 122, -60, 10, { part: "pinion", tone: "action" }),
        rack,
        // The bottom of a wheel that turns clockwise goes to the left.
        arrow(250, 330, 100, 330, { part: "rack" }),
        text(320, 330, "x = rθ", { part: "rack", at: "start" }),
        text(120, 120, "pinion", { part: "pinion", tone: "action" }),
        text(560, 206, "rack", { part: "rack" }),
      ],
    },
    compare: {
      head: ["", "Linear", "Rotary"],
      rows: [
        ["Moves", "in a straight line", "around an axis"],
        ["Gives", "a force $F$", "a torque $T$"],
        ["Travel", "one stroke", "without end"],
        ["Power", "$P = Fv$", "$P = T\\omega$"],
        ["Used in", "press, valve", "fan, pump"],
      ],
    },
    write: {
      steps: [
        "Actuator: turns energy into controlled motion",
        "Diagram: signal, power amplifier, energy, actuator, motion",
        "Linear: force along a line. Rotary: torque around an axis",
        "Lead screw: $v = pn$ and $F = 2\\pi\\eta T/p$",
        "Rack and pinion: $x = r\\theta$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "The muscle of a machine",
      lines: [
        {
          say: "A sensor feels and a controller thinks. But neither can lift a box. For that, a machine needs an actuator.",
          cue: "works:signal,actuator",
        },
        {
          say: "An actuator turns energy into motion. The energy can be electric, or it comes from oil or air under pressure.",
          text: "An **actuator** turns energy into motion. The energy can be electric, or it comes from oil or air under pressure.",
          cue: "works:energy,actuator,motion",
        },
        {
          say: "The signal of a controller is far too weak to do this. So it only opens the way for the energy, in an amplifier or a valve.",
          cue: "works:signal,amp,energy",
        },
        {
          say: "Then the actuator moves the load, and a part of the energy is lost as heat. This is the functional diagram.",
          cue: "works",
        },
      ],
      stop: {
        question: "What does the control signal do in this diagram?",
        choices: [
          "It gives the energy for the motion",
          "It measures the motion",
          "It cools the actuator",
          "It decides how much energy flows",
        ],
        answer: 3,
        because:
          "A microcontroller gives a few milliwatts. The energy for the motion comes from the supply, and the signal only controls it.",
      },
    },
    {
      id: "kinds",
      title: "Straight or round",
      lines: [
        {
          say: "Some actuators move in a straight line, up to the end of their stroke. They are linear.",
          text: "Some actuators move in a straight line, up to the end of their stroke. They are **linear**.",
          cue: "two:linear",
        },
        {
          say: "Others turn around an axis, as long as you like. They are rotary.",
          text: "Others turn around an axis, as long as you like. They are **rotary**.",
          cue: "two:rotary",
        },
        {
          say: "A linear one pushes with a force. A rotary one twists with a torque. That changes the formula of the power.",
          cue: "compare",
        },
        {
          say: "Both kinds exist for every sort of energy.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "convert",
      title: "From round to straight",
      lines: [
        {
          say: "Motors are cheap and turn easily. So machines often take a motor, and change its turning into a straight motion.",
          cue: "screw:motor,rod",
        },
        {
          say: "In a lead screw, the motor turns a threaded rod. The nut can't turn with it, so it must travel along.",
          text: "In a **lead screw**, the motor turns a threaded rod. The nut can't turn with it, so it must travel along.",
          cue: "screw:rod,nut",
        },
        {
          say: "One turn moves it by one lead. So the speed is the lead times the turns per second.",
          cue: "screw:lead,nut",
          formula: "v = p\\,n = 5 \\times 10 = 50\\text{ mm/s}",
        },
        {
          say: "It moves slowly, but it pushes hard. One turn of the motor does its work on a very short way.",
          cue: "screw:motor,nut",
          formula: "2\\pi T = F\\,p",
        },
        {
          say: "Without friction, a weak motor of zero point two newton metres already lifts twenty five kilos.",
          text: "Without friction, a weak motor of 0.2 N m already lifts 25 kg.",
          cue: "screw:motor,nut",
          formula:
            "F = \\dfrac{2\\pi T}{p} = \\dfrac{2\\pi \\times 0.2}{0.005} = 251\\text{ N}",
        },
        {
          say: "A rack and pinion is faster. The wheel pushes a toothed bar, and the way is the radius times the angle.",
          text: "A **rack and pinion** is faster. The wheel pushes a toothed bar, and the way is the radius times the angle.",
          cue: "rack",
          formula: "x = r\\theta",
        },
      ],
      stop: {
        question:
          "A screw with half the lead is put in, and the motor stays the same. What happens?",
        say: "A screw with half the lead is put in, and the motor stays the same. What happens?",
        choices: [
          "Double the speed, half the force",
          "Half the speed, double the force",
          "Half the speed, half the force",
          "Nothing changes",
        ],
        answer: 1,
        because:
          "$v = pn$ gets half as big, and $F = 2\\pi T/p$ doubles. Their product, the power, stays the same.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it in one sentence: a device that turns energy into controlled motion.",
          cue: "write:1",
        },
        {
          say: "Then draw the functional diagram. Two arrows go in, the signal and the energy, and motion comes out.",
          cue: "write:2",
        },
        {
          say: "Tell linear from rotary by what they give, and add two examples of each.",
          cue: "write:3",
        },
        {
          say: "If a number is asked, change turns per minute to turns per second first.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const lead = rand.of([2, 4, 5, 8]);
    const rpm = rand.of([300, 450, 600, 900]);
    const torque = rand.of([0.3, 0.5, 0.8]);
    const eta = rand.of([0.9, 0.5]);
    const force = (2 * Math.PI * eta * torque) / (lead / 1000);
    const radius = rand.of([10, 15, 25]);
    const turns = rand.of([2, 3, 4]);
    const [load, speed] = rand.of([
      [400, 0.3],
      [600, 0.2],
      [250, 0.4],
    ]);
    return [
      number(
        `A lead screw has a lead of ${lead} mm. Its motor turns at ${rpm} rev/min. How fast does the nut move?`,
        (lead * rpm) / 60,
        "mm/s",
        `$n = ${rpm}/60 = ${tidy(rpm / 60)}$ turns per second, so $v = ${lead} \\times ${tidy(rpm / 60)} = ${tidy((lead * rpm) / 60)}$ mm/s.`,
      ),
      number(
        `A motor gives ${torque} N m to a screw with a lead of ${lead} mm and an efficiency of ${eta * 100}%. With which force does the nut push?`,
        force,
        "N",
        `$F = \\dfrac{2\\pi\\eta T}{p} = \\dfrac{2\\pi \\times ${eta} \\times ${torque}}{${lead / 1000}} = ${tidy(force, 0)}$ N. The lead has to be in metres.`,
      ),
      number(
        `The pinion of a sliding gate has a radius of ${radius} mm. How far does the rack move in ${turns} turns?`,
        2 * Math.PI * radius * turns,
        "mm",
        `$\\theta = ${turns} \\times 2\\pi$, so $x = r\\theta = ${radius} \\times ${tidy(turns * 2 * Math.PI)} = ${tidy(2 * Math.PI * radius * turns, 0)}$ mm.`,
      ),
      number(
        `A linear actuator pushes with ${load} N, and moves at ${speed} m/s. How much mechanical power does it give?`,
        load * speed,
        "W",
        `$P = Fv = ${load} \\times ${speed} = ${tidy(load * speed)}$ W.`,
      ),
      sort(
        rand,
        "Linear or rotary actuator?",
        {
          Linear: ["Solenoid of a door lock", "Oil cylinder of a digger"],
          Rotary: [
            "Induction motor of a pump",
            "Stepper motor",
            "Air motor of a drill",
          ],
        },
        "Look at the part that comes out. A rod that slides is linear, a shaft that turns is rotary.",
      ),
      order(
        rand,
        "Put the way from the controller to the load in order.",
        [
          "The controller gives a weak signal",
          "The amplifier lets energy from the supply through",
          "The actuator turns this energy into motion",
          "The load moves",
        ],
        "The signal comes first, and only then does the energy flow.",
      ),
      choice(
        rand,
        "Which one needs the longest straight way at a high speed, and is best done with a rack and pinion?",
        [
          "A sliding gate of four metres",
          "The needle of a valve that moves 2 mm",
          "A vice that has to press very hard",
          "A lift table that must hold its load without power",
        ],
        "One turn of a pinion moves the rack by its whole circumference. A screw is slow, but it presses hard, and many screws hold their load by friction.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [lead, rpm, torque] = rand.of([
        [4, 600, 0.4],
        [5, 480, 0.6],
        [10, 300, 0.5],
      ]);
      const v = (lead * rpm) / 60;
      const f = (2 * Math.PI * torque) / (lead / 1000);
      return {
        ask: `(a) Define an actuator, and draw its functional diagram. (b) Give two linear and two rotary actuators. (c) A motor turns a lead screw with a lead of ${lead} mm at ${rpm} rev/min with a torque of ${torque} N m. Neglect friction, and find the speed and the force of the nut.`,
        guide: [
          [
            1,
            "An actuator turns electrical, hydraulic or pneumatic energy into a controlled linear or rotary motion.",
          ],
          [
            2,
            "The diagram: signal and energy go into the power amplifier, then comes the actuator, and motion goes to the load. Heat leaves as a loss.",
          ],
          [
            1,
            "Linear: solenoid, cylinder. Rotary: DC motor, stepper motor. Others are right too.",
          ],
          [1, `$v = pn = ${lead} \\times ${rpm}/60 = ${tidy(v)}$ mm/s.`],
          [
            1,
            `$F = 2\\pi T/p = 2\\pi \\times ${torque}/${lead / 1000} = ${tidy(f, 0)}$ N.`,
          ],
        ],
        figure: {
          label: "The functional diagram of an actuator.",
          draw: works,
        },
      };
    },
  ],
  past: { test: [], final: ["9052de98-338e-4159-8a2c-b0a88d2409f7"] },
};
export default lesson;
