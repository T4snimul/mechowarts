import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { blob, disc, equals, plus } from "./parts-dynamics";
import {
  bar,
  force,
  push,
  span,
  surface,
  tidy,
  toward,
  turn,
} from "./parts-statics";

/** Momenta before, impulses, momenta after. */
const system = [
  blob(98, 190, { part: "before" }, 0.76),
  force(98, 190, 24, 104, { part: "before", tone: "action" }),
  text(182, 98, "mv̄_1", { part: "before", tone: "action" }),
  turn(98, 190, 30, 100, 250, { part: "before", tone: "action" }),
  text(98, 292, "Īω_1", { part: "before", tone: "action" }),
  text(98, 350, "before", { part: "before" }),
  plus(214, 190),
  blob(334, 190, { part: "impulse" }, 0.76),
  push(276, 146, -40, 60, { part: "impulse" }),
  text(256, 84, "F_1Δt", { part: "impulse" }),
  push(330, 260, 90, 50, { part: "impulse" }),
  text(346, 296, "F_2Δt", { part: "impulse", at: "start" }),
  text(334, 350, "impulses", { part: "impulse" }),
  equals(440, 190),
  blob(558, 190, { part: "after" }, 0.76),
  force(558, 190, -20, 108, { part: "after", tone: "action" }),
  text(640, 274, "mv̄_2", { part: "after", tone: "action" }),
  turn(558, 190, 30, 100, 330, { part: "after", tone: "action" }),
  text(558, 292, "Īω_2", { part: "after", tone: "action" }),
  text(558, 350, "after", { part: "after" }),
];

const plot = {
  at: [410, 80, 220, 230] as [number, number, number, number],
  x: [0, 5] as [number, number],
  y: [0, 3600] as [number, number],
};
const place = placeIn(plot);
/** A rotor that coasts to rest, and its speed. */
const rotor = [
  disc(190, 200, 100, { part: "rotor" }),
  circle(190, 200, 22, [], { part: "rotor" }),
  turn(190, 200, 126, 30, 100, { part: "speed", tone: "action" }),
  text(276, 82, "ω", { part: "speed", tone: "action", at: "start" }),
  turn(190, 200, 48, 300, 170, { part: "couple" }),
  text(190, 264, "M", { part: "couple" }),
  graph({
    ...plot,
    xName: "time",
    yName: "r/min",
    curves: [
      {
        f: (t) => 3000 - 750 * t,
        from: 0,
        to: 4,
        tone: "action",
        part: "speed",
      },
    ],
  }),
  text(...place(0.7, 3050), "3000", { part: "speed", at: "start" }),
  dot(...place(4, 0), { part: "speed" }),
  text(...place(4.3, 800), "4 min", { part: "speed", small: true }),
];

const rods = (x: number, part: string) => [
  bar(x, 60, x, 320, 18, { part }),
  dot(x, 72, { part }),
];
/** A ball that hits a hanging rod: about 7 pixels for one N s. */
const hit = [
  rods(140, "before"),
  text(116, 72, "A", { part: "before", at: "end" }),
  circle(113, 306, 16, [], { part: "before" }),
  arrow(28, 306, 92, 306, { part: "before", tone: "action" }),
  text(62, 272, "m_Bv", { part: "before", tone: "action" }),
  text(120, 366, "before", { part: "before" }),
  plus(222, 200),
  rods(310, "impulse"),
  arrow(320, 72, 356, 72, { part: "impulse" }),
  text(368, 72, "A_xΔt", { part: "impulse", at: "start" }),
  arrow(310, 54, 310, 10, { part: "impulse" }),
  text(326, 18, "A_yΔt", { part: "impulse", at: "start" }),
  text(310, 366, "impulses", { part: "impulse" }),
  equals(420, 200),
  rods(556, "after"),
  dot(556, 190, { part: "after" }),
  arrow(565, 190, 637, 190, { part: "after", tone: "action" }),
  text(600, 158, "mv̄", { part: "after", tone: "action", at: "start" }),
  turn(556, 190, 40, 110, 250, { part: "after", tone: "action" }),
  text(504, 190, "Īω", { part: "after", tone: "action", at: "end" }),
  circle(529, 306, 16, [], { part: "after" }),
  arrow(486, 306, 508, 306, { part: "after", tone: "action" }),
  text(476, 292, "m_Bv'", { part: "after", tone: "action", at: "end" }),
  text(556, 366, "after", { part: "after" }),
];

