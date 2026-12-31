import {
  arrow,
  box,
  capacitor,
  coil,
  line,
  path,
  resistor,
  source,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  counted,
  damperDown,
  floor,
  massOnFloor,
  springDown,
  tidy,
} from "./parts-mte1101-b";

/** Spring, damper and mass, each alone with a force on it. */
const blocks = [
  floor(40, 180, 290, { part: "spring" }),
  springDown(110, 130, 160, { part: "spring" }),
  arrow(110, 130, 110, 50, { part: "spring", tone: "action" }),
  text(128, 58, "F", { part: "spring", tone: "action", at: "start" }),
  text(110, 350, "F = k x", { part: "spring" }),
  floor(270, 410, 290, { part: "damper" }),
  damperDown(340, 130, 160, { part: "damper" }),
  arrow(340, 130, 340, 50, { part: "damper", tone: "action" }),
  text(358, 58, "F", { part: "damper", tone: "action", at: "start" }),
  text(340, 350, "F = c v", { part: "damper" }),
  box(510, 150, 120, 100, "m", { part: "mass" }),
  arrow(570, 150, 570, 50, { part: "mass", tone: "action" }),
  text(588, 58, "F", { part: "mass", tone: "action", at: "start" }),
  text(570, 350, "F = m a", { part: "mass" }),
];

/** The mass alone, with all forces on it. */
const free = [
  box(240, 160, 200, 100, "m", { part: "mass" }),
  arrow(340, 160, 340, 50, { part: "force", tone: "action" }),
  text(358, 58, "F", { part: "force", tone: "action", at: "start" }),
  arrow(280, 260, 280, 360, { part: "back" }),
  text(262, 340, "k x", { part: "back", at: "end" }),
  arrow(400, 260, 400, 360, { part: "back" }),
  text(418, 340, "c v", { part: "back", at: "start" }),
  counted(540, 210, 110, "x", { part: "x" }),
];

/** A driver on his seat, on the chassis, on the suspension, on a wheel. */
const car = [
  box(230, 12, 160, 52, "driver", { part: "driver", tone: "action" }),
  springDown(270, 64, 80, { part: "seat" }),
  damperDown(350, 64, 80, { part: "seat" }),
  text(216, 104, "seat", { part: "seat", at: "end" }),
  box(210, 144, 200, 52, "chassis", { part: "chassis" }),
  springDown(270, 196, 80, { part: "suspension" }),
  damperDown(350, 196, 80, { part: "suspension" }),
  text(216, 236, "suspension", { part: "suspension", at: "end" }),
  box(240, 276, 140, 52, "wheel", { part: "wheel" }),
  springDown(310, 328, 58, { part: "tyre" }),
  text(270, 356, "tyre", { part: "tyre", at: "end" }),
  path("M90 392Q150 372 200 392T310 386T420 392T530 392", { part: "road" }),
  counted(480, 60, 14, "x_d", { part: "driver", tone: "action" }),
  counted(480, 192, 146, "x_c", { part: "chassis" }),
  counted(480, 324, 278, "x_w", { part: "wheel" }),
  text(600, 384, "road y", { part: "road" }),
];

/** A steel wheel on a rail: mass, very stiff spring, small damper. */
const rail = [
  box(190, 70, 260, 100, ["wheel", "m"], { part: "wheel" }),
  springDown(250, 170, 160, { part: "contact" }),
  damperDown(390, 170, 160, { part: "contact" }),
  text(210, 250, "k: very stiff", { part: "contact", at: "end" }),
  text(430, 250, "c: small", { part: "contact", at: "start" }),
  path("M90 334Q170 318 250 330T390 330T560 330", { part: "track" }),
  text(330, 380, "steel track", { part: "track" }),
  counted(600, 150, 70, "x", { part: "wheel", tone: "action" }),
  counted(600, 380, 310, "y", { part: "track" }),
];

