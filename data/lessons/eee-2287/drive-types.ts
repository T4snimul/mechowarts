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
import { tidy, winding } from "./parts";

/** The power runs along the top and down on the right, the signals go back. */
const blocks: Draw = [
  box(10, 30, 130, 84, "Source", { part: "source" }),
  arrow(140, 72, 191, 72, { part: "source" }),
  box(195, 30, 200, 84, "Modulator", { part: "modulator" }),
  arrow(395, 72, 446, 72, { part: "modulator" }),
  box(450, 30, 220, 84, "Motor", { part: "motor" }),
  arrow(560, 114, 560, 158, { part: "motor" }),
  box(450, 162, 220, 84, "Transmission", { part: "transmission" }),
  arrow(560, 246, 560, 290, { part: "transmission" }),
  box(450, 294, 220, 84, "Load", { part: "load" }),
  arrow(450, 336, 399, 336, { part: "sensor", tone: "action" }),
  box(195, 294, 200, 84, "Sensor", { part: "sensor", tone: "action" }),
  arrow(295, 294, 295, 250, { part: "sensor control", tone: "action" }),
  box(195, 162, 200, 84, "Control", { part: "control", tone: "action" }),
  arrow(295, 162, 295, 118, { part: "control", tone: "action" }),
  arrow(20, 204, 191, 204, { part: "control", tone: "action" }),
  text(98, 172, "command", { part: "control", tone: "action" }),
];

const machines: [name: string, x: number][] = [
  ["lathe", 220],
  ["drill", 400],
  ["saw", 580],
];

