import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { hatch, head, tidy, wave } from "./parts-me1255-c";

/** A pot on a fire, with all three ways of heat. */
const pot: Draw = [
  path("M170 120V276H410V120", { part: "pot" }),
  path("M170 146Q200 136 230 146T290 146T350 146T410 146", { part: "pot" }),
  path("M410 150H650V176H410z", { part: "handle" }),
  path("M424 163H640", { part: "conduction", moves: true, tone: "action" }),
  text(536, 116, "conduction", { part: "conduction", tone: "action" }),
  path(
    "M284 250V180Q284 162 262 162H226Q204 162 204 184V230Q204 256 230 256H262",
    { part: "convection", tone: "action" },
  ),
  head(284, 210, "up", { part: "convection", tone: "action" }),
  head(204, 210, "down", { part: "convection", tone: "action" }),
  path(
    "M300 250V180Q300 162 322 162H354Q378 162 378 184V230Q378 256 352 256H322",
    {
      part: "convection",
      tone: "action",
    },
  ),
  head(300, 210, "up", { part: "convection", tone: "action" }),
  head(378, 210, "down", { part: "convection", tone: "action" }),
  text(290, 88, "convection", { part: "convection", tone: "action" }),
  [210, 270, 330].map((x) =>
    path(
      `M${x} 350Q${x - 22} 326 ${x} 292Q${x + 6} 314 ${x + 14} 318Q${x + 20} 340 ${x} 350z`,
      { part: "fire" },
    ),
  ),
  line(180, 360, 400, 360, { part: "fire" }),
  wave(378, 322, 520, 286, { part: "radiation", tone: "action" }),
  wave(384, 344, 540, 344, { part: "radiation", tone: "action" }),
  text(546, 314, "radiation", {
    part: "radiation",
    tone: "action",
    at: "start",
  }),
];

const wall: Draw = [
  path("M220 50H440V320H220z", { part: "wall" }),
  hatch(220, 50, 220, 270, { part: "wall", tone: "soft" }),
  line(120, 110, 220, 110, { part: "t1", tone: "action" }),
  line(220, 110, 440, 250, { part: "t1 t2", tone: "action" }),
  line(440, 250, 540, 250, { part: "t2", tone: "action" }),
  text(120, 78, "T_1", { part: "t1", tone: "action" }),
  text(540, 218, "T_2", { part: "t2", tone: "action" }),
  arrow(20, 190, 200, 190, { part: "heat", tone: "action" }),
  text(60, 224, "Q", { part: "heat", tone: "action" }),
  arrow(330, 352, 224, 352, { part: "size" }),
  arrow(330, 352, 436, 352, { part: "size" }),
  text(330, 386, "L", { part: "size" }),
];

const cup: Draw = [
  hatch(60, 300, 560, 50, { part: "plate", tone: "soft" }),
  line(60, 300, 620, 300, { part: "plate" }),
  text(340, 384, "hot surface T_s", { part: "plate" }),
  [90, 160, 230].map((y) =>
    arrow(40, y, 170, y, { part: "flow", tone: "action" }),
  ),
  text(105, 44, "fluid T_{∞}", { part: "flow", tone: "action" }),
  [270, 390, 510].map((x) =>
    arrow(x, 292, x, 226, { part: "heat", tone: "action" }),
  ),
  path("M330 200Q400 150 470 180T610 130", { part: "heat", tone: "action" }),
  head(606, 132, "right", { part: "heat", tone: "action" }),
  text(450, 100, "carried away", { part: "heat", tone: "action" }),
];

const space: Draw = [
  path("M40 30H640V390H40z", { part: "around" }),
  path("M20 10H660V410H20z", { part: "around" }),
  circle(340, 210, 74, ["T_s"], { part: "body" }),
  wave(420, 180, 600, 130, { part: "out", tone: "action" }),
  wave(260, 240, 80, 290, { part: "out", tone: "action" }),
  wave(80, 130, 262, 178, { part: "in" }),
  wave(600, 290, 418, 242, { part: "in" }),
  text(340, 82, "vacuum", { part: "around" }),
  text(340, 346, "walls T_{sur}", { part: "around" }),
];

