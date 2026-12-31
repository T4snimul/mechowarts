import {
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, phasor, tidy, tip, turned, winding } from "./parts-eee1287-c";

const [mx, my] = [250, 205];
/** One side of a coil in the frame of the generator. */
const side = (degrees: number, name: string, part: string): Draw => {
  const [x, y] = tip(mx, my, 152, degrees);
  const [tx, ty] = tip(mx, my, 104, degrees);
  return [
    circle(x, y, 13, [], { part }),
    name.endsWith("'")
      ? path(`M${x - 6} ${y - 6}l12 12m0 -12l-12 12`, { part })
      : dot(x, y, { part }),
    text(tx, ty, name, { part }),
  ];
};
/** The generator, with the north pole of its magnet at coil side a. */
const machine: Draw = [
  circle(mx, my, 190),
  circle(mx, my, 132, [], { tone: "soft" }),
  side(90, "a", "a"),
  side(-90, "a'", "a"),
  side(-30, "b", "b"),
  side(150, "b'", "b"),
  side(210, "c", "c"),
  side(30, "c'", "c"),
  path(`M${mx - 26} ${my - 74}h52v148h-52zM${mx - 26} ${my}h52`, {
    part: "magnet",
    tone: "action",
  }),
  text(mx, my - 38, "N", { part: "magnet", tone: "action" }),
  text(mx, my + 38, "S", { part: "magnet", tone: "action" }),
  arc(mx, my, 215, 25, -22, { part: "turn", tone: "action" }),
  path("M455 270l-6 17l-13 -13", { part: "turn", tone: "action" }),
  text(500, 150, "a, a' = coil a", { at: "start", small: true, part: "a" }),
  text(500, 205, "b, b' = coil b", { at: "start", small: true, part: "b" }),
  text(500, 260, "c, c' = coil c", { at: "start", small: true, part: "c" }),
];

const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
const frame: Graph = { at: [50, 60, 580, 270], x: [0, 360], y: [-1.1, 1.1] };
const at = placeIn(frame);
const waves: Draw = [
  graph({
    ...frame,
    curves: [
      { f: (x) => cos(x), part: "a", tone: "action" },
      { f: (x) => cos(x - 120), part: "b" },
      { f: (x) => cos(x - 240), part: "c", tone: "soft" },
    ],
  }),
  (["a", "b", "c"] as const).map((part, i) => {
    const [x, y] = at(i * 120, 1);
    return [
      i ? line(x, y, x, 350, { part, dashed: true, tone: "soft" }) : [],
      text(i ? x : x + 34, 44, `v_${part}`, {
        part,
        tone: i ? "ink" : "action",
      }),
      i ? text(x, 374, `${i * 120}°`, { small: true, part }) : [],
    ];
  }),
  text(630, 374, "360°", { small: true }),
];

/** Three phasors, turning to the left as phasors do. */
const three = (x: number, size: number, angles: number[], part: string) => [
  ["a", "b", "c"].map((name, i) =>
    phasor(x, 205, size, angles[i], `V_{${name}n}`, {
      part: `${part} ${name}`,
      tone: i ? "ink" : "action",
    }),
  ),
  dot(x, 205, { part }),
];
const spin = (x: number, part: string): Draw => [
  arc(x, 205, 52, 15, 100, { part, tone: "soft" }),
  path(`M${x + 8} 146l-17 8l13 13`, { part, tone: "soft" }),
];

