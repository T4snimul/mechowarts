import { dot, graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  drop,
  field,
  num,
  slope,
  sum,
  times,
  type Frame,
} from "./parts-math1227-c";

const tea: Frame = { at: [80, 50, 530, 300], x: [0, 40], y: [0, 100] };
const teaRate = (t: number, T: number) => -0.07 * (T - 30);
const teaFrom = (start: number) => (t: number) =>
  30 + (start - 30) * Math.exp(-0.07 * t);

const bowls: Frame = { at: [80, 40, 520, 330], x: [-3, 3], y: [-4, 4] };
const roots: Frame = { at: [80, 40, 520, 330], x: [-3, 3], y: [-3, 7] };
const growth: Frame = { at: [100, 40, 510, 310], x: [0, 3.3], y: [0, 9] };

const lesson: Lesson = {
  id: "ode-first-ideas",
  course: "Math 1227",
  title: "Differential equations: order, degree and separating",
  topics: ["First order differential equations-exact"],
  asked:
    "Seven finals and two class tests ask you to form an equation from a family of curves, for 2 to 4 marks. Five finals give an equation that can be separated, for 3 to 6 marks.",
  recap: "write",
  stages: {
    cool: {
      label:
        "The temperature of a cup of tea against time. It falls from 90 degrees, fast at first and then slowly, towards the 30 degrees of the room.",
      draw: [
        graph({
          ...tea,
          xName: "t",
          yName: "T",
          xMarks: [10, 20, 30],
          yMarks: [30, 90],
          curves: [
            { f: () => 30, dashed: true, part: "room" },
            { f: teaFrom(90), tone: "action", part: "hot" },
          ],
        }),
        text(345, 180, "tea", { part: "hot", tone: "action" }),
        text(500, 300, "room", { part: "room" }),
      ],
    },
    field: {
      label:
        "The same axes, full of short strokes that show the slope at each point. Three cooling or warming curves follow the strokes, each from another start.",
      draw: [
        field(tea, teaRate, [14, 9], { tone: "soft", part: "field" }),
        graph({
          ...tea,
          xName: "t",
          yName: "T",
          yMarks: [30, 90],
          curves: [
            { f: teaFrom(90), tone: "action", part: "one" },
            { f: teaFrom(62), part: "others" },
            { f: teaFrom(4), part: "others" },
          ],
        }),
      ],
    },
    order: {
      head: ["Equation", "Order", "Degree"],
      rows: [
        ["${y'' + 5(y')^3 = x}$", "2", "1"],
        ["${(y')^2 + y = \\sin x}$", "1", "2"],
        ["${(1 + y')^{3/2} = y''}$", "2", "2 (squared)"],
      ],
    },
    bowls: {
      label:
        "The parabolas y equals c x squared for several values of c. All pass through the origin. At one point the tangent is drawn.",
      draw: [
        graph({
          ...bowls,
          xName: "x",
          yName: "y",
          curves: [-1.8, -0.7, -0.25, 0.25, 0.7, 1.8].map((c) => ({
            f: (x: number) => c * x * x,
            part: "family",
          })),
        }),
        path(slope(bowls, [1.6, 0.7 * 1.6 ** 2], 2 * 0.7 * 1.6, 75), {
          part: "tangent",
          tone: "action",
        }),
        dot(...placeIn(bowls)(1.6, 0.7 * 1.6 ** 2), {
          part: "tangent",
          tone: "action",
        }),
      ],
    },
    form: {
      steps: [
        "$y = Ax + \\dfrac{B}{x}$ has two constants",
        "$y' = A - \\dfrac{B}{x^2}$ and ${y'' = \\dfrac{2B}{x^3}}$",
        "$B = \\dfrac{x^3y''}{2}$ and ${A = y' + \\dfrac{xy''}{2}}$",
        "Put them in: ${x^2y'' + xy' - y = 0}$",
      ],
    },
    separate: {
      steps: [
        "${\\dfrac{dy}{y} = \\dfrac{x\\,dx}{1 + x^2}}$",
        "${\\ln y = \\tfrac12\\ln(1 + x^2) + \\ln c}$",
        "${\\ln y = \\ln\\left(c\\sqrt{1 + x^2}\\right)}$",
        "$y = c\\sqrt{1 + x^2}$",
      ],
    },
    roots: {
      label:
        "The family y equals c times the root of one plus x squared. The curve with c equal to two passes through the point two on the y axis.",
      draw: [
        graph({
          ...roots,
          xName: "x",
          yName: "y",
          xMarks: [1, 2],
          curves: [
            ...[-0.9, 0.5, 1, 3.2].map((c) => ({
              f: (x: number) => c * Math.sqrt(1 + x * x),
              part: "family",
            })),
            {
              f: (x: number) => 2 * Math.sqrt(1 + x * x),
              part: "start",
              tone: "action" as const,
            },
          ],
        }),
        dot(...placeIn(roots)(0, 2), { part: "start", tone: "action" }),
        text(326, 183, "2", { part: "start", at: "end", tone: "action" }),
        text(560, 153, "c = 2", { part: "start", tone: "action" }),
      ],
    },
    growth: {
      label:
        "A quantity that grows in proportion to itself. After the time capital T it has doubled, after two T it is four times as big, and after three T eight times.",
      draw: [
        ...[1, 2, 3].map((n) => drop(growth, n, 2 ** n, { part: "double" })),
        graph({
          ...growth,
          xName: "t",
          yName: "N",
          xMarks: [
            [1, "T"],
            [2, "2T"],
            [3, "3T"],
          ],
          yMarks: [
            [1, "N_0"],
            [2, "2N_0"],
            [4, "4N_0"],
            [8, "8N_0"],
          ],
          curves: [{ f: (x) => 2 ** x, tone: "action", part: "curve" }],
        }),
      ],
    },
    uses: {
      head: ["Where", "Its law"],
      rows: [
        ["Cooling", "${T' = -k(T - T_r)}$"],
        ["Growth and decay", "$N' = kN$"],
        ["A swinging mass", "$my'' = -ky$"],
        ["A coil and a resistor", "$Li' + Ri = E$"],
      ],
    },
    write: {
      steps: [
        "Define it: an equation with derivatives of an unknown function",
        "$n$ constants: differentiate $n$ times, then remove them",
        "To solve: all $y$ on one side, all $x$ on the other, and integrate",
        "Logarithms on both sides: write the constant as $\\ln c$",
        "Use the start value to find $c$",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A law for the change",
      lines: [
        {
          say: "Hot tea cools fast at first. When it is nearly as cold as the room, it cools slowly.",
          cue: "cool:hot,room",
        },
        {
          say: "So how fast it cools depends on how hot it is now. A law like this has a derivative in it.",
          cue: "cool:hot",
          formula: "\\dfrac{dT}{dt} = -k(T - 30)",
        },
        {
          say: "An equation that contains derivatives of an unknown function is a differential equation.",
          text: "An equation that contains derivatives of an unknown function is a **differential equation**.",
          cue: "cool",
        },
        {
          say: "It gives a slope at every point. A solution is a curve that follows these slopes.",
          cue: "field:field,one",
        },
        {
          say: "Each start gives another curve. So the general solution is a whole family.",
          text: "Each start gives another curve. So the **general solution** is a whole family.",
          cue: "field:one,others",
        },
      ],
    },
    {
      id: "order",
      title: "Order and degree",
      lines: [
        {
          say: "The order is that of the highest derivative. Here it is y double prime, so the order is two.",
          text: "The **order** is that of the highest derivative. Here it is $y''$, so the order is 2.",
          cue: "order:1",
        },
        {
          say: "The degree is the power of this highest derivative. The powers of lower ones don't count.",
          text: "The **degree** is the power of this highest derivative. The powers of lower ones don't count.",
          cue: "order:2",
        },
        {
          say: "But first get rid of roots and broken powers. Here you have to square both sides.",
          cue: "order:3",
        },
      ],
      stop: {
        question:
          "What are the order and the degree of $y'' = \\sqrt{y + (y')^4}$?",
        say: "Look at this equation. What are its order and its degree?",
        choices: [
          "Order 2, degree 2",
          "Order 2, degree 1",
          "Order 2, degree 4",
          "Order 4, degree 2",
        ],
        answer: 0,
        because:
          "Square it to remove the root: $(y'')^2 = y + (y')^4$. The highest derivative is $y''$, and now it stands squared. The fourth power belongs to $y'$.",
      },
    },
    {
      id: "form",
      title: "From the family to the equation",
      lines: [
        {
          say: "Now the other way round. These parabolas are a family with one constant, c.",
          text: "Now the other way round. These parabolas are a family with one constant, $c$.",
          cue: "bowls:family",
          formula: "y = cx^2",
        },
        {
          say: "Differentiate once, and use both lines to remove c. The rest is true for every curve of the family.",
          text: "Differentiate once, and use both lines to remove $c$. The rest is true for every curve of the family.",
          cue: "bowls:family,tangent",
          formula: "y' = 2cx \\;\\Rightarrow\\; xy' = 2y",
        },
        {
          say: "Two constants need two derivatives. In general, the order is the number of constants.",
          cue: "form:2",
          formula: "",
        },
        {
          say: "Solve for the constants, and put them into the first line. In the answer no constant may be left.",
          cue: "form:4",
        },
      ],
    },
    {
      id: "separate",
      title: "Separate and integrate",
      lines: [
        {
          say: "To solve this one, bring everything with y to one side, and everything with x to the other.",
          text: "To solve this one, bring everything with $y$ to one side, and everything with $x$ to the other.",
          cue: "separate:1",
          formula: "(1 + x^2)\\dfrac{dy}{dx} = xy",
        },
        {
          say: "Integrate both sides. When logarithms come out, call the constant ln c. Then they join into one.",
          text: "Integrate both sides. When logarithms come out, call the constant $\\ln c$. Then they join into one.",
          cue: "separate:3",
        },
        {
          say: "Take the logarithm away on both sides. This is the general solution.",
          cue: "separate:4",
        },
        {
          say: "A start value picks one curve. If y is two at x zero, then c is two.",
          text: "A start value picks one curve. If $y(0) = 2$, then $c = 2$.",
          cue: "roots:start",
          formula: "y = 2\\sqrt{1 + x^2}",
        },
      ],
      stop: {
        question:
          "What is the general solution of $\\dfrac{dy}{dx} = y\\cos x$?",
        say: "The slope is y times the cosine of x. What is the general solution?",
        choices: [
          "$y = e^{\\sin x} + c$",
          "$y = c\\,e^{\\sin x}$",
          "$y = c\\,e^{\\cos x}$",
          "$y = c\\sin x$",
        ],
        answer: 1,
        because:
          "$\\dfrac{dy}{y} = \\cos x\\,dx$ gives $\\ln y = \\sin x + \\ln c$. The constant becomes a factor. It is not added at the end.",
      },
    },
    {
      id: "growth",
      title: "Growth",
      lines: [
        {
          say: "People and bacteria grow in proportion to how many there are. Separate, and you get an exponential.",
          cue: "growth:curve",
          formula: "\\dfrac{dN}{dt} = kN \\;\\Rightarrow\\; N = N_0e^{kt}",
        },
        {
          say: "It doubles again and again in the same time. So this time gives you k.",
          text: "It doubles again and again in the same time. So this time gives you $k$.",
          cue: "growth:double,curve",
          formula: "k = \\dfrac{\\ln 2}{T}",
        },
        {
          say: "Finals also ask where such equations are used. Give three places, each with its law.",
          cue: "uses",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "To form an equation, differentiate once for each constant, and remove them all.",
          cue: "write:2",
        },
        {
          say: "To solve one, separate the variables and integrate both sides.",
          cue: "write:3",
        },
        {
          say: "Choose ln c when logarithms appear, and use the start value at the end.",
          text: "Choose $\\ln c$ when logarithms appear, and use the start value at the end.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const root = rand.of([2, 3]);
    const high = rand.of([4, 5]);
    const n = rand.of([3, 4, 5]);
    const [a, k, x, y] = rand.of([
      [3, 1, 4, 5],
      [2, 3, 2, 4],
      [1, 2, 2, 3],
      [5, 1, 12, 13],
    ]);
    const years = rand.of([12, 20, 35]);
    const more = rand.of([5, 6, 10]);
    const until = (years * Math.log(more)) / Math.log(2);
    const [room, start] = rand.of([
      [20, 100],
      [25, 85],
      [30, 90],
    ]);
    const half = (room + start) / 2;
    const wait = rand.of([5, 8, 10]);
    const last = room + (start - room) / 8;
    return [
      number(
        `What is the degree of $y'' = ${root === 2 ? "\\sqrt" : "\\sqrt[3]"}{1 + (y')^${high}}$?`,
        root,
        "",
        `Raise both sides to the power ${root}: $(y'')^${root} = 1 + (y')^${high}$. The power of the highest derivative, $y''$, is ${root}.`,
      ),
      choice(
        rand,
        `$C$ is an arbitrary constant. Which differential equation belongs to the family $y = Cx^${n}$?`,
        [
          `$xy' = ${n}y$`,
          `$y' = ${n}x^{${n - 1}}$`,
          `$y' = ${n}Cx^{${n - 1}}$`,
          `$xy' = y^${n}$`,
        ],
        `$y' = ${n}Cx^{${n - 1}}$ still holds $C$. Multiply by $x$: $xy' = ${n}Cx^${n} = ${n}y$. Now the constant is gone.`,
      ),
      sort(
        rand,
        "How often do you have to differentiate, to remove all the constants?",
        {
          Once: ["$y = Cx + C^2$", "$x^2 + y^2 = C$"],
          Twice: ["$y = A\\cos 3x + B\\sin 3x$", "$y = A\\ln x + B$"],
          "Three times": ["$y = Ax^2 + Bx + C$"],
        },
        "Once for each arbitrary constant. In $y = Cx + C^2$ the same constant stands twice, so once is enough.",
      ),
      number(
        `$\\dfrac{dy}{dx} = \\dfrac{${times(k)}x}{y}$, and $y(0) = ${a}$ with $y > 0$. How big is $y(${x})$?`,
        y,
        "",
        `Separate: $y\\,dy = ${times(k)}x\\,dx$, so $y^2 = ${times(k)}x^2 + c$. The start gives $c = ${a * a}$. At $x = ${x}$: $y^2 = ${y * y}$.`,
      ),
      number(
        `A colony of bacteria grows in proportion to its size, and doubles in ${years} minutes. After how many minutes is it ${more} times as big as at the start?`,
        until,
        "min",
        `$k = \\dfrac{\\ln 2}{${years}}$, and $e^{kt} = ${more}$. So $t = ${years}\\cdot\\dfrac{\\ln ${more}}{\\ln 2} \\approx ${num(until, 1)}$ minutes.`,
      ),
      number(
        `Soup cools from ${start} °C to ${half} °C in ${wait} minutes, in a room of ${room} °C. How hot is it after ${3 * wait} minutes?`,
        last,
        "°C",
        `The difference to the room halves in ${wait} minutes, from ${start - room} to ${(start - room) / 2} degrees. After three such times it is $\\dfrac{${start - room}}{8} = ${num((start - room) / 8)}$ degrees. Add the ${room} of the room.`,
      ),
      order(
        rand,
        "Solve $x^2\\,dy = y\\,dx$ with $y(1) = 3$. What comes first?",
        [
          "Divide by $x^2y$, so that each side has one variable",
          "Integrate: ${\\ln y = -\\dfrac1x + \\ln c}$",
          "Write it without logarithms: $y = c\\,e^{-1/x}$",
          "Put in $x = 1$ and $y = 3$: $c = 3e$",
          "Write the particular solution: $y = 3e^{1 - 1/x}$",
        ],
        "The start value comes in only when the general solution is there.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q] = rand.of([
        [2, -3],
        [1, 4],
        [-1, 3],
        [-2, 5],
      ]);
      return {
        ask: `What is a differential equation? Give one example. Form the differential equation of the family $y = a\\,e^{${times(p)}x} + b\\,e^{${times(q)}x}$, where $a$ and $b$ are parameters.`,
        guide: [
          [
            1,
            "An equation that contains derivatives of an unknown function, with an example such as $\\dfrac{dN}{dt} = kN$",
          ],
          [
            1,
            `$y' = ${sum([p, `a\\,e^{${times(p)}x}`], [q, `b\\,e^{${times(q)}x}`])}$ and $y'' = ${sum([p * p, `a\\,e^{${times(p)}x}`], [q * q, `b\\,e^{${times(q)}x}`])}$`,
          ],
          [
            1,
            `Remove $a$: $${sum([1, "y'"], [-p, "y"])} = ${times(q - p)}b\\,e^{${times(q)}x}$ and $${sum([1, "y''"], [-p, "y'"])} = ${q * (q - p)}b\\,e^{${times(q)}x}$`,
          ],
          [
            1,
            `Remove $b$: the second is ${num(q).replace("-", "−")} times the first, so $${sum([1, "y''"], [-(p + q), "y'"], [p * q, "y"])} = 0$`,
          ],
        ],
      };
    },
    (rand) => {
      const V = rand.of([40, 60, 70]);
      const t = rand.of([3, 4]);
      const v = V * Math.tanh((9.8 * t) / V);
      const shown = num((9.8 * t) / V, 3);
      return {
        ask: `A body falls from rest. The air resists with a force proportional to the square of its speed $v$. Its greatest possible speed is $V = ${V}$ m/s. Show that $v = V\\tanh\\dfrac{gt}{V}$, and find the speed after ${t} seconds. Take $g = 9.8$ m/s².`,
        guide: [
          [1, "$m\\dfrac{dv}{dt} = mg - kv^2$"],
          [
            1,
            "At the greatest speed nothing changes: $mg = kV^2$, so ${\\dfrac{dv}{dt} = \\dfrac{g}{V^2}(V^2 - v^2)}$",
          ],
          [
            1,
            "Separate: ${\\displaystyle\\int\\dfrac{dv}{V^2 - v^2} = \\dfrac{gt}{V^2} + c}$",
          ],
          [
            1,
            "${\\dfrac1V\\tanh^{-1}\\dfrac vV = \\dfrac{gt}{V^2} + c}$, and $v = 0$ at $t = 0$ gives $c = 0$",
          ],
          [1, "$v = V\\tanh\\dfrac{gt}{V}$"],
          [1, `$v = ${V}\\tanh ${shown} \\approx ${num(v, 1)}$ m/s`],
        ],
      };
    },
  ],
  past: {
    test: [
      "8ac94eef-0987-4145-b2ea-7c404f31daa8",
      "9c22e32c-d9da-4aca-8e33-5e0627b89d37",
    ],
    final: [
      "59e40d96-e337-4eb2-8e39-ea7692e865d9",
      "baab18ca-a7c8-4948-b878-8baa5f9e641c",
      "430a33f6-5379-454d-b970-69f7a38e9242",
      "faa7a15c-a267-4724-af43-e1f52b99f10c",
      "8f81f18c-b258-4f4a-afbf-c4a3c48f0770",
      "a33c48f1-d76b-4b79-b68d-2f9f12eed44a",
    ],
  },
};
export default lesson;
