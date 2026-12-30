import { circle, dot, graph, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cube,
  frame,
  frameSizes,
  inFrame,
  span,
  strip,
  tidy,
  underCubic,
} from "./parts-statics";

const between = [
  graph({
    ...frame,
    curves: [
      { f: (x) => x, part: "high" },
      { f: cube, part: "low" },
    ],
  }),
  frameSizes,
  strip(0.6, cube(0.6), 0.6),
  dot(...inFrame(0.6, (0.6 + cube(0.6)) / 2), { part: "middle" }),
  text(330, 112, "y_2 = hx/a", { part: "high", at: "end" }),
  text(416, 252, "y_1 = kx^3", { part: "low", at: "start" }),
];

/** A cone with its tip on the left, cut into discs. */
const cone = [
  line(60, 200, 640, 200, { dashed: true, tone: "soft" }),
  path(
    "M110 200L550 90M110 200L550 310M550 90A34 110 0 0 1 550 310A34 110 0 0 1 550 90",
  ),
  path(
    "M330 145A17 55 0 0 1 330 255A17 55 0 0 1 330 145M350 140A18 60 0 0 1 350 260M330 145L350 140M330 255L350 260",
    { part: "disc", tone: "action" },
  ),
  text(340, 108, "dx", { part: "disc", tone: "action" }),
  dot(440, 200, { part: "c" }),
  text(440, 172, "C", { part: "c" }),
  span(110, 345, 440, 345, "3h/4", { part: "c" }),
  line(440, 214, 440, 336, { part: "c", dashed: true, tone: "soft" }),
];

/** A tyre from the side: a round area that goes around a level axis. */
const ring = [
  line(90, 215, 640, 215, { dashed: true, part: "axis" }),
  text(110, 186, "axis", { part: "axis", at: "start" }),
  circle(400, 85, 45, [], { part: "area" }),
  text(470, 66, "area A", { part: "area", at: "start" }),
  path("M355 85V345M445 85V345M355 345A45 45 0 0 0 445 345", {
    part: "body",
    tone: "soft",
  }),
  path("M400 85A26 130 0 0 1 400 345A26 130 0 0 1 400 85", {
    part: "way",
    tone: "action",
    dashed: true,
  }),
  dot(400, 85, { part: "way", tone: "action" }),
  span(310, 215, 310, 85, "ȳ", { part: "way", tone: "action", other: true }),
  text(474, 140, "way: 2πȳ", { part: "way", tone: "action", at: "start" }),
];

/** Half a circle that makes a ball. */
const half = [
  line(110, 290, 570, 290, { dashed: true }),
  text(596, 290, "axis", { at: "start" }),
  path("M180 290A160 160 0 0 1 500 290z"),
  path("M180 290A160 40 0 0 0 500 290", { tone: "soft", dashed: true }),
  dot(340, 222, { part: "c", tone: "action" }),
  text(318, 222, "C", { part: "c", tone: "action", at: "end" }),
  span(366, 290, 366, 222, "ȳ", { part: "c", tone: "action" }),
  span(180, 350, 340, 350, "r"),
];

/** The area under a root curve, for the paper question. */
const root = [
  graph({ ...frame, curves: [{ f: Math.sqrt }] }),
  line(510, 300, 510, 70),
  frameSizes,
  text(250, 106, "y = k√x", { at: "end" }),
];

