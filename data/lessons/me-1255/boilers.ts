import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const teal = (part: string): Look => ({ part, tone: "action" });

/** Three flames on a grate that is `w` wide. */
const fire = (x: number, y: number, w: number, part = "fire"): Draw => [
  path(`M${x} ${y}h${w}`, { part }),
  [0.2, 0.5, 0.8].map((k) =>
    path(`M${x + k * w - 12} ${y - 4}q-6 -18 12 -38q18 20 12 38`, teal(part)),
  ),
];

/** Small waves, the surface of the water. */
const surface = (x1: number, x2: number, y: number): Draw => {
  const count = Math.round((x2 - x1) / 40);
  return path(
    `M${x1} ${y}` +
      `q${(x2 - x1) / count / 4} -7 ${(x2 - x1) / count / 2} 0t${(x2 - x1) / count / 2} 0`.repeat(
        count,
      ),
    { part: "water", tone: "soft" },
  );
};

/** Hot gas in tubes, water around them. */
const fireTube: Draw = [
  box(150, 86, 370, 244, [], { part: "shell" }),
  path("M150 170H40V340H150", { part: "fire" }),
  fire(56, 318, 82),
  surface(150, 520, 146),
  [212, 252, 292].map((y) => [
    path(`M150 ${y - 11}H520M150 ${y + 11}H520`, { part: "tubes" }),
    arrow(130, y, 545, y, teal("gas")),
  ]),
  path("M520 330H590V200M520 180H540V60M590 200V60", { part: "chimney" }),
  arrow(565, 150, 565, 74, teal("gas")),
  text(335, 174, "water", { part: "water" }),
  text(260, 118, "steam", { part: "steam" }),
  arrow(400, 84, 400, 26, { part: "steam" }),
  text(335, 364, "hot gas inside the tubes", { part: "gas", tone: "action" }),
];

/** Water in tubes, hot gas around them. */
const waterTube: Draw = [
  path("M190 20H470a50 50 0 0 1 0 100H190a50 50 0 0 1 0 -100z", {
    part: "drum",
  }),
  surface(142, 518, 66),
  text(330, 94, "water", { part: "water" }),
  text(250, 43, "steam", { part: "steam" }),
  arrow(420, 18, 420, -12, { part: "steam" }),
  path("M190 120V290M214 120V290M190 290H214", { part: "back" }),
  path("M446 120V225M470 120V225M446 225H470", { part: "front" }),
  [
    [200, 150],
    [235, 180],
    [270, 210],
  ].map(([y1, y2]) =>
    path(`M214 ${y1 - 7}L446 ${y2 - 7}M214 ${y1 + 7}L446 ${y2 + 7}`, {
      part: "tubes",
    }),
  ),
  arrow(202, 140, 202, 190, { part: "back" }),
  arrow(458, 190, 458, 134, { part: "front" }),
  path("M110 40V390M560 40V390", { part: "wall" }),
  fire(240, 386, 200),
  arrow(290, 338, 290, 284, teal("gas")),
  arrow(390, 338, 390, 252, teal("gas")),
  text(150, 336, "hot", teal("gas")),
  text(150, 366, "gas", teal("gas")),
  arrow(516, 330, 516, 140, teal("gas")),
];

/** A drum with everything that is mounted on it. Names show when needed. */
const name = (x: number, y: number, words: string, part: string, at?: "end") =>
  text(x, y, words, { part, only: true, tone: "action", ...(at && { at }) });
const mounted: Draw = [
  path("M170 130H510a30 90 0 0 1 0 180H170a30 90 0 0 1 0 -180z", {}),
  surface(144, 536, 200),
  // The furnace tube inside, with the plug in its crown.
  path("M150 292V262H400V310", { tone: "soft" }),
  path("M262 262v-12h20v12z", { ...teal("plug"), fill: true }),
  // Water level indicator.
  path("M145 180H100V240H146M92 176h16v68h-16z", { part: "level" }),
  line(92, 205, 108, 205, teal("level")),
  // Safety valve with its spring.
  path(
    "M220 130V100M204 100h32M220 100l-9 -8l18 -8l-18 -8l18 -8l-9 -8M204 60h32",
    {
      part: "safety",
    },
  ),
  // Pressure gauge.
  path("M340 130V104", { part: "gauge" }),
  circle(340, 78, 26, [], { part: "gauge" }),
  line(340, 78, 354, 62, teal("gauge")),
  // Stop valve on the steam pipe.
  path(
    "M450 130V86H478M478 70L510 102V70L478 102zM510 86H600M494 86V56M480 56h28",
    {
      part: "stop",
    },
  ),
  // Feed check valve.
  path("M536 250H562M562 234L594 266V234L562 266zM594 250H640", {
    part: "feed",
  }),
  // Blow off cock.
  path("M460 310V332M444 332L476 364H444L476 332zM460 364V390", {
    part: "blow",
  }),
  name(110, 344, "water level", "level"),
  name(150, 32, "safety valve", "safety"),
  name(390, 32, "pressure gauge", "gauge"),
  name(530, 32, "stop valve", "stop"),
  text(612, 176, "feed check", { ...teal("feed"), only: true, small: true }),
  text(612, 206, "valve", { ...teal("feed"), only: true, small: true }),
  name(424, 374, "blow off cock", "blow", "end"),
  name(272, 232, "fusible plug", "plug"),
];

