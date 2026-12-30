import {
  arrow,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  axes,
  betweenCurves,
  frame,
  frameSizes,
  shape,
  span,
  tidy,
  underCubic,
} from "./parts-statics";

/** The section of a plank, 14 units for each centimetre. */
const plank = (x: number, y: number, w: number, h: number, part: string) =>
  shape(
    [
      [x - w / 2, y - h / 2],
      [x + w / 2, y - h / 2],
      [x + w / 2, y + h / 2],
      [x - w / 2, y + h / 2],
    ],
    { part },
  );
const planks = [
  plank(200, 210, 168, 42, "flat"),
  plank(520, 210, 42, 168, "edge"),
  line(92, 210, 308, 210, { part: "axis", dashed: true }),
  text(326, 210, "x", { part: "axis" }),
  line(474, 210, 596, 210, { part: "axis", dashed: true }),
  text(614, 210, "x", { part: "axis" }),
  span(116, 262, 284, 262, "12 cm", { part: "flat" }),
  span(458, 294, 458, 126, "12 cm", { part: "edge", other: true }),
  span(499, 326, 541, 326, "3 cm", { part: "edge" }),
  text(200, 146, "I = 27 cm^4", { part: "values", tone: "action" }),
  text(520, 84, "I = 432 cm^4", { part: "values", tone: "action" }),
];

/** A rectangle that stands on the x axis, with a level strip. */
const rectangle = [
  axes(190, 330, 290, 280, { tone: "soft" }),
  path("M190 330V110H430V330z"),
  path("M190 188h240v-14h-240z", { part: "strip", tone: "action" }),
  text(448, 181, "dy", { part: "strip", tone: "action", at: "start" }),
  span(150, 330, 150, 181, "y", { part: "far", other: true }),
  line(150, 181, 186, 181, { part: "far", dashed: true }),
  span(190, 366, 430, 366, "b", { part: "sizes" }),
  span(540, 330, 540, 110, "h", { part: "sizes" }),
];

/** An area, and the same area as one thin strip. */
const gyration = [
  arrow(60, 330, 620, 330, { tone: "soft" }),
  text(640, 330, "x", { tone: "soft" }),
  path("M110 330V130H230V330z", { part: "area" }),
  text(170, 230, "A", { part: "area" }),
  path("M400 210h200v10h-200z", { part: "thin", tone: "action" }),
  text(500, 184, "same A, same I", { part: "thin", tone: "action" }),
  span(500, 330, 500, 226, "k_x", { part: "thin", tone: "action" }),
];

/** A small piece dA of an area, with its distances from the axes. */
const polar = [
  axes(170, 350, 440, 300, { tone: "soft" }),
  text(148, 366, "O"),
  path(
    "M300 240C280 140 400 70 500 110C580 140 570 270 470 290C390 306 315 300 300 240z",
  ),
  path("M412 172h16v16h-16z", { part: "piece" }),
  text(440, 160, "dA", { part: "piece", at: "start" }),
  line(170, 180, 408, 180, { part: "far", dashed: true }),
  text(236, 156, "x", { part: "far" }),
  line(420, 192, 420, 350, { part: "far", dashed: true }),
  text(440, 322, "y", { part: "far", at: "start" }),
  line(170, 350, 412, 186, { part: "r", tone: "action" }),
  text(262, 256, "r", { part: "r", tone: "action" }),
];

/** An area with an axis through its centroid, and another one below. */
const shift = [
  path(
    "M190 150C180 90 260 60 330 76C400 92 440 120 424 170C408 220 330 236 270 226C220 216 196 200 190 150z",
  ),
  line(110, 150, 560, 150, { part: "middle", dashed: true }),
  text(578, 150, "Ī", { part: "middle", at: "start" }),
  dot(310, 150, { part: "middle" }),
  text(310, 122, "C", { part: "middle" }),
  line(110, 330, 560, 330, { part: "other", tone: "action" }),
  text(578, 330, "I", { part: "other", tone: "action", at: "start" }),
  span(490, 330, 490, 150, "d", { part: "d" }),
];

