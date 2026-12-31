import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { hatch, head, smooth, tidy } from "./parts-me1255-c";

/** The edge of the boundary layer: a root, and steeper after the change. */
const edge = (x: number) =>
  300 - (x < 380 ? 6 * Math.sqrt(x - 60) : 107 + 0.4 * (x - 380));
/** The arrows of the flow at one place, as long as the flow is fast there. */
const profile = (x: number, part: string): Draw => {
  const top = 300 - edge(x);
  return [
    line(x, 296, x, 190, { part, dashed: true }),
    [0.2, 0.45, 0.75, 1].map((s) => {
      const speed = 1.5 * s - 0.5 * s ** 3;
      return arrow(x, 300 - s * top, x + 70 * speed, 300 - s * top, {
        part,
        tone: "action",
      });
    }),
  ];
};
const layer: Draw = [
  hatch(60, 300, 580, 26, { part: "plate", tone: "soft" }),
  line(60, 300, 640, 300, { part: "plate" }),
  smooth(
    Array.from({ length: 12 }, (_, i): [number, number] => {
      const x = 60 + (320 * i * i) / 121;
      return [x, edge(x)];
    }),
    { part: "laminar", tone: "action" },
  ),
  smooth(
    [380, 440, 520, 640].map((x): [number, number] => [x, edge(x)]),
    { part: "turbulent", tone: "action" },
  ),
  profile(220, "profile"),
  path(
    "M470 284q16 -26 34 -8t-6 14M546 270q20 -30 40 -8t-8 16M590 230q14 -22 30 -6t-6 12",
    { part: "turbulent" },
  ),
  [50, 100].map((y) => arrow(40, y, 150, y, { part: "flow", tone: "action" })),
  text(170, 76, "u, T_{∞}", {
    part: "flow",
    tone: "action",
    at: "start",
  }),
  text(220, 360, "laminar", { part: "laminar" }),
  text(520, 360, "turbulent", { part: "turbulent" }),
  line(360, 296, 360, edge(360) + 4, { part: "turbulent laminar" }),
  head(360, 290, "down", { part: "turbulent laminar" }),
  head(360, edge(360) + 10, "up", { part: "turbulent laminar" }),
  text(376, 250, "δ", { part: "turbulent laminar", at: "start" }),
];

const both: Draw = [
  // A hot wall in still air.
  path("M110 90H140V330H110z", { part: "natural" }),
  [180, 220].map((x) =>
    path(`M${x} 330Q${x - 16} 250 ${x} 200T${x} 70`, {
      part: "natural",
      tone: "action",
    }),
  ),
  head(180, 74, "up", { part: "natural", tone: "action" }),
  head(220, 74, "up", { part: "natural", tone: "action" }),
  text(160, 372, "natural", { part: "natural" }),
  // A fan that blows over a hot block.
  circle(400, 210, 56, [], { part: "forced" }),
  path(
    "M400 210Q392 176 420 166Q432 190 400 210zM400 210Q434 220 428 248Q402 244 400 210zM400 210Q374 234 358 208Q376 190 400 210z",
    { part: "forced", fill: true },
  ),
  [160, 210, 260].map((y) =>
    arrow(470, y, 550, y, { part: "forced", tone: "action" }),
  ),
  path("M566 140H610V280H566z", { part: "forced" }),
  text(490, 372, "forced", { part: "forced" }),
];