const lesson: Lesson = {
  id: "centroid-integration",
  course: "ME 2155",
  title: "Centroids by integration, and Pappus",
  topics: ["Areas and volumes"],
  asked:
    "Finding a centroid by integration was in the finals of 2016 and 2019 to 2023, for 5 or 6 marks, and twice in the class test of 2021. The theorems of Pappus-Guldinus were in the finals of 2020, 2023 and 2024, for up to 5 marks.",
  recap: "write",
  stages: {
    under: {
      label:
        "The area under the curve y = k x cubed, from the origin to a box a wide and h high. An upright strip stands at the distance x. It is dx wide and y high.",
      draw: underCubic,
    },
    between: {
      label:
        "The area between a straight line and a cubic curve below it. Both go from the origin to the same corner. An upright strip goes from the lower curve to the line.",
      draw: between,
    },
    cone: {
      label:
        "A cone with its tip on the left, cut into thin upright discs. Its centroid lies on the axis, three quarters of the height from the tip.",
      draw: cone,
    },
    ring: {
      label:
        "A round area A above a level axis. It goes around the axis and makes a tyre. Its centroid goes along a circle with the radius y bar.",
      draw: ring,
    },
    theorems: {
      head: ["Turn", "Get", "Size"],
      rows: [
        ["Area $A$", "Body", "$V = 2\\pi\\bar y A$"],
        ["Line $L$", "Surface", "$A = 2\\pi\\bar y L$"],
      ],
    },
    half: {
      label:
        "Half a circle with the radius r stands on an axis. Turned around it, it makes a ball. Its centroid C is y bar above the axis.",
      draw: half,
    },
    write: {
      steps: [
        "Drawing with one strip, its $dx$ and its middle",
        "$k$ from a point of the curve",
        "$dA = y\\,dx$, $\\bar x_{el} = x$, $\\bar y_{el} = \\tfrac{y}{2}$",
        "$\\bar x A = \\int \\bar x_{el}\\,dA$, $\\bar y A = \\int \\bar y_{el}\\,dA$",
        "Pappus: $V = 2\\pi\\bar y A$, $A = 2\\pi\\bar y L$",
      ],
    },
  },
  scenes: [
    {
      id: "strip",
      title: "Thin strips",
      lines: [
        {
          say: "One side of this shape is a curve, so the table of simple shapes does not help. But a very thin strip of it is almost a rectangle.",
          cue: "under:strip",
        },
        {
          say: "Its height is y, and its width is d x. So its area is y times d x. The integral adds all the strips.",
          cue: "under:strip,tall",
          formula: "dA = y\\,dx, \\quad A = \\int_0^a y\\,dx",
        },
        {
          say: "Each strip has a centroid of its own, in its middle. It lies at the distance x, and at half the height.",
          cue: "under:strip,middle,far",
          formula: "\\bar x_{el} = x, \\quad \\bar y_{el} = \\dfrac{y}{2}",
        },
      ],
      stop: {
        question:
          "The strips stand upright. What do you integrate to get $\\bar y A$?",
        say: "The strips stand upright. What do you integrate to get y bar times A?",
        choices: [
          "$y \\cdot y\\,dx$",
          "$x \\cdot y\\,dx$",
          "$\\tfrac{y}{2} \\cdot y\\,dx$",
          "$\\tfrac{y}{2} \\cdot dx$",
        ],
        answer: 2,
        because:
          "The arm of the strip is the height of its middle, y/2, and its area is y dx. With x as the arm you get $\\bar x A$.",
      },
    },
    {
      id: "work",
      title: "Work it out",
      lines: [
        {
          say: "First find the constant. The curve goes through this corner, where x is a and y is h.",
          cue: "under:corner,curve,sizes",
          formula: "h = ka^3, \\quad k = \\dfrac{h}{a^3}",
        },
        {
          say: "Now the area. It is a quarter of the box around it.",
          cue: "under:curve,strip",
          formula: "A = \\int_0^a kx^3\\,dx = \\tfrac14 ah",
        },
        {
          say: "For x bar, multiply each strip by its distance x before you add.",
          cue: "under:strip,far",
          formula: "\\bar x A = \\int x\\,y\\,dx = \\tfrac15 a^2h",
        },
        {
          say: "For y bar, multiply it by half its height. So y is squared here.",
          cue: "under:strip,middle,tall",
          formula: "\\bar y A = \\int \\tfrac12 y^2\\,dx = \\tfrac{1}{14} ah^2",
        },
        {
          say: "Divide both by the area. The centroid is far to the right and low, because most of the area is there.",
          cue: "under:c,curve",
          formula: "\\bar x = \\tfrac45 a, \\quad \\bar y = \\tfrac27 h",
        },
      ],
    },
    {
      id: "between",
      title: "Between two curves",
      lines: [
        {
          say: "When the area lies between two curves, the strip goes from the lower one to the upper one. Its height is the difference.",
          cue: "between:strip,high,low",
          formula: "dA = (y_2 - y_1)\\,dx",
        },
        {
          say: "Its middle is the mean of the two heights. A common mistake is to take half of the difference.",
          cue: "between:strip,middle",
          formula: "\\bar y_{el} = \\tfrac12(y_1 + y_2)",
        },
        {
          say: "Multiply both, and you get half the difference of the squares. That is easy to integrate.",
          cue: "between:strip,high,low",
          formula: "\\bar y A = \\int \\tfrac12\\left(y_2^2 - y_1^2\\right)dx",
        },
        {
          say: "Cut a round body into thin discs instead. For a cone, the centroid comes out at three quarters of the height, from the tip.",
          cue: "cone:disc,c",
          formula: "dV = \\pi y^2\\,dx",
        },
      ],
      stop: {
        question:
          "How big is the area between the line $y = hx/a$ and the curve $y = hx^3/a^3$, from 0 to $a$?",
        say: "Look at the two curves. How big is the area between them?",
        choices: [
          "$\\tfrac14 ah$",
          "$\\tfrac12 ah$",
          "$\\tfrac34 ah$",
          "$\\tfrac18 ah$",
        ],
        answer: 0,
        because:
          "Under the line there is half of the box, and under the curve a quarter. The difference is a quarter.",
      },
    },
    {
      id: "pappus",
      title: "Pappus and Guldinus",
      lines: [
        {
          say: "Now turn an area around an axis. It makes a body, such as a tyre.",
          cue: "ring:area,body,axis",
        },
        {
          say: "The theorem of Pappus and Guldinus says: the volume is the area, times the way that its centroid goes.",
          cue: "ring:way,area",
          formula: "V = 2\\pi\\bar y\\,A",
        },
        {
          say: "Turn only a line, and it makes a surface. Its size is the length of the line, times the way of its centroid.",
          cue: "theorems:2",
          formula: "A = 2\\pi\\bar y\\,L",
        },
        {
          say: "The axis has to lie in the plane of the shape, and it may not cut through it.",
          cue: "ring:axis,area",
          formula: "",
        },
        {
          say: "Engineers find the volume or the surface of tanks, tyres and pulleys with it. And backwards, a known volume gives a centroid.",
          cue: "half:c",
          formula:
            "\\bar y = \\dfrac{\\frac43\\pi r^3}{2\\pi \\cdot \\frac12\\pi r^2} = \\dfrac{4r}{3\\pi}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the area with one strip, and mark its width and its middle.",
          cue: "write:1",
        },
        {
          say: "Put a known point into the curve, and find the constant.",
          cue: "write:2",
        },
        {
          say: "Then write down the area of the strip, and the two coordinates of its middle.",
          cue: "write:3",
        },
        {
          say: "Three integrals follow: the area, x times the area, and y times the area. Give the answer in a and h.",
          cue: "write:4",
        },
        {
          say: "For Pappus, write both theorems, the rule for the axis, and one or two uses.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([2, 3, 4]);
    const a = rand.of([10, 15, 30]);
    const h = rand.of([12, 24]);
    const long = rand.of([20, 40, 60]);
    const tall = rand.of([20, 30, 50]);
    const r = rand.of([2, 3]);
    const far = rand.of([10, 12, 20]);
    const near = rand.of([4, 6]);
    const wide = rand.of([10, 14]);
    const slant = rand.of([12, 15]);
    return [
      choice(
        rand,
        "An area lies between an upper curve $y_2$ and a lower curve $y_1$. At which height is the centroid of an upright strip?",
        [
          "$\\tfrac12(y_1 + y_2)$",
          "$\\tfrac12(y_2 - y_1)$",
          "$\\tfrac12 y_2$",
          "$y_2 - y_1$",
        ],
        "The middle between two heights is their mean. The difference $y_2 - y_1$ is the length of the strip.",
      ),
      number(
        `The curve $y = kx^${n}$ goes from the origin to the point (${a} cm, ${h} cm). How big is the area under it?`,
        (a * h) / (n + 1),
        "cm²",
        `$A = \\int_0^a kx^${n}\\,dx = \\dfrac{ah}{${n + 1}} = \\dfrac{${a * h}}{${n + 1}} = ${tidy((a * h) / (n + 1), 2)}$ cm².`,
      ),
      order(
        rand,
        "Put the steps of finding a centroid by integration in order.",
        [
          "Draw an upright strip in the area",
          "Find the constant of the curve from a known point",
          "Write the area of the strip and the place of its middle",
          "Integrate to get $A$, $\\bar x A$ and $\\bar y A$",
          "Divide by the area",
        ],
        "The strip decides what goes into the integrals. The division comes last, because it needs the whole area.",
      ),
      number(
        `An area lies under the parabola $y = kx^2$, from $x = 0$ to $x = ${long}$ cm. How far is its centroid from the y axis?`,
        0.75 * long,
        "cm",
        `$A = \\tfrac13 ka^3$ and $\\int x\\,dA = \\tfrac14 ka^4$. So $\\bar x = \\tfrac34 a = ${tidy(0.75 * long)}$ cm.`,
      ),
      number(
        `The area under $y = kx^2$ starts at the origin and is ${tall} cm high at its right end. How high is its centroid above the x axis?`,
        0.3 * tall,
        "cm",
        `$\\int \\tfrac12 y^2\\,dx = \\tfrac{1}{10}ah^2$, divided by $\\tfrac13 ah$. So $\\bar y = \\tfrac{3}{10}h = ${tidy(0.3 * tall)}$ cm.`,
      ),
      number(
        `A rubber ring has a round section with a radius of ${r} cm. The middle of the section is ${far} cm from the axis of the ring. What is its volume?`,
        2 * Math.PI * far * Math.PI * r * r,
        "cm³",
        `$V = 2\\pi\\bar y A = 2\\pi(${far}) \\times \\pi(${r})^2 = ${tidy(2 * Math.PI * far * Math.PI * r * r)}$ cm³.`,
      ),
      number(
        `A lamp shade is made by turning a straight line around an axis. The line is ${slant} cm long. One end is ${near} cm from the axis, and the other one ${wide} cm. How big is the surface?`,
        Math.PI * (near + wide) * slant,
        "cm²",
        `The centroid of the line is in its middle, ${(near + wide) / 2} cm from the axis. $A = 2\\pi(${(near + wide) / 2})(${slant}) = ${tidy(Math.PI * (near + wide) * slant)}$ cm².`,
      ),
    ];
  },
  written: [
    () => ({
      ask: "The area under the curve $y = k\\sqrt{x}$ is a wide, and h high at its right end, as shown. Use integration to find its centroid in terms of a and h.",
      guide: [
        [
          1,
          "Sketch with an upright strip: $dA = y\\,dx$, $\\bar x_{el} = x$, $\\bar y_{el} = y/2$",
        ],
        [0.5, "At $x = a$, $y = h$: $k = h/\\sqrt a$"],
        [1, "$A = \\int_0^a k\\sqrt x\\,dx = \\tfrac23 ah$"],
        [
          1.5,
          "$\\bar x A = \\int_0^a kx^{3/2}\\,dx = \\tfrac25 a^2h$, so $\\bar x = \\tfrac35 a$",
        ],
        [
          1.5,
          "$\\bar y A = \\int_0^a \\tfrac12 k^2x\\,dx = \\tfrac14 ah^2$, so $\\bar y = \\tfrac38 h$",
        ],
        [
          0.5,
          "Check: $\\bar x$ is a little to the right of the middle, and $\\bar y$ a little below it",
        ],
      ],
      figure: {
        label:
          "The area under a root curve. It starts at the origin and reaches the height h at the distance a.",
        draw: root,
      },
    }),
    (rand) => {
      const r = rand.of([3, 4, 5]);
      const far = rand.of([15, 20, 25]);
      return {
        ask: `What do the two theorems of Pappus and Guldinus say, and what are they used for? With their help, find the surface and the volume of a ring with a round section. The section has a radius of ${r} cm, and its centre is ${far} cm from the axis.`,
        guide: [
          [
            1,
            "Surface: the area is the length of the turning line, times the distance that its centroid travels, $A = 2\\pi\\bar y L$",
          ],
          [
            1,
            "Body: the volume is the turning area, times the distance that its centroid travels, $V = 2\\pi\\bar y A$",
          ],
          [
            0.5,
            "The axis lies in the same plane, and it does not cut the line or the area",
          ],
          [
            1,
            "Uses: surface and volume (so paint and weight) of tanks, tyres, pulleys and rings. Backwards: the centroid of a half circle or an arc",
          ],
          [
            1.5,
            `$A = 2\\pi(${far}) \\times 2\\pi(${r}) = ${tidy(4 * Math.PI ** 2 * far * r, 0)}$ cm² and $V = 2\\pi(${far}) \\times \\pi(${r})^2 = ${tidy(2 * Math.PI ** 2 * far * r * r, 0)}$ cm³`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "1250abcd-2b8a-4068-ac5c-901d4c62cbde",
      "7b88822e-5752-45df-a5ac-56b1a4963e52",
    ],
    final: [
      "1250abcd-2b8a-4068-ac5c-901d4c62cbde",
      "2cfc969f-7ae0-4e9d-9a8d-0a6ba73918b0",
      "5f3e9b3c-b4a4-47de-a336-1c3690f3f003",
      "77aac865-2f7a-4cdd-b900-47abfa03f23f",
      "7f1e97fa-0f59-43ac-bb4e-b63e27021471",
      "cea577e8-af2c-43ab-b45c-5bc323b436cd",
    ],
  },
};
export default lesson;
