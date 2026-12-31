import {
  arrow,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-eee-me-lab";

/** Hot water runs in the tubes, cold water around them, the other way. */
const rig: Draw = [
  // The shell, and the two plates that hold the tubes.
  path("M130 130H186M214 130H466M494 130H550M130 290H550", { part: "shell" }),
  path("M130 130Q104 134 104 196M130 290Q104 286 104 224", { part: "shell" }),
  path("M550 130Q576 134 576 196M550 290Q576 286 576 224", { part: "shell" }),
  path("M186 130V84M214 130V84M466 130V84M494 130V84", { part: "shell" }),
  path("M150 130V290M530 130V290", { part: "shell plates" }),
  // Three of the tubes, each with two walls.
  path(
    [172, 210, 248].map((y) => `M150 ${y - 6}H530M150 ${y + 6}H530`).join(""),
    { part: "tubes" },
  ),
  path("M270 130V256M410 130V256M340 290V164", { part: "baffles" }),
  arrow(20, 210, 96, 210, { part: "hot" }),
  arrow(584, 210, 660, 210, { part: "hot" }),
  path("M100 210H580", { part: "hotflow", only: true, moves: true }),
  arrow(480, 54, 480, 122, { part: "cold", tone: "action" }),
  arrow(200, 122, 200, 54, { part: "cold", tone: "action" }),
  path(
    "M480 124V254Q480 272 462 272H393Q375 272 375 254V166Q375 148 357 148H323Q305 148 305 166V254Q305 272 287 272H218Q200 272 200 254V124",
    { part: "coldflow", tone: "action", only: true, moves: true },
  ),
  text(14, 180, "50.0", { part: "hot t1", at: "start" }),
  text(14, 244, "hot", { part: "hot t1", at: "start", small: true }),
  text(666, 180, "46.8", { part: "hot t2", at: "end" }),
  text(666, 244, "hot", { part: "hot t2", at: "end", small: true }),
  text(510, 64, "28.0", { part: "cold t3", at: "start" }),
  text(574, 64, "cold in", { part: "cold t3", at: "start", small: true }),
  text(170, 64, "32.6", { part: "cold t4", at: "end" }),
  text(100, 64, "cold out", { part: "cold t4", at: "end", small: true }),
  text(340, 326, "baffles", { part: "baffles" }),
  text(340, 98, "tubes", { part: "tubes" }),
];

/** The two temperatures along the exchanger, as they fall and rise. */
const profile = (
  hot: (x: number) => number,
  cold: (x: number) => number,
  toLeft: boolean,
  names: { left: string; right: string },
): Draw => {
  const all: Graph = {
    at: [70, 40, 500, 310],
    x: [0, 1],
    y: [22, 54],
    xName: "length",
    yName: "T (°C)",
    yMarks: [30, 40, 50],
    curves: [
      { f: hot, part: "hot" },
      { f: cold, part: "cold", tone: "action" },
    ],
  };
  const at = placeIn(all);
  const gap = (x: number, words: string, part: string): Draw => {
    const [px, y1] = at(x, hot(x));
    const [, y2] = at(x, cold(x));
    return [
      line(px, y1 + 6, px, y2 - 6, { part, dashed: true }),
      text(px + (x < 0.5 ? 12 : -12), (y1 + y2) / 2, words, {
        part,
        at: x < 0.5 ? "start" : "end",
      }),
    ];
  };
  const [x1, h1] = at(0.4, hot(0.4));
  const [, c1] = at(0.4, cold(0.4));
  const [x2] = at(0.6, 0);
  return [
    graph(all),
    text((x1 + x2) / 2, h1 - 34, "hot", { part: "hot" }),
    arrow(x1 + 90, h1 - 34, x1 + 140, h1 - 34, { part: "hot" }),
    text((x1 + x2) / 2, c1 + 38, "cold", { part: "cold", tone: "action" }),
    toLeft
      ? arrow(x1 + 8, c1 + 38, x1 - 42, c1 + 38, {
          part: "cold",
          tone: "action",
        })
      : arrow(x1 + 94, c1 + 38, x1 + 144, c1 + 38, {
          part: "cold",
          tone: "action",
        }),
    gap(0.03, names.left, "ends"),
    gap(0.97, names.right, "ends"),
  ];
};
const share = (x: number) => (17.4 * (18.8 / 17.4) ** x - 17.4) / 1.4;
const other = (x: number) => (1 - (14.4 / 22) ** x) / (1 - 14.4 / 22);

const lesson: Lesson = {
  id: "lab-heat-exchanger",
  course: "ME 1256",
  title: "Performance of a shell and tube heat exchanger",
  topics: ["Study of the performance of a shell and tube heat exchanger"],
  asked:
    "The 20, 22 and 23 series all did it. In the lab quiz of the 22 series students drew the temperatures along the exchanger they had used, and had to recognise one with several passes.",
  recap: "board",
  stages: {
    rig: {
      label:
        "A cut through the heat exchanger. Hot water enters the tubes on the left with 50.0 °C and leaves on the right with 46.8 °C. Cold water enters the shell on the right with 28.0 °C, winds around three baffles, and leaves on the left with 32.6 °C.",
      draw: rig,
    },
    counter: {
      label:
        "Temperature along the exchanger in counter flow. Hot falls from 50.0 to 46.8 from left to right. Cold runs from right to left and rises from 28.0 to 32.6. The gap is 17.4 on the left and 18.8 on the right.",
      draw: profile(
        (x) => 50 - 3.2 * share(x),
        (x) => 32.6 - 4.6 * share(x),
        true,
        { left: "17.4", right: "18.8" },
      ),
    },
    parallel: {
      label:
        "Temperature along the exchanger in parallel flow. Both enter on the left. Hot falls from 50.0 to 46.9, cold rises from 28.0 to 32.5. The gap shrinks from 22.0 to 14.4.",
      draw: profile(
        (x) => 50 - 3.1 * other(x),
        (x) => 28 + 4.5 * other(x),
        false,
        { left: "22.0", right: "14.4" },
      ),
    },
    readings: {
      head: ["Water", "Flow", "In (°C)", "Out (°C)"],
      rows: [
        ["Hot", "3 L/min", "50.0", "46.8"],
        ["Cold", "2 L/min", "28.0", "32.6"],
      ],
    },
    passes: {
      label:
        "An exchanger with one shell pass and two tube passes. The water of the tubes enters at the top of the left head, runs to the right, turns around, and comes back to the lower half of the head. A wall splits the head.",
      draw: [
        path("M150 110H226M254 110H590V300H534M506 300H150V110", {
          part: "shell",
        }),
        path("M150 110H90V300H150M90 205H150", { part: "head" }),
        path("M226 110V64M254 110V64M506 300V346M534 300V346", {
          part: "shell",
        }),
        path(
          "M150 134H490a71 71 0 0 1 0 142H150M150 176H490a29 29 0 0 1 0 58H150",
          { part: "tubes" },
        ),
        path("M340 110V252M430 300V158", { part: "shell" }),
        arrow(20, 155, 84, 155, { part: "tubes head" }),
        arrow(84, 255, 20, 255, { part: "tubes head" }),
        arrow(240, 34, 240, 102, { part: "shell", tone: "action" }),
        arrow(520, 308, 520, 376, { part: "shell", tone: "action" }),
        path("M96 155H490a50 50 0 0 1 0 100H96", {
          part: "tubes",
          only: true,
          moves: true,
          tone: "action",
        }),
        text(290, 44, "shell: once", { part: "shell", at: "start" }),
        text(150, 336, "tubes: twice", { part: "tubes", at: "start" }),
      ],
    },
    board: {
      points: [
        "Heat: $Q = \\dot{m} c_p \\Delta T$, each water with its own $\\Delta T$",
        "Energy balance: $Q_C / Q_H$, near 1",
        "$\\Delta T_m = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)}$",
        "$U = \\dfrac{Q}{A \\, \\Delta T_m}$",
        "Draw the temperatures of both flows",
      ],
    },
  },
  scenes: [
    {
      id: "rig",
      title: "Two waters that never meet",
      lines: [
        {
          say: "Here hot water warms cold water, and they never mix. Only the thin walls of some tubes are between them.",
          cue: "rig:tubes,shell",
        },
        {
          say: "Hot water runs through the tubes. It enters with fifty degrees, and leaves a little cooler.",
          cue: "rig:hot,hotflow,tubes",
        },
        {
          say: "Cold water runs through the shell, around the outside of the tubes, and gets warmer.",
          cue: "rig:cold,coldflow",
        },
        {
          say: "The baffles push it across the tubes again and again. They also hold the tubes in place.",
          cue: "rig:baffles,coldflow",
        },
      ],
    },
    {
      id: "ways",
      title: "Same way or against each other",
      lines: [
        {
          say: "In parallel flow both waters enter on the same side. The gap between them is wide at first, and then shrinks.",
          cue: "parallel:hot,cold,ends",
        },
        {
          say: "In counter flow they run against each other. The gap stays nearly the same all the way.",
          cue: "counter:hot,cold,ends",
        },
        {
          say: "To change from one to the other, we only swap the two cold hoses. In a short exchanger like ours, the results hardly differ.",
          cue: "rig:cold",
        },
      ],
      stop: {
        question:
          "A very long exchanger works in parallel flow. Can the cold water leave warmer than the hot water leaves?",
        choices: [
          "Yes, if it is long enough",
          "No, at the end both only come close to the same temperature",
          "Yes, if the cold flow is small",
          "Only if the tubes are of copper",
        ],
        answer: 1,
        because:
          "Both leave at the same end. Heat flows only as long as the hot water is hotter there. In counter flow it is possible, because the cold water leaves where the hot water enters.",
      },
    },
    {
      id: "heat",
      title: "Given and taken",
      lines: [
        {
          say: "Set the two flows, and wait until all four temperatures stand still. That takes about five minutes. Then write them down.",
          cue: "readings:2",
        },
        {
          say: "Three litres of hot water a minute are nought point nought five kilograms a second. It cools down by three point two degrees.",
          cue: "readings:1",
          formula: "Q_H = 0.050 \\times 4180 \\times 3.2 = 669",
        },
        {
          say: "Do the same for the cold water, with its own flow and its own rise.",
          cue: "readings:2",
          formula: "0.0333 \\times 4180 \\times 4.6 = 640",
        },
        {
          say: "Nearly the same. The rest warmed the room, and a thermometer that is wrong by a tenth of a degree already changes three percent.",
          cue: "rig:t1,t2,t3,t4",
          formula: "\\dfrac{Q_C}{Q_H} = \\dfrac{640}{669} = 0.96",
        },
      ],
      stop: {
        question:
          "A group takes hot in minus cold out as the $\\Delta T$ of the hot water. What is wrong?",
        say: "A group takes hot in minus cold out as the temperature change of the hot water. What is wrong?",
        choices: [
          "Nothing, both ways are used",
          "They should take hot in minus cold in",
          "The change belongs to one water: hot in minus hot out",
          "They have to use kelvin first",
        ],
        answer: 2,
        because:
          "The heat that the hot water gives comes from its own cooling. The gap between hot and cold tells how strongly heat is pushed through the wall. That is needed later, for $U$.",
      },
    },
    {
      id: "u",
      title: "How good is the wall?",
      lines: [
        {
          say: "The gap is not the same at both ends, so we need a fair mean of it. That is the log mean temperature difference.",
          cue: "counter:ends",
          formula: "\\dfrac{18.8 - 17.4}{\\ln(18.8/17.4)} = 18.1\\text{ K}",
        },
        {
          say: "Divide the heat by the area of the tubes and by this mean gap. The result is the overall heat transfer coefficient.",
          cue: "rig:tubes,hotflow,coldflow",
          formula: "U = \\dfrac{669}{0.02 \\times 18.1} \\approx 1850",
        },
        {
          say: "So each square metre passes about one thousand eight hundred and fifty watts, for each degree of gap.",
          cue: "rig:tubes",
          formula: "[U] = \\text{W/m}^2\\text{K}",
        },
        {
          say: "Another question is how much of the possible heat we got. The cold water rose by four point six degrees, and could rise by twenty two at most.",
          cue: "readings:2",
          formula: "\\varepsilon = \\dfrac{4.6}{50 - 28} = 0.21",
        },
      ],
    },
    {
      id: "change",
      title: "More flow, more passes",
      lines: [
        {
          say: "Now open the cold tap further. The water runs faster, stirs more, and takes more heat. But each litre leaves less warm.",
          cue: "rig:cold,coldflow,t4",
          formula: "",
        },
        {
          say: "Big exchangers send the tube water back and forth. This one has one shell pass, and two tube passes.",
          cue: "passes:tubes,head",
        },
        {
          say: "To count, follow one drop, and count how often it runs the whole length. Two of these in a row have two shell and four tube passes.",
          cue: "passes:tubes,shell",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Work out both heats, and say why they are not quite the same.",
          cue: "board:2",
        },
        {
          say: "Then the log mean, and the coefficient of the wall.",
          cue: "board:4",
        },
        {
          say: "And be able to draw the temperatures of both flows, with arrows for the way they run.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const flow = rand.of([2, 3, 4]);
    const drop = rand.of([2.4, 3, 3.6]);
    const heat = (flow / 60) * 4180 * drop;
    const given = rand.of([600, 720, 850]);
    const part = rand.of([92, 95, 97]);
    const taken = tidy((given * part) / 100, 0);
    const [hotIn, hotOut, coldIn, coldOut] = rand.of([
      [55, 50, 25, 32],
      [60, 53, 28, 38],
      [50, 45, 20, 28],
      [58, 52, 26, 30],
    ] as const);
    const [a, b] = [hotIn - coldOut, hotOut - coldIn];
    const mean = (b - a) / Math.log(b / a);
    const q = rand.of([500, 640, 800]);
    const gap = rand.of([16, 20, 25]);
    const area = rand.of([0.02, 0.04]);
    const [warm, cool, rise] = rand.of([
      [50, 26, 6],
      [60, 28, 8],
      [55, 30, 4],
      [45, 25, 5],
    ] as const);
    return [
      number(
        `${flow} litres of hot water a minute cool down by ${drop} °C. How much heat do they give each second? Take 4180 J/kg K and 1 kg for each litre.`,
        heat,
        "W",
        `$\\dot{m} = ${flow}/60 = ${tidy(flow / 60, 4)}$ kg/s, and $Q = \\dot{m} \\times 4180 \\times ${drop} = ${tidy(heat, 0)}$ W.`,
      ),
      number(
        `The hot water gives ${given} W, and the cold water takes ${taken} W. What is the energy balance coefficient?`,
        taken / given,
        "",
        `$${taken} / ${given} = ${tidy(taken / given)}$. The missing ${given - taken} W are losses and errors of reading.`,
      ),
      number(
        `Counter flow. The hot water goes from ${hotIn} to ${hotOut} °C, the cold water from ${coldIn} to ${coldOut} °C. What is the log mean temperature difference?`,
        mean,
        "K",
        `The ends have $${hotIn} - ${coldOut} = ${a}$ and $${hotOut} - ${coldIn} = ${b}$. So $(${b} - ${a}) / \\ln(${b}/${a}) = ${tidy(mean, 1)}$ K.`,
      ),
      number(
        `${q} W pass through ${area} m² of tubes, with a mean gap of ${gap} K. How big is $U$?`,
        q / (area * gap),
        "W/m²K",
        `$U = \\dfrac{${q}}{${area} \\times ${gap}} = ${tidy(q / (area * gap), 0)}$.`,
      ),
      number(
        `The hot water enters with ${warm} °C, the cold water with ${cool} °C. The cold water has the smaller flow, and gets warmer by ${rise} °C. What is the effectiveness in percent?`,
        (100 * rise) / (warm - cool),
        "%",
        `At most it could rise by $${warm} - ${cool} = ${warm - cool}$ °C. So $${rise}/${warm - cool} = ${tidy((100 * rise) / (warm - cool), 1)}$%.`,
      ),
      order(
        rand,
        "Put the experiment in order.",
        [
          "Connect the hoses for counter flow",
          "Open both taps, then switch on the heater",
          "Set the two flows with the valves",
          "Wait until the four temperatures stand still",
          "Write down the four temperatures",
        ],
        "The heater needs water around it. And readings only count when nothing changes any more.",
      ),
      choice(
        rand,
        "Only the cold flow is made three times bigger. What happens?",
        [
          "More heat flows, but the cold water leaves less warm",
          "More heat flows, and the cold water leaves warmer",
          "Less heat flows, and the cold water leaves less warm",
          "Nothing, because the hot flow is the same",
        ],
        "Faster water keeps the wall colder, so more heat comes. But it is shared by three times as much water.",
      ),
      choice(
        rand,
        "The cold water seems to take more heat than the hot water gives. What is a likely reason?",
        [
          "The temperatures were read before they stood still",
          "Counter flow makes extra heat",
          "The baffles warm the water by rubbing",
          "The tubes are too thin",
        ],
        "Energy can't come from nothing. While things still change, or when a flow is read wrongly, the balance does not fit.",
      ),
    ];
  },
  viva: [
    {
      ask: "What does a heat exchanger do?",
      say: "It passes heat from one fluid to another without mixing them.",
    },
    {
      ask: "Why is counter flow usually better?",
      say: "The gap stays more even along the length, so its mean is bigger. The same area passes more heat, and the cold fluid can get warmer than the hot one leaves.",
    },
    {
      ask: "What are the baffles for?",
      say: "They force the water to cross the tubes many times and stir it, so more heat passes. They also carry the tubes.",
    },
    {
      ask: "Why do you use the log mean, and not the simple mean?",
      say: "The gap changes along the length in a curve, not in a straight line. The log mean gives the exact heat for that.",
    },
    {
      ask: "What is the log mean when both ends have the same gap?",
      say: "Just that gap. The formula gives zero over zero there.",
    },
    {
      ask: "What is inside the overall coefficient?",
      say: "Three resistances in a row: the layer of hot water at the wall, the wall itself, and the layer of cold water.",
    },
    {
      ask: "Why is the energy balance not exactly one?",
      say: "Some heat goes to the room, and the small temperature changes can only be read to a tenth of a degree.",
    },
    {
      ask: "What is effectiveness?",
      say: "The heat that really passed, divided by the most that could pass. The most is the smaller heat capacity rate times the difference of the two inlets.",
    },
    {
      ask: "What is fouling?",
      say: "Lime and dirt on the tubes. It adds a resistance, so the coefficient falls over the years.",
    },
    {
      ask: "Which fluid goes into the tubes?",
      say: "Often the dirty one or the one at high pressure, because tubes are easy to clean and strong. In our rig it is the hot water.",
    },
    {
      ask: "How do you see how many passes an exchanger has?",
      say: "Follow the fluid. Each time it runs the whole length of the shell, it makes one pass.",
    },
    {
      ask: "Where are heat exchangers used?",
      say: "In the radiator of a car, in the condenser of a power plant or a fridge, and in coolers for oil.",
    },
  ],
};
export default lesson;
