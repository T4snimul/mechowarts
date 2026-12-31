import { arrow, box, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { condenserFlow, tidy, turbineFlow } from "./parts-thermo-a";

const cv = [
  box(230, 150, 220, 120, ["CV"], { part: "cv" }),
  arrow(60, 210, 226, 210, { part: "in", tone: "action" }),
  arrow(454, 210, 620, 210, { part: "out", tone: "action" }),
  arrow(340, 60, 340, 146, { part: "heat", tone: "action" }),
  arrow(340, 274, 340, 360, { part: "work", tone: "action" }),
  text(80, 180, "1", { part: "in" }),
  text(590, 180, "2", { part: "out" }),
  text(365, 100, "q", { part: "heat" }),
  text(365, 326, "w", { part: "work" }),
  text(340, 390, "steady flow", { part: "cv", small: true }),
];

const boiler = [
  box(230, 140, 220, 130, ["boiler"], { part: "boiler" }),
  arrow(60, 205, 226, 205, { part: "water", tone: "action" }),
  arrow(454, 205, 620, 205, { part: "steam", tone: "action" }),
  arrow(340, 340, 340, 274, { part: "heat", tone: "action" }),
  text(140, 175, "water", { part: "water" }),
  text(540, 175, "steam", { part: "steam" }),
  text(365, 310, "q", { part: "heat" }),
  text(160, 242, "h_1", { part: "water" }),
  text(530, 242, "h_2", { part: "steam" }),
];

const lesson: Lesson = {
  id: "steady-flow",
  course: "ME 1255",
  title: "The steady flow energy equation",
  topics: ["Steady flow energy Equation"],
  asked:
    "Finals and class tests both ask it often: 3 to 10 marks on the conditions of steady flow, the continuity equation, deriving the SFEE and applying it to a boiler or condenser.",
  recap: "write",
  stages: {
    cv: {
      label:
        "A control volume with fluid entering at station one, leaving at station two, heat q entering from above and work w leaving below.",
      draw: cv,
    },
    boiler: {
      label:
        "A boiler with feed water entering at enthalpy h one from the left, steam leaving at h two to the right, and heat q entering from below.",
      draw: boiler,
    },
    condenser: {
      label:
        "A condenser with steam entering at enthalpy h one from the left, water leaving at h two to the right, and heat going out below.",
      draw: condenserFlow,
    },
    turbine: {
      label:
        "A turbine with steam entering at enthalpy h one from the left, leaving at h two below, and a shaft giving work w to the right.",
      draw: turbineFlow,
    },
    terms: {
      head: ["Term", "Meaning"],
      rows: [
        ["$h = u + pv$", "Internal energy plus flow work"],
        ["$V^2/2$", "Kinetic energy per kilogram"],
        ["$g z$", "Potential energy per kilogram"],
        ["$q - w$", "Net heat in minus work out"],
      ],
    },
    write: {
      steps: [
        "Define flow, list the steady conditions",
        "Write continuity: $\\dot m = AV/v$",
        "Write the steady flow energy equation (SFEE) with $h = u + pv$ and the signs",
        "Drop negligible terms for a boiler, turbine or condenser",
        "Substitute with $V^2/2000$ and $gz/1000$ to get kJ/kg",
      ],
    },
  },
  scenes: [
    {
      id: "cv",
      title: "Steady flow and continuity",
      lines: [
        {
          say: "A flow process has mass crossing its boundary. In steady flow the mass flow rate in equals the mass flow rate out, with nothing stored inside.",
          cue: "cv:cv",
        },
        {
          say: "The conditions are constant mass flow rate, no change with time, uniform properties at inlet and exit, and no energy stored inside.",
          cue: "cv:in,out",
        },
        {
          say: "Continuity says mass flow rate equals density times area times velocity, or area times velocity over specific volume.",
          cue: "cv:in,out",
          formula: "\\dot m = \\rho A V = \\dfrac{AV}{v}",
        },
        {
          say: "For the energy balance, energy enters with the fluid at station one and leaves at station two.",
          cue: "cv:in,out",
          formula: "e_1 = u_1 + p_1v_1 + \\dfrac{V_1^2}{2} + gz_1",
        },
        {
          say: "Write q minus w equals change in enthalpy plus change in kinetic energy plus change in potential energy.",
          cue: "cv:heat,work",
          formula: "q - w = \\Delta h + \\Delta KE + \\Delta PE",
        },
        {
          say: "With velocity in metres per second, divide the velocity squared term by two thousand to get kilojoules per kilogram.",
          cue: "cv:in,out",
          formula: "\\Delta KE = \\dfrac{V_2^2 - V_1^2}{2000}",
        },
      ],
      stop: {
        question: "Which condition must hold in a steady flow process?",
        choices: [
          "Properties are uniform at each inlet and exit section",
          "Mass accumulates inside the device with time",
          "Heat transfer must be zero",
          "Shaft work must be zero",
        ],
        answer: 0,
        because:
          "Steady flow means no change with time and no storage, so the mass flow rate and the state at each section stay fixed.",
      },
    },
    {
      id: "boiler",
      title: "Boilers, condensers and turbines",
      lines: [
        {
          say: "Apply the energy equation to a boiler. No shaft work is done, and changes in kinetic and potential energy are negligible.",
          cue: "boiler:boiler",
        },
        {
          say: "So the heat supplied per kilogram equals enthalpy of steam out minus enthalpy of feed water in.",
          cue: "boiler:heat,steam,water",
          formula: "q = h_2 - h_1",
        },
        {
          say: "For a condenser, w is zero too. Heat leaves the steam, so h two is less than h one, and q is negative.",
          cue: "condenser:heat,steam,water,condenser",
          formula: "q = h_2 - h_1 < 0",
        },
        {
          say: "For a turbine with no heat loss, the work out per kilogram equals enthalpy drop from inlet to exit.",
          cue: "turbine:in,out,shaft,turbine",
          formula: "w = h_1 - h_2",
        },
      ],
      stop: {
        question:
          "In a boiler, feed water enters at 300 kJ/kg and steam leaves at 2900 kJ/kg. What is the heat supplied per kg?",
        say: "In a boiler, feed water enters at three hundred kilojoules per kilogram and steam leaves at two thousand nine hundred kilojoules per kilogram. What is the heat supplied per kilogram?",
        choices: ["2600 kJ/kg", "3200 kJ/kg", "−2600 kJ/kg", "2900 kJ/kg"],
        answer: 0,
        because: "$q = h_2 - h_1 = 2900 - 300 = 2600$ kJ/kg.",
      },
    },
    {
      id: "terms",
      title: "What each term means",
      lines: [
        {
          say: "Each term is energy per unit mass: q is heat added, w is work done, and h is enthalpy.",
          cue: "terms:1",
        },
        {
          say: "V squared over two is in joules per kilogram. So divide V squared by two thousand to get kilojoules per kilogram.",
          cue: "terms:2",
        },
        {
          say: "The potential term g z is in joules per kilogram too. Divide it by one thousand.",
          cue: "terms:3",
        },
        {
          say: "So heat in minus work out equals the gain in enthalpy, kinetic and potential energy, all in kilojoules per kilogram.",
          cue: "terms:4",
          formula: "q - w = \\Delta h + \\Delta KE + \\Delta PE",
        },
      ],
      stop: {
        question:
          "In the steady flow energy equation, which term combines internal energy with flow work?",
        choices: [
          "Enthalpy",
          "Kinetic energy",
          "Potential energy",
          "Shaft work",
        ],
        answer: 0,
        because:
          "Enthalpy is $h = u + pv$: internal energy plus the flow work needed to push the fluid across the boundary.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a flow process, then list the steady flow conditions: constant mass rate, no storage, uniform properties at each section.",
          cue: "write:1",
        },
        {
          say: "Write the continuity equation for inlet and exit, with area, velocity and specific volume.",
          cue: "write:2",
          formula: "\\dot m = \\dfrac{A_1V_1}{v_1} = \\dfrac{A_2V_2}{v_2}",
        },
        {
          say: "Write the steady flow energy equation with h equals u plus p v, and state the sign convention.",
          cue: "write:3",
          formula: "q - w = \\Delta h + \\Delta KE + \\Delta PE",
        },
        {
          say: "For a boiler, turbine or condenser, cross out the negligible terms before substituting.",
          cue: "write:4",
        },
        {
          say: "Remember to divide velocity squared by two thousand and g z by one thousand to get kilojoules per kilogram.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const h1 = rand.of([250, 300, 400]);
    const h2 = rand.of([2800, 2900, 3100]);
    const q = h2 - h1;

    const area = rand.of([0.05, 0.1, 0.2]);
    const vel = rand.of([10, 20, 30]);
    const sv = rand.of([0.5, 1, 2]);
    const mdot = (area * vel) / sv;

    const u = rand.of([400, 500, 800]);
    const p = rand.of([100, 200, 400]);
    const v = rand.of([0.2, 0.5, 1.0]);
    const h = u + p * v;

    // The same gas in all three: p over density is 120 at the inlet, 80 at the exit.
    const [pIn, rhoIn, pOut, rhoOut] = rand.of([
      [600, 5, 200, 2.5],
      [360, 3, 120, 1.5],
      [480, 4, 160, 2],
    ]);
    const [fast, kinetic] = rand.of([
      [200, 15],
      [300, 40],
    ]);
    const lost = rand.of([5, 10, 20]);

    return [
      number(
        `Feed water enters a boiler at ${h1} kJ/kg and steam leaves at ${h2} kJ/kg. Neglect kinetic and potential energy and shaft work. Find the heat supplied per kg in kJ/kg.`,
        q,
        "kJ/kg",
        `For a boiler, $q = h_2 - h_1 = ${h2} - ${h1} = ${q}$ kJ/kg.`,
      ),
      number(
        `Fluid flows at ${vel} m/s through a pipe of area ${area} m². Its specific volume is ${sv} m³/kg. Find the mass flow rate in kg/s.`,
        mdot,
        "kg/s",
        `$\\dot m = AV/v = ${area} \\times ${vel} / ${sv} = ${tidy(mdot, 2)}$ kg/s.`,
      ),
      number(
        `A fluid has internal energy ${u} kJ/kg, pressure ${p} kPa and specific volume ${v} m³/kg. Find its enthalpy in kJ/kg.`,
        h,
        "kJ/kg",
        `$h = u + pv = ${u} + ${p} \\times ${v} = ${tidy(h, 2)}$ kJ/kg.`,
      ),
      choice(
        rand,
        "Which is the continuity equation for steady flow?",
        [
          "Mass flow rate equals area times velocity over specific volume",
          "Mass flow rate equals area times specific volume over velocity",
          "Mass flow rate equals velocity over area times specific volume",
          "Mass flow rate equals pressure times area times velocity",
        ],
        "Density is one over specific volume, so $\\dot m = \\rho AV = AV/v$.",
      ),
      number(
        `A gas enters a machine at ${pIn} kPa, ${rhoIn} kg/m³ and 100 m/s, and leaves at ${pOut} kPa, ${rhoOut} kg/m³ and ${fast} m/s. Its internal energy falls by 100 kJ/kg and it loses ${lost} kJ/kg of heat. The height stays the same. How much work does each kilogram do?`,
        140 - lost - kinetic,
        "kJ/kg",
        `$p_1v_1 = ${pIn}/${rhoIn} = 120$ and $p_2v_2 = ${pOut}/${rhoOut} = 80$, so $\\Delta h = -100 - 40 = -140$ kJ/kg. $\\Delta KE = (${fast}^2 - 100^2)/2000 = ${kinetic}$ kJ/kg. So $w = q - \\Delta h - \\Delta KE = -${lost} + 140 - ${kinetic} = ${140 - lost - kinetic}$ kJ/kg.`,
      ),
      sort(
        rand,
        "Steady flow or non-steady flow?",
        {
          "Steady flow": [
            "Constant mass flow rate through a turbine",
            "Tank kept at constant level while draining and filling",
            "Water that runs through a pipe at constant speed",
          ],
          "Non-steady flow": [
            "Filling an empty tank",
            "Steam in a pipe while its valve opens",
            "Discharging a pressurised tank",
          ],
        },
        "Steady flow has no change with time and no storage inside. Filling and emptying change with time.",
      ),
      order(
        rand,
        "Derive the steady flow energy equation. Put the steps in order.",
        [
          "Take a control volume with inlet 1 and exit 2",
          "Add up the energy in: heat q, and u + pv, kinetic and potential energy at 1",
          "Set this equal to the energy out: work w, and the same four terms at 2",
          "Replace u + pv by h and rearrange to $q - w = \\Delta h + \\Delta KE + \\Delta PE$",
        ],
        "Energy in equals energy out for steady flow. Grouping u + pv at each section gives enthalpy.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "(a) Define a flow process and state the conditions for a steady flow process. (b) Derive the steady flow energy equation for an open system with an illustration. (c) Apply it to a boiler and show that the heat supplied raises the enthalpy of the fluid.",
      guide: [
        [1, "Flow process: fluid crosses the boundary of the control volume"],
        [
          2,
          "Conditions: constant mass flow rate, no accumulation with time, uniform properties at inlet and exit, steady heat and work",
        ],
        [1, "Continuity: $\\dot m = A_1V_1/v_1 = A_2V_2/v_2$"],
        [
          2,
          "Energy balance: $q + u_1 + p_1v_1 + V_1^2/2 + gz_1 = w + u_2 + p_2v_2 + V_2^2/2 + gz_2$; use $h = u + pv$ to get $q - w = \\Delta h + \\Delta KE + \\Delta PE$",
        ],
        [
          1,
          "Boiler: $w = 0$ and KE, PE changes are negligible, so $q = h_2 - h_1$: heat supplied increases enthalpy",
        ],
      ],
      figure: {
        label:
          "A control volume with fluid entering at station one, leaving at station two, heat q entering from above and work w leaving below.",
        draw: cv,
      },
    }),
    () => ({
      ask: "A steady flow system receives a fluid at 900 kJ/kg enthalpy, 100 m/s velocity and 20 m elevation. It leaves at 200 m/s and 120 m elevation. The fluid receives 90 kJ/kg of heat and delivers 150 kJ/kg of work. Taking g = 10 m/s², find the exit enthalpy in kJ/kg.",
      guide: [
        [
          1,
          "Write SFEE for unit mass: $q - w = (h_2 - h_1) + (V_2^2 - V_1^2)/2000 + g(z_2 - z_1)/1000$",
        ],
        [1, "Net heat minus work $= 90 - 150 = -60$ kJ/kg"],
        [1, "Kinetic change $= (200^2 - 100^2)/2000 = 15$ kJ/kg"],
        [1, "Potential change $= 10 \\times (120 - 20)/1000 = 1$ kJ/kg"],
        [
          1,
          "Then $-60 = (h_2 - 900) + 15 + 1$, so $h_2 = 900 - 76 = 824$ kJ/kg",
        ],
      ],
      figure: {
        label:
          "A control volume with fluid entering at station one, leaving at station two, heat q entering from above and work w leaving below.",
        draw: cv,
      },
    }),
  ],
  past: {
    test: [
      "144a02b6-80e8-4c1f-a5ad-a67f399e16d1",
      "21820432-fd11-4793-9ec0-0b10bbed5d8e",
      "78b8951a-4d46-4181-beae-e52da764f97c",
      "875e0868-6a42-4a25-b3cb-89659a48118c",
    ],
    final: [
      "2686afa8-7cd2-4c41-9813-d95a50d3711b",
      "59ff83f6-4673-4052-86a8-237f99223fde",
      "701893ab-b934-42f3-839c-4cefec571d9f",
      "d36b22fc-4e62-459f-ae12-f3efa98d31ae",
    ],
  },
};
export default lesson;
