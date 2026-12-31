import { stepAnswer } from "@/data/lessons/mte-2210/parts";
import { bridge, changes } from "@/data/lessons/mte-1101/parts-mte-a";
import {
  damperDown,
  drainedTank,
  echoTank,
  floor,
  gearPair,
  lvdtAt,
  outflow,
  springDown,
} from "@/data/lessons/mte-1101/parts-mte1101-b";
import { arrow, box, dot, graph, line, path, placeIn, text } from "../draw";
import type { Play } from "../types";

/**
 * A bridge on 5 V: 120 above the sensor on the left, 120 above R4 on the
 * right. The sensor has 125 ohms at rest. The amplifier stops at 10 V.
 */
const measure = (change: number, r4: number, gain: number) => {
  const sensor = 125 + change;
  const out = 5 * (sensor / (120 + sensor) - r4 / (120 + r4));
  return { out, end: Math.max(-10, Math.min(10, out * gain)) };
};

/** An LVDT gives 20 mV for each volt of its supply and each millimetre. */
const lvdtOut = (core: number, supply: number) => 20 * core * supply;

/** An echo from water, `level` above the bottom, with the sensor at 2.5 m. */
const echo = (level: number, warm: number) => {
  const speed = 331 + 0.6 * warm;
  const time = (2 * (2.5 - level)) / speed;
  return { time: time * 1000, seen: 2.5 - (340 * time) / 2 };
};

/** Gain of a system with one time constant, in ms, at a frequency in Hz. */
const passes = (frequency: number, tau: number) =>
  1 / Math.hypot(1, (2 * Math.PI * frequency * tau) / 1000);

/** A machine of 20 kg that is pushed by 100 N. */
const machine = (k: number, c: number) => {
  const zeta = c / (2 * Math.sqrt(k * 20));
  return {
    zeta,
    w: Math.sqrt(k / 20),
    end: (100 / k) * 1000,
    over:
      zeta < 1
        ? 100 * Math.exp((-zeta * Math.PI) / Math.sqrt(1 - zeta * zeta))
        : 0,
  };
};

/** A tank of 2 m2 and 3 m. The valve lets out `open` l/s for each metre. */
const tank = (inflow: number, open: number) => ({
  end: inflow / open,
  tau: 2000 / open,
});

/** How far the tangent at `point` is from the true outflow at `level`. */
const miss = (point: number, level: number) =>
  outflow(point) + (10 / Math.sqrt(point)) * (level - point) - outflow(level);

