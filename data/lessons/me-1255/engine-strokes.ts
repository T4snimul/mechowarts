import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  DIESEL,
  engine,
  going,
  PETROL,
  timing,
  type Timing,
} from "./parts-me1255-b";

const label = (x: number, y: number, words: string, part: string) =>
  text(x, y, words, { part, at: "start" });

/** One cylinder with the names of its parts. */
const parts: Draw = [
  engine(210, 60, 55, { crank: 56 }),
  // Rings around the piston.
  circle(210, 310, 92, [], { part: "flywheel" }),
  line(262, 40, 330, 40, { part: "inlet exhaust", tone: "soft" }),
  label(340, 40, "valves", "inlet exhaust"),
  line(262, 130, 330, 130, { part: "piston", tone: "soft" }),
  label(340, 130, "piston with rings", "piston"),
  line(250, 210, 330, 200, { part: "rod", tone: "soft" }),
  label(340, 200, "connecting rod", "rod"),
  line(216, 304, 330, 270, { part: "crank", tone: "soft" }),
  label(340, 270, "crankshaft", "crank"),
  line(290, 356, 330, 344, { part: "flywheel", tone: "soft" }),
  label(340, 340, "flywheel", "flywheel"),
];

const strokes: Draw = [
  engine(85, 50, 70, { inlet: true, part: "s1" }),
  going(155, 120, true, "s1"),
  text(85, 356, "suction", { part: "s1" }),
  engine(255, 50, 290, { part: "s2" }),
  going(325, 120, false, "s2"),
  text(255, 392, "compression", { part: "s2" }),
  engine(425, 50, 70, { fire: true, part: "s3" }),
  going(495, 120, true, "s3"),
  text(425, 356, "power", { part: "s3" }),
  engine(595, 50, 290, { exhaust: true, part: "s4" }),
  going(665, 120, false, "s4"),
  text(595, 392, "exhaust", { part: "s4" }),
];

/**
 * A two stroke cylinder. The piston itself opens and closes the ports: exhaust
 * on the left, the passage from the crankcase on the right, inlet low left.
 */
const twoStroke = (x: number, up: boolean, part: string): Draw => {
  const top = up ? 66 : 146;
  const look = { part };
  const teal = { part, tone: "action" as const };
  const pin = up ? [x, 262] : [x, 342];
  return [
    // Left wall with the exhaust port and the inlet port, right wall with one.
    path(
      `M${x - 50} 104V40H${x + 50}V112M${x - 50} 138V186M${x - 50} 216V242M${x + 50} 144V242`,
      look,
    ),
    // The passage from the crankcase to the cylinder.
    path(`M${x + 50} 112H${x + 84}V262M${x + 50} 144H${x + 58}V242`, look),
    path(`M${x - 50} 242A62 62 0 1 0 ${x + 58} 242`, look),
    path(`M${x + 84} 262A84 84 0 0 1 ${x + 66} 300`, look),
    // Piston with a long skirt.
    path(`M${x - 47} ${top}h94v84h-94z`, look),
    line(x, top + 50, pin[0], pin[1], look),
    dot(x, 302, look),
    dot(x, top + 50, look),
    line(x, 302, pin[0], pin[1], look),
    up
      ? [
          path(`M${x - 16} 52l-8 6M${x + 16} 52l8 6M${x} 46v10`, teal),
          arrow(x - 104, 201, x - 56, 201, teal),
        ]
      : [
          arrow(x - 30, 121, x - 100, 121, teal),
          path(`M${x + 71} 250V128H${x + 40}`, teal),
          arrow(x + 40, 128, x + 14, 108, teal),
        ],
  ];
};
const two: Draw = [
  twoStroke(170, true, "up"),
  text(120, 386, "piston up", { part: "up" }),
  text(74, 236, "in", { part: "up", tone: "action" }),
  twoStroke(500, false, "down"),
  text(450, 386, "piston down", { part: "down" }),
  text(372, 88, "burnt gas", { part: "down", tone: "action" }),
  text(604, 80, "fresh", { part: "down", tone: "action" }),
];

/** Every valve moves exactly at a dead centre. */
const theory: Draw = [
  timing({ ivo: 0, ivc: 0, evo: 0, evc: 0 }, { events: false }),
  text(320, 74, "spark", { part: "spark", at: "end" }),
  text(362, 74, "IVO, EVC", { part: "top", at: "start" }),
  text(318, 356, "IVC", { part: "bottom", at: "end" }),
  text(362, 356, "EVO", { part: "bottom", at: "start" }),
];