/** R, L and C in series on a source V. The output is the capacitor. */
const rlc = [
  source(80, 80, 260, "V", { down: true, part: "source" }),
  line(80, 80, 110, 80, { part: "source" }),
  resistor(110, 80, 160, "R", { part: "r" }),
  coil(270, 80, 170, "L", { part: "l" }),
  line(440, 80, 500, 80, { part: "c" }),
  capacitor(500, 80, 260, "C", { down: true, other: true, part: "c" }),
  line(80, 340, 500, 340, { part: "source" }),
  path("M150 130H330", { part: "i", moves: true }),
  arrow(330, 130, 348, 130, { part: "i", tone: "action" }),
  text(250, 160, "i", { part: "i", tone: "action" }),
  arrow(560, 210, 560, 90, { part: "out", tone: "action" }),
  arrow(560, 210, 560, 330, { part: "out", tone: "action" }),
  text(578, 210, "V_c", { part: "out", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "mechanical-electrical-models",
  course: "MTE 1101",
  title: "Models: mass, spring, damper and their electrical twins",
  topics: ["Modeling of Mechanical", "Electrical"],
  asked:
    "One of the most asked topics: every final of the bank has two to four parts, for 3 to 5 marks each. They ask for building blocks, a model of a wheel, car or machine, or the equation of a circuit.",
  recap: "write",
  stages: {
    car: {
      label:
        "A car as blocks. The road moves a tyre spring, then the wheel, the suspension with spring and damper, the chassis, the seat with spring and damper, and the driver.",
      draw: car,
    },
    blocks: {
      label:
        "A spring, a damper and a mass, each pulled by a force F. Their equations are F equals k x, F equals c v, and F equals m a.",
      draw: blocks,
    },
    machine: {
      label:
        "A mass m stands on a spring k and a damper c beside each other. A force F pushes it up, and x counts its way up.",
      draw: massOnFloor,
    },
    free: {
      label:
        "The mass alone: F acts upwards, and the spring force k x and the damper force c v act downwards.",
      draw: free,
    },
    rail: {
      label:
        "A steel wheel of mass m on a steel track. The contact is a very stiff spring beside a small damper. The track moves by y, and the wheel by x.",
      draw: rail,
    },
    rlc: {
      label:
        "A source V, a resistor R, a coil L and a capacitor C in one loop. The output V c is the voltage of the capacitor.",
      draw: rlc,
    },
    twins: {
      head: ["Mechanical", "Electrical"],
      rows: [
        ["force $F$", "voltage $V$"],
        ["speed $v$", "current $i$"],
        ["mass $m$", "inductance $L$"],
        ["damper $c$", "resistance $R$"],
        ["spring $k$", "$1/C$"],
      ],
    },
    write: {
      steps: [
        "Model: equations that give the output for an input",
        "Blocks: $F = kx$, $F = c\\dot{x}$, $F = m\\ddot{x}$",
        "Free body of each mass, then Newton's law",
        "Circuit: loop law, then $i = C\\dfrac{dV_c}{dt}$",
        "Damping: $\\zeta = \\dfrac{c}{2\\sqrt{km}}$",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "A car on paper",
      lines: [
        {
          say: "How much will a driver shake on a bad road? You want to know it before the car is built. So you make a model.",
          cue: "car:driver,road",
        },
        {
          say: "A model is a set of equations that gives the output for an input. Here the road goes in, and the movement of the driver comes out.",
          cue: "car:road,driver",
        },
        {
          say: "A whole car is too hard at once. So cut it into simple blocks, and each block gets one simple equation.",
          cue: "car",
        },
      ],
    },
    {
      id: "blocks",
      title: "Three mechanical blocks",
      lines: [
        {
          say: "A spring pushes back more, the more you stretch it. It stores energy.",
          cue: "blocks:spring",
          formula: "F = k\\,x",
        },
        {
          say: "A damper cares only about speed. Move it fast, and it holds back strongly. It turns the energy into heat.",
          cue: "blocks:damper",
          formula: "F = c\\,v = c\\,\\dfrac{dx}{dt}",
        },
        {
          say: "A mass resists a change of its speed. This is Newton's second law.",
          cue: "blocks:mass",
          formula: "F = m\\,a = m\\,\\dfrac{d^2x}{dt^2}",
        },
      ],
      stop: {
        question: "Which block takes energy out of a shaking machine for good?",
        choices: ["The spring", "The mass", "The damper", "All three"],
        answer: 2,
        because:
          "Spring and mass store energy and give it back, so alone they would shake for ever. The damper turns it into heat.",
      },
    },
    {
      id: "join",
      title: "Join them",
      lines: [
        {
          say: "Put a machine on a spring and a damper. A force lifts it, and x counts the way up from its rest position.",
          cue: "machine",
        },
        {
          say: "Now draw the mass alone. The force pulls up. The spring and the damper hold back, so both arrows point down.",
          cue: "free",
          formula: "F - kx - c\\,\\dfrac{dx}{dt} = m\\,\\dfrac{d^2x}{dt^2}",
        },
        {
          say: "Bring everything of x to one side. This is the equation to know by heart.",
          cue: "machine",
          formula: "m\\,\\dfrac{d^2x}{dt^2} + c\\,\\dfrac{dx}{dt} + kx = F",
        },
        {
          say: "How does it move? Work out the damping ratio. Below one it swings, above one it creeps to its place without a swing.",
          cue: "machine:damper,spring,mass",
          formula: "\\zeta = \\dfrac{c}{2\\sqrt{k\\,m}}",
        },
      ],
      stop: {
        question:
          "A machine has $m = 2$ kg, $k = 50$ N/m and $c = 8$ N s/m. How does it move after a push?",
        say: "A machine has a mass of two kilograms, a spring of fifty newtons per metre, and a damper of eight newton seconds per metre. How does it move after a push?",
        choices: [
          "It swings, and the swing dies out",
          "It creeps back without any swing",
          "It swings for ever with the same size",
          "It stays where the push has left it",
        ],
        answer: 0,
        because:
          "$2\\sqrt{km} = 2\\sqrt{100} = 20$, so $\\zeta = 8/20 = 0.4$. That is below 1, so it swings, and the damper makes it die out.",
      },
    },
    {
      id: "wheels",
      title: "Wheels, car and driver",
      lines: [
        {
          say: "Back to the car. The tyre is a spring. The suspension and the seat are a spring and a damper each, and wheel, chassis and driver are masses.",
          cue: "car",
        },
        {
          say: "Write Newton's law for each mass. Between two masses, a spring feels only the difference of the two movements.",
          cue: "car:driver,seat,chassis",
          formula: "F_{\\text{seat spring}} = k_d\\,(x_c - x_d)",
        },
        {
          say: "A railway wheel has no soft tyre. Steel presses on steel, so take a very stiff spring and a small damper.",
          text: "A railway wheel has no soft tyre. Steel presses on steel, so take a very stiff spring and a small damper. (Each dot means $d/dt$.)",
          cue: "rail",
          formula: "m\\ddot{x} + c\\dot{x} + kx = c\\dot{y} + ky",
        },
      ],
    },
    {
      id: "electrical",
      title: "Electrical twins",
      lines: [
        {
          say: "A circuit has three blocks too. In one loop the current is the same, and the three voltages add up to the source.",
          cue: "rlc:source,r,l,c,i",
          formula: "V = Ri + L\\,\\dfrac{di}{dt} + V_c",
        },
        {
          say: "The current fills the capacitor. So replace i by the change of its voltage.",
          cue: "rlc:c,out,i",
          formula: "i = C\\,\\dfrac{dV_c}{dt}",
        },
        {
          say: "Now look at the result. It has the same form as the machine on its spring.",
          cue: "rlc",
          formula:
            "LC\\,\\dfrac{d^2V_c}{dt^2} + RC\\,\\dfrac{dV_c}{dt} + V_c = V",
        },
        {
          say: "So each mechanical part has a twin. Solve one system, and you have solved the other one too.",
          cue: "twins",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define the model, then draw the blocks with their equations.",
          cue: "write:2",
        },
        {
          say: "For a machine or a car, draw each mass alone, and write Newton's law for it.",
          cue: "write:3",
        },
        {
          say: "For a circuit, go around the loop, and replace the current.",
          cue: "write:4",
        },
        {
          say: "When they ask for the nature of the damping, give the ratio, and say whether it is below or above one.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([1, 4, 9]);
    const root = rand.of([5, 10, 20]);
    const k = root * root * m;
    const z = rand.of([0.2, 0.5, 1.5, 2]);
    const c = tidy(2 * z * root * m);
    const force = rand.of([20, 60, 90]);
    const stiff = rand.of([400, 600, 1500]);
    const weight = rand.of([30, 50, 80]);
    const sink = rand.of([10, 15, 25]);
    const r1 = rand.of([1, 2, 3]);
    const r2 = rand.of([5, 6, 9]);
    const supply = rand.of([10, 12, 24]);
    return [
      number(
        `A machine has $m = ${m}$ kg, $k = ${k}$ N/m and $c = ${c}$ N s/m. How big is its damping ratio?`,
        z,
        "",
        `$\\zeta = \\dfrac{c}{2\\sqrt{km}} = \\dfrac{${c}}{2\\sqrt{${k * m}}} = \\dfrac{${c}}{${2 * root * m}} = ${z}$. ${z < 1 ? "Below 1, so it swings." : "Above 1, so it creeps without a swing."}`,
      ),
      number(
        `A constant force of ${force} N acts on a mass that stands on a spring of ${stiff} N/m and a damper. How far from its old place does it come to rest, in mm?`,
        (force / stiff) * 1000,
        "mm",
        `At rest, speed and acceleration are zero. Only the spring is left: $x = \\dfrac{F}{k} = \\dfrac{${force}}{${stiff}}$ m $= ${tidy((force / stiff) * 1000)}$ mm.`,
      ),
      number(
        `A motor of ${weight} kg is put on a rubber mount, and the mount sinks by ${sink} mm. How stiff is it in N/m? Take $g = 9.81$ m/s².`,
        (weight * 9.81) / (sink / 1000),
        "N/m",
        `$k = \\dfrac{mg}{x} = \\dfrac{${weight} \\times 9.81}{${sink / 1000}} = ${tidy((weight * 9.81) / (sink / 1000))}$ N/m.`,
      ),
      number(
        `$R_1 = ${r1}$ kΩ and $R_2 = ${r2}$ kΩ are in series on ${supply} V. A capacitor lies in parallel with $R_2$. How big is its voltage after a long time?`,
        (supply * r2) / (r1 + r2),
        "V",
        `Then no current flows into the capacitor any more. The two resistors share the voltage: $${supply} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy((supply * r2) / (r1 + r2))}$ V.`,
      ),
      sort(
        rand,
        "Does it store energy, or does it turn energy into heat?",
        {
          Stores: ["Spring", "Moving mass", "Coil", "Capacitor"],
          "Turns into heat": ["Damper", "Resistor"],
        },
        "Only the damper and the resistor lose energy. The other four can give it back.",
      ),
      choice(
        rand,
        "Which model fits a steel wheel on a steel rail?",
        [
          "A mass on a very stiff spring and a small damper",
          "A mass on a very soft spring and a large damper",
          "A mass without any spring or damper",
          "A damper only, because steel can't be pressed",
        ],
        "Steel gives way a tiny bit at the contact, so the spring is there, but it is very stiff. Little energy is lost, so the damper is small.",
      ),
      order(
        rand,
        "Find the model of a machine on a spring and a damper. Put the steps in order.",
        [
          "Choose the direction in which $x$ is counted",
          "Draw the mass alone with all forces on it",
          "Write Newton's law for these forces",
          "Put in $kx$ and $c\\,dx/dt$, and bring them to one side",
          "Compare with the damping ratio to see how it moves",
        ],
        "The direction comes first, because it decides the sign of each force.",
      ),
      choice(
        rand,
        "In the comparison of force with voltage, which electrical part is the twin of the damper?",
        [
          "The resistor, because its voltage depends on the current",
          "The capacitor, because it stores a charge",
          "The coil, because it resists a change of the current",
          "The source, because it drives the whole system",
        ],
        "$F = cv$ and $V = Ri$ have the same form, and speed is the twin of current.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([2, 4]);
      const k = rand.of([32, 50]) * (m / 2);
      const z = rand.of([0.5, 2]);
      const half = Math.sqrt(k * m);
      const c = 2 * z * half;
      const force = rand.of([8, 16]);
      return {
        ask: `A pump of ${m} kg stands on a spring of ${k} N/m, and beside it is a damper of ${tidy(c)} N s/m. From $t = 0$ on, a constant upward force of ${force} N acts on it. (i) Derive the equation of its displacement $x$. (ii) What kind of damping is it? (iii) Where does it come to rest?`,
        guide: [
          [
            1,
            "Free body of the mass: $F$ upwards, $kx$ and $c\\,dx/dt$ downwards",
          ],
          [
            1,
            `$m\\ddot{x} + c\\dot{x} + kx = F$, so $${m}\\ddot{x} + ${tidy(c)}\\dot{x} + ${k}x = ${force}$`,
          ],
          [
            1.5,
            `$\\zeta = \\dfrac{c}{2\\sqrt{km}} = \\dfrac{${tidy(c)}}{${tidy(2 * half)}} = ${z}$. ${z < 1 ? "Underdamped: it swings around its new place, and the swing dies out" : "Overdamped: it goes to its new place without a swing"}`,
          ],
          [
            1.5,
            `At rest, both derivatives are zero: $x = \\dfrac{F}{k} = \\dfrac{${force}}{${k}} = ${tidy(force / k, 3)}$ m`,
          ],
        ],
        figure: {
          label: "A mass on a spring and a damper, with an upward force F.",
          draw: massOnFloor,
        },
      };
    },
    () => ({
      ask: "A source V feeds a resistor R, a coil L and a capacitor C in series. Derive the differential equation between V and the voltage of the capacitor. Which mechanical system has an equation of the same form? Name the twins of R, L and C.",
      guide: [
        [1, "Loop: $V = Ri + L\\dfrac{di}{dt} + V_c$"],
        [
          1,
          "Capacitor: $i = C\\dfrac{dV_c}{dt}$, so $\\dfrac{di}{dt} = C\\dfrac{d^2V_c}{dt^2}$",
        ],
        [1, "$LC\\dfrac{d^2V_c}{dt^2} + RC\\dfrac{dV_c}{dt} + V_c = V$"],
        [
          1,
          "A mass on a spring and a damper. $L$ is like $m$, $R$ like $c$, and $1/C$ like $k$",
        ],
      ],
      figure: {
        label: "R, L and C in series on a source V, with the output at C.",
        draw: rlc,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "b1ad0cb1-2c45-42b0-ba92-6818bafc1040",
      "88180a65-c356-4cc1-846a-f01697ad94a9",
      "109ae235-9461-47de-ab00-1aeab55ddc80",
      "45cef6ee-bbf7-4df0-8649-8893803b3751",
      "a954c020-8267-431b-ba11-55c59269c09c",
      "c8328efa-9461-4031-89e7-805e67a3816d",
    ],
  },
};
export default lesson;