/** The way of the hot gas, with the three devices that take its heat. */
const coil = (x: number, part: string, words: string, y: number): Draw => [
  path(`M${x} 120V260h16V120h16V260h16V120`, { part, tone: "action" }),
  text(x + 24, y, words, { part }),
];
const gasWay: Draw = [
  path("M20 110H590M20 280H590", { part: "wall" }),
  path("M590 110V30M640 280V30M590 280H640", { part: "wall" }),
  text(76, 196, "furnace", { part: "furnace" }),
  coil(180, "super", "superheater", 74),
  coil(330, "eco", "economiser", 316),
  coil(480, "air", "air heater", 74),
  arrow(140, 196, 172, 196, { part: "gas" }),
  arrow(254, 196, 316, 196, { part: "gas" }),
  arrow(404, 196, 466, 196, { part: "gas" }),
  arrow(554, 196, 612, 196, { part: "gas" }),
  arrow(615, 150, 615, 50, { part: "gas" }),
  text(204, 360, "steam", { part: "super", tone: "action" }),
  text(354, 360, "feed water", { part: "eco", tone: "action" }),
  text(504, 360, "fresh air", { part: "air", tone: "action" }),
];

const lesson: Lesson = {
  id: "boilers",
  course: "ME 1255",
  title: "Boilers: kinds, mountings and accessories",
  topics: ["Boiler"],
  asked:
    "Six finals asked for 3 or 4 marks. Five of them wanted water tube against fire tube, three what makes a good boiler, and two what mountings and accessories are for.",
  recap: "write",
  stages: {
    fireTube: {
      label:
        "A fire tube boiler. Hot gas from the fire on the left flows through three tubes to the chimney on the right. The tubes lie in a shell full of water, and steam leaves at the top.",
      draw: fireTube,
    },
    waterTube: {
      label:
        "A water tube boiler. A drum with water and steam lies on top. Water goes down at the back, rises through sloping tubes and goes back up at the front. The fire is below, and its hot gas flows around the tubes.",
      draw: waterTube,
    },
    compare: {
      head: ["", "Water tube", "Fire tube"],
      rows: [
        ["In the tubes", "water", "hot gas"],
        ["Pressure", "high, over 100 bar", "low, up to about 25 bar"],
        ["Steam", "fast, much", "slow, little"],
        [
          "If a tube bursts",
          "less water, less danger",
          "much water, big danger",
        ],
        ["Cost and care", "higher, pure water", "lower, simple"],
        [
          "Examples",
          "Babcock and Wilcox, La Mont",
          "Cochran, Lancashire, locomotive",
        ],
      ],
    },
    mounted: {
      label:
        "A boiler drum with its mountings: water level indicator on the left, safety valve, pressure gauge and stop valve on top, feed check valve on the right, blow off cock at the bottom, and a fusible plug in the crown of the furnace.",
      draw: mounted,
    },
    gasWay: {
      label:
        "The way of the hot gas from the furnace to the chimney. It passes the superheater, which heats steam, the economiser, which warms feed water, and the air heater, which warms fresh air.",
      draw: gasWay,
    },
    good: {
      points: [
        "Much steam from little fuel",
        "Safe, with all mountings",
        "Quick to start, and quick to follow the load",
        "Light and small",
        "Easy to reach, clean and repair",
        "Cheap to buy, with little care needed",
      ],
    },
    write: {
      steps: [
        "Boiler: a closed vessel that turns water into steam with the heat of a fuel",
        "Water tube or fire tube: say what is inside the tubes, then pressure, steam, danger, examples",
        "Mountings: for safety and control",
        "Accessories: for a better efficiency",
        "A good boiler: much steam, safe, quick, small, easy to clean",
      ],
    },
  },
  scenes: [
    {
      id: "kinds",
      title: "Which is in the tubes?",
      lines: [
        {
          say: "A boiler, or steam generator, is a closed vessel. The heat of a fuel turns water into steam in it.",
          cue: "fireTube",
        },
        {
          say: "Heat needs a big surface to get into the water. So we use many tubes. The question is what flows inside them.",
          cue: "fireTube:tubes",
        },
        {
          say: "In a fire tube boiler, the hot gas goes through the tubes, and the water is around them, in one big shell.",
          cue: "fireTube:gas,water,shell",
        },
        {
          say: "In a water tube boiler it is the other way round. The water is inside the tubes, and the hot gas flows around them.",
          cue: "waterTube:gas,tubes",
        },
        {
          say: "Warm water with bubbles is lighter, so it rises at the front. Cooler water sinks at the back. The water moves by itself.",
          cue: "waterTube:back,front,drum",
        },
      ],
      stop: {
        question: "Why can a water tube boiler stand a much higher pressure?",
        choices: [
          "Its fire is smaller",
          "The pressure is held by narrow tubes, not by one wide shell",
          "Its water moves by itself",
          "The gas presses against the water from outside",
        ],
        answer: 1,
        because:
          "The stress in a wall grows with the diameter. A narrow tube can hold a pressure that would burst a wide shell of the same thickness.",
      },
    },
    {
      id: "compare",
      title: "Side by side",
      lines: [
        {
          say: "Narrow tubes can hold high pressure, so power stations use water tube boilers. They also make steam fast.",
          cue: "compare:3",
        },
        {
          say: "If a tube bursts, only a little water escapes. A shell full of hot water is far more dangerous.",
          cue: "compare:4",
        },
        {
          say: "But the fire tube boiler is simple and cheap. Small factories use it. Learn two examples of each kind.",
          cue: "compare:6",
        },
      ],
    },
    {
      id: "mountings",
      title: "Mountings: for safety",
      lines: [
        {
          say: "Mountings are fitted on the boiler, and it may not run without them. The first one shows how high the water stands.",
          cue: "mounted:level",
        },
        {
          say: "The pressure gauge shows the pressure. If it gets too high, the safety valve opens and lets steam out.",
          cue: "mounted:gauge,safety",
        },
        {
          say: "The stop valve lets steam go to the engine, or stops it. The feed check valve lets water in, and never back out.",
          cue: "mounted:stop,feed",
        },
        {
          say: "The blow off cock sits at the lowest point. It empties the boiler, and removes mud.",
          cue: "mounted:blow",
        },
        {
          say: "If the water sinks too low, the fusible plug gets hot and melts. Then steam and water put out the fire.",
          cue: "mounted:plug",
        },
      ],
      stop: {
        question:
          "The feed pump stops. Which mounting keeps the water from flowing back out?",
        choices: [
          "The blow off cock",
          "The stop valve",
          "The safety valve",
          "The feed check valve",
        ],
        answer: 3,
        because:
          "A check valve opens in one direction only. The pressure inside the boiler shuts it when the pump stops.",
      },
    },
    {
      id: "accessories",
      title: "Accessories: for efficiency",
      lines: [
        {
          say: "Accessories make the plant better. Most of them take heat that would leave through the chimney.",
          cue: "gasWay:gas,wall,furnace",
        },
        {
          say: "The superheater makes the steam hotter than its boiling point, at the same pressure.",
          cue: "gasWay:super",
        },
        {
          say: "The economiser warms the water before it enters the boiler, so less coal is burnt.",
          cue: "gasWay:eco",
        },
        {
          say: "The air heater warms the air for the fire. One more accessory, the feed pump, presses water in against the boiler pressure.",
          cue: "gasWay:air",
        },
      ],
    },
    {
      id: "good",
      title: "A good boiler",
      lines: [
        {
          say: "What do we want from a boiler? Much steam from little fuel, and safety. It should also start fast, and be easy to clean.",
          cue: "good",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the boiler in one sentence.",
          cue: "write:1",
        },
        {
          say: "For the difference, start with what flows inside the tubes. Everything else follows from it.",
          cue: "write:2",
        },
        {
          say: "Mountings are for safety. Accessories are for efficiency.",
          cue: "write:4",
        },
        {
          say: "And four or five points for a good boiler.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const job = rand.of([
      ["shows how much water is in the boiler", "Water level indicator"],
      ["lets steam out when the pressure gets too high", "Safety valve"],
      ["takes mud out at the lowest point", "Blow off cock"],
      ["melts when the water sinks too low", "Fusible plug"],
    ]);
    const others = [
      "Water level indicator",
      "Safety valve",
      "Blow off cock",
      "Fusible plug",
    ].filter((one) => one !== job[1]);
    return [
      sort(
        rand,
        "Water tube boiler or fire tube boiler?",
        {
          "Water tube": [
            "Used in big power stations",
            "Pressures above 100 bar",
            "Babcock and Wilcox",
          ],
          "Fire tube": [
            "Hot gas flows inside the tubes",
            "Lancashire",
            "One wide shell holds all the water",
          ],
        },
        "Water inside narrow tubes: high pressure and fast steam. Gas inside the tubes: a simple shell for small plants.",
      ),
      sort(
        rand,
        "Mounting or accessory?",
        {
          Mounting: ["Safety valve", "Fusible plug", "Pressure gauge"],
          Accessory: ["Economiser", "Superheater", "Air heater"],
        },
        "A mounting is needed for safety and control. An accessory raises the efficiency.",
      ),
      choice(
        rand,
        `Which mounting ${job[0]}?`,
        [job[1], ...others],
        "Read the name as a job: level indicator shows, safety valve releases, blow off cock empties, and the plug melts, which is what fusible means.",
      ),
      order(
        rand,
        "The hot gas goes from the furnace to the chimney. In which order does it pass these?",
        ["Superheater", "Economiser", "Air heater"],
        "The hottest gas heats the hottest thing, steam. The coolest gas is still warm enough for fresh air.",
      ),
      choice(
        rand,
        "What does an economiser do?",
        [
          "It warms the feed water with waste gas",
          "It heats steam above its boiling point",
          "It warms the air for the fire with waste gas",
          "It limits the fuel that the fire gets",
        ],
        "It saves fuel because the water enters the boiler warm. A superheater heats steam, and an air heater warms the air for the fire.",
      ),
      choice(
        rand,
        "Why is a burst tube less dangerous in a water tube boiler?",
        [
          "Little water is in each tube, so little of it turns into steam at once",
          "The gas around the tubes cools the water at once",
          "Its pressure is lower than in a fire tube boiler",
          "The safety valve closes all the other tubes",
        ],
        "When the pressure falls suddenly, hot water flashes into steam. A shell holds tonnes of it, and a tube only a little.",
      ),
      sort(
        rand,
        "What does each accessory heat?",
        {
          Steam: ["Superheater"],
          Water: ["Economiser"],
          Air: ["Air preheater"],
        },
        "All three use the hot gas on its way to the chimney.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a steam generator? Compare a water tube boiler with a fire tube boiler in four points, and give an example of each.",
      guide: [
        [
          1,
          "A closed vessel in which the heat of a fuel turns water into steam under pressure",
        ],
        [
          1,
          "Water tube: water inside, hot gas around. Fire tube: hot gas inside, water around",
        ],
        [
          1,
          "Three more, such as: high against low pressure, fast against slow steam, less against more danger when it bursts, dear against cheap",
        ],
        [
          1,
          "Water tube: Babcock and Wilcox or La Mont. Fire tube: Cochran, Lancashire, Cornish or locomotive",
        ],
      ],
      figure: {
        label:
          "A water tube boiler: a drum on top, sloping tubes with water below it, and the fire with its hot gas around the tubes.",
        draw: waterTube,
      },
    }),
    () => ({
      ask: "What is the difference between boiler mountings and boiler accessories? Give the job of a safety valve, a fusible plug, an economiser and a superheater.",
      guide: [
        [
          1,
          "Mountings are needed for safety and control, and accessories raise the efficiency of the plant",
        ],
        [
          1,
          "Safety valve: lets steam out above the allowed pressure. Fusible plug: melts when the water is too low, and puts out the fire",
        ],
        [
          1,
          "Economiser: warms feed water with waste gas. Superheater: heats steam above its boiling point at the same pressure",
        ],
      ],
      figure: {
        label:
          "The hot gas on its way from the furnace past superheater, economiser and air heater to the chimney.",
        draw: gasWay,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "5285f1d0-7da6-4784-88ab-df04bf36d9ea",
      "6ab9b071-6f0a-41ae-a8b3-dffbe1935eba",
      "6c39aefc-e49b-475d-b006-c7f9330a4efc",
      "e9890d42-bf94-4696-8235-b758de1da704",
      "3526bb3d-2beb-401c-adff-a5ecdcd45432",
      "8ef8087c-5381-4054-af49-4b1b4b49e316",
    ],
  },
};
export default lesson;