const lesson: Lesson = {
  id: "drive-types",
  course: "EEE 2287",
  title: "Electrical drives: the parts and the types",
  topics: ["Electro-Mechanical systems", "Types of electrical drives"],
  before: { topics: ["Definition", "Analyzing drive systems"] },
  asked:
    "The finals of 2020, 2021 and 2023 asked what an electromechanical system is, or its role in mechatronics, for 4 marks. No paper in our bank asked for the types of drives, but they are in the syllabus.",
  recap: "write",
  stages: {
    relay: {
      label:
        "An iron core with a coil. Its magnetic field runs through an iron bar in front of it, and pulls the bar against a spring.",
      draw: [
        path("M170 70H430V140H240V280H430V350H170z", { part: "core" }),
        winding(170, 240, 155, 265, 5, { part: "coil" }),
        path("M160 166L146 154H60V180M160 254L146 266H60V240", {
          part: "coil",
        }),
        circle(60, 210, 30, "V", { part: "coil" }),
        text(94, 118, "current", { part: "coil" }),
        box(478, 60, 52, 300, [], { part: "iron" }),
        text(552, 330, "iron", { part: "iron", at: "start" }),
        path(
          "M530 210h20l6 -14l12 28l12 -28l12 28l12 -28l12 28l6 -14h18M640 160V260",
          { part: "iron" },
        ),
        arrow(620, 110, 546, 110, { part: "iron", tone: "action" }),
        text(590, 76, "pull", { part: "iron", tone: "action" }),
        text(360, 210, "field", { part: "field", tone: "action" }),
        path("M205 315V105H504V315H205", {
          part: "field",
          only: true,
          moves: true,
        }),
      ],
    },
    both: {
      label:
        "An electrical side and a mechanical side, with a magnetic field between them. A motor sends energy to the mechanical side, a generator sends it back.",
      draw: [
        box(10, 155, 190, 110, ["Electrical", "V, I"], { part: "electrical" }),
        box(480, 155, 190, 110, ["Mechanical", "T, ω"], {
          part: "mechanical",
        }),
        box(270, 155, 140, 110, "Field", { part: "field", tone: "action" }),
        line(200, 210, 270, 210, { part: "field" }),
        line(410, 210, 480, 210, { part: "field" }),
        arrow(100, 100, 580, 100, { part: "motor", tone: "action" }),
        text(340, 66, "motor", { part: "motor", tone: "action" }),
        arrow(580, 320, 100, 320, { part: "generator", tone: "action" }),
        text(340, 356, "generator", { part: "generator", tone: "action" }),
      ],
    },
    role: {
      head: ["Machine", "What the drive does"],
      rows: [
        ["Robot arm", "Turns each joint"],
        ["Milling machine", "Moves the table exactly"],
        ["Conveyor", "Keeps a steady speed"],
        ["Electric car", "Drives, and brakes as a generator"],
      ],
    },
    drive: {
      label:
        "The blocks of an electrical drive. Power goes from the source through the modulator, the motor and the transmission to the load. A sensor on the load reports to the control unit, which compares it with the command and corrects the modulator.",
      draw: blocks,
    },
    group: {
      label:
        "A group drive. One motor turns a long shaft under the roof. Three belts bring the motion down to a lathe, a drill and a saw.",
      draw: [
        circle(60, 90, 40, "M", { part: "motor", tone: "action" }),
        text(62, 164, "motor", { part: "motor", tone: "action" }),
        line(100, 90, 660, 90, { part: "shaft" }),
        text(310, 34, "long shaft", { part: "shaft" }),
        machines.map(([name, x], i) => [
          path(`M${x - 28} 62h56v56h-56z`, { part: "shaft" }),
          path(`M${x - 14} 118V240M${x + 14} 118V240`, { part: "belts" }),
          box(x - 62, 270, 124, 90, name, { part: "machines" }),
          path(`M${x - 22} 270v-30h44v30`, { part: "machines" }),
          i ? [] : text(x + 34, 180, "belt", { part: "belts", at: "start" }),
        ]),
        path("M104 90H655", { part: "flow", only: true, moves: true }),
      ],
    },
    single: {
      label:
        "An individual drive. A lathe, a drill and a saw have one motor each, and every motor has its own cable from the supply.",
      draw: [
        line(40, 70, 650, 70, { part: "supply" }),
        text(66, 34, "supply", { part: "supply" }),
        machines.map(([name, x], i) => {
          const part = `m${i + 1} all`;
          return [
            line(x, 70, x, 120, { part }),
            circle(x, 158, 38, "M", { part, tone: "action" }),
            path(`M${x - 8} 196v54M${x + 8} 196v54`, { part }),
            box(x - 62, 250, 124, 100, name, { part }),
          ];
        }),
        text(80, 158, "motors", { part: "all", tone: "action" }),
      ],
    },
    multi: {
      label:
        "A bridge crane. One motor drives the bridge along its rails, one moves the trolley along the bridge, and one lifts the load.",
      draw: [
        // The bridge on its two rails.
        path("M50 130H630V172H50z", { part: "bridge" }),
        circle(90, 192, 18, [], { part: "bridge" }),
        circle(590, 192, 18, [], { part: "bridge" }),
        path("M50 212H130M550 212H630M72 212V390M108 212V390", {
          part: "bridge",
        }),
        path("M572 212V390M608 212V390", { part: "bridge" }),
        circle(90, 103, 25, "M", { part: "bridge", tone: "action" }),
        text(90, 50, "bridge", { part: "bridge", tone: "action" }),
        // The trolley with its motor, and the motor of the hook beside it.
        path("M300 34H490V106H300z", { part: "trolley" }),
        circle(330, 118, 11, [], { part: "trolley" }),
        circle(460, 118, 11, [], { part: "trolley" }),
        circle(345, 70, 25, "M", { part: "trolley", tone: "action" }),
        text(228, 62, "trolley", { part: "trolley", tone: "action" }),
        arrow(284, 102, 180, 102, { part: "trolley", tone: "action" }),
        circle(440, 70, 25, "M", { part: "lift", tone: "action" }),
        path("M390 172V262M410 172V262", { part: "lift" }),
        path("M400 262l-52 40h104z", { part: "lift" }),
        box(330, 302, 140, 80, "load", { part: "lift" }),
        arrow(506, 370, 506, 250, { part: "lift", tone: "action" }),
        text(500, 218, "lift", { part: "lift", tone: "action" }),
      ],
    },
    types: {
      head: ["Type", "Good", "Bad"],
      rows: [
        ["Group", "One motor, cheap", "One fault stops all"],
        ["Individual", "A fault stops only one", "Gears for each motion"],
        ["Multi motor", "Each motion is free", "More motors and control"],
      ],
    },
    current: {
      head: ["", "DC drive", "AC drive"],
      rows: [
        ["Motor", "Has brushes", "Simple and strong"],
        ["Speed", "By the voltage", "By the frequency"],
        ["Upkeep", "More", "Little"],
        ["Found in", "Older mills, cranes", "Most new machines"],
      ],
    },
    write: {
      steps: [
        "Two sides, and the field between them",
        "Energy both ways: motor, generator",
        "Role: motors act, sensors measure",
        "Seven blocks, one job for each",
        "Group, individual, multi motor",
        "For each: example, good side, bad side",
      ],
    },
  },
  scenes: [
    {
      id: "sides",
      title: "Two sides and a field",
      lines: [
        {
          say: "An electromechanical system joins an electrical side and a mechanical side, and carries energy between them.",
          cue: "relay",
        },
        {
          say: "Here, a current flows in a coil and makes a magnetic field. The field pulls a piece of iron, and the iron moves.",
          cue: "relay:coil,field,iron",
        },
        {
          say: "So the two sides meet in the field. The field takes energy from one side and hands it to the other. A little is lost as heat.",
          cue: "both:electrical,field,mechanical",
          formula: "W_{in} = W_{out} + W_{field} + W_{heat}",
        },
        {
          say: "Put electrical energy in, and the machine is a motor. Turn its shaft instead, and it is a generator. The energy can go both ways.",
          cue: "both:motor,generator",
        },
        {
          say: "That is why mechatronics is full of them. Motors let a program move things, and sensors turn a motion back into a signal.",
          cue: "role",
          formula: "",
        },
      ],
    },
    {
      id: "blocks",
      title: "Inside a drive",
      lines: [
        {
          say: "An electrical drive is such a system with control. It moves a load with a motor, at the speed and the torque that we ask for.",
          cue: "drive:motor,transmission,load",
        },
        {
          say: "The source gives the power. The power modulator, or converter, turns it into the voltage and the frequency that the motor needs.",
          cue: "drive:source,modulator",
        },
        {
          say: "The motor makes the motion. The transmission, such as gears or a belt, brings it to the load at the right speed.",
          cue: "drive:motor,transmission,load",
        },
        {
          say: "The sensing unit measures the speed or the current. The control unit compares it with the command, and corrects the modulator.",
          cue: "drive:sensor,control",
        },
      ],
      stop: {
        question:
          "The supply has 50 Hz, but a pump has to run at half of its speed. Which block makes that possible?",
        say: "The supply has fifty hertz, but a pump has to run at half of its speed. Which block makes that possible?",
        choices: [
          "The sensing unit",
          "The power modulator",
          "The source",
          "The load",
        ],
        answer: 1,
        because:
          "The modulator changes the voltage and the frequency. The sensing unit only measures, and the control unit only tells the modulator what to do.",
      },
    },
    {
      id: "types",
      title: "How many motors?",
      lines: [
        {
          say: "How many motors does a workshop need? The old answer was one. It turns a long shaft, and belts carry the motion to every machine: a group drive.",
          cue: "group:motor,shaft,belts,flow,machines",
        },
        {
          say: "One motor is cheap. But if it stops, everything stops. And no machine can choose its own speed.",
          cue: "group:motor,machines",
        },
        {
          say: "In an individual drive, each machine has its own motor. It runs at its own speed, and a fault stops only this one machine.",
          cue: "single:m2",
        },
        {
          say: "But one motor still moves every part inside the machine, through gears and belts. They wear, and they waste power.",
          cue: "single:m1",
        },
        {
          say: "In a multi motor drive, each motion has its own motor. This crane has one to lift, one for the trolley, and one for the bridge.",
          cue: "multi",
        },
        {
          say: "So it can lift and travel at the same time. Robots and rolling mills work like this too. The price is more motors and more control.",
          cue: "multi:lift,trolley",
        },
      ],
      stop: {
        question:
          "A robot arm has six joints, with a motor in each. Which type of drive is it?",
        choices: [
          "A group drive",
          "An individual drive",
          "A multi motor drive",
          "Six group drives",
        ],
        answer: 2,
        because:
          "It is one machine, and each of its motions has a motor of its own. In an individual drive, the whole machine would have one motor.",
      },
    },
    {
      id: "current",
      title: "AC or DC",
      lines: [
        {
          say: "Drives also differ in their current. A DC drive is easy to control, but its brushes wear.",
          cue: "current:2",
        },
        {
          say: "An AC drive needs an inverter to set the frequency. Its motor is simple, so most new machines use it.",
          cue: "current:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the system by its two sides and the field, and say that the energy goes both ways.",
          cue: "write:2",
        },
        {
          say: "For its role in mechatronics, say that motors act and sensors measure. Then give three machines as examples.",
          cue: "write:3",
        },
        {
          say: "For a drive, draw the blocks, and give each one its job.",
          cue: "write:4",
        },
        {
          say: "For the types, give an example, a good side and a bad side of each.",
          cue: "types",
        },
      ],
    },
  ],
  practice: (rand) => {
    const count = rand.of([5, 6, 8, 10]);
    const each = rand.of([2, 3, 4]);
    const share = rand.of([50, 60, 75]);
    const eta = rand.of([75, 80]);
    const group = (count * each * share) / eta;
    const speed = rand.of([960, 1440, 2880]);
    const ratio = rand.of([4, 6, 8, 12]);
    const down = rand.of([3, 4, 5, 8]);
    const back = rand.of([80, 85, 90]);
    return [
      order(
        rand,
        "Follow the power through a drive, from the grid to the load.",
        ["Source", "Power modulator", "Motor", "Transmission", "Load"],
        "The sensing unit and the control unit are not on this way. They only carry signals.",
      ),
      sort(
        rand,
        "Which type of drive is it?",
        {
          Group: [
            "One motor and a long shaft move ten looms",
            "Its motor stops, and the whole hall stands still",
          ],
          Individual: ["A drilling machine with one motor of its own"],
          "Multi motor": [
            "A crane with three motors for three motions",
            "A paper mill with a motor for each roll",
          ],
        },
        "Look at one machine. It shares a motor with others: group. It has one of its own: individual. It has several: multi motor.",
      ),
      number(
        `${count} machines need up to ${each} kW each, but together they never need more than ${share}% of the sum. One motor drives them all over a shaft and belts with an efficiency of ${eta}%. How many kW does this motor have to give?`,
        group,
        "kW",
        `The machines take $${count} \\times ${each} \\times ${share / 100} = ${tidy((count * each * share) / 100)}$ kW. Over the efficiency, that is $${tidy((count * each * share) / 100)}/${eta / 100} = ${tidy(group, 2)}$ kW. The motor may be smaller than the sum, because not all machines work hard at the same time.`,
      ),
      choice(
        rand,
        "What does the sensing unit of a drive do?",
        [
          "It measures speed or current, and reports to the control unit",
          "It compares the speed with the command, and corrects it",
          "It changes the voltage and the frequency for the motor",
          "It brings the motion of the motor to the load",
        ],
        "Measuring is its only job. The control unit compares, the modulator changes the power, and the transmission carries the motion.",
      ),
      number(
        `A motor turns at ${speed} rpm. Its gears make the load turn ${ratio} times slower. How fast does the load turn?`,
        speed / ratio,
        "rpm",
        `$${speed}/${ratio} = ${tidy(speed / ratio)}$ rpm. The torque grows by the same factor, apart from the losses.`,
      ),
      number(
        `A full lift goes down and pushes its motor with ${down} kW. The motor now works as a generator with an efficiency of ${back}%. How many kW go back to the supply?`,
        (down * back) / 100,
        "kW",
        `$${down} \\times ${back / 100} = ${tidy((down * back) / 100, 2)}$ kW. The other ${tidy(down - (down * back) / 100, 2)} kW become heat.`,
      ),
      choice(
        rand,
        "A hall has ten lathes. Often only two of them work, at different speeds. Which drive fits best?",
        [
          "An individual drive, a motor on each lathe",
          "A group drive, because one motor is cheaper",
          "A group drive, because two lathes need little power",
          "One big motor that always runs at full load",
        ],
        "With a group drive the big motor and the long shaft would turn for two lathes only, almost without load. That wastes power, and both lathes would depend on one speed.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is an electromechanical system? Explain with two machines from mechatronics how energy changes its form in both directions.",
      guide: [
        [
          1,
          "It joins an electrical side and a mechanical side, and carries energy between them",
        ],
        [
          1,
          "The magnetic field couples both sides: $W_{in} = W_{out} + W_{field} + W_{heat}$",
        ],
        [
          1,
          "Electrical to mechanical, for example the motor in the joint of a robot arm",
        ],
        [
          1,
          "Mechanical to electrical, for example an electric car that brakes with its motor as a generator, or a sensor",
        ],
      ],
    }),
    () => ({
      ask: "Draw the block diagram of an electrical drive. Then compare the group drive, the individual drive and the multi motor drive.",
      guide: [
        [
          1.5,
          "Blocks: source, power modulator, motor, transmission, load, with the sensing unit and the control unit on the way back",
        ],
        [
          0.5,
          "The modulator gives the right voltage and frequency, the control unit corrects it",
        ],
        [
          1,
          "Group: one motor, a long shaft and belts. Cheap, but one fault stops all machines",
        ],
        [
          1,
          "Individual: one motor for each machine, such as a lathe. Own speed, but gears for each motion inside",
        ],
        [
          1,
          "Multi motor: one motor for each motion, such as in a crane. Free motions, but more motors and control",
        ],
      ],
      figure: {
        label: "The blocks of an electrical drive.",
        draw: blocks,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "6140db40-08b8-4f79-891a-fdfdc6490247",
      "6a576c50-3ce7-4d4b-bd12-6700a52009cd",
    ],
  },
};
export default lesson;