const lesson: Lesson = {
  id: "three-phase-emf",
  course: "EEE 1287",
  title: "Three phases: EMF, sequence, star and delta",
  topics: ["Three phase EMF generation", "Delta and wye connections"],
  asked:
    "In eight of the nine finals, mostly for 2 to 4 marks: why three phases are better, what phase sequence is, or the proof that a single phase needs 33% more copper. Three class tests asked for it too.",
  recap: "write",
  stages: {
    machine: {
      label:
        "A generator from the end. A magnet turns clockwise inside a steel ring. Three coils sit in the ring, a third of a turn apart: a at the top, b at the lower right and c at the lower left, each with its other side opposite.",
      draw: machine,
    },
    waves: {
      label:
        "Three equal cosine waves. Wave a has its peak at 0 degrees, b at 120 degrees and c at 240 degrees.",
      draw: waves,
    },
    sequence: {
      label:
        "Two phasor diagrams. Left, abc: Van at 0, Vbn at minus 120 and Vcn at plus 120 degrees. Right, acb: Vbn and Vcn have changed places.",
      draw: [
        three(150, 110, [0, -120, 120], "abc"),
        spin(150, "abc"),
        text(165, 390, "abc: positive", { part: "abc" }),
        three(485, 110, [0, 120, -120], "acb"),
        spin(485, "acb"),
        text(505, 390, "acb: negative", { part: "acb" }),
      ],
    },
    example: {
      label:
        "Three phasors of equal length: Van at 40 degrees, Vbn at 160 degrees and Vcn at minus 80 degrees.",
      draw: [
        line(130, 205, 560, 205, { tone: "soft", dashed: true }),
        three(330, 130, [40, 160, -80], "all"),
        text(500, 160, "40°", { small: true, part: "a" }),
        text(140, 230, "160°", { small: true, part: "b" }),
        text(415, 300, "−80°", { small: true, part: "c" }),
      ],
    },
    shapes: {
      label:
        "Left, a star: three windings meet in the neutral point n. Right, a delta: three windings form a closed triangle, with a terminal at each corner.",
      draw: [
        winding([160, 205], [160, 70], { part: "star" }),
        winding([160, 205], [265, 285], { part: "star" }),
        winding([160, 205], [55, 285], { part: "star" }),
        dot(160, 205, { part: "star neutral", tone: "action" }),
        text(196, 192, "n", { part: "star neutral", tone: "action" }),
        text(160, 42, "a", { part: "star" }),
        text(284, 304, "b", { part: "star" }),
        text(36, 304, "c", { part: "star" }),
        text(160, 370, "star, Y", { part: "star" }),
        winding([500, 70], [610, 285], { part: "delta" }, true),
        winding([610, 285], [390, 285], { part: "delta" }, true),
        winding([390, 285], [500, 70], { part: "delta" }, true),
        dot(500, 70, { part: "delta" }),
        dot(610, 285, { part: "delta" }),
        dot(390, 285, { part: "delta" }),
        text(500, 42, "a", { part: "delta" }),
        text(632, 296, "b", { part: "delta" }),
        text(368, 296, "c", { part: "delta" }),
        text(500, 370, "delta, Δ", { part: "delta" }),
        arc(500, 215, 34, 240, -60, {
          part: "ring",
          tone: "action",
          only: true,
        }),
        path("M508 243l9 1l-2 -13", {
          part: "ring",
          tone: "action",
          only: true,
        }),
      ],
    },
    copper: {
      label:
        "The wires cut through. Single phase: two thick wires of area 2. Three phase: three thin wires of area 1. Together that is 4 against 3.",
      draw: [
        circle(110, 160, 60, "2", { part: "single" }),
        circle(260, 160, 60, "2", { part: "single" }),
        text(185, 280, "single phase", { part: "single" }),
        text(185, 330, "2 + 2 = 4", { part: "single" }),
        circle(420, 160, 42.4, "1", { part: "three", tone: "action" }),
        circle(520, 160, 42.4, "1", { part: "three", tone: "action" }),
        circle(620, 160, 42.4, "1", { part: "three", tone: "action" }),
        text(520, 280, "three phase", { part: "three" }),
        text(520, 330, "1 + 1 + 1 = 3", { part: "three" }),
      ],
    },
    why: {
      head: ["", "Single phase", "Three phase"],
      rows: [
        ["Total power", "pulses", "constant"],
        ["Motors", "need help to start", "start by themselves"],
        ["Copper", "4 parts", "3 parts"],
        ["Voltages", "one", "two, with a neutral"],
        ["Same size machine", "less power", "more power"],
      ],
    },
    write: {
      steps: [
        "$v_a = V_m\\cos\\omega t$, and $v_b$, $v_c$ at $-120^\\circ$ and $+120^\\circ$. The sum is zero",
        "Phase sequence: the order of the peaks. $abc$: b lags a by $120^\\circ$",
        "Star: three ends in one point n. Delta: a closed ring",
        "Why three phases: constant power, less copper, simple motors",
        "Copper: same $P$, $V_L$, length and loss, so $R' = 2R$ and the ratio is $\\dfrac{4}{3}$",
      ],
    },
  },
  scenes: [
    {
      id: "machine",
      title: "Three coils, one magnet",
      lines: [
        {
          say: "Turn a magnet past a coil, and the coil gets a voltage. That is one phase.",
          cue: "machine:magnet,a",
        },
        {
          say: "The ring has a lot of free room. So we add two more coils, each a third of a turn further.",
          cue: "machine:b,c",
        },
        {
          say: "The magnet passes a first, then b, then c. Each coil gives the same voltage, but later.",
          cue: "machine:magnet,turn,a,b,c",
        },
        {
          say: "A third of a turn is one hundred and twenty degrees. So the three waves are that far apart.",
          cue: "waves:a,b,c",
          formula: "v_b = V_m\\cos(\\omega t-120^\\circ)",
        },
        {
          say: "Add them at any moment, and you always get zero.",
          cue: "waves:a,b,c",
          formula: "v_a + v_b + v_c = 0",
        },
      ],
      stop: {
        question:
          "In a balanced system, $v_a = 90$ V and $v_b = -20$ V at some moment. What is $v_c$?",
        say: "In a balanced system, v a is ninety volts and v b is minus twenty volts at some moment. What is v c?",
        choices: ["−70 V", "70 V", "−110 V", "0 V"],
        answer: 0,
        because: "The three add up to zero: $v_c = -(90 - 20) = -70$ V.",
      },
    },
    {
      id: "sequence",
      title: "Phase sequence",
      lines: [
        {
          say: "The order in which the voltages reach their peak is the phase sequence. Phasors turn to the left, so watch who comes past first.",
          cue: "sequence:abc",
          formula: "",
        },
        {
          say: "Here a comes first, then b, then c. This is the positive sequence, or a b c.",
          cue: "sequence:abc",
        },
        {
          say: "Swap two of the wires, and the order becomes a c b. This is the negative sequence.",
          cue: "sequence:acb",
        },
        {
          say: "It matters. A motor turns the other way when the sequence changes, and two generators may only be joined when theirs is the same.",
          cue: "sequence:abc,acb",
        },
        {
          say: "To find it, write all three with a plus sign and as cosines. Here the angles are forty, one hundred and sixty, and minus eighty degrees.",
          cue: "example:a,b,c",
          formula: "\\cos(\\omega t-200^\\circ)=\\cos(\\omega t+160^\\circ)",
        },
        {
          say: "Who is one hundred and twenty behind a? Forty minus one hundred and twenty is minus eighty. That is c, so the sequence is a c b.",
          cue: "example:a,c",
          formula: "40^\\circ-120^\\circ=-80^\\circ \\;\\Rightarrow\\; acb",
        },
      ],
      stop: {
        question:
          "$V_{an} = 230\\angle10^\\circ$ V, with positive sequence. What is $V_{cn}$?",
        say: "V a n is two hundred and thirty volts at ten degrees, with positive sequence. What is V c n?",
        choices: [
          "$230\\angle{-110^\\circ}$ V",
          "$230\\angle130^\\circ$ V",
          "$230\\angle120^\\circ$ V",
          "$230\\angle{-10^\\circ}$ V",
        ],
        answer: 1,
        because:
          "In $abc$, b lags a by $120^\\circ$ and c leads a by $120^\\circ$: $10^\\circ + 120^\\circ = 130^\\circ$.",
      },
    },
    {
      id: "shapes",
      title: "Star or delta",
      lines: [
        {
          say: "Three coils have six ends. Join one end of each in a point, and you have a star, also called a wye. The point is the neutral.",
          cue: "shapes:star,neutral",
          formula: "",
        },
        {
          say: "Or join them in a ring, the end of one to the start of the next. That is a delta. It has no neutral.",
          cue: "shapes:delta",
        },
        {
          say: "Does a current run round this ring? No, because the three voltages add up to zero. But if they are not quite equal, it does, and it heats the coils.",
          cue: "shapes:delta,ring",
        },
        {
          say: "So sources are mostly stars. Loads are often deltas, because each load then gets the full line voltage, and changing one leaves the others alone.",
          cue: "shapes:star,delta",
        },
      ],
    },
    {
      id: "why",
      title: "Why three phases",
      lines: [
        {
          say: "These are the reasons that exams ask for.",
          cue: "why",
        },
        {
          say: "The copper has a proof. Send the same power over the same distance, with the same line voltage and the same loss.",
          cue: "copper:single,three",
          formula: "I_1=\\dfrac{P}{V_L},\\quad I_3=\\dfrac{P}{\\sqrt3\\,V_L}",
        },
        {
          say: "Two wires lose heat in one case, and three in the other. Both losses are equal.",
          cue: "copper:single,three",
          formula: "2I_1^2R = 3I_3^2R' \\;\\Rightarrow\\; R' = 2R",
        },
        {
          say: "So each of the three wires may have twice the resistance. That means half the area.",
          cue: "copper:three",
          formula: "A_3 = \\dfrac{A_1}{2}",
        },
        {
          say: "Two thick wires against three thin ones: four to three. A single phase needs thirty three percent more copper.",
          cue: "copper:single,three",
          formula: "\\dfrac{2A_1}{3A_3}=\\dfrac{4}{3}=1.33",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Three equal voltages, a third of a period apart.",
          cue: "write:1",
        },
        {
          say: "The sequence is the order of their peaks. Draw the phasors for it.",
          cue: "write:2",
        },
        {
          say: "Draw the star with its neutral, and the delta as a ring.",
          cue: "write:3",
        },
        { say: "Then the reasons.", cue: "write:4" },
        {
          say: "And for the copper, first write what is kept the same.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const start = rand.of([15, 25, 35, 50, 70, -20, -35]);
    const size = rand.of([110, 220, 240, 310]);
    const v1 = rand.of([60, 80, 110, 140]);
    const v2 = rand.of([20, 30, 45]);
    const mass = rand.of([400, 600, 800, 1000, 1200]);
    const first = rand.of([10, 30, 45, -15]);
    const positive = rand.of([true, false]);
    const [b, c] = positive
      ? [first - 120, first + 120]
      : [first + 120, first - 120];
    const deg = (angle: number) => {
      const short = turned(angle);
      return `${short < 0 ? "-" : "+"} ${Math.abs(short)}^\\circ`;
    };
    return [
      number(
        `A balanced source with positive sequence has $V_{an} = ${size}\\angle${start}^\\circ$ V. What is the angle of $V_{bn}$, in degrees between −180 and 180?`,
        turned(start - 120),
        "°",
        `With $abc$, b lags a by $120^\\circ$: $${start}^\\circ - 120^\\circ = ${turned(start - 120)}^\\circ$.`,
      ),
      number(
        `A balanced system has $v_a = ${v1}$ V and $v_c = -${v2}$ V at one moment. What is $v_b$ at this moment, in V?`,
        v2 - v1,
        "V",
        `The sum is always zero, so $v_b = -(v_a + v_c) = -(${v1} - ${v2}) = ${v2 - v1}$ V.`,
      ),
      choice(
        rand,
        `$v_{an} = 300\\cos(\\omega t ${deg(first)})$, $v_{bn} = 300\\cos(\\omega t ${deg(b)})$ and $v_{cn} = 300\\cos(\\omega t ${deg(c)})$ V. What is the phase sequence?`,
        positive
          ? [
              "$abc$, because b lags a by $120^\\circ$",
              "$acb$, because c lags a by $120^\\circ$",
              "$abc$, because c lags b by $240^\\circ$",
              "None, because the angles don't start at zero",
            ]
          : [
              "$acb$, because c lags a by $120^\\circ$",
              "$abc$, because b lags a by $120^\\circ$",
              "$abc$, because b leads a by $120^\\circ$",
              "None, because the angles don't start at zero",
            ],
        `The one that lags a by $120^\\circ$ comes next: $${first}^\\circ - 120^\\circ = ${turned(first - 120)}^\\circ$, and this is $v_{${positive ? "b" : "c"}n}$.`,
      ),
      number(
        `A single phase line needs ${mass} kg of copper. How much does a three phase line need for the same power, line voltage, distance and loss, in kg?`,
        (mass * 3) / 4,
        "kg",
        `Three wires of half the area against two: $\\dfrac{3 \\times 1}{2 \\times 2} = \\dfrac{3}{4}$. So $${mass} \\times 0.75 = ${tidy((mass * 3) / 4)}$ kg.`,
      ),
      choice(
        rand,
        "A three phase motor turns the wrong way. What do you do?",
        [
          "Swap any two of its three lines",
          "Move each of its three lines one place further",
          "Swap the neutral and one line",
          "Change it from star to delta",
        ],
        "Swapping two lines changes $abc$ to $acb$. Moving all three gives $bca$, and that is still the same order.",
      ),
      sort(
        rand,
        "Star or delta?",
        {
          Star: [
            "Has a neutral point",
            "One end of every coil is joined in one point",
            "Can serve two different voltages",
          ],
          Delta: [
            "The coils form a closed ring",
            "Unequal voltages drive a current round the coils",
          ],
        },
        "In a star, the neutral is an extra terminal. In a delta there are only the three corners.",
      ),
      order(
        rand,
        "Put the proof about the copper in order.",
        [
          "Write both line currents for the same $P$ and $V_L$",
          "Set the losses of two and of three wires equal",
          "Get $R' = 2R$ for each of the three wires",
          "Turn it into half the area",
          "Compare the copper of two and of three wires",
        ],
        "Currents give losses, losses give resistances, resistances give areas, and areas give the copper.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Prove that a single phase system needs 33% more copper than a three phase system. Both bring the same power over the same distance, with the same line voltage and the same loss. Take the power factor as one.",
      guide: [
        [
          1,
          "The currents: $I_1 = \\dfrac{P}{V_L}$ and $I_3 = \\dfrac{P}{\\sqrt3\\,V_L}$",
        ],
        [
          1,
          "Equal losses: $2I_1^2R = 3I_3^2R'$, so $\\dfrac{2P^2R}{V_L^2} = \\dfrac{P^2R'}{V_L^2}$ and $R' = 2R$",
        ],
        [
          1,
          "$R = \\dfrac{\\rho l}{A}$, so each of the three wires has half the area: $A_3 = \\dfrac{A_1}{2}$",
        ],
        [
          1,
          "Copper: $\\dfrac{2A_1l}{3A_3l} = \\dfrac{4}{3} = 1.33$, so 33% more for a single phase",
        ],
      ],
      figure: {
        label:
          "Two thick wires of area 2 for a single phase, and three thin wires of area 1 for three phases.",
        draw: [
          circle(110, 180, 60, "A_1"),
          circle(260, 180, 60, "A_1"),
          circle(420, 180, 42.4, "A_3", { tone: "action" }),
          circle(520, 180, 42.4, "A_3", { tone: "action" }),
          circle(620, 180, 42.4, "A_3", { tone: "action" }),
          text(185, 300, "single phase"),
          text(520, 300, "three phase"),
        ],
      },
    }),
    (rand) => {
      const a = rand.of([15, 25, 35]);
      const b = a - 240;
      return {
        ask: `What is phase sequence, and why does it matter? Find the phase sequence of $v_{an} = 160\\cos(\\omega t + ${a}^\\circ)$ V, $v_{bn} = 160\\cos(\\omega t - ${-b}^\\circ)$ V and $v_{cn} = 160\\cos(\\omega t - ${120 - a}^\\circ)$ V.`,
        guide: [
          [
            1,
            "The order in which the phase voltages reach their peak: $abc$ is positive, $acb$ is negative",
          ],
          [
            1,
            "It sets the direction in which a motor turns, the angles of line voltages, and whether sources may be joined",
          ],
          [
            1,
            `The angle of $v_{bn}$: $${b}^\\circ + 360^\\circ = ${b + 360}^\\circ$, so b leads a by $120^\\circ$`,
          ],
          [
            1,
            `$v_{cn}$ is at $${a - 120}^\\circ$, so c lags a by $120^\\circ$. The sequence is $acb$, negative`,
          ],
        ],
        figure: {
          label:
            "The three phasors. Turning to the left, first a comes past, then c, then b.",
          draw: three(320, 130, [a, a + 120, a - 120], "all"),
        },
      };
    },
  ],
  past: {
    test: [
      "61413877-e4d4-4a57-b16f-4f6b65d9c7c0",
      "04fb6bdb-4b49-4fbb-b02c-f8cfb3930ede",
      "8d82e10f-a880-407d-b6ce-a11a9595d506",
    ],
    final: [
      "32c2c859-8fbe-4f47-bd65-462dbe424aec",
      "8d82e10f-a880-407d-b6ce-a11a9595d506",
      "04fb6bdb-4b49-4fbb-b02c-f8cfb3930ede",
      "21c2efea-0bc6-4032-a9c8-7b6e94ba2a72",
      "5b8a7a51-8736-4b72-95be-260ff5ed6aa3",
      "279922fe-43d2-46ae-af3b-9d6154ab1ec9",
    ],
  },
};
export default lesson;
