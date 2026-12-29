import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  resistor,
  source,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, hatch, melt, rect, tag, turn, type Point } from "./parts";

/** A bar and its tool, once from above and once from the end of the bar. */
const turning: Draw = [
  path("M12 40H138L150 62H300V158H150L138 180H12M150 62V158", {
    part: "bar",
  }),
  path("M0 110H318", { part: "bar", tone: "soft", dashed: true }),
  path("M150 158L122 210V330H204V200L168 172z", { part: "tool" }),
  circle(169, 262, 17, [], { part: "cutting", tone: "action" }),
  path("M157 250l24 24m0 -24l-24 24", { part: "cutting", tone: "action" }),
  text(88, 262, "F_c", { part: "cutting", tone: "action" }),
  arrow(208, 240, 290, 240, { part: "feed", tone: "action" }),
  text(272, 272, "F_f", { part: "feed", tone: "action" }),
  arrow(169, 334, 169, 402, { part: "radial", tone: "action" }),
  text(210, 384, "F_r", { part: "radial", tone: "action" }),
  text(150, 6, "from above", { part: "bar" }),
  circle(580, 140, 78, [], { part: "bar" }),
  turn(580, 140, 48, -50, -190, { part: "bar" }),
  path("M502 140H392V174H492z", { part: "tool" }),
  arrow(500, 178, 500, 290, { part: "cutting", tone: "action" }),
  text(536, 268, "F_c", { part: "cutting", tone: "action" }),
  arrow(388, 157, 332, 157, { part: "radial", tone: "action" }),
  text(360, 124, "F_r", { part: "radial", tone: "action" }),
  text(560, 6, "from the end", { part: "bar" }),
];

// The circle: rake 12, friction angle 42 and shear plane 30 degrees.
const [TX, TY, SIZE] = [470, 150, 300];
const rad = Math.PI / 180;
const from = (long: number, angle: number): Point => [
  TX - long * Math.cos(angle * rad),
  TY + long * Math.sin(angle * rad),
];
const R = from(SIZE, 30);
const cutEnd: Point = [R[0], TY];
const shearEnd = from(SIZE * Math.cos(60 * rad), -30);
const faceEnd = from(SIZE * Math.sin(42 * rad), 78);
const both = (one: Point, look: { part: string; only?: boolean }): Draw => [
  arrow(TX, TY, one[0], one[1], look),
  arrow(one[0], one[1], R[0], R[1], look),
];
const merchant: Draw = [
  path("M40 90H366M470 150H660", { part: "work", tone: "soft" }),
  path("M366 90L385 0M470 150L366 90", { part: "chip", tone: "soft" }),
  path("M660 0H502L470 150L660 118", { part: "tool" }),
  text(585, 62, "tool", { part: "tool" }),
  text(442, 22, "chip", { part: "chip" }),
  text(110, 122, "work", { part: "work" }),
  circle((TX + R[0]) / 2, (TY + R[1]) / 2, SIZE / 2, [], {
    part: "ring",
    tone: "soft",
    dashed: true,
  }),
  arrow(TX, TY, R[0], R[1], { part: "force", tone: "action" }),
  text(354, 250, "R", { part: "force", tone: "action" }),
  both(cutEnd, { part: "cut" }),
  text(272, 124, "F_c", { part: "cut" }),
  text(162, 226, "F_t", { part: "cut" }),
  both(faceEnd, { part: "face" }),
  text(520, 262, "F", { part: "face" }),
  text(312, 348, "N", { part: "face" }),
  turn(R[0], R[1], 82, -30, 12, { part: "beta", tone: "action", only: true }),
  text(318, 286, "β", { part: "beta", tone: "action", only: true }),
  both(shearEnd, { part: "shear", only: true }),
  text(424, 92, "F_s", { part: "shear", only: true }),
  text(248, 184, "F_n", { part: "shear", only: true }),
];

