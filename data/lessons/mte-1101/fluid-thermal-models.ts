import { arrow, dot, graph, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { flow } from "./parts-mte-a";
import { cut, drainedTank, tidy } from "./parts-mte1101-b";

const tank = drainedTank(180);

/** Heat goes through a wall from the warm side to the cold one. */
const wall = [
  cut(290, 60, 100, 270, { part: "wall" }),
  [120, 200, 280].map((y) =>
    flow(200, y, 480, y, { part: "heat", tone: "action" }),
  ),
  text(110, 120, "T_1", { part: "sides" }),
  text(110, 170, "warm", { part: "sides" }),
  text(570, 120, "T_2", { part: "sides" }),
  text(570, 170, "cold", { part: "sides" }),
  text(510, 240, "q", { part: "heat", tone: "action" }),
  arrow(340, 360, 292, 360, { part: "wall" }),
  arrow(340, 360, 388, 360, { part: "wall" }),
  text(340, 392, "L", { part: "wall" }),
];

/** A thermometer in a hot liquid, with the heat that flows into it. */
const thermometer = [
  path("M130 130V390H550V130", { part: "liquid" }),
  path("M130 170H308M372 170H550", { part: "liquid" }),
  path("M316 60a24 24 0 0 1 48 0V262a50 50 0 1 1 -48 0Z", { part: "bulb" }),
  path("M340 190V280", { part: "bulb", tone: "action" }),
  dot(340, 280, { part: "bulb", tone: "action" }),
  text(340, 316, "T", { part: "bulb", tone: "action" }),
  text(190, 230, "T_L", { part: "liquid" }),
  flow(200, 306, 282, 306, { part: "heat", tone: "action" }),
  flow(480, 306, 398, 306, { part: "heat", tone: "action" }),
  text(174, 306, "q", { part: "heat", tone: "action" }),
  text(506, 306, "q", { part: "heat", tone: "action" }),
  text(400, 60, "glass: R", { part: "glass", at: "start" }),
  line(396, 66, 366, 78, { part: "glass" }),
];

const lesson: Lesson = {
  id: "fluid-thermal-models",
  course: "MTE 1101",
  title: "Models of tanks and of heat",
  topics: ["Fluid and Thermal systems"],
  asked:
    "No question of the bank asks for it alone, so learn it to the depth of 3 to 5 marks. The building blocks of a model are asked every year, and resistance and capacitance belong to them.",
  recap: "write",
  stages: {
    tank: {
      label:
        "A tank with the area A. Water flows in with q1 from above. The level is h, and q2 leaves through a valve R at the bottom.",
      draw: tank,
    },
    twins: {
      head: ["Circuit", "Tank", "Heat"],
      rows: [
        ["voltage $V$", "pressure $p$", "temperature $T$"],
        ["current $i$", "flow $q$ in m³/s", "heat flow $q$ in W"],
        ["resistor $R$", "valve, thin pipe", "wall, glass"],
        ["capacitor $C$", "wide tank", "hot body"],
      ],
    },
    curve: {
      label:
        "The level or the temperature climbs quickly at first and then slower. After one time constant it has covered 63 percent of the way.",
      draw: [
        graph({
          at: [80, 50, 520, 290],
          x: [0, 5],
          y: [0, 1.15],
          xName: "time",
          yName: "h or T",
          curves: [
            { f: () => 1, part: "end", dashed: true },
            { f: (t) => 1 - Math.exp(-t), part: "curve", tone: "action" },
          ],
        }),
        path("M184 340V180.6H80", { part: "tau", dashed: true }),
        dot(184, 180.6, { part: "tau", tone: "action" }),
        text(208, 196, "63 %", { part: "tau", tone: "action", at: "start" }),
        text(184, 370, "τ", { part: "tau" }),
        text(470, 118, "end value", { part: "end" }),
      ],
    },
    wall: {
      label:
        "A wall of the thickness L. Heat q flows from the warm side with T1 to the cold side with T2.",
      draw: wall,
    },
    thermometer: {
      label:
        "A thermometer in a hot liquid with the temperature T L. Heat flows through the glass R into the bulb, which has the temperature T.",
      draw: thermometer,
    },
    write: {
      steps: [
        "Resistance: difference = $R \\times$ flow",
        "Capacitance: flow in − flow out = $C \\times$ change per second",
        "Tank: $A\\dfrac{dh}{dt} + \\dfrac{\\rho g}{R}h = q_1$",
        "Thermometer: $RC\\dfrac{dT}{dt} + T = T_L$",
        "Both are first order: 63 % of the way after $\\tau$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Why does the level stop?",
      lines: [
        {
          say: "Let water run into a tank that has an open valve at its bottom. The level rises, but after a while it stands still. Why?",
          cue: "tank:in,level,out",
        },
        {
          say: "The higher the water, the harder it presses, and the more runs out. At one height, as much leaves as comes in.",
          cue: "tank:level,out",
        },
        {
          say: "You know this story from a capacitor that is charged through a resistor. Only the names are new.",
          cue: "twins:2",
        },
        {
          say: "Something resists the flow, and something stores what has arrived. Find these two, and you have the model.",
          cue: "twins",
        },
      ],
    },
    {
      id: "fluid",
      title: "The tank",
      lines: [
        {
          say: "A valve resists. To push a flow q through it, you need a difference of pressure.",
          cue: "tank:out",
          formula: "p_1 - p_2 = R\\,q",
        },
        {
          say: "Here it is the pressure of the water above the valve. So we know what runs out.",
          cue: "tank:level,out",
          formula: "q_2 = \\dfrac{\\rho g h}{R}",
        },
        {
          say: "The tank stores. What comes in and doesn't leave makes the level rise. A wide tank rises slowly.",
          cue: "tank:in,out,area,level",
          formula: "q_1 - q_2 = A\\,\\dfrac{dh}{dt}",
        },
        {
          say: "Put the second line into the third, and the model is ready.",
          cue: "tank",
          formula: "A\\,\\dfrac{dh}{dt} + \\dfrac{\\rho g}{R}\\,h = q_1",
        },
        {
          say: "At the end nothing changes any more. So leave out the derivative, and you have the final level.",
          cue: "tank:level",
          formula: "h = \\dfrac{R\\,q_1}{\\rho g}",
        },
      ],
      stop: {
        question:
          "You close the valve a little, so that its $R$ becomes twice as big. The inflow stays the same. What happens to the final level?",
        say: "You close the valve a little, so that its resistance becomes twice as big. The inflow stays the same. What happens to the final level?",
        choices: [
          "It becomes half as high",
          "It stays, because the inflow is the same",
          "It becomes twice as high",
          "It rises for ever",
        ],
        answer: 2,
        because:
          "The same flow has to leave through a valve that resists twice as much. That needs twice the pressure, so twice the level.",
      },
    },
    {
      id: "heat",
      title: "Heat does the same",
      lines: [
        {
          say: "Heat flows when there is a difference of temperature. A thick wall resists more, and a large one less.",
          cue: "wall",
          formula: "q = \\dfrac{T_1 - T_2}{R}, \\quad R = \\dfrac{L}{k\\,A}",
        },
        {
          say: "A body stores heat. Its capacitance is its mass times its specific heat.",
          cue: "thermometer:bulb,heat",
          formula: "q = C\\,\\dfrac{dT}{dt}, \\quad C = m\\,c",
        },
        {
          say: "So take a thermometer in a hot liquid. Heat comes in through the glass, and warms the bulb.",
          cue: "thermometer",
          formula: "\\dfrac{T_L - T}{R} = C\\,\\dfrac{dT}{dt}",
        },
        {
          say: "Sort it, and you see the equation of the capacitor again.",
          cue: "thermometer:liquid,bulb",
          formula: "RC\\,\\dfrac{dT}{dt} + T = T_L",
        },
      ],
      stop: {
        question:
          "One thermometer gets a thicker glass. What changes, when you put it into the same hot water?",
        choices: [
          "It shows a lower value, even after a long time",
          "It shows the same value in the end, but later",
          "It shows the same value, and sooner",
          "Nothing at all changes",
        ],
        answer: 1,
        because:
          "$R$ is bigger, so $\\tau = RC$ is bigger. But the end is the same, because heat flows until $T = T_L$.",
      },
    },
    {
      id: "curve",
      title: "One curve for all",
      lines: [
        {
          say: "Both equations have one derivative. So both follow the same curve: fast at first, then slower and slower.",
          cue: "curve:curve,end",
          formula: "y = y_{end}\\left(1 - e^{-t/\\tau}\\right)",
        },
        {
          say: "After one time constant it has gone sixty three percent of the way. For the tank, tau is the area times R over rho g.",
          text: "After one time constant it has gone 63 % of the way. For the tank, $\\tau$ is the area times $R$ over $\\rho g$.",
          cue: "curve:tau,curve",
          formula:
            "\\tau_{tank} = \\dfrac{A\\,R}{\\rho g}, \\quad \\tau_{heat} = R\\,C",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the system, and mark what flows, what resists and what stores.",
          cue: "write:1",
        },
        {
          say: "Write the balance: flow in minus flow out is what is stored in each second.",
          cue: "write:2",
        },
        {
          say: "For a tank, put in the outflow through the valve.",
          cue: "write:3",
        },
        {
          say: "For heat, put in the difference of temperature over R.",
          cue: "write:4",
        },
        {
          say: "Then give the final value and the time constant.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const area = rand.of([0.5, 1, 2]);
    const per = rand.of([0.002, 0.004, 0.005]);
    const level = rand.of([1.5, 2, 2.5]);
    const inflow = per * level;
    const warm = rand.of([20, 22, 25]);
    const cold = rand.of([4, 6, 10]);
    const thick = rand.of([0.1, 0.2, 0.25]);
    const wide = rand.of([10, 12, 20]);
    const k = rand.of([0.5, 0.8]);
    const r = rand.of([2, 4, 5]);
    const c = rand.of([1.5, 2, 3]);
    const start = rand.of([10, 20]);
    const hot = rand.of([60, 80, 90]);
    const resist = thick / (k * wide);
    return [
      number(
        `Water runs into a tank with ${tidy(inflow * 1000)} litres per second. Through its valve, ${per * 1000} litres per second run out for each metre of level. At which level does the water stand still, in m?`,
        level,
        "m",
        `Outflow equals inflow: $${per * 1000}\\,h = ${tidy(inflow * 1000)}$, so $h = ${level}$ m.`,
      ),
      number(
        `A tank of ${area} m² loses ${per} m³/s for each metre of its level. So $${area}\\,\\dfrac{dh}{dt} + ${per}\\,h = q_1$. How big is its time constant in s?`,
        area / per,
        "s",
        `Divide by ${per}, so that $h$ stands alone: $\\tau = \\dfrac{${area}}{${per}} = ${tidy(area / per)}$ s.`,
      ),
      number(
        `A wall of ${wide} m² is ${thick} m thick, and its conductivity is $k = ${k}$ W/(m K). It is ${warm} °C on one side and ${cold} °C on the other. How many watts flow through it?`,
        (warm - cold) / resist,
        "W",
        `$R = \\dfrac{L}{kA} = \\dfrac{${thick}}{${k} \\times ${wide}} = ${tidy(resist)}$ K/W. Then $q = \\dfrac{${warm} - ${cold}}{${tidy(resist)}} = ${tidy((warm - cold) / resist, 3)}$ W.`,
      ),
      number(
        `The glass of a thermometer has $R = ${r}$ K/W, and its bulb has $C = ${c}$ J/K. It is at ${start} °C and comes into water of ${hot} °C. What does it show after one time constant ($${r * c}$ s), in °C?`,
        start + (1 - Math.exp(-1)) * (hot - start),
        "°C",
        `After $\\tau = RC$ it has gone 63.2 % of the way: $${start} + 0.632 \\times ${hot - start} = ${tidy(start + 0.632 * (hot - start), 3)}$ °C.`,
      ),
      sort(
        rand,
        "Does it work like a resistor or like a capacitor?",
        {
          Resistor: [
            "A half closed valve",
            "The glass of a bulb",
            "A brick wall",
          ],
          Capacitor: ["A wide water tank", "A heavy block of hot iron"],
        },
        "Valves and walls hold back a flow. Tanks and warm bodies store what has come in.",
      ),
      choice(
        rand,
        "Two tanks have the same valve and the same inflow. One is three times as wide in area. What is different?",
        [
          "It needs three times as long, but ends at the same level",
          "It ends at a third of the level, in the same time",
          "It ends at three times the level",
          "Nothing, because the valves are the same",
        ],
        "The final level $Rq/(\\rho g)$ has no area in it. The time constant $AR/(\\rho g)$ has.",
      ),
      order(
        rand,
        "Find the model of a tank with a valve. Put the steps in order.",
        [
          "Mark the inflow, the outflow and the level",
          "Write inflow minus outflow as $A\\,dh/dt$",
          "Replace the outflow by $\\rho g h/R$",
          "Bring the level to one side",
          "Leave out the derivative to find the final level",
        ],
        "The balance comes first. The outflow can only be replaced once it stands in an equation.",
      ),
    ];
  },
  written: [
    (rand) => {
      const area = rand.of([1.5, 3]);
      const r = rand.of([1.5e6, 2e6]);
      const q = rand.of([0.008, 0.01]);
      const h = (r * q) / 9810;
      const tau = (area * r) / 9810;
      return {
        ask: `Water flows with $q_1$ into a tank of the area ${area} m². At its bottom it leaves through a valve with the hydraulic resistance $R = ${r / 1e6} \\times 10^6$ Pa s/m³. (i) Derive the differential equation of the level $h$. (ii) Find the final level for $q_1 = ${q}$ m³/s. (iii) Find the time constant. Take $\\rho g = 9810$ N/m³.`,
        guide: [
          [
            1,
            "Valve: $p = \\rho g h = R\\,q_2$, so $q_2 = \\dfrac{\\rho g h}{R}$",
          ],
          [1, "Tank: $q_1 - q_2 = A\\,\\dfrac{dh}{dt}$"],
          [1, "$A\\,\\dfrac{dh}{dt} + \\dfrac{\\rho g}{R}\\,h = q_1$"],
          [
            1,
            `$h = \\dfrac{R q_1}{\\rho g} = \\dfrac{${r / 1e6} \\times 10^6 \\times ${q}}{9810} = ${tidy(h, 3)}$ m`,
          ],
          [
            1,
            `$\\tau = \\dfrac{A R}{\\rho g} = \\dfrac{${area} \\times ${r / 1e6} \\times 10^6}{9810} = ${tidy(tau, 3)}$ s`,
          ],
        ],
        figure: {
          label: "A tank with an inflow, a level h and a valve at the bottom.",
          draw: tank,
        },
      };
    },
    () => ({
      ask: "A thermometer is put into a hot liquid of the temperature $T_L$. Its glass has the thermal resistance R, and its bulb the thermal capacitance C. Derive the equation of its reading T. Which electrical circuit behaves in the same way?",
      guide: [
        [1, "Through the glass: $q = \\dfrac{T_L - T}{R}$"],
        [1, "In the bulb: $q = C\\,\\dfrac{dT}{dt}$"],
        [
          1,
          "$RC\\,\\dfrac{dT}{dt} + T = T_L$, first order, time constant $RC$",
        ],
        [
          1,
          "A capacitor that is charged through a resistor: $RC\\,\\dfrac{dV_c}{dt} + V_c = V$",
        ],
      ],
      figure: {
        label: "A thermometer in a hot liquid.",
        draw: thermometer,
      },
    }),
  ],
  past: {
    test: [],
    final: ["f57d72e3-ee14-40f1-ae26-c6be5463be9c"],
  },
};
export default lesson;