const open = ({ ivo, ivc, evo, evc }: Timing) => [
  ivo + 180 + ivc,
  evo + 180 + evc,
];

const lesson: Lesson = {
  id: "engine-strokes",
  course: "ME 1255",
  title: "Four strokes, two strokes and valve timing",
  topics: ["IC Engines"],
  asked:
    "Valve timing in two finals for 2 and 3 marks, and in two class tests for 6 and 10. The four strokes for 4 marks in one final, and the jobs of the parts in two.",
  recap: "write",
  stages: {
    parts: {
      label:
        "A cylinder cut open: two valves and a spark plug in the head, the piston with its rings, the connecting rod, the crankshaft, and the flywheel as a big wheel on it.",
      draw: parts,
    },
    jobs: {
      head: ["Part", "Its job"],
      rows: [
        ["Piston", "takes the push of the gas"],
        ["Upper rings", "keep the gas in"],
        ["Oil ring", "scrapes oil off the wall"],
        ["Connecting rod", "joins piston and crank"],
        ["Crankshaft", "turns up and down into round"],
        ["Flywheel", "keeps the speed steady"],
      ],
    },
    strokes: {
      label:
        "The four strokes side by side. Suction: piston down, inlet valve open. Compression: piston up, both valves closed. Power: piston down after the spark, both closed. Exhaust: piston up, exhaust valve open.",
      draw: strokes,
    },
    theory: {
      label:
        "The theoretical valve timing diagram of a petrol engine. All four arcs begin and end exactly at top or bottom dead centre, where the valves open and close.",
      draw: theory,
    },
    petrol: {
      label:
        "Actual valve timing diagram of a four stroke petrol engine. The inlet valve opens 15 degrees before top and closes 35 degrees after bottom. The spark comes 25 degrees before top. The exhaust valve opens 40 degrees before bottom and closes 12 degrees after top.",
      draw: timing(PETROL),
    },
    diesel: {
      label:
        "Actual valve timing diagram of a four stroke diesel engine. The inlet valve opens 20 degrees before top and closes 30 after bottom. Fuel is sprayed from 12 degrees before top to 18 after it. The exhaust valve opens 45 degrees before bottom and closes 10 after top.",
      draw: timing(DIESEL),
    },
    two: {
      label:
        "A two stroke engine. Left: the piston is at the top, squeezes the charge and draws fresh charge into the crankcase. Right: the piston is at the bottom, burnt gas leaves through the left port, and fresh charge comes from the crankcase through the right port.",
      draw: two,
    },
    compare: {
      head: ["", "Four stroke", "Two stroke"],
      rows: [
        ["Turns for one power stroke", "two", "one"],
        ["Gas change", "valves", "ports, often"],
        ["Power for its size", "less", "more"],
        ["Fuel and smoke", "less", "more"],
        ["Used in", "cars, buses", "small tools, big ships"],
      ],
    },
    write: {
      steps: [
        "Four strokes, two turns, one power stroke: suction, compression, power, exhaust",
        "For each stroke: piston up or down, and which valve is open",
        "Timing: a circle with TDC on top, and IVO, IVC, EVO, EVC with degrees",
        "Petrol: add the spark. Diesel: add fuel on and off, FVO and FVC",
        "Overlap: both valves open near TDC, IVO + EVC degrees",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "From a push to a turn",
      lines: [
        {
          say: "In an I C engine, an internal combustion engine, the fuel burns inside the cylinder. A steam engine burns it outside, under a boiler.",
          cue: "parts",
        },
        {
          say: "The hot gas pushes the piston. The connecting rod and the crankshaft make a turning motion of it.",
          cue: "parts:piston,rod,crank",
        },
        {
          say: "The gas pushes only now and then. The heavy flywheel stores energy, and carries the engine through the rest.",
          cue: "parts:flywheel",
        },
        {
          say: "Learn one job for each part.",
          cue: "jobs",
        },
      ],
    },
    {
      id: "strokes",
      title: "Four strokes",
      lines: [
        {
          say: "Suction. The piston goes down with the inlet valve open. A petrol engine draws in air and petrol, a diesel engine only air.",
          cue: "strokes:s1",
        },
        {
          say: "Compression. Both valves are closed, and the piston squeezes the charge.",
          cue: "strokes:s2",
        },
        {
          say: "Power. A spark lights the petrol, or diesel oil is sprayed into the hot air. The gas pushes the piston down.",
          cue: "strokes:s3",
        },
        {
          say: "Exhaust. The exhaust valve opens, and the piston pushes the burnt gas out.",
          cue: "strokes:s4",
        },
        {
          say: "That was two turns of the crank for one power stroke.",
          cue: "strokes",
          formula: "\\text{power strokes per minute} = \\dfrac{N}{2}",
        },
      ],
      stop: {
        question:
          "A four stroke engine runs at 3000 rpm. How often does one cylinder fire in a minute?",
        say: "A four stroke engine runs at three thousand turns per minute. How often does one cylinder fire in a minute?",
        choices: ["750", "1500", "3000", "6000"],
        answer: 1,
        because:
          "It fires once in two turns: $3000/2 = 1500$. A two stroke engine would fire 3000 times.",
      },
    },
    {
      id: "timing",
      title: "When the valves move",
      lines: [
        {
          say: "Draw the crank as a circle, with top dead centre above. In theory, each valve opens and closes exactly at a dead centre.",
          cue: "theory",
          formula: "",
        },
        {
          say: "Real gas is slow to start and slow to stop. So the inlet valve opens a little before the top, and closes well after the bottom.",
          cue: "petrol:suction,ivo,ivc",
        },
        {
          say: "The spark comes before the top, because burning takes time.",
          cue: "petrol:compression,spark",
        },
        {
          say: "The exhaust valve opens before the bottom, so that the pressure can drop. It closes just after the top.",
          cue: "petrol:power,exhaust,evo,evc",
        },
        {
          say: "So near the top both valves are open for a moment. This is valve overlap. Fresh charge helps to push the last burnt gas out.",
          cue: "petrol:ivo,evc",
          formula: "\\text{overlap} = 15° + 12° = 27°",
        },
        {
          say: "For a diesel engine the drawing is the same, but the spark is replaced by the fuel valve, which opens and closes near the top.",
          cue: "diesel:fuel",
          formula: "",
        },
      ],
      stop: {
        question:
          "Why does the inlet valve stay open after bottom dead centre?",
        choices: [
          "To cool the piston with fresh charge",
          "To let burnt gas flow back into the inlet",
          "The moving charge still flows in, although the piston has turned",
          "To lower the compression ratio at high speed",
        ],
        answer: 2,
        because:
          "The gas in the pipe is fast and heavy. It keeps coming for a moment, so more charge gets into the cylinder.",
      },
    },
    {
      id: "two",
      title: "Two strokes",
      lines: [
        {
          say: "A two stroke engine does all of it in one turn. The piston opens and closes holes in the wall, called ports.",
          cue: "two",
        },
        {
          say: "On its way up, the piston squeezes the charge above it, and draws fresh charge into the crankcase below.",
          cue: "two:up",
        },
        {
          say: "On its way down it gives power. Then it opens the ports: burnt gas leaves, and fresh charge sweeps in. This is scavenging.",
          cue: "two:down",
        },
        {
          say: "It fires twice as often, but some fresh charge is lost with the burnt gas.",
          cue: "compare",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the four strokes, with the piston and the valves for each.",
          cue: "write:2",
        },
        {
          say: "For the timing diagram, draw a circle and mark the four valve events with their degrees.",
          cue: "write:3",
        },
        {
          say: "Add the spark or the fuel, and mark the overlap.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [ivo, ivc, evo, evc] = rand.of([
      [10, 30, 35, 10],
      [12, 40, 45, 14],
      [18, 38, 48, 13],
      [20, 32, 42, 15],
    ]);
    const [inlet, exhaust] = open({ ivo, ivc, evo, evc });
    const rpm = rand.of([1200, 1800, 2400, 3600]);
    const cylinders = rand.of([2, 3, 4, 6]);
    const speed = rand.of([2000, 2500, 4000]);
    return [
      number(
        `In a four stroke engine the inlet valve opens ${ivo}° before top dead centre and closes ${ivc}° after bottom dead centre. For how many degrees of the crank is it open?`,
        inlet,
        "°",
        `From the top to the bottom are 180°. So $${ivo} + 180 + ${ivc} = ${inlet}$°.`,
        0.5,
      ),
      number(
        `The inlet valve of an engine opens ${ivo}° before top dead centre. The exhaust valve opens ${evo}° before bottom dead centre and closes ${evc}° after top dead centre. How many degrees of valve overlap are there?`,
        ivo + evc,
        "°",
        `Both are open from ${ivo}° before the top to ${evc}° after it: $${ivo} + ${evc} = ${ivo + evc}$°. The exhaust valve itself is open for ${exhaust}°.`,
        0.5,
      ),
      number(
        `A four stroke engine with ${cylinders} cylinders runs at ${rpm} rpm. How many power strokes does the whole engine make in a minute?`,
        (cylinders * rpm) / 2,
        "",
        `Each cylinder fires once in two turns: ${rpm}/2 = ${rpm / 2}. Times ${cylinders}: ${(cylinders * rpm) / 2}.`,
      ),
      number(
        `The spark comes 25° before top dead centre in an engine that runs at ${speed} rpm. How many milliseconds before the top is that?`,
        (25 / (6 * speed)) * 1000,
        "ms",
        `One turn takes $60/${speed}$ s, so 25° take $\\dfrac{25}{360} \\times \\dfrac{60}{${speed}} = ${Number(((25 / (6 * speed)) * 1000).toFixed(2))}$ ms.`,
        3,
      ),
      order(
        rand,
        "One cycle of an actual four stroke petrol engine, starting after the exhaust valve has closed. Put the events in order.",
        [
          "The inlet valve closes",
          "The spark jumps",
          "The exhaust valve opens",
          "The inlet valve opens again",
          "The exhaust valve closes",
        ],
        "The inlet valve opens before the exhaust valve closes. Between those two is the overlap.",
      ),
      sort(
        rand,
        "Which way does the piston move?",
        {
          Down: ["Suction stroke", "Power stroke"],
          Up: ["Compression stroke", "Exhaust stroke"],
        },
        "Down, up, down, up. In the two strokes in the middle both valves are closed.",
      ),
      choice(
        rand,
        "What is the job of the flywheel?",
        [
          "It stores energy from the power stroke for the other strokes",
          "It turns the motion of the piston into a turning motion",
          "It gives extra power when the engine climbs a hill for long",
          "It opens and closes the valves at the right time",
        ],
        "It makes no power itself. Turning motion comes from the crankshaft, and the camshaft moves the valves.",
      ),
      choice(
        rand,
        "Where does the oil control ring sit, and what does it do?",
        [
          "Low on the piston. It scrapes oil off the wall, back into the crankcase",
          "At the top of the piston. It keeps the hot gas in the cylinder",
          "Around the crankshaft. It stops oil from leaking out of the engine",
          "In the head. It leads oil to the valves",
        ],
        "The upper rings seal the gas. The oil ring keeps oil out of the space where the fuel burns.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a valve timing diagram? Draw the actual one of a four stroke petrol engine with typical angles, and explain why the valves do not move exactly at the dead centres. What is valve overlap?",
      guide: [
        [
          1,
          "It shows at which crank angle the valves open and close and the spark comes",
        ],
        [
          2,
          "Circle with TDC on top: IVO 10 to 20° before TDC, IVC 30 to 40° after BDC, spark 20 to 30° before TDC, EVO 30 to 50° before BDC, EVC 10 to 15° after TDC",
        ],
        [
          1,
          "Inlet: the gas needs time to start, and still flows in after BDC. Exhaust: the pressure drops before the piston has to push",
        ],
        [
          1,
          "Overlap: near TDC both valves are open, for about 20 to 35°. It clears the burnt gas",
        ],
      ],
      figure: {
        label:
          "Actual valve timing diagram of a four stroke petrol engine with IVO, IVC, spark, EVO and EVC.",
        draw: timing(PETROL),
      },
    }),
    () => ({
      ask: "Define an IC engine. Explain with a sketch how a four stroke diesel engine works.",
      guide: [
        [
          1,
          "An engine whose fuel burns inside the cylinder, such as a petrol or diesel engine",
        ],
        [
          1,
          "Suction: piston down, inlet valve open, only air. Compression: piston up, both valves closed, the air gets very hot",
        ],
        [
          1,
          "Power: fuel is sprayed in near TDC and lights by itself, the gas pushes the piston down. Exhaust: piston up, exhaust valve open",
        ],
        [
          1,
          "Sketch of the four strokes. Two turns of the crank for one power stroke",
        ],
      ],
      figure: {
        label:
          "The four strokes: suction, compression, power and exhaust, with the piston and the valves. A diesel engine has a fuel injector where the spark plug is drawn.",
        draw: strokes,
      },
    }),
  ],
  past: {
    test: [
      "0dafa9b3-cad0-4931-a1f3-b2bdda0af676",
      "bb787bf5-514a-438b-9497-94927030e842",
    ],
    final: [
      "a69ae42f-04eb-4690-bb6a-0fd2727c459c",
      "667d3788-9b1d-4efa-850a-f3c4d3447699",
      "d4027aa1-ab0d-4b92-850e-42512a264373",
      "c5d894c8-dfb2-4220-b5fb-64cd1bd6dd4b",
      "444fd556-46d0-401d-bca4-4636c9ada24e",
    ],
  },
};
export default lesson;