/** A strain gauge from the side: a strip that is glued on. */
const gauge = (x: number, y: number, part: string) =>
  path(`M${x} ${y}h60v10h-60z`, { part, tone: "action", fill: true });
const bar: Draw = [
  cut([rect(560, 80, 90, 230)], { part: "holder" }),
  path(
    "M560 160H540Q530 160 530 172Q530 176 520 176H410Q400 176 400 172Q400 160 390 160H120L140 226H390Q400 226 400 214Q400 210 410 210H520Q530 210 530 214Q530 226 540 226H560",
    { part: "holder" },
  ),
  path("M560 193C480 193 420 200 330 224S200 262 130 282", {
    part: "bend",
    tone: "action",
    dashed: true,
    only: true,
  }),
  arrow(126, 40, 126, 148, { part: "force", tone: "action" }),
  text(84, 88, "F_c", { part: "force", tone: "action" }),
  gauge(436, 164, "top"),
  gauge(436, 212, "bottom"),
  tag(420, 90, "stretched", [450, 108, 464, 158], { part: "top" }),
  tag(440, 300, "pressed", [458, 282, 466, 228], { part: "bottom" }),
  text(255, 193, "tool", { part: "holder" }),
];

const bridge: Draw = [
  source(70, 40, 340, "V_s", { down: true, part: "supply" }),
  line(70, 40, 480, 40, { part: "supply" }),
  line(70, 380, 480, 380, { part: "supply" }),
  resistor(250, 40, 170, "R + Δ", { down: true, other: true, part: "more" }),
  resistor(250, 210, 170, "R − Δ", { down: true, other: true, part: "less" }),
  resistor(480, 40, 170, "R − Δ", { down: true, part: "less" }),
  resistor(480, 210, 170, "R + Δ", { down: true, part: "more" }),
  dot(250, 210),
  dot(480, 210),
  line(250, 210, 325, 210, { part: "meter" }),
  line(405, 210, 480, 210, { part: "meter" }),
  circle(365, 210, 40, "V_o", { part: "meter", tone: "action" }),
];

const piezo: Draw = [
  path("M60 128V96H350V150H92z", { part: "tool" }),
  text(230, 122, "tool", { part: "tool" }),
  arrow(66, 4, 66, 84, { part: "force", tone: "action" }),
  text(112, 40, "F_c", { part: "force", tone: "action" }),
  cut([rect(130, 150, 230, 34)], { part: "plates" }),
  melt(rect(205, 184, 80, 50), { part: "quartz" }),
  cut([rect(130, 234, 230, 60)], { part: "plates", back: true }),
  path("M360 176H430M360 246H430", { part: "wire" }),
  tag(62, 209, "quartz", [112, 209, 236, 209], { part: "quartz" }),
  box(430, 160, 200, 102, ["charge", "amplifier"], { part: "wire" }),
  path("M364 176H426M426 246H364", { part: "charge", moves: true, only: true }),
];

/** The path of a chip that rolls on, seen from the side. */
const ribbon = () =>
  "M" +
  Array.from({ length: 121 }, (_, i) => {
    const t = (i / 120) * 6 * 2 * Math.PI;
    return `${(48 + 5.4 * t - 32 * Math.sin(t)).toFixed(1)} ${(190 - 62 * Math.cos(t) + 14 * Math.sin(t / 5)).toFixed(1)}`;
  }).join("L");
const piece = (x: number, y: number, r: number, from: number) => {
  const at = (angle: number) =>
    `${(x + r * Math.cos(angle)).toFixed(1)} ${(y + r * Math.sin(angle)).toFixed(1)}`;
  return `M${at(from)}A${r} ${r} 0 1 1 ${at(from + 4.4)}`;
};
const chips: Draw = [
  path(ribbon(), { part: "long" }),
  text(160, 330, "long ribbon", { part: "long" }),
  path(
    piece(440, 120, 24, 0.4) +
      piece(520, 170, 22, 2) +
      piece(610, 110, 25, 3.4) +
      piece(450, 220, 23, 5) +
      piece(540, 252, 24, 1) +
      piece(622, 210, 22, 2.8),
    { part: "short", tone: "action" },
  ),
  text(530, 330, "short pieces", { part: "short" }),
];

