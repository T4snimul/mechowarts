import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { head, tidy, wave } from "./parts-me1255-c";

/** Two coolers for a chip: tall fins with air, and fine channels with water. */
const coolers: Draw = [
  box(120, 310, 100, 26, [], { part: "chip", tone: "action" }),
  path("M50 280H290V310H50z", { part: "fins" }),
  Array.from({ length: 9 }, (_, i) =>
    path(`M${54 + i * 28} 280V120h8V280`, { part: "fins" }),
  ),
  text(170, 374, "chip", { part: "chip", tone: "action" }),
  text(170, 80, "fins and air", { part: "fins" }),
  box(460, 310, 100, 26, [], { part: "chip", tone: "action" }),
  path("M420 250H600V310H420z", { part: "channels" }),
  Array.from({ length: 11 }, (_, i) =>
    path(`M${431 + i * 15} 262h7v30h-7z`, {
      part: "channels water",
      tone: "action",
    }),
  ),
  path("M390 170V276H420M600 276H630V170", {
    part: "water",
    moves: true,
    tone: "action",
  }),
  head(390, 220, "down", { part: "water", tone: "action" }),
  head(630, 220, "up", { part: "water", tone: "action" }),
  text(390, 146, "in", { part: "water" }),
  text(630, 146, "out", { part: "water" }),
  text(510, 80, "microchannels", { part: "channels" }),
  text(510, 374, "chip", { part: "chip", tone: "action" }),
];

/** Where the energy of the fuel goes in an ordinary car. */
const fuel: Draw = [
  text(340, 60, "100% of the fuel"),
  arrow(340, 84, 340, 146),
  box(30, 160, 206, 70, "work", { part: "work" }),
  box(236, 160, 206, 70, "cooling", { part: "cooling" }),
  box(442, 160, 206, 70, "exhaust", { part: "exhaust", tone: "action" }),
  [133, 339, 545].map((x, i) =>
    text(x, 262, "about 1/3", {
      part: ["work", "cooling", "exhaust"][i],
      small: true,
    }),
  ),
  arrow(545, 286, 545, 336, { part: "exhaust use", tone: "action" }),
  text(545, 362, "turbocharger", { part: "exhaust use" }),
];

const car: Draw = [
  path(
    "M122 300H40V226Q60 194 150 186L236 108H400Q440 108 494 188L600 204Q644 212 644 300H558M462 300H218",
    { part: "car" },
  ),
  path("M236 182L262 128H392Q420 132 456 182z", { part: "car cabin" }),
  circle(170, 304, 42, [], { part: "car" }),
  circle(510, 304, 42, [], { part: "car" }),
  box(228, 216, 206, 60, "battery", { part: "battery" }),
  path("M434 230H596M596 246H434", {
    part: "battery loop",
    moves: true,
    tone: "action",
  }),
  box(596, 220, 20, 40, [], { part: "loop", tone: "action" }),
  arrow(606, 150, 606, 212, { part: "loop" }),
  text(600, 126, "radiator", { part: "loop" }),
  arrow(330, 60, 330, 156, { part: "cabin pump", tone: "action" }),
  text(330, 34, "heat pump", { part: "cabin pump", tone: "action" }),
  text(330, 376, "15 to 35 °C", { part: "battery" }),
  line(330, 356, 330, 282, { part: "battery", tone: "soft" }),
];

/** Six small magnets in the material, in line or in all directions. */
const spins = (x: number, y: number, lined: boolean, part: string): Draw =>
  [100, 215, -20, 320, 40, 165].map((angle, i) => {
    const [cx, cy] = [x + 28 + (i % 3) * 42, y + 24 + Math.floor(i / 3) * 42];
    const turn = ((lined ? 90 : angle) * Math.PI) / 180;
    const [dx, dy] = [14 * Math.cos(turn), -14 * Math.sin(turn)];
    return arrow(cx - dx, cy - dy, cx + dx, cy + dy, { part, tone: "action" });
  });