const ground = 276;
const balls = (x: number, part: string) => [
  disc(x, ground - 64, 64, { part }),
  dot(x, ground, { part: part + " c" }),
];
/** A ball that slides until it rolls. */
const slide = [
  line(20, ground, 660, ground, { tone: "soft" }),
  balls(104, "before"),
  arrow(104, 212, 204, 212, { part: "before", tone: "action" }),
  text(206, 180, "mv_0", { part: "before", tone: "action" }),
  turn(104, 212, 38, 40, 200, { part: "spin", only: true, tone: "action" }),
  text(104, 124, "Īω_0", { part: "spin", only: true, tone: "action" }),
  text(104, 306, "C", { part: "c" }),
  text(104, 372, "before", { part: "before" }),
  plus(256, 212),
  balls(346, "impulse"),
  arrow(346, 212, 346, 262, { part: "impulse" }),
  text(360, 234, "Wt", { part: "impulse", at: "start", small: true }),
  arrow(346, 346, 346, 284, { part: "impulse" }),
  text(362, 322, "Nt", { part: "impulse", at: "start" }),
  arrow(338, ground, 280, ground, { part: "impulse" }),
  text(272, 302, "Ft", { part: "impulse" }),
  text(346, 372, "impulses", { part: "impulse" }),
  equals(450, 212),
  balls(554, "after"),
  arrow(554, 212, 625, 212, { part: "after", tone: "action" }),
  text(640, 180, "mv", { part: "after", tone: "action" }),
  turn(554, 212, 38, 200, 50, { part: "after", tone: "action" }),
  text(554, 124, "Īω", { part: "after", tone: "action" }),
  text(554, 306, "C", { part: "c" }),
  text(554, 372, "after", { part: "after" }),
];

/** The two questions. */
const struck: Draw = [
  surface(400, 50, 280, 50, { tone: "soft" }),
  path("M340 80l-18 -30h36z"),
  bar(340, 80, 340, 350, 18),
  dot(340, 80),
  text(306, 90, "A", { at: "end" }),
  circle(200, 280, 20),
  text(200, 324, "B"),
  arrow(224, 280, 314, 280),
  text(262, 248, "v"),
  line(360, 80, 460, 80, { tone: "soft" }),
  line(360, 280, 460, 280, { tone: "soft" }),
  span(440, 80, 440, 280, "h"),
  span(540, 80, 540, 350, "L"),
];
const lane: Draw = [
  surface(40, 320, 640, 320, { tone: "soft" }),
  disc(180, 250, 70),
  line(180, 250, ...toward(180, 250, 130, 70)),
  text(140, 234, "r", { at: "end" }),
  arrow(180, 250, 310, 250),
  text(324, 250, "v_0", { at: "start" }),
];

