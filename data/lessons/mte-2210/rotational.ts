import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  gain,
  integrator,
  scope,
  stepAnswer,
  stepBlock,
  sum,
  wall,
  wire,
} from "./parts";

/** An arrow around a shaft that is seen from the side. */
const around = (x: number, y: number, r: number, look?: Look) =>
  path(
    `M${x} ${y - r}C${x + r * 0.55} ${y - r} ${x + r * 0.55} ${y + r} ${x} ${y + r}M${x + 13} ${y + r - 15}L${x} ${y + r}L${x + 17} ${y + r + 3}`,
    look,
  );

/** A gear from the side, `r` from its shaft at `y` to its edge. */
const wheel = (x: number, y: number, r: number, look: Look): Draw => [
  // Teeth lie closer together towards the edge, as on a real gear.
  path(
    [-60, -40, -20, 0, 20, 40, 60]
      .map((angle) => `M${x} ${y + r * Math.sin((angle * Math.PI) / 180)}h34`)
      .join(""),
    { ...look, tone: "soft" },
  ),
  box(x, y - r, 34, 2 * r, [], look),
];

/** A disc on a shaft that is fixed on the left and driven on the right. */
const disc: Draw = [
  wall(46, 120, 180, { part: "spring" }),
  path(
    `M46 196H282M46 224H282${Array.from({ length: 11 }, (_, i) => `M${62 + i * 20} 224l14 -28`).join("")}`,
    { part: "spring" },
  ),
  path(
    "M308 95A28 115 0 0 0 308 325H352M308 95H352M324 210A28 115 0 0 1 380 210A28 115 0 0 1 324 210",
    { part: "disc", tone: "action" },
  ),
  path("M352 200H626M352 220H626M626 200V220", { part: "torque" }),
  path(
    `M446 184H534M446 236H534${[0, 1, 2, 3, 4].map((i) => `M${456 + i * 17} 184l12 -16M${456 + i * 17} 252l12 -16`).join("")}`,
    { part: "damper" },
  ),
  around(592, 210, 62, { part: "torque", tone: "action" }),
  text(160, 154, "spring k", { part: "spring" }),
  text(332, 58, "inertia J", { part: "disc", tone: "action" }),
  text(490, 290, "damper B", { part: "damper" }),
  text(592, 112, "torque T", { part: "torque", tone: "action" }),
];

/** A motor and a load with a pair of gears between them. */
const gears: Draw = [
  box(20, 66, 150, 96, ["motor", "J_1"], { part: "motor" }),
  line(170, 114, 270, 114, { part: "small" }),
  wheel(270, 114, 34, { part: "small", tone: "action" }),
  wheel(270, 250, 102, { part: "large", tone: "action" }),
  line(304, 250, 440, 250, { part: "large" }),
  box(440, 180, 170, 140, ["load", "J_2"], { part: "load" }),
  around(218, 114, 32, { part: "small" }),
  path("M372 218C390 218 390 282 372 282M385 233L372 218L389 216", {
    part: "large",
  }),
  text(218, 48, "ω_1", { part: "small" }),
  text(376, 182, "ω_2", { part: "large" }),
  text(334, 100, "N_1", { part: "small", at: "start", tone: "action" }),
  text(254, 320, "N_2", { part: "large", at: "end", tone: "action" }),
];

/** Twelve teeth on a pitch circle of 48. A tooth stands in a gap of the rack. */
const pinion = Array.from({ length: 12 }, (_, i) => {
  const corner = (r: number, part: number) => {
    const angle = ((i + part) * Math.PI) / 6 + Math.PI / 2;
    return `${150 + r * Math.cos(angle)} ${100 + r * Math.sin(angle)}`;
  };
  return [
    corner(38, -0.32),
    corner(56, -0.13),
    corner(56, 0.13),
    corner(38, 0.32),
  ].join("L");
}).join("L");
const straight: Draw = [
  path(`M${pinion}z`, { part: "pinion" }),
  dot(150, 100, { part: "pinion" }),
  line(150, 100, 183, 67, { part: "pinion", tone: "action" }),
  text(198, 38, "r", { part: "pinion", tone: "action" }),
  path(
    `M36 180V158${Array.from({ length: 15 }, (_, i) => {
      const x = 150 + (i - 3.5) * 25.13;
      return `L${x - 9} 158L${x - 4} 140L${x + 4} 140L${x + 9} 158`;
    }).join("")}L432 158V180z`,
    { part: "rack" },
  ),
  box(290, 66, 100, 72, "m", { part: "rack", tone: "action" }),
  arrow(404, 100, 452, 100, { part: "rack", tone: "action" }),
  text(562, 120, "J = m r^2", { part: "pinion rack", tone: "action" }),
  path(
    `M36 320H60M36 340H60M36 320V340M60 343${Array.from({ length: 24 }, () => "l7 -26l7 26").join("")}M396 320H420V340H396`,
    { part: "screw" },
  ),
  box(180, 262, 120, 52, "m", { part: "table", tone: "action" }),
  path("M196 314V352H284V314", { part: "table", tone: "action" }),
  arrow(314, 288, 372, 288, { part: "table", tone: "action" }),
  text(100, 288, "lead l", { part: "screw" }),
  text(562, 330, "J = m (l/2π)^2", { part: "screw table", tone: "action" }),
];

