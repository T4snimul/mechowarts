import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { equals, plus } from "./parts-dynamics";
import {
  arc,
  block,
  cos,
  degrees,
  force,
  sin,
  surface,
  tidy,
  toward,
} from "./parts-statics";

/** A ball that a bat sends back: 17 pixels for one N s. */
const ball = [
  circle(150, 200, 22, [], { part: "before" }),
  arrow(126, 200, 58, 200, { part: "before" }),
  text(90, 166, "mv_1", { part: "before" }),
  text(120, 270, "before", { part: "before" }),
  plus(206, 200),
  circle(258, 200, 22, [], { part: "impulse" }),
  arrow(282, 200, 452, 200, { part: "impulse", tone: "action" }),
  text(366, 166, "F Δt", { part: "impulse", tone: "action" }),
  text(340, 270, "impulse", { part: "impulse", tone: "action" }),
  equals(484, 200),
  circle(536, 200, 22, [], { part: "after" }),
  arrow(560, 200, 662, 200, { part: "after" }),
  text(612, 166, "mv_2", { part: "after" }),
  text(590, 270, "after", { part: "after" }),
];

const plot = {
  at: [90, 60, 480, 270] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
};
const place = placeIn(plot);
const hit = (t: number) =>
  t < 2 || t > 7 ? 0 : 8.6 * Math.sin((Math.PI * (t - 2)) / 5) ** 2;
const pulse = [
  graph({
    ...plot,
    xName: "time",
    yName: "force",
    curves: [{ f: hit, tone: "action", part: "curve" }],
  }),
  [2.8, 3.4, 4, 4.6, 5.2, 5.8, 6.4].map((t) =>
    line(...place(t, 0), ...place(t, hit(t)), { part: "area", tone: "action" }),
  ),
  text(...place(6.4, 7.6), "area = impulse", {
    part: "area",
    tone: "action",
    at: "start",
  }),
  line(...place(2, 4.3), ...place(7, 4.3), { part: "mean", dashed: true }),
  text(...place(7.3, 4.3), "average", { part: "mean", at: "start" }),
];

/** A trolley, with its bed at the height y. */
const trolley = (x: number, y: number, w: number, look = {}) => [
  path(`M${x} ${y}h${w}v-70h12v86H${x}z`, look),
  circle(x + w * 0.2, y + 32, 15, [], look),
  circle(x + w * 0.85, y + 32, 15, [], look),
];
const cart = (parcel: string, whole: string, v: string, angle: string) => [
  surface(60, 368, 640, 368, { tone: "soft" }),
  trolley(210, 320, 330, { part: "trolley" }),
  text(450, 280, whole, { part: "trolley" }),
  path("M150 -4L212 104M190 -4L240 82", { tone: "soft" }),
  block(262, 196, 78, 56, -60, { part: "parcel" }),
  text(326, 144, parcel, { part: "parcel", at: "start" }),
  force(262, 210, -60, 96, { part: "v", tone: "action" }),
  text(252, 264, v, { part: "v", tone: "action", at: "end" }),
  line(262, 210, 390, 210, { part: "v", tone: "soft", dashed: true }),
  arc(262, 210, 52, -60, 0, { part: "v" }),
  text(320, 244, angle, { part: "v", small: true, at: "start" }),
];

/** The same as three pictures, for parcel and trolley together. */
const system = [
  trolley(30, 270, 120, { part: "before" }),
  block(84, 180, 40, 30, -60, { part: "before" }),
  force(76, 196, -60, 62, { part: "before", tone: "action" }),
  text(76, 116, "m_A v_A", { part: "before", tone: "action" }),
  text(90, 356, "before", { part: "before" }),
  plus(200, 230),
  trolley(250, 270, 120, { part: "impulse" }),
  box(290, 238, 40, 30, [], { part: "impulse" }),
  arrow(318, 384, 318, 292, { part: "impulse" }),
  text(338, 362, "R Δt", { part: "impulse", at: "start" }),
  equals(422, 230),
  trolley(470, 270, 120, { part: "after" }),
  box(510, 238, 40, 30, [], { part: "after" }),
  arrow(530, 188, 610, 188, { part: "after", tone: "action" }),
  text(560, 154, "(m_A + m_B)v", { part: "after", tone: "action" }),
  text(540, 356, "after", { part: "after" }),
];

