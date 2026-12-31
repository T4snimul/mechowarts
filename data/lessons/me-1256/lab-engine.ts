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
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { engine, label, tidy, turning } from "./parts-eee-me-lab";

/** One ideal cycle in a small graph. Volumes and pressures are only a shape. */
const cycle = (left: number, kind: "otto" | "diesel"): Draw => {
  const otto = kind === "otto";
  const [v2, v3, p3] = otto ? [1 / 3.5, 1 / 3.5, 13] : [0.2, 0.4, 0];
  const p2 = v2 ** -1.4;
  const top = otto ? p3 : p2;
  const all: Graph = {
    at: [left, 70, 230, 240],
    x: [0, 1.1],
    y: [0, 14],
    xName: "V",
    yName: "p",
  };
  const at = placeIn(all);
  const p4 = top * v3 ** 1.4;
  return [
    graph({
      ...all,
      curves: [
        { f: (v) => v ** -1.4, from: v2, to: 1, part: `${kind} squeeze` },
        {
          f: (v) => top * (v3 / v) ** 1.4,
          from: v3,
          to: 1,
          part: `${kind} work`,
          tone: "action",
        },
      ],
    }),
    line(...at(v2, p2), ...at(v3, top), {
      part: `${kind} burn`,
      tone: "action",
    }),
    line(...at(1, p4), ...at(1, 1), { part: `${kind} blow` }),
    [at(v2, p2), at(v3, top), at(1, p4), at(1, 1)].map(([x, y]) =>
      dot(x, y, { part: kind }),
    ),
    text(left + 115, 376, otto ? "petrol" : "diesel", { part: kind }),
  ];
};