/** Work that runs down past a tool whose face lies on top. */
const lying = (x: number, part: string, body: Draw, chip: string): Draw => [
  hatch(
    [
      [
        [x - 150, 60],
        [x - 78, 60],
        [x - 78, 166],
        [x - 100, 206],
        [x - 100, 320],
        [x - 150, 320],
      ],
    ],
    { part },
  ),
  path(`M${x - 78} 60V166L${x - 100} 206V320`, { part }),
  arrow(x - 168, 120, x - 168, 230, { part, tone: "soft" }),
  body,
  path(chip, { part, tone: "action" }),
];
const breakers: Draw = [
  lying(
    178,
    "groove",
    cut(
      [
        [
          [78, 206],
          [92, 206],
          [104, 224],
          [126, 232],
          [150, 226],
          [168, 206],
          [320, 206],
          [320, 310],
          [94, 310],
        ],
      ],
      { part: "groove" },
    ),
    "M78 206H92Q104 224 126 230Q150 226 162 206Q186 160 160 124Q132 96 104 116M100 166Q112 192 128 196Q142 190 146 172Q150 148 136 140Q124 134 112 146",
  ),
  lying(
    520,
    "plate",
    [
      cut(
        [
          [
            [420, 206],
            [664, 206],
            [664, 310],
            [436, 310],
          ],
        ],
        { part: "plate" },
      ),
      cut(
        [
          [
            [500, 206],
            [534, 160],
            [664, 160],
            [664, 206],
          ],
        ],
        { part: "plate", back: true, gap: 14 },
      ),
      path("M586 160V140H622V160M604 140V206", { part: "plate" }),
    ],
    "M420 206H496Q524 160 506 116Q480 82 446 104M442 166H472Q492 148 482 132Q470 118 456 130",
  ),
  text(200, 360, "groove", { part: "groove" }),
  text(548, 360, "plate", { part: "plate" }),
];

