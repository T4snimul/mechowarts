import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, tidy, tile } from "./parts-mte1101-c";

/** A rice plant, standing on (x, y). */
const plant = (x: number, y: number): Draw =>
  path(
    `M${x} ${y}V${y - 44}M${x} ${y - 14}Q${x - 20} ${y - 26} ${x - 22} ${y - 48}M${x} ${y - 14}Q${x + 20} ${y - 26} ${x + 22} ${y - 48}`,
    { part: "field" },
  );

/** Water on demand: the soil decides, and not the clock. */
const irrigation: Draw = [
  line(20, 330, 660, 330, { part: "field" }),
  [90, 160, 230, 300, 370].map((x) => plant(x, 330)),
  path("M408 316h20v64l-10 14l-10 -14z", { part: "probe", tone: "action" }),
  text(512, 372, "soil sensor", { part: "probe", tone: "action" }),
  arrow(418, 306, 418, 222, { part: "probe", tone: "action" }),
  tile(330, 130, 176, 84, ["controller", "with radio"], { part: "brain" }),
  // A cloud, where the forecast is and the farmer looks in.
  path("M120 94q-34 0 -34 -28t34 -30q8 -28 46 -28t48 28q36 0 36 30t-36 28z", {
    part: "cloud",
  }),
  text(168, 62, "cloud", { part: "cloud" }),
  path("M254 66H418V126", { part: "cloud" }),
  arrow(418, 110, 418, 126, { part: "cloud" }),
  arrow(290, 66, 258, 66, { part: "cloud" }),
  arrow(509, 172, 556, 172, { part: "pump" }),
  tile(560, 130, 110, 84, ["pump,", "valve"], { part: "pump" }),
  path("M615 217V262H60", { part: "water", moves: true }),
  [90, 160, 230, 300].map((x) =>
    path(`M${x + 30} 262v16`, { part: "water", tone: "action" }),
  ),
];