const sample = (x: number, y: number, lined: boolean, part: string): Draw => [
  box(x, y, 140, 90, [], { part }),
  spins(x, y, lined, part),
  lined
    ? [
        box(x - 4, y - 38, 148, 28, [], { part }),
        text(x + 70, y - 24, "S", { part, small: true }),
        box(x - 4, y + 100, 148, 28, [], { part }),
        text(x + 70, y + 114, "N", { part, small: true }),
      ]
    : [],
];
const magnetic: Draw = [
  sample(130, 60, true, "1"),
  text(116, 105, "1 warms", { part: "1", at: "end" }),
  arrow(290, 105, 390, 105, { part: "2" }),
  sample(410, 60, true, "2"),
  arrow(560, 124, 650, 124, { part: "2", tone: "action" }),
  text(616, 92, "2 heat", { part: "2" }),
  arrow(480, 196, 480, 250, { part: "3" }),
  sample(410, 262, false, "3"),
  text(480, 384, "3 cools", { part: "3" }),
  arrow(390, 307, 290, 307, { part: "4" }),
  sample(130, 262, false, "4"),
  arrow(30, 307, 120, 307, { part: "4", tone: "action" }),
  text(68, 276, "4 heat", { part: "4" }),
  arrow(200, 250, 200, 196, { part: "1" }),
  text(200, 384, "from the food", { part: "4" }),
];

const robot: Draw = [
  box(120, 226, 230, 84, "controller", { part: "brain" }),
  [170, 300].map((x) => circle(x, 336, 26, [], { part: "wheels" })),
  text(235, 390, "motors", { part: "wheels" }),
  path("M228 226V140M242 226V140", { part: "camera" }),
  box(196, 86, 78, 54, [], { part: "camera" }),
  path("M274 98H294V128H274", { part: "camera" }),
  text(235, 56, "thermal camera", { part: "camera" }),
  path("M510 130H640V230H510zM484 168H510V192H484zM530 230V262H620V230", {
    part: "target",
  }),
  path("M510 160h24v40h-24z", { part: "target", tone: "action", fill: true }),
  text(574, 96, "hot motor", { part: "target" }),
  wave(476, 166, 312, 118, { part: "target rays", tone: "action" }),
  path("M120 250H60M120 268H60M120 286H60", { part: "cool", tone: "action" }),
  [64, 78, 92, 106].map((x) => line(x, 236, x, 300, { part: "cool" })),
  text(74, 208, "fins", { part: "cool" }),
];

const HOT = ["32", "42", "23", "33", "43", "53", "34", "44"];
const picture: Draw = [
  Array.from({ length: 48 }, (_, i) => {
    const [column, row] = [i % 8, Math.floor(i / 8)];
    const hot = HOT.includes(`${column}${row}`);
    return path(`M${40 + column * 40} ${84 + row * 40}h40v40h-40z`, {
      part: hot ? "hot" : "grid",
      tone: hot ? "action" : "soft",
      fill: hot,
    });
  }),
  text(200, 50, "each pixel: a °C", { part: "grid" }),
  text(400, 150, "hottest: 84 °C", { part: "hot", at: "start" }),
  text(400, 200, "limit: 70 °C", { part: "limit", at: "start" }),
  text(400, 270, "stop, alarm", { part: "alarm", at: "start", tone: "action" }),
];

