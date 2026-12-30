import { arrow, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy, times, type Frame } from "./parts-pde";

/** The cut at y = 0 through the planes of z = px + qy - p^2 - 2q^2. */
const cut: Frame = { at: [60, 40, 560, 330], x: [-4.3, 4.3], y: [-2.8, 4.6] };
const onCut = placeIn(cut);

/** A floor from above. z is the same along every line x + y/2 = c. */
const floor: Frame = { at: [100, 45, 468, 312], x: [0, 6], y: [0, 4] };
const onFloor = placeIn(floor);

const lesson: Lesson = {
  id: "pde-standard-forms",
  course: "Math 2127",
  title: "The four standard forms",
  topics: ["Standard forms"],
  asked:
    "In five of the nine finals in our bank, for 2 to 5 marks, and in the class test of 2026 for 7. Mostly it was $z = px + qy + f(p, q)$, with its complete and its singular integral.",
  recap: "write",
  stages: {
    forms: {
      head: ["Form", "Then"],
      rows: [
        ["I: ${f(p, q) = 0}$", "${p = a}$"],
        ["II: ${z = px + qy + f(p, q)}$", "${p = a}$, ${q = b}$"],
        ["III: ${f(p, q, z) = 0}$", "${u = x + ay}$"],
        ["IV: ${f_1(x, p) = f_2(y, q)}$", "both ${= a}$"],
      ],
    },
    one: {
      steps: [
        "${p^2 + q = 5}$",
        "${p = a}$, so ${q = 5 - a^2}$",
        "${z = ax + (5 - a^2)y + c}$",
      ],
    },
    touch: {
      label:
        "Many straight lines, one for each value of a. None of them goes into the space above a parabola, and each one touches it.",
      draw: [
        graph({
          ...cut,
          xName: "x",
          yName: "z",
          curves: [
            ...[-2, -1.5, -1, -0.5, 0, 0.5, 1.5, 2].map((a) => ({
              f: (x: number) => a * x - a * a,
              part: "lines",
              tone: "soft" as const,
            })),
            { f: (x) => x - 1, part: "lines one" },
            {
              f: (x) => (x * x) / 4,
              from: -4.2,
              to: 4.2,
              part: "curve",
              tone: "action",
            },
          ],
        }),
        text(...onCut(-1.35, 3.1), "z = x^2/4", {
          part: "curve",
          tone: "action",
        }),
        text(...onCut(-2.8, -2.5), "a = 1", { part: "one" }),
      ],
    },
    singular: {
      steps: [
        "${z = ax + by - a^2 - 2b^2}$",
        "By $a$: ${0 = x - 2a}$, so ${a = \\dfrac x2}$",
        "By $b$: ${0 = y - 4b}$, so ${b = \\dfrac y4}$",
        "Put in: ${z = \\dfrac{x^2}{4} + \\dfrac{y^2}{8}}$",
      ],
    },
    climb: {
      label:
        "The floor from above, with the axes x and y. Slanted parallel lines, and z is the same along each of them. An arrow u crosses them. z changes only in its direction.",
      draw: [
        graph({ ...floor, xName: "x", yName: "y" }),
        [1, 2, 3, 4, 5, 6].map((c) =>
          line(
            ...onFloor(c, 0),
            ...onFloor(Math.max(0, c - 2), Math.min(4, 2 * c)),
            { part: "same", tone: "soft" },
          ),
        ),
        arrow(...onFloor(0.9, 0.7), ...onFloor(4.9, 2.7), {
          part: "u",
          tone: "action",
        }),
        text(...onFloor(5.3, 2.85), "u", { part: "u", tone: "action" }),
      ],
    },
    third: {
      steps: [
        "${q^2 = zp}$, with ${u = x + ay}$",
        "${p = \\dfrac{dz}{du}}$ and ${q = a\\,\\dfrac{dz}{du}}$",
        "${a^2\\left(\\dfrac{dz}{du}\\right)^2 = z\\,\\dfrac{dz}{du}}$",
        "${\\dfrac{dz}{z} = \\dfrac{du}{a^2}}$",
        "${\\ln z = \\dfrac{x + ay}{a^2} + b}$",
      ],
    },
    fourth: {
      steps: [
        "${p - q = 3x^2 + 2y}$",
        "${p - 3x^2 = q + 2y = a}$",
        "${p = a + 3x^2}$, ${\\;q = a - 2y}$",
        "${z = ax + x^3 + ay - y^2 + b}$",
      ],
    },
    write: {
      steps: [
        "Name the form, and say why",
        "I and II: $a$ for $p$, and $b$ for $q$",
        "III: ${u = x + ay}$. IV: both sides ${= a}$",
        "Integrate. Two constants are left",
        "Singular: derivatives by $a$ and $b$ are 0",
      ],
    },
  },
  scenes: [
    {
      id: "four",
      title: "Four forms, and the easy one",
      lines: [
        {
          say: "Charpit's method always works, but it is long. For these four forms somebody did it once, and you can use the result.",
          cue: "forms",
        },
        {
          say: "In form one there are only p and q. Then Charpit's fractions say that both are constant.",
          text: "In form I there are only $p$ and $q$. Then Charpit's fractions say that both are constant.",
          cue: "forms:1",
        },
        {
          say: "So write a for p. The equation gives you q, and z is a plane.",
          text: "So write $a$ for $p$. The equation gives you $q$, and $z$ is a plane.",
          cue: "one:3",
        },
        {
          say: "Does x always stand beside p, and y beside q? Then the logarithms of x and y are new variables, and it is form one again.",
          text: "Does $x$ always stand beside $p$, and $y$ beside $q$? Then $\\ln x$ and $\\ln y$ are new variables, and it is form I again.",
          cue: "one:3",
          formula: "x\\,p = \\dfrac{\\partial z}{\\partial(\\ln x)}",
        },
      ],
    },
    {
      id: "clairaut",
      title: "Form II, and the singular integral",
      lines: [
        {
          say: "Exams ask for form two most. p stands with x, q stands with y, and the rest holds only p and q.",
          text: "Exams ask for form II most. $p$ stands with $x$, $q$ stands with $y$, and the rest holds only $p$ and $q$.",
          cue: "forms:2",
          formula: "z = px + qy - p^2 - 2q^2",
        },
        {
          say: "Put a for p and b for q, and you are done. This is the complete integral.",
          text: "Put $a$ for $p$ and $b$ for $q$, and you are done. This is the **complete integral**.",
          cue: "singular:1",
          formula: "z = ax + by - a^2 - 2b^2",
        },
        {
          say: "Every a and b give one plane. Cut the planes where y and b are zero, and you see lines.",
          text: "Every $a$ and $b$ give one plane. Cut the planes where $y$ and $b$ are zero, and you see lines.",
          cue: "touch:lines,one",
          formula: "z = ax - a^2",
        },
        {
          say: "They leave a space free, and its edge is a curve. Every line touches it. It solves the equation too.",
          cue: "touch:curve,lines",
        },
        {
          say: "But no choice of a and b gives this curved surface. So it has its own name, the singular integral.",
          text: "But no choice of $a$ and $b$ gives this curved surface. So it has its own name, the **singular integral**.",
          cue: "touch:curve",
        },
        {
          say: "To find it, take the derivative by a, and by b, and set both to zero. Then put a and b back.",
          text: "To find it, take the derivative by $a$, and by $b$, and set both to zero. Then put $a$ and $b$ back.",
          cue: "singular:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "In form I, $z = ax + (5 - a^2)y + c$. Why is there no singular integral?",
        say: "In form one, the constants are a and c. Why is there no singular integral?",
        choices: [
          "The planes are all parallel",
          "The derivative by $c$ gives $0 = 1$",
          "The derivative by $a$ gives $0 = 0$",
          "$a$ has to be positive",
        ],
        answer: 1,
        because:
          "$c$ stands alone, so its derivative is 1. $0 = 1$ is never true, and so no surface touches all these planes. Write this line in your answer.",
      },
    },
    {
      id: "third",
      title: "Form III: no x and no y",
      lines: [
        {
          say: "In form three, x and y are missing. Then z climbs in one direction only. We call this direction u.",
          text: "In form III, $x$ and $y$ are missing. Then $z$ climbs in one direction only. We call this direction $u$.",
          cue: "climb:u,same",
          formula: "u = x + ay",
        },
        {
          say: "So p is the derivative by u, and q is the same times a.",
          text: "So $p$ is the derivative by $u$, and $q$ is the same times $a$.",
          cue: "third:2",
        },
        {
          say: "Now only u and z are left. It is an ordinary equation, and you can separate them.",
          text: "Now only $u$ and $z$ are left. It is an ordinary equation, and you can separate them.",
          cue: "third:4",
        },
        {
          say: "Integrate, and put x and y back for u.",
          text: "Integrate, and put $x + ay$ back for $u$.",
          cue: "third:5",
        },
      ],
      stop: {
        question: "What does $p^3 + 2q = z$ become with $u = x + ay$?",
        say: "What does this equation become with the new variable u?",
        choices: [
          "$\\left(\\dfrac{dz}{du}\\right)^3 + 2\\,\\dfrac{dz}{du} = z$",
          "$a^3\\left(\\dfrac{dz}{du}\\right)^3 + 2\\,\\dfrac{dz}{du} = z$",
          "$\\left(\\dfrac{dz}{du}\\right)^3 + 2a^3\\,\\dfrac{dz}{du} = z$",
          "$\\left(\\dfrac{dz}{du}\\right)^3 + 2a\\,\\dfrac{dz}{du} = z$",
        ],
        answer: 3,
        because:
          "$p$ becomes $\\dfrac{dz}{du}$, and $q$ becomes $a$ times that. There is one $a$ for each $q$.",
      },
    },
    {
      id: "fourth",
      title: "Form IV: two sides",
      lines: [
        {
          say: "In form four, z is missing. You can bring p and x to one side, and q and y to the other.",
          text: "In form IV, $z$ is missing. You can bring $p$ and $x$ to one side, and $q$ and $y$ to the other.",
          cue: "forms:4",
          formula: "",
        },
        {
          say: "The left side changes only with x, and the right side only with y. So both are the same constant, a.",
          text: "The left side changes only with $x$, and the right side only with $y$. So both are the same constant, $a$.",
          cue: "fourth:2",
        },
        {
          say: "That gives p and q. Integrate p by x, and q by y, and add them.",
          text: "That gives $p$ and $q$. Integrate $p$ by $x$, and $q$ by $y$, and add them.",
          cue: "fourth:4",
          formula: "dz = p\\,dx + q\\,dy",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First name the form, and say what you see: which letters are there, and which are missing.",
          cue: "write:1",
        },
        {
          say: "Forms one and two need only a and b. Form three needs u, and form four needs one constant for both sides.",
          text: "Forms I and II need only $a$ and $b$. Form III needs $u$, and form IV needs one constant for both sides.",
          cue: "write:3",
        },
        {
          say: "Check that your complete integral has two free constants.",
          cue: "write:4",
        },
        {
          say: "For the singular integral, set two derivatives to zero. If that can't be true, say that there is none.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 3, 4]);
    const [w, x, y] = rand.of([
      [2, 3, 4],
      [3, 6, 2],
      [4, 2, 6],
    ]);
    const [r, a, b] = rand.of([
      [5, 3, 4],
      [10, 6, 8],
      [13, 5, 12],
      [17, 8, 15],
    ]);
    const n = rand.of([2, 3, 5]);
    const [g, x4, y4, a4] = rand.of([
      [2, 3, 1, 2],
      [4, 2, 3, 1],
      [6, 1, 2, 3],
    ]);
    return [
      sort(
        rand,
        "Which standard form is it?",
        {
          I: ["$p^2 + q^2 = 7$"],
          II: ["$z = px + qy + pq^2$"],
          III: ["$p + q^2 = 2z$", "$z(p + q) = 1$"],
          IV: ["$p - x = q + y^2$", "$p^2 + x = q^2 - y$"],
        },
        "Look at what is missing. No $x$, $y$ and $z$: form I. No $x$ and $y$: form III. No $z$, and two sides: form IV. Form II has $px + qy$ in it.",
      ),
      choice(
        rand,
        `Which one is the complete integral of $z = px + qy + ${k}pq^2$?`,
        [
          `$z = ax + by + ${k}ab^2$`,
          `$z = ax + by + ${k}ab^2 + c$`,
          "$z = ax + by + c$",
          `$z = ay + bx + ${k}ab^2$`,
        ],
        "It is form II, so only $a$ goes in for $p$ and $b$ for $q$. A third constant $c$ would break the equation, because $z$ stands in it.",
      ),
      number(
        `Find the singular integral of $z = px + qy + ${w}pq$. How big is it at $x = ${x}$, $y = ${y}$?`,
        (-x * y) / w,
        "",
        `$0 = x + ${w}b$ and $0 = y + ${w}a$. Put in, this gives $z = -\\dfrac{xy}{${w}} = ${tidy((-x * y) / w)}$.`,
      ),
      number(
        `$p^2 + q^2 = ${r * r}$ has the solution $z = ax + by + c$. How big is $b$, if $a = ${a}$ and $b$ is positive?`,
        b,
        "",
        `$b = \\sqrt{${r * r} - a^2} = \\sqrt{${r * r} - ${a * a}} = ${b}$.`,
      ),
      choice(
        rand,
        `$p^2 + ${n}q = z$ is form III. What does it become with $u = x + ay$?`,
        [
          `$\\left(\\dfrac{dz}{du}\\right)^2 + ${n}a\\,\\dfrac{dz}{du} = z$`,
          `$\\left(\\dfrac{dz}{du}\\right)^2 + ${n}\\,\\dfrac{dz}{du} = z$`,
          `$a^2\\left(\\dfrac{dz}{du}\\right)^2 + ${n}\\,\\dfrac{dz}{du} = z$`,
          `$\\left(\\dfrac{dz}{du}\\right)^2 + ${n}a^2\\,\\dfrac{dz}{du} = z$`,
        ],
        "$p = \\dfrac{dz}{du}$ and $q = a\\,\\dfrac{dz}{du}$. Only $q$ brings an $a$, and here $q$ comes once.",
      ),
      number(
        `$p - q = ${g}x$ is form IV. Set $p - ${g}x = q = a$. How big is $z$ at $x = ${x4}$, $y = ${y4}$ for $a = ${a4}$ and $b = 0$?`,
        a4 * x4 + (g * x4 * x4) / 2 + a4 * y4,
        "",
        `$z = ax + ${times(g / 2, "x^2")} + ay + b = ${a4 * x4} + ${(g * x4 * x4) / 2} + ${a4 * y4} = ${a4 * x4 + (g * x4 * x4) / 2 + a4 * y4}$.`,
      ),
      order(
        rand,
        "Find the singular integral. What comes first?",
        [
          "Write the complete integral",
          "Differentiate it by $a$, and by $b$",
          "Set both derivatives equal to zero",
          "Solve for $a$ and $b$",
          "Put them into the complete integral",
        ],
        "$x$, $y$ and $z$ are constants while you differentiate by $a$ or $b$. At the end no constant is left.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [m, n] = rand.of([
        [2, 3],
        [1, 3],
        [3, 1],
        [2, 1],
      ]);
      return {
        ask: `Find the complete integral, and the singular integral if it exists, of $z = px + qy + ${times(m, "p^2")} + ${times(n, "q^2")}$.`,
        guide: [
          [
            1,
            "It has the form $z = px + qy + f(p, q)$. Charpit's fractions give $dp = 0$ and $dq = 0$, so $p = a$ and $q = b$",
          ],
          [
            1,
            `Complete integral: $z = ax + by + ${times(m, "a^2")} + ${times(n, "b^2")}$`,
          ],
          [1, `By $a$: $0 = x + ${2 * m}a$. By $b$: $0 = y + ${2 * n}b$`],
          [1, `So $a = -\\dfrac{x}{${2 * m}}$ and $b = -\\dfrac{y}{${2 * n}}$`],
          [
            1,
            `Singular integral: $z = -\\dfrac{x^2}{${4 * m}} - \\dfrac{y^2}{${4 * n}}$. It satisfies the equation`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 5]);
      return {
        ask: `Say which standard form $z^2(p^2 + q^2) = ${k * k}$ has, and solve it with this form.`,
        guide: [
          [1, "$x$ and $y$ are missing: form III, $f(p, q, z) = 0$"],
          [
            1,
            "$u = x + ay$, so $p = \\dfrac{dz}{du}$ and $q = a\\,\\dfrac{dz}{du}$",
          ],
          [1, `$z^2(1 + a^2)\\left(\\dfrac{dz}{du}\\right)^2 = ${k * k}$`],
          [1, `$\\sqrt{1 + a^2}\\;z\\,dz = ${k}\\,du$, with $+$ or $-$`],
          [1, `$\\sqrt{1 + a^2}\\;\\dfrac{z^2}{2} = ${k}u + b$`],
          [
            1,
            `$\\sqrt{1 + a^2}\\;\\dfrac{z^2}{2} = ${k}(x + ay) + b$, with the constants $a$ and $b$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["0cc3bf8f-da36-481d-9abf-8a1fa87dfa85"],
    final: [
      "ef8d23e1-c7b8-4ab2-8b32-8b66f07c3976",
      "05a563de-a8e6-4f83-9e61-da515ba1e576",
      "dea72112-ddff-4a37-8807-bdd7a6930045",
    ],
  },
};
export default lesson;
