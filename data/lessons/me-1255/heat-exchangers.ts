import { arrow, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { head, tidy } from "./parts-me1255-c";

/** A pipe in a pipe. The hot fluid runs to the right in the inner one. */
const doublePipe = (y: number, counter: boolean, part: string): Draw => {
  const [enter, leave] = counter ? [510, 170] : [170, 510];
  const side = counter ? "left" : "right";
  return [
    path(`M40 ${y - 16}H640M40 ${y + 16}H640`, { part }),
    path(
      `M120 ${y - 44}H${Math.min(enter, leave) - 16}M${Math.min(enter, leave) + 16} ${y - 44}H560V${y - 16}M120 ${y - 16}V${y - 44}M120 ${y + 16}V${y + 44}H${Math.max(enter, leave) - 16}M${Math.max(enter, leave) + 16} ${y + 44}H560V${y + 16}`,
      { part },
    ),
    text(60, y - 36, "hot", { part, tone: "action" }),
    arrow(20, y, 100, y, { part, tone: "action" }),
    arrow(580, y, 664, y, { part, tone: "action" }),
    head(340, y, "right", { part, tone: "action" }),
    head(260, y - 30, side, { part }),
    head(420, y - 30, side, { part }),
    head(260, y + 30, side, { part }),
    head(420, y + 30, side, { part }),
    counter
      ? [
          arrow(170, y - 48, 170, y - 86, { part }),
          arrow(510, y + 86, 510, y + 48, { part }),
        ]
      : [
          arrow(170, y - 86, 170, y - 48, { part }),
          arrow(510, y + 48, 510, y + 86, { part }),
        ],
  ];
};

const cross: Draw = [
  [270, 330, 390].map((x) =>
    path(`M${x - 14} 60V340M${x + 14} 60V340`, { part: "tubes" }),
  ),
  [270, 330, 390].map((x) => [
    head(x, 110, "down", { part: "tubes", tone: "action" }),
    head(x, 290, "down", { part: "tubes", tone: "action" }),
  ]),
  Array.from({ length: 9 }, (_, i) =>
    path(
      [236, 284, 344, 404]
        .map((x, k) => `M${x} ${80 + i * 30}H${[256, 316, 376, 424][k]}`)
        .join(""),
      { part: "fins", tone: "soft" },
    ),
  ),
  [130, 200, 270].map((y) => [
    arrow(140, y, 220, y, { part: "air" }),
    arrow(442, y, 520, y, { part: "air" }),
  ]),
  text(540, 200, "air", { part: "air", at: "start" }),
  text(330, 28, "hot water", { part: "tubes", tone: "action" }),
  text(330, 376, "fins", { part: "fins" }),
];

/** The outside of a shell and tube exchanger, with a header at the left. */
const shell = (y1: number, y2: number, inlet: string, outlet: string) =>
  path(
    `M130 ${y1}${inlet}H600Q650 ${y1} 650 ${y1 + 50}V${y2 - 50}Q650 ${y2} 600 ${y2}${outlet}H130V${y1}`,
    { part: "shell" },
  );
const shellTube: Draw = [
  shell(90, 310, "H180M220 90", "H590M550 310"),
  path("M130 90H60V310H130M60 200H130", { part: "header" }),
  path("M130 130H560Q600 130 600 170V230Q600 270 560 270H130", {
    part: "tubes",
    tone: "action",
  }),
  path("M130 160H550Q570 160 570 180V220Q570 240 550 240H130", {
    part: "tubes",
    tone: "action",
  }),
  head(400, 130, "right", { part: "tubes", tone: "action" }),
  head(300, 270, "left", { part: "tubes", tone: "action" }),
  arrow(4, 145, 54, 145, { part: "tubes", tone: "action" }),
  arrow(54, 255, 4, 255, { part: "tubes", tone: "action" }),
  path("M240 90V250M330 150V310M420 90V250M510 150V310", {
    part: "baffles",
  }),
  arrow(200, 36, 200, 84, { part: "shell" }),
  arrow(570, 316, 570, 366, { part: "shell" }),
  text(224, 52, "shell side", { part: "shell", at: "start" }),
  text(240, 344, "baffles", { part: "baffles" }),
  text(8, 52, "tube side", { part: "tubes", tone: "action", at: "start" }),
];

/**
 * Two passes in the shell. The tube runs `passes` times through it, half of
 * them below the long baffle and half above.
 */
const passes = (count: number): Draw => {
  const half = count / 2;
  const row = (i: number) =>
    i < half
      ? 330 - ((i + 0.5) * 120) / half
      : 190 - ((i - half + 0.5) * 120) / half;
  let d = `M30 ${row(0)}`;
  for (let i = 0; i < count; i++) {
    const y = row(i);
    const right = i % 2 === 0;
    // Between the halves it turns in the header, outside of the shell.
    const left = i === count - 1 ? 30 : i === half - 1 ? 90 : 150;
    d += `H${right ? 560 : left}`;
    if (i < count - 1) {
      const next = row(i + 1);
      d += `A${(y - next) / 2} ${(y - next) / 2} 0 0 ${right ? 0 : 1} ${right ? 560 : left} ${next}`;
    }
  }
  return [
    path(
      "M100 60H140M180 60H600Q650 60 650 110V290Q650 340 600 340H180M140 340H100V60",
      { part: "shell" },
    ),
    path("M100 200H596", { part: "long" }),
    path(d, { part: "tubes", tone: "action" }),
    head(330, row(0), "right", { part: "tubes", tone: "action" }),
    head(330, row(count - 1), "left", { part: "tubes", tone: "action" }),
    arrow(160, 4, 160, 54, { part: "shell" }),
    arrow(160, 346, 160, 400, { part: "shell" }),
    text(186, 28, "shell in", { part: "shell", at: "start" }),
    text(186, 376, "shell out", { part: "shell", at: "start" }),
  ];
};

const plates: Draw = [
  [120, 200, 280, 360, 440, 520].map((x) =>
    path(`M${x} 60l12 30l-12 30l12 30l-12 30l12 30l-12 30l12 30l-12 30`, {
      part: "plate",
    }),
  ),
  [166, 326, 486].map((x) => [
    arrow(x, 330, x, 30, { part: "hot", tone: "action" }),
  ]),
  [246, 406].map((x) => [arrow(x, 30, x, 330, { part: "cold" })]),
  text(166, 366, "hot", { part: "hot", tone: "action" }),
  text(246, 366, "cold", { part: "cold" }),
];

const layouts: Draw = [
  // Square on the left, triangles on the right. Same pitch.
  [60, 150, 240].map((x) =>
    [70, 160, 250].map((y) => circle(x + 10, y, 30, [], { part: "square" })),
  ),
  text(160, 330, "square", { part: "square" }),
  [0, 1, 2].map((r) =>
    [0, 1, 2].map((c) =>
      circle(400 + c * 90 + (r % 2 ? 45 : 0), 70 + r * 78, 30, [], {
        part: "triangle",
        tone: "action",
      }),
    ),
  ),
  text(512, 330, "triangle", { part: "triangle", tone: "action" }),
  path("M70 70V18M160 70V18", { part: "pitch", tone: "soft" }),
  arrow(115, 26, 72, 26, { part: "pitch" }),
  arrow(115, 26, 158, 26, { part: "pitch" }),
  text(115, 0, "pitch", { part: "pitch" }),
];

const lesson: Lesson = {
  id: "heat-exchangers",
  course: "ME 1255",
  title: "Kinds of heat exchangers",
  topics: ["Heat exchangers"],
  asked:
    "In three finals, for 2 to 4 marks each, and in class tests for 4 to 8: define and classify them, compare two kinds, or draw a shell and tube exchanger with a given number of passes.",
  recap: "write",
  stages: {
    double: {
      label:
        "Two double pipe exchangers. In the upper one both fluids run to the right: parallel flow. In the lower one the outer fluid runs to the left: counter flow.",
      draw: [
        doublePipe(94, false, "parallel"),
        doublePipe(312, true, "counter"),
        text(340, 26, "parallel flow", { part: "parallel" }),
        text(340, 244, "counter flow", { part: "counter" }),
      ],
    },
    cross: {
      label:
        "Hot water runs down in three flat tubes with fins between them. Air blows through from left to right, across the tubes.",
      draw: cross,
    },
    shell: {
      label:
        "A shell and tube exchanger. The tubes run to the right, turn, and come back to the header at the left. The other fluid enters the shell on top and has to go around four baffles to the outlet below.",
      draw: shellTube,
    },
    four: {
      label:
        "Two shell passes and four tube passes. A long baffle divides the shell. Its fluid runs to the right above it and back below it. The tube runs twice through the lower half and then twice through the upper half.",
      draw: [
        passes(4),
        text(390, 376, "2 shell, 4 tube", { part: "tubes", at: "start" }),
      ],
    },
    eight: {
      label:
        "Two shell passes and eight tube passes. The tube runs four times through the lower half and four times through the upper half.",
      draw: [
        passes(8),
        text(390, 376, "2 shell, 8 tube", { part: "tubes", at: "start" }),
      ],
    },
    plates: {
      label:
        "Corrugated plates side by side. In the gaps between them, hot fluid runs up and cold fluid runs down, one after the other.",
      draw: plates,
    },
    layouts: {
      label:
        "Tubes seen from the end. On the left they stand in squares, on the right in triangles, where more of them fit in the same space. The pitch is the distance between two centres.",
      draw: layouts,
    },
    words: {
      head: ["Part", "Meaning"],
      rows: [
        ["Pitch", "Between the centres of two tubes"],
        ["Clearance", "Gap between them: pitch less diameter"],
        ["Baffle", "Sends the fluid across, holds the tubes"],
        ["Tie rod", "Holds the baffles in place"],
        ["Header", "Spreads the fluid over the tubes"],
      ],
    },
    choose: {
      head: ["Kind", "Good for"],
      rows: [
        ["Double pipe", "Small flows, simple"],
        ["Shell and tube", "High pressure, big plants"],
        ["Plate", "Liquids, little space"],
        ["Cross flow, fins", "Gas or air on one side"],
      ],
    },
    write: {
      steps: [
        "It passes heat between two fluids, mostly without mixing",
        "By flow: parallel, counter, cross",
        "By build: double pipe, shell and tube, plate, finned",
        "Draw one with arrows for both fluids",
        "Passes: how often each fluid runs through",
      ],
    },
  },
  scenes: [
    {
      id: "double",
      title: "Two fluids, one wall",
      lines: [
        {
          say: "Hot oil should warm cold water, but they must not mix. So we let them flow on two sides of a thin metal wall. That is a heat exchanger.",
          cue: "double:counter",
        },
        {
          say: "Heat goes from the hot fluid to the wall by convection, through it by conduction, and into the cold fluid by convection.",
          cue: "double:counter",
        },
        {
          say: "The simplest one is a pipe in a pipe. In parallel flow, both fluids start at the same end and run side by side.",
          cue: "double:parallel",
        },
        {
          say: "In counter flow they run against each other. The coldest water meets the coolest oil, so there is a difference everywhere. It needs less area.",
          cue: "double:counter",
        },
      ],
      stop: {
        question:
          "Which exchanger can bring the cold fluid out hotter than the hot fluid leaves?",
        choices: [
          "Parallel flow",
          "Counter flow",
          "Both, if they are long enough",
          "None, because heat never goes from cold to hot",
        ],
        answer: 1,
        because:
          "In counter flow the cold fluid leaves where the hot one enters, so it can come close to that temperature. In parallel flow both end at the same place, and there the hot one is still hotter.",
      },
    },
    {
      id: "cross",
      title: "When one side is air",
      lines: [
        {
          say: "In a car radiator, the water runs down and the air blows across. This is cross flow.",
          cue: "cross:tubes,air",
        },
        {
          say: "Air takes up heat badly. So thin fins make the surface on its side many times bigger.",
          cue: "cross:fins,air",
        },
      ],
    },
    {
      id: "shell",
      title: "Shell and tube",
      lines: [
        {
          say: "Factories need a lot of area. So they put hundreds of tubes into one big shell. One fluid runs in the tubes, and the other one around them.",
          cue: "shell:shell,tubes,header",
        },
        {
          say: "Baffles force the outer fluid to go up and down across the tubes. That makes swirls and more heat. They also hold the tubes.",
          cue: "shell:baffles,shell",
        },
        {
          say: "A pass is one run through the whole length. Here the tube fluid goes there and back. So this is one shell pass and two tube passes.",
          cue: "shell:tubes",
        },
        {
          say: "For two shell passes, a long baffle divides the shell. Its fluid goes there above it, and comes back below it.",
          cue: "four:shell,long",
        },
        {
          say: "In each half the tubes run there and back. That makes four tube passes. For eight, they run four times in each half.",
          cue: "eight:tubes",
        },
      ],
      stop: {
        question:
          "All tubes of an exchanger have one U-turn, and the shell has no long baffle. What is it called?",
        say: "All tubes of an exchanger have one U turn, and the shell has no long baffle. What is it called?",
        choices: [
          "2 shell passes, 1 tube pass",
          "2 shell passes, 4 tube passes",
          "1 shell pass, 1 tube pass",
          "1 shell pass, 2 tube passes",
        ],
        answer: 3,
        because:
          "With one U-turn, the tube fluid runs through the length twice. The shell fluid runs through it once, although the small baffles make it zigzag.",
      },
    },
    {
      id: "layouts",
      title: "Tubes and plates",
      lines: [
        {
          say: "Tubes can stand in squares or in triangles. In triangles more tubes fit into the same shell, and the fluid swirls more. So it heats faster.",
          cue: "layouts:triangle,square",
        },
        {
          say: "But a brush does not get between them. If the outer fluid is dirty, squares are easier to clean.",
          cue: "layouts:square,pitch",
        },
        {
          say: "Learn these words as well. The pitch and the clearance are easy to mix up.",
          cue: "words",
        },
        {
          say: "A plate exchanger has many thin plates with waves. Hot and cold take turns in the gaps. It has much area in little space, and you can open it to clean it.",
          cue: "plates:plate,hot,cold",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define it, and sort the kinds: first by the flow, then by how they are built.",
          cue: "write:3",
        },
        {
          say: "Then draw one, with arrows for both fluids. For given passes, draw the long baffle first.",
          cue: "write:5",
        },
        {
          say: "And say what each kind is good for.",
          cue: "choose",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([50, 80, 120]);
    const d = rand.of([20, 25, 30]);
    const length = rand.of([2, 3, 4]);
    const area = (n * Math.PI * d * length) / 1000;
    const pitch = rand.of([38, 40, 45]);
    const flow = rand.of([1.5, 2, 3]);
    const rise = rand.of([20, 25, 30]);
    const oil = rand.of([3, 4, 5]);
    const heat = flow * 4.2 * rise;
    const start = 120;
    const need = rand.of([12, 18, 24]);
    return [
      number(
        `A shell and tube exchanger has ${n} tubes with an outer diameter of ${d} mm. Each is ${length} m long. How big is the area for the heat, in m²?`,
        area,
        "m²",
        `$A = N\\pi dL = ${n} \\times \\pi \\times ${d / 1000} \\times ${length} = ${tidy(area, 1)}$ m².`,
      ),
      number(
        `Tubes of ${d} mm outer diameter stand with a pitch of ${pitch} mm. How big is the clearance, in mm?`,
        pitch - d,
        "mm",
        `The pitch goes from centre to centre, and half a tube on each side belongs to it: $${pitch} - ${d} = ${pitch - d}$ mm.`,
      ),
      number(
        `${flow} kg/s of water (4.2 kJ/kg K) are heated by ${rise} K. The hot oil flows with ${oil} kg/s, has 2.1 kJ/kg K and enters with ${start} °C. No heat is lost. How hot does the oil leave, in °C?`,
        start - heat / (oil * 2.1),
        "°C",
        `The water takes $${flow} \\times 4.2 \\times ${rise} = ${tidy(heat)}$ kW. The oil falls by $\\dfrac{${tidy(heat)}}{${oil} \\times 2.1} = ${tidy(heat / (oil * 2.1), 1)}$ K, so it leaves with ${tidy(start - heat / (oil * 2.1), 1)} °C.`,
      ),
      number(
        `An exchanger needs ${need} m². Its tubes have a diameter of 25 mm and are 3 m long. How many tubes does it need? Round up.`,
        Math.ceil(need / (Math.PI * 0.025 * 3)),
        "",
        `One tube has $\\pi \\times 0.025 \\times 3 = 0.2356$ m². $${need}/0.2356 = ${tidy(need / (Math.PI * 0.075), 1)}$, so ${Math.ceil(need / (Math.PI * 0.025 * 3))} tubes.`,
        0.5,
      ),
      sort(
        rand,
        "Which kind of exchanger is it?",
        {
          "Double pipe": ["One pipe lies inside another"],
          "Shell and tube": [
            "Baffles send one fluid across a bundle",
            "It has headers and tie rods",
          ],
          Plate: [
            "Thin plates with waves are pressed together",
            "Hot and cold take turns in narrow gaps",
          ],
        },
        "Look at what divides the two fluids: a pipe, a bundle of tubes, or plates.",
      ),
      order(
        rand,
        "Heat goes from hot oil in a tube to the water around it. Put the ways in order.",
        [
          "Convection from the oil to the inner face",
          "Conduction through the wall",
          "Convection from the outer face to the water",
        ],
        "Each step is a resistance, and they lie in a row. The biggest one decides, and in thin metal tubes that is never the wall.",
      ),
      choice(
        rand,
        "What do the small baffles in a shell do?",
        [
          "They send the fluid across the tubes and hold the tubes",
          "They divide the shell into two passes",
          "They keep the two fluids from mixing",
          "They add area through which heat is conducted",
        ],
        "Across the tubes the flow swirls, and $h$ grows. The tube walls keep the fluids apart. Two shell passes need a long baffle.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define a heat exchanger and classify heat exchangers. Draw one with two shell passes and four tube passes, and show the ways of both fluids.",
      guide: [
        [
          1,
          "A device that passes heat from a hot to a cold fluid, mostly through a wall and without mixing",
        ],
        [
          1,
          "By flow: parallel, counter and cross. By build: double pipe, shell and tube, plate, and finned",
        ],
        [
          2,
          "The sketch: a long baffle in the shell, the shell fluid there and back, two tube passes in each half, headers, and arrows at all four ends",
        ],
      ],
      figure: {
        label: "Two shell passes and four tube passes.",
        draw: passes(4),
      },
    }),
    () => ({
      ask: "Compare parallel flow and counter flow in a double pipe exchanger. Why is a plate exchanger often the better choice for liquids?",
      guide: [
        [
          1,
          "Parallel: both enter at the same end. A big difference at the start, a small one at the end",
        ],
        [
          1,
          "Counter: they enter at opposite ends. The difference is more even, the mean difference is bigger, so less area. The cold fluid can leave hotter than the hot one leaves",
        ],
        [
          1,
          "Plate: much area in little space, and waves in the plates make swirls, so $U$ is high",
        ],
        [
          1,
          "It can be opened and cleaned, and plates can be added. But it does not stand very high pressure or temperature",
        ],
      ],
      figure: {
        label: "Parallel flow above, and counter flow below.",
        draw: [
          doublePipe(94, false, "parallel"),
          doublePipe(312, true, "counter"),
        ],
      },
    }),
  ],
  past: {
    test: [
      "f24e0635-5f75-4c36-aeaa-b105e5d663e8",
      "9f37141b-a12c-45ed-931b-0e107d78c9a8",
      "23036a05-f9d7-4670-8c73-19c6548a80e8",
    ],
    final: [
      "89da3bfc-38be-4ec6-b303-9360b0dbaa88",
      "977ce088-c668-4791-8978-e3f8cf575a19",
      "1fef3ce1-0850-43df-a996-ea4a4b8d6c57",
      "68a43beb-31de-48db-9019-a9aebab33979",
      "95620fd9-d08c-42ae-948b-7c3032df8e0c",
      "8494a743-53cf-469e-acc5-798d94008e4d",
    ],
  },
};
export default lesson;