/** A T-section, 20 units for each centimetre. */
const tee = [
  path("M200 95H440V135H200z", { part: "one" }),
  path("M300 135H340V335H300z", { part: "two" }),
  text(400, 115, "1", { part: "one" }),
  text(320, 290, "2", { part: "two" }),
  dot(320, 115, { part: "one" }),
  dot(320, 235, { part: "two" }),
  span(200, 66, 440, 66, "12 cm", { part: "sizes", other: true }),
  span(172, 135, 172, 95, "2 cm", { part: "sizes", other: true }),
  span(410, 335, 410, 135, "10 cm", { part: "sizes" }),
  span(300, 364, 340, 364, "2 cm", { part: "sizes" }),
  line(130, 169.5, 380, 169.5, { part: "c", tone: "action", dashed: true }),
  text(112, 169.5, "x", { part: "c", tone: "action" }),
  line(222, 335, 292, 335, { part: "c", dashed: true, tone: "soft" }),
  span(240, 335, 240, 169.5, "ȳ", { part: "c", tone: "action" }),
];

/** A hollow section that stands on the x axis. */
const tube: Draw = [
  axes(210, 330, 310, 290, { tone: "soft" }),
  path("M210 330V90H410V330z"),
  path("M228 312V108H392V312z"),
  span(210, 366, 410, 366, "b"),
  span(450, 330, 450, 90, "h"),
];

/** The area under a root curve. */
const root = [
  graph({ ...frame, curves: [{ f: Math.sqrt }] }),
  line(510, 300, 510, 70),
  frameSizes,
  text(250, 106, "y = k√x", { at: "end" }),
];