const lesson: Lesson = {
  id: "lab-engine",
  course: "ME 1256",
  title: "The four stroke petrol and diesel engine",
  topics: ["Study of a four stroke petrol and diesel engine"],
  asked:
    "Every series studies it, sometimes only the diesel engine. The lab quiz of the 22 series asked for two differences between petrol and diesel, their p-V diagrams, and what a carburettor is.",
  recap: "board",
  stages: {
    parts: {
      label:
        "A cut through one cylinder. On top the two valves with the spark plug between them. In the cylinder the piston with three rings. A connecting rod joins it to the crankshaft at the bottom.",
      draw: [
        engine(200, 72, 60, { size: 1.32 }),
        label("valves", 380, 30, 252, 36, "inlet outlet"),
        label("piston", 380, 135, 262, 150, "piston"),
        label("rings", 380, 85, 262, 128, "rings"),
        label("connecting rod", 380, 215, 230, 240, "rod"),
        label("crankshaft", 380, 320, 276, 332, "crank"),
      ],
    },
    strokes: {
      label:
        "The same engine at four moments. Intake: left valve open, piston goes down. Compression: both closed, piston goes up. Power: both closed, piston goes down. Exhaust: right valve open, piston goes up.",
      draw: [
        (
          [
            ["intake", 60, true],
            ["compress", 290, false],
            ["power", 440, true],
            ["exhaust", 650, false],
          ] as [string, number, boolean][]
        ).map(([name, angle, down], i) => {
          const x = 88 + i * 168;
          return [
            engine(x, 78, angle, { size: 1, part: name }),
            down
              ? arrow(x + 68, 110, x + 68, 170, { part: name, tone: "action" })
              : arrow(x + 68, 170, x + 68, 110, { part: name, tone: "action" }),
            text(x, 388, name, { part: name }),
          ];
        }),
        arrow(20, 40, 50, 66, { part: "intake", tone: "action" }),
        arrow(628, 66, 660, 40, { part: "exhaust", tone: "action" }),
      ],
    },
    pv: {
      label:
        "Two ideal p-V diagrams. Petrol: the heat comes in at constant volume, straight up. Diesel: the heat comes in at constant pressure, to the right. Both have two curves for squeezing and expanding, and let the heat out at constant volume.",
      draw: [cycle(60, "otto"), cycle(400, "diesel")],
    },
    compare: {
      head: ["", "Petrol", "Diesel"],
      rows: [
        ["Sucks in", "air with fuel", "only air"],
        ["Lit by", "a spark", "hot air"],
        ["Ratio", "8 to 12", "14 to 22"],
        ["Heat at", "constant $V$", "constant $p$"],
        ["Fuel is", "mixed before", "injected"],
      ],
    },
    stand: {
      label:
        "The test stand. A fuel tank with a gauge feeds the diesel engine. Air comes in through a filter, and the exhaust leaves through a pipe. A shaft joins the engine to an electric motor, which starts it and then brakes it.",
      draw: [
        path("M60 40h110v80h-110z", { part: "tank" }),
        line(60, 74, 170, 74, { part: "tank" }),
        text(190, 60, "fuel", { part: "tank", at: "start" }),
        path("M115 120V210", { part: "tank" }),
        box(50, 210, 200, 130, "engine", { part: "engine" }),
        path("M50 250H20M20 230V270", { part: "air" }),
        text(46, 180, "air", { part: "air", at: "middle" }),
        path("M210 210V166H330", { part: "exhaust" }),
        text(350, 166, "exhaust", { part: "exhaust", at: "start" }),
        line(250, 275, 430, 275, { part: "shaft" }),
        line(250, 285, 430, 285, { part: "shaft" }),
        turning(340, 280, 34, { part: "shaft", tone: "action" }),
        circle(500, 280, 70, ["motor,", "brake"], { part: "brake" }),
        text(340, 336, "speed", { part: "shaft" }),
        text(500, 384, "torque", { part: "brake", tone: "action" }),
      ],
    },
    table: {
      head: ["We read", "Value"],
      rows: [
        ["Speed $N$", "2400 rpm"],
        ["Torque $T$", "9.5 Nm"],
        ["Time for 20 ml of diesel", "78 s"],
        ["Brake power", "2.39 kW"],
        ["Power in the fuel", "9.15 kW"],
        ["Efficiency", "26%"],
      ],
    },
    board: {
      points: [
        "Intake, compression, power, exhaust",
        "Two turns of the crank, one power stroke",
        "Petrol: spark, $V$ constant. Diesel: hot air, $p$ constant",
        "$P_b = \\dfrac{2\\pi NT}{60}$",
        "$\\eta = \\dfrac{P_b}{\\dot m_f \\times CV}$",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "What is inside",
      lines: [
        {
          say: "Burning gas pushes the piston down. The connecting rod passes this push on to the crankshaft, which turns.",
          cue: "parts:piston,rod,crank",
        },
        {
          say: "The rings close the gap between piston and wall. The upper two keep the gas in, and the lowest one scrapes the oil off.",
          cue: "parts:rings",
        },
        {
          say: "The valves open and close the way for the gas. A camshaft moves them, and it turns half as fast as the crank.",
          cue: "parts:inlet,outlet",
        },
      ],
    },
    {
      id: "strokes",
      title: "Four strokes",
      lines: [
        {
          say: "Intake. The left valve is open, the piston goes down, and fresh gas is sucked in.",
          cue: "strokes:intake",
        },
        {
          say: "Compression. Both valves are closed, and the piston squeezes the gas. It gets very hot.",
          cue: "strokes:compress",
        },
        {
          say: "Power. The fuel burns, the pressure jumps, and pushes the piston down. Only this stroke gives work.",
          cue: "strokes:power",
        },
        {
          say: "Exhaust. The right valve opens, and the piston pushes the burnt gas out. Then it starts again.",
          cue: "strokes:exhaust",
        },
        {
          say: "That makes two full turns for one power stroke. A heavy flywheel carries the engine through the other three.",
          cue: "strokes:power",
          formula: "\\text{power strokes per minute} = \\dfrac{N}{2}",
        },
      ],
      stop: {
        question:
          "Both valves are closed, and the piston moves down. Which stroke is it?",
        choices: ["Intake", "Compression", "Power", "Exhaust"],
        answer: 2,
        because:
          "In the intake the piston moves down too, but there the inlet valve is open. In the compression both are closed, and the piston goes up.",
      },
    },
    {
      id: "difference",
      title: "Petrol or diesel",
      lines: [
        {
          say: "A usual petrol engine sucks in air that is already mixed with fuel, and a spark lights it.",
          cue: "compare:2",
        },
        {
          say: "A diesel engine sucks in only air. It squeezes it so much that the injected fuel burns by itself, without a spark.",
          cue: "compare:3",
        },
        {
          say: "In the ideal petrol cycle the fuel burns at once, while the volume stays the same. The line goes straight up.",
          cue: "pv:otto",
        },
        {
          say: "In the ideal diesel cycle it burns while the piston already moves down. The pressure stays the same, and the line goes to the right.",
          cue: "pv:diesel",
        },
      ],
      stop: {
        question:
          "Why doesn't a diesel engine compress a mixture of air and fuel?",
        choices: [
          "The mixture would burn too early, during the compression",
          "Diesel does not mix with air",
          "The spark plug would get wet",
          "Compressed fuel loses its energy",
        ],
        answer: 0,
        because:
          "Its compression makes the air hotter than the fuel can stand. So the fuel comes in only when it shall burn. The same early burning in a petrol engine is called knocking.",
      },
    },
    {
      id: "stand",
      title: "On the test stand",
      lines: [
        {
          say: "On our stand, an electric motor starts the diesel engine. After that, the same motor works as a brake.",
          cue: "stand:engine,shaft,brake",
        },
        {
          say: "Read the speed, the torque at the brake, and the time that the engine needs for a certain volume of fuel.",
          cue: "table:3",
        },
        {
          say: "Torque times the speed in radians per second is the brake power. That is what the engine really gives.",
          cue: "stand:shaft,brake",
          formula:
            "\\dfrac{2\\pi \\times 2400 \\times 9.5}{60} = 2.39\\text{ kW}",
        },
        {
          say: "Twenty millilitres weigh sixteen point eight grams. Divided by the time, and times the heat of one gram, we have the power in the fuel.",
          cue: "stand:tank",
          formula: "\\dfrac{16.8}{78} \\times 42.5 = 9.15\\text{ kW}",
        },
        {
          say: "Only about a quarter becomes work. The rest leaves as heat, with the exhaust and the cooling.",
          cue: "table:6",
          formula: "\\eta = \\dfrac{2.39}{9.15} = 26\\%",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name the four strokes, with both valves and the direction of the piston.",
          cue: "board:2",
        },
        {
          say: "Give the differences between petrol and diesel, and draw both p V diagrams.",
          cue: "board:3",
        },
        {
          say: "And say what you have to measure for the efficiency: speed, torque and fuel.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const speed = rand.of([1200, 1500, 1800, 2400, 3000]);
    const torque = rand.of([6, 8, 10, 12]);
    const watts = (2 * Math.PI * speed * torque) / 60;
    const cylinders = rand.of([1, 2, 4]);
    const [swept, clear] = rand.of([
      [220, 13],
      [300, 40],
      [450, 25],
      [360, 45],
    ] as const);
    const [brake, fuel] = rand.of([
      [2.1, 0.2],
      [3, 0.26],
      [1.6, 0.17],
      [4.2, 0.35],
    ] as const);
    return [
      number(
        `An engine gives ${torque} Nm at ${speed} rpm. How big is its brake power?`,
        watts / 1000,
        "kW",
        `$2\\pi \\times ${speed} \\times ${torque}/60 = ${tidy(watts, 0)}$ W, which is ${tidy(watts / 1000)} kW.`,
      ),
      number(
        `A four stroke engine with ${cylinders} ${cylinders === 1 ? "cylinder" : "cylinders"} runs at ${speed} rpm. How many power strokes does the whole engine have in one minute?`,
        (speed / 2) * cylinders,
        "",
        `Each cylinder has one in two turns: $${speed}/2 = ${speed / 2}$. ${cylinders === 1 ? "There is only one." : `Times ${cylinders} cylinders, that is ${(speed / 2) * cylinders}.`}`,
      ),
      number(
        `The piston sweeps ${swept} cm³, and ${clear} cm³ remain above it at the top. How big is the compression ratio?`,
        (swept + clear) / clear,
        "",
        `$(${swept} + ${clear})/${clear} = ${tidy((swept + clear) / clear, 1)}$. ${(swept + clear) / clear > 13 ? "That is a diesel engine." : "That fits a petrol engine."}`,
      ),
      number(
        `An engine gives ${brake} kW and burns ${fuel} g of diesel each second. One gram gives 42.5 kJ. How big is its efficiency?`,
        (100 * brake) / (fuel * 42.5),
        "%",
        `The fuel brings $${fuel} \\times 42.5 = ${tidy(fuel * 42.5)}$ kW. $${brake}/${tidy(fuel * 42.5)} = ${tidy((100 * brake) / (fuel * 42.5), 1)}$%.`,
      ),
      number(
        `An engine gives ${brake} kW and burns ${fuel} g of diesel each second. How much fuel does it need for one kWh?`,
        (fuel * 3600) / brake,
        "g/kWh",
        `$${fuel} \\times 3600 = ${tidy(fuel * 3600, 0)}$ g in an hour, divided by ${brake} kW: ${tidy((fuel * 3600) / brake, 0)} g/kWh. This is called the brake specific fuel consumption.`,
      ),
      sort(
        rand,
        "Petrol engine or diesel engine?",
        {
          Petrol: [
            "It has a spark plug",
            "Its ideal cycle takes in heat at constant volume",
          ],
          Diesel: [
            "It sucks in only air",
            "It has the higher compression ratio",
          ],
        },
        "Because the diesel engine lights its fuel with hot air, it has to squeeze the air much more.",
      ),
      order(
        rand,
        "Follow one cycle from its beginning.",
        [
          "The inlet valve opens and the piston goes down",
          "Both valves are closed and the piston goes up",
          "The fuel burns and pushes the piston down",
          "The exhaust valve opens and the piston goes up",
        ],
        "Intake, compression, power, exhaust. One cycle takes two turns of the crank.",
      ),
      choice(
        rand,
        "An engine on the stand runs at a constant speed, and you raise the load of the brake. What do you have to do to keep the speed?",
        [
          "Give it more fuel",
          "Give it less fuel",
          "Open the exhaust valve longer",
          "Nothing, the power stays the same",
        ],
        "More torque at the same speed is more power, and this comes from the fuel.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is an internal combustion engine?",
      say: "An engine that burns the fuel inside its own cylinder, so that the hot gas itself pushes the piston.",
    },
    {
      ask: "Name the four strokes.",
      say: "Intake, compression, power and exhaust. Together they need two turns of the crankshaft.",
    },
    {
      ask: "What is a carburettor?",
      say: "A part of a petrol engine that mixes fuel and air in the right ratio before they go into the cylinder. Newer engines have injectors for that.",
    },
    {
      ask: "Give two main differences between petrol and diesel engines.",
      say: "A petrol engine takes in a mixture and lights it with a spark. A diesel engine takes in only air, and the fuel lights itself in the hot air. The diesel has the higher compression ratio.",
    },
    {
      ask: "Which cycles do they follow?",
      say: "The petrol engine follows the Otto cycle, with heat at constant volume. The diesel engine follows the Diesel cycle, with heat at constant pressure.",
    },
    {
      ask: "Why does the real p V diagram differ from the ideal one?",
      say: "Burning takes time, the valves don't open at once, and heat goes into the walls. So the corners are round, and the area is smaller.",
    },
    {
      ask: "What does the flywheel do?",
      say: "It stores energy in the power stroke, and gives it back in the other three. So the shaft turns evenly.",
    },
    {
      ask: "What do the piston rings do?",
      say: "The compression rings keep the gas above the piston, and lead its heat to the wall. The oil ring scrapes off the oil. Most pistons have three.",
    },
    {
      ask: "Why is a diesel engine more efficient?",
      say: "Because of its higher compression ratio. At the same ratio, the Otto cycle would be better.",
    },
    {
      ask: "What is brake power?",
      say: "The power at the shaft, measured with a brake. It is smaller than the power of the gas on the piston, because friction takes a part.",
    },
    {
      ask: "Which values do you need for the efficiency?",
      say: "Speed and torque for the power, and the mass of fuel per second with its calorific value for the input.",
    },
    {
      ask: "Why does a camshaft turn half as fast as the crankshaft?",
      say: "Each valve opens only once in a cycle, and a cycle takes two turns of the crank.",
    },
  ],
};
export default lesson;
