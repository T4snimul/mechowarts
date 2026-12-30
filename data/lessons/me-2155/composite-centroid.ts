import { circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { axes, push, shape, span, tidy } from "./parts-statics";

/** A plate that gets thicker to the right, on one support. */
const balance = [
  shape([
    [110, 220],
    [570, 220],
    [570, 100],
  ]),
  push(416.7, 176, 270, 130, { part: "w", tone: "action" }),
  text(436, 76, "W", { part: "w", tone: "action", at: "start" }),
  dot(416.7, 180, { part: "g", tone: "action" }),
  text(436, 186, "G", { part: "g", tone: "action", at: "start" }),
  path("M416.7 222l-26 44h52z"),
  line(330, 266, 504, 266),
];

// 36 units for each centimetre, from the corner at (120, 330).
const at = (x: number, y: number): [number, number] => [
  120 + 36 * x,
  330 - 36 * y,
];
/** A rectangle and a triangle, with a round hole. */
const plate = (long: string, wide: string, tall: string) => [
  axes(120, 330, 528, 270, { tone: "soft" }),
  shape([at(0, 0), at(8, 0), at(8, 6), at(0, 6)], { part: "one" }),
  shape([at(8, 0), at(14, 0), at(8, 6)], { part: "two" }),
  circle(...at(2, 4), 54, [], { part: "hole" }),
  text(...at(4.7, 3), "1", { part: "one" }),
  dot(...at(4, 3), { part: "one" }),
  text(...at(10.7, 2), "2", { part: "two" }),
  dot(...at(10, 2), { part: "two" }),
  text(...at(2.6, 4), "3", { part: "hole" }),
  dot(...at(2, 4), { part: "hole" }),
  span(120, 366, 408, 366, long, { part: "sizes" }),
  span(408, 366, 624, 366, wide, { part: "sizes" }),
  span(84, 330, 84, 114, tall, { part: "sizes", other: true, small: true }),
];
const whole = [
  ...plate("8 cm", "6 cm", "6 cm"),
  dot(...at(6.07, 2.57), { part: "c", tone: "action" }),
  text(...at(6.07, 1.6), "C", { part: "c", tone: "action" }),
];

/** A wire bent to a triangle of 6, 8 and 10 cm. */
const wire = [
  axes(170, 330, 400, 300, { tone: "soft" }),
  path("M170 330V90L490 330z"),
  dot(170, 210, { part: "middles" }),
  dot(330, 330, { part: "middles" }),
  dot(330, 210, { part: "middles" }),
  text(150, 210, "6 cm", { part: "middles", at: "end" }),
  text(330, 364, "8 cm", { part: "middles" }),
  text(352, 192, "10 cm", { part: "middles", at: "start" }),
  dot(290, 250, { part: "c", tone: "action" }),
  text(264, 256, "C", { part: "c", tone: "action", at: "end" }),
];

/** A round bar with a pointed end. */
const pencil = [
  path(
    "M130 110H400V310H130A28 100 0 0 1 130 110zM130 110A28 100 0 0 1 130 310",
    {
      part: "one",
    },
  ),
  path("M400 110L590 210L400 310", { part: "two" }),
  line(60, 210, 640, 210, { dashed: true, tone: "soft" }),
  dot(265, 210, { part: "one" }),
  dot(447.5, 210, { part: "two" }),
  text(265, 176, "1", { part: "one" }),
  text(447, 176, "2", { part: "two" }),
  span(130, 350, 400, 350, "12 cm", { part: "sizes" }),
  span(400, 350, 590, 350, "8 cm", { part: "sizes" }),
];

const lesson: Lesson = {
  id: "composite-centroid",
  course: "ME 2155",
  title: "Centroids of lines, areas and bodies made of parts",
  topics: ["Centroids of lines", "Areas and volumes"],
  asked:
    "In most finals since 2015, for 5 or 6 marks, and in the class tests of 2021, 2022 and 2023: the first moments and the centroid of a plate made of simple parts, often with a hole. The final of 2024 also asked how centroid and centre of gravity differ, for 3 marks.",
  recap: "write",
  stages: {
    balance: {
      label:
        "A plate that is thicker on the right stands level on one support. The support is under the point G, where the whole weight W acts.",
      draw: balance,
    },
    differ: {
      head: ["", "Centre of gravity", "Centroid"],
      rows: [
        ["What", "Where the weight acts", "The middle of a shape"],
        ["Needs", "Shape and material", "Only the shape"],
        ["Used for", "Will a crane tip over?", "How a beam bends"],
      ],
    },
    shapes: {
      head: ["Shape", "Area", "Centroid"],
      rows: [
        ["Rectangle", "$bh$", "$\\tfrac{b}{2},\\ \\tfrac{h}{2}$"],
        [
          "Right triangle",
          "$\\tfrac12 bh$",
          "$\\tfrac{b}{3},\\ \\tfrac{h}{3}$",
        ],
        ["Half circle", "$\\tfrac12\\pi r^2$", "$\\tfrac{4r}{3\\pi}$ up"],
        [
          "Quarter circle",
          "$\\tfrac14\\pi r^2$",
          "$\\tfrac{4r}{3\\pi},\\ \\tfrac{4r}{3\\pi}$",
        ],
        [
          "Under $y = kx^2$",
          "$\\tfrac13 ah$",
          "$\\tfrac{3a}{4},\\ \\tfrac{3h}{10}$",
        ],
        [
          "Half ellipse, $b$ high",
          "$\\tfrac12\\pi ab$",
          "$\\tfrac{4b}{3\\pi}$ up",
        ],
      ],
    },
    plate: {
      label:
        "A plate with x and y axes at its lower left corner. Part 1 is a rectangle, 8 by 6 centimetres. Part 2 is a triangle to its right, with a base of 6 centimetres. Part 3 is a round hole.",
      draw: whole,
    },
    sum: {
      head: ["Part", "$A$", "$xA$", "$yA$"],
      rows: [
        ["1", "48", "192", "144"],
        ["2", "18", "180", "36"],
        ["3, hole", "−7.1", "−14.1", "−28.3"],
        ["Sum", "58.9", "357.9", "151.7"],
      ],
    },
    wire: {
      label:
        "A wire bent to a triangle with sides of 6, 8 and 10 centimetres. The middle of each side is marked, and the centroid C of the whole wire.",
      draw: wire,
    },
    bodies: {
      head: ["Body", "Volume", "From the flat base"],
      rows: [
        ["Cylinder", "$\\pi r^2h$", "$\\tfrac{h}{2}$"],
        ["Cone", "$\\tfrac13\\pi r^2h$", "$\\tfrac{h}{4}$"],
        ["Half sphere", "$\\tfrac23\\pi r^3$", "$\\tfrac{3r}{8}$"],
      ],
    },
    pencil: {
      label:
        "A round bar of 12 centimetres with a cone of 8 centimetres at its right end. The centroids of both parts lie on the axis.",
      draw: pencil,
    },
    write: {
      steps: [
        "Draw the axes, and number the simple parts",
        "Table: $A$, $x$, $y$, $xA$, $yA$. Holes are negative",
        "First moments: $Q_y = \\sum xA$, $Q_x = \\sum yA$",
        "$\\bar x = \\dfrac{\\sum xA}{\\sum A}$, $\\bar y = \\dfrac{\\sum yA}{\\sum A}$",
        "Wire: lengths. Body: volumes. Then mark C",
      ],
    },
  },
  scenes: [
    {
      id: "balance",
      title: "The balance point",
      lines: [
        {
          say: "Try to balance a plate on one support. There is only one point where it stays level. The whole weight acts there.",
          cue: "balance",
        },
        {
          say: "This is the centre of gravity. The heavy side needs a short arm, and the light side a long one.",
          cue: "balance:g,w",
          formula: "\\bar x\\,W = \\sum x\\,\\Delta W",
        },
        {
          say: "The centroid is the same idea for a shape alone. It asks only how the area is spread, and not what the plate is made of.",
          cue: "differ:2",
          formula: "\\bar x\\,A = \\sum x\\,\\Delta A",
        },
        {
          say: "If the body has the same material and thickness everywhere, both are the same point.",
          cue: "differ:3",
        },
      ],
      stop: {
        question:
          "A plate is half steel and half wood, and both halves have the same size. Where is its centre of gravity?",
        choices: [
          "At the centroid, in the middle",
          "In the steel half",
          "In the wooden half",
          "It has none, because it is not uniform",
        ],
        answer: 1,
        because:
          "The centroid is in the middle, because the shape is symmetric. But steel is heavier, so the weight acts further inside the steel.",
      },
    },
    {
      id: "shapes",
      title: "Shapes you know",
      lines: [
        {
          say: "Learn the centroids of a few simple shapes. A triangle has it at one third of its height, from the base.",
          cue: "shapes:2",
        },
        {
          say: "For half a circle, it is four r over three pi above the flat side. A quarter circle has this distance from both sides.",
          cue: "shapes:4",
        },
        {
          say: "The area under a parabola is one third of its box. And if a shape has a line of symmetry, its centroid is on that line.",
          cue: "shapes",
        },
      ],
    },
    {
      id: "parts",
      title: "Put them together",
      lines: [
        {
          say: "Here is a typical question. Cut the plate into parts that you know: a rectangle, a triangle and a hole.",
          cue: "plate:one,two,hole",
        },
        {
          say: "Find the area of each part, and its own centroid, from the same two axes. The triangle starts eight centimetres from the corner. So its x is ten.",
          cue: "plate:two,sizes",
          formula: "x_2 = 8 + \\tfrac{6}{3} = 10\\ \\text{cm}",
        },
        {
          say: "The hole is material that is missing. So its area is negative, in every column.",
          cue: "sum:3",
          formula: "A_3 = -\\pi(1.5)^2 = -7.1\\ \\text{cm}^2",
        },
        {
          say: "Area times distance is called the first moment. The sums are the first moments about the y axis and about the x axis.",
          cue: "sum:4",
          formula: "Q_y = \\sum xA, \\quad Q_x = \\sum yA",
        },
        {
          say: "Divide both by the whole area. That is the centroid. Look at the drawing to see if it makes sense.",
          cue: "plate:c,one,two,hole",
          formula:
            "\\bar x = 6.07\\ \\text{cm}, \\quad \\bar y = 2.57\\ \\text{cm}",
        },
      ],
      stop: {
        question:
          "You drill a hole into the left side of a plate. Where does the centroid go?",
        choices: [
          "To the left, towards the hole",
          "It stays, because a hole has no weight",
          "Straight up",
          "To the right, away from the hole",
        ],
        answer: 3,
        because:
          "There is less material on the left now, so the balance point moves to the right.",
      },
    },
    {
      id: "others",
      title: "Lines and bodies",
      lines: [
        {
          say: "A bent wire works the same way. Take the length of each piece instead of an area, and the middle of each piece.",
          cue: "wire:middles",
          formula: "\\bar x = \\dfrac{\\sum xL}{\\sum L}",
        },
        {
          say: "So this one has its centroid three centimetres from the left. A full plate of this shape has it at two point seven.",
          text: "So this one has its centroid 3 cm from the left. A full plate of this shape has it at 2.7 cm.",
          cue: "wire:c",
          formula: "\\bar x = \\dfrac{0 + 4(8) + 4(10)}{24} = 3\\ \\text{cm}",
        },
        {
          say: "For a solid body, take volumes. You need the cylinder, the cone and the half sphere.",
          cue: "bodies",
          formula: "\\bar x = \\dfrac{\\sum xV}{\\sum V}",
        },
        {
          say: "Look out for the direction of the cone. Its centroid is a quarter of its height from the base, and not from the tip.",
          cue: "pencil:two,one",
          formula: "x_2 = 12 + \\tfrac{8}{4} = 14\\ \\text{cm}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the axes first, and give every simple part a number.",
          cue: "write:1",
        },
        {
          say: "Then the table. It is the main part of the answer. Holes are negative.",
          cue: "write:2",
        },
        {
          say: "The two sums are the first moments. The question often asks for them first.",
          cue: "write:3",
        },
        {
          say: "Divide them by the whole area.",
          cue: "write:4",
        },
        {
          say: "For a wire use lengths, and for a body volumes. At the end, mark the centroid in your drawing.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const long = rand.of([20, 24, 30]);
    const hole = rand.of([2, 3]);
    const from = rand.of([4, 5]);
    const area = long * 10;
    const cut = Math.PI * hole * hole;
    const x = (area * (long / 2) - cut * from) / (area - cut);
    const top = rand.of([10, 12, 16]);
    const web = rand.of([8, 10]);
    const tee =
      (top * 2 * (web + 1) + 2 * web * (web / 2)) / (top * 2 + 2 * web);
    const base = rand.of([9, 12, 15]);
    const wall = rand.of([10, 20]);
    const up = rand.of([20, 30]);
    const side = rand.of([40, 60]);
    const bar = rand.of([10, 12, 20]);
    const cone = rand.of([6, 12]);
    const body =
      (bar * (bar / 2) + (cone / 3) * (bar + cone / 4)) / (bar + cone / 3);
    return [
      number(
        `A plate is ${long} cm long and 10 cm high. It has a round hole with a radius of ${hole} cm, whose centre is ${from} cm from the left edge. How far is the centroid from the left edge?`,
        x,
        "cm",
        `$\\bar x = \\dfrac{${area} \\times ${long / 2} - ${tidy(cut)} \\times ${from}}{${area} - ${tidy(cut)}} = ${tidy(x, 2)}$ cm. That is a little to the right of the middle.`,
        0.5,
      ),
      number(
        `A T-section has a top bar, ${top} cm wide and 2 cm thick, on a web that is 2 cm wide and ${web} cm high. How far is the centroid from the lower end of the web?`,
        tee,
        "cm",
        `$\\bar y = \\dfrac{${top * 2} \\times ${web + 1} + ${2 * web} \\times ${web / 2}}{${top * 2} + ${2 * web}} = ${tidy(tee, 2)}$ cm.`,
        1,
      ),
      number(
        `A right triangle starts ${wall} cm from the y axis. Its upright side is there, and its base of ${base} cm runs away from the axis. How far is its centroid from the y axis?`,
        wall + base / 3,
        "cm",
        `The centroid is one third of the base from the upright side: $${wall} + ${base}/3 = ${wall + base / 3}$ cm.`,
        1,
      ),
      sort(
        rand,
        "Centre of gravity or centroid?",
        {
          "Centre of gravity": [
            "It moves when you load a lorry",
            "It depends on the material",
          ],
          Centroid: [
            "It is found from an area alone",
            "The section of a beam has one",
          ],
        },
        "The weight of a real body acts at its centre of gravity. The centroid belongs to the shape. They are the same point for a uniform body.",
      ),
      number(
        `A wire is bent to an L. One leg goes up ${up} cm along the y axis, the other one goes ${side} cm along the x axis. How far is the centroid of the wire from the y axis?`,
        (side * (side / 2)) / (up + side),
        "cm",
        `$\\bar x = \\dfrac{${up} \\times 0 + ${side} \\times ${side / 2}}{${up + side}} = ${tidy((side * (side / 2)) / (up + side), 2)}$ cm.`,
      ),
      number(
        `A round bar, ${bar} cm long, has a cone of the same radius and a length of ${cone} cm at its right end. How far is the centroid from the left end?`,
        body,
        "cm",
        `Leave out $\\pi r^2$. $\\bar x = \\dfrac{${bar} \\times ${bar / 2} + ${cone / 3} \\times ${bar + cone / 4}}{${bar} + ${cone / 3}} = ${tidy(body, 2)}$ cm.`,
        1,
      ),
      choice(
        rand,
        "How do you put a hole into the table of a centroid question?",
        [
          "With a negative area and its own x and y",
          "With a negative area and negative x and y",
          "With a positive area and negative x and y",
          "Not at all, because nothing is there",
        ],
        "Only the area is negative. With two minus signs, the hole would count like material.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([8, 10, 12]);
      const b = rand.of([6, 9]);
      const h = 6;
      const r = 1.5;
      const one = a * h;
      const two = (b * h) / 2;
      const three = Math.PI * r * r;
      const total = one + two - three;
      const qy = (one * a) / 2 + two * (a + b / 3) - three * 2;
      const qx = (one * h) / 2 + (two * h) / 3 - three * 4;
      return {
        ask: `For the plate shown, a = ${a} cm, b = ${b} cm and h = ${h} cm. The hole has a radius of ${r} cm and its centre at x = 2 cm, y = 4 cm. Find (i) the first moments about the x and y axes, (ii) the centroid.`,
        guide: [
          [
            1,
            `Areas: rectangle ${one} cm², triangle ${two} cm², hole −${tidy(three, 2)} cm². Sum: ${tidy(total, 2)} cm²`,
          ],
          [1, `Centroids: (${a / 2}, 3), (${a + b / 3}, 2) and (2, 4) cm`],
          [
            1.5,
            `$Q_y = \\sum xA = ${tidy((one * a) / 2)} + ${tidy(two * (a + b / 3))} - ${tidy(three * 2)} = ${tidy(qy)}$ cm³`,
          ],
          [
            1.5,
            `$Q_x = \\sum yA = ${tidy((one * h) / 2)} + ${tidy((two * h) / 3)} - ${tidy(three * 4)} = ${tidy(qx)}$ cm³`,
          ],
          [
            1,
            `$\\bar x = Q_y/A = ${tidy(qy / total, 2)}$ cm and $\\bar y = Q_x/A = ${tidy(qx / total, 2)}$ cm`,
          ],
        ],
        figure: {
          label:
            "A rectangle a wide and h high, a triangle with the base b to its right, and a round hole in the rectangle.",
          draw: plate("a", "b", "h"),
        },
      };
    },
    () => ({
      ask: "What is the centre of gravity of a body? How does it differ from the centroid? Give a practical use of each.",
      guide: [
        [
          1,
          "The point where the resultant of the weights of all parts of the body acts, in every position of the body",
        ],
        [
          1,
          "The centroid is the geometric centre of a line, an area or a volume. It depends on the shape alone, while the centre of gravity also depends on how the mass is spread. They agree in a uniform body",
        ],
        [
          1,
          "Centre of gravity: a vehicle or a crane must not tip over. Centroid: the neutral axis of a beam section goes through it",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "290cdb7f-5682-43a3-910b-9df3587fe4a8",
      "6cf28a8d-dd26-4f5e-86e2-f7995b733eb0",
      "70465062-2d87-435a-8c33-19b4468b0dff",
      "4a6c49dd-6293-4ae3-8793-a69edb481fae",
    ],
    final: [
      "290cdb7f-5682-43a3-910b-9df3587fe4a8",
      "77e8a439-bea5-4b2b-aa81-358df7bd39b7",
      "70e461d4-7942-4b33-a852-588d7aba3dcc",
      "314e003b-9741-4137-a257-ed04b8afb54d",
      "a7011cfc-0b0c-4b6d-b3f1-7e54a8c31bf6",
      "b49f4d3c-899d-4c8b-8560-47c531687c41",
    ],
  },
};
export default lesson;