/** A motor of 2 N m and 0.01 kg m2 that turns a load over gears. */
const geared = (teeth: number, load: number) => {
  const n = teeth / 10;
  return { torque: 2 * n, speedUp: (2 * n) / (load + n * n * 0.01) };
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "op-amp-wheatstone": {
    knobs: [
      {
        id: "r4",
        name: "Resistor R₄",
        unit: "Ω",
        from: 110,
        to: 140,
        step: 1,
        start: 116,
      },
      {
        id: "change",
        name: "Change of the sensor",
        unit: "Ω",
        from: 0,
        to: 2,
        step: 0.1,
        start: 0,
      },
      {
        id: "gain",
        name: "Gain of the amplifier",
        from: 10,
        to: 500,
        step: 10,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "The sensor is at rest, with a change of 0. Balance the bridge, so that the output is zero.",
        hint: "Above are 120 Ω on both sides. So below, both sides have to be equal too. At rest the sensor has 125 Ω.",
        done: ({ r4, change }) => change === 0 && r4 === 125,
      },
      {
        ask: "Keep the bridge balanced for the sensor at rest. Now a change of 1 Ω shall give about 2 V.",
        hint: "Leave $R_4$ at 125 Ω and set the change to 1 Ω. One ohm gives about 10 mV, so how much gain do you need?",
        done: ({ r4, change, gain }) =>
          r4 === 125 &&
          change === 1 &&
          Math.abs(measure(change, r4, gain).end - 2) <= 0.12,
      },
      {
        ask: "Show why balancing matters: drive the amplifier to its limit of 10 V, although the sensor is at rest.",
        hint: "Take a wrong $R_4$, and turn up the gain. The amplifier makes the mistake bigger too.",
        done: ({ r4, change, gain }) =>
          change === 0 && Math.abs(measure(change, r4, gain).end) >= 10,
      },
    ],
    show: ({ r4, change, gain }) => {
      const { out, end } = measure(change, r4, gain);
      const lean = (end / 10) * 1.1;
      return {
        label: `A Wheatstone bridge on 5 volts. The sensor has ${(125 + change).toFixed(1)} ohms and R 4 has ${r4}. The needle of the meter shows ${end.toFixed(2)} volts behind the amplifier.`,
        draw: [
          bridge(
            ["120 Ω", `${(125 + change).toFixed(1)} Ω`, "120 Ω", `${r4} Ω`],
            { meter: "", supply: "5 V" },
          ),
          changes(240, 295),
          arrow(
            370 - 12 * Math.sin(lean),
            226,
            370 + 34 * Math.sin(lean),
            214 - 34 * Math.cos(lean),
            { tone: "action" },
          ),
        ],
        read: [
          ["Bridge", `${(out * 1000).toFixed(1)} mV`],
          [
            "Behind the amplifier",
            `${end.toFixed(2)} V${Math.abs(end) >= 10 ? ", its limit" : ""}`,
          ],
        ],
      };
    },
  },
  "sensors-transducers": {
    knobs: [
      {
        id: "core",
        name: "Core towards S₁",
        unit: "mm",
        from: -5,
        to: 5,
        step: 0.1,
        start: 2,
      },
      {
        id: "supply",
        name: "Supply of the primary",
        unit: "V",
        from: 1,
        to: 10,
        step: 0.5,
        start: 5,
      },
    ],
    goals: [
      {
        ask: "Bring the core to its null position.",
        hint: "There, both secondaries get the same flux, and the output is zero.",
        done: ({ core }) => Math.abs(core) < 0.05,
      },
      {
        ask: "Make an output of 300 mV whose phase is opposite to $V_1$.",
        hint: "$V_2$ has to be the bigger one, so the core goes to the side of $S_2$. That is a negative number here.",
        done: ({ core, supply }) => Math.abs(lvdtOut(core, supply) + 300) <= 6,
      },
      {
        ask: "The object moves only 1 mm towards $S_1$. Get at least 180 mV for it.",
        hint: "The output grows with the displacement and also with the voltage of the primary.",
        done: ({ core, supply }) =>
          Math.abs(core - 1) < 0.05 && lvdtOut(core, supply) >= 180,
      },
    ],
    show: ({ core, supply }) => {
      const out = lvdtOut(core, supply);
      const side = Math.abs(core) < 0.05 ? 0 : Math.sign(core);
      return {
        label: `An LVDT cut open. Its core is ${Math.abs(core).toFixed(1)} millimetres ${side ? `towards S ${side > 0 ? 1 : 2}` : "from the null, in the middle"}, and the output is ${out.toFixed(0)} millivolts.`,
        draw: lvdtAt(
          core * 8,
          supply * (4 + 0.65 * core),
          supply * (4 - 0.65 * core),
        ),
        read: [
          ["Output", `${Math.abs(out).toFixed(0)} mV`],
          [
            "Phase",
            side
              ? side > 0
                ? "like V₁"
                : "opposite to V₁"
              : "none, at the null",
          ],
        ],
      };
    },
  },
  "proximity-sensors": {
    knobs: [
      {
        id: "level",
        name: "Water level",
        unit: "m",
        from: 0,
        to: 2.2,
        step: 0.05,
        start: 1.5,
      },
      {
        id: "warm",
        name: "Air temperature",
        unit: "°C",
        from: 0,
        to: 50,
        step: 1,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "The sensor hangs at 2.5 m. The air has 20 °C. At which level does the echo come after about 10 ms?",
        hint: "In 5 ms the sound goes about 1.7 m, and then the same way back.",
        done: ({ level, warm }) =>
          warm === 20 && Math.abs(echo(level, warm).time - 10) <= 0.25,
      },
      {
        ask: "The controller always calculates with 340 m/s. Make it believe in a level that is at least 10 cm too high.",
        hint: "Sound is faster in hot air, so the echo comes too early. The mistake is biggest over a long distance.",
        done: ({ level, warm }) => echo(level, warm).seen - level >= 0.1,
      },
      {
        ask: "At which air temperature is the controller right for every level? Set it, with the water at most at 1.5 m.",
        hint: "The speed of sound is about $331 + 0.6\\,T$ m/s. When is that 340?",
        done: ({ level, warm }) => warm === 15 && level <= 1.5,
      },
    ],
    show: ({ level, warm }) => {
      const { time, seen } = echo(level, warm);
      return {
        label: `An ultrasonic sensor 2.5 metres above the bottom of a tank. The water stands at ${level.toFixed(2)} metres, and the echo comes after ${time.toFixed(1)} milliseconds.`,
        draw: echoTank(400 - level * 128),
        read: [
          ["Echo after", `${time.toFixed(1)} ms`],
          ["Speed of sound", `${(331 + 0.6 * warm).toFixed(0)} m/s`],
          ["Controller reads", `${seen.toFixed(2)} m`],
        ],
      };
    },
  },
  "signals-systems": {
    knobs: [
      {
        id: "frequency",
        name: "Frequency of the input",
        unit: "Hz",
        from: 0.5,
        to: 10,
        step: 0.1,
        start: 2,
      },
      {
        id: "tau",
        name: "Time constant of the system",
        unit: "ms",
        from: 5,
        to: 200,
        step: 5,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "A machine shakes with 5 Hz. Choose a system that lets at most a quarter of it through.",
        hint: "A slow system can't follow a fast input. So give it a long time constant.",
        done: ({ frequency, tau }) =>
          Math.abs(frequency - 5) < 0.05 && passes(frequency, tau) <= 0.25,
      },
      {
        ask: "Now a sensor has to follow a signal of 8 Hz. At least 95 % of its size must arrive.",
        hint: "This needs a fast system, so a very short time constant.",
        done: ({ frequency, tau }) =>
          Math.abs(frequency - 8) < 0.05 && passes(frequency, tau) >= 0.95,
      },
      {
        ask: "Set 50 ms. At which frequency does the output fall to about 0.7 of the input?",
        hint: "This happens where $2\\pi f\\tau = 1$.",
        done: ({ frequency, tau }) =>
          tau === 50 && Math.abs(passes(frequency, tau) - 0.707) <= 0.012,
      },
    ],
    show: ({ frequency, tau }) => {
      const gain = passes(frequency, tau);
      const w = 2 * Math.PI * frequency;
      const late = Math.atan((w * tau) / 1000);
      return {
        label: `A sine of ${frequency.toFixed(1)} hertz and the output of the system, which has ${gain.toFixed(2)} of its size.`,
        draw: [
          graph({
            at: [40, 70, 600, 280],
            x: [0, 1.1],
            y: [-1.2, 1.2],
            curves: [
              { f: (t) => Math.sin(w * t), to: 1, tone: "soft" },
              {
                f: (t) => gain * Math.sin(w * t - late),
                to: 1,
                tone: "action",
              },
            ],
          }),
          text(150, 24, "input"),
          line(190, 24, 240, 24, { tone: "soft" }),
          text(400, 24, "output", { tone: "action" }),
          line(454, 24, 504, 24, { tone: "action" }),
          text(620, 242, "1 s"),
        ],
        read: [
          ["Gain", gain.toFixed(2)],
          ["Phase", `${((-late * 180) / Math.PI).toFixed(0)}°`],
        ],
      };
    },
  },
  "mechanical-electrical-models": {
    knobs: [
      {
        id: "k",
        name: "Spring k",
        unit: "N/m",
        from: 2000,
        to: 20000,
        step: 500,
        start: 3000,
      },
      {
        id: "c",
        name: "Damper c",
        unit: "N s/m",
        from: 0,
        to: 1500,
        step: 10,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "A force of 100 N acts on a machine of 20 kg. It shall settle 20 mm higher, quickly and without a swing. Bring ζ near 1.",
        hint: "The end depends only on the spring: $x = F/k$. Then choose $c = 2\\sqrt{km}$.",
        done: ({ k, c }) => {
          const all = machine(k, c);
          return (
            Math.abs(all.end - 20) < 0.5 && all.zeta >= 0.95 && all.zeta <= 1.1
          );
        },
      },
      {
        ask: "Keep the 20 mm, but now let it shoot over by 40 % to 50 %.",
        hint: "Leave the spring, and take away damping, until ζ is about 0.25.",
        done: ({ k, c }) => {
          const all = machine(k, c);
          return (
            Math.abs(all.end - 20) < 0.5 && all.over >= 40 && all.over <= 50
          );
        },
      },
      {
        ask: "Take a spring that gives at most 10 mm, with a damping ratio of 0.6 to 0.8.",
        hint: "A stiffer spring needs a stronger damper for the same ζ.",
        done: ({ k, c }) => {
          const all = machine(k, c);
          return all.end <= 10 && all.zeta >= 0.6 && all.zeta <= 0.8;
        },
      },
    ],
    show: ({ k, c }) => {
      const { zeta, w, end, over } = machine(k, c);
      const top = 190 - end * 2;
      const answer = stepAnswer(w, zeta);
      return {
        label: `A machine on a spring of ${k} newtons per metre and a damper of ${c}. Beside it its displacement against time, which ends at ${end.toFixed(0)} millimetres.`,
        draw: [
          floor(20, 240, 380),
          springDown(80, top + 70, 310 - top),
          damperDown(180, top + 70, 310 - top),
          box(40, top, 180, 70, "20 kg"),
          arrow(130, top, 130, top - 50, { tone: "action" }),
          text(148, top - 40, "F", { tone: "action", at: "start" }),
          graph({
            at: [310, 60, 330, 300],
            x: [0, 1.5],
            y: [0, 2.05],
            xName: "1.5 s",
            yName: "x",
            curves: [
              { f: () => 1, dashed: true },
              { f: answer, tone: "action" },
            ],
          }),
        ],
        read: [
          [
            "Comes to rest at",
            c ? `${end.toFixed(1)} mm` : "never, without a damper",
          ],
          ["Damping ratio ζ", zeta.toFixed(2)],
          ["Shoots over by", `${over.toFixed(0)} %`],
        ],
      };
    },
  },
  "fluid-thermal-models": {
    knobs: [
      {
        id: "inflow",
        name: "Inflow",
        unit: "l/s",
        from: 1,
        to: 20,
        step: 0.5,
        start: 5,
      },
      {
        id: "open",
        name: "Valve lets out",
        unit: "l/s per m",
        from: 1,
        to: 10,
        step: 0.5,
        start: 5,
      },
    ],
    goals: [
      {
        ask: "The tank has an area of 2 m². Let the level come to rest at 2 m.",
        hint: "At rest, the outflow equals the inflow. At 2 m, the valve lets out twice its number.",
        done: ({ inflow, open }) =>
          Math.abs(tank(inflow, open).end - 2) <= 0.03,
      },
      {
        ask: "Again 2 m, but now fast: a time constant of at most 250 s.",
        hint: "The time constant depends only on the area and the valve. Open the valve more, and give more water for the same level.",
        done: ({ inflow, open }) =>
          Math.abs(tank(inflow, open).end - 2) <= 0.03 &&
          tank(inflow, open).tau <= 250,
      },
      {
        ask: "The tank is 3 m high. Let it run over with an inflow of at most 4 l/s.",
        hint: "A small inflow is enough when the valve resists strongly.",
        done: ({ inflow, open }) => inflow <= 4 && tank(inflow, open).end > 3,
      },
    ],
    show: ({ inflow, open }) => {
      const { end, tau } = tank(inflow, open);
      const over = end > 3;
      return {
        label: `A tank with an inflow of ${inflow} litres per second. ${over ? "It runs over." : `Its level comes to rest at ${end.toFixed(2)} metres.`}`,
        draw: [
          drainedTank(360 - Math.min(end, 3) * 80),
          over ? path("M420 112H440V300", { moves: true }) : [],
        ],
        read: [
          [
            "Comes to rest at",
            over ? "never, it runs over" : `${end.toFixed(2)} m`,
          ],
          ["Time constant", `${tau.toFixed(0)} s`],
        ],
      };
    },
  },
  linearization: {
    knobs: [
      {
        id: "point",
        name: "Working point",
        unit: "m",
        from: 0.5,
        to: 9.5,
        step: 0.1,
        start: 6,
      },
      {
        id: "level",
        name: "Real level",
        unit: "m",
        from: 0.5,
        to: 9.5,
        step: 0.1,
        start: 7.5,
      },
    ],
    goals: [
      {
        ask: "Find the working point where one more metre of level gives 5 l/s more.",
        hint: "The slope of $20\\sqrt{h}$ is $10/\\sqrt{h}$. The curve is steeper on the left.",
        done: ({ point }) => Math.abs(point - 4) < 0.05,
      },
      {
        ask: "Keep the working point at 4 m. Find a level where the tangent is wrong by at least 5 l/s.",
        hint: "Go far away. It works on both sides, and near zero the curve bends most.",
        done: ({ point, level }) =>
          Math.abs(point - 4) < 0.05 && miss(point, level) >= 4.99,
      },
      {
        ask: "The real level is 8 m. Choose a working point at least 1 m away from it, with an error of at most 0.2 l/s.",
        hint: "Where the curve is flat and nearly straight, the tangent fits over a longer way.",
        done: ({ point, level }) =>
          Math.abs(level - 8) < 0.05 &&
          Math.abs(point - level) >= 0.99 &&
          miss(point, level) <= 0.2,
      },
    ],
    show: ({ point, level }) => {
      const slope = 10 / Math.sqrt(point);
      const tangent = (h: number) => outflow(point) + slope * (h - point);
      const all = {
        at: [80, 50, 530, 300] as [number, number, number, number],
        x: [0, 10] as [number, number],
        y: [0, 80] as [number, number],
      };
      const place = placeIn(all);
      const [x0, y0] = place(point, outflow(point));
      const [x1, y1] = place(level, outflow(level));
      const [, y2] = place(level, tangent(level));
      return {
        label: `Outflow against level with a tangent at ${point.toFixed(1)} metres. At ${level.toFixed(1)} metres it is ${miss(point, level).toFixed(1)} litres per second too high.`,
        draw: [
          graph({
            ...all,
            xName: "level in m",
            yName: "flow in l/s",
            curves: [{ f: outflow }, { f: tangent, tone: "action" }],
          }),
          dot(x0, y0, { tone: "action" }),
          line(x1, y1, x1, 350, { dashed: true, tone: "soft" }),
          line(x1, y1, x1, y2, { tone: "action" }),
          dot(x1, y1),
        ],
        read: [
          ["Slope", `${slope.toFixed(2)} l/s per m`],
          ["True flow", `${outflow(level).toFixed(1)} l/s`],
          ["Tangent", `${tangent(level).toFixed(1)} l/s`],
        ],
      };
    },
  },
  "rotational-translational": {
    knobs: [
      {
        id: "teeth",
        name: "Teeth of the load gear",
        from: 10,
        to: 50,
        step: 1,
        start: 20,
      },
      {
        id: "load",
        name: "Inertia of the load",
        unit: "kg m²",
        from: 0.01,
        to: 0.2,
        step: 0.01,
        start: 0.05,
      },
    ],
    goals: [
      {
        ask: "The motor gives 2 N m, and its gear has 10 teeth. Get at least 8 N m at the load.",
        hint: "Torque grows with the number of teeth: $T_2 = T_1 N_2/N_1$.",
        done: ({ teeth, load }) => geared(teeth, load).torque >= 8,
      },
      {
        ask: "Now set a load of 0.09 kg m². With which gear does it speed up fastest?",
        hint: "Too few teeth: little torque. Too many: the motor has to speed up itself. The best place is between, near 33 rad/s².",
        done: ({ teeth, load }) =>
          Math.abs(load - 0.09) < 0.005 && geared(teeth, load).speedUp >= 33.2,
      },
      {
        ask: "A load of 0.04 kg m² has to speed up with at least 49 rad/s².",
        hint: "The best ratio is reached when $(N_2/N_1)^2$ is the load inertia over that of the motor, 0.01 kg m².",
        done: ({ teeth, load }) =>
          Math.abs(load - 0.04) < 0.005 && geared(teeth, load).speedUp >= 49,
      },
    ],
    show: ({ teeth, load }) => {
      const { torque, speedUp } = geared(teeth, load);
      return {
        label: `A motor gear with 10 teeth drives a gear with ${teeth} teeth. The load gets ${torque.toFixed(1)} newton metres.`,
        draw: [
          gearPair(10, teeth, 3.7),
          text(360 - teeth * 3.7, 266, "motor", { at: "end" }),
          teeth > 24
            ? text(377, 240, "load", { tone: "action" })
            : text(357, 226 + teeth * 3.7, "load", {
                at: "start",
                tone: "action",
              }),
        ],
        read: [
          ["Torque at the load", `${torque.toFixed(1)} N m`],
          ["Speed of the load", `1/${teeth / 10} of the motor`],
          ["Load speeds up with", `${speedUp.toFixed(1)} rad/s²`],
        ],
      };
    },
  },
};
