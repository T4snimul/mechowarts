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
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { run, trace, type Points } from "./parts-me1255-b";
import { tidy } from "./parts-thermo-a";

const teal = (part: string): Look => ({ part, tone: "action" });

/** An indicator diagram, with volumes from 1 to 7 and pressures in bar. */
const squeeze: Points = Array.from({ length: 30 }, (_, i) => {
  const v = 7 - (i / 29) * 5.7;
  return [v, 1.6 * (7 / v) ** 1.3];
});
const burn: Points = [
  [1.12, 19],
  [1.02, 24],
  [1.03, 32],
  [1.14, 38],
  [1.3, 40],
  [1.5, 38.5],
];
const push: Points = Array.from({ length: 30 }, (_, i) => {
  const v = 1.7 + (i / 29) * 4.5;
  return [v, 36 * (1.7 / v) ** 1.25];
});
const drop: Points = [
  [6.5, 6],
  [6.8, 4],
  [7, 1.6],
];
const loop = [...squeeze, ...burn, ...push, ...drop];
/** The mean height: the area of the loop over its length. */
const mean =
  Math.abs(
    loop.reduce((sum, [v, p], i) => {
      const [v2, p2] = loop[(i + 1) % loop.length];
      return sum + (v2 - v) * ((p + p2) / 2);
    }, 0),
  ) / 6;
const sheet = {
  at: [80, 40, 540, 300] as [number, number, number, number],
  x: [0, 7.6] as [number, number],
  y: [0, 44] as [number, number],
};
const on = placeIn(sheet);
const put = (all: Points): Points => all.map(([v, p]) => on(v, p));
const indicator: Draw = [
  graph({ ...sheet, xName: "V", yName: "p" }),
  run(put(squeeze), teal("loop"), 0.5),
  trace(put([squeeze.at(-1)!, ...burn, push[0]]), teal("loop")),
  run(put(push), teal("loop"), 0.4),
  trace(put([push.at(-1)!, ...drop]), teal("loop")),
  trace(
    put([
      [1, 0],
      [1, mean],
      [7, mean],
      [7, 0],
    ]),
    {
      part: "mean",
      dashed: true,
    },
  ),
  text(on(5.8, mean)[0], on(5.8, mean)[1] - 64, "same area", { part: "mean" }),
  text(on(7, 0)[0] + 16, on(7, mean)[1], "p_m", { part: "mean", at: "start" }),
  text(on(3.3, 34)[0], on(3.3, 34)[1], "area a", { part: "loop" }),
  line(...on(1, 0), on(1, 0)[0], on(1, 0)[1] + 24, { part: "length" }),
  line(...on(7, 0), on(7, 0)[0], on(7, 0)[1] + 24, { part: "length" }),
  arrow(on(4, 0)[0], 356, on(7, 0)[0] - 3, 356, { part: "length" }),
  arrow(on(4, 0)[0], 356, on(1, 0)[0] + 3, 356, { part: "length" }),
  text(on(4, 0)[0], 384, "length l", { part: "length" }),
];

/** A rope over the brake drum: a dead load on one side, a spring on the other. */
const brake: Draw = [
  circle(300, 170, 100, [], { part: "drum" }),
  dot(300, 170, { part: "drum" }),
  path("M194 290V170A106 106 0 0 1 406 170V240", { part: "rope" }),
  arrow(300, 170, 300, 74, { part: "size", tone: "soft" }),
  text(316, 128, "R", { part: "size", at: "start" }),
  path("M240 197A66 66 0 0 1 262 116", teal("drum")),
  arrow(254, 122, 272, 110, teal("drum")),
  text(300, 236, "N rpm", { part: "drum" }),
  box(154, 290, 80, 64, "W", { part: "load", tone: "action" }),
  text(134, 322, "load", { part: "load", at: "end" }),
  path("M406 240l-14 8l28 14l-28 14l28 14l-28 14l28 14l-14 8V350M376 350h60", {
    part: "spring",
    tone: "action",
  }),
  text(446, 284, "S", { part: "spring", tone: "action", at: "start" }),
  text(446, 320, "spring balance", { part: "spring", at: "start" }),
];