const lesson: Lesson = {
  id: "heat-modes",
  course: "ME 1255",
  title: "Three ways of heat: conduction, convection, radiation",
  topics: ["Modes of Heat Transfer"],
  asked:
    "In five of nine finals, mostly for 2 to 4 marks: the three modes with their laws and examples, or heat transfer against thermodynamics. Class tests gave 3 and 8 marks.",
  recap: "write",
  stages: {
    pot: {
      label:
        "A pot of water on a fire. Heat flows along its handle by conduction. The water rises in the middle and sinks at the sides: convection. Wavy arrows leave the fire to the side: radiation.",
      draw: pot,
    },
    wall: {
      label:
        "A cut through a wall of thickness L. The temperature is T1 on its left face and falls in a straight line to T2 on its right face. Heat Q goes from left to right.",
      draw: wall,
    },
    materials: {
      head: ["Material", "$k$ in W/m K"],
      rows: [
        ["Metals", "10 to 400 (copper 400)"],
        ["Glass, brick", "about 1"],
        ["Wood, paper, cotton", "0.05 to 0.2"],
        ["Insulation foam", "0.03 to 0.05"],
        ["Still air", "0.026"],
      ],
    },
    cup: {
      label:
        "A hot surface with cooler fluid that flows over it. Heat goes up from the surface into the fluid, and the fluid carries it away.",
      draw: cup,
    },
    space: {
      label:
        "A body of temperature Ts in an empty box with walls of temperature Tsur. Radiation goes out from the body to the walls, and also from the walls to the body.",
      draw: space,
    },
    compare: {
      head: ["", "Needs", "Heat goes by"],
      rows: [
        ["Conduction", "matter that stays", "particles that push"],
        ["Convection", "a fluid that moves", "hot fluid itself"],
        ["Radiation", "nothing", "waves, at light speed"],
      ],
    },
    write: {
      steps: [
        "Heat: energy that flows because of a temperature difference",
        "Conduction: $\\dot Q = -kA\\dfrac{dT}{dx} = kA\\dfrac{T_1 - T_2}{L}$",
        "Convection: $\\dot Q = hA(T_s - T_\\infty)$",
        "Radiation: $\\dot Q = \\varepsilon\\sigma A(T_s^4 - T_{sur}^4)$, in kelvin",
        "One example for each",
      ],
    },
  },
  scenes: [
    {
      id: "pot",
      title: "One pot, three ways",
      lines: [
        {
          say: "Heat is energy that moves because one place is hotter than another. A pot on a fire shows all three ways it can go.",
          cue: "pot:pot,fire",
        },
        {
          say: "The handle gets hot, although no part of it moves. That is conduction.",
          cue: "pot:handle,conduction",
        },
        {
          say: "Hot water rises and cold water sinks. The water itself carries the heat. That is convection.",
          cue: "pot:pot,convection",
        },
        {
          say: "Your hand beside the fire gets warm at once, without touching it. That is radiation.",
          cue: "pot:fire,radiation",
        },
        {
          say: "Thermodynamics tells how much heat the water needs until it boils. Heat transfer tells how long that takes.",
          cue: "pot:pot",
        },
      ],
    },
    {
      id: "wall",
      title: "Conduction",
      lines: [
        {
          say: "Hot particles shake more and push their neighbours. In metals, free electrons also carry the energy. So metals conduct best.",
          cue: "wall:wall,heat",
        },
        {
          say: "Fourier's law says: the heat grows with the area and with the temperature difference, and it falls with the thickness.",
          cue: "wall:t1,t2,size",
          formula: "\\dot Q = kA\\,\\dfrac{T_1 - T_2}{L}",
        },
        {
          say: "In its general form it has a minus, because heat goes to where the temperature falls.",
          cue: "wall:t1,t2,heat",
          formula: "\\dot Q = -kA\\,\\dfrac{dT}{dx}",
        },
        {
          say: "The k is the thermal conductivity, a property of the material. Copper has fifteen thousand times more than air.",
          text: "The $k$ is the thermal conductivity, a property of the material. Copper has fifteen thousand times more than air.",
          cue: "materials",
          formula: "",
        },
      ],
      stop: {
        question:
          "A window has two panes with 10 mm of still air between them. How does heat cross the air, if it really does not move?",
        say: "A window has two panes with ten millimetres of still air between them. How does heat cross the air, if it really does not move?",
        choices: [
          "By convection, because air is a gas",
          "By conduction, and also by radiation",
          "By radiation only, because gases don't conduct",
          "Not at all, because still air is a perfect insulator",
        ],
        answer: 1,
        because:
          "A fluid at rest conducts like a solid, only poorly. Convection starts when the fluid moves. Radiation crosses the gap in any case.",
      },
    },
    {
      id: "cup",
      title: "Convection",
      lines: [
        {
          say: "At a surface, a thin layer of the fluid sticks, and heat has to be conducted through it. Then the moving fluid takes it away.",
          cue: "cup:plate,heat",
          formula: "",
        },
        {
          say: "Newton's law of cooling puts all of this into one number, h.",
          text: "Newton's law of cooling puts all of this into one number, $h$.",
          cue: "cup:plate,flow,heat",
          formula: "\\dot Q = hA(T_s - T_\\infty)",
        },
        {
          say: "The coefficient h is no property of a material. It depends on the speed, the shape and the fluid. A fan makes it bigger.",
          text: "The coefficient $h$ is no property of a material. It depends on the speed, the shape and the fluid. A fan makes it bigger.",
          cue: "cup:flow",
        },
      ],
    },
    {
      id: "space",
      title: "Radiation",
      lines: [
        {
          say: "Every body sends out electromagnetic waves, only because it is warm. They need no matter. This is how the heat of the sun reaches us.",
          cue: "space:body,out",
          formula: "E = \\varepsilon\\sigma T^4",
        },
        {
          say: "The walls also radiate back. So the net heat is the difference of both.",
          cue: "space:out,in,around",
          formula: "\\dot Q = \\varepsilon\\sigma A(T_s^4 - T_{sur}^4)",
        },
        {
          say: "Here temperatures have to be in kelvin, because of the fourth power.",
          cue: "space:body,around",
        },
      ],
      stop: {
        question:
          "A body gets from 300 K to 600 K. How much more does it radiate?",
        say: "A body gets from three hundred to six hundred kelvin. How much more does it radiate?",
        choices: ["2 times", "4 times", "8 times", "16 times"],
        answer: 3,
        because:
          "The radiation grows with $T^4$, and $2^4 = 16$. Conduction and convection would only follow the difference of temperatures.",
      },
    },
    {
      id: "compare",
      title: "Side by side",
      lines: [
        {
          say: "Conduction needs matter that stays in place. Convection needs a fluid that moves. Radiation needs nothing.",
          cue: "compare",
          formula: "",
        },
        {
          say: "An oven heats food from outside, by convection and radiation, and then conduction slowly brings the heat in.",
          cue: "compare",
        },
        {
          say: "Microwaves go some centimetres into the food and heat the water there. The air and the walls stay cold, so little energy is lost.",
          cue: "compare:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define heat transfer first. Then give each mode in the same way: how it works, its law, and an example.",
          cue: "write:1",
        },
        {
          say: "Three names go with the laws: Fourier, Newton, and Stefan and Boltzmann.",
          cue: "write:4",
        },
        {
          say: "Say what k and h mean, and that radiation needs kelvin.",
          text: "Say what $k$ and $h$ mean, and that radiation needs kelvin.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([15, 50, 200]);
    const thick = rand.of([10, 20, 40]);
    const fall = rand.of([20, 40, 60]);
    const flux = (k * fall) / thick;
    const h = rand.of([12, 25, 60]);
    const area = rand.of([0.5, 0.8, 1.5]);
    const hot = rand.of([60, 75, 90]);
    const eps = rand.of([0.6, 0.8, 0.9]);
    const t = rand.of([127, 177, 227]);
    const net = eps * 5.67e-8 * ((t + 273) ** 4 - 300 ** 4);
    const board = rand.of([20, 30, 45]);
    const cooler = rand.of([15, 30, 40]);
    return [
      number(
        `A metal plate is ${thick} mm thick and has $k$ = ${k} W/m K. One face is ${fall} K hotter than the other. How much heat crosses each square metre, in kW/m²?`,
        flux,
        "kW/m²",
        `$\\dfrac{\\dot Q}{A} = \\dfrac{k\\,\\Delta T}{L} = \\dfrac{${k} \\times ${fall}}{${thick / 1000}} = ${tidy(flux, 1)} \\times 10^3$ W/m², or ${tidy(flux, 1)} kW/m². The thickness has to be in metres.`,
      ),
      number(
        `Air of 25 °C flows over a surface of ${area} m² at ${hot} °C, with $h$ = ${h} W/m² K. How much heat does it take away, in W?`,
        h * area * (hot - 25),
        "W",
        `$\\dot Q = hA(T_s - T_\\infty) = ${h} \\times ${area} \\times (${hot} - 25) = ${tidy(h * area * (hot - 25))}$ W. A difference is the same in °C and in K.`,
      ),
      number(
        `A plate of ${t} °C has an emissivity of ${eps}. The walls around it have 27 °C. How much heat does it lose by radiation, in W for each m²? Take $\\sigma = 5.67 \\times 10^{-8}$ W/m² K⁴.`,
        net,
        "W/m²",
        `In kelvin: $${t + 273}$ and 300. $${eps} \\times 5.67 \\times 10^{-8} \\times (${t + 273}^4 - 300^4) = ${tidy(net, 0)}$ W/m².`,
      ),
      number(
        `A chip gives off ${cooler} W through a cooler to air of ${board} °C. Its surface is 0.05 m², and $h$ = 20 W/m² K. How hot does the surface get, in °C? Leave out radiation.`,
        board + cooler,
        "°C",
        `$T_s - T_\\infty = \\dfrac{${cooler}}{20 \\times 0.05} = ${cooler}$ K. So $T_s = ${board} + ${cooler} = ${board + cooler}$ °C.`,
      ),
      sort(
        rand,
        "How does the heat mainly travel?",
        {
          Conduction: [
            "Along a spoon in hot soup",
            "Through the wall of a pipe",
          ],
          Convection: ["Wind cools a hot road", "Warm air rises over a heater"],
          Radiation: ["The sun warms your face"],
        },
        "Ask what moves. Nothing: conduction. The fluid: convection. Neither, and it even works through empty space: radiation.",
      ),
      choice(
        rand,
        "Which question can thermodynamics alone not answer?",
        [
          "How long does the tea in a flask stay above 60 °C?",
          "How much heat leaves the tea until it has 60 °C?",
          "At which temperature do tea and cold milk end?",
          "In which direction does the heat flow?",
        ],
        "Thermodynamics compares states of equilibrium: how much and in which direction. The time needs a rate, and that is heat transfer.",
      ),
      choice(
        rand,
        "Which statement about $k$ and $h$ is right?",
        [
          "$k$ belongs to the material, and $h$ depends on the flow as well",
          "Both belong to the material and can be read from its table",
          "$h$ belongs to the material, and $k$ depends on the flow",
          "Both depend on the speed of the fluid",
        ],
        "The $k$ of copper is the same in every plate. The $h$ of the same air changes when a fan starts.",
      ),
    ];
  },
  written: [
    (rand) => {
      const t1 = rand.of([150, 180, 200]);
      const thick = rand.of([25, 40, 50]);
      const flux = tidy((45 * (t1 - 100)) / (thick / 1000) / 1000, 1);
      return {
        ask: `(a) Explain the three modes of heat transfer with their laws. (b) A steel plate ($k$ = 45 W/m K) is ${thick} mm thick. Its faces have ${t1} °C and 100 °C. Find the heat through each square metre.`,
        guide: [
          [
            1,
            "Conduction: through matter that does not move, by particles and free electrons. Fourier: $\\dot Q = -kA\\,dT/dx$. Example: the handle of a pot",
          ],
          [
            1,
            "Convection: a moving fluid carries heat from a surface. Newton: $\\dot Q = hA(T_s - T_\\infty)$. Example: a fan over a hot chip",
          ],
          [
            1,
            "Radiation: electromagnetic waves, also through a vacuum. Stefan and Boltzmann: $\\dot Q = \\varepsilon\\sigma A(T_s^4 - T_{sur}^4)$. Example: the sun",
          ],
          [
            2,
            `$\\dfrac{\\dot Q}{A} = \\dfrac{45 \\times (${t1} - 100)}{${thick / 1000}} = ${flux}$ kW/m²`,
          ],
        ],
        figure: {
          label:
            "A pot on a fire: conduction in the handle, convection in the water, radiation from the fire.",
          draw: pot,
        },
      };
    },
    () => ({
      ask: "Compare how a potato is heated in a normal oven and in a microwave oven. Which one uses less energy, and why?",
      guide: [
        [
          2,
          "Normal oven: hot air by convection, and the hot walls by radiation, heat the surface",
        ],
        [
          1,
          "From the surface, conduction brings the heat inside. The $k$ of food is small, so this is slow",
        ],
        [
          2,
          "Microwave oven: waves enter some centimetres deep, and the water in the food turns their energy into heat there. Conduction brings it to the middle",
        ],
        [
          2,
          "The air, the walls and the plate stay almost cold, so almost all heat goes into the food",
        ],
        [1, "It also takes less time, so less heat gets lost to the kitchen"],
      ],
    }),
  ],
  past: {
    test: [
      "90c058eb-ab30-4c30-8c05-025fcd99f015",
      "13c2d28f-b428-4c93-9ae8-0c508b1ff25c",
    ],
    final: [
      "528c8edd-276c-4d0e-83ab-8fd6659a0baf",
      "b4106e75-81f7-4175-8937-b28f82ab858d",
      "9d488ad9-d970-4476-8f78-ed7c92bfb663",
      "636b3c77-0ae4-447f-88c8-3e3492d108d2",
      "265f81d4-2b47-4489-8171-d28bf319dbda",
      "2b77c1ed-11b7-4c93-8a09-9a652204b847",
    ],
  },
};
export default lesson;