const lesson: Lesson = {
  id: "thermal-trends",
  course: "ME 1255",
  title: "Recent trends: cooling chips, cars and robots",
  topics: [
    "Recent advancements in Thermodynamics and Heat transfer related applications",
  ],
  asked:
    "In three of nine finals, 2021, 2022 and 2024, for 3 to 6 marks: always a text with examples. 2021 also asked for magnetic refrigeration.",
  recap: "write",
  stages: {
    coolers: {
      label:
        "Two chips with a cooler. On the left, a block with tall fins in air. On the right, a flat plate with many fine channels, and water goes in on one side and out on the other.",
      draw: coolers,
    },
    advances: {
      head: ["New", "Why it helps"],
      rows: [
        ["Microchannel", "Small $D$, so a big $h$"],
        ["Heat pipe", "Boils and condenses, no pump"],
        ["Melting wax", "Takes in latent heat"],
        ["Nanofluid", "Fine powder conducts"],
        ["3D printing", "Makes any shape"],
      ],
    },
    fuel: {
      label:
        "The energy of the fuel in three parts of about a third each: work, cooling, and exhaust. An arrow leads from the exhaust to a turbocharger.",
      draw: fuel,
    },
    car: {
      label:
        "An electric car from the side. The battery in the floor is to stay between 15 and 35 degrees. A loop of water connects it to a radiator at the front. A heat pump brings heat into the cabin.",
      draw: car,
    },
    magnetic: {
      label:
        "A cycle of four steps with a magnetic material. One, between two magnets its small magnets line up, and it warms. Two, it gives off heat. Three, without the magnets the directions mix, and it cools. Four, it takes in heat from the cold space.",
      draw: magnetic,
    },
    robot: {
      label:
        "A robot on wheels. A thermal camera on a mast looks at a motor with a hot bearing. The controller sits in the body, and fins at the back give off its heat.",
      draw: robot,
    },
    picture: {
      label:
        "The picture of a thermal camera as a grid of pixels. Some in the middle are hot. The hottest has 84 degrees, the limit is 70 degrees, so the robot stops and gives an alarm.",
      draw: picture,
    },
    write: {
      steps: [
        "Say the need: more heat from less space, or less waste",
        "Name three advances, each with its reason",
        "Give each one a real example",
        "Name a limit: price, leaks, pump power",
      ],
    },
  },
  scenes: [
    {
      id: "heat",
      title: "Heat sets the limit",
      lines: [
        {
          say: "Chips, batteries and motors get smaller and stronger every year. All their losses become heat, and this heat has to leave through a smaller surface.",
          cue: "coolers:chip",
          formula: "q = \\dfrac{\\dot Q}{A}",
        },
        {
          say: "For a long time, fins and a fan were enough. But air has a small heat transfer coefficient, so the fins have to be huge.",
          cue: "coolers:chip,fins",
          formula: "\\dot Q = hA\\,\\Delta T",
        },
        {
          say: "New coolers press water through channels thinner than a millimetre. In smooth flow the Nusselt number stays the same, so a small diameter means a big coefficient.",
          cue: "coolers:chip,channels,water",
          formula: "h = Nu\\,\\dfrac{k}{D}",
        },
      ],
      stop: {
        question:
          "The channels of a cooler get half as wide. The flow stays laminar. What happens to h?",
        say: "The channels of a cooler get half as wide. The flow stays laminar. What happens to the heat transfer coefficient?",
        choices: [
          "It becomes half",
          "It stays the same",
          "It doubles",
          "It becomes four times as big",
        ],
        answer: 2,
        because:
          "In laminar flow Nu is constant, so h goes with 1/D. The price is a much bigger pressure drop, so the pump needs more power.",
      },
    },
    {
      id: "advances",
      title: "Five advances to name",
      lines: [
        {
          say: "Learn a few of them together with the reason. Heat pipes and melting materials use latent heat, which is large.",
          cue: "advances:3",
          formula: "",
        },
        {
          say: "Nanofluids put fine powder into the coolant. Printing builds exchangers with shapes that no drill can make.",
          cue: "advances:5",
        },
      ],
    },
    {
      id: "cars",
      title: "In cars",
      lines: [
        {
          say: "A petrol engine turns only about a third of its fuel into work. Another third leaves with the exhaust. A turbocharger takes a part of it back.",
          cue: "fuel:work,cooling,exhaust,use",
        },
        {
          say: "In an electric car, the battery matters most. Too cold, it is weak. Too hot, it ages, and it can even catch fire. A water loop keeps it in between.",
          cue: "car:battery,loop",
        },
        {
          say: "The cabin has no hot engine to warm it. So a heat pump brings heat in from outside, and gives two to three times its electric energy.",
          cue: "car:cabin,pump",
          formula: "COP = \\dfrac{Q_H}{W} \\approx 2 \\ldots 3",
        },
      ],
    },
    {
      id: "magnetic",
      title: "Cold from a magnet",
      lines: [
        {
          say: "A new refrigerator has no gas at all. Certain metals, such as gadolinium, get warmer in a magnetic field, because their small magnets line up.",
          cue: "magnetic:1",
          formula: "",
        },
        {
          say: "Now water carries this heat away to the room, while the field stays on.",
          cue: "magnetic:2",
        },
        {
          say: "Take the magnet away. The small magnets mix again, and the metal gets colder than it was at the start.",
          cue: "magnetic:3",
        },
        {
          say: "The cold metal takes heat from the food, and the cycle begins again. Magnetising does the job of the compressor.",
          cue: "magnetic:4",
        },
      ],
      stop: {
        question:
          "Which step of a magnetic refrigerator does the job of the expansion valve?",
        choices: [
          "Giving off heat while the field is on",
          "Taking the field away",
          "Bringing the metal into the field",
          "Taking in heat without the field",
        ],
        answer: 1,
        because:
          "In a valve the pressure falls, and the refrigerant gets cold. Here the field goes away, and the metal gets cold.",
      },
    },
    {
      id: "robot",
      title: "A robot that finds hot spots",
      lines: [
        {
          say: "Our own field needs both sides of this. A robot drives through a factory, and its thermal camera catches the infrared that a hot bearing sends out.",
          cue: "robot:camera,target,rays",
          formula: "E = \\varepsilon\\sigma T^4",
        },
        {
          say: "The controller reads a temperature for each pixel. When the hottest one is above the limit, the robot stops and gives an alarm.",
          cue: "picture:grid,hot,limit,alarm",
          formula: "",
        },
        {
          say: "Shiny metal sends out little, so it looks colder than it is. The program needs the right emissivity.",
          cue: "robot:target,rays",
          formula: "\\varepsilon_{shiny} \\ll 1",
        },
        {
          say: "The robot has to cool itself too. Its case is closed against dust, so a heat pipe leads the heat of the controller to fins outside.",
          cue: "robot:brain,cool",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the need. Then name three advances, and for each one say why it works and where it is used.",
          cue: "write:3",
        },
        {
          say: "End with a limit, such as the price. A small sketch makes it more than a list.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const power = rand.of([150, 240, 360]);
    const area = rand.of([2, 3, 4]);
    const width = rand.of([0.2, 0.4, 0.5]);
    const h = (3.66 * 0.6) / (width / 1000);
    const heat = rand.of([3, 4.5, 6]);
    const flow = rand.of([0.2, 0.25, 0.4]);
    const load = rand.of([40, 60, 80]);
    const minutes = rand.of([15, 20, 30]);
    const melted = (load * minutes * 60) / 200;
    const need = rand.of([3, 3.6, 4.5]);
    const cop = rand.of([2, 2.5, 3]);
    return [
      number(
        `A chip gives off ${power} W through ${area} cm². What is its heat flux, in W/cm²?`,
        power / area,
        "W/cm²",
        `$q = \\dot Q/A = ${power}/${area} = ${tidy(power / area)}$ W/cm². A hot plate for cooking has about 10.`,
      ),
      number(
        `Water with $k = 0.6$ W/m K flows laminar through round channels of ${width} mm. Take $Nu = 3.66$. How big is $h$, in W/m² K?`,
        h,
        "W/m² K",
        `$h = Nu\\,\\dfrac{k}{D} = \\dfrac{3.66 \\times 0.6}{${width / 1000}} = ${tidy(h, 0)}$ W/m² K. In a tube of 20 mm it would be only 110.`,
      ),
      number(
        `A battery gives off ${heat} kW while it is charged fast. ${flow} kg/s of coolant with 3.5 kJ/kg K take this heat. By how many kelvin does the coolant get warmer?`,
        heat / (flow * 3.5),
        "K",
        `$\\Delta T = \\dfrac{\\dot Q}{\\dot m c} = \\dfrac{${heat}}{${flow} \\times 3.5} = ${tidy(heat / (flow * 3.5), 2)}$ K.`,
      ),
      number(
        `A closed case has a loss of ${load} W for ${minutes} minutes. A wax that is already at its melting point takes in all of it, 200 kJ for each kg that melts. How many grams melt?`,
        melted,
        "g",
        `$${load} \\times ${minutes} \\times 60 = ${tidy(load * minutes * 60)}$ J. Divided by 200 J/g: ${tidy(melted)} g. As long as some wax is solid, the temperature stays the same.`,
      ),
      number(
        `The cabin of an electric car needs ${need} kW of heat. An electric heater takes just as much from the battery. How much power does a heat pump with a COP of ${cop} save, in kW?`,
        need - need / cop,
        "kW",
        `The heat pump takes $${need}/${cop} = ${tidy(need / cop, 2)}$ kW. It saves $${need} - ${tidy(need / cop, 2)} = ${tidy(need - need / cop, 2)}$ kW.`,
        3,
      ),
      choice(
        rand,
        "A thermal camera shows 38 °C for a polished steel pipe. A thermometer on it says 85 °C. The camera is set for painted surfaces. What is wrong?",
        [
          "Polished steel has a low emissivity, so it sends out far less infrared",
          "Steel can't send out any infrared",
          "Polished steel conducts the heat away before the camera sees it",
          "A camera always shows the temperature of the air",
        ],
        "The camera works out the temperature from the radiation and the emissivity it was told. A piece of black tape on the pipe would give the right value.",
      ),
      order(
        rand,
        "One cycle of a magnetic refrigerator. Begin when the metal goes into the field.",
        [
          "The small magnets in the metal line up, and it gets warmer",
          "It gives off heat to the room",
          "The field is taken away, and the metal gets cold",
          "It takes in heat from the cold space",
        ],
        "Magnetise, heat out, demagnetise, heat in. It is the same plan as compress, condense, expand, evaporate.",
      ),
      sort(
        rand,
        "Does it use latent heat, or not?",
        {
          "Latent heat": [
            "Heat pipe in a laptop",
            "Wax that melts around a battery",
          ],
          "No latent heat": [
            "Cold water in microchannels",
            "Oil with fine powder in it",
            "A metal that is magnetised",
          ],
        },
        "Latent heat needs a change of phase: a heat pipe boils and condenses, and wax melts. The others only get warmer or colder.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Electronics and motors get smaller, but their losses do not. Describe three modern ways to carry heat away from them. For each, say why it works and give one use.",
      guide: [
        [
          1,
          "The need: the same heat from a smaller area is a bigger heat flux, $q = \\dot Q/A$, and fins in air are not enough",
        ],
        [
          1,
          "Microchannels: in laminar flow $h = Nu\\,k/D$, so narrow channels have a large $h$. Used for processors and lasers",
        ],
        [
          1,
          "Heat pipe: it boils and condenses, so a little liquid carries much heat without a pump. Used in laptops and satellites",
        ],
        [
          1,
          "Phase change material: it melts at a constant temperature and takes in peaks of heat. Used around batteries. A nanofluid or a printed exchanger counts too",
        ],
      ],
      figure: {
        label: "Fins with air, and microchannels with water.",
        draw: coolers,
      },
    }),
    () => ({
      ask: "How can a magnet make something cold? Explain the four steps of a magnetic refrigerator with a sketch, compare them with the usual cycle, and name an advantage and a drawback.",
      guide: [
        [
          1,
          "Magnetise: the small magnets in the metal line up, and it warms. Like the compressor",
        ],
        [1, "Field on: it gives off heat to the room. Like the condenser"],
        [
          1,
          "Field off: the directions mix again, and it cools. Like the valve. Then it takes in heat from the cold space, like the evaporator",
        ],
        [
          1,
          "Advantage: no refrigerant that harms the climate, and little noise. Drawback: strong magnets are expensive, and each step changes the temperature by only a few kelvin",
        ],
      ],
      figure: {
        label: "The four steps of magnetic refrigeration.",
        draw: magnetic,
      },
    }),
    () => ({
      ask: "At night, a small vehicle without a driver shall go past the motors of a factory and report every bearing that is above 70 °C. Name its main parts, describe how it decides, and explain how it keeps its own electronics cool in a closed case.",
      guide: [
        [
          2,
          "Parts: thermal camera, controller, motor drivers with wheels, battery, sensors against bumping, and a radio link",
        ],
        [
          1,
          "How it decides: it reads the temperature of each pixel, takes the hottest and compares it with 70 °C. Above that it stops, saves the place and gives an alarm",
        ],
        [
          1,
          "Correct reading: set the emissivity, because shiny metal looks too cold",
        ],
        [
          2,
          "Own cooling: a heat pipe from the controller to fins outside the case, and wax for short peaks. So no dust gets in",
        ],
      ],
      figure: { label: "The robot and its parts.", draw: robot },
    }),
  ],
  past: {
    test: [],
    final: [
      "89440c58-be22-4680-9133-afa5a94c7111",
      "9a5fbe50-896b-458a-92a4-aca0a4c7b50f",
      "cd654707-3ff6-49f4-b8c1-fc1272451419",
      "d2895d9d-a58e-48fe-81e6-5c5cc45e84e8",
      "1e5fbfb3-c605-4853-b188-e804b0677074",
    ],
  },
};
export default lesson;
