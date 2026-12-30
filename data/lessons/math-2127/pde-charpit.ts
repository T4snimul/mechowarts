import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fraction, space, times, type Frame, type Place } from "./parts-pde";

/** All p and q that fit pq = 4z at a point with z = 1. */
const frame: Frame = { at: [80, 50, 520, 310], x: [0, 6.2], y: [0, 5.2] };
const on = placeIn(frame);

const floor = space({ zero: [120, 190], unit: 98, turn: -14, above: 32 });
/** The surface z = (root(a) x + y / root(a) + b)^2 at `w` across its valley. */
const valley =
  (a: number, b: number) =>
  (along: number, w: number): Place => {
    const [gx, gy] = [Math.sqrt(a), 1 / Math.sqrt(a)];
    const size = Math.hypot(gx, gy);
    return [
      (-b / size + w) * (gx / size) + along * (gy / size),
      (-b / size + w) * (gy / size) - along * (gx / size),
      (size * w) ** 2,
    ];
  };
const net = (a: number, b: number, high: number, look: object) => {
  const place = valley(a, b);
  const wide = Math.sqrt(high) / Math.hypot(Math.sqrt(a), 1 / Math.sqrt(a));
  return [
    [-1.6, -0.8, 0, 0.8, 1.6].map((along) =>
      floor.curve((w) => place(along, w), -wide, wide, look),
    ),
    [-1, -0.6, 0, 0.6, 1].map((w) =>
      floor.line(place(-1.6, w * wide), place(1.6, w * wide), look),
    ),
  ];
};

