import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, tidy, tile } from "./parts-mte1101-c";

/**
 * A pump, a valve with two positions and a cylinder. `out` is whether the rod
 * moves out.
 */
const hydraulic = (out: boolean): Draw => {
  const [push, back] = out ? [380, 520] : [520, 380];
  return [
    // The cylinder, with its rod to the right.
    path("M330 30H570V110H330z", { part: "cylinder" }),
    path("M440 34h16v72h-16z", { part: "cylinder piston" }),
    path("M456 62H660V78H456", { part: "cylinder piston" }),
    arrow(out ? 600 : 664, 126, out ? 664 : 600, 126, {
      part: "piston",
      tone: "action",
    }),
    // Its two pipes.
    path("M380 110V190M520 110V190", { part: "pipes" }),
    path(out ? "M380 190V110M380 108V70" : "M520 190V110M520 108V88", {
      part: "flow",
      only: true,
      moves: true,
    }),
    // The valve: one of its two squares lies on the pipes.
    path("M340 190H560V270H340z", { part: "valve" }),
    text(300, 230, "valve", { part: "valve", at: "end" }),
    arrow(380, 266, push, 194, { part: "valve", tone: "action" }),
    arrow(back === 520 ? 520 : 380, 194, 520, 266, { part: "valve" }),
    // Pressure comes up on the left, and oil returns on the right.
    path("M380 270V300H150", { part: "pump pipes" }),
    circle(110, 300, 40, "", { part: "pump" }),
    path("M96 292L140 300L96 308z", { part: "pump", fill: true }),
    text(110, 232, "pump", { part: "pump" }),
    line(110, 340, 110, 384, { part: "pump" }),
    path("M70 366v28h80v-28", { part: "tank" }),
    line(520, 270, 520, 384, { part: "tank pipes" }),
    path("M480 366v28h80v-28", { part: "tank" }),
    text(600, 384, "tank", { part: "tank", at: "start" }),
    text(170, 384, "tank", { part: "tank", at: "start" }),
  ];
};