/** The power on its way from the fuel to the shaft, for the example. */
const flow: Draw = [
  box(20, 60, 120, 260, ["fuel", "25.7"], { part: "fuel" }),
  arrow(140, 105, 256, 105, { part: "ip" }),
  box(260, 60, 130, 90, ["IP", "8.25"], { part: "ip", tone: "action" }),
  arrow(140, 250, 256, 250, { part: "lost" }),
  text(268, 236, "exhaust and", { part: "lost", at: "start", small: true }),
  text(268, 266, "cooling 17.4", { part: "lost", at: "start", small: true }),
  arrow(390, 105, 506, 105, { part: "bp" }),
  box(510, 60, 130, 90, ["BP", "6.60"], { part: "bp", tone: "action" }),
  arrow(450, 105, 450, 176, { part: "fp" }),
  text(466, 190, "friction 1.65", { part: "fp", at: "start", small: true }),
  text(340, 370, "all in kW"),
];

const lesson: Lesson = {
  id: "engine-performance",
  course: "ME 1255",
  title: "Indicated power, brake power and efficiency",
  topics: ["IC Engines"],
  asked:
    "In seven finals, for 2 to 4 marks, and in two class tests: a test of an engine with numbers. Find indicated and brake power, the efficiencies and the fuel for each kilowatt hour.",
  recap: "write",
  stages: {
    indicator: {
      label:
        "An indicator diagram, the measured pressure against the volume in a real cylinder. It is a rounded loop with a peak on the left. A dashed rectangle of the same length and the same area has the height PM, the mean effective pressure.",
      draw: indicator,
    },
    brake: {
      label:
        "A rope brake. A rope lies over the drum of the engine. On the left hangs a dead load W, and on the right it is held by a spring balance that shows S. The drum turns clockwise, so it drags the rope away from the load.",
      draw: brake,
    },
    flow: {
      label:
        "The power on its way. The fuel brings 25.7 kilowatts. 8.25 become indicated power, and the other 17.4 leave with exhaust and cooling. Friction takes 1.65, and 6.60 arrive as brake power.",
      draw: flow,
    },
    numbers: {
      head: ["Measured", ""],
      rows: [
        ["Bore, stroke", "100 mm, 120 mm"],
        ["$p_m$, speed", "7 bar, 1500 rpm"],
        ["Dead load, spring", "150 N, 30 N"],
        ["Effective drum diameter", "0.7 m"],
        ["Fuel", "2.2 kg/h of 42 000 kJ/kg"],
      ],
    },
    write: {
      steps: [
        "$p_m = \\dfrac{\\text{area}}{\\text{length}} \\times \\text{spring scale}$",
        "$IP = \\dfrac{100\\,K\\,p_m\\,L\\,A\\,n}{60}$ kW, $n = N/2$ for four strokes",
        "$BP = \\dfrac{(W - S)\\,\\pi D N}{60}$ W, or $\\dfrac{2\\pi N T}{60}$",
        "$\\eta_m = BP/IP$",
        "$\\eta_{bth} = \\dfrac{3600\\,BP}{\\dot m_f\\,CV}$ and $bsfc = \\dfrac{\\dot m_f}{BP}$",
      ],
    },
  },
  scenes: [
    {
      id: "pressure",
      title: "One mean pressure",
      lines: [
        {
          say: "How strong is an engine? An indicator draws the real pressure in the cylinder while the piston moves. The area of this loop is the work.",
          cue: "indicator:loop",
        },
        {
          say: "The pressure changes all the time. So we ask: which steady pressure would give the same area? That is the mean effective pressure.",
          cue: "indicator:mean,loop",
        },
        {
          say: "Measure the area, divide by the length, and multiply by the spring scale. The scale says how many bar one millimetre means.",
          cue: "indicator:loop,length",
          formula: "p_m = \\dfrac{a}{l} \\times s",
        },
      ],
      stop: {
        question:
          "An indicator diagram has an area of 400 mm² and a length of 50 mm. The spring scale is 0.9 bar/mm. What is $p_m$?",
        say: "An indicator diagram has an area of four hundred square millimetres and a length of fifty millimetres. The spring scale is nought point nine bar per millimetre. What is the mean effective pressure?",
        choices: ["7.2 bar", "8 bar", "8.9 bar", "360 bar"],
        answer: 0,
        because:
          "$p_m = \\dfrac{400}{50} \\times 0.9 = 8 \\times 0.9 = 7.2$ bar.",
      },
    },
    {
      id: "indicated",
      title: "Indicated power",
      lines: [
        {
          say: "Force is pressure times piston area. Times the stroke, that is the work of one power stroke. Times their number per second, it is power.",
          cue: "indicator:mean",
          formula: "IP = \\dfrac{100\\,K\\,p_m\\,L\\,A\\,n}{60}\\text{ kW}",
        },
        {
          say: "K is the number of cylinders. The pressure goes in as bar, and the hundred turns bar into kilonewtons per square metre.",
          cue: "indicator:mean",
        },
        {
          say: "Small n counts the power strokes per minute. With four strokes it is half the speed. With two strokes it is the speed itself.",
          cue: "indicator:loop",
          formula: "n = \\dfrac{N}{2} \\text{ or } n = N",
        },
      ],
    },
    {
      id: "brake",
      title: "Brake power",
      lines: [
        {
          say: "Friction in the engine eats a part. What arrives at the shaft is the brake power, and we measure it with a brake.",
          cue: "brake:drum",
          formula: "",
        },
        {
          say: "A rope lies over a drum on the shaft. A dead load pulls at one end, and a spring balance holds the other.",
          cue: "brake:rope,load,spring",
        },
        {
          say: "The spring helps to hold, so only the difference brakes the drum. Times the radius, it is the torque.",
          cue: "brake:load,spring,size",
          formula: "T = (W - S)\\,R",
        },
        {
          say: "Torque times angular speed is the brake power. If the rope is thick, add its diameter to that of the drum.",
          cue: "brake:drum,size",
          formula: "BP = \\dfrac{2\\pi N T}{60}\\text{ W}",
        },
      ],
      stop: {
        question:
          "A drum with $R$ = 0.5 m carries a dead load of 260 N, and the spring shows 60 N. What is the torque?",
        say: "A drum with a radius of half a metre carries a dead load of two hundred and sixty newtons, and the spring shows sixty newtons. What is the torque?",
        choices: ["130 N m", "160 N m", "100 N m", "200 N m"],
        answer: 2,
        because:
          "$(260 - 60) \\times 0.5 = 100$ N m. The spring pull is subtracted.",
      },
    },
    {
      id: "example",
      title: "One test",
      lines: [
        {
          say: "Here is a test of a four stroke engine with one cylinder. Seven bar on this piston are a force of five and a half kilonewtons.",
          cue: "numbers:2",
          formula: "700 \\times 0.00785 = 5.50\\text{ kN}",
        },
        {
          say: "Times the stroke, and times twelve and a half power strokes in a second, it is the indicated power.",
          cue: "numbers:2",
          formula: "5.50 \\times 0.12 \\times 12.5 = 8.25\\text{ kW}",
        },
        {
          say: "Then the brake power, with one hundred and twenty newtons on the drum.",
          cue: "numbers:4",
          formula:
            "\\dfrac{120\\,\\pi \\times 0.7 \\times 1500}{60} = 6597\\text{ W}",
        },
        {
          say: "The mechanical efficiency compares the two. A fifth is lost in friction.",
          cue: "flow:ip,bp,fp",
          formula: "\\eta_m = \\dfrac{BP}{IP} = \\dfrac{6.60}{8.25} = 80\\%",
        },
        {
          say: "The brake thermal efficiency compares the shaft with the fuel.",
          cue: "flow:fuel,bp",
          formula: "\\eta_{bth} = \\dfrac{6.60}{25.7} = 25.7\\%",
        },
        {
          say: "And the fuel for one kilowatt hour is a third of a kilogram. This is the brake specific fuel consumption.",
          cue: "flow:fuel,bp",
          formula:
            "bsfc = \\dfrac{2.2}{6.60} = 0.333\\ \\tfrac{\\text{kg}}{\\text{kWh}}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First the mean effective pressure from the diagram.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Then the indicated power. Check: two or four strokes? How many cylinders?",
          cue: "write:2",
        },
        {
          say: "The brake power comes from the brake: load minus spring, or the torque.",
          cue: "write:3",
        },
        {
          say: "Then the ratios. Mechanical: brake over indicated. Thermal: power over the heat of the fuel.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const area = rand.of([360, 390, 450, 480]);
    const length = rand.of([50, 60, 65]);
    const scale = rand.of([0.8, 1, 1.2]);
    const bore = rand.of([90, 110, 120]);
    const stroke = rand.of([130, 140, 160]);
    const pm = rand.of([5, 6, 7, 8]);
    const rpm = rand.of([600, 800, 1200]);
    const A = (Math.PI / 4) * (bore / 1000) ** 2;
    const ip = (100 * pm * (stroke / 1000) * A * rpm) / 120;
    const load = rand.of([180, 220, 250, 300]);
    const spring = rand.of([20, 30, 40]);
    const drum = rand.of([0.6, 0.8, 1]);
    const turns = rand.of([400, 500, 600]);
    const bp = ((load - spring) * Math.PI * drum * turns) / 60 / 1000;
    const [out, friction] = rand.of([
      [6, 1.5],
      [9, 2],
      [12, 4],
      [15, 3],
    ]);
    const [power, fuel] = rand.of([
      [5, 1.6],
      [10, 3],
      [18, 4.8],
      [22, 6],
    ]);
    const arm = rand.of([0.6, 0.8, 1.2]);
    const force = rand.of([250, 400, 500]);
    return [
      number(
        `An indicator diagram has an area of ${area} mm² and a length of ${length} mm. The spring scale is ${scale} bar/mm. What is the mean effective pressure, in bar?`,
        (area / length) * scale,
        "bar",
        `$p_m = \\dfrac{${area}}{${length}} \\times ${scale} = ${tidy((area / length) * scale, 2)}$ bar.`,
      ),
      number(
        `A four stroke engine with one cylinder has a bore of ${bore} mm and a stroke of ${stroke} mm. Its mean effective pressure is ${pm} bar at ${rpm} rpm. What is the indicated power, in kW?`,
        ip,
        "kW",
        `$A = ${tidy(A, 5)}$ m² and $n = ${rpm}/2 = ${rpm / 2}$. So $IP = \\dfrac{100 \\times ${pm} \\times ${stroke / 1000} \\times ${tidy(A, 5)} \\times ${rpm / 2}}{60} = ${tidy(ip, 2)}$ kW.`,
      ),
      number(
        `A rope brake has an effective drum diameter of ${drum} m. The dead load is ${load} N, the spring balance shows ${spring} N, and the engine runs at ${turns} rpm. What is the brake power, in kW?`,
        bp,
        "kW",
        `$BP = \\dfrac{(${load} - ${spring}) \\times \\pi \\times ${drum} \\times ${turns}}{60} = ${tidy(bp * 1000, 0)}$ W $= ${tidy(bp, 2)}$ kW.`,
      ),
      number(
        `The brake power of an engine is ${out} kW, and ${friction} kW are lost in friction. What is its mechanical efficiency, in percent?`,
        (100 * out) / (out + friction),
        "%",
        `$IP = ${out} + ${friction} = ${out + friction}$ kW, so $\\eta_m = ${out}/${out + friction} = ${tidy((100 * out) / (out + friction))}$%.`,
      ),
      number(
        `An engine with a brake power of ${power} kW burns ${fuel} kg of oil per hour. The oil gives 42 000 kJ/kg. What is the brake thermal efficiency, in percent?`,
        (100 * 3600 * power) / (fuel * 42000),
        "%",
        `The oil brings $${fuel} \\times 42000/3600 = ${tidy((fuel * 42000) / 3600, 2)}$ kW. So $\\eta = ${power}/${tidy((fuel * 42000) / 3600, 2)} = ${tidy((100 * 3600 * power) / (fuel * 42000))}$%.`,
      ),
      number(
        `A brake arm of ${arm} m carries a load of ${force} N, while the engine runs at ${rpm} rpm. What is the brake power, in kW?`,
        (2 * Math.PI * rpm * arm * force) / 60000,
        "kW",
        `$T = ${force} \\times ${arm} = ${tidy(force * arm)}$ N m, and $BP = \\dfrac{2\\pi \\times ${rpm} \\times ${tidy(force * arm)}}{60} = ${tidy((2 * Math.PI * rpm * arm * force) / 60, 0)}$ W, or ${tidy((2 * Math.PI * rpm * arm * force) / 60000, 2)} kW.`,
      ),
      sort(
        rand,
        "Which powers does each ratio compare?",
        {
          "Brake and indicated power": ["Mechanical efficiency"],
          "Brake power and fuel": [
            "Brake thermal efficiency",
            "Brake specific fuel consumption",
          ],
          "Indicated power and fuel": ["Indicated thermal efficiency"],
        },
        "The name says which power stands on top: brake or indicated. Thermal and fuel mean that the fuel is in it.",
      ),
      order(
        rand,
        "Sort these for a running engine, the biggest power first.",
        ["Heat of the fuel per second", "Indicated power", "Brake power"],
        "Exhaust and cooling take their part first, and then friction.",
      ),
      choice(
        rand,
        "Two engines have the same bore, stroke, speed and mean pressure. One has two strokes, the other four. How do their indicated powers compare?",
        [
          "The two stroke engine has twice as much",
          "The four stroke engine has twice as much",
          "Both have the same",
          "The two stroke engine has four times as much",
        ],
        "$n = N$ with two strokes and $n = N/2$ with four. Everything else in the formula is the same.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [d, stroke, area, length, scale, rpm, load, spring, drum, fuel] =
        rand.of([
          [110, 140, 390, 60, 1, 500, 180, 20, 0.7, 1.05],
          [120, 160, 450, 60, 0.9, 420, 220, 30, 0.8, 1.1],
          [110, 150, 480, 64, 0.8, 480, 160, 20, 0.75, 0.8],
        ] as const);
      const pm = tidy((area / length) * scale, 2);
      const A = tidy((Math.PI / 4) * (d / 1000) ** 2, 5);
      const ip = tidy((100 * pm * (stroke / 1000) * A * (rpm / 2)) / 60, 2);
      const bp = tidy(((load - spring) * Math.PI * drum * rpm) / 60000, 2);
      const heat = tidy((fuel * 42000) / 3600, 2);
      return {
        ask: `A four stroke oil engine with one cylinder was tested with a rope brake. Bore ${d} mm, stroke ${stroke} mm, speed ${rpm} rpm. Indicator diagram: area ${area} mm², length ${length} mm, spring scale ${scale} bar/mm. Dead load ${load} N, spring balance ${spring} N, effective drum diameter ${drum} m. Fuel: ${fuel} kg/h with 42 000 kJ/kg. Find the indicated power, the brake power, the mechanical efficiency, the brake thermal efficiency and the brake specific fuel consumption.`,
        guide: [
          [
            1,
            `$p_m = \\dfrac{${area}}{${length}} \\times ${scale} = ${pm}$ bar and $A = ${A}$ m², so $IP = \\dfrac{100 \\times ${pm} \\times ${stroke / 1000} \\times ${A} \\times ${rpm / 2}}{60} = ${ip}$ kW`,
          ],
          [
            1,
            `$BP = \\dfrac{(${load} - ${spring})\\,\\pi \\times ${drum} \\times ${rpm}}{60} = ${bp}$ kW`,
          ],
          [1, `$\\eta_m = ${bp}/${ip} = ${tidy((100 * bp) / ip)}$%`],
          [
            1,
            `Fuel: ${heat} kW, so $\\eta_{bth} = ${bp}/${heat} = ${tidy((100 * bp) / heat)}$% and $bsfc = ${fuel}/${bp} = ${tidy(fuel / bp, 3)}$ kg/kWh`,
          ],
        ],
        figure: {
          label:
            "A rope brake: a rope over the drum with the dead load W on one side and a spring balance S on the other.",
          draw: brake,
        },
      };
    },
    (rand) => {
      const [bp, mech, fuel, cv] = rand.of([
        [18, 80, 5.2, 42000],
        [24, 75, 7, 42000],
        [15, 80, 5, 36000],
      ]);
      const heat = tidy((fuel * cv) / 3600, 2);
      const ip = tidy((bp * 100) / mech, 2);
      return {
        ask: `An engine gives a brake power of ${bp} kW with a mechanical efficiency of ${mech}%. It burns ${fuel} kg of oil per hour, and the oil gives ${cv} kJ/kg. Find the indicated thermal efficiency, the brake thermal efficiency and the specific fuel consumption for the brake power.`,
        guide: [
          [
            1,
            `Heat of the oil: $${fuel} \\times ${cv}/3600 = ${heat}$ kW, and $IP = ${bp}/${mech / 100} = ${ip}$ kW`,
          ],
          [1, `Indicated: $${ip}/${heat} = ${tidy((100 * ip) / heat)}$%`],
          [1, `Brake: $${bp}/${heat} = ${tidy((100 * bp) / heat)}$%`],
          [1, `$bsfc = ${fuel}/${bp} = ${tidy(fuel / bp, 3)}$ kg/kWh`],
        ],
      };
    },
  ],
  past: {
    test: ["2b714872-fcd2-4616-9399-7a872fd52128"],
    final: [
      "abc1b887-305b-49d9-b2df-93f9210fd93d",
      "3d6669b3-5f0d-4008-996b-49374a3ea682",
      "f250c1ef-8baf-45f0-becc-f94cde307cb5",
      "34dfd3af-2042-47b9-a3d1-29f6f3f2309f",
      "5da19e4a-d3a4-4cf4-a28f-f83b46ba6740",
    ],
  },
};
export default lesson;
