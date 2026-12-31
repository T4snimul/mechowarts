import { box, dot, graph, line, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bell, frame, tidy } from "./parts-thermo-a";

/** A gas under a piston, with the boundary drawn around it. */
const system = [
  line(180, 120, 180, 350),
  line(410, 120, 410, 350),
  line(180, 350, 410, 350),
  box(180, 120, 230, 26, [], { part: "piston" }),
  line(295, 120, 295, 60, { part: "piston" }),
  line(255, 60, 335, 60, { part: "piston" }),
  path("M188 154H402V342H188z", { part: "boundary", dashed: true }),
  text(295, 250, "system", { part: "gas" }),
  text(428, 133, "piston", { part: "piston", at: "start" }),
  line(402, 290, 466, 290, { part: "boundary" }),
  text(476, 290, "boundary", { part: "boundary", at: "start" }),
  text(640, 50, "surroundings", { part: "surround", at: "end" }),
];

/** Two tanks of the same gas: mass and volume double, T and p stay. */
const properties = [
  box(70, 180, 150, 150, ["1 kg", "2 m^3"], { part: "extensive" }),
  box(300, 180, 220, 150, ["2 kg", "4 m^3"], { part: "extensive" }),
  text(310, 110, "same T, same p", { part: "intensive" }),
];

const domePlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "v",
  yName: "p",
};
const curve = bell(2.6, 9, 9);
const dome = [
  graph({
    ...domePlot,
    curves: [
      { f: curve.left, from: 2.6, to: 5.8, part: "dome" },
      { f: curve.right, from: 5.8, to: 9, part: "dome" },
      { f: () => 4, from: 2.93, to: 8.67, part: "line" },
    ],
  }),
  dot(...placeIn(domePlot)(5.8, 9), { part: "dome" }),
  text(104, 300, "liquid", { part: "liquid", at: "start" }),
  text(380, 292, "mixture", { part: "mixture" }),
  text(630, 210, "vapour", { part: "vapour", at: "end" }),
];