const [mx, my] = toward(120, 330, 30, 290);
/** The moment of a momentum about a point. */
const moment = [
  dot(120, 330),
  text(98, 340, "O", { at: "end" }),
  line(120, 330, mx, my, { part: "r" }),
  text(230, 232, "r", { part: "r", at: "end" }),
  line(mx, my, ...toward(mx, my, 30, 130), { tone: "soft", dashed: true }),
  circle(mx, my, 12, []),
  text(mx + 6, my + 40, "m", { at: "start" }),
  force(...toward(mx, my, 85, 12), 85, 128, { part: "v", tone: "action" }),
  text(400, 44, "mv", { part: "v", tone: "action", at: "start" }),
  arc(mx, my, 58, 30, 85, { part: "phi" }),
  text(424, 118, "φ", { part: "phi", at: "start" }),
];

/** A puck on a cord that is pulled through a hole. */
const cord = [
  circle(300, 205, 165, [], { part: "one", tone: "soft" }),
  circle(300, 205, 110, [], { part: "two", tone: "soft" }),
  circle(300, 205, 8, []),
  text(300, 240, "O"),
  line(292, 205, 147, 205, { part: "one" }),
  text(238, 178, "0.6 m", { part: "one", small: true }),
  circle(135, 205, 12, [], { part: "one" }),
  arrow(135, 219, 135, 299, { part: "one", tone: "action" }),
  text(114, 268, "2 m/s", { part: "one", tone: "action", at: "end" }),
  line(308, 205, 398, 205, { part: "two" }),
  text(352, 178, "0.4 m", { part: "two", small: true }),
  circle(410, 205, 12, [], { part: "two" }),
  arrow(410, 191, 410, 71, { part: "two", tone: "action" }),
  text(426, 56, "3 m/s", { part: "two", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "particle-momentum",
  course: "ME 2155",
  title: "Linear and angular momentum",
  topics: [
    "Linear and angular momentum",
    "Principle of conservation of momentum",
  ],
  asked:
    "On its own only in the final of 2015, for 6 marks: a package that drops into a cart. But every question about an impact or a satellite is built on it.",
  recap: "write",
  stages: {
    ball: {
      label:
        "Three pictures of a ball. Before, its momentum points to the left. The impulse of the bat points to the right. After, its momentum points to the right.",
      draw: ball,
    },
    pulse: {
      label:
        "The force of a hit against time: a short, high curve. The area under it is the impulse. A rectangle with the average force has the same area.",
      draw: pulse,
    },
    cart: {
      label:
        "A parcel of 8 kilograms leaves a chute with 5 metres per second, at 60 degrees below the horizontal, and falls into a trolley of 32 kilograms that stands still.",
      draw: cart("8 kg", "32 kg", "5 m/s", "60°"),
    },
    system: {
      label:
        "Parcel and trolley together. Before, only the parcel has momentum. The floor gives an impulse straight up. After, both move to the right together.",
      draw: system,
    },
    moment: {
      label:
        "A body m at the distance r from O. Its momentum m v makes the angle phi with the line from O.",
      draw: moment,
    },
    cord: {
      label:
        "A puck on a smooth table goes around a hole O on a cord. At a radius of 0.6 metres it has 2 metres per second. Pulled in to 0.4 metres it has 3 metres per second.",
      draw: cord,
    },
    write: {
      steps: [
        "Three pictures: before + impulse = after",
        "Choose the system, and look for forces from outside",
        "No impulse along $x$: $\\Sigma mv_x$ is kept",
        "Impulse on one body: take it alone",
        "No moment about $O$: $H_O$ is kept",
      ],
    },
  },
  scenes: [
    {
      id: "impulse",
      title: "What a force does in time",
      lines: [
        {
          say: "A loaded truck is harder to stop than a bicycle at the same speed. What counts is mass times velocity: the linear momentum.",
          cue: "ball:before",
          formula: "\\vec L = m\\vec v",
        },
        {
          say: "Newton's second law says how it changes. The force is the rate of change of the momentum.",
          cue: "ball:impulse",
          formula: "\\Sigma\\vec F = \\dfrac{d\\vec L}{dt}",
        },
        {
          say: "So a force that acts for some time brings momentum. We call that its impulse. It is the area under this curve.",
          cue: "pulse",
          formula: "\\int F\\,dt = F_{av}\\,\\Delta t",
        },
        {
          say: "Draw it as three pictures. The momentum before, plus the impulse, is the momentum after.",
          cue: "ball",
          formula: "m\\vec v_1 + \\int \\vec F\\,dt = m\\vec v_2",
        },
        {
          say: "A ball of two hundred grams comes with twenty metres per second, and a bat sends it back with thirty. One direction is minus.",
          text: "A ball of 0.2 kg comes with 20 m/s, and a bat sends it back with 30 m/s. One direction is minus.",
          cue: "ball:before,after,impulse",
          formula: "0.2(30) - 0.2(-20) = 10\\ \\text{N·s}",
        },
      ],
      stop: {
        question:
          "A ball hits a wall with the speed v and comes back with the same speed. How much does its momentum change?",
        say: "A ball hits a wall, and comes back with the same speed. How much does its momentum change?",
        choices: ["0", "$mv$", "$2mv$", "$\\tfrac12mv^2$"],
        answer: 2,
        because:
          "Momentum has a direction. From $-mv$ to $+mv$ the change is $2mv$. That is why a ball that bounces hits harder than one that sticks.",
      },
    },
    {
      id: "kept",
      title: "Nothing from outside",
      lines: [
        {
          say: "Bodies that hit each other push with equal and opposite forces. So inside a system the impulses cancel. Without one from outside, its momentum is kept.",
          cue: "system",
          formula: "\\Sigma m\\vec v_1 = \\Sigma m\\vec v_2",
        },
        {
          say: "A parcel falls from a chute into a trolley that stands still. The wheels turn freely. So nothing from outside pushes along the floor.",
          cue: "cart:parcel,v,trolley",
          formula: "",
        },
        {
          say: "So the level momentum is kept. Only the level part of the first velocity counts.",
          cue: "system:before,after",
          formula: "8(5\\cos 60^\\circ) = 40v, \\ v = 0.5",
        },
        {
          say: "Upwards it is different. The floor pushes back during the impact, so the vertical momentum is not kept.",
          cue: "system:impulse",
          formula: "R\\,\\Delta t = 8(5\\sin 60^\\circ) = 34.6\\ \\text{N·s}",
        },
        {
          say: "How big is the impulse on the parcel? Take the parcel alone. Along the floor it loses sixteen, and upwards it gets thirty-four point six.",
          text: "How big is the impulse on the parcel? Take the parcel alone. Along the floor it loses 16, and upwards it gets 34.6.",
          cue: "cart:parcel,v",
          formula: "\\sqrt{16^2 + 34.6^2} = 38.2\\ \\text{N·s}",
        },
        {
          say: "Energy is lost here. The parcel had one hundred joules, and only five are left in the motion.",
          text: "Energy is lost here. The parcel had 100 J, and only 5 J are left in the motion.",
          cue: "system:before,after",
          formula: "\\dfrac{100 - 5}{100} = 95\\%",
        },
      ],
      stop: {
        question:
          "Two lumps of clay hit each other in the air and stick together. What is kept?",
        choices: [
          "Momentum and kinetic energy",
          "The momentum only",
          "The kinetic energy only",
          "The velocity of each lump",
        ],
        answer: 1,
        because:
          "The forces between them cancel, so the momentum of both is kept. But the clay is squeezed, and that takes kinetic energy.",
      },
    },
    {
      id: "angular",
      title: "Angular momentum",
      lines: [
        {
          say: "Now for turning. Take the moment of the momentum about a point O, just like the moment of a force. That is the angular momentum.",
          cue: "moment",
          formula: "H_O = r\\,mv\\sin\\varphi",
        },
        {
          say: "Only the moment of a force about O can change it.",
          cue: "moment:r,v,phi",
          formula: "\\Sigma M_O = \\dfrac{dH_O}{dt}",
        },
        {
          say: "A puck goes around a hole, and a hand pulls the cord in. The pull points to O, so it has no moment. So r times v is kept, and the puck gets faster.",
          cue: "cord",
          formula: "0.6 \\times 2 = 0.4 \\times 3",
        },
      ],
      stop: {
        question:
          "The puck gets faster while the cord is pulled in. Where does its energy come from?",
        choices: [
          "From the angular momentum",
          "It has the same energy as before",
          "From the smaller radius",
          "From the work of the hand",
        ],
        answer: 3,
        because:
          "The hand pulls the puck inwards, along its way to O. That is work. The angular momentum is kept, but the kinetic energy grows.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw three pictures: the momentum before, the impulses, and the momentum after.",
          cue: "write:1",
        },
        {
          say: "Say which bodies are your system. Then look for forces that come from outside.",
          cue: "write:2",
        },
        {
          say: "Is there no impulse in one direction? Then the momentum is kept in this direction.",
          cue: "write:3",
        },
        {
          say: "For the impulse on one body, take this body alone, with both directions.",
          cue: "write:4",
        },
        {
          say: "And without a moment about O, the angular momentum about O is kept.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([800, 1000, 1200]);
    const v = rand.of([15, 20, 25]);
    const t = rand.of([4, 5, 8]);
    const grams = rand.of([50, 150, 400]);
    const [there, back] = rand.of([
      [20, 15],
      [12, 8],
      [30, 25],
    ]);
    const ms = rand.of([2, 4, 5]);
    const [mA, vA, mB, vB] = rand.of([
      [12, 3, 8, 1],
      [20, 2, 30, 1],
      [15, 4, 10, 2],
    ]);
    const man = rand.of([60, 70, 80]);
    const boat = rand.of([120, 150, 200]);
    const jump = rand.of([2, 3]);
    const [r1, r2] = rand.of([
      [0.8, 0.5],
      [0.9, 0.6],
      [1.2, 0.8],
    ]);
    const slow = rand.of([1.5, 2, 4]);
    return [
      number(
        `A car of ${m} kg drives with ${v} m/s and stops in ${t} s. How big is the average force that stops it?`,
        (m * v) / t,
        "N",
        `$F\\,\\Delta t = mv$, so $F = ${m} \\times ${v}/${t} = ${(m * v) / t}$ N.`,
      ),
      number(
        `A ball of ${grams} g hits a wall straight on with ${there} m/s and comes back with ${back} m/s. It touches the wall for ${ms} ms. How big is the average force?`,
        ((grams / 1000) * (there + back)) / (ms / 1000),
        "N",
        `The momentum changes by $${grams / 1000} \\times (${there} + ${back}) = ${tidy((grams / 1000) * (there + back), 2)}$ N·s. Divide by ${ms / 1000} s: ${tidy((grams * (there + back)) / ms)} N.`,
      ),
      number(
        `A wagon of ${mA} t rolls with ${vA} m/s and catches up with one of ${mB} t that rolls the same way with ${vB} m/s. They couple. How fast do they roll on?`,
        (mA * vA + mB * vB) / (mA + mB),
        "m/s",
        `$${mA} \\times ${vA} + ${mB} \\times ${vB} = (${mA} + ${mB})v$, so $v = ${tidy((mA * vA + mB * vB) / (mA + mB), 2)}$ m/s.`,
      ),
      number(
        `A man of ${man} kg stands in a boat of ${boat} kg on still water. He jumps off with ${jump} m/s over the water, level. How fast does the boat move back?`,
        (man * jump) / boat,
        "m/s",
        `Before, nothing moves. So $0 = ${man} \\times ${jump} - ${boat}v$, and $v = ${tidy((man * jump) / boat, 2)}$ m/s.`,
      ),
      number(
        `A puck on a smooth table goes around a hole on a cord of ${r1} m with ${slow} m/s. The cord is pulled in until ${r2} m are left. How fast is the puck then?`,
        (r1 * slow) / r2,
        "m/s",
        `The pull has no moment about the hole: $r_1v_1 = r_2v_2$. So $v_2 = ${r1} \\times ${slow}/${r2} = ${tidy((r1 * slow) / r2, 2)}$ m/s.`,
      ),
      sort(
        rand,
        "A parcel falls at an angle into a trolley that can roll freely. What is kept during the impact?",
        {
          Kept: [
            "The level momentum of both together",
            "The mass of both together",
          ],
          "Not kept": [
            "The vertical momentum of both together",
            "The kinetic energy of both together",
            "The level momentum of the parcel alone",
          ],
        },
        "Only the floor pushes from outside, straight up. So level momentum just goes from the parcel to the trolley.",
      ),
      choice(
        rand,
        "A skater turns on smooth ice and pulls her arms in. What stays the same?",
        [
          "Her angular momentum",
          "Her angular velocity",
          "Her kinetic energy",
          "Her moment of inertia",
        ],
        "The ice gives no moment. Her moment of inertia gets smaller, so she turns faster. Her muscles do work, so the kinetic energy grows.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mA = rand.of([5, 12, 15]);
      const mB = rand.of([20, 30, 45]);
      const v = rand.of([3, 4, 6]);
      const alpha = rand.of([30, 40, 50]);
      const level = v * cos(alpha);
      const after = (mA * level) / (mA + mB);
      const ix = mA * (after - level);
      const iy = mA * v * sin(alpha);
      const lost = 1 - (0.5 * (mA + mB) * after ** 2) / (0.5 * mA * v * v);
      return {
        ask: `Parcel A of ${mA} kg leaves a chute with v = ${v} m/s, at α = ${alpha}° below the horizontal, and falls into trolley B of ${mB} kg. The trolley stands still and can roll freely. Find (i) the final velocity of the trolley, (ii) the impulse of the trolley on the parcel, (iii) the fraction of the energy that is lost.`,
        guide: [
          [
            1,
            "Three pictures for parcel and trolley. From outside there is only an impulse straight up",
          ],
          [
            1.5,
            `(i) Level: $${mA} \\times ${v}\\cos ${alpha}^\\circ = (${mA} + ${mB})v_2$, so $v_2 = ${tidy(after, 3)}$ m/s`,
          ],
          [
            1,
            `(ii) Parcel alone, level: $F_x\\Delta t = ${mA}(${tidy(after, 3)} - ${tidy(level, 3)}) = ${tidy(ix, 2)}$ N·s`,
          ],
          [
            1,
            `Vertical: $F_y\\Delta t = ${mA} \\times ${v}\\sin ${alpha}^\\circ = ${tidy(iy, 2)}$ N·s. Together ${tidy(Math.hypot(ix, iy), 2)} N·s, at ${tidy(degrees(Math.atan2(iy, -ix)))}° above the level, against the motion`,
          ],
          [
            1.5,
            `(iii) $T_1 = ${tidy(0.5 * mA * v * v)}$ J and $T_2 = ${tidy(0.5 * (mA + mB) * after ** 2, 2)}$ J, so the fraction is ${tidy(lost, 3)}`,
          ],
        ],
        figure: {
          label:
            "A parcel leaves a chute with the velocity v, at the angle alpha below the horizontal, and falls into a trolley.",
          draw: cart("A", "B", "v", "α"),
        },
      };
    },
    () => ({
      ask: "Define the angular momentum of a particle about a point O. Prove that its rate of change equals the moment of the forces about O. When is it conserved?",
      guide: [
        [
          1,
          "It is the moment of the momentum about O: $\\vec H_O = \\vec r \\times m\\vec v$, with the size $rmv\\sin\\varphi$ and the unit kg·m²/s",
        ],
        [
          1.5,
          "$\\dfrac{d\\vec H_O}{dt} = \\dot{\\vec r} \\times m\\vec v + \\vec r \\times m\\dot{\\vec v}$",
        ],
        [
          1,
          "The first term is $\\vec v \\times m\\vec v = 0$, because both are parallel",
        ],
        [
          0.5,
          "$\\vec r \\times m\\vec a = \\vec r \\times \\Sigma\\vec F = \\Sigma\\vec M_O$",
        ],
        [
          1,
          "It is conserved when the moment about O is zero, for example when the force always points to O",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "952d6506-face-46c4-84a1-e513cddd94a7",
      "37b667a2-2915-4dc0-a020-d8ed0fc8e4ee",
      "a7a62038-a956-445f-b8ec-9ee1007ab75e",
    ],
  },
};
export default lesson;