const lesson: Lesson = {
  id: "pde-charpit",
  course: "Math 2127",
  title: "Charpit's method",
  topics: ["First order Linear and non-linear equations"],
  asked:
    "In six of the nine finals in our bank: 2017, 2018, 2019, 2022, 2023 and 2024. One equation gives 4 to 6 marks. In our bank, no class test asked for it by name.",
  recap: "write",
  stages: {
    tilt: {
      label:
        "A graph with p to the right and q upwards. The equation gives a falling curve, and every point on it fits. A second equation is a line through zero. It cuts the curve in one point. Another value of a gives another line, and another point.",
      draw: [
        graph({
          ...frame,
          xName: "p",
          yName: "q",
          curves: [{ f: (p) => 4 / p, from: 0.7, part: "curve" }],
        }),
        line(...on(0, 0), ...on(4.6, 4.6), { part: "line", tone: "action" }),
        line(...on(0, 0), ...on(6, 1.5), {
          part: "other",
          tone: "action",
          dashed: true,
        }),
        dot(...on(2, 2), { part: "point", tone: "action" }),
        dot(...on(4, 1), { part: "other", tone: "action" }),
        text(...on(1.75, 4.4), "pq = 4", { part: "curve" }),
        text(...on(5.45, 4.35), "p = aq", { part: "line", tone: "action" }),
        text(...on(5.35, 2.05), "other a", { part: "other", tone: "action" }),
      ],
    },
    five: {
      head: ["Above", "Below"],
      rows: [
        ["$dp$", "$F_x + p\\,F_z$"],
        ["$dq$", "$F_y + q\\,F_z$"],
        ["$dz$", "$-p\\,F_p - q\\,F_q$"],
        ["$dx$", "$-F_p$"],
        ["$dy$", "$-F_q$"],
      ],
    },
    solve: {
      steps: [
        "${F = pq - 4z}$",
        "${F_x = 0}$, ${F_y = 0}$, ${F_z = -4}$, ${F_p = q}$, ${F_q = p}$",
        "${\\dfrac{dp}{-4p} = \\dfrac{dq}{-4q} = \\dots}$",
        "${\\ln p = \\ln q + \\ln a}$, so ${p = aq}$",
      ],
    },
    back: {
      steps: [
        "${aq \\cdot q = 4z}$, so ${q = 2\\sqrt{\\dfrac za}}$ and ${p = 2\\sqrt{az}}$",
        "${dz = 2\\sqrt{az}\\,dx + 2\\sqrt{\\dfrac za}\\,dy}$",
        "${\\dfrac{dz}{2\\sqrt z} = \\sqrt a\\,dx + \\dfrac{dy}{\\sqrt a}}$",
        "${\\sqrt z = \\sqrt a\\,x + \\dfrac{y}{\\sqrt a} + b}$",
      ],
    },
    valley: {
      label:
        "Axes x and y on a floor. The complete integral is a long valley that touches the floor along a line. With other values of a and b, the valley stands somewhere else and has another direction.",
      draw: [
        floor.arrow([0, 0, 0], [3.6, 0, 0], { tone: "soft" }),
        floor.arrow([0, 0, 0], [0, 5, 0], { tone: "soft" }),
        text(floor.at([3.6, 0, 0])[0] - 26, floor.at([3.6, 0, 0])[1] - 6, "x"),
        text(floor.at([0, 5, 0])[0] + 18, floor.at([0, 5, 0])[1], "y"),
        net(1, -2.8, 1.8, { part: "one", tone: "action" }),
        net(0.5, -6.2, 1.8, { part: "more", only: true }),
      ],
    },
    pairs: {
      head: ["You find", "So"],
      rows: [
        ["0 below $dp$", "${p = a}$"],
        ["0 below $dq$", "${q = a}$"],
        ["${\\dfrac{dp}{kp} = \\dfrac{dq}{kq}}$", "${p = aq}$"],
        ["$dp$ and $dx$, only with $p$ and $x$", "integrate"],
        ["${p\\,dp + q\\,dq = 0}$", "${p^2 + q^2 = a}$"],
      ],
    },
    write: {
      steps: [
        "${F(x, y, z, p, q) = 0}$, and its five derivatives",
        "Charpit's auxiliary equations",
        "The easiest pair with $p$ or $q$. It gives $a$",
        "Solve for $p$ and $q$",
        "${dz = p\\,dx + q\\,dy}$. Integrate. It gives $b$",
      ],
    },
  },
  scenes: [
    {
      id: "two",
      title: "One equation, two unknowns",
      lines: [
        {
          say: "Here p and q are multiplied. So the equation is not linear, and Lagrange's method does not work.",
          text: "Here $p$ and $q$ are multiplied. So the equation is not linear, and Lagrange's method does not work.",
          cue: "tilt:curve",
          formula: "pq = 4z",
        },
        {
          say: "If you knew p and q, the rest would be easy. You would only have to integrate this.",
          text: "If you knew $p$ and $q$, the rest would be easy. You would only have to integrate this.",
          cue: "tilt:curve",
          formula: "dz = p\\,dx + q\\,dy",
        },
        {
          say: "But at a point where z is one, every pair on this curve fits. One equation can't fix two unknowns.",
          text: "But at a point where $z = 1$, every pair on this curve fits. One equation can't fix two unknowns.",
          cue: "tilt:curve",
        },
        {
          say: "So Charpit looks for a second equation, with a free constant a. Both together give one point, and so p and q.",
          text: "So Charpit looks for a second equation, with a free constant $a$. Both together give one point, and so $p$ and $q$.",
          cue: "tilt:curve,line,point",
        },
        {
          say: "Another value of the constant gives another point, and later another surface.",
          cue: "tilt:curve,other",
        },
      ],
    },
    {
      id: "five",
      title: "Five equal fractions",
      lines: [
        {
          say: "Bring everything to one side, and call it F. Then five fractions are equal. They are Charpit's auxiliary equations.",
          text: "Bring everything to one side, and call it $F$. Then five fractions are equal. They are **Charpit's auxiliary equations**.",
          cue: "five",
          formula: "F(x, y, z, p, q) = 0",
        },
        {
          say: "Below d x stands minus F p, and below d y minus F q. Below d z stands p times the first, plus q times the second.",
          text: "Below $dx$ stands $-F_p$, and below $dy$ stands $-F_q$. Below $dz$ stands $p$ times the first, plus $q$ times the second.",
          cue: "five",
        },
        {
          say: "Now our equation. Write all five derivatives down first. While you take one, the other four letters are constants.",
          cue: "solve:2",
          formula: "",
        },
        {
          say: "You never need all five fractions. Take two that are easy, and that hold p or q.",
          text: "You never need all five fractions. Take two that are easy, and that hold $p$ or $q$.",
          cue: "solve:3",
        },
        {
          say: "Integrate them, and you have the second equation. The ratio of p to q is the constant a.",
          text: "Integrate them, and you have the second equation. The ratio of $p$ to $q$ is the constant $a$.",
          cue: "solve:4",
        },
      ],
      stop: {
        question: "$F = p^2 + yq - z$. What do the fractions give at once?",
        say: "Look at this F. What do the fractions give at once?",
        choices: ["$p = a$", "$q = a$", "$p = aq$", "$z = a$"],
        answer: 1,
        because:
          "Below $dq$ stands $F_y + q\\,F_z = q - q = 0$. So $dq = 0$. Below $dp$ stands $0 - p$, and that is not zero.",
      },
    },
    {
      id: "back",
      title: "From p and q to z",
      lines: [
        {
          say: "Put the second equation into the first one. Now you know both p and q.",
          text: "Put the second equation into the first one. Now you know both $p$ and $q$.",
          cue: "back:1",
          formula: "pq = 4z, \\quad p = aq",
        },
        {
          say: "Put them into this line. Then bring everything with z to the left side.",
          text: "Put them into this line. Then bring everything with $z$ to the left side.",
          cue: "back:3",
          formula: "dz = p\\,dx + q\\,dy",
        },
        {
          say: "Integrate each part. A second constant b comes in.",
          text: "Integrate each part. A second constant $b$ comes in.",
          cue: "back:4",
          formula: "",
        },
        {
          say: "Two variables, two free constants: that is called the complete integral. Here it is a long valley.",
          text: "Two variables, two free constants: that is called the **complete integral**. Here it is a long valley.",
          cue: "valley:one",
          formula:
            "z = \\left(\\sqrt a\\,x + \\dfrac{y}{\\sqrt a} + b\\right)^2",
        },
        {
          say: "The constant a turns the valley, and b moves it. Every one of them solves the equation.",
          text: "The constant $a$ turns the valley, and $b$ moves it. Every one of them solves the equation.",
          cue: "valley:one,more",
        },
      ],
      stop: {
        question:
          "Somebody solves $F(x, y, z, p, q) = 0$ and finds $z = (x + y)^2 + c$, with one constant. Is it a complete integral?",
        say: "Somebody solves such an equation, and finds a surface with only one constant. Is it a complete integral?",
        choices: [
          "Yes, every solution is one",
          "Yes, if it fits the equation",
          "No, it needs a free function",
          "No, two constants are needed",
        ],
        answer: 3,
        because:
          "There are two independent variables, so a complete integral has two arbitrary constants. One comes from the pair of fractions, and one from the last integration.",
      },
    },
    {
      id: "pairs",
      title: "Which pair to take",
      lines: [
        {
          say: "Look below d p and d q first. A zero there gives you p or q at once.",
          text: "Look below $dp$ and $dq$ first. A zero there gives you $p$ or $q$ at once.",
          cue: "pairs:2",
          formula: "",
        },
        {
          say: "Is it the same factor with p and with q? Then p is a constant times q.",
          text: "Is it the same factor with $p$ and with $q$? Then $p$ is a constant times $q$.",
          cue: "pairs:3",
        },
        {
          say: "Or take d p with d x, if only p and x are left. The same works with q and y.",
          text: "Or take $dp$ with $dx$, if only $p$ and $x$ are left. The same works with $q$ and $y$.",
          cue: "pairs:4",
        },
        {
          say: "You may also use multipliers and sums, as with Lagrange. If this sum is zero, p squared plus q squared is constant.",
          text: "You may also use multipliers and sums, as with Lagrange. If this sum is zero, $p^2 + q^2$ is constant.",
          cue: "pairs:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write F, its five derivatives, and the auxiliary equations. That already earns marks.",
          text: "Write $F$, its five derivatives, and the auxiliary equations. That already earns marks.",
          cue: "write:2",
        },
        {
          say: "Say which pair you take, and integrate it.",
          cue: "write:3",
        },
        {
          say: "Find p and q from both equations. Put them into d z, and integrate.",
          text: "Find $p$ and $q$ from both equations. Put them into $dz$, and integrate.",
          cue: "write:5",
        },
        {
          say: "If you have time, find p and q of your result, and put them into the first equation.",
          text: "If you have time, find $p$ and $q$ of your result, and put them into the first equation.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 3, 5]);
    const [equation, right, below] = rand.of([
      [
        `p^2 + ${k}yq = ${k}z`,
        "$q = a$",
        `Below $dq$ stands $${k}q - ${k}q = 0$`,
      ],
      [
        `q^2 + ${k}xp = ${k}z`,
        "$p = a$",
        `Below $dp$ stands $${k}p - ${k}p = 0$`,
      ],
      [
        `pq = ${k}z`,
        "$p = aq$",
        `Below $dp$ stands $-${k}p$, and below $dq$ stands $-${k}q$`,
      ],
    ]);
    const [p0, q0] = rand.of([
      [1, 3],
      [2, 1],
      [2, 3],
    ]);
    const [c, a, z, q1] = rand.of([
      [9, 4, 4, 3],
      [2, 2, 9, 3],
      [3, 3, 4, 2],
      [8, 2, 4, 4],
    ]);
    const m = rand.of([1, 2, 3]);
    const mx = times(m, "x");
    return [
      sort(
        rand,
        "Which method does each equation need?",
        {
          Lagrange: ["$x^2p + y^2q = z$", "$yp - xq = z^2$"],
          Charpit: ["$p^2 + q^2 = z$", "$pq = xy$", "$p + q = pq$"],
        },
        "Lagrange needs $p$ and $q$ in the first power, and not multiplied. What stands before them does not matter.",
      ),
      choice(
        rand,
        `$${equation}$. What do Charpit's fractions give?`,
        [
          right,
          ...["$p = a$", "$q = a$", "$p = aq$", "$pq = a$"].filter(
            (one) => one !== right,
          ),
        ],
        `${below}. So ${right}.`,
      ),
      number(
        `$F = p^2 + q^2 - ${k}z$. What stands below $dz$ in Charpit's equations, if $p = ${p0}$ and $q = ${q0}$?`,
        -2 * (p0 * p0 + q0 * q0),
        "",
        `$-pF_p - qF_q = -2p^2 - 2q^2 = -${2 * p0 * p0} - ${2 * q0 * q0} = -${2 * (p0 * p0 + q0 * q0)}$.`,
      ),
      number(
        `$pq = ${c}z$, and Charpit's fractions gave $p = ${a}q$. How big is $p$ at a point with $z = ${z}$? Both are positive.`,
        a * q1,
        "",
        `$${a}q^2 = ${c * z}$, so $q = ${q1}$ and $p = ${a} \\cdot ${q1} = ${a * q1}$.`,
      ),
      choice(
        rand,
        `$p^2 + ${4 * m * m}yq = ${4 * m * m}z$ gives $q = a$. Which one is its complete integral?`,
        [
          `$z = ay + (${mx} + b)^2$`,
          `$z = ax + (${times(m, "y")} + b)^2$`,
          `$z = ay + ${m === 1 ? "x^2" : `(${mx})^2`} + b$`,
          `$z = ay + ${mx} + b$`,
        ],
        `$p = ${2 * m}\\sqrt{z - ay}$, so $\\dfrac{d(z - ay)}{2\\sqrt{z - ay}} = ${m === 1 ? "" : m}\\,dx$. That gives $\\sqrt{z - ay} = ${mx} + b$. The constant $b$ comes in before you square.`,
      ),
      order(
        rand,
        "Solve an equation with Charpit's method. What comes first?",
        [
          "Bring all terms to one side and call it $F$",
          "Find the five derivatives of $F$",
          "Write the auxiliary equations",
          "Integrate one easy pair, which gives $a$",
          "Solve for $p$ and $q$",
          "Integrate $dz = p\\,dx + q\\,dy$, which gives $b$",
        ],
        "The pair of fractions gives the second equation. Only then are $p$ and $q$ known.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([1, 2, 3]);
      const k = 4 * m * m;
      return {
        ask: `Find the complete integral of $p^2 + q^2 = ${k}z$ with Charpit's method.`,
        guide: [
          [
            1,
            `$F = p^2 + q^2 - ${k}z$: $F_x = F_y = 0$, $F_z = -${k}$, $F_p = 2p$, $F_q = 2q$`,
          ],
          [
            1,
            `$\\dfrac{dp}{-${k}p} = \\dfrac{dq}{-${k}q} = \\dfrac{dz}{-2p^2 - 2q^2} = \\dfrac{dx}{-2p} = \\dfrac{dy}{-2q}$`,
          ],
          [1, "First two: $\\dfrac{dp}{p} = \\dfrac{dq}{q}$, so $q = ap$"],
          [
            1,
            `$p^2(1 + a^2) = ${k}z$, so $p = ${2 * m}\\sqrt{\\dfrac{z}{1 + a^2}}$ and $q = ap$`,
          ],
          [
            1,
            `$dz = p\\,(dx + a\\,dy)$, so $\\sqrt{1 + a^2}\\,\\dfrac{dz}{2\\sqrt z} = ${m === 1 ? "" : m}\\,(dx + a\\,dy)$`,
          ],
          [
            1,
            `$\\sqrt{(1 + a^2)\\,z} = ${m === 1 ? "x + ay" : `${m}(x + ay)`} + b$, with the constants $a$ and $b$`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 4]);
      return {
        ask: `Solve $p^2 + ${k}x = q$ with Charpit's method.`,
        guide: [
          [
            1,
            `$F = p^2 + ${k}x - q$: $F_x = ${k}$, $F_y = F_z = 0$, $F_p = 2p$, $F_q = -1$`,
          ],
          [
            1,
            `$\\dfrac{dp}{${k}} = \\dfrac{dq}{0} = \\dfrac{dz}{-2p^2 + q} = \\dfrac{dx}{-2p} = \\dfrac{dy}{1}$`,
          ],
          [1, "$dq = 0$, so $q = a$"],
          [1, `$p = \\sqrt{a - ${k}x}$, with $+$ or $-$`],
          [
            1,
            `$dz = \\sqrt{a - ${k}x}\\,dx + a\\,dy$, so $z = -${fraction(2, 3 * k)}(a - ${k}x)^{3/2} + ay + b$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "7d4c939e-5c11-4725-b46f-3679e87e7561",
      "4dedffea-d438-42ea-8600-29b143bb125a",
      "843710c4-6d28-46b1-8621-c29d0cadc8c3",
      "487d4e87-f8e6-48f5-a3c9-e716775a7800",
      "3cdca80e-0bd4-462c-87dc-a661a672331b",
      "810509e5-669e-4418-a219-52eb9dc277e8",
    ],
  },
};
export default lesson;