const lesson: Lesson = {
  id: "mechatronics-trends",
  course: "MTE 1101",
  title: "New trends, and machines on the farm",
  topics: ["Recent trends in Mechatronic systems."],
  asked:
    "Twice in the finals of the bank, for 3 marks each: recent advances in agriculture in 2021, and new technologies in general in 2023.",
  recap: "write",
  stages: {
    ages: {
      label:
        "Four steps of industry. First steam, then electricity and the assembly line, then electronics and computers, and now machines that are connected.",
      draw: [
        [
          ["1", "steam", 330],
          ["2", "electricity", 250],
          ["3", "computers", 170],
          ["4", "connected", 90],
        ].map(([n, name, y], i) => [
          path(`M${20 + i * 160} ${y}h160`, {
            part: i === 3 ? "now" : "past",
            tone: i === 3 ? "action" : "ink",
          }),
          i < 3
            ? path(`M${180 + i * 160} ${y}V${Number(y) - 80}`, {
                part: "past",
              })
            : [],
          text(100 + i * 160, Number(y) - 32, String(n), {
            part: i === 3 ? "now" : "past",
            tone: i === 3 ? "action" : "ink",
          }),
          text(100 + i * 160, Number(y) + 32, String(name), {
            small: true,
            part: i === 3 ? "now" : "past",
            tone: i === 3 ? "action" : "ink",
          }),
        ]),
      ],
    },
    twin: {
      label:
        "A real pump on the left, with sensors, and its copy in a computer on the right. Data goes from the pump to the copy. The copy says that a bearing will fail in three weeks, and an order for repair goes back.",
      draw: [
        text(120, 40, "real pump", { part: "real" }),
        circle(110, 180, 70, "", { part: "real" }),
        path("M110 110H200V146H172M60 230L36 290H184L160 230", {
          part: "real",
        }),
        circle(110, 180, 22, "", { part: "real" }),
        path("M96 194l28 -28M96 166l28 28", { part: "real" }),
        text(560, 40, "digital twin", { part: "twin", tone: "action" }),
        path("M430 80H670V270H430zM530 270V300M570 270V300M490 300H610", {
          part: "twin",
          tone: "action",
        }),
        circle(520, 180, 46, "", { part: "twin", tone: "action" }),
        path("M520 134H590V160H566", { part: "twin", tone: "action" }),
        path("M210 150H410", { part: "data", moves: true }),
        arrow(400, 150, 424, 150, { part: "data", tone: "action" }),
        text(310, 112, "data", { part: "data", tone: "action" }),
        arrow(424, 220, 210, 220, { part: "order" }),
        text(315, 256, "repair now", { part: "order" }),
      ],
    },
    trends: {
      head: ["Trend", "What it brings"],
      rows: [
        ["IoT", "machines share data"],
        ["AI, cameras", "they see and learn"],
        ["Cobots", "robots beside people"],
        ["Digital twin", "a live copy"],
        ["MEMS", "tiny sensors on a chip"],
        ["Electric car", "all in one product"],
      ],
    },
    irrigation: {
      label:
        "Smart watering. A sensor in the soil reports to a controller with a radio. The controller is connected to the cloud, and it switches a pump. Pipes with drops lead along the plants.",
      draw: irrigation,
    },
    drone: {
      label:
        "A drone with four rotors flies over a field and sprays a strip. Its camera finds the sick plants.",
      draw: [
        path("M280 90h120v46h-120z", { part: "drone" }),
        path("M280 104H190M400 104H490M190 104V80M490 104V80", {
          part: "drone",
        }),
        path("M130 80H250M430 80H550", { part: "drone" }),
        circle(340, 152, 15, "", { part: "camera", tone: "action" }),
        text(340, 113, "GPS", { part: "drone", small: true }),
        path("M300 138L190 280M380 138L490 280", {
          part: "spray",
          dashed: true,
          tone: "action",
        }),
        text(250, 40, "camera", { part: "camera", tone: "action" }),

        text(340, 220, "spray", { part: "spray", tone: "action" }),
        line(20, 340, 660, 340, { part: "field" }),
        [60, 130, 200, 270, 340, 410, 480, 550, 620].map((x) => plant(x, 340)),
        size(190, 366, 490, 366, { part: "width" }),
        text(340, 392, "width w", { part: "width" }),
        arrow(570, 110, 660, 110, { part: "speed" }),
        text(616, 74, "v", { part: "speed" }),
      ],
    },
    farm: {
      head: ["On the farm", "What it does"],
      rows: [
        ["GPS tractor", "steers by itself"],
        ["Drone", "sprays sick plants"],
        ["Smart water", "only when it is dry"],
        ["Picking robot", "takes ripe fruit"],
        ["Milking robot", "checks each cow"],
      ],
    },
    write: {
      steps: [
        "Name a trend, and say what it is in one sentence",
        "Say what senses, what decides and what acts",
        "Give one real example, and one benefit",
        "Farm: GPS tractor, drone, smart watering, picking robot",
        "End with a limit: cost, power, network, skills",
      ],
    },
  },
  scenes: [
    {
      id: "ages",
      title: "Where we are now",
      lines: [
        {
          say: "Industry changed three times: with steam, with electricity, and with computers. Each time the machines got a new ability.",
          cue: "ages:past",
        },
        {
          say: "The fourth step is called industry four point zero. Machines are connected, share data, and decide more by themselves.",
          text: "The fourth step is called **Industry 4.0**. Machines are connected, share data, and decide more by themselves.",
          cue: "ages:now",
        },
        {
          say: "Mechatronics is in the middle of it, because such a machine needs sensors, actuators and a computer in one design.",
          cue: "ages",
        },
      ],
    },
    {
      id: "trends",
      title: "Six trends",
      lines: [
        {
          say: "These six are enough for an exam. The first is the internet of things: devices that talk over a network.",
          cue: "trends:1",
        },
        {
          say: "Artificial intelligence with cameras lets a machine find a bad tile on a belt, without a rule for each mistake.",
          cue: "trends:2",
        },
        {
          say: "A cobot works next to a person. It feels a touch, and stops before it hurts someone.",
          cue: "trends:3",
        },
        {
          say: "A digital twin is a copy of a real machine in a computer. The sensors of the real one keep it up to date.",
          text: "A **digital twin** is a copy of a real machine in a computer. The sensors of the real one keep it up to date.",
          cue: "twin:real,twin,data",
        },
        {
          say: "So the copy can tell that a bearing will fail, and we repair it before it does. This is predictive maintenance.",
          text: "So the copy can tell that a bearing will fail, and we repair it before it does. This is **predictive maintenance**.",
          cue: "twin:twin,order",
        },
        {
          say: "Tiny sensors on a chip make all this cheap, and electric cars show it all in one product.",
          cue: "trends",
        },
      ],
      stop: {
        question: "What makes a digital twin more than a normal 3D model?",
        say: "What makes a digital twin more than a normal model on a computer?",
        choices: [
          "It is drawn in better colours",
          "It gets live data from the real machine",
          "It can be printed",
          "It needs no sensors",
        ],
        answer: 1,
        because:
          "A model shows how a machine was planned. A twin follows how it is now, so it can tell what will happen to this one machine.",
      },
    },
    {
      id: "farm",
      title: "Mechatronics on the farm",
      lines: [
        {
          say: "Now the same ideas on a field. Many farmers water by the clock, and a lot of it is wasted.",
          cue: "irrigation:field,water",
        },
        {
          say: "Put a sensor in the soil. When it is dry, the controller opens the valve. When it is wet enough, it closes it.",
          cue: "irrigation:probe,brain,pump,water",
        },
        {
          say: "Over the network it knows the weather too. If rain is coming, it waits. That saves water and power.",
          cue: "irrigation:cloud,brain",
        },
        {
          say: "A drone finds sick plants with its camera, and sprays only there. The farmer breathes less poison.",
          cue: "drone:drone,camera,spray",
        },
        {
          say: "How much it can do follows from its speed and the width of its spray.",
          cue: "drone:speed,width",
          formula: "\\text{area per second} = v\\,w",
        },
        {
          say: "There is more: tractors that steer by satellite, and robots that pick fruit or milk cows.",
          cue: "farm",
          formula: "",
        },
      ],
      stop: {
        question: "In smart watering, which part is the actuator?",
        choices: [
          "The soil sensor",
          "The controller with its radio",
          "The weather forecast",
          "The pump with its valve",
        ],
        answer: 3,
        because:
          "The pump and the valve act: they move the water. The sensor measures, and the controller decides.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Three marks want three things. So choose three examples that you can really explain.",
          cue: "write:1",
        },
        {
          say: "For each one, say what senses, what decides and what acts. Then it is mechatronics, and no advertisement.",
          cue: "write:2",
        },
        {
          say: "Add a benefit, and an honest limit, such as the price or a weak network in the village.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([4, 5, 6]);
    const w = rand.of([3, 4, 5]);
    const [area, need] = rand.of([
      [800, 6],
      [1200, 5],
      [500, 8],
    ]);
    const flow = rand.of([80, 100, 160]);
    const [clock, smart] = rand.of([
      [40, 28],
      [50, 32],
      [60, 45],
    ]);
    return [
      number(
        `A drone sprays a strip of ${w} m at a speed of ${v} m/s. How many square metres does it cover in one minute? Leave out the turns.`,
        v * w * 60,
        "m²",
        `$v\\,w = ${v} \\times ${w} = ${v * w}$ m² in a second, and times 60 it is ${v * w * 60} m².`,
      ),
      number(
        `A field of ${area} m² needs ${need} mm of water. The pump gives ${flow} litres in a minute. How many minutes does it run?`,
        (area * need) / flow,
        "min",
        `1 mm on 1 m² is 1 litre. So the field needs $${area} \\times ${need} = ${area * need}$ litres, and $${area * need}/${flow} = ${tidy((area * need) / flow)}$ min.`,
      ),
      number(
        `By the clock, a field gets ${clock} m³ of water in a week. With a soil sensor it gets ${smart} m³. How many percent are saved?`,
        ((clock - smart) / clock) * 100,
        "%",
        `$(${clock} - ${smart})/${clock} = ${tidy((clock - smart) / clock, 3)}$, so ${tidy(((clock - smart) / clock) * 100, 1)}%.`,
      ),
      sort(
        rand,
        "A robot picks ripe tomatoes. What senses, what decides, what acts?",
        {
          Senses: ["Camera", "Force sensor in the fingers"],
          Decides: ["Computer that knows ripe from green"],
          Acts: ["Motors of the arm", "Air cylinder of the gripper"],
        },
        "Every mechatronic system has these three. Look for them in each example that you write about.",
      ),
      order(
        rand,
        "Put the four steps of industry in order, the oldest first.",
        [
          "Steam engines",
          "Electricity and the assembly line",
          "Electronics and computers",
          "Connected machines that decide",
        ],
        "Muscle was replaced first, then machines were driven one by one, then they were programmed, and now they are connected.",
      ),
      choice(
        rand,
        "What is the difference between a cobot and a classic industrial robot?",
        [
          "It can share its space with people",
          "It has no motors",
          "It needs no program",
          "It lifts much heavier loads",
        ],
        "A cobot limits its force and feels a touch. A classic robot is stronger and faster, but stands behind a fence.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [place, one, two, three] = rand.of([
        [
          "agriculture",
          "Smart watering: a soil sensor reports, a controller decides, a pump or valve acts. It saves water.",
          "Spraying drone: camera and GPS, a flight computer, rotors and a spray pump. It uses less poison.",
          "Tractor that steers itself, or a picking or milking robot, with its sensor, controller and actuator.",
        ],
        [
          "factories",
          "Predictive maintenance: sensors for vibration and heat, a digital twin, and an alarm before a part fails.",
          "Cobot: torque sensors feel a touch, a controller limits the force, and motors move the arm beside people.",
          "Sorting with a camera: AI finds bad pieces, and an air cylinder pushes them off the belt.",
        ],
      ] as const);
      return {
        ask: `Describe three recent advances of mechatronics in ${place}. For each one, name what senses, what decides and what acts, and give one benefit. Then name one thing that makes their use difficult in Bangladesh.`,
        guide: [
          [1, one],
          [1, two],
          [1, three],
          [
            1,
            "One limit with a reason: high price, unsafe power supply, weak network, or few people who can repair it.",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "a110ee85-b80a-472a-8af8-8a37d86afebe",
      "c216a064-db43-4023-9221-6f131c88b674",
    ],
  },
};
export default lesson;