const lesson: Lesson = {
  id: "cutting-forces",
  course: "ME 2255",
  title: "Cutting forces, dynamometers and chip breakers",
  topics: ["Cutting forces", "Metal cutting dynamometers", "Chip breakers"],
  asked:
    "No paper in our bank asked for these three directly. Finals only used a cutting force in problems on milling and blanking. Know the force circle, a dynamometer and a chip breaker for 3 to 5 marks each.",
  recap: "write",
  stages: {
    turning: {
      label:
        "A turned bar and its tool, from above and from the end. The cutting force presses the tool down, the feed force pushes it along the bar, and the radial force pushes it away from the bar.",
      draw: turning,
    },
    circle: {
      label:
        "Merchant's circle. The force R runs from the tip of the tool down to the left and is the diameter of a circle. Three pairs of forces with a right angle between them all add up to R.",
      draw: merchant,
    },
    bar: {
      label:
        "A strain gauge dynamometer. The tool holder is a bar that is fixed at its right end and thinner in one place. A gauge on top is stretched and one below is pressed when the cutting force bends the bar.",
      draw: bar,
    },
    bridge: {
      label:
        "A Wheatstone bridge. Two stretched gauges with a larger resistance and two pressed ones with a smaller resistance stand crosswise. A meter sits between the two sides.",
      draw: bridge,
    },
    piezo: {
      label:
        "A piezo dynamometer. The tool presses on a quartz disc between two steel plates. The charge goes to an amplifier.",
      draw: piezo,
    },
    needs: {
      head: ["Must be", "Because"],
      rows: [
        ["Stiff", "the tool must not shake"],
        ["Sensitive", "small forces count too"],
        ["Separate", "no cross talk of the forces"],
        ["Fast", "the force changes quickly"],
        ["Steady", "heat must not change it"],
      ],
    },
    chips: {
      label:
        "On the left a long tangled ribbon with many turns. On the right short curled pieces.",
      draw: chips,
    },
    breakers: {
      label:
        "Two chip breakers. On the left a groove behind the edge rolls the chip up. On the right a small plate, clamped on the tool, stands in the way of the chip.",
      draw: breakers,
    },
    write: {
      points: [
        "$F_c$ largest, $P = F_cV$, then $F_f$, $F_r$",
        "$R$ is the diameter of the circle",
        "$F$, $N$, then $\\mu = F/N$",
        "Dynamometer: bar, four gauges, bridge",
        "Stiff, sensitive, no cross talk",
        "Chip breaker: groove or clamped plate",
      ],
    },
  },
  scenes: [
    {
      id: "three",
      title: "Three forces on one tool",
      lines: [
        {
          say: "Metal resists the tool with one force. In turning we split it into three parts, square to each other.",
          cue: "turning",
        },
        {
          say: "The surface runs down and presses on the tool. This is the cutting force, or tangential force, the largest of the three.",
          cue: "turning:cutting,tool",
        },
        {
          say: "The feed force works against the feed, along the bar. The radial force pushes the tool away from the bar.",
          cue: "turning:feed,radial,tool",
        },
        {
          say: "Nothing moves along the radius, so this force takes no power. But it bends a thin bar, and the size gets wrong.",
          cue: "turning:radial,bar",
        },
        {
          say: "The feed is slow. So nearly all of the power is the cutting force times the cutting speed.",
          cue: "turning:cutting",
          formula: "P = F_c\\,V",
        },
      ],
      stop: {
        question:
          "The cutting force is 1500 N, and the speed is 120 m/min. Which power does the cut take?",
        say: "The cutting force is fifteen hundred newtons, and the speed is a hundred and twenty metres per minute. Which power does the cut take?",
        choices: ["180 kW", "3 kW", "12.5 W", "750 W"],
        answer: 1,
        because:
          "Metres per second first: $120/60 = 2$ m/s. Then $1500 \\times 2 = 3000$ W.",
      },
    },
    {
      id: "circle",
      title: "Merchant's circle",
      lines: [
        {
          say: "Now the simplest cut: a straight edge, square to its way. This is orthogonal cutting. The tool pushes with one force, R.",
          cue: "circle:tool,chip,force,work",
        },
        {
          say: "We measure two parts of it: the cutting force along the way, and the thrust force into the work.",
          cue: "circle:cut,force",
        },
        {
          say: "Now split R at the face of the tool. Along the face it is friction. Square to it, the tool presses on the chip.",
          cue: "circle:face,force,tool",
          formula:
            "\\begin{aligned}F &= F_c\\sin\\alpha + F_t\\cos\\alpha\\\\ N &= F_c\\cos\\alpha - F_t\\sin\\alpha\\end{aligned}",
        },
        {
          say: "Alpha is the rake angle. Friction force over normal force gives the coefficient of friction.",
          cue: "circle:face,beta,force",
          formula: "\\mu = \\dfrac{F}{N} = \\tan\\beta",
        },
        {
          say: "Split R again at the shear plane, with the shear angle phi. This part makes the metal slide.",
          cue: "circle:shear,force,chip",
          formula: "F_s = F_c\\cos\\phi - F_t\\sin\\phi",
        },
        {
          say: "Each pair has a right angle, and R is its long side. So all corners lie on one circle around R.",
          cue: "circle:ring,cut,face,force",
          formula: "",
        },
      ],
      stop: {
        question:
          "A tool has a rake angle of zero. Which measured force is then the friction force?",
        choices: [
          "The cutting force $F_c$",
          "None, without rake there is no friction",
          "The whole force $R$",
          "The thrust force $F_t$",
        ],
        answer: 3,
        because:
          "With $\\alpha = 0$, $\\sin\\alpha = 0$ and $\\cos\\alpha = 1$. So $F = F_t$ and $N = F_c$. The face stands upright, and the chip slides straight up.",
      },
    },
    {
      id: "measure",
      title: "The dynamometer",
      lines: [
        {
          say: "A dynamometer measures these forces. It holds the tool, and turns the force into an electric signal.",
          cue: "bar:force,holder",
        },
        {
          say: "In the usual type a steel bar bends a little. Strain gauges on top are stretched, those below are pressed.",
          cue: "bar:bend,top,bottom,force",
        },
        {
          say: "Four gauges form a Wheatstone bridge. Without a force it is in balance. A force upsets it, and a small voltage appears.",
          cue: "bridge:more,less,meter",
          formula: "V_o \\propto F_c",
        },
        {
          say: "The piezo type presses on quartz, which then gives a charge. It hardly bends, so it follows fast changes.",
          cue: "piezo:quartz,force,charge,wire",
          formula: "",
        },
        {
          say: "A good one is stiff, or the tool shakes. Still it is sensitive, and each force shows only in its own channel.",
          cue: "needs",
        },
      ],
    },
    {
      id: "breaker",
      title: "Breaking the chip",
      lines: [
        {
          say: "Soft steel gives a long, hot ribbon. It cuts hands, scratches the work, and winds around the bar.",
          cue: "chips:long",
        },
        {
          say: "A chip breaker bends the chip so sharply that it snaps. The short pieces just fall down.",
          cue: "chips:short",
        },
        {
          say: "One way is a groove behind the edge. The chip runs into it and rolls up tightly.",
          cue: "breakers:groove",
        },
        {
          say: "The other way is a step, or a small plate clamped on the tool. The chip hits it, curls and breaks.",
          cue: "breakers:plate",
        },
      ],
      stop: {
        question: "How does a chip breaker shorten the chip?",
        choices: [
          "It bends the chip more than the metal can bear",
          "It cuts the chip with a second sharp edge",
          "It cools the chip until it gets brittle",
          "It stops the feed for a moment after each turn",
        ],
        answer: 0,
        because:
          "The groove or the plate makes the chip curl tightly. The strain gets too large, and a piece breaks off.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the tool with its three forces, and write the power.",
          cue: "write:1",
        },
        {
          say: "In a problem, sketch the circle first. Then find the friction force, the normal force, and their ratio.",
          cue: "write:3",
        },
        {
          say: "Draw the dynamometer as a bar with gauges and a bridge. For chip breakers, draw both types, with the chip.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const force = rand.of([900, 1200, 1500, 1800]);
    const speed = rand.of([80, 100, 120, 150]);
    const [Fc, Ft, rake] = rand.of([
      [1000, 500, 10],
      [1200, 500, 10],
      [900, 450, 5],
      [1500, 600, 12],
    ]);
    const [sin, cos] = [Math.sin(rake * rad), Math.cos(rake * rad)];
    const F = Fc * sin + Ft * cos;
    const N = Fc * cos - Ft * sin;
    const phi = rand.of([25, 28, 30]);
    const [main, thrust] = rand.of([
      [800, 300],
      [1000, 400],
      [1400, 500],
    ]);
    const shear = main * Math.cos(phi * rad) - thrust * Math.sin(phi * rad);
    return [
      number(
        `A lathe tool feels a cutting force of ${force} N at a cutting speed of ${speed} m/min. Which power does the cut take?`,
        (force * speed) / 60000,
        "kW",
        `$V = ${speed}/60 = ${(speed / 60).toFixed(2)}$ m/s. Then $P = ${force} \\times ${(speed / 60).toFixed(2)} = ${((force * speed) / 60).toFixed(0)}$ W, which is ${((force * speed) / 60000).toFixed(2)} kW.`,
      ),
      number(
        `In orthogonal cutting, $F_c$ = ${Fc} N, $F_t$ = ${Ft} N, and the rake angle is ${rake}°. How large is the coefficient of friction on the face?`,
        F / N,
        "",
        `$F = ${Fc}\\sin ${rake}° + ${Ft}\\cos ${rake}° = ${F.toFixed(0)}$ N. $N = ${Fc}\\cos ${rake}° - ${Ft}\\sin ${rake}° = ${N.toFixed(0)}$ N. So $\\mu = ${(F / N).toFixed(2)}$.`,
        3,
      ),
      number(
        `The cutting force is ${main} N, the thrust force ${thrust} N, and the shear angle ${phi}°. How large is the shear force?`,
        shear,
        "N",
        `$F_s = ${main}\\cos ${phi}° - ${thrust}\\sin ${phi}° = ${shear.toFixed(0)}$ N.`,
      ),
      sort(
        rand,
        "Which of the three forces in turning is it?",
        {
          "Cutting force": [
            "The largest of the three",
            "Times the speed it gives the power",
          ],
          "Feed force": ["Points along the axis of the bar"],
          "Radial force": [
            "Bends a long, thin bar",
            "Takes no power, since nothing moves that way",
          ],
        },
        "The surface runs past the tool in the direction of the cutting force. The feed is slow, and there is no motion along the radius.",
      ),
      order(
        rand,
        "A force acts on a strain gauge dynamometer. What happens, in order?",
        [
          "The force bends the steel bar",
          "The gauges change their resistance",
          "The bridge gets out of balance",
          "A small voltage is made larger",
          "The computer shows the force",
        ],
        "Force, strain, resistance, voltage, reading. Known weights are hung on it first, so that a voltage can be read as a force.",
      ),
      choice(
        rand,
        "The bar of a dynamometer is made thinner. It gives a larger signal. What is the price?",
        [
          "It is less stiff, so the tool can shake",
          "The gauges no longer form a bridge",
          "The cutting force itself gets larger",
          "It can measure only the radial force",
        ],
        "A thin bar bends more, which is good for the gauges and bad for the cut. The design has to find the middle.",
      ),
      choice(
        rand,
        rand.of([
          "Why do long, continuous chips have to be broken?",
          "What is bad about a long chip that doesn't break?",
        ]),
        [
          "It winds around the work, scratches it, and cuts hands",
          "It takes more power than short pieces",
          "It makes the rake angle of the tool smaller",
          "It shows that the tool has lost its edge",
        ],
        "A continuous chip is a sign of a smooth cut. Only its length is a problem, for the worker, the surface, and the machine.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "In orthogonal cutting the cutting force is 1100 N, the thrust force is 480 N, and the rake angle is 8°. The cutting speed is 90 m/min. Draw the force circle. Find the friction force, the normal force, the coefficient of friction, and the power.",
      guide: [
        [
          1,
          "Circle with $R$ as its diameter, and the pairs $F_c, F_t$ and $F, N$",
        ],
        [1, "$F = 1100\\sin 8° + 480\\cos 8° = 628$ N"],
        [1, "$N = 1100\\cos 8° - 480\\sin 8° = 1022$ N"],
        [1, "$\\mu = 628/1022 = 0.61$"],
        [1, "$P = 1100 \\times 90/60 = 1650$ W"],
      ],
      figure: {
        label: "The circle of forces around the resultant R.",
        draw: merchant,
      },
    }),
    () => ({
      ask: "Explain a strain gauge dynamometer for a lathe tool with a sketch. Which properties must it have?",
      guide: [
        [2, "Sketch: tool, elastic bar, gauges on top and below, bridge"],
        [
          1,
          "The force bends the bar, and the gauges change their resistance. The bridge gives a voltage that grows with the force",
        ],
        [
          2,
          "Stiff, sensitive, no cross talk between the forces, steady with heat and time, easy to calibrate",
        ],
      ],
      figure: {
        label: "The tool bends an elastic bar with gauges on it.",
        draw: bar,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
