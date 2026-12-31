import { arrow, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { compressorFlow, condenserFlow, turbineFlow } from "./parts-thermo-a";

const nozzle = [
  path("M90 150H270L560 182", { part: "walls" }),
  path("M90 270H270L560 238", { part: "walls" }),
  arrow(60, 210, 630, 210, { part: "flow", tone: "action" }),
  text(110, 108, "1", { part: "ends" }),
  text(590, 138, "2", { part: "ends" }),
  text(140, 320, "V_1", { part: "ends" }),
  text(560, 320, "V_2", { part: "ends" }),
  text(340, 320, "nozzle", { part: "walls" }),
];

const throttle = [
  path("M60 160H620M60 260H620", { part: "walls" }),
  path(
    "M300 160V260M380 160V260M300 190L330 160M300 220L360 160M300 250L380 170M320 260L380 200M350 260L380 230",
    { part: "plug" },
  ),
  arrow(70, 210, 290, 210, { part: "flow", tone: "action" }),
  arrow(390, 210, 610, 210, { part: "flow", tone: "action" }),
  text(170, 128, "1", { part: "ends" }),
  text(510, 128, "2", { part: "ends" }),
  text(170, 300, "high p", { part: "ends" }),
  text(510, 300, "low p", { part: "ends" }),
  text(340, 300, "porous plug", { part: "plug" }),
];

const lesson: Lesson = {
  id: "steady-flow-devices",
  course: "ME 1255",
  title: "Nozzle, turbine, compressor and throttle",
  topics: ["Steady flow energy Equation"],
  asked:
    "Finals ask 3 to 5 marks: a nozzle velocity and area calculation, the SFEE for a turbine or condenser, and the formula for exit velocity from a nozzle.",
  recap: "write",
  stages: {
    nozzle: {
      label:
        "A converging nozzle with flow from station one on the left to station two on the right; inlet velocity V one is smaller than exit velocity V two.",
      draw: nozzle,
    },
    turbine: {
      label:
        "A turbine with steam entering from the left, leaving below, and a shaft giving work w to the right.",
      draw: turbineFlow,
    },
    condenser: {
      label:
        "A condenser with steam entering at enthalpy h one from the left, water leaving at h two to the right, and heat going out below.",
      draw: condenserFlow,
    },
    compressor: {
      label:
        "A compressor with air entering at enthalpy h one from the left, leaving at h two to the right, and shaft work going in from below.",
      draw: compressorFlow,
    },
    throttle: {
      label:
        "A pipe with a porous plug across it. Fluid flows through the plug from station one at high pressure to station two at low pressure.",
      draw: throttle,
    },
    devices: {
      head: ["Device", "Result"],
      rows: [
        ["Nozzle", "$V_2^2 = V_1^2 + 2000(h_1 - h_2)$"],
        ["Turbine", "$w = h_1 - h_2$"],
        ["Compressor", "$w_{in} = h_2 - h_1$"],
        ["Throttle", "$h_1 = h_2$"],
      ],
    },
    write: {
      steps: [
        "Write SFEE and cross out q, w or energy terms that vanish",
        "For a nozzle: $V_2^2 = V_1^2 + 2000(h_1 - h_2)$",
        "For turbine or compressor: use enthalpy drop or rise",
        "For a throttle: $h_1 = h_2$ with a pressure drop",
      ],
    },
  },
  scenes: [
    {
      id: "nozzle",
      title: "Nozzle",
      lines: [
        {
          say: "A nozzle is a duct that speeds up a fluid. It has no shaft work, and in an ideal nozzle heat loss is zero.",
          cue: "nozzle:walls,flow",
        },
        {
          say: "With negligible potential energy, inlet enthalpy plus inlet kinetic energy equals exit enthalpy plus exit kinetic energy.",
          cue: "nozzle:flow,ends",
          formula: "h_1 + \\dfrac{V_1^2}{2000} = h_2 + \\dfrac{V_2^2}{2000}",
        },
        {
          say: "When inlet velocity is small, exit velocity is the square root of two thousand times the enthalpy drop.",
          cue: "nozzle:ends",
          formula: "V_2 = \\sqrt{2000(h_1 - h_2)}",
        },
        {
          say: "So pressure and enthalpy fall through a nozzle while velocity rises.",
          cue: "nozzle:walls,flow",
        },
      ],
      stop: {
        question:
          "Steam enters an insulated nozzle with negligible velocity at 3000 kJ/kg and leaves at 2820 kJ/kg. What is the exit velocity?",
        say: "Steam enters an insulated nozzle with negligible velocity at three thousand kilojoules per kilogram and leaves at two thousand eight hundred and twenty kilojoules per kilogram. What is the exit velocity?",
        choices: ["600 m/s", "180 m/s", "848 m/s", "360 m/s"],
        answer: 0,
        because:
          "$V_2 = \\sqrt{2000(3000 - 2820)} = \\sqrt{2000 \\times 180} = 600$ m/s.",
      },
    },
    {
      id: "turbine",
      title: "Turbine and condenser",
      lines: [
        {
          say: "In a turbine, steam expands and does work on a shaft. The casing is insulated, so q is about zero.",
          cue: "turbine:in,turbine,shaft",
        },
        {
          say: "Kinetic and potential energy changes are small, so work out per kilogram equals enthalpy drop, h one minus h two.",
          cue: "turbine:in,out,shaft",
          formula: "w = h_1 - h_2",
        },
        {
          say: "The power output is mass flow rate times that enthalpy drop.",
          cue: "turbine:shaft",
          formula: "P = \\dot m (h_1 - h_2)",
        },
        {
          say: "A condenser turns steam into water and does no work. The heat it gives away per kilogram is h one minus h two.",
          cue: "condenser:condenser,steam,water,heat",
          formula: "q_{out} = h_1 - h_2",
        },
      ],
      stop: {
        question:
          "A turbine receives 4 kg/s of steam at 3200 kJ/kg. The steam leaves at 2600 kJ/kg. Neglect heat loss and kinetic energy. Find the power output.",
        say: "A turbine receives four kilograms per second of steam at three thousand two hundred kilojoules per kilogram. The steam leaves at two thousand six hundred. Neglect heat loss and kinetic energy. Find the power output.",
        choices: ["2400 kW", "10400 kW", "600 kW", "2400 kJ"],
        answer: 0,
        because:
          "$P = \\dot m(h_1 - h_2) = 4 \\times (3200 - 2600) = 2400$ kW.",
      },
    },
    {
      id: "throttle",
      title: "Throttle and compressor",
      lines: [
        {
          say: "A throttle is a partly closed valve or porous plug. It is adiabatic, does no work, and velocity changes are small.",
          cue: "throttle:walls,flow,plug",
        },
        {
          say: "So enthalpy stays the same across a throttle: h one equals h two, while pressure falls.",
          cue: "throttle:ends,flow,plug",
          formula: "h_1 = h_2",
        },
        {
          say: "A compressor needs work input. For an adiabatic compressor with small kinetic and potential changes, work in equals h two minus h one.",
          cue: "compressor:compressor,in,out,shaft",
          formula: "w_{in} = h_2 - h_1",
        },
        {
          say: "In a compressor the shaft does work on the fluid. So w, the work done by the fluid, is negative.",
          cue: "compressor:shaft",
        },
      ],
      stop: {
        question:
          "Steam enters a throttle at 2800 kJ/kg and 10 bar, and leaves at 2 bar. Neglecting velocity and heat loss, what is its enthalpy at exit?",
        say: "Steam at twenty eight hundred kilojoules per kilogram is throttled from ten bar to two bar. With no heat loss or speed change, what is its exit enthalpy?",
        choices: [
          "2800 kJ/kg",
          "560 kJ/kg",
          "1400 kJ/kg",
          "Less than 2800 kJ/kg, because pressure falls",
        ],
        answer: 0,
        because:
          "A throttle is adiabatic and does no work, and kinetic and potential changes are negligible, so $h_1 = h_2 = 2800$ kJ/kg.",
      },
    },
    {
      id: "devices",
      title: "Four devices together",
      lines: [
        {
          say: "Use the same steady flow equation for all four devices, and cross out the terms that are zero.",
          cue: "devices",
        },
        {
          say: "For a nozzle, exit velocity squared is inlet velocity squared plus two thousand times the enthalpy drop.",
          cue: "devices:1",
        },
        {
          say: "For a turbine, work out is h one minus h two. For a compressor, work in is h two minus h one.",
          cue: "devices:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the steady flow energy equation first, then cancel q, w or changes that the question says are negligible.",
          cue: "write:1",
        },
        {
          say: "For a nozzle, rearrange to get V two squared, then take the square root.",
          cue: "write:2",
          formula: "V_2 = \\sqrt{V_1^2 + 2000(h_1 - h_2)}",
        },
        {
          say: "For a turbine use h one minus h two; for a compressor use h two minus h one.",
          cue: "write:3",
        },
        {
          say: "For a throttle, state that enthalpy stays constant even though pressure drops.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [v1, dh, v2] = rand.of([
      [0, 45, 300],
      [0, 125, 500],
      [0, 180, 600],
      [0, 320, 800],
      [100, 240, 700],
      [200, 480, 1000],
    ]);
    const inlet =
      v1 === 0 ? "negligible inlet velocity" : `inlet velocity ${v1} m/s`;

    const mdot = rand.of([2, 3, 4, 5]);
    const drop = rand.of([50, 100, 120, 200]);
    const power = mdot * drop;

    const h1 = rand.of([290, 300, 310]);
    const h2 = rand.of([450, 480, 520]);
    const win = h2 - h1;

    const velocity =
      v1 === 0
        ? `\\sqrt{2000 \\times ${dh}}`
        : `\\sqrt{${v1}^2 + 2000 \\times ${dh}}`;

    return [
      number(
        `Steam flows through an insulated nozzle with ${inlet}. Its enthalpy falls by ${dh} kJ/kg. Neglect potential energy. Find the exit velocity in m/s.`,
        v2,
        "m/s",
        `$V_2 = ${velocity} = ${v2}$ m/s.`,
      ),
      number(
        `Steam flows at ${mdot} kg/s through an adiabatic turbine. Its enthalpy falls by ${drop} kJ/kg, and kinetic and potential energy changes are negligible. Find the power output in kW.`,
        power,
        "kW",
        `$P = \\dot m(h_1 - h_2) = ${mdot} \\times ${drop} = ${power}$ kW.`,
      ),
      number(
        `Air enters an adiabatic compressor at ${h1} kJ/kg and leaves at ${h2} kJ/kg. Neglect kinetic and potential energy. Find the work input per kg in kJ/kg.`,
        win,
        "kJ/kg",
        `For a compressor, $w_{in} = h_2 - h_1 = ${h2} - ${h1} = ${win}$ kJ/kg.`,
      ),
      choice(
        rand,
        "Steam passes through a throttle with no heat loss and no work. What happens to its enthalpy?",
        [
          "It stays constant",
          "It falls in proportion to the pressure drop",
          "It rises because the velocity rises",
          "It falls by the change in pressure",
        ],
        "For a throttle, $q = 0$ and $w = 0$, and kinetic and potential changes are negligible, so $h_1 = h_2$.",
      ),
      sort(
        rand,
        "Work out, work in, or no work?",
        {
          "Work out": ["Turbine"],
          "Work in": ["Compressor"],
          "No work": ["Nozzle", "Throttle", "Condenser"],
        },
        "A turbine gives shaft work, a compressor absorbs it, and a nozzle, a throttle and a condenser have no shaft.",
      ),
      order(
        rand,
        "Find the exit velocity of a nozzle. Put the steps in order.",
        [
          "Start from SFEE for an insulated nozzle with no shaft work",
          "Cross out q, w and the potential energy terms",
          "Rearrange to $V_2^2 = V_1^2 + 2000(h_1 - h_2)$",
          "Take the square root to find the exit velocity",
        ],
        "The SFEE reduces to kinetic energy change equals enthalpy drop; then solve for $V_2$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "(a) Derive an expression for the exit velocity of a nozzle by applying the steady flow energy equation. (b) Steam enters a horizontal insulated nozzle at 40 m/s and 2900 kJ/kg. At exit the enthalpy is 2700 kJ/kg. Find the exit velocity. (c) If the inlet area is 0.08 m² and the inlet specific volume is 0.2 m³/kg, find the mass flow rate. Find the exit area if the exit specific volume is 0.5 m³/kg.",
      guide: [
        [
          2,
          "SFEE with $q = w = 0$ and $\\Delta PE = 0$: $h_1 + V_1^2/2000 = h_2 + V_2^2/2000$, so $V_2 = \\sqrt{V_1^2 + 2000(h_1 - h_2)}$",
        ],
        [
          1,
          "$V_2 = \\sqrt{40^2 + 2000 \\times (2900 - 2700)} = \\sqrt{401600} = 633.7$ m/s",
        ],
        [1, "$\\dot m = A_1V_1/v_1 = 0.08 \\times 40 / 0.2 = 16$ kg/s"],
        [1, "$A_2 = \\dot m v_2 / V_2 = 16 \\times 0.5 / 633.7 = 0.0126$ m²"],
      ],
      figure: {
        label:
          "A converging nozzle with flow from station one on the left to station two on the right; inlet velocity V one is smaller than exit velocity V two.",
        draw: nozzle,
      },
    }),
    () => ({
      ask: "Write the simplified steady flow energy equation for a turbine, a compressor, a nozzle and a throttle, stating the assumption for each.",
      guide: [
        [
          1,
          "Turbine: insulated with small KE and PE change, so $w = h_1 - h_2$",
        ],
        [
          1,
          "Compressor: insulated with small KE and PE change, so $w_{in} = h_2 - h_1$",
        ],
        [
          1,
          "Nozzle: no shaft work, insulated, negligible PE change, so $V_2^2 = V_1^2 + 2000(h_1 - h_2)$",
        ],
        [
          1,
          "Throttle: no shaft work, adiabatic, small KE and PE change, so $h_1 = h_2$",
        ],
      ],
      figure: {
        label:
          "A turbine with steam entering from the left, leaving below, and a shaft giving work w to the right.",
        draw: turbineFlow,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "30361c30-50d8-49f3-8df8-897c4c68c9d1",
      "b832970d-ffce-4e10-8700-dbdaeb7e7108",
      "d5b2757f-324c-47f4-9790-11b8fcca1911",
      "57470dd6-4b33-4067-b203-d0c7d845dd87",
    ],
  },
};
export default lesson;