const lesson: Lesson = {
  id: "thermo-systems",
  course: "ME 1255",
  title: "Systems, boundaries and properties",
  topics: ["Systems", "Properties"],
  asked:
    "Three finals (2016, 2019 and 2024) asked 3 or 4 marks on systems and properties, and the 2023 class test 7 marks on classifying properties. One final gave 6 marks for filling in a table of steam.",
  recap: "write",
  stages: {
    system: {
      label:
        "A gas under a piston. The gas is the system, the dashed line is its boundary, and everything outside is the surroundings.",
      draw: system,
    },
    types: {
      head: ["Type", "Mass", "Heat or work"],
      rows: [
        ["Open", "crosses", "crosses"],
        ["Closed", "stays", "crosses"],
        ["Isolated", "stays", "stays"],
      ],
    },
    properties: {
      label:
        "Two tanks of the same gas. The second has twice the mass and twice the volume, but the same temperature and pressure.",
      draw: properties,
    },
    dome: {
      label:
        "A pressure-volume sketch of water. Liquid is left of the dome, the liquid and vapour mixture is inside it, and superheated vapour is to the right.",
      draw: dome,
    },
    write: {
      steps: [
        "Name the system, and mark its boundary and what crosses it",
        "Open, closed or isolated: check mass first, then energy",
        "Give an example for the kind you choose",
        "For a property, say extensive or intensive and why",
        "For steam, find the phase, then use $h = h_f + xh_{fg}$",
      ],
    },
  },
  scenes: [
    {
      id: "system",
      title: "System and surroundings",
      lines: [
        {
          say: "Pick the gas inside a cylinder. The gas is the system, the piston and wall are its boundary, and everything else is the surroundings.",
          cue: "system:gas,boundary,surround",
        },
        {
          say: "The boundary can be fixed, like a tank wall, or it can move. When the gas pushes the piston, the boundary moves with it.",
          cue: "system:piston,boundary",
        },
        {
          say: "The system and its surroundings together are called the universe. Nothing crosses the universe.",
          cue: "system:gas,surround",
        },
      ],
    },
    {
      id: "types",
      title: "Three kinds of system",
      lines: [
        {
          say: "An open system lets mass cross its boundary. A boiler is open: feed water enters, and steam leaves.",
          cue: "types:1",
        },
        {
          say: "A closed system keeps its mass. A gas under a piston is closed, but heat and work still cross.",
          cue: "types:2",
        },
        {
          say: "An isolated system lets nothing cross, not even heat or work. A perfect thermos would be one.",
          cue: "types:3",
        },
      ],
      stop: {
        question:
          "Hot tea is in a closed flask with foam walls. After six hours the tea is cold. What kind of system is the tea?",
        choices: [
          "A closed system, because heat crossed but no mass did",
          "An isolated system, because foam stops all heat",
          "An open system, because the tea became colder",
          "An isolated system, because no work was done",
        ],
        answer: 0,
        because:
          "The tea cooled, so heat did cross its boundary. No tea left the flask, so the mass stayed. Foam only slows the heat down.",
      },
    },
    {
      id: "properties",
      title: "Properties",
      lines: [
        {
          say: "A property describes the state, such as pressure, temperature and volume. There are two kinds.",
          cue: "properties:extensive,intensive",
        },
        {
          say: "Extensive properties add up with the amount: mass, total volume and total internal energy.",
          cue: "properties:extensive",
          formula: "m, \\; V, \\; U",
        },
        {
          say: "Intensive properties do not add up: temperature, pressure and density. Specific volume is intensive too.",
          cue: "properties:intensive",
          formula: "v = \\dfrac{V}{m}",
        },
        {
          say: "In equilibrium, nothing changes by itself. Then two independent intensive properties, such as pressure and specific volume, fix the state.",
          cue: "properties:intensive",
        },
      ],
      stop: {
        question:
          "A tank holds 2 kg of gas in 1.5 m³. Which pair is extensive?",
        say: "A tank holds two kilograms of gas in one point five cubic metres. Which pair is extensive?",
        choices: [
          "Mass and total volume",
          "Temperature and pressure",
          "Density and pressure",
          "Specific volume and temperature",
        ],
        answer: 0,
        because:
          "Extensive properties depend on the amount of matter. Temperature, pressure and density stay the same when you take a part.",
      },
    },
    {
      id: "dome",
      title: "Phases and quality",
      lines: [
        {
          say: "Pure water has regions: compressed liquid to the left of the dome, a liquid and vapour mixture inside it, and superheated vapour to the right.",
          cue: "dome:liquid,mixture,vapour",
        },
        {
          say: "Inside the dome, quality x is the mass share of vapour, and enthalpy is liquid enthalpy plus x times the latent part.",
          cue: "dome:line,mixture",
          formula: "x = \\dfrac{m_{vapour}}{m}, \\quad h = h_f + xh_{fg}",
        },
        {
          say: "If the temperature is below saturation for that pressure, it is compressed liquid. If it is above, it is superheated steam.",
          cue: "dome:liquid,vapour",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the system, and draw its boundary with what crosses it.",
          cue: "write:1",
        },
        {
          say: "Say open, closed or isolated. Check mass first, then heat and work.",
          cue: "write:2",
        },
        {
          say: "Add one clear example for the kind you chose.",
          cue: "write:3",
        },
        {
          say: "For a property, say extensive or intensive and give the reason.",
          cue: "write:4",
        },
        {
          say: "For steam, find the phase first, then use the quality formula.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([2, 4, 5]);
    const v = rand.of([0.8, 1.2, 1.5]);
    const x = rand.of([0.2, 0.4, 0.6]);
    const hfg = rand.of([1800, 2000, 2200]);
    const hf = rand.of([400, 500, 600]);
    return [
      number(
        `A tank of ${m} kg of gas has a volume of ${v} m³. What is its specific volume?`,
        v / m,
        "m³/kg",
        `Specific volume is volume divided by mass: $v = ${v}/${m} = ${tidy(v / m, 3)}$ m³/kg. It is an intensive property.`,
      ),
      number(
        `Wet steam at a pressure has $h_f = ${hf}$ kJ/kg, $h_{fg} = ${hfg}$ kJ/kg and quality $x = ${x}$. What is its enthalpy?`,
        hf + x * hfg,
        "kJ/kg",
        `$h = h_f + xh_{fg} = ${hf} + ${x} \\times ${hfg} = ${tidy(hf + x * hfg)}$ kJ/kg.`,
      ),
      choice(
        rand,
        "A sealed gas cylinder is heated on a stove. What crosses its boundary?",
        [
          "Heat only, so it is a closed system",
          "Mass and heat, so it is an open system",
          "Nothing, so it is an isolated system",
          "Work only, so it is a closed system",
        ],
        "The cylinder keeps its mass, but heat enters through the wall. That is a closed system.",
      ),
      sort(
        rand,
        "Extensive or intensive?",
        {
          Extensive: ["Total volume", "Total mass", "Total internal energy"],
          Intensive: ["Temperature", "Pressure", "Specific volume"],
        },
        "Extensive properties add up for the parts. Intensive ones do not depend on the amount.",
      ),
      order(
        rand,
        "You know the pressure, temperature and quality of some steam. First make sure that it is wet, then find its enthalpy. Put the steps in order.",
        [
          "Read the saturation temperature at the given pressure",
          "Check that the given temperature equals it",
          "Read $h_f$ and $h_{fg}$ at that pressure",
          "Use $h = h_f + xh_{fg}$",
        ],
        "The saturation check tells you it is a mixture. Then the quality formula gives h.",
      ),
      number(
        `A mixture of liquid and vapour has a mass of ${m} kg, and ${tidy(m * x, 2)} kg of it is vapour. What is the quality?`,
        x,
        "",
        `Quality is vapour mass over total mass: $x = ${tidy(m * x, 2)}/${m} = ${x}$.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const t = rand.of([150, 170]);
      const m = rand.of([3, 5]);
      const v = rand.of([0.6, 0.9]);
      return {
        ask: `(a) Define a thermodynamic system, and explain open, closed and isolated systems with one example each. (b) Classify extensive and intensive properties. A gas of ${m} kg occupies ${v} m³ at ${t} °C. Find its specific volume and say whether it is extensive or intensive.`,
        guide: [
          [
            1,
            "System: the matter or region chosen for study; everything else is the surroundings",
          ],
          [
            1,
            "Open: mass and energy cross, as in a boiler; closed: only energy crosses, as in a piston cylinder; isolated: neither crosses, as in an ideal thermos",
          ],
          [
            1,
            "Extensive properties depend on the amount, such as total volume and mass; intensive ones do not, such as temperature and pressure",
          ],
          [
            1,
            `Specific volume $v = V/m = ${v}/${m} = ${tidy(v / m, 2)}$ m³/kg`,
          ],
          [
            1,
            "Specific volume is intensive, because it does not change with the amount",
          ],
        ],
        figure: {
          label:
            "A gas under a piston with its boundary and the surroundings marked.",
          draw: system,
        },
      };
    },
    () => ({
      ask: "Define enthalpy and quality. How do you find the enthalpy of wet steam from steam tables?",
      guide: [
        [
          1,
          "Enthalpy is $h = u + pv$, the internal energy plus the flow work of a fluid",
        ],
        [
          1,
          "Quality $x$ is the mass of vapour divided by the total mass of the mixture",
        ],
        [
          1,
          "At the given pressure, find the saturation temperature and confirm the steam is wet",
        ],
        [
          1,
          "Read $h_f$ and $h_{fg}$ from the table, then use $h = h_f + xh_{fg}$",
        ],
      ],
    }),
  ],
  past: {
    test: ["c6d23861-64c9-47e3-a686-1b2f401aae30"],
    final: [
      "49efafe8-1253-4b1b-a037-59d0af2b8174",
      "5f5edae4-6bf1-4d13-8011-773ffe6e96dd",
      "77c82ed3-0c6d-438c-8d96-03407597f296",
      "ebf2ac58-bd6c-45f9-ae79-bd1209aa4452",
      "c8074a58-814e-49d7-91c9-1ece7b2bd10b",
    ],
  },
};
export default lesson;