const lesson: Lesson = {
  id: "fluid-smart-actuators",
  course: "MTE 1101",
  title: "Hydraulic, pneumatic and smart actuators",
  topics: ["Fluid power actuators and Smart actuators."],
  asked:
    "Once in the bank: the final of 2023 gave 2 marks for the benefits of smart actuators. No paper there asks about fluid power, so we keep it to the basics.",
  recap: "write",
  stages: {
    cylinder: {
      label:
        "A cylinder cut open. Oil under the pressure p pushes on the whole piston from the left. On the right side the rod takes away a part of the area.",
      draw: [
        path("M60 110H480V290H60z", { part: "wall" }),
        path("M250 116h30v168h-30z", { part: "piston", tone: "action" }),
        path("M280 182H640V218H280", { part: "rod", tone: "action" }),
        path("M100 290V360M440 290V360", { part: "ports" }),
        arrow(100, 366, 100, 300, { part: "in", tone: "action" }),
        arrow(440, 300, 440, 366, { part: "ports" }),
        [140, 180, 220, 260].map((y) =>
          arrow(180, y, 244, y, { part: "in", tone: "action" }),
        ),
        text(120, 200, "p", { part: "in", tone: "action" }),
        size(30, 112, 30, 288, { part: "bore" }),
        text(28, 80, "D", { part: "bore" }),
        text(380, 148, "rod side", { part: "rodside" }),
        text(400, 252, "smaller area", { part: "rodside", small: true }),
        arrow(570, 150, 650, 150, { part: "force", tone: "action" }),
        text(606, 112, "F", { part: "force", tone: "action" }),
      ],
    },
    out: {
      label:
        "A hydraulic circuit. A pump presses oil from the tank to a valve. The valve leads it to the left side of the cylinder, so the rod moves out. The oil from the right side flows back to the tank.",
      draw: hydraulic(true),
    },
    back: {
      label:
        "The same circuit with the valve switched. Its two ways cross now: the pressure goes to the right side, and the rod moves in.",
      draw: hydraulic(false),
    },
    compare: {
      head: ["", "Hydraulic", "Pneumatic"],
      rows: [
        ["Fluid", "oil", "air"],
        ["Pressure", "often 100 bar and more", "about 6 bar"],
        ["Force", "very big", "smaller"],
        ["Holds", "stiff", "springy"],
        ["A leak", "dirty", "clean"],
        ["Used in", "digger", "bus door"],
      ],
    },
    smart: {
      label:
        "A smart actuator. In one housing sit a small computer, a driver, a motor and a sensor. The sensor reports to the computer. A bus cable connects it to the main controller: commands go in, and position and faults come out.",
      draw: [
        path("M190 30H660V350H190z", { part: "house" }),
        tile(220, 70, 150, 84, ["small", "computer"], {
          part: "brain",
          tone: "action",
        }),
        arrow(373, 112, 416, 112, { part: "brain drive" }),
        tile(420, 70, 100, 84, "driver", { part: "drive" }),
        arrow(523, 112, 556, 112, { part: "drive" }),
        circle(596, 112, 36, "M", { part: "motor" }),
        line(596, 148, 596, 226, { part: "motor" }),
        tile(530, 230, 110, 64, "sensor", { part: "sensor", tone: "action" }),
        path("M527 262H295V170", { part: "sensor", tone: "action" }),
        arrow(295, 180, 295, 158, { part: "sensor", tone: "action" }),
        text(410, 236, "position", {
          part: "sensor",
          tone: "action",
          small: true,
        }),
        text(410, 322, "one housing", { part: "house" }),
        size(12, 112, 214, 112, { part: "bus" }),
        text(94, 74, "bus", { part: "bus" }),
        text(20, 160, "commands,", { part: "bus", at: "start", small: true }),
        text(20, 192, "faults", { part: "bus", at: "start", small: true }),
      ],
    },
    benefits: {
      points: [
        "It controls its own position, more exactly",
        "It finds faults early, and reports them",
        "Less wiring: one bus cable and power",
        "Quick to install and to program",
        "The main controller has less to do",
      ],
    },
    materials: {
      head: ["Material", "It moves when"],
      rows: [
        ["Piezo crystal", "a voltage is applied. Tiny, but fast"],
        ["Shape memory alloy", "it gets warm. Strong, but slow"],
        ["Magnetostrictive", "a magnetic field is applied"],
      ],
    },
    write: {
      steps: [
        "Pump or compressor, then a valve, then a cylinder",
        "$F = pA$ and $v = Q/A$",
        "Hydraulic: big force. Pneumatic: fast, clean, cheap",
        "Smart actuator: actuator + sensor + controller + communication",
        "Benefits: exact, reports faults, less wiring, easy to set up",
      ],
    },
  },
  scenes: [
    {
      id: "force",
      title: "Force from a fluid",
      lines: [
        {
          say: "A digger lifts tons with a cylinder that is not thicker than your arm. The force comes from oil under high pressure.",
          cue: "cylinder:piston,rod,force",
        },
        {
          say: "Pressure is force on every bit of area. So multiply the pressure by the area of the piston.",
          cue: "cylinder:in,piston,bore",
          formula: "F = p\\,A = p\\,\\dfrac{\\pi D^2}{4}",
        },
        {
          say: "One hundred bar on a piston of fifty millimetres gives nearly twenty kilonewtons. That lifts two tons.",
          text: "100 bar on a piston of 50 mm gives 19.6 kN. That lifts two tons.",
          cue: "cylinder:in,force",
          formula:
            "10^7 \\times \\dfrac{\\pi \\times 0.05^2}{4} = 19.6\\text{ kN}",
        },
        {
          say: "How fast it moves depends on how much oil comes in each second.",
          cue: "cylinder:in,bore",
          formula: "v = \\dfrac{Q}{A}",
        },
        {
          say: "On the way back, the rod takes away some of the area. So the cylinder pulls with less force, but it moves faster.",
          cue: "cylinder:rodside,rod",
        },
      ],
      stop: {
        question:
          "The piston gets twice the diameter, with the same pressure and the same flow. What changes?",
        choices: [
          "Double force, half the speed",
          "Four times the force, a quarter of the speed",
          "Four times the force, the same speed",
          "Double force, double speed",
        ],
        answer: 1,
        because:
          "The area goes with $D^2$, so it is four times as big. $F = pA$ grows with it, and $v = Q/A$ falls by the same factor.",
      },
    },
    {
      id: "circuit",
      title: "Pump, valve, cylinder",
      lines: [
        {
          say: "A pump takes oil from a tank and presses it into the pipe. With air, a compressor does this.",
          cue: "out:pump,tank",
          formula: "",
        },
        {
          say: "The valve decides where it goes. Here the pressure reaches the left side, and the rod moves out.",
          cue: "out:valve,flow,piston",
        },
        {
          say: "The oil on the other side has to leave, so it flows back to the tank.",
          cue: "out:tank,pipes",
        },
        {
          say: "Switch the valve, and its two ways cross. Now the rod moves in. A small solenoid can do this switching.",
          cue: "back:valve,flow,piston",
        },
        {
          say: "Oil can hardly be pressed together, so it is strong and stiff. Air is clean, fast and cheap, but springy.",
          cue: "compare",
        },
      ],
      stop: {
        question:
          "A machine has to pack bread, 60 loaves a minute, with small forces. What do you take?",
        say: "A machine has to pack bread, one loaf in a second, with small forces. What do you take?",
        choices: [
          "Hydraulic, because oil is stronger",
          "Hydraulic, because oil is cleaner",
          "Pneumatic, because it is clean and fast",
          "Pneumatic, because it holds any position exactly",
        ],
        answer: 2,
        because:
          "A leak of air does no harm to bread, and air moves quickly. Oil could spoil the food, and its big force is not needed.",
      },
    },
    {
      id: "smart",
      title: "An actuator that thinks",
      lines: [
        {
          say: "An ordinary actuator only obeys. A smart actuator has a sensor and a small computer in the same housing.",
          text: "An ordinary actuator only obeys. A **smart actuator** has a sensor and a small computer in the same housing.",
          cue: "smart:house,brain,sensor",
        },
        {
          say: "The main controller just says: go to forty degrees. The actuator closes its own loop, and gets there.",
          cue: "smart:bus,brain,drive,motor,sensor",
        },
        {
          say: "It also reports back: its position, its temperature, and whether something is wrong.",
          cue: "smart:bus,sensor",
        },
        {
          say: "These are the benefits. Learn three or four of them.",
          cue: "benefits",
        },
        {
          say: "Some materials act by themselves. They change their shape with a voltage, with heat or with a magnetic field.",
          cue: "materials",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For fluid power, name the chain of parts, and give the two formulas.",
          cue: "write:2",
        },
        {
          say: "Compare oil and air by force, stiffness and cleanness.",
          cue: "write:3",
        },
        {
          say: "Define a smart actuator by what is built in, and only then list its benefits.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [bar, d] = rand.of([
      [6, 40],
      [6, 63],
      [150, 50],
      [200, 80],
    ]);
    const area = (Math.PI * (d / 1000) ** 2) / 4;
    const force = bar * 1e5 * area;
    const [litres, bore] = rand.of([
      [12, 50],
      [18, 60],
      [30, 80],
    ]);
    const speed = litres / 60000 / ((Math.PI * (bore / 1000) ** 2) / 4);
    const [big, rod] = rand.of([
      [50, 30],
      [80, 40],
      [100, 60],
    ]);
    const left = (1 - (rod / big) ** 2) * 100;
    return [
      number(
        `A cylinder with a bore of ${d} mm works at ${bar} bar. How big is its pushing force? Leave out friction.`,
        force / 1000,
        "kN",
        `$A = \\pi D^2/4 = ${tidy(area * 1e4)} \\times 10^{-4}$ m² and $p = ${bar} \\times 10^5$ Pa. So $F = pA = ${tidy(force / 1000)}$ kN.`,
      ),
      number(
        `A pump gives ${litres} litres of oil in a minute to a cylinder with a bore of ${bore} mm. How fast does the rod move out?`,
        speed * 1000,
        "mm/s",
        `$Q = ${litres}/60000 = ${tidy((litres / 60000) * 1e4)} \\times 10^{-4}$ m³/s. Divided by the area it is ${tidy(speed * 1000, 0)} mm/s.`,
      ),
      number(
        `A cylinder has a bore of ${big} mm and a rod of ${rod} mm. How many percent of its pushing force are left when it pulls, at the same pressure?`,
        left,
        "%",
        `The rod takes away a part of the area: $1 - (${rod}/${big})^2 = ${tidy(left / 100, 3)}$. So ${tidy(left, 1)}% are left.`,
      ),
      sort(
        rand,
        "Hydraulic or pneumatic?",
        {
          Hydraulic: [
            "Arm of a digger",
            "Press for car bodies",
            "Lift for trucks",
          ],
          Pneumatic: [
            "Doors of a bus",
            "Gripper for biscuits",
            "Drill of a dentist",
          ],
        },
        "Oil is taken for big forces, and air where it has to be quick, light or clean.",
      ),
      sort(
        rand,
        "What makes this material move?",
        {
          Voltage: ["Piezo crystal in a fuel injector"],
          Heat: ["Wire of a shape memory alloy"],
          "Magnetic field": ["Rod of a magnetostrictive alloy"],
        },
        "Piezo crystals answer to a voltage, shape memory alloys to temperature, and magnetostrictive ones to a magnetic field.",
      ),
      choice(
        rand,
        "Which part must be built in, so that we call an actuator smart?",
        [
          "Its own sensor and controller",
          "A stronger magnet",
          "A bigger gearbox",
          "A second motor",
        ],
        "Smart means that it measures, decides and reports by itself. Strength has nothing to do with it.",
      ),
      order(
        rand,
        "Follow the oil from the start until the rod moves out.",
        [
          "Oil lies in the tank",
          "The pump puts it under pressure",
          "The valve leads it to one side of the cylinder",
          "It pushes on the piston",
          "The rod moves the load",
        ],
        "The pump makes the pressure, the valve gives the direction, and the cylinder turns it into force and motion.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [bar, d, litres] = rand.of([
        [120, 60, 20],
        [160, 50, 15],
        [90, 80, 30],
      ]);
      const area = tidy((Math.PI * d * d) / 400);
      const force = tidy((bar * area) / 100, 1);
      const speed = tidy((litres * 1000) / 60 / area, 1);
      return {
        ask: `(a) What is a smart actuator? Give three benefits. (b) Give two differences between a hydraulic and a pneumatic actuator. (c) A hydraulic cylinder has a bore of ${d} mm. The pump gives ${bar} bar and ${litres} litres in a minute. Find the pushing force and the speed of the rod.`,
        guide: [
          [
            1,
            "An actuator with its own sensor, controller and communication in one unit.",
          ],
          [
            1,
            "Three of: exact control of its position, it finds and reports faults, less wiring, quick to install and program.",
          ],
          [
            1,
            "Oil: very big forces, stiff, but leaks are dirty. Air: smaller forces, springy, but clean, fast and cheap.",
          ],
          [
            1,
            `$A = \\pi D^2/4 = ${area}$ cm², and ${bar} bar are ${bar * 10} N/cm². So $F = ${force}$ kN.`,
          ],
          [
            1,
            `$Q = ${litres}000/60 = ${tidy((litres * 1000) / 60, 1)}$ cm³/s, so $v = Q/A = ${speed}$ cm/s.`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: ["1ed7a9f5-37d0-4189-8f92-ef96d80334f1"] },
};
export default lesson;
