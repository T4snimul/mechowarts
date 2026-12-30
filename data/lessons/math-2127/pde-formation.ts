import { text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { plus, space, tidy } from "./parts-pde";

/** Two round surfaces with the same equation. */
const left = space({ zero: [165, 300], unit: 130 });
const right = space({ zero: [500, 300], unit: 130 });
const hat = (r: number) => 0.95 + 0.85 * Math.cos(2.6 * r);
const cup = (r: number) => 0.35 + 1.3 * r * r;

/** A floor, with the same bowl in three places. */
const table = space({ zero: [330, 85], unit: 80, turn: 38, above: 32 });
const bowl = (r: number) => 1.3 * r * r;

const lesson: Lesson = {
  id: "pde-formation",
  course: "Math 2127",
  title: "Forming a PDE",
  topics: ["First order Linear and non-linear equations"],
  asked:
    "In eight of the nine finals in our bank, for 3 to 6 marks, and in the class tests of 2023 and 2026. Five of these finals ask for the equation that comes from $\\varphi(u, v) = 0$.",
  recap: "write",
  stages: {
    round: {
      label:
        "Two round surfaces over the floor. One is a cup, and one is a hat with a rim. A path runs around each of them at one height.",
      draw: [
        left.turned(cup, 1, [0, 0], { part: "one", tone: "soft" }),
        left.curve(
          (t) => [0.7 * Math.cos(t), 0.7 * Math.sin(t), cup(0.7)],
          0,
          2 * Math.PI,
          { part: "around", tone: "action", moves: true },
        ),
        text(165, 395, "one f", { part: "one" }),
        right.turned(hat, 1.15, [0, 0], { part: "other", tone: "soft" }),
        right.curve(
          (t) => [0.7 * Math.cos(t), 0.7 * Math.sin(t), hat(0.7)],
          0,
          2 * Math.PI,
          { part: "around", tone: "action", moves: true },
        ),
        text(500, 395, "another f", { part: "other" }),
      ],
    },
    names: {
      head: ["Short", "Means"],
      rows: [
        [
          "$p, \\; q$",
          "${\\dfrac{\\partial z}{\\partial x}, \\; \\dfrac{\\partial z}{\\partial y}}$",
        ],
        ["$r$", "${\\dfrac{\\partial^2 z}{\\partial x^2}}$"],
        ["$s$", "${\\dfrac{\\partial^2 z}{\\partial x\\,\\partial y}}$"],
        ["$t$", "${\\dfrac{\\partial^2 z}{\\partial y^2}}$"],
      ],
    },
    bowls: {
      label:
        "A floor with the axes x and y. The same bowl stands on it in three places. The lowest point of one bowl is at x = a and y = b.",
      draw: [
        table.arrow([0, 0, 0], [4.4, 0, 0]),
        table.arrow([0, 0, 0], [0, 4.4, 0]),
        text(table.at([4.4, 0, 0])[0] - 8, table.at([4.4, 0, 0])[1] + 26, "x"),
        text(table.at([0, 4.4, 0])[0] + 14, table.at([0, 4.4, 0])[1] + 22, "y"),
        table.turned(bowl, 0.8, [4, 1.8], { part: "more" }),
        table.turned(bowl, 0.8, [3, 4.6], { part: "more" }),
        table.turned(bowl, 0.8, [1.5, 2.6], { part: "bowl", tone: "action" }),
        table.line([1.5, 0, 0], [1.5, 2.6, 0], { part: "where", dashed: true }),
        table.line([0, 2.6, 0], [1.5, 2.6, 0], { part: "where", dashed: true }),
        text(
          table.at([1.5, 0, 0])[0] - 14,
          table.at([1.5, 0, 0])[1] - 24,
          "a",
          {
            part: "where",
          },
        ),
        text(
          table.at([0, 2.6, 0])[0] + 12,
          table.at([0, 2.6, 0])[1] - 26,
          "b",
          {
            part: "where",
          },
        ),
      ],
    },
    constants: {
      steps: [
        "${z = (x - a)^2 + (y - b)^2}$",
        "${p = 2(x - a)}$, ${\\;q = 2(y - b)}$",
        "${x - a = \\dfrac p2}$, ${\\;y - b = \\dfrac q2}$",
        "${z = \\dfrac{p^2}{4} + \\dfrac{q^2}{4}}$, so ${p^2 + q^2 = 4z}$",
      ],
    },
    function: {
      steps: [
        "${z = y\\,f(u)}$ with ${u = 2x + y^2}$",
        "By $x$: ${p = 2y\\,f'(u)}$",
        "By $y$: ${q = f(u) + 2y^2 f'(u)}$",
        "So ${f = \\dfrac zy}$ and ${f' = \\dfrac{p}{2y}}$",
        "${q = \\dfrac zy + y\\,p}$, so ${y\\,q - y^2 p = z}$",
      ],
    },
    phi: {
      steps: [
        "${u = x + y - z}$, ${\\;v = xy + z}$",
        "By $x$: ${\\varphi_u(1 - p) + \\varphi_v(y + p) = 0}$",
        "By $y$: ${\\varphi_u(1 - q) + \\varphi_v(x + q) = 0}$",
        "${\\begin{vmatrix} 1 - p & y + p \\\\ 1 - q & x + q \\end{vmatrix} = 0}$",
        "${(x + 1)p - (y + 1)q = x - y}$",
      ],
    },
    two: {
      steps: [
        "${z = f(y + 3x) + g(y - 3x)}$",
        "${r = 9f'' + 9g''}$",
        "${t = f'' + g''}$",
        "So ${r = 9t}$",
      ],
    },
    write: {
      steps: [
        "The definition, one example, and its order",
        "$p$ and $q$, by $x$ and by $y$",
        "Constants: solve for them, and put them in",
        "$f$: find $f$ and $f'$. $\\varphi(u, v)$: the determinant",
        "At the end: the equation, its order and degree",
      ],
    },
  },
  scenes: [
    {
      id: "round",
      title: "What all round bowls share",
      lines: [
        {
          say: "On a potter's wheel you can make any bowl you like. But whatever you do, it comes out round.",
          cue: "round:one,other",
          formula: "z = f(x^2 + y^2)",
        },
        {
          say: "Its height depends only on the distance from the middle. How it does that is free. So f is an arbitrary function.",
          text: "Its height $z$ depends only on the distance from the middle. How it does that is free. So $f$ is an **arbitrary function**.",
          cue: "round:one,other",
        },
        {
          say: "Now walk around the bowl. You never go up or down, for any f. Written with derivatives, it is this equation.",
          text: "Now walk around the bowl. You never go up or down, for any $f$. Written with derivatives, it is this equation.",
          cue: "round:around",
          formula: "y\\,p - x\\,q = 0",
        },
        {
          say: "It holds partial derivatives, by two variables. So it is called a partial differential equation.",
          text: "It holds partial derivatives, by two variables. So it is called a **partial differential equation**, or PDE.",
          cue: "names:1",
        },
        {
          say: "These are the short names. The highest derivative gives the order of an equation, and the power of that derivative gives the degree.",
          cue: "names",
        },
      ],
      stop: {
        question: "Which order and degree does $t^2 + q^3 = x$ have?",
        say: "Look at this equation. Which order, and which degree does it have?",
        choices: [
          "Order 2, degree 3",
          "Order 2, degree 2",
          "Order 1, degree 3",
          "Order 3, degree 2",
        ],
        answer: 1,
        because:
          "$t$ is the second derivative by $y$, and no derivative is higher. So the order is 2. Only the power of $t$ counts for the degree, and it is 2.",
      },
    },
    {
      id: "constants",
      title: "Two constants",
      lines: [
        {
          say: "This bowl can stand anywhere on the table. The numbers a and b say where.",
          text: "This bowl can stand anywhere on the table. The numbers $a$ and $b$ say where.",
          cue: "bowls:bowl,where",
          formula: "z = (x - a)^2 + (y - b)^2",
        },
        {
          say: "We want one equation for all these bowls, without a and b. To get rid of two numbers, you need two more equations.",
          text: "We want one equation for all these bowls, without $a$ and $b$. To get rid of two numbers, you need two more equations.",
          cue: "bowls:bowl,more",
        },
        {
          say: "So differentiate by x, and then by y. That gives p and q.",
          text: "So differentiate by $x$, and then by $y$. That gives $p$ and $q$.",
          cue: "constants:2",
          formula: "",
        },
        {
          say: "Each one gives you a bracket. Put both into the first line, and the two constants are gone.",
          cue: "constants:4",
        },
        {
          say: "With as many constants as variables, first order is enough. With more constants you also need second derivatives.",
          cue: "constants:4",
        },
      ],
    },
    {
      id: "function",
      title: "One function",
      lines: [
        {
          say: "Often a whole function is unknown. Call the inside of its bracket u.",
          text: "Often a whole function is unknown. Call the inside of its bracket $u$.",
          cue: "function:1",
        },
        {
          say: "Differentiate with the chain rule. By y it is a product too, so q has two parts.",
          text: "Differentiate with the chain rule. By $y$ it is a product too, so $q$ has two parts.",
          cue: "function:3",
        },
        {
          say: "The first line gives you f, and p gives you f prime. Put both into q, and the function is gone.",
          text: "The first line gives you $f$, and $p$ gives you $f'$. Put both into $q$, and the function is gone.",
          cue: "function:5",
        },
        {
          say: "If a question says verify, do the same. Find p and q, put them in, and show that both sides are equal.",
          text: "If a question says “verify”, do the same. Find $p$ and $q$, put them in, and show that both sides are equal.",
          cue: "function:5",
        },
      ],
      stop: {
        question: "Which PDE comes from $z = f(3x - 2y)$?",
        say: "Which partial differential equation comes from this function?",
        choices: [
          "$3p + 2q = 0$",
          "$3p - 2q = 0$",
          "$2p - 3q = 0$",
          "$2p + 3q = 0$",
        ],
        answer: 3,
        because:
          "$p = 3f'$ and $q = -2f'$. Then $2p = 6f'$ and $3q = -6f'$, so together they are zero.",
      },
    },
    {
      id: "phi",
      title: "The question that comes most",
      lines: [
        {
          say: "Here an arbitrary function phi ties two expressions together, u and v.",
          text: "Here an arbitrary function $\\varphi$ ties two expressions together, $u$ and $v$.",
          cue: "phi:1",
          formula: "\\varphi(u, v) = 0",
        },
        {
          say: "Differentiate by x, and by y. Don't forget that z changes too. So every z brings a p or a q.",
          text: "Differentiate by $x$, and by $y$. Don't forget that $z$ changes too. So every $z$ brings a $p$ or a $q$.",
          cue: "phi:3",
        },
        {
          say: "Both sums are zero, although the derivatives of phi are not. That works only if this determinant is zero.",
          text: "Both sums are zero, although $\\varphi_u$ and $\\varphi_v$ are not. That works only if this determinant is zero.",
          cue: "phi:4",
        },
        {
          say: "Multiply out. The two terms with p times q always cancel, and a linear equation is left.",
          text: "Multiply out. The two terms with $pq$ always cancel, and a linear equation is left.",
          cue: "phi:5",
          formula: "Pp + Qq = R",
        },
      ],
      stop: {
        question:
          "You multiplied out the determinant, and a term with $pq$ is left. What does it tell you?",
        say: "You multiplied out the determinant, and a term with p times q is left. What does it tell you?",
        choices: [
          "The equation is not linear",
          "It has the order 2",
          "One of the signs is wrong",
          "$\\varphi$ is not arbitrary",
        ],
        answer: 2,
        because:
          "$pq$ comes twice, with the same factor $u_zv_z$ and with opposite signs. So it always cancels. If it stays, look for a sign.",
      },
    },
    {
      id: "two",
      title: "Two functions",
      lines: [
        {
          say: "With two unknown functions, first derivatives are too few. Take the second ones, r and t.",
          text: "With two unknown functions, first derivatives are too few. Take the second ones, $r$ and $t$.",
          cue: "two:3",
        },
        {
          say: "The three comes out twice, so r is nine t. With i in its place you get minus one, and that is Laplace's equation.",
          text: "The 3 comes out twice, so $r = 9t$. With $i$ in its place you get $-1$, and $r + t = 0$ is **Laplace's equation**.",
          cue: "two:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Most questions begin with a definition. Write it with an example, and say its order.",
          cue: "write:1",
        },
        {
          say: "Then find p and q. Say by which variable you differentiate.",
          text: "Then find $p$ and $q$. Say by which variable you differentiate.",
          cue: "write:2",
        },
        {
          say: "Take the constants, or the function, out. For phi, show the determinant.",
          text: "Take the constants, or the function, out. For $\\varphi$, show the determinant.",
          cue: "write:4",
        },
        {
          say: "Finish with the equation, its order and its degree.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 3, 4]);
    const [x, y, p, q] = rand.of([
      [2, 1, 3, 4],
      [1, 3, 5, 2],
      [3, 2, 1, 6],
    ]);
    const [m, n] = rand.of([
      [2, 5],
      [4, 3],
      [5, 4],
    ]);
    const h = rand.of([2, 3, 5]);
    const [e, f] = rand.of([
      [2, 3],
      [3, 4],
      [2, 5],
    ]);
    const [power, x1, y1, z1, p1] = rand.of([
      [3, 2, 1, 4, 5],
      [4, 1, 2, 6, 8],
      [3, 1, 4, 8, 4],
    ]);
    return [
      choice(
        rand,
        `Which PDE comes from $z = f(${m}x + ${n}y)$?`,
        [
          `$${n}p - ${m}q = 0$`,
          `$${m}p - ${n}q = 0$`,
          `$${n}p + ${m}q = 0$`,
          `$${m}p + ${n}q = 0$`,
        ],
        `$p = ${m}f'$ and $q = ${n}f'$. So $${n}p$ and $${m}q$ are both $${m * n}f'$.`,
      ),
      number(
        `Take $a$ and $b$ out of $z = ax + by + ${k}ab$. How big is $z$ at $x = ${x}$, $y = ${y}$, if $p = ${p}$ and $q = ${q}$ there?`,
        p * x + q * y + k * p * q,
        "",
        `$p = a$ and $q = b$, so $z = px + qy + ${k}pq = ${p * x} + ${q * y} + ${k * p * q} = ${p * x + q * y + k * p * q}$.`,
      ),
      choice(
        rand,
        `Which PDE comes from $\\varphi(x + y + ${h}z, \\; xy) = 0$?`,
        [
          `$${h}xp - ${h}yq = y - x$`,
          `$${h}xp + ${h}yq = y - x$`,
          `$${h}yp - ${h}xq = y - x$`,
          `$${h}xp - ${h}yq = x - y$`,
        ],
        `The determinant is $(1 + ${h}p)\\,x - (1 + ${h}q)\\,y = 0$. There is no $z$ in $xy$, so its two entries are only $y$ and $x$.`,
      ),
      choice(
        rand,
        `Which order and degree does $r^${e} + p^${f} = xy$ have?`,
        [
          `Order 2, degree ${e}`,
          `Order 2, degree ${f}`,
          `Order 1, degree ${f}`,
          `Order ${e + 1}, degree ${f}`,
        ],
        `$r$ is a second derivative, and the highest one here. Its power is ${e}. The power of $p$ does not count.`,
      ),
      sort(
        rand,
        "Take out all constants or functions. Which order does the PDE have in general?",
        {
          "First order": [
            "$z = ax + by + a^2$",
            "$z = f(x^2 - y)$",
            "$\\varphi(x + z, \\; yz) = 0$",
          ],
          "Second order": [
            "$z = f(x + 2y) + g(x - 2y)$",
            "$z = ax + by + cxy$",
          ],
        },
        "Two constants or one function can go with $p$ and $q$ alone. Three constants or two functions need second derivatives too.",
      ),
      number(
        `$z = x^${power}\\,f\\left(\\dfrac yx\\right)$ gives a PDE without $f$. At $x = ${x1}$, $y = ${y1}$ we know $z = ${z1}$ and $p = ${p1}$. How big is $q$ there?`,
        (power * z1 - x1 * p1) / y1,
        "",
        `The PDE is $xp + yq = ${power}z$. So $q = \\dfrac{${power} \\cdot ${z1} - ${x1} \\cdot ${p1}}{${y1}} = ${tidy((power * z1 - x1 * p1) / y1)}$.`,
      ),
      order(
        rand,
        "Form the PDE of $\\varphi(u, v) = 0$. What comes first?",
        [
          "Name the two expressions $u$ and $v$",
          "Differentiate $\\varphi$ by $x$, and by $y$",
          "Set the determinant equal to zero",
          "Multiply out, so that $pq$ cancels",
          "Write it as $Pp + Qq = R$",
        ],
        "Two equations for $\\varphi_u$ and $\\varphi_v$ come from the derivatives. The determinant takes both out at once.",
      ),
    ];
  },
  written: [
    (rand) => {
      const h = rand.of([1, 2, 3]);
      return {
        ask: `Define a partial differential equation, with an example. Then form the PDE that arises from $\\varphi(x + y + z, \\; x^2 + y^2 - ${2 * h}z) = 0$, where $\\varphi$ is arbitrary.`,
        guide: [
          [
            1,
            "A PDE is an equation with partial derivatives of a variable, by two or more independent variables. Example: $xp + yq = z$",
          ],
          [
            1,
            `$u = x + y + z$, $v = x^2 + y^2 - ${2 * h}z$. By $x$: $\\varphi_u(1 + p) + \\varphi_v(2x - ${2 * h}p) = 0$`,
          ],
          [1, `By $y$: $\\varphi_u(1 + q) + \\varphi_v(2y - ${2 * h}q) = 0$`],
          [
            1,
            `$\\begin{vmatrix} 1 + p & 2x - ${2 * h}p \\\\ 1 + q & 2y - ${2 * h}q \\end{vmatrix} = 0$`,
          ],
          [1, `$pq$ cancels: $(y + ${h})\\,p - (x + ${h})\\,q = x - y$`],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 5]);
      const m = rand.of([2, 4, 5]);
      return {
        ask: `(a) Take the arbitrary constants $a$ and $b$ out of $z = (x^2 + a)(${k}y + b)$. (b) Take the arbitrary functions out of $z = f(x + ${m}y) + g(x - ${m}y)$. Say the order of each PDE.`,
        guide: [
          [1, `(a) $p = 2x(${k}y + b)$ and $q = ${k}(x^2 + a)$`],
          [1, `$pq = ${2 * k}x(x^2 + a)(${k}y + b)$`],
          [1, `So $pq = ${2 * k}xz$. It has the order 1`],
          [1, "(b) $r = f'' + g''$"],
          [
            1,
            `$t = ${m * m}f'' + ${m * m}g''$. The sign of $g$ is gone after two derivatives`,
          ],
          [1, `So $t ${plus(-m * m, "r")} = 0$. It has the order 2`],
        ],
      };
    },
  ],
  past: {
    test: [
      "76048a63-dd1c-424c-90a9-6d8e11d558b8",
      "ef08de1d-2cb2-4e18-9a50-b7ce60ff57a5",
    ],
    final: [
      "38db04ea-473e-401a-bb87-a198e08e1c3b",
      "3179ff71-acf7-425c-be4e-dacddb07721f",
      "066697af-43d1-4eeb-a663-95220cff936f",
      "9f52a105-cf1e-4565-8c92-1113864e99db",
      "ef682251-d7d0-4533-9827-6ca979b00c5a",
    ],
  },
};
export default lesson;
