import { text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc3,
  axes3,
  box3,
  join3,
  label3,
  mark3,
  type Point3,
  type Space,
} from "./parts-math1127-b";
import { tidy } from "./parts-math-a";

const room: Space = { at: [215, 288], unit: 60 };
const P: Point3 = [3, 4, 3.6];

const walls: Space = { at: [270, 250], unit: 72 };

const box: Space = { at: [190, 178], unit: 74 };
const far: Point3 = [3, 6, 2];
const floor: Point3 = [3, 6, 0];

const ball: Space = { at: [215, 268], unit: 60 };
const [R, THETA, PHI] = [5.2, Math.PI / 4, (65 * Math.PI) / 180];
const S: Point3 = [
  R * Math.sin(THETA) * Math.cos(PHI),
  R * Math.sin(THETA) * Math.sin(PHI),
  R * Math.cos(THETA),
];
const under: Point3 = [S[0], S[1], 0];
const O: Point3 = [0, 0, 0];

const lesson: Lesson = {
  id: "coordinates-distance",
  course: "Math 1127",
  title: "Coordinates in space and distance",
  topics: ["System of co-ordinates", "Distance between two points"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: the distance formula, a triangle checked by its sides, or a change to spherical coordinates, for 3 to 5 marks.",
  recap: "write",
  stages: {
    room: {
      label:
        "Three axes that meet at right angles. The way to the point P goes along x, then parallel to y, then straight up by z.",
      draw: [
        axes3(room, [3.9, 5.2, 4.5]),
        box3(room, P, { part: "box", tone: "soft", dashed: true }),
        join3(room, [O, [P[0], 0, 0]], { part: "goX", tone: "action" }),
        join3(
          room,
          [
            [P[0], 0, 0],
            [P[0], P[1], 0],
          ],
          {
            part: "goY",
            tone: "action",
          },
        ),
        join3(room, [[P[0], P[1], 0], P], { part: "goZ", tone: "action" }),
        mark3(room, P, { part: "goX goY goZ box" }),
        label3(room, P, "P", 22, -14, { part: "goX goY goZ box" }),
        label3(room, [P[0] / 2, 0, 0], "x", -22, -14, {
          part: "goX",
          tone: "action",
          only: true,
        }),
        label3(room, [P[0], P[1] / 2, 0], "y", 0, 26, {
          part: "goY",
          tone: "action",
          only: true,
        }),
        label3(room, [P[0], P[1], P[2] / 2], "z", 22, 0, {
          part: "goZ",
          tone: "action",
          only: true,
        }),
      ],
    },
    walls: {
      label:
        "The three coordinate planes, like the floor and two walls that meet in a corner. The floor is the x y plane. The walls are the y z plane and the z x plane.",
      draw: [
        axes3(walls, [2.8, 4.2, 3.1]),
        join3(
          walls,
          [
            [2.3, 0, 0],
            [2.3, 3, 0],
            [0, 3, 0],
          ],
          { part: "floor" },
        ),
        join3(
          walls,
          [
            [0, 3, 0],
            [0, 3, 2.6],
            [0, 0, 2.6],
          ],
          { part: "wall" },
        ),
        join3(
          walls,
          [
            [2.3, 0, 0],
            [2.3, 0, 2.6],
            [0, 0, 2.6],
          ],
          {
            part: "side",
          },
        ),
        label3(walls, [1.15, 1.5, 0], "z = 0", 0, 0, {
          part: "floor",
          tone: "action",
        }),
        label3(walls, [0, 1.5, 1.3], "x = 0", 0, 0, {
          part: "wall",
          tone: "action",
        }),
        label3(walls, [1.15, 0, 1.3], "y = 0", 0, 0, {
          part: "side",
          tone: "action",
        }),
      ],
    },
    box: {
      label:
        "A box with A and B at opposite corners. Its edges are three, six and two. The diagonal of its floor, the upright edge and the line A B make a right triangle.",
      draw: [
        box3(box, far, { part: "edges", tone: "soft" }),
        join3(box, [O, floor], { part: "floor", dashed: true }),
        join3(box, [floor, far], { part: "up" }),
        join3(box, [O, far], { part: "line", tone: "action" }),
        mark3(box, O, { part: "line edges floor" }),
        mark3(box, far, { part: "line edges up" }),
        label3(box, O, "A", -24, 4, { part: "line edges floor up" }),
        label3(box, far, "B", 24, -12, { part: "line edges floor up" }),
        label3(box, [1.5, 0, 0], "3", -26, 6, { part: "edges floor" }),
        label3(box, [3, 3, 0], "6", 0, 28, { part: "edges floor" }),
        label3(box, [3, 6, 1], "2", 22, 0, { part: "edges up" }),
      ],
    },
    distance: {
      steps: [
        "$A(1, 1, 1)$ and $B(4, 7, 3)$: differences $3, 6, 2$",
        "Floor: ${3^2 + 6^2 = 45}$",
        "With the height: ${45 + 2^2 = 49}$",
        "${AB = \\sqrt{49} = 7}$",
      ],
    },
    ball: {
      label:
        "The point P seen from the origin. r is its distance from the origin, theta its angle from the z axis. Its foot Q on the floor is at the distance rho, and phi is the angle of the foot from the x axis.",
      draw: [
        axes3(ball, [3.2, 5.2, 4.3]),
        join3(ball, [O, under], { part: "cyl sph", dashed: true }),
        join3(ball, [under, S], { part: "cyl", dashed: true }),
        join3(ball, [O, S], { part: "sph", tone: "action" }),
        arc3(ball, [1, 0, 0], [S[0], S[1], 0], 1.1, {
          part: "cyl sph",
          tone: "action",
        }),
        arc3(ball, [0, 0, 1], S, 1.5, { part: "sph", tone: "action" }),
        mark3(ball, S, { part: "cyl sph" }),
        label3(ball, S, "P", 22, -12, { part: "cyl sph" }),
        label3(ball, under, "Q", 22, 14, { part: "cyl sph" }),
        label3(ball, [S[0] / 2, S[1] / 2, S[2] / 2], "r", 20, 22, {
          part: "sph",
          tone: "action",
        }),
        label3(ball, [S[0] * 0.6, S[1] * 0.6, 0], "ρ", 14, 28, { part: "cyl" }),
        label3(ball, [S[0], S[1], S[2] / 2], "z", 20, 0, { part: "cyl" }),
        text(217, 322, "φ", { part: "cyl sph", tone: "action" }),
        text(248, 158, "θ", { part: "sph", tone: "action" }),
      ],
    },
    systems: {
      head: ["", "Cylindrical", "Spherical"],
      rows: [
        ["$x$", "$\\rho\\cos\\phi$", "$r\\sin\\theta\\cos\\phi$"],
        ["$y$", "$\\rho\\sin\\phi$", "$r\\sin\\theta\\sin\\phi$"],
        ["$z$", "$z$", "$r\\cos\\theta$"],
        ["Back", "$\\rho^2 = x^2+y^2$", "$r^2 = x^2+y^2+z^2$"],
      ],
    },
    change: {
      steps: [
        "$P(1, 1, \\sqrt2)$",
        "${\\rho = \\sqrt{1+1} = \\sqrt2}$",
        "${\\tan\\phi = \\dfrac{y}{x} = 1}$, so ${\\phi = 45°}$",
        "${r = \\sqrt{1+1+2} = 2}$",
        "${\\cos\\theta = \\dfrac{z}{r} = \\dfrac{\\sqrt2}{2}}$, so ${\\theta = 45°}$",
      ],
    },
    write: {
      steps: [
        "$x$, $y$, $z$ are the distances from the planes $x = 0$, $y = 0$, $z = 0$, with a sign",
        "$AB^2 = (x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2$",
        "From the origin: ${r^2 = x^2+y^2+z^2}$",
        "Cylindrical ${(\\rho, \\phi, z)}$ and spherical ${(r, \\theta, \\phi)}$. Say what each angle is",
      ],
    },
  },
  scenes: [
    {
      id: "room",
      title: "Find a point in a room",
      lines: [
        {
          say: "Stand in the corner of a room. How do you say where a lamp hangs? You need three numbers.",
          cue: "room:box",
        },
        {
          say: "Go forward along one wall. That is x.",
          text: "Go forward along one wall. That is $x$.",
          cue: "room:goX",
        },
        {
          say: "Then to the right. That is y.",
          text: "Then to the right. That is $y$.",
          cue: "room:goX,goY",
        },
        {
          say: "Then straight up. That is z.",
          text: "Then straight up. That is $z$.",
          cue: "room:goX,goY,goZ",
          formula: "P(x, y, z)",
        },
        {
          say: "The floor is the plane where z is zero. On each wall, too, one number is zero.",
          text: "The floor is the plane where $z = 0$. On each wall, too, one number is zero.",
          cue: "walls:floor,wall,side",
          formula: "",
        },
        {
          say: "With negative numbers we also reach behind the walls and under the floor. The planes cut space into eight parts, the octants.",
          text: "With negative numbers we also reach behind the walls and under the floor. The planes cut space into eight parts, the **octants**.",
          cue: "walls:floor,wall,side",
        },
      ],
      stop: {
        question: "Where does the point $(0, 3, 0)$ lie?",
        say: "Where does the point zero, three, zero lie?",
        choices: [
          "On the $y$ axis",
          "In the $zx$ plane",
          "On the $x$ axis",
          "In space, on no axis",
        ],
        answer: 0,
        because:
          "Only $y$ is not zero. The $zx$ plane has $y = 0$, so the point is not in it.",
      },
    },
    {
      id: "distance",
      title: "Distance",
      lines: [
        {
          say: "How far is it from A to B? Put a box around them, with its edges along the axes.",
          text: "How far is it from $A$ to $B$? Put a box around them, with its edges along the axes.",
          cue: "box:edges,line",
        },
        {
          say: "First cross the floor. That is Pythagoras with the first two differences.",
          cue: "box:floor,edges",
          formula: "3^2 + 6^2 = 45",
        },
        {
          say: "The upright edge stands on the floor at a right angle. So use Pythagoras once more.",
          cue: "box:floor,up,line",
          formula: "AB^2 = 45 + 2^2 = 49",
        },
        {
          say: "So the distance is seven. Together this is one formula.",
          text: "So the distance is 7. Together this is one formula.",
          cue: "distance:4",
          formula: "AB^2 = (x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2",
        },
      ],
      stop: {
        question: "How far is $(3, 5, 4)$ from the $z$ axis?",
        say: "How far is the point three, five, four from the z axis?",
        choices: ["$4$", "$\\sqrt{50}$", "$\\sqrt{34}$", "$8$"],
        answer: 2,
        because:
          "The nearest point of the $z$ axis is $(0, 0, 4)$. So only $x$ and $y$ count: $\\sqrt{9 + 25}$.",
      },
    },
    {
      id: "ball",
      title: "Two other systems",
      lines: [
        {
          say: "For round things, angles are handier. Cylindrical coordinates keep the height z.",
          text: "For round things, angles are handier. **Cylindrical** coordinates keep the height $z$.",
          cue: "ball:cyl",
          formula: "(\\rho, \\phi, z)",
        },
        {
          say: "On the floor they use the distance rho, and the angle phi from the x axis.",
          text: "On the floor they use the distance $\\rho$, and the angle $\\phi$ from the $x$ axis.",
          cue: "ball:cyl",
        },
        {
          say: "Spherical coordinates use the real distance r, and the angle theta down from the z axis.",
          text: "**Spherical** coordinates use the real distance $r$, and the angle $\\theta$ down from the $z$ axis.",
          cue: "ball:sph",
          formula: "(r, \\theta, \\phi)",
        },
        {
          say: "Some books swap the letters theta and phi. So always say which angle you mean.",
          text: "Some books swap the letters $\\theta$ and $\\phi$. So always say which angle you mean.",
          cue: "systems:4",
          formula: "",
        },
        {
          say: "An example. First the foot on the floor, then the distance and the angle from the z axis.",
          text: "An example. First the foot on the floor, then the distance and the angle from the $z$ axis.",
          cue: "change:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Three numbers, three planes. One zero means the point lies in a plane, two zeros mean it lies on an axis.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "For a distance, take the differences, square them, add them, and take the root.",
          cue: "write:2",
        },
        {
          say: "To show what kind of triangle it is, find the squares of all three sides and compare.",
          cue: "write:3",
        },
        {
          say: "For cylindrical and spherical, draw the foot on the floor first.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [d, e, f, whole] = rand.of([
      [2, 3, 6, 7],
      [1, 2, 2, 3],
      [4, 4, 7, 9],
      [2, 6, 9, 11],
    ]);
    const [x, y, z] = [rand.of([1, 2, 4]), rand.of([-1, 2]), rand.of([1, 3])];
    const [p, q, away] = rand.of([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
    ]);
    const up = rand.of([2, 7]);
    const r = rand.of([4, 6, 10]);
    const k = rand.of([1, 2, 3]);
    const pre = k === 1 ? "" : String(k);
    const [A, B, high] = rand.of([
      [[1, 2, 3], [2, 1, 5], 4],
      [[1, 1, 1], [3, 2, 2], 7],
      [[2, 1, 0], [3, 2, 2], 3],
    ] as const);
    const sum = (point: readonly number[]) =>
      point.reduce((all, one) => all + one * one, 0);
    return [
      number(
        `What is the distance between $(${x}, ${tidy(y)}, ${z})$ and $(${x + d}, ${y + e}, ${z + f})$?`,
        whole,
        "",
        `The differences are ${d}, ${e} and ${f}. $\\sqrt{${d * d} + ${e * e} + ${f * f}} = \\sqrt{${whole * whole}} = ${whole}$.`,
      ),
      number(
        `How far is the point $(${p}, ${q}, ${up})$ from the $z$ axis?`,
        away,
        "",
        `Only $x$ and $y$ count: $\\sqrt{${p * p} + ${q * q}} = ${away}$. The height ${up} is the distance from the $xy$ plane.`,
      ),
      number(
        `In spherical coordinates $r = ${r}$, and the angle from the $z$ axis is $\\theta = 60°$. What is $z$?`,
        r / 2,
        "",
        `$z = r\\cos\\theta = ${r}\\cdot 0.5 = ${r / 2}$, for every $\\phi$.`,
      ),
      number(
        `What is the spherical coordinate $r$ of the point $(${k}, ${k}, ${pre}\\sqrt2)$?`,
        2 * k,
        "",
        `$r^2 = ${k * k} + ${k * k} + ${2 * k * k} = ${4 * k * k}$, so $r = ${2 * k}$.`,
      ),
      number(
        `A point $(0, 0, z)$ is equally far from $(${A.join(", ")})$ and $(${B.join(", ")})$. What is $z$?`,
        high,
        "",
        `$${A[0] ** 2 + A[1] ** 2} + (z - ${A[2]})^2 = ${B[0] ** 2 + B[1] ** 2} + (z - ${B[2]})^2$. The $z^2$ cancels: $${2 * (B[2] - A[2])}z = ${sum(B) - sum(A)}$, so $z = ${high}$.`,
      ),
      choice(
        rand,
        "In which direction is $\\theta$ measured in spherical coordinates $(r, \\theta, \\phi)$, as in this lesson?",
        [
          "From the $z$ axis to $OP$",
          "From the $x$ axis to the foot of $P$",
          "From the $xy$ plane up to $OP$",
          "From the $y$ axis to $OP$",
        ],
        "$z = r\\cos\\theta$, so $\\theta = 0$ is straight up along the $z$ axis. The angle in the floor is $\\phi$.",
      ),
      sort(
        rand,
        "Where does each point lie?",
        {
          "In the $xy$ plane, on no axis": ["$(3, 2, 0)$", "$(-1, 4, 0)$"],
          "In the $yz$ plane, on no axis": ["$(0, 4, 1)$"],
          "On an axis": ["$(0, 0, 5)$", "$(-2, 0, 0)$"],
        },
        "One zero puts a point in a plane: $z = 0$ is the $xy$ plane. Two zeros put it on an axis.",
      ),
      order(
        rand,
        "Derive the distance $AB$ in space. What comes first?",
        [
          "Put a box with edges along the axes around $A$ and $B$",
          "Pythagoras in the floor, with the differences of $x$ and $y$",
          "Pythagoras in the upright triangle, with the difference of $z$",
          "Take the square root",
        ],
        "The upright triangle needs the diagonal of the floor, so the floor comes first.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c] = rand.of([
        [1, 2, 3],
        [2, 0, 1],
        [3, 1, 4],
      ]);
      return {
        ask: `Show that $A(${a}, ${b}, ${c})$, $B(${a + 2}, ${b + 1}, ${c + 2})$ and $C(${a + 1}, ${b + 2}, ${tidy(c - 2)})$ are the corners of a right triangle with two equal sides.`,
        guide: [
          [1, "$AB^2 = 2^2 + 1^2 + 2^2 = 9$"],
          [1, "$AC^2 = 1^2 + 2^2 + 2^2 = 9$"],
          [1, "$BC^2 = 1^2 + 1^2 + 4^2 = 18$"],
          [
            1,
            "$AB = AC = 3$, and $AB^2 + AC^2 = BC^2$: the right angle is at $A$",
          ],
        ],
      };
    },
    (rand) => {
      const [x, y, r2, r, phi, theta, root] = rand.of([
        ["1", "\\sqrt3", 8, "2\\sqrt2", 60, 45, "2"],
        ["\\sqrt3", "1", 8, "2\\sqrt2", 30, 45, "2"],
        ["\\sqrt3", "3", 16, "4", 60, 60, "2\\sqrt3"],
      ] as const);
      return {
        ask: `Draw a point $P$ with its spherical coordinates $(r, \\theta, \\phi)$, where $\\theta$ is measured from the $z$ axis. Write $x$, $y$, $z$ with them, and find them for the point $(${x}, ${y}, 2)$.`,
        guide: [
          [
            1,
            "Sketch: axes, $OP = r$, the foot $Q$ of $P$ in the $xy$ plane, $\\theta$ from the $z$ axis to $OP$, $\\phi$ from the $x$ axis to $OQ$",
          ],
          [1, "$OQ = r\\sin\\theta$ and $z = r\\cos\\theta$"],
          [
            1,
            "$x = r\\sin\\theta\\cos\\phi$ and $y = r\\sin\\theta\\sin\\phi$",
          ],
          [
            1,
            `$r = \\sqrt{x^2+y^2+z^2} = \\sqrt{${r2}} = ${r}$, and $OQ = ${root}$`,
          ],
          [
            1,
            `$\\cos\\theta = \\dfrac{2}{${r}}$, so $\\theta = ${theta}°$. $\\tan\\phi = \\dfrac{y}{x}$, so $\\phi = ${phi}°$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