const lesson: Lesson = {
  id: "lab-rotational",
  course: "MTE 2210",
  title: "Turning systems: inertia, shafts and gears",
  topics: ["Rotational-translational", "Engineering systems"],
  asked:
    "The syllabus of this sessional names it. We don't know of a question that a board asked about it, so know the twins, the torque equation and what a gear pair does.",
  recap: "write",
  stages: {
    disc: {
      label:
        "A disc with the inertia J on a shaft. The shaft is fixed to a wall on the left and works as a torsion spring k. On the right is a bearing with the damping B, and a torque T turns the end.",
      draw: disc,
    },
    pairs: {
      head: ["The part", "Straight", "Turning"],
      rows: [
        ["Resists", "mass $m$", "inertia $J$"],
        ["Springs back", "spring $k$", "torsion $k$"],
        ["Brakes", "damper $c$", "rotary $B$"],
        ["Drives", "force $F$", "torque $T$"],
        ["Moves", "$x$ in m", "$\\theta$ in rad"],
        ["Power", "$F\\,v$", "$T\\,\\omega$"],
      ],
    },
    diagram: {
      label:
        "The Simulink diagram. A step of torque goes into a sum with one plus and two minus signs. Then follow the gain 1 over J, two integrators and a scope. The speed omega goes back through the gain B, and the angle theta goes back through the gain k.",
      draw: [
        stepBlock(4, 60, { part: "torque" }),
        text(32, 112, "T", { part: "torque" }),
        wire(
          [
            [60, 60],
            [116, 60],
          ],
          { part: "torque" },
        ),
        sum(116, 60, "+--", { part: "sum", tone: "action" }),
        wire(
          [
            [160, 106],
            [190, 106],
          ],
          { part: "sum" },
        ),
        gain(190, 106, "1/J", { part: "gain" }),
        wire(
          [
            [280, 106],
            [320, 106],
          ],
          { part: "gain" },
        ),
        integrator(320, 106, { part: "one" }),
        wire(
          [
            [384, 106],
            [456, 106],
          ],
          { part: "one" },
        ),
        text(420, 76, "ω", { part: "one" }),
        integrator(456, 106, { part: "two" }),
        wire(
          [
            [520, 106],
            [600, 106],
          ],
          { part: "two" },
        ),
        text(560, 76, "θ", { part: "two" }),
        scope(600, 106, { part: "scope" }),
        dot(420, 106, { part: "damper", tone: "action" }),
        wire(
          [
            [420, 106],
            [420, 250],
            [360, 250],
          ],
          { part: "damper", tone: "action" },
        ),
        gain(270, 250, "B", { back: true, part: "damper", tone: "action" }),
        wire(
          [
            [270, 250],
            [94, 250],
            [94, 152],
            [116, 152],
          ],
          { part: "damper", tone: "action" },
        ),
        dot(560, 106, { part: "spring", tone: "action" }),
        wire(
          [
            [560, 106],
            [560, 350],
            [360, 350],
          ],
          { part: "spring", tone: "action" },
        ),
        gain(270, 350, "k", { back: true, part: "spring", tone: "action" }),
        wire(
          [
            [270, 350],
            [76, 350],
            [76, 106],
            [116, 106],
          ],
          { part: "spring", tone: "action" },
        ),
      ],
    },
    code: {
      head: ["In MATLAB", "What it does"],
      rows: [
        ["`J=.02;B=.08;k=2;`", "The numbers"],
        ["`G=tf(1,[J B k]);`", "The model"],
        ["`step(G)`", "Turns: 1 N m"],
        ["`stepinfo(G)`", "Lists the times"],
      ],
    },
    curve: {
      label:
        "The angle after a torque of one newton metre. It swings over its goal to about 0.76 radians, and comes to rest at 0.5 radians after two seconds.",
      draw: graph({
        at: [90, 50, 530, 300],
        x: [0, 2.6],
        y: [0, 0.85],
        xName: "s",
        yName: "θ in rad",
        xMarks: [1, 2],
        yMarks: [[0.5, "0.5"]],
        curves: [
          {
            f: (t) => 0.5 * stepAnswer(10, 0.2)(t),
            part: "swing",
            tone: "action",
          },
          { f: () => 0.5, part: "end", dashed: true, tone: "soft" },
        ],
      }),
    },
    gears: {
      label:
        "A motor with the inertia J1 turns a small gear with N1 teeth. It drives a large gear with N2 teeth, and this turns a load with the inertia J2 more slowly and the other way round.",
      draw: gears,
    },
    straight: {
      label:
        "Above, a pinion with the radius r moves a rack with a mass m on it. For the motor this is an inertia of m r squared. Below, a lead screw with the lead l moves a table with the mass m.",
      draw: straight,
    },
    write: {
      points: [
        "**Twins:** $J$ and $m$, $T$ and $F$, $\\theta$ and $x$",
        "**Equation:** $J\\ddot{\\theta} + B\\dot{\\theta} + k\\theta = T$",
        "**Diagram:** $1/J$, two integrators, two loops",
        "**Gears:** $J_1 + (N_1/N_2)^2 J_2$",
        "**Rack:** $m r^2$, **screw:** $m (l/2\\pi)^2$",
        "**Units:** rad, rad/s, N m, kg m²",
      ],
    },
  },
  scenes: [
    {
      id: "turn",
      title: "The same parts, but turning",
      lines: [
        {
          say: "Push a cart, and its mass resists. Turn a disc, and its moment of inertia resists, called J.",
          text: "Push a cart, and its mass resists. Turn a disc, and its moment of inertia resists, called $J$.",
          cue: "disc:disc,torque",
        },
        {
          say: "It matters where the mass sits. Twice as far from the axis, it counts four times.",
          cue: "disc:disc",
          formula: "J = \\tfrac{1}{2}\\,m r^2 \\quad \\text{(solid disc)}",
        },
        {
          say: "The shaft twists and springs back, so it is a torsion spring, k. The bearing brakes, so it is a rotary damper, B.",
          text: "The shaft twists and springs back, so it is a torsion spring, $k$. The bearing brakes, so it is a rotary damper, $B$.",
          cue: "disc:spring,damper",
          formula: "",
        },
        {
          say: "So each part that moves in a line has a twin that turns. Force becomes torque, and metres become radians.",
          cue: "pairs",
        },
      ],
      stop: {
        question:
          "Two solid discs have the same mass. One has twice the radius. How much bigger is its $J$?",
        say: "Two solid discs have the same mass. One has twice the radius. How much bigger is its moment of inertia?",
        choices: ["The same", "Twice", "Four times", "Eight times"],
        answer: 2,
        because:
          "$J = \\tfrac12 m r^2$. The mass is the same, so only $r^2$ counts, and $2^2 = 4$.",
      },
    },
    {
      id: "model",
      title: "One equation, two integrators",
      lines: [
        {
          say: "Add up the torques on the disc. Damper and spring hold it back, and the rest of the drive speeds it up.",
          cue: "disc",
          formula: "J\\ddot{\\theta} = T - B\\dot{\\theta} - k\\theta",
        },
        {
          say: "In Simulink, a sum gives this rest. A gain of one over J turns it into the angular acceleration.",
          text: "In Simulink, a sum gives this rest. A gain of $1/J$ turns it into the angular acceleration.",
          cue: "diagram:torque,sum,gain",
          formula: "J\\ddot{\\theta} = T - B\\dot{\\theta} - k\\theta",
        },
        {
          say: "Integrate once for the speed omega, and again for the angle theta.",
          cue: "diagram:one,two",
        },
        {
          say: "The speed goes back through B, the angle through k, and both into a minus.",
          text: "The speed goes back through $B$, the angle through $k$, and both into a minus.",
          cue: "diagram:damper,spring,sum",
        },
        {
          say: "Check it with four lines of MATLAB. They must give the same curve.",
          cue: "code:4",
          formula: "\\dfrac{\\Theta}{T} = \\dfrac{1}{Js^2 + Bs + k}",
        },
        {
          say: "With one newton metre, this disc swings and then rests at half a radian. There only the twisted shaft holds the torque.",
          cue: "curve:swing,end",
          formula:
            "\\theta = \\dfrac{T}{k} = \\dfrac{1}{2}\\ \\text{rad} \\approx 29°",
        },
      ],
      stop: {
        question:
          "You cut the shaft from the wall, so $k = 0$. The torque stays on. What does the disc do?",
        say: "You cut the shaft from the wall, so k is zero. The torque stays on. What does the disc do?",
        choices: [
          "It turns on, and its speed settles",
          "It stops at the angle $T/B$",
          "It gets faster without end",
          "It swings around one place",
        ],
        answer: 0,
        because:
          "Nothing pulls it back to one angle. It gets faster until the damper takes the whole torque, $B\\omega = T$.",
      },
    },
    {
      id: "gears",
      title: "A pair of gears",
      lines: [
        {
          say: "Most motors are fast and weak, and a robot arm is slow and heavy. So a gear pair stands between them.",
          cue: "gears:motor,load",
        },
        {
          say: "A gear with five times the teeth turns five times slower, with five times the torque.",
          cue: "gears:small,large",
          formula:
            "\\dfrac{\\omega_2}{\\omega_1} = \\dfrac{N_1}{N_2} \\qquad \\dfrac{T_2}{T_1} = \\dfrac{N_2}{N_1}",
        },
        {
          say: "What does the motor feel of the load? Much less than its real inertia, because the ratio counts squared.",
          cue: "gears:motor,load",
          formula: "J = J_1 + \\left(\\dfrac{N_1}{N_2}\\right)^{2} J_2",
        },
        {
          say: "Why squared? The load speeds up less, and its torque also gets smaller on the way to the motor.",
          cue: "gears:small,large,load",
        },
      ],
      stop: {
        question:
          "$N_1 = 20$, $N_2 = 100$ and $J_2 = 0.5$ kg m². How much of the load does the motor feel?",
        say: "The first gear has twenty teeth, and the second one has a hundred. The load has an inertia of half a kilogram square metre. How much of it does the motor feel?",
        choices: ["12.5 kg m²", "0.1 kg m²", "2.5 kg m²", "0.02 kg m²"],
        answer: 3,
        because:
          "$(20/100)^2 = 0.04$, and $0.04 \\times 0.5 = 0.02$ kg m². With 0.1 you forget the square.",
      },
    },
    {
      id: "straight",
      title: "From turning to a straight line",
      lines: [
        {
          say: "A pinion on a rack moves a mass in a straight line, as fast as its own rim.",
          cue: "straight:pinion,rack",
          formula: "v = r\\,\\omega",
        },
        {
          say: "So the motor feels the mass as an inertia, as if all of it sat on this rim.",
          cue: "straight:pinion,rack",
          formula: "J = m\\,r^2",
        },
        {
          say: "In a lead screw, the lead over two pi takes the place of r. It is tiny, so even a heavy table feels light.",
          text: "In a lead screw, the lead over $2\\pi$ takes the place of $r$. It is tiny, so even a heavy table feels light.",
          cue: "straight:screw,table",
          formula: "J = m \\left(\\dfrac{l}{2\\pi}\\right)^{2}",
        },
      ],
    },
    {
      id: "write",
      title: "What the board asks",
      lines: [
        {
          say: "Name the twins first: inertia and mass, torque and force, angle and place.",
          cue: "write:1",
        },
        {
          say: "Write the torque equation, and show each part of it in your diagram.",
          cue: "write:3",
        },
        {
          say: "Seen from the motor, a load behind gears counts with the ratio squared.",
          cue: "write:4",
        },
        {
          say: "A mass on a rack becomes an inertia, m times r squared.",
          text: "A mass on a rack becomes an inertia, $m r^2$.",
          cue: "write:5",
        },
        {
          say: "And say your units. The scope shows radians, not degrees.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const own = rand.of([0.002, 0.005, 0.01]);
    const [teeth, load] = rand.of([
      [60, 0.18],
      [80, 0.32],
      [100, 0.5],
      [100, 0.25],
    ] as const);
    const felt = Number((load * (20 / teeth) ** 2).toFixed(4));
    const T = rand.of([2, 3, 5]);
    const k = rand.of([20, 50]);
    const m = rand.of([20, 40, 50]);
    const r = rand.of([0.02, 0.03, 0.05]);
    const push = rand.of([1, 2]);
    const angle = rand.of([0.1, 0.2]);
    const tidy = (value: number) => Number(value.toFixed(4));
    const rest = tidy(push - 0.08 * 5 - 2 * angle);
    return [
      sort(
        rand,
        "Does it belong to a straight system or to a turning one?",
        {
          Straight: ["Mass", "Force", "Stiffness in N/m"],
          Turning: ["Moment of inertia", "Torque", "Stiffness in N m/rad"],
        },
        "Force and torque drive, mass and inertia resist. A torsion spring gives a torque for each radian of twist.",
      ),
      number(
        `A motor has $J_1 = ${own}$ kg m² and a gear with 20 teeth. It drives a gear with ${teeth} teeth on a load with $J_2 = ${load}$ kg m². How big is the whole inertia, seen from the motor?`,
        tidy(own + felt),
        "kg m²",
        `The load counts with $(20/${teeth})^2$: $${load} \\times ${tidy((20 / teeth) ** 2)} = ${felt}$. Together $${own} + ${felt} = ${tidy(own + felt)}$ kg m².`,
      ),
      number(
        `A torque of ${T} N m twists a shaft with $k = ${k}$ N m/rad. There is some damping. At which angle does it come to rest, in rad?`,
        T / k,
        "rad",
        `At rest only the spring holds the torque: $\\theta = T/k = ${T}/${k} = ${T / k}$ rad.`,
      ),
      number(
        `A pinion with a radius of ${r * 1000} mm moves a rack with a mass of ${m} kg. Which inertia does the motor feel?`,
        tidy(m * r * r),
        "kg m²",
        `$m r^2 = ${m} \\times ${r}^2 = ${tidy(m * r * r)}$ kg m². The radius has to be in metres.`,
      ),
      number(
        `A disc with $J = 0.02$ kg m² turns with 5 rad/s, and its shaft is twisted by ${angle} rad. $T = ${push}$ N m, $B = 0.08$ N m s/rad, $k = 2$ N m/rad. How big is the angular acceleration?`,
        tidy(rest / 0.02),
        "rad/s²",
        `$\\frac{T - B\\omega - k\\theta}{J} = \\frac{${push} - 0.4 - ${tidy(2 * angle)}}{0.02} = ${tidy(rest / 0.02)}$ rad/s².`,
      ),
      order(
        rand,
        "Follow the signal through the Simulink diagram of the disc.",
        [
          "Step: the torque",
          "Sum: the torque that is left",
          "Gain 1/J: the angular acceleration",
          "First integrator: the speed",
          "Second integrator: the angle",
          "Scope",
        ],
        "Each integrator takes one derivative away. So the acceleration becomes a speed, and the speed an angle.",
      ),
      choice(
        rand,
        "Someone puts the large gear on the motor and the small one on the load. How does the load feel for the motor now?",
        [
          "Much heavier, because $N_1/N_2$ is above 1",
          "Lighter, because the load turns faster",
          "The same, because the teeth are the same",
          "Lighter, because the motor gear is larger",
        ],
        "Now $(N_1/N_2)^2$ is bigger than 1. The load turns faster than the motor, and it takes far more torque to speed it up.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the moment of inertia?",
      say: "It says how hard it is to change the speed of a turning body. It grows with the mass, and with the square of its distance from the axis.",
    },
    {
      ask: "What are the turning twins of mass, spring, damper and force?",
      say: "The moment of inertia, the torsion spring, the rotary damper, and the torque.",
    },
    {
      ask: "Write the equation of a disc on a shaft.",
      say: "J times the angular acceleration, plus B times the speed, plus k times the angle, is equal to the torque.",
    },
    {
      ask: "Where is the spring in a real machine?",
      say: "It is the shaft itself. A torque twists it a little, and it springs back.",
    },
    {
      ask: "Why does your diagram have two integrators?",
      say: "The equation gives the angular acceleration. The first integrator makes the speed, and the second one makes the angle.",
    },
    {
      ask: "Where does the angle end after a step of torque?",
      say: "At the torque over k. When nothing moves, only the twisted shaft holds the torque.",
    },
    {
      ask: "What does a gear pair do to speed and torque?",
      say: "A larger gear on the load makes it slower, and makes the torque larger by the same ratio. The power stays the same, without friction.",
    },
    {
      ask: "Which inertia does the motor feel behind a gear pair?",
      say: "Its own, plus the inertia of the load times the square of N one over N two.",
    },
    {
      ask: "Why is the ratio squared?",
      say: "The load speeds up less by the ratio, and its torque gets smaller by the ratio again on the way to the motor.",
    },
    {
      ask: "Give an example of a rotational-translational system.",
      say: "The table of a CNC machine. A motor turns a lead screw, and the nut moves the table in a straight line.",
    },
    {
      ask: "How do you put a mass on a rack into the model of the motor?",
      say: "I add m times r squared to the inertia of the motor, where r is the radius of the pinion.",
    },
    {
      ask: "How do you check your Simulink model?",
      say: "I compare it with the step of the transfer function in MATLAB, and I check that the end value is the torque over k.",
    },
  ],
};
export default lesson;
