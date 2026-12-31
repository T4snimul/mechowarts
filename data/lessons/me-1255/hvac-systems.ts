import { arrow, box, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { head, tidy } from "./parts-me1255-c";

type Part = "filter" | "coil" | "spray" | "fan";
type Placed = [x: number, kind: Part, name: string, below?: boolean];

/** What stands in the duct, which is between 120 and 200 high. */
const inDuct: Record<Part, (x: number, part: string) => Draw> = {
  filter: (x, part) => [
    path(`M${x - 12} 122V198M${x + 12} 122V198`, { part }),
    path(
      `M${x - 12} 140L${x + 12} 124M${x - 12} 164L${x + 12} 148M${x - 12} 188L${x + 12} 172`,
      { part },
    ),
  ],
  coil: (x, part) =>
    path(
      `M${x} 104V122L${x + 18} 129L${x - 18} 142L${x + 18} 155L${x - 18} 168L${x + 18} 181L${x} 190V216`,
      { part, tone: "action" },
    ),
  spray: (x, part) => [
    path(`M${x - 14} 104V178`, { part, tone: "action" }),
    [134, 156, 178].map((y) =>
      path(
        `M${x - 6} ${y - 8}L${x + 14} ${y - 13}M${x - 6} ${y}H${x + 16}M${x - 6} ${y + 8}L${x + 14} ${y + 13}`,
        {
          part,
          tone: "action",
        },
      ),
    ),
  ],
  fan: (x, part) => [
    circle(x, 160, 30, [], { part }),
    path(
      `M${x} 160Q${x + 6} 138 ${x + 22} 146zM${x} 160Q${x + 16} 176 ${x} 186zM${x} 160Q${x - 22} 168 ${x - 22} 146z`,
      { part, fill: true },
    ),
  ],
};

/** An air handling unit with its room. The parts are named p1, p2 and so on. */
const unit = (parts: Placed[]): Draw => [
  path("M96 120H540M96 200H540", { part: "duct" }),
  arrow(0, 160, 84, 160, { part: "fresh", tone: "action" }),
  text(38, 128, "fresh", { part: "fresh" }),
  parts.map(([x, kind, name, below], i) => [
    inDuct[kind](x, `p${i + 1}`),
    text(x, below ? 240 : 76, name, { part: `p${i + 1}` }),
  ]),
  box(540, 90, 136, 140, "room", { part: "room" }),
  arrow(610, 86, 610, 26, { part: "exhaust" }),
  text(610, 4, "exhaust", { part: "exhaust" }),
  path("M610 230V352H60V176", { part: "return" }),
  head(330, 352, "left", { part: "return" }),
  text(330, 320, "return air", { part: "return" }),
];

const winter = unit([
  [130, "filter", "filter"],
  [212, "coil", "preheater", true],
  [306, "spray", "humidifier"],
  [396, "coil", "reheater", true],
  [482, "fan", "fan"],
]);
const summer: Draw = [
  unit([
    [130, "filter", "filter"],
    [240, "coil", "cooling coil", true],
    [370, "coil", "heater"],
    [482, "fan", "fan"],
  ]),
  path(
    "M272 146q-6 9 0 12q6 -3 0 -12M284 172q-6 9 0 12q6 -3 0 -12M268 182q-6 9 0 12q6 -3 0 -12",
    { part: "p2 drops", tone: "action" },
  ),
];
const year = unit([
  [130, "filter", "filter"],
  [212, "coil", "cooler", true],
  [306, "coil", "heater"],
  [396, "spray", "humidifier", true],
  [482, "fan", "fan"],
]);

/** The two water rings of a big building. */
const water: Draw = [
  path("M60 120V150L82 160L38 180L82 200L38 220L82 240L60 250V290", {
    part: "coil",
    tone: "action",
  }),
  text(100, 200, "coil", { part: "coil", at: "start" }),
  path("M60 120V90H250M60 290V320H250", { part: "chilled" }),
  head(150, 90, "left", { part: "chilled" }),
  head(150, 320, "right", { part: "chilled" }),
  text(150, 58, "7 °C", { part: "chilled" }),
  text(150, 354, "12 °C", { part: "chilled" }),
  box(250, 70, 130, 270, "chiller", { part: "chiller" }),
  path("M380 90H520M600 320H380", { part: "warm" }),
  head(450, 90, "right", { part: "warm" }),
  head(440, 320, "left", { part: "warm" }),
  text(450, 58, "37 °C", { part: "warm" }),
  text(450, 354, "32 °C", { part: "warm" }),
  path("M520 60L500 330H660L640 60z", { part: "tower" }),
  path("M520 90H626", { part: "tower" }),
  [540, 580, 620].map((x) =>
    path(`M${x} 102L${x - 10} 130M${x} 102V132M${x} 102L${x + 10} 130`, {
      part: "tower",
      tone: "action",
    }),
  ),
  path("M506 270Q532 260 558 270T610 270T655 270", { part: "tower" }),
  arrow(580, 238, 580, 160, { part: "tower air" }),
  text(598, 200, "air", { part: "tower air", at: "start" }),
  arrow(580, 50, 580, 0, { part: "tower air" }),
  text(580, 374, "tower", { part: "tower" }),
];

const lesson: Lesson = {
  id: "hvac-systems",
  course: "ME 1255",
  title: "Air conditioning and HVAC systems",
  topics: ["HVAC systems"],
  asked:
    "In four finals, for 3 to 4 marks: a sketch of a winter or year round system, the factors of comfort, or the design for a factory.",
  recap: "write",
  stages: {
    winter: {
      label:
        "A winter system. Fresh air and return air go through a filter, a preheater, a humidifier, a reheater and a fan into the room. Some air of the room leaves as exhaust, and the rest returns along the bottom.",
      draw: winter,
    },
    summer: {
      label:
        "A summer system. The air goes through a filter, a cold coil where water drips off, a small heater and a fan into the room.",
      draw: summer,
    },
    year: {
      label:
        "A year round system. The duct holds a filter, a cooler, a heater, a humidifier and a fan.",
      draw: year,
    },
    comfort: {
      head: ["Factor", "Comfortable", "Set by"],
      rows: [
        ["Temperature", "22 to 26 °C", "coils"],
        ["Humidity", "40 to 60%", "coil, spray"],
        ["Clean air", "no dust or smell", "filter, fresh air"],
        ["Air motion", "about 0.2 m/s", "fan, outlets"],
      ],
    },
    water: {
      label:
        "Two rings of water. The left one brings water of 7 degrees from the chiller to the cooling coil, and it returns with 12. The right one takes water of 37 degrees from the chiller to the cooling tower. It is sprayed there against rising air, and returns with 32.",
      draw: water,
    },
    mill: {
      head: ["In a cloth mill", "Because"],
      rows: [
        ["High humidity", "Dry yarn breaks"],
        ["Steady temperature", "The machines are hot"],
        ["Strong filters", "Fibres fill the air"],
        ["Fresh air", "For the workers"],
        ["Sensors, a spare fan", "A stop spoils the cloth"],
      ],
    },
    write: {
      steps: [
        "HVAC: heating, ventilation and air conditioning",
        "Control four things: temperature, humidity, clean air, motion",
        "Winter: filter, preheater, humidifier, reheater, fan",
        "Summer: filter, cold coil, small heater, fan",
        "Always draw fresh air, return air and exhaust",
      ],
    },
  },
  scenes: [
    {
      id: "comfort",
      title: "More than cold air",
      lines: [
        {
          say: "Refrigeration only makes something cold. Air conditioning looks after the whole air of a room, in winter as in summer.",
          cue: "year",
        },
        {
          say: "It controls four things: the temperature, the humidity, how clean the air is, and how fast it moves.",
          cue: "comfort:4",
        },
        {
          say: "Too dry, and your throat hurts. Too wet, and sweat can't evaporate, so your body can't cool itself.",
          cue: "comfort:2",
        },
        {
          say: "H V A C means heating, ventilation and air conditioning. Ventilation is the change of old air for fresh air.",
          text: "HVAC means heating, ventilation and air conditioning. Ventilation is the change of old air for fresh air.",
          cue: "comfort:3",
        },
      ],
    },
    {
      id: "winter",
      title: "Winter: heat and water",
      lines: [
        {
          say: "Every system is a ring. A fan sends air to the room, and most of it returns, because it cost money to treat it.",
          cue: "winter:p5,room,return",
        },
        {
          say: "Some old air leaves as exhaust, and the same amount of fresh air comes in. Both mix, and a filter takes out the dust.",
          cue: "winter:exhaust,fresh,p1",
        },
        {
          say: "Cold air holds little water. If we only heat it, it is far too dry. So winter needs heat and water.",
          cue: "winter:p2,p3,p4",
        },
        {
          say: "The preheater comes first, so that the water of the humidifier can't freeze and evaporates well.",
          cue: "winter:p2,p3",
        },
        {
          say: "The humidifier adds the water, and that cools the air. So a reheater brings it to the right temperature.",
          cue: "winter:p3,p4",
        },
      ],
      stop: {
        question: "Why does a winter system heat the air twice?",
        choices: [
          "The first coil is too small to do it alone",
          "The filter cools the air in between",
          "The spray works better in warm air, and it cools the air again",
          "The second coil only works when the first one fails",
        ],
        answer: 2,
        because:
          "Warm air can take up water, and the spray can't freeze. Evaporating takes heat from the air, so it has to be warmed again.",
      },
    },
    {
      id: "summer",
      title: "Summer: cold and dry",
      lines: [
        {
          say: "Summer air is hot and wet. It meets a coil that is colder than its dew point, so water drips off.",
          cue: "summer:p2,drops",
        },
        {
          say: "Now it is dry enough, but too cold for the room. A small heater warms it a little.",
          cue: "summer:p3",
        },
        {
          say: "A year round system has all of them in one duct. In summer the cooler works, and in winter the heater and the humidifier.",
          cue: "year:p2,p3,p4",
        },
      ],
      stop: {
        question:
          "In summer the cooler of a year round system runs, but the air of the room stays too wet. What should you change first?",
        choices: [
          "Make the coil colder than the dew point of the air",
          "Switch on the humidifier as well",
          "Close the return air and use only fresh air",
          "Run the fan faster, so that more air comes",
        ],
        answer: 0,
        because:
          "Water leaves the air only below its dew point. A faster fan gives the air less time at the coil, and fresh summer air brings even more water.",
      },
    },
    {
      id: "water",
      title: "Where the heat goes",
      lines: [
        {
          say: "In a big building, one chiller cools water, and pipes bring it to the coils of all floors. A chiller is a big refrigerating machine.",
          cue: "water:chiller,chilled,coil",
        },
        {
          say: "Its condenser has to get rid of the heat. A second ring of water carries it up to the cooling tower.",
          cue: "water:chiller,warm,tower",
        },
        {
          say: "There it falls as spray, and air blows through it. A little water evaporates and takes the heat with it, so the rest gets cooler.",
          cue: "water:tower,air",
        },
      ],
    },
    {
      id: "mill",
      title: "Air for a factory",
      lines: [
        {
          say: "In industry, the product decides, and not the people. Take a factory for cloth: dry yarn breaks, and it gets charged by rubbing.",
          cue: "mill:1",
        },
        {
          say: "So first control the humidity, then the heat of the machines, then the fibres in the air. Sensors have to hold all of it steady.",
          cue: "mill:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the four things that comfort needs. Then draw the duct with its parts in the right order.",
          cue: "write:2",
        },
        {
          say: "Winter adds heat and water. Summer takes both out.",
          cue: "write:4",
        },
        {
          say: "Don't forget the ring: fresh air, return air and exhaust.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const out = rand.of([34, 36, 38]);
    const share = rand.of([20, 25, 30]);
    const mixed = (share * out + (100 - share) * 24) / 100;
    const cooling = rand.of([210, 350, 420]);
    const cop = rand.of([3.5, 4, 5]);
    const people = rand.of([40, 60, 120]);
    const flow = rand.of([1.5, 2.5, 4]);
    const [cold, warm] = rand.of([
      [5, 20],
      [8, 24],
      [10, 22],
    ]);
    return [
      number(
        `A system mixes ${share}% fresh air of ${out} °C with return air of 24 °C. How warm is the mixture, in °C? Count the percent by mass.`,
        mixed,
        "°C",
        `$\\dfrac{${share} \\times ${out} + ${100 - share} \\times 24}{100} = ${tidy(mixed, 1)}$ °C. It lies nearer to the air that there is more of.`,
      ),
      number(
        `A chiller cools a building with ${cooling} kW and has a COP of ${cop}. How much heat does the cooling tower have to get rid of, in kW?`,
        cooling * (1 + 1 / cop),
        "kW",
        `The compressor needs $${cooling}/${cop} = ${tidy(cooling / cop, 1)}$ kW, and that also ends in the condenser: $${cooling} + ${tidy(cooling / cop, 1)} = ${tidy(cooling * (1 + 1 / cop), 1)}$ kW.`,
      ),
      number(
        `Chilled water leaves a chiller at 7 °C and returns at 12 °C. It has to carry ${cooling} kW. How much water flows, in kg/s? Take 4.2 kJ/kg K.`,
        cooling / 21,
        "kg/s",
        `$\\dot m = \\dfrac{\\dot Q}{c\\,\\Delta T} = \\dfrac{${cooling}}{4.2 \\times 5} = ${tidy(cooling / 21, 1)}$ kg/s.`,
      ),
      number(
        `A class room for ${people} students needs 8 litres of fresh air in a second for each of them. How much is that for the whole room, in m³ per minute?`,
        people * 0.48,
        "m³/min",
        `$${people} \\times 8 = ${people * 8}$ litres in a second. Times 60 and divided by 1000: ${tidy(people * 0.48, 1)} m³/min.`,
      ),
      number(
        `The reheater of a winter system warms ${flow} kg/s of air from ${cold} °C to ${warm} °C. How much power does it need, in kW? Take 1.02 kJ/kg K.`,
        flow * 1.02 * (warm - cold),
        "kW",
        `$${flow} \\times 1.02 \\times (${warm} - ${cold}) = ${tidy(flow * 1.02 * (warm - cold), 1)}$ kW.`,
      ),
      order(
        rand,
        "Fresh and return air have mixed in a winter system. Put the parts in the order that the air meets them.",
        ["Filter", "Preheater", "Humidifier", "Reheater", "Room"],
        "The filter comes first and keeps the coils clean. The humidifier needs warm air, and it cools the air, so it stands between the two heaters.",
      ),
      sort(
        rand,
        "What does each part do?",
        {
          Chiller: ["Makes cold water for the coils"],
          "Cooling tower": [
            "Gives the heat of the condenser to the air outside",
            "Cools warm water with outside air",
          ],
          Humidifier: ["Adds water to dry winter air"],
        },
        "Chiller and tower work together: one collects the heat of the building, the other gets rid of it. The humidifier works on the air of the room.",
      ),
      choice(
        rand,
        "Why does a system not use only fresh air?",
        [
          "Treating all of it from outside would take much more energy",
          "Fresh air has too little oxygen for a closed room",
          "The fan can't pull air in from outside",
          "The filter works only with air that returns",
        ],
        "The return air is already almost right. Only as much fresh air is needed as people and smells ask for. An operating room is different: there hygiene comes first.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is comfort air conditioning? Draw a year round air conditioning system, name its parts, and say which of them work in summer and which in winter.",
      guide: [
        [
          1,
          "It keeps temperature, humidity, cleanness and motion of the air so that people feel well",
        ],
        [
          1,
          "The sketch: fresh air, return air, filter, cooling coil, heating coil, humidifier, fan, room and exhaust, with arrows",
        ],
        [
          1,
          "Summer: the cooling coil is below the dew point, so it cools and dries the air. The heater can warm it a little",
        ],
        [
          1,
          "Winter: the cooling coil is off, the heating coil warms the air and the humidifier adds water",
        ],
      ],
      figure: {
        label:
          "A year round system: filter, cooler, heater, humidifier and fan in one duct, with fresh air, return air and exhaust.",
        draw: year,
      },
    }),
    () => ({
      ask: "You plan the HVAC system of a factory that spins cotton. Which things have to be controlled, why, and with which equipment?",
      guide: [
        [
          1,
          "Relative humidity, high and steady: dry yarn breaks and gets charged. Humidifier with a sensor",
        ],
        [
          1,
          "Temperature: machines give off a lot of heat. Chiller, cooling coils and a control loop",
        ],
        [
          1,
          "Dust and fibres, fresh air for the workers, and the motion of the air. Filters, fans, exhaust, and spare parts so that it never stops",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "1461013d-2bbf-41d1-bfa4-52ae7bc7a727",
      "358e4013-ceb6-4f2a-ace3-11d536ee40ed",
      "60b2200e-ba97-423c-9ca8-9e32fa8dc3a2",
      "77fa3fe0-8ec1-43a0-b2e6-ad666555c727",
      "c28eb5e2-cc50-444f-a9bb-cb9d46ed0025",
      "2da5fd7d-e4e5-4927-b739-57891c04b8a9",
    ],
  },
};
export default lesson;
