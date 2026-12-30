import { circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, bar, name, span, tidy, toward } from "../me-2155/parts-statics";
import { hangingBar } from "./parts-lab-me";

const lean = 12;
const centre = toward(300, 60, 270 + lean, 0.433 * 300);

const lesson: Lesson = {
  id: "lab-radius-gyration",
  course: "ME 2156",
  title: "Centre of gravity and radius of gyration of a bar",
  topics: ["Centre of gravity and radius of gyration with a pivot"],
  asked:
    "The fourth experiment of the manual. A mass is clamped at 0.3, 0.4, 0.5 and 0.6 m from the pivot, and you time 20 swings for each place.",
  recap: "board",
  stages: {
    balance: {
      label:
        "A bar that lies on a knife edge and stays level. A mass sits left of its middle. The balance point G is between the mass and the middle. The distance y runs from the pivot hole to the mass, and h from the pivot hole to G.",
      draw: [
        bar(70, 200, 630, 200, 20, { part: "bar" }),
        circle(86, 200, 5, [], { part: "hole" }),
        text(86, 160, "pivot", { part: "hole" }),
        path("M225 184h46v32h-46z", { part: "mass", fill: true }),
        path("M320 211L298 262H342Z", { part: "edge" }),
        dot(320, 200, { part: "g", tone: "action" }),
        text(320, 164, "G", { part: "g", tone: "action" }),
        text(372, 250, "knife edge", { part: "edge", at: "start" }),
        span(86, 110, 248, 110, "y", { part: "far", other: true }),
        line(248, 122, 248, 176, { part: "far", dashed: true }),
        span(86, 320, 320, 320, "h", { part: "h", tone: "action" }),
        line(320, 270, 320, 306, { part: "h", dashed: true }),
        line(86, 216, 86, 306, { part: "h", dashed: true }),
      ],
    },
    swing: {
      label:
        "The bar hangs from its pivot and swings to both sides by a small angle. G lies h below the pivot.",
      draw: [
        hangingBar([300, 60], 300, { m: 0.5, y: 0.3, lean }),
        line(300, 74, 300, 392, { part: "middle", dashed: true }),
        arc(300, 60, 330, 270 - lean, 270 + lean, {
          part: "middle",
          dashed: true,
        }),
        text(...toward(...centre, lean, 34), "G", {
          part: "g",
          tone: "action",
        }),
        span(
          ...toward(300, 60, lean, 116),
          ...toward(...centre, lean, 116),
          "h",
          { part: "h", tone: "action" },
        ),
        text(
          ...toward(...toward(300, 60, 270 + lean, 90), 180 + lean, 90),
          "mass",
          { part: "mass", at: "end" },
        ),
        text(212, 60, "pivot", { part: "pivot", at: "end" }),
      ],
    },
    meaning: {
      label:
        "Left, the bar with its mass, which turns around G. Right, a thin ring with the same mass and the radius k. Both are equally hard to turn.",
      draw: [
        bar(150, 50, 150, 370, 16, { part: "body" }),
        path("M124 144h52v34h-52z", { part: "body", fill: true }),
        dot(150, 196, { part: "body g", tone: "action" }),
        text(194, 206, "G", { part: "body g", tone: "action", at: "start" }),
        text(310, 206, "=", { part: "ring" }),
        circle(490, 206, 82, [], { part: "ring" }),
        circle(490, 206, 92, [], { part: "ring" }),
        dot(490, 206, { part: "ring g", tone: "action" }),
        line(490, 206, ...toward(490, 206, 40, 87), {
          part: "ring k",
          tone: "action",
        }),
        name(...toward(490, 206, 40, 44), 130, 24, "k", {
          part: "ring k",
          tone: "action",
        }),
        text(490, 336, "same mass", { part: "ring" }),
      ],
    },
    steps: {
      steps: [
        "Clamp the mass at its distance $y$",
        "Balance the bar on the knife edge",
        "Measure $h$ from the pivot to that point",
        "Hang the bar on its pivot",
        "Let it swing by less than about 5°",
        "Time 20 swings, and divide by 20",
      ],
    },
    board: {
      points: [
        "$G$ is where the bar balances",
        "$T = \\dfrac{t}{20}$, for small swings only",
        "$k^2 = \\left(\\dfrac{T}{2\\pi}\\right)^2 gh - h^2$",
        "$k$ tells how far the mass lies from $G$",
        "About the pivot it is $\\sqrt{k^2 + h^2}$",
      ],
    },
  },
  scenes: [
    {
      id: "balance",
      title: "Find the centre of gravity",
      lines: [
        {
          say: "We have a long bar with a hole near one end, and a mass that can be clamped anywhere on it.",
          cue: "balance:bar,hole,mass",
        },
        {
          say: "Put the bar on a knife edge, and move it until it stays level. Now the centre of gravity is right over the edge.",
          cue: "balance:edge,g",
        },
        {
          say: "Measure from the pivot hole to this point. We call this distance h.",
          cue: "balance:h,hole,g",
        },
        {
          say: "Move the mass outwards, and the balance point follows it, but only by a part of the way.",
          cue: "balance:mass,far,g",
        },
      ],
    },
    {
      id: "meaning",
      title: "What the radius of gyration means",
      lines: [
        {
          say: "How hard is it to turn a body around G? That depends on its mass, and on how far this mass lies from G.",
          cue: "meaning:body,g",
          formula: "I_G = mk^2",
        },
        {
          say: "So we think of a thin ring with the same mass, that is just as hard to turn. Its radius is k, the radius of gyration.",
          cue: "meaning:ring,k",
        },
      ],
      stop: {
        question:
          "Two bars have the same mass. One has a big radius of gyration, the other a small one. What does that tell you?",
        choices: [
          "The first bar is heavier",
          "In the first bar, the mass lies further from G",
          "The first bar is longer below the pivot",
          "In the first bar, G lies in the middle",
        ],
        answer: 1,
        because:
          "$k$ says how far the mass is spread around G. It says nothing about how heavy the bar is, or where G lies.",
      },
    },
    {
      id: "swing",
      title: "Find it from the swings",
      lines: [
        {
          say: "Hang the bar on its pivot, and let it swing by a small angle. The weight in G always pulls it back.",
          cue: "swing:pivot,bar,mass,g,middle",
        },
        {
          say: "Around the pivot, the bar is harder to turn than around G. The parallel axis theorem adds h squared.",
          cue: "swing:pivot,h,g",
          formula: "I_O = m(k^2 + h^2)",
        },
        {
          say: "This gives the time of one full swing. The mass is gone, because it stands on both sides.",
          cue: "swing:pivot,h,middle",
          formula: "T = 2\\pi\\sqrt{\\dfrac{k^2 + h^2}{gh}}",
        },
        {
          say: "Solve it for k squared. We measured everything on the right side.",
          cue: "swing:h",
          formula: "k^2 = \\left(\\dfrac{T}{2\\pi}\\right)^2 gh - h^2",
        },
        {
          say: "Say G is forty five centimetres below the pivot, and twenty swings take a bit over thirty one seconds. Then k is twenty seven centimetres.",
          text: "Say G is 0.45 m below the pivot, and 20 swings take 31.4 s. Then T is 1.57 s, and k is 0.27 m.",
          cue: "swing:h,g",
          formula: "k = \\sqrt{0.276 - 0.203} = 0.27",
        },
      ],
      stop: {
        question:
          "20 swings take 32 s. Which value do you put into the formula for $T$?",
        say: "You know the time for twenty swings. Which value do you put into the formula for T?",
        choices: ["32 s", "0.625 s", "1.6 s", "0.8 s"],
        answer: 2,
        because: "$32/20 = 1.6$ s for one full swing, there and back again.",
      },
    },
    {
      id: "work",
      title: "At the pivot",
      lines: [
        {
          say: "First clamp the mass, then balance the bar. If you move the mass again, G moves too, and your h is wrong.",
          cue: "steps:3",
        },
        {
          say: "Hang it on the pivot, and let it swing only a little. The formula is made for small angles.",
          cue: "steps:5",
        },
        {
          say: "Time twenty swings, not one. Then the error of your finger on the stopwatch is shared by twenty.",
          cue: "steps:6",
        },
        {
          say: "Then move the mass to its next place, and do all of it again. Each place gives another k.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say how you found G, and how you came from twenty swings to one period.",
          cue: "board:2",
        },
        {
          say: "Then work out k squared, and take the root. Watch the units: h has to be in metres.",
          cue: "board:3",
        },
        {
          say: "And explain what k means. It is not the distance to the pivot. It belongs to the bar and its mass.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [h, time] = rand.of([
      [0.42, 30.6],
      [0.47, 31.6],
      [0.5, 32.4],
      [0.55, 33],
    ] as const);
    const period = time / 20;
    const both = (period / (2 * Math.PI)) ** 2 * 9.81 * h;
    const k = Math.sqrt(both - h * h);
    const seconds = rand.of([30, 31, 33, 34]);
    const [rod, mass, y] = rand.of([
      [1.2, 0.4, 0.2],
      [1, 0.6, 0.7],
      [0.8, 0.8, 0.3],
    ] as const);
    const middle = (rod * 0.5 + mass * y) / (rod + mass);
    const [body, radius] = rand.of([
      [1.5, 0.24],
      [2, 0.3],
      [1.2, 0.26],
    ] as const);
    const [near, deep] = rand.of([
      [0.3, 0.4],
      [0.24, 0.45],
      [0.28, 0.35],
    ] as const);
    const about = Math.hypot(near, deep);
    return [
      number(
        `The bar needs ${seconds} s for 20 swings. How long is one period?`,
        seconds / 20,
        "s",
        `$${seconds}/20 = ${tidy(seconds / 20, 3)}$ s.`,
      ),
      number(
        `G lies ${h} m below the pivot, and 20 swings take ${time} s. How big is the radius of gyration k? Take g = 9.81 m/s².`,
        k,
        "m",
        `$T = ${tidy(period, 3)}$ s, so $\\left(\\dfrac{T}{2\\pi}\\right)^2 gh = ${tidy(both, 4)}$. Minus $h^2 = ${tidy(h * h, 4)}$ this is $k^2 = ${tidy(k * k, 4)}$, and $k = ${tidy(k, 3)}$ m.`,
        3,
      ),
      number(
        `A bar of 1 m weighs ${rod} kg, and its pivot is at its end. A mass of ${mass} kg is clamped ${y} m from the pivot. How far is G from the pivot?`,
        middle,
        "m",
        `The middle of the bar is 0.5 m away. $h = \\dfrac{${rod} \\times 0.5 + ${mass} \\times ${y}}{${tidy(rod + mass, 1)}} = ${tidy(middle, 3)}$ m.`,
      ),
      number(
        `A body of ${body} kg has a radius of gyration of ${radius} m. How big is its moment of inertia about G?`,
        body * radius ** 2,
        "kg m²",
        `$I = mk^2 = ${body} \\times ${radius}^2 = ${tidy(body * radius ** 2, 4)}$ kg m².`,
      ),
      number(
        `For a bar, k = ${near} m and h = ${deep} m. How big is its radius of gyration about the pivot?`,
        about,
        "m",
        `$\\sqrt{${near}^2 + ${deep}^2} = ${tidy(about, 3)}$ m.`,
      ),
      choice(
        rand,
        "You measured h, and then somebody moves the mass closer to the end. What do you have to do?",
        [
          "Balance the bar again and measure h again",
          "Nothing, because h belongs to the bar",
          "Only time the swings again",
          "Only weigh the bar again",
        ],
        "The mass takes G with it. So h changes, and the period and k change too.",
      ),
      order(
        rand,
        "Put the work for one place of the mass in order.",
        [
          "Clamp the mass at its distance",
          "Balance the bar on the knife edge",
          "Measure from the pivot hole to G",
          "Hang the bar on the pivot and let it swing a little",
          "Time 20 swings",
          "Work out the period, and then k",
        ],
        "G only stays where it is once the mass is clamped. The period and h are both needed for k.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the centre of gravity?",
      say: "The point where the whole weight of a body seems to act. Held there, the body stays in balance.",
    },
    {
      ask: "What is the radius of gyration?",
      say: "The distance from the axis at which the whole mass would have to sit to give the same moment of inertia.",
    },
    {
      ask: "How did you find G?",
      say: "By balancing the bar on a knife edge. When it stays level, G is right above the edge.",
    },
    {
      ask: "Why do you time twenty swings and not one?",
      say: "The error of starting and stopping the watch is always about the same. Over twenty swings, only one twentieth of it is left in the period.",
    },
    {
      ask: "Why must the angle be small?",
      say: "The formula takes the sine of the angle as the angle itself. That is only nearly true for a few degrees. A wide swing takes longer.",
    },
    {
      ask: "Does the period depend on the mass of the bar?",
      say: "Not on the mass alone. It stands in the weight and in the inertia, and it cancels. Where the mass sits does matter.",
    },
    {
      ask: "What does the parallel axis theorem say here?",
      say: "The moment of inertia about the pivot is the one about G, plus the mass times h squared.",
    },
    {
      ask: "What happens if the pivot goes through G?",
      say: "Then h is zero, and nothing pulls the bar back. It stays in any position and does not swing.",
    },
    {
      ask: "What happens to k when you clamp the mass near G?",
      say: "It gets smaller, because more of the whole mass then lies close to G.",
    },
    {
      ask: "Is a compound pendulum the same as a simple pendulum?",
      say: "No. In a simple pendulum all the mass sits in one point on a thread. Here the mass is spread, so its own inertia about G counts too.",
    },
    {
      ask: "Which errors do you expect?",
      say: "Friction in the pivot, a swing that is too wide, a wrong count of the swings, and an h that was not measured from the pivot.",
    },
  ],
};
export default lesson;