const lesson: Lesson = {
  id: "convection",
  course: "ME 1255",
  title: "Natural and forced convection",
  topics: ["Natural and Forced Convection"],
  asked:
    "In five of nine finals, for 3 to 5 marks: what the Reynolds, Prandtl and Nusselt numbers mean, how convection works, or the heat from a flat plate.",
  recap: "write",
  stages: {
    layer: {
      label:
        "Flow over a hot plate. At the plate the fluid stands still, and further away it gets faster. The layer in which it is slowed grows along the plate. It is thin and smooth at first, laminar, and then thicker with swirls, turbulent.",
      draw: layer,
    },
    both: {
      label:
        "On the left, warm air rises by itself along a hot wall: natural convection. On the right, a fan blows air against a hot block: forced convection.",
      draw: both,
    },
    numbers: {
      head: ["Number", "Formula", "Compares"],
      rows: [
        ["Reynolds", "$\\dfrac{\\rho uL}{\\mu}$", "inertia, viscosity"],
        ["Prandtl", "$\\dfrac{\\mu c_p}{k}$", "spread of motion, of heat"],
        ["Nusselt", "$\\dfrac{hL}{k_{fluid}}$", "convection, conduction"],
        ["Fourier", "$\\dfrac{\\alpha t}{L^2}$", "time, time to warm through"],
      ],
    },
    pair: {
      head: ["", "Nusselt", "Biot"],
      rows: [
        ["Formula", "$hL/k$", "$hL/k$"],
        ["Its $k$", "of the fluid", "of the solid"],
        ["Tells", "how good the flow is", "if the body is a lump"],
      ],
    },
    plate: {
      steps: [
        "Properties at $T_f = \\dfrac{T_s + T_\\infty}{2}$",
        "$Re = \\dfrac{uL}{\\nu}$. Laminar if below $5 \\times 10^5$",
        "$Nu = 0.664\\,Re^{1/2}Pr^{1/3}$",
        "$h = \\dfrac{Nu\\,k}{L}$",
        "$\\dot Q = hA(T_s - T_\\infty)$",
      ],
    },
    write: {
      steps: [
        "Conduction in the layer that sticks, then the flow carries heat away",
        "Natural: density moves the fluid. Forced: a fan or a pump",
        "$Re$: laminar or turbulent. $Pr$: the fluid. $Nu$: gives $h$",
        "Plate: $Re \\to Nu \\to h \\to \\dot Q$",
        "$\\delta = \\dfrac{5x}{\\sqrt{Re_x}}$ while it is laminar",
      ],
    },
  },
  scenes: [
    {
      id: "layer",
      title: "The layer that decides",
      lines: [
        {
          say: "Air flows over a hot plate. Right at the plate it sticks and stands still. There heat can only go by conduction.",
          cue: "layer:plate,profile",
        },
        {
          say: "Further out the air moves faster and carries the heat away. So convection is conduction and flow together.",
          cue: "layer:profile,flow",
          formula: "\\dot Q = hA(T_s - T_\\infty)",
        },
        {
          say: "The slowed part is the boundary layer. It gets thicker along the plate, and a thick layer keeps heat in.",
          cue: "layer:laminar",
          formula: "\\delta = \\dfrac{5x}{\\sqrt{Re_x}}",
        },
        {
          say: "Later the flow begins to swirl. It becomes turbulent. The swirls bring cool air close to the plate, so more heat goes.",
          cue: "layer:turbulent",
          formula: "",
        },
      ],
    },
    {
      id: "both",
      title: "Who moves the fluid?",
      lines: [
        {
          say: "Warm air is lighter, so it rises by itself. That is natural convection, or free convection. A room heater works like that.",
          cue: "both:natural",
        },
        {
          say: "In forced convection a fan, a pump or the wind moves it. The flow is faster, and so h is much bigger.",
          text: "In forced convection a fan, a pump or the wind moves it. The flow is faster, and so $h$ is much bigger.",
          cue: "both:forced",
          formula:
            "\\text{air: } h \\approx 5 \\text{ or } 50\\ \\text{W/m}^2\\,\\text{K}",
        },
        {
          say: "Blow on a hot potato. Your breath is warmer than the room, so the difference gets a bit smaller. But h gets many times bigger, and the potato cools faster.",
          text: "Blow on a hot potato. Your breath is warmer than the room, so $\\Delta T$ gets a bit smaller. But $h$ gets many times bigger, and the potato cools faster.",
          cue: "both:forced",
          formula: "40(70 - 34) > 8(70 - 24)",
        },
      ],
      stop: {
        question:
          "A heater stands in a spacecraft without gravity, in still air. Which convection is missing?",
        choices: [
          "Natural convection, because nothing is lighter or heavier there",
          "Forced convection, because a fan needs gravity",
          "Both, because air can't move without gravity",
          "None, because warm air always rises",
        ],
        answer: 0,
        because:
          "Warm air rises because heavier cold air pushes it up. Without gravity this does not happen, so spacecraft need fans.",
      },
    },
    {
      id: "numbers",
      title: "Numbers without units",
      lines: [
        {
          say: "To find h, we use numbers without units. Each one compares two things.",
          text: "To find $h$, we use numbers without units. Each one compares two things.",
          cue: "numbers",
          formula: "",
        },
        {
          say: "The Reynolds number compares inertia with viscosity. If it is small, the flow is smooth. On a plate it gets turbulent near five hundred thousand.",
          cue: "numbers:1",
          formula: "Re_{crit} \\approx 5 \\times 10^5",
        },
        {
          say: "The Prandtl number belongs to the fluid. It tells what spreads faster: the motion or the heat. Oil has a big one, air about zero point seven, liquid metal a tiny one.",
          cue: "numbers:2",
          formula: "Pr = \\dfrac{\\mu c_p}{k} = \\dfrac{\\nu}{\\alpha}",
        },
        {
          say: "The Nusselt number tells how many times better the flow is than conduction through still fluid. From it we get h.",
          text: "The Nusselt number tells how many times better the flow is than conduction through still fluid. From it we get $h$.",
          cue: "numbers:3",
          formula:
            "Nu = \\dfrac{hL}{k} \\;\\Rightarrow\\; h = \\dfrac{Nu\\,k}{L}",
        },
        {
          say: "Its formula looks like that of the Biot number. But Nusselt takes the k of the fluid, and Biot the k of the solid.",
          text: "Its formula looks like that of the Biot number. But Nusselt takes the $k$ of the fluid, and Biot the $k$ of the solid.",
          cue: "pair",
          formula: "",
        },
      ],
      stop: {
        question:
          "Air ($Pr$ = 0.7) and engine oil ($Pr$ = 1000) flow over hot plates. What is true for the oil?",
        say: "Air and engine oil flow over hot plates. The Prandtl number of air is zero point seven, and that of the oil is one thousand. What is true for the oil?",
        choices: [
          "Heat spreads in it much faster than motion",
          "Its flow is always turbulent",
          "Its Nusselt number has to be 1000 as well",
          "Motion spreads in it much faster than heat",
        ],
        answer: 3,
        because:
          "$Pr = \\nu/\\alpha$: how motion spreads over how heat spreads. So in oil the layer that is warmed is much thinner than the layer that is slowed.",
      },
    },
    {
      id: "plate",
      title: "Heat from a flat plate",
      lines: [
        {
          say: "Air at five metres in a second flows over a plate that is eighty centimetres long. First take the properties at the mean temperature.",
          cue: "plate:1",
          formula: "\\nu = 1.6 \\times 10^{-5}, \\; k = 0.026",
        },
        {
          say: "Then the Reynolds number. It is below five hundred thousand, so the flow is laminar.",
          cue: "plate:2",
          formula:
            "Re = \\dfrac{5 \\times 0.8}{1.6 \\times 10^{-5}} = 250\\,000",
        },
        {
          say: "With Prandtl zero point seven one, the Nusselt number is two hundred and ninety six.",
          cue: "plate:3",
          formula: "0.664 \\times 500 \\times 0.892 = 296",
        },
        {
          say: "That gives h, and Newton's law gives the heat.",
          text: "That gives $h$, and Newton's law gives the heat.",
          cue: "plate:5",
          formula:
            "h = \\dfrac{296 \\times 0.026}{0.8} = 9.6\\ \\dfrac{\\text{W}}{\\text{m}^2\\,\\text{K}}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Explain the layer that sticks, and draw how the speed grows away from the plate.",
          cue: "write:1",
        },
        {
          say: "For each number write the formula, what it compares, and what it is good for.",
          cue: "write:3",
        },
        {
          say: "In a sum, go from Reynolds to Nusselt, to h, to the heat.",
          text: "In a sum, go from Reynolds to Nusselt, to $h$, to the heat.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const u = rand.of([2, 4, 6]);
    const length = rand.of([0.4, 0.6, 1]);
    const re = (u * length) / 1.6e-5;
    const place = rand.of([0.1, 0.2, 0.3]);
    const rex = (u * place) / 1.6e-5;
    const h = rand.of([40, 55, 80]);
    const long = rand.of([2, 3, 4]);
    const oil = rand.of([60, 70, 80]);
    const known = rand.of([150, 200, 280]);
    const nu = 0.664 * Math.sqrt(re) * 0.71 ** (1 / 3);
    const mu = rand.of([0.08, 0.2, 0.4]);
    return [
      number(
        `Air ($\\nu = 1.6 \\times 10^{-5}$ m²/s) flows at ${u} m/s along a plate that is ${length} m long. How big is the Reynolds number at its end? Answer in thousands.`,
        re / 1000,
        "thousand",
        `$Re = \\dfrac{uL}{\\nu} = \\dfrac{${u} \\times ${length}}{1.6 \\times 10^{-5}} = ${tidy(re / 1000, 0)}\\,000$. That is below 500 000, so the flow is laminar.`,
      ),
      number(
        `Air ($\\nu = 1.6 \\times 10^{-5}$ m²/s) flows at ${u} m/s along a plate. How thick is the boundary layer ${place * 100} cm from the front edge, in mm? It is laminar: $\\delta = 5x/\\sqrt{Re_x}$.`,
        (5000 * place) / Math.sqrt(rex),
        "mm",
        `$Re_x = \\dfrac{${u} \\times ${place}}{1.6 \\times 10^{-5}} = ${tidy(rex, 0)}$, and its root is ${tidy(Math.sqrt(rex), 1)}. $\\delta = \\dfrac{5 \\times ${tidy(place * 1000, 0)}}{${tidy(Math.sqrt(rex), 1)}} = ${tidy((5000 * place) / Math.sqrt(rex), 1)}$ mm.`,
      ),
      number(
        `Air flows over a plate ${length} m long with $Re$ = ${tidy(re, 0)} and $Pr$ = 0.71, so $Pr^{1/3}$ = 0.892. Use $Nu = 0.664\\,Re^{1/2}Pr^{1/3}$ and $k$ = 0.026 W/m K. How big is the mean $h$, in W/m² K?`,
        (nu * 0.026) / length,
        "W/m² K",
        `$Nu = 0.664 \\times ${tidy(Math.sqrt(re), 1)} \\times 0.892 = ${tidy(nu, 1)}$. Then $h = \\dfrac{${tidy(nu, 1)} \\times 0.026}{${length}} = ${tidy((nu * 0.026) / length, 2)}$ W/m² K.`,
      ),
      number(
        `Oil of ${oil} °C flows over a plate that is ${long} m long and has 20 °C. The mean $h$ is ${h} W/m² K. How much heat goes into each metre of its width, in kW?`,
        (h * long * (oil - 20)) / 1000,
        "kW",
        `$\\dot Q = ${h} \\times (${long} \\times 1) \\times (${oil} - 20) = ${tidy(h * long * (oil - 20), 0)}$ W, or ${tidy((h * long * (oil - 20)) / 1000, 2)} kW.`,
      ),
      number(
        `An oil has $\\mu$ = ${mu} Pa s, $c_p$ = 2000 J/kg K and $k$ = 0.14 W/m K. How big is its Prandtl number?`,
        (mu * 2000) / 0.14,
        "",
        `$Pr = \\dfrac{\\mu c_p}{k} = \\dfrac{${mu} \\times 2000}{0.14} = ${tidy((mu * 2000) / 0.14, 0)}$. It is far above 1: in oil, heat spreads much slower than motion.`,
      ),
      number(
        `Water flows through a pipe with an inner diameter of 30 mm. The Nusselt number is ${known}, and $k$ of water is 0.6 W/m K. How big is $h$, in W/m² K?`,
        known * 20,
        "W/m² K",
        `$h = \\dfrac{Nu\\,k}{D} = \\dfrac{${known} \\times 0.6}{0.03} = ${known * 20}$ W/m² K. In a pipe the length is its diameter.`,
      ),
      sort(
        rand,
        "Natural or forced convection?",
        {
          Natural: ["Smoke rises over a candle", "Air moves up at a hot wall"],
          Forced: [
            "Wind blows over a roof",
            "A pump moves water through a radiator",
            "A fan stands on a processor",
          ],
        },
        "Natural: only the difference of density moves the fluid. Forced: something from outside does. Wind also counts as that.",
      ),
      order(
        rand,
        "You want the heat from a flat plate in a flow. Put the steps in order.",
        [
          "Take the properties at the mean temperature",
          "Find $Re$ and see if the flow is laminar",
          "Choose the formula for $Nu$ and use it",
          "Get $h$ from $Nu$",
          "Multiply $h$ by the area and the temperature difference",
        ],
        "The formula for $Nu$ depends on the kind of flow, so $Re$ comes first.",
      ),
      choice(
        rand,
        "What does a Nusselt number of 50 say?",
        [
          "The flow carries 50 times as much as still fluid would conduct",
          "The flow carries 50 times as much as the solid conducts",
          "Inertia is 50 times stronger than viscosity",
          "Motion spreads 50 times faster than heat",
        ],
        "$Nu = hL/k$ with the $k$ of the fluid. The others are the Biot, the Reynolds and the Prandtl number.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain the mechanism of convection. Write down the Reynolds, Prandtl and Nusselt numbers and say what each one means.",
      guide: [
        [
          1,
          "At the wall the fluid stands still, so heat is conducted there. Then the moving fluid carries it away. $\\dot Q = hA(T_s - T_\\infty)$",
        ],
        [
          1,
          "$Re = \\rho uL/\\mu$: inertia over viscosity. It decides between laminar and turbulent",
        ],
        [
          1,
          "$Pr = \\mu c_p/k = \\nu/\\alpha$: how fast motion spreads over how fast heat spreads. It belongs to the fluid",
        ],
        [
          1,
          "$Nu = hL/k$: convection over conduction in the fluid. It gives $h$",
        ],
      ],
      figure: {
        label:
          "The boundary layer on a hot plate, laminar at first and then turbulent.",
        draw: layer,
      },
    }),
    (rand) => {
      const u = rand.of([3, 4, 5]);
      const length = 0.6;
      const re = (u * length) / 1.7e-5;
      const root = tidy(Math.sqrt(re), 1);
      const nu = tidy(0.664 * root * 0.89, 1);
      const h = tidy((nu * 0.027) / length, 2);
      const q = tidy(h * length * 40, 1);
      return {
        ask: `Air of 30 °C flows at ${u} m/s over a flat plate that is 0.6 m long and has 70 °C. At the mean temperature $\\nu = 1.7 \\times 10^{-5}$ m²/s, $k$ = 0.027 W/m K and $Pr$ = 0.705. Find the mean $h$ and the heat for each metre of width. For laminar flow $Nu = 0.664\\,Re^{1/2}Pr^{1/3}$.`,
        guide: [
          [
            1,
            `$Re = \\dfrac{${u} \\times 0.6}{1.7 \\times 10^{-5}} = ${tidy(re, 0)}$, below $5 \\times 10^5$, so laminar`,
          ],
          [1, `$Nu = 0.664 \\times ${root} \\times 0.89 = ${nu}$`],
          [1, `$h = \\dfrac{${nu} \\times 0.027}{0.6} = ${h}$ W/m² K`],
          [
            1,
            `$\\dot Q = ${h} \\times 0.6 \\times (70 - 30) = ${q}$ W for each metre`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "2ebd4bfb-b511-4079-8dad-8ee4cf11eb08",
      "e7462b66-5704-455c-a6f3-2bdb4e0fc2da",
      "0677aadb-53e6-4478-a4c6-4147451c4f4c",
      "ec4b5a99-83a1-4e47-883a-73a9f5ddba01",
      "cdbbe2a9-4561-45d4-823e-6996afb4495c",
      "f8ba7cbb-abc2-44f9-840d-405333c18a02",
    ],
  },
};
export default lesson;