const lesson: Lesson = {
  id: "area-inertia",
  course: "ME 2155",
  title: "Moment of inertia of an area",
  topics: ["Moments of inertia of areas and masses"],
  asked:
    "In every final since 2016 except 2021, for 5 or 6 marks: by integration, or for a section made of parts, with the parallel-axis theorem and the radius of gyration. No class test asked it.",
  recap: "write",
  stages: {
    planks: {
      label:
        "The section of a plank, 12 by 3 centimetres. On the left it lies flat, with I = 27 cm^4. On the right it stands on its edge, with I = 432 cm^4. The x axis goes through the middle of both.",
      draw: planks,
    },
    rectangle: {
      label:
        "A rectangle b wide and h high on the x axis. A thin level strip dy lies at the height y.",
      draw: rectangle,
    },
    under: {
      label:
        "The area under the curve y = k x cubed, with an upright strip at the distance x. It is dx wide and y high, and stands on the x axis.",
      draw: underCubic,
    },
    between: {
      label:
        "The area between a straight line and a cubic curve below it. An upright strip goes from the lower curve to the line.",
      draw: betweenCurves,
    },
    known: {
      head: ["Shape", "Axis", "$I$"],
      rows: [
        ["Rectangle", "Through C", "$\\tfrac{1}{12}bh^3$"],
        ["Triangle", "Through C", "$\\tfrac{1}{36}bh^3$"],
        ["Circle", "Through C", "$\\tfrac14\\pi r^4$"],
        ["Half circle", "Its flat side", "$\\tfrac18\\pi r^4$"],
      ],
    },
    gyration: {
      label:
        "An area A on the x axis. Beside it the same area as one thin strip, at the distance k x from the axis.",
      draw: gyration,
    },
    polar: {
      label:
        "An area with a small piece dA. It is x and y away from the axes, and r away from the origin O.",
      draw: polar,
    },
    shift: {
      label:
        "An area with an axis through its centroid C, and a parallel axis at the distance d below it.",
      draw: shift,
    },
    tee: {
      label:
        "A T-section. Part 1 on top is 12 centimetres wide and 2 high. Part 2 below it is 2 wide and 10 high. The x axis goes through the centroid of both together.",
      draw: tee,
    },
    sum: {
      head: ["Part", "$\\bar I$", "$d$", "$Ad^2$"],
      rows: [
        ["1", "8", "2.73", "178.5"],
        ["2", "166.7", "3.27", "214.2"],
        ["Sum", "174.7", "", "392.7"],
      ],
    },
    write: {
      steps: [
        "$I_x = \\int y^2\\,dA$, $I_y = \\int x^2\\,dA$",
        "Strip: $dI_x = \\tfrac13 y^3dx$, $dI_y = x^2y\\,dx$. Between curves: upper minus lower",
        "Parts: first the centroid, then $I = \\bar I + Ad^2$ for each",
        "Add the parts, and take away the holes",
        "$k = \\sqrt{I/A}$, $J_O = I_x + I_y$",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Why the shape matters",
      lines: [
        {
          say: "A plank that lies flat bends a lot under your weight. On its edge it hardly bends. Yet the area of its section is the same.",
          cue: "planks:flat,edge",
        },
        {
          say: "On its edge, more material is far from the middle axis. The moment of inertia counts that: each small area, times its distance squared.",
          cue: "planks:edge,axis",
          formula: "I_x = \\int y^2\\,dA",
        },
        {
          say: "For a rectangle, about its middle, this is the result. On its edge the plank has sixteen times as much.",
          cue: "planks:values,axis,flat,edge",
          formula: "\\bar I_x = \\tfrac{1}{12}bh^3",
        },
      ],
      stop: {
        question:
          "You make a rectangular section twice as high, with the same width. What happens to its moment of inertia about the middle axis?",
        choices: [
          "It is 2 times as big",
          "It is 4 times as big",
          "It is 8 times as big",
          "It is 16 times as big",
        ],
        answer: 2,
        because:
          "The height is cubed, and two cubed is eight. The width counts only once.",
      },
    },
    {
      id: "integrate",
      title: "By integration",
      lines: [
        {
          say: "Take a rectangle on the x axis, and cut it into level strips. Every point of a strip has the same distance y.",
          cue: "rectangle:strip,far",
          formula: "dI_x = y^2\\,b\\,dy",
        },
        {
          say: "About its base, a rectangle has a third. That is more than about its middle.",
          cue: "rectangle:sizes,strip",
          formula: "I_x = \\int_0^h y^2\\,b\\,dy = \\tfrac13 bh^3",
        },
        {
          say: "Under a curve, use upright strips. Each one is a small rectangle on the x axis, y high. So we can use this third.",
          cue: "under:strip,tall,curve",
          formula: "dI_x = \\tfrac13 y^3\\,dx",
        },
        {
          say: "About the y axis it is easier. The whole strip has the distance x.",
          cue: "under:strip,far",
          formula: "dI_y = x^2\\,dA = x^2y\\,dx",
        },
        {
          say: "Put in the curve, and integrate from nought to a. For this one, we get these two.",
          cue: "under:curve,sizes,corner",
          formula: "I_x = \\tfrac{1}{30}ah^3, \\quad I_y = \\tfrac16 a^3h",
        },
        {
          say: "Does the area lie between two curves? Then take the third of the upper one, minus the third of the lower one.",
          cue: "between:strip,high,low",
          formula: "dI_x = \\tfrac13\\left(y_2^3 - y_1^3\\right)dx",
        },
      ],
    },
    {
      id: "gyration",
      title: "Two more names",
      lines: [
        {
          say: "Now press the whole area into one thin strip. How far away must it be, to have the same moment of inertia? That is the radius of gyration.",
          cue: "gyration:thin,area",
          formula: "I_x = k_x^2A, \\quad k_x = \\sqrt{\\dfrac{I_x}{A}}",
        },
        {
          say: "The polar moment of inertia belongs to a point, and uses the distance r. It says how hard it is to twist a round shaft.",
          cue: "polar:r,piece",
          formula: "J_O = \\int r^2\\,dA",
        },
        {
          say: "By Pythagoras, it is the sum of the other two.",
          cue: "polar:r,far,piece",
          formula: "J_O = I_x + I_y",
        },
      ],
    },
    {
      id: "parallel",
      title: "Another axis",
      lines: [
        {
          say: "Tables give the value for the axis through the centroid. For a parallel axis, add the area times the distance squared.",
          cue: "shift:other,d,middle",
          formula: "I = \\bar I + Ad^2",
        },
        {
          say: "This is the parallel-axis theorem. The bar means: about the centroid. You may start only from there.",
          cue: "shift:middle",
        },
        {
          say: "Know these four. Take care with half a circle: its value is about the flat side. So go back to its centroid first.",
          cue: "known",
          formula:
            "\\bar I = \\tfrac18\\pi r^4 - A\\left(\\dfrac{4r}{3\\pi}\\right)^2",
        },
        {
          say: "Try it on this T-section. Its centroid comes first, measured from the lower end.",
          cue: "tee:one,two,sizes,c",
          formula:
            "\\bar y = \\dfrac{24(11) + 20(5)}{24 + 20} = 8.27\\ \\text{cm}",
        },
        {
          say: "Each part has a value about its own middle. Its distance d goes from its own middle to the common axis.",
          cue: "sum:2",
          formula: "\\bar I_1 = \\tfrac{1}{12}(12)(2)^3 = 8\\ \\text{cm}^4",
        },
        {
          say: "Add everything. A hole would be taken away. And the root of I over A gives the radius of gyration.",
          cue: "sum:3",
          formula: "I_x = 567\\ \\text{cm}^4, \\quad k_x = 3.59\\ \\text{cm}",
        },
      ],
      stop: {
        question:
          "You know I about the base of a rectangle. You need it about a parallel axis further down. What comes first?",
        choices: [
          "Add $Ad^2$, with d between the two axes",
          "Go back to the centroid: $\\bar I = I - Ad^2$",
          "Multiply I by the distance squared",
          "Take the root of $I/A$",
        ],
        answer: 1,
        because:
          "The theorem holds only from the centroid. So take away one $Ad^2$, and then add the new one.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definition. The unit is a length to the power of four.",
          cue: "write:1",
        },
        {
          say: "For a curve, draw an upright strip, and write what it adds to each of the two.",
          cue: "write:2",
        },
        {
          say: "For a section of parts, find the centroid if the axis goes through it. Then make a table with the parallel-axis theorem.",
          cue: "write:3",
        },
        {
          say: "Add the parts, and take away the holes.",
          cue: "write:4",
        },
        {
          say: "The radius of gyration and the polar moment take one line each.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const b = rand.of([4, 6, 8]);
    const h = rand.of([10, 12, 20]);
    const area = rand.of([20, 25, 40]);
    const own = rand.of([60, 90, 150]);
    const d = rand.of([3, 4, 5]);
    const size = rand.of([30, 50]);
    const radius = rand.of([4, 6]);
    const wide = rand.of([5, 10]);
    const tall = rand.of([4, 6]);
    const a = rand.of([2, 4]);
    const top = rand.of([5, 10]);
    return [
      number(
        `A rectangular section is ${b} cm wide and ${h} cm high. Find its moment of inertia about the level axis through its middle.`,
        (b * h ** 3) / 12,
        "cm⁴",
        `$\\bar I_x = \\dfrac{bh^3}{12} = \\dfrac{${b}(${h})^3}{12} = ${tidy((b * h ** 3) / 12)}$ cm⁴. The height is the side across the axis.`,
      ),
      choice(
        rand,
        "An upright strip stands on the x axis. It is dx wide and y high. What does it add to $I_x$?",
        [
          "$\\tfrac13 y^3\\,dx$",
          "$y^3\\,dx$",
          "$\\tfrac{1}{12}y^3\\,dx$",
          "$x^2y\\,dx$",
        ],
        "It is a small rectangle with its base on the axis, so it has one third of $bh^3$. Its points are not all at the distance y.",
      ),
      number(
        `An area of ${area} cm² has $\\bar I = ${own}$ cm⁴ about the axis through its centroid. Find I about a parallel axis that is ${d} cm away.`,
        own + area * d * d,
        "cm⁴",
        `$I = \\bar I + Ad^2 = ${own} + ${area}(${d})^2 = ${own + area * d * d}$ cm⁴.`,
      ),
      sort(
        rand,
        "What does each change do to the moment of inertia of a section about the x axis?",
        {
          "It grows": [
            "The section gets higher, but not wider",
            "The whole section moves away from the x axis",
          ],
          "It stays": [
            "The section moves along the x axis",
            "You use steel instead of wood",
          ],
        },
        "Only the area and its distance y from the axis count. The material and the place along the axis do not.",
      ),
      number(
        `A section has an area of ${size} cm² and $I_x = ${size * radius * radius}$ cm⁴. What is its radius of gyration about the x axis?`,
        radius,
        "cm",
        `$k_x = \\sqrt{I_x/A} = \\sqrt{${size * radius * radius}/${size}} = ${radius}$ cm.`,
      ),
      number(
        `An area lies between the line $y = hx/a$ and the curve $y = hx^3/a^3$ below it, from the origin to the corner where they meet again. a = ${wide} cm and h = ${tall} cm. Find $I_x$ by integration.`,
        (wide * tall ** 3) / 20,
        "cm⁴",
        `$I_x = \\int_0^a \\tfrac13(y_2^3 - y_1^3)\\,dx = \\tfrac13\\left(\\tfrac14 - \\tfrac{1}{10}\\right)ah^3 = \\tfrac{1}{20}ah^3 = ${tidy((wide * tall ** 3) / 20)}$ cm⁴.`,
      ),
      number(
        `An area lies under $y = kx^2$, from the origin to the point (${a} cm, ${top} cm). Find $I_y$ by integration.`,
        (a ** 3 * top) / 5,
        "cm⁴",
        `$I_y = \\int_0^a x^2 \\cdot kx^2\\,dx = \\tfrac15 ka^5 = \\tfrac15 a^3h = ${tidy((a ** 3 * top) / 5)}$ cm⁴.`,
      ),
    ];
  },
  written: [
    () => ({
      ask: "The figure shows the area under $y = k\\sqrt{x}$. By integration, find its moments of inertia about both axes, and both radii of gyration, in terms of a and h.",
      guide: [
        [
          1,
          "Upright strip with $dA = y\\,dx$, and $k = h/\\sqrt a$ from the corner",
        ],
        [
          1.5,
          "$I_x = \\int_0^a \\tfrac13 y^3\\,dx = \\tfrac13 k^3 \\int_0^a x^{3/2}\\,dx = \\tfrac{2}{15}ah^3$",
        ],
        [
          1.5,
          "$I_y = \\int_0^a x^2y\\,dx = k\\int_0^a x^{5/2}\\,dx = \\tfrac27 a^3h$",
        ],
        [0.5, "$A = \\int_0^a y\\,dx = \\tfrac23 ah$"],
        [
          1.5,
          "$k_x = \\sqrt{I_x/A} = h/\\sqrt5 = 0.447h$ and $k_y = \\sqrt{I_y/A} = a\\sqrt{3/7} = 0.655a$",
        ],
      ],
      figure: {
        label:
          "The area under a root curve. It starts at the origin and reaches the height h at the distance a.",
        draw: root,
      },
    }),
    (rand) => {
      const b = rand.of([8, 10, 12]);
      const h = rand.of([12, 14, 16]);
      const [bi, hi] = [b - 2, h - 2];
      const full = (b * h ** 3) / 3;
      const own = (bi * hi ** 3) / 12;
      const more = bi * hi * (h / 2) ** 2;
      const area = b * h - bi * hi;
      const total = full - own - more;
      return {
        ask: `Explain the parallel-axis theorem, and why engineers need it. Then use it for the hollow section shown, with b = ${b} cm, h = ${h} cm and walls 1 cm thick. Find its moment of inertia and its radius of gyration about the x axis.`,
        guide: [
          [
            1,
            "$I = \\bar I + Ad^2$. $\\bar I$ is about the axis through the centroid, I about a parallel axis, and d is the distance between them",
          ],
          [
            1,
            "Tables give only centroidal values. With the theorem we can add up beams that are made of parts, about one common axis",
          ],
          [
            1,
            `Full rectangle about its base: $\\tfrac13 bh^3 = ${tidy(full)}$ cm⁴`,
          ],
          [
            1.5,
            `Hole of ${bi} by ${hi} cm, with d = ${h / 2} cm: $\\tfrac{1}{12}(${bi})(${hi})^3 + ${bi * hi}(${h / 2})^2 = ${tidy(own)} + ${more} = ${tidy(own + more)}$ cm⁴`,
          ],
          [
            1.5,
            `$I_x = ${tidy(full)} - ${tidy(own + more)} = ${tidy(total)}$ cm⁴, and with $A = ${area}$ cm², $k_x = \\sqrt{I_x/A} = ${tidy(Math.sqrt(total / area), 2)}$ cm`,
          ],
        ],
        figure: {
          label:
            "A hollow rectangular section, b wide and h high. Its lower side lies on the x axis.",
          draw: tube,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "4387c797-66fe-4c52-b19c-443e60be0703",
      "4c3c7bfb-ceea-4503-b05d-aa99598145a7",
      "2ec3d5bf-4339-4eb3-8a76-f7b9623735d5",
      "39f818cc-d545-4c17-9896-391ce076a728",
      "73c6dcd4-c7c3-4921-b1dc-62c0c67a7604",
      "8d3a0136-0567-4b91-961c-1cc7fa9e5703",
    ],
  },
};
export default lesson;