const lesson: Lesson = {
  id: "rigid-body-impulse",
  course: "ME 2155",
  title: "Impulse and momentum of rigid bodies",
  topics: ["Impulse and momentum of rigid bodies"],
  asked:
    "Two questions in the final of 2015 and one in 2016, for 6 marks each: a rotor that coasts to rest, a ball that hits a hanging rod, and a ball with backspin.",
  recap: "write",
  stages: {
    system: {
      label:
        "Three pictures of a body. Before: m v bar 1 at the mass centre and a couple I omega 1. Plus the impulses of the outside forces. Equals after: m v bar 2 and I omega 2.",
      draw: system,
    },
    rotor: {
      label:
        "A rotor turns counterclockwise, and the friction couple M acts clockwise. Its speed falls in a straight line from 3000 r/min to zero in 4 minutes.",
      draw: rotor,
    },
    hit: {
      label:
        "Before: a ball with the momentum m v at the lower end of a hanging rod. Plus the impulses of the hinge A. After: the rod has m v bar and I omega, and the ball has m v'.",
      draw: hit,
    },
    slide: {
      label:
        "Before: a ball slides on the floor with m v0. Plus the impulses of W, N and the friction F at the contact point C. After: it has m v and I omega.",
      draw: slide,
    },
    write: {
      steps: [
        "Three pictures: before $+$ impulses $=$ after",
        "Momenta of a body: $m\\bar v$ at G and $\\bar I\\omega$",
        "Moments about the hinge, or about C",
        "A hit: restitution where they touch, $v = L\\omega$",
        "A rotor: $\\bar I\\omega_1 - Mt = \\bar I\\omega_2$",
      ],
    },
  },
  scenes: [
    {
      id: "system",
      title: "Three pictures",
      lines: [
        {
          say: "A moving rigid body has two momenta. One is m times v, at its mass centre. The other is a couple, I times omega.",
          cue: "system:before",
          formula: "m\\bar v \\quad\\text{and}\\quad \\bar I\\omega",
        },
        {
          say: "Forces change them with time. Momenta before, plus impulses, give the momenta after. Draw one picture for each.",
          cue: "system",
        },
        {
          say: "From these pictures you get three equations: for x, for y, and for the moments about any point.",
          cue: "system",
          formula: "\\bar I\\omega_1 + \\Sigma M_G\\Delta t = \\bar I\\omega_2",
        },
      ],
    },
    {
      id: "rotor",
      title: "A rotor comes to rest",
      lines: [
        {
          say: "A motor is switched off. Only the friction in its bearings slows it down. How big is this couple?",
          cue: "rotor:rotor,couple,speed",
          formula: "m = 20\\ \\text{kg}, \\quad k = 0.15\\ \\text{m}",
        },
        {
          say: "Change the speed into radians per second. The moment of inertia is the mass times the square of the radius of gyration.",
          cue: "rotor:speed,rotor",
          formula: "\\omega_1 = 314\\ \\text{rad/s}, \\ \\bar I = 0.45",
        },
        {
          say: "At the end, nothing turns. So the couple times the time has taken away all of the angular momentum.",
          cue: "rotor:couple,speed",
          formula: "M = \\dfrac{0.45(314)}{240} = 0.589\\ \\text{N·m}",
        },
      ],
    },
    {
      id: "hit",
      title: "A ball hits a rod",
      lines: [
        {
          say: "A ball flies against the lower end of a hanging rod. How fast does the rod turn right after the hit?",
          text: "A ball of 1.5 kg flies with 6 m/s against the lower end of a hanging rod: 4.5 kg, 1 m, $e = 0.6$. How fast does the rod turn right after the hit?",
          cue: "hit:before",
        },
        {
          say: "Take ball and rod together. Then the hit is inside. But the hinge also gives an impulse, and you don't know it.",
          cue: "hit",
          formula: "",
        },
        {
          say: "So take moments about A. The hinge drops out, and the angular momentum about A stays the same.",
          cue: "hit",
          formula: "m_BvL = m_Bv'L + \\tfrac13mL^2\\omega",
        },
        {
          say: "The second equation is the restitution. The end of the rod moves with L times omega.",
          cue: "hit:before,after",
          formula: "L\\omega - v' = e\\,v = 3.6",
        },
        {
          say: "Two equations, two unknowns. The ball follows slowly in the same direction.",
          cue: "hit:after",
          formula:
            "\\omega = 4.8\\ \\text{rad/s}, \\quad v' = 1.2\\ \\text{m/s}",
        },
      ],
      stop: {
        question:
          "Why can't you write $m_Bv = m_Bv' + m\\bar v$ for the ball and the rod?",
        say: "Why can't you write that the linear momentum of ball and rod stays the same?",
        choices: [
          "Because the rod is heavier than the ball",
          "Because energy is lost in the hit",
          "Because the weight acts on both",
          "Because the hinge gives an impulse too",
        ],
        answer: 3,
        because:
          "The hinge is an outside force on both, and during the hit it is big. Here it even adds 3.6 N·s in the direction of the ball. Only moments about A leave it out.",
      },
    },
    {
      id: "slide",
      title: "First it slides, then it rolls",
      lines: [
        {
          say: "Throw a ball along a floor, without any spin. It slides. The friction makes it slower and starts to turn it, until it rolls.",
          cue: "slide",
          formula: "",
        },
        {
          say: "Take moments about the contact point. The friction acts there, and N and the weight cancel. So the angular momentum about C stays.",
          cue: "slide:before,after,c",
          formula: "mv_0r = mvr + \\tfrac25mr^2\\omega",
        },
        {
          say: "When it rolls, v is r times omega. The speed is then five sevenths of the first one, on any floor.",
          cue: "slide:after",
          formula: "v = r\\omega \\;\\Rightarrow\\; v = \\tfrac57v_0",
        },
        {
          say: "With backspin, the spin counts with a minus. If both parts are equal, nothing is left, and the ball stops.",
          cue: "slide:before,spin,c",
          formula:
            "mv_0r = \\tfrac25mr^2\\omega_0, \\ \\omega_0 = \\dfrac{5v_0}{2r}",
        },
      ],
      stop: {
        question:
          "The floor is twice as rough. What changes for a ball that is thrown without spin?",
        say: "The floor is twice as rough. What changes for a ball that is thrown without spin?",
        choices: [
          "It rolls with half of the speed",
          "It rolls after half of the time, with the same speed",
          "It rolls after twice the time",
          "Nothing at all",
        ],
        answer: 1,
        because:
          "The angular momentum about the contact point does not know the friction, so $v = \\tfrac57v_0$ on any rough floor. A bigger friction only gets there sooner.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three pictures, with a plus and an equals sign.",
          cue: "write:1",
        },
        {
          say: "Give every body both of its momenta.",
          cue: "write:2",
        },
        {
          say: "Choose the point where the unknown impulses have no moment.",
          cue: "write:3",
        },
        {
          say: "For a hit, add the restitution, at the point where they touch.",
          cue: "write:4",
        },
        {
          say: "And for a rotor, one line is enough. Seconds, not minutes.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([12, 24, 40]);
    const k = rand.of([0.12, 0.16, 0.22]);
    const n = rand.of([1200, 1800, 2400]);
    const time = rand.of([2, 3.5, 5]);
    const w = (n * 2 * Math.PI) / 60;
    const v0 = rand.of([4, 6, 8]);
    const mu = rand.of([0.12, 0.2, 0.25]);
    const r = rand.of([0.05, 0.1]);
    const back = rand.of([1, 4]);
    const spin = (back * v0) / r;
    const clay = rand.of([0.2, 0.3, 0.5]);
    const plank = rand.of([3, 6]);
    const long = rand.of([0.8, 1, 1.5]);
    const fast = rand.of([10, 14, 20]);
    const whole = clay * long ** 2 + (plank * long ** 2) / 3;
    const first = rand.of([2, 3]);
    const second = rand.of([1, 4, 5]);
    const at = rand.of([600, 900]);
    return [
      number(
        `The rotor of a fan has a mass of ${m} kg and a radius of gyration of ${tidy(k * 1000)} mm. It turns with ${n} r/min and comes to rest in ${time} min when the fan is switched off. How big is the average friction couple?`,
        (m * k * k * w) / (time * 60),
        "N·m",
        `$\\bar I = mk^2 = ${tidy(m * k * k, 3)}$ kg·m², $\\omega_1 = ${tidy(w)}$ rad/s and $t = ${time * 60}$ s. So $M = \\bar I\\omega_1/t = ${tidy((m * k * k * w) / (time * 60), 3)}$ N·m.`,
      ),
      number(
        `A solid ball is thrown along a level floor with ${v0} m/s and no spin. $\\mu_k = ${mu}$. After how many seconds does it stop sliding? Use $g = 9.81$ m/s².`,
        (2 * v0) / (7 * mu * 9.81),
        "s",
        `Then $v = \\tfrac57v_0 = ${tidy((5 * v0) / 7, 3)}$ m/s. The friction has taken $\\mu_kmgt = m(v_0 - v)$. So $t = \\dfrac{2v_0}{7\\mu_kg} = ${tidy((2 * v0) / (7 * mu * 9.81), 2)}$ s.`,
      ),
      number(
        `A solid ball with the radius ${r} m slides forward with ${v0} m/s and has a backspin of ${tidy(spin)} rad/s. What is its velocity when it rolls? Take forward as plus.`,
        (5 * v0) / 7 - (2 * r * spin) / 7,
        "m/s",
        `About the contact point: $mv_0r - \\tfrac25mr^2\\omega_0 = \\tfrac75mvr$. So $v = \\tfrac57v_0 - \\tfrac27r\\omega_0 = ${tidy((5 * v0) / 7, 3)} - ${tidy((2 * r * spin) / 7, 3)} = ${tidy((5 * v0) / 7 - (2 * r * spin) / 7, 2)}$ m/s.${back > 2 ? " The minus says that it comes back." : ""}`,
      ),
      number(
        `A lump of clay of ${clay} kg flies level with ${fast} m/s and sticks to the lower end of a slender rod of ${plank} kg and ${long} m, which hangs from a hinge at its upper end. How fast does the rod turn right after the hit?`,
        (clay * fast * long) / whole,
        "rad/s",
        `Moments about the hinge: $${clay} \\times ${fast} \\times ${long} = (${clay}L^2 + \\tfrac13 \\times ${plank}L^2)\\omega$. So $\\omega = ${tidy(clay * fast * long, 2)}/${tidy(whole, 3)} = ${tidy((clay * fast * long) / whole, 2)}$ rad/s.`,
      ),
      number(
        `Disc A with $\\bar I = ${first}$ kg·m² turns freely with ${at} r/min. Disc B with $\\bar I = ${second}$ kg·m² is at rest on the same axis. They are pressed together until they turn as one. How fast is that?`,
        (first * at) / (first + second),
        "r/min",
        `The friction between them is inside, so the angular momentum stays: $${first} \\times ${at} = (${first} + ${second})n$, and $n = ${tidy((first * at) / (first + second))}$ r/min.`,
      ),
      sort(
        rand,
        "A ball hits a rod that hangs from a hinge A. What has a moment about A?",
        {
          "Has a moment about A": [
            "$m\\bar v$ of the rod after the hit",
            "$m_Bv$ of the ball before the hit",
          ],
          "Has none": [
            "The impulse of the hinge",
            "The weight of the hanging rod",
          ],
        },
        "Whatever passes through A has no moment about it. This is why moments about A leave only what you know and what you look for.",
      ),
      choice(
        rand,
        "A ball falls straight down on a rough floor, and it spins. Which way does it go after the bounce?",
        [
          "To the side, because the friction at the floor pushes it",
          "Straight up, because it had no level velocity",
          "Straight up, because the spin has no momentum",
          "It can't be known without the mass of the ball",
        ],
        "The spin moves the lowest point of the ball over the floor. The friction works against this and gives the ball a level impulse.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mB = rand.of([1, 1.5, 2]);
      const m = rand.of([4, 6]);
      const long = rand.of([1, 1.2]);
      const h = tidy(long * rand.of([0.5, 0.75]), 2);
      const v = rand.of([5, 8]);
      const e = rand.of([0.5, 0.7]);
      const inertia = (m * long * long) / 3;
      const w = (mB * v * h * (1 + e)) / (mB * h * h + inertia);
      const after = h * w - e * v;
      const hinge = mB * after + (m * long * w) / 2 - mB * v;
      return {
        ask: `A uniform rod of ${m} kg and the length L = ${long} m hangs at rest from a hinge at A. A ball B of ${mB} kg flies level with v = ${v} m/s and hits the rod at h = ${h} m. The coefficient of restitution is ${e}. Find the angular velocity of the rod and the velocity of the ball right after the impact, and the level impulse of the hinge.`,
        guide: [
          [
            1.5,
            "Three pictures: $m_Bv$ of the ball $+$ impulses at A $=$ $m_Bv'$ of the ball, $m\\bar v$ at G and $\\bar I\\omega$ of the rod",
          ],
          [
            1.5,
            `Moments about A: $m_Bvh = m_Bv'h + \\tfrac13mL^2\\omega$, so $${tidy(mB * v * h, 3)} = ${tidy(mB * h, 3)}v' + ${tidy(inertia, 3)}\\omega$`,
          ],
          [
            1,
            `Restitution where the ball hits: $h\\omega - v' = ev$, so $${h}\\omega - v' = ${tidy(e * v, 2)}$`,
          ],
          [
            1,
            `So $\\omega = ${tidy(w, 2)}$ rad/s, counterclockwise, and $v' = ${tidy(after, 2)}$ m/s, ${after > 0 ? "still to the right" : "so the ball flies back to the left"}`,
          ],
          [
            1,
            `Along x: $m_Bv + A_x\\Delta t = m_Bv' + m\\tfrac L2\\omega$, so $A_x\\Delta t = ${tidy(hinge, 2)}$ N·s, to the ${hinge > 0 ? "right" : "left"}`,
          ],
        ],
        figure: {
          label:
            "A rod of length L hangs from a hinge at A. A ball B flies to the right against it, at the depth h below A.",
          draw: struck,
        },
      };
    },
    (rand) => {
      const v0 = rand.of([5, 6, 9]);
      const mu = rand.of([0.1, 0.15, 0.2]);
      const m = rand.of([5, 7]);
      const r = rand.of([0.1, 0.11]);
      const v = (5 * v0) / 7;
      const t = (2 * v0) / (7 * mu * 9.81);
      return {
        ask: `A solid ball of ${m} kg and radius r = ${r} m is placed on a level lane with $v_0$ = ${v0} m/s and no spin. $\\mu_k$ = ${mu}. Find its velocity and its angular velocity when it begins to roll without sliding, the time until then, and how far it slides.`,
        guide: [
          [
            1,
            "Three pictures: $mv_0$ $+$ impulses $Wt$, $Nt$ and $Ft$ at C $=$ $mv$ and $\\bar I\\omega$, with $\\bar I = \\tfrac25mr^2$",
          ],
          [1.5, "Moments about C: $mv_0r = mvr + \\tfrac25mr^2\\omega$"],
          [
            1,
            `It rolls, so $v = r\\omega$: $v = \\tfrac57v_0 = ${tidy(v, 2)}$ m/s and $\\omega = ${tidy(v / r, 1)}$ rad/s, clockwise`,
          ],
          [
            1.5,
            `Along x: $mv_0 - \\mu_kmgt = mv$, so $t = ${tidy(v0 - v, 3)}/(${mu} \\times 9.81) = ${tidy(t, 2)}$ s`,
          ],
          [
            1,
            `The deceleration is even: $x = \\tfrac12(v_0 + v)t = ${tidy(((v0 + v) * t) / 2, 2)}$ m`,
          ],
        ],
        figure: {
          label:
            "A ball of radius r on a level lane moves to the right with v0.",
          draw: lane,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "3cd44b64-5e32-47ae-8fb7-bbadef044e78",
      "945a1a9f-1d9d-4f6c-a43e-bb2ec900228a",
      "56549f1d-6384-4813-9188-92ff175f1d5b",
    ],
  },
};
export default lesson;
