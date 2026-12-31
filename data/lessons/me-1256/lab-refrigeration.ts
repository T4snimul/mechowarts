import { circle, dot, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  coilTank,
  cooling,
  gauge,
  pressureChart,
  tidy,
} from "./parts-eee-me-lab";

const chart = cooling(-10, 40);

/** One point of the cycle on the pipes, with its number. */
const point = (x: number, y: number, n: number, side: number): Draw => [
  dot(x, y, { part: `c${n}`, tone: "action" }),
  text(x + side, y, String(n), { part: `c${n}`, tone: "action" }),
];

const lesson: Lesson = {
  id: "lab-refrigeration",
  course: "ME 1256",
  title: "The vapour compression refrigeration rig",
  topics: ["Study of a vapour compression refrigeration system"],
  asked:
    "The 22, 23 and 24 series studied it. The lab quiz of the 22 series asked for the main parts with a labelled diagram, and why the evaporator is close to the expansion valve.",
  recap: "board",
  stages: {
    rig: {
      label:
        "The rig. The compressor pushes hot vapour through the coil in the condenser tank. Liquid leaves it, passes a filter drier and the expansion valve, and boils in the coil of the evaporator tank. The vapour goes back to the compressor. One gauge sits on each side.",
      draw: [
        coilTank(60, 150, "condenser"),
        text(135, 374, "condenser", { part: "condenser" }),
        coilTank(300, 150, "evaporator"),
        text(375, 374, "evaporator", { part: "evaporator" }),
        circle(590, 300, 44, [], { part: "compressor" }),
        path("M550 318L569 261M630 318L611 261", { part: "compressor" }),
        text(590, 374, "compressor", { part: "compressor" }),
        path("M590 256V20H90V110", { part: "hot", tone: "action" }),
        path("M194 110H216M266 110H290M320 110H330", { part: "liquid" }),
        path("M216 96h50v28h-50z", { part: "drier liquid" }),
        text(232, 66, "drier", { part: "drier" }),
        path("M290 96v28l30 -28v28z", { part: "valve", tone: "action" }),
        text(322, 66, "valve", { part: "valve", tone: "action" }),
        path("M434 110H500V300H546", { part: "suction" }),
        gauge(540, 220, 500, "p", { part: "low suction" }),
        gauge(630, 140, 590, "p", { part: "high" }),
        point(500, 156, 1, 22),
        point(590, 200, 2, 22),
        point(194, 130, 3, -20),
        point(330, 130, 4, 20),
        path("M590 256V20H90V212M194 314V110H330V212M434 314V110H500V300H546", {
          part: "flow",
          only: true,
          moves: true,
        }),
      ],
    },
    chart: {
      label:
        "The pressure-enthalpy chart of R134a with its dome. From 1 the compressor goes up and to the right to 2. The condenser goes left to 3 on the liquid line. The valve goes straight down to 4, inside the dome. The evaporator goes right, back to 1.",
      draw: pressureChart(chart),
    },
    states: {
      head: ["", "$T$ (°C)", "$p$ (bar)", "What it is"],
      rows: [
        ["1", "−10", "2.0", "cold vapour"],
        ["2", "51", "10.2", "hot vapour"],
        ["3", "40", "10.2", "warm liquid"],
        ["4", "−10", "2.0", "wet mixture"],
      ],
    },
    heat: {
      head: ["At each", "$h$ (kJ/kg)"],
      rows: [
        ["1, out of the evaporator", "393"],
        ["2, out of the compressor", "432"],
        ["3, out of the condenser", "256"],
        ["4, behind the valve", "256"],
      ],
    },
    small: {
      points: [
        "Filter drier: holds back dirt and water",
        "Sight glass: bubbles mean too little refrigerant",
        "Bulb at the outlet of the evaporator: tells the valve how far to open",
        "Pressure switch: stops the compressor when the pressure is wrong",
      ],
    },
    board: {
      points: [
        "Compressor, condenser, valve, evaporator",
        "Heat goes in where it boils, out where it condenses",
        "$COP = \\dfrac{h_1 - h_4}{h_2 - h_1}$",
        "$h_3 = h_4$ through the valve",
        "1 ton of refrigeration = 3.5 kW",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Cooling by boiling",
      lines: [
        {
          say: "A wet hand feels cold in the wind. Water leaves it as vapour, and takes heat with it. A fridge does the same in a closed pipe.",
          cue: "rig:evaporator",
        },
        {
          say: "The fluid in the pipe boils far below zero when its pressure is low. So it can take heat even from something cold.",
          cue: "rig:evaporator,low",
        },
        {
          say: "Now we want the liquid back. Squeeze the vapour, and it gets hotter than the room. Then the room can take the heat, and it becomes liquid.",
          cue: "rig:compressor,condenser",
        },
      ],
    },
    {
      id: "loop",
      title: "Once around",
      lines: [
        {
          say: "The compressor sucks in cold vapour, and pushes it out hot and at high pressure.",
          cue: "rig:compressor,c1,c2",
        },
        {
          say: "In the condenser it gives its heat to the water of this tank, and turns into liquid.",
          cue: "rig:condenser,hot,c3",
        },
        {
          say: "Then comes a narrow valve. The pressure drops at once, a part of the liquid boils, and the rest gets very cold.",
          cue: "rig:valve,c4",
        },
        {
          say: "In the evaporator the rest boils, and takes its heat from the second tank. That water gets cold. This is the cooling we want.",
          cue: "rig:evaporator,suction,c1",
        },
        {
          say: "The valve sits right in front of the evaporator. In a long pipe, the cold liquid would take heat from the room, and this cooling is lost.",
          cue: "rig:valve,evaporator,c4",
        },
      ],
      stop: {
        question:
          "Where in the circuit does the refrigerant give off its heat?",
        choices: [
          "In the evaporator",
          "In the expansion valve",
          "In the filter drier",
          "In the condenser",
        ],
        answer: 3,
        because:
          "It condenses there, and that sets heat free. In the evaporator it takes heat in. The valve neither gives nor takes heat.",
      },
    },
    {
      id: "read",
      title: "Read the rig",
      lines: [
        {
          say: "Two gauges show the low and the high pressure. Four thermometers sit at the four points.",
          cue: "rig:low,high,c1,c2,c3,c4",
        },
        {
          say: "Most gauges show zero in the free air. Add one bar before you go to a chart.",
          cue: "rig:low",
          formula: "p = 1.0 + 1.0 = 2.0\\text{ bar}",
        },
        {
          say: "While it boils or condenses, pressure and temperature belong together. Two bar mean minus ten degrees for this fluid.",
          text: "While it boils or condenses, pressure and temperature belong together. For R134a, 2 bar mean −10 °C.",
          cue: "states:4",
          formula: "",
        },
        {
          say: "With both values, look up the heat content h of each point. Through the valve it stays the same.",
          cue: "heat:4",
          formula: "h_4 = h_3",
        },
      ],
    },
    {
      id: "cop",
      title: "How good is it?",
      lines: [
        {
          say: "On the chart, the lower line is the cooling. It is long, because boiling takes a lot of heat.",
          cue: "chart:s41,c4,c1",
          formula: "q_L = h_1 - h_4 = 393 - 256 = 137",
        },
        {
          say: "The compressor needs far less. It is only the short way from one to two.",
          cue: "chart:s12,c1,c2",
          formula: "w = h_2 - h_1 = 432 - 393 = 39",
        },
        {
          say: "Cooling divided by work is the coefficient of performance. Each kilojoule of work moves three and a half of heat.",
          cue: "chart:s41,s12",
          formula: "COP = \\dfrac{137}{39} = 3.5",
        },
        {
          say: "The condenser has to give away both together: the heat from the cold side, and the work.",
          cue: "chart:s23,c2,c3",
          formula: "q_H = 137 + 39 = 176\\text{ kJ/kg}",
        },
      ],
      stop: {
        question:
          "A rig takes 600 W from the cold water, and its compressor puts 200 W into the refrigerant. What are the COP and the heat of the condenser?",
        say: "A rig takes six hundred watts from the cold water, and its compressor puts two hundred watts into the refrigerant. What are the COP and the heat of the condenser?",
        choices: [
          "3 and 800 W",
          "3 and 400 W",
          "4 and 800 W",
          "0.33 and 600 W",
        ],
        answer: 0,
        because:
          "$COP = 600/200 = 3$, and the condenser gets rid of $600 + 200 = 800$ W. The 4 would be the COP of a heat pump.",
      },
    },
    {
      id: "small",
      title: "The small parts",
      lines: [
        {
          say: "The drier holds back water. A drop of it would freeze in the narrow valve, and block it.",
          cue: "small:1",
        },
        {
          say: "A small bulb feels the vapour behind the evaporator. When it gets too warm, the valve opens further.",
          cue: "small:3",
        },
        {
          say: "So only vapour reaches the compressor. Liquid can't be squeezed, and would break it.",
          cue: "small:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the four parts as a loop, and say what goes in and out of each.",
          cue: "board:1",
        },
        {
          say: "Write the coefficient of performance with the four points.",
          cue: "board:4",
        },
        {
          say: "And know the ton of refrigeration: about three and a half kilowatts of cooling.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [h1, h2, h3] = rand.of([
      [390, 430, 250],
      [398, 428, 242],
      [386, 436, 266],
      [394, 429, 254],
    ] as const);
    const cop = (h1 - h3) / (h2 - h1);
    const [mass, fall, minutes] = rand.of([
      [4, 5, 10],
      [6, 4, 8],
      [5, 6, 15],
      [8, 3, 10],
    ] as const);
    const watts = (mass * 4180 * fall) / (minutes * 60);
    const tons = rand.of([1.5, 2, 2.5, 3]);
    const flow = rand.of([1.5, 2, 4]);
    const [cold, warm] = rand.of([
      [-13, 37],
      [-3, 42],
      [-23, 27],
      [2, 47],
    ] as const);
    const best = (cold + 273) / (warm - cold);
    return [
      number(
        `The chart gives $h_1$ = ${h1}, $h_2$ = ${h2} and $h_3$ = ${h3} kJ/kg. How big is the COP of this refrigerator?`,
        cop,
        "",
        `$h_4 = h_3$, so $COP = (${h1} - ${h3})/(${h2} - ${h1}) = ${h1 - h3}/${h2 - h1} = ${tidy(cop)}$.`,
      ),
      number(
        `Each kilogram takes up ${h1 - h3} kJ in the evaporator and gets ${h2 - h1} kJ from the compressor. How much heat does it give off in the condenser?`,
        h2 - h3,
        "kJ/kg",
        `All that comes in has to go out: $${h1 - h3} + ${h2 - h1} = ${h2 - h3}$ kJ/kg.`,
      ),
      number(
        `The evaporator cools ${mass} kg of water by ${fall} °C in ${minutes} minutes. How big is its cooling power? Water takes 4180 J/kg K.`,
        watts,
        "W",
        `$${mass} \\times 4180 \\times ${fall} = ${mass * 4180 * fall}$ J, divided by ${minutes * 60} s: ${tidy(watts, 0)} W.`,
      ),
      number(
        `An air conditioner has ${tons} tons of refrigeration. How many kW of cooling is that? Take 3.5 kW for one ton.`,
        tons * 3.5,
        "kW",
        `$${tons} \\times 3.5 = ${tidy(tons * 3.5)}$ kW. This is the heat that it removes, and it takes less electric power.`,
      ),
      number(
        `The refrigerant takes up ${h1 - h3} kJ/kg in the evaporator, and ${flow} g flow each second. How big is the cooling power?`,
        (h1 - h3) * flow,
        "W",
        `$${h1 - h3} \\times ${flow} = ${tidy((h1 - h3) * flow)}$. Kilojoules per kilogram times grams per second give watts.`,
      ),
      number(
        `The refrigerant boils at ${cold < 0 ? "−" : ""}${Math.abs(cold)} °C and condenses at ${warm} °C. Which COP could the best possible refrigerator have between them? Use kelvin, with 273.`,
        best,
        "",
        `$T_L/(T_H - T_L) = ${cold + 273}/${warm - cold} = ${tidy(best)}$. This is the reversed Carnot cycle, and every real machine stays below it.`,
      ),
      sort(
        rand,
        "Which side of the circuit has the high pressure?",
        {
          "High pressure": [
            "The inside of the condenser",
            "The liquid just before the valve",
          ],
          "Low pressure": [
            "The inside of the evaporator",
            "The vapour that the compressor sucks in",
          ],
        },
        "The compressor and the valve are the borders. The compressor raises the pressure, the valve lets it fall.",
      ),
      order(
        rand,
        "Follow the refrigerant once around. Begin where it is cold vapour.",
        [
          "The compressor raises its pressure",
          "The condenser turns it into liquid",
          "The filter drier takes out dirt and water",
          "The expansion valve drops its pressure",
          "The evaporator boils it",
        ],
        "The drier sits in the liquid line, before the narrow valve that it protects.",
      ),
      choice(
        rand,
        "Why is the pipe between the expansion valve and the evaporator as short as possible?",
        [
          "The cold refrigerant would take heat from the room instead of the food",
          "The refrigerant would become liquid again",
          "The compressor would get too little oil",
          "The pressure would rise again in a long pipe",
        ],
        "Behind the valve it is already cold and starts to boil. Every bit of heat from the room is cooling that is lost.",
      ),
    ];
  },
  viva: [
    {
      ask: "Name the four main parts of a vapour compression system.",
      say: "Compressor, condenser, expansion valve and evaporator, in the direction of the flow.",
    },
    {
      ask: "What does the compressor do?",
      say: "It sucks in the cold vapour and raises its pressure. So the vapour gets hotter than the room, and can give off its heat.",
    },
    {
      ask: "What happens in the expansion valve?",
      say: "The pressure falls suddenly. Some of the liquid turns into vapour, and that cools the rest. The enthalpy stays the same.",
    },
    {
      ask: "What is the COP, and can it be bigger than one?",
      say: "It is the heat removed divided by the work put in. It is usually bigger than one, because the machine moves heat and does not make it.",
    },
    {
      ask: "Why don't we call it an efficiency?",
      say: "An efficiency compares output and input of the same energy, and never exceeds one. Here most of the energy comes from the cold space.",
    },
    {
      ask: "What is one ton of refrigeration?",
      say: "The cooling that freezes one ton of water at zero degrees in twenty four hours. It is about three and a half kilowatts.",
    },
    {
      ask: "Does it break the second law, when heat flows from cold to hot?",
      say: "No. Heat doesn't do that by itself. The compressor puts in work, as the statement of Clausius demands.",
    },
    {
      ask: "Why must no liquid reach the compressor?",
      say: "A liquid can hardly be compressed. It would break the valves. So the vapour leaves the evaporator slightly superheated.",
    },
    {
      ask: "What makes a good refrigerant?",
      say: "It boils at a low temperature near normal pressure, takes much heat to boil, and is safe. It should not harm the ozone layer or the climate.",
    },
    {
      ask: "What is the difference between a refrigerator and a heat pump?",
      say: "The circuit is the same. With a refrigerator we want the heat taken in, with a heat pump the heat given off.",
    },
    {
      ask: "What is the difference between refrigeration and air conditioning?",
      say: "Refrigeration keeps a space below the surroundings. Air conditioning also controls the moisture, the movement and the cleanness of the air.",
    },
    {
      ask: "Why is ice on the evaporator of a fridge bad?",
      say: "It keeps the heat away like a blanket. Then the fluid has to boil at a lower temperature, and the COP falls.",
    },
  ],
};
export default lesson;
